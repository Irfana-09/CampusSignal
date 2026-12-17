
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const path = require('node:path');
const mongoose = require('mongoose');
require('dotenv').config();

const User = require('../src/models/user');

const SERVER_DIR = path.resolve(__dirname, '..');
const PORT = 5001;
const BASE_URL = `http://127.0.0.1:${PORT}`;

const testDatabase = new URL(process.env.MONGO_URI);
testDatabase.pathname = '/campussignal_test';
const TEST_MONGO_URI = testDatabase.toString();

const email = `test${Date.now()}@example.com`;
const password = 'Test123456';
const location = `Test Block ${Date.now()}`;

let server;
let studentToken;
let adminToken;
let issueId;

async function request(endpoint, method = 'GET', body = null, token = null) {
  const headers = {};

  if (body) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;

  return fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });
}

async function waitForServer() {
  for (let i = 0; i < 40; i++) {
    try {
      const response = await fetch(BASE_URL);
      if (response.ok) return;
    } catch (error) {}

    await new Promise(resolve => setTimeout(resolve, 250));
  }

  throw new Error('Backend did not start. Check MongoDB and server logs.');
}

test('CampusSignal API integration tests', async () => {
  try {
    // Start backend with a separate test database
    server = spawn(process.execPath, ['server.js'], {
      cwd: SERVER_DIR,
      env: {
        ...process.env,
        PORT: String(PORT),
        MONGO_URI: TEST_MONGO_URI
      },
      stdio: 'ignore'
    });

    await waitForServer();
    console.log('\nBackend started for testing.\n');

    // 1. Registration
    let response = await request('/api/auth/register', 'POST', {
      name: 'Test Student',
      email,
      password
    });

    assert.equal(response.status, 201);
    console.log('PASS: Student registration');

    // 2. Duplicate registration
    response = await request('/api/auth/register', 'POST', {
      name: 'Test Student',
      email,
      password
    });

    assert.equal(response.status, 409);
    console.log('PASS: Duplicate registration prevention');

    // 3. Invalid login
    response = await request('/api/auth/login', 'POST', {
      email,
      password: 'WrongPassword'
    });

    assert.equal(response.status, 401);
    console.log('PASS: Invalid login validation');

    // 4. Valid login
    response = await request('/api/auth/login', 'POST', {
      email,
      password
    });

    assert.equal(response.status, 200);
    let data = await response.json();
    studentToken = data.token;
    assert.ok(studentToken);
    console.log('PASS: Student login');

    // 5. Protected profile
    response = await request('/api/auth/me');
    assert.equal(response.status, 401);

    response = await request('/api/auth/me', 'GET', null, studentToken);
    assert.equal(response.status, 200);
    console.log('PASS: Protected profile access');

    // 6. Profile update
    response = await request(
      '/api/auth/me',
      'PUT',
      { name: 'Updated Student' },
      studentToken
    );

    assert.equal(response.status, 200);
    console.log('PASS: Profile update');

    // 7. Missing issue fields
    response = await request('/api/issues', 'POST', {}, studentToken);
    assert.equal(response.status, 400);
    console.log('PASS: Issue validation');

    // 8. Create issue
    response = await request('/api/issues', 'POST', {
      title: 'Test Water Leakage',
      description: 'Water leakage near the test block.',
      category: 'Water',
      location,
      severity: 'Medium'
    }, studentToken);

    assert.equal(response.status, 201);
    data = await response.json();
    issueId = data.issue._id;
    console.log('PASS: Issue creation');

    // 9. Duplicate issue detection
    response = await request('/api/issues', 'POST', {
      title: 'Another Water Leakage',
      description: 'Same location.',
      category: 'Water',
      location,
      severity: 'Low'
    }, studentToken);

    assert.equal(response.status, 409);
    console.log('PASS: Duplicate issue detection');

    // 10. Student issue retrieval
    response = await request('/api/issues', 'GET', null, studentToken);
    assert.equal(response.status, 200);
    data = await response.json();
    assert.ok(data.issues.some(issue => issue._id === issueId));
    console.log('PASS: Student issue retrieval');

    // 11. Student cannot update issue status
    response = await request(
      `/api/issues/${issueId}`,
      'PUT',
      { status: 'Resolved' },
      studentToken
    );

    assert.equal(response.status, 403);
    console.log('PASS: Student permission restriction');

    // Promote temporary test user to admin
    await mongoose.connect(TEST_MONGO_URI);
    await User.findOneAndUpdate(
      { email },
      { role: 'admin' }
    );

    // 12. Admin login
    response = await request('/api/auth/login', 'POST', {
      email,
      password
    });

    assert.equal(response.status, 200);
    data = await response.json();
    adminToken = data.token;
    console.log('PASS: Admin login');

    // 13. Admin can retrieve all issues
    response = await request('/api/issues', 'GET', null, adminToken);
    assert.equal(response.status, 200);
    console.log('PASS: Admin issue retrieval');

    // 14. Invalid status
    response = await request(
      `/api/issues/${issueId}`,
      'PUT',
      { status: 'Unknown' },
      adminToken
    );

    assert.equal(response.status, 400);
    console.log('PASS: Invalid status validation');

    // 15. Admin updates issue status
    response = await request(
      `/api/issues/${issueId}`,
      'PUT',
      { status: 'Resolved' },
      adminToken
    );

    assert.equal(response.status, 200);
    console.log('PASS: Admin status update');

    console.log('\nAll CampusSignal API tests passed!');
  } finally {
    if (server) {
      await new Promise(resolve => {
        if (server.exitCode !== null) return resolve();
        server.once('exit', resolve);
        server.kill();
      });
    }

    try {
      if (mongoose.connection.readyState !== 1) {
        await mongoose.connect(TEST_MONGO_URI);
      }

      await mongoose.connection.dropDatabase();
      await mongoose.disconnect();
      console.log('Test database cleaned up.');
    } catch (error) {
      console.log('Test database cleanup warning:', error.message);
    }
  }
});
