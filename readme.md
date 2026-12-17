# CampusSignal – Smart Campus Issue Reporting and Resolution Platform

## 1. Project Description

CampusSignal is a MERN-stack web application designed to simplify the reporting and resolution of infrastructure-related issues within college campuses.

Students can report problems such as water leakage, electrical faults, classroom maintenance and network issues. They can track the status of their complaints, while administrators can view reported issues and update their resolution status.

**Tagline:** Report it. Track it. Resolve it. Prevent it from happening again.

## 2. Features and Functionality

- **User Registration and Login:** Secure student registration and authentication using password hashing and JWT.
- **Issue Reporting:** Students can report campus problems by providing a title, description, category, location and severity.
- **My Issues:** Students can view the issues they have reported.
- **Duplicate Issue Detection:** Checks for an existing unresolved issue with the same category and location.
- **Admin Dashboard:** Administrators can view reported issues.
- **Issue Status Management:** Administrators can update issue statuses to Pending, Assigned, In Progress, Resolved or Reopened.
- **Profile Management:** Authenticated users can retrieve and update their profile information.
- **Role-Based Access:** Students and administrators have different permissions.

## 3. Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcryptjs |
| API Testing | Node.js built-in test runner |
| Development Tools | VS Code, Git, GitHub, CodeZero |

## 4. Application Architecture

CampusSignal follows a client-server architecture.

```text
             STUDENT / ADMIN
                    |
                    v
          REACT FRONTEND (VITE)
                    |
              HTTP / REST API
                    |
                    v
          NODE.JS + EXPRESS
                    |
          ---------------------
          |                   |
          v                   v
     AUTH ROUTES          ISSUE ROUTES
          |                   |
          v                   v
     AUTH CONTROLLER     ISSUE CONTROLLER
          |                   |
          ---------------------
                    |
                    v
              MONGOOSE
                    |
                    v
                MONGODB
```

### Main Application Modules

- **Authentication Module:** Handles registration, login and profile operations.
- **Issue Management Module:** Handles issue creation, retrieval and status updates.
- **Duplicate Detection Module:** Prevents duplicate unresolved reports for the same category and location.
- **Admin Module:** Allows authorized administrators to manage reported issues.

## 5. Setup and Installation Instructions

### Prerequisites

Install the following:

- Node.js and npm
- MongoDB Community Server or MongoDB Atlas
- Git
- Visual Studio Code

### Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd CampusSignal
```

### Install Backend Dependencies

```bash
cd server
npm install
```

### Configure Backend Environment

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Replace the values with your own configuration.

### Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

## 6. Instructions to Run the Application

### Start the Backend

```bash
cd server
npm run dev
```

The backend runs on:

`http://localhost:5000`

### Start the Frontend

```bash
cd client
npm run dev
```

Open the Vite URL displayed in the terminal, usually:

`http://localhost:5173`

### Run API Integration Tests

From the server directory:

```bash
npm test
```

The integration tests cover authentication, profile operations, issue reporting, duplicate detection, access permissions and admin status updates.

The tests use a separate test database.


### Project Links

- **GitHub Repository:** YOUR_GITHUB_REPOSITORY_URL
- **Live Frontend:** YOUR_VERCEL_URL
- **Live Backend:** YOUR_BACKEND_DEPLOYMENT_URL


## 7. AI Development Experience

AI tools were used during the development of CampusSignal to support code understanding, implementation planning, debugging and documentation.

### AI Assistance

ChatGPT was used to:

- Understand the MERN application architecture.
- Plan backend APIs and frontend integration.
- Understand authentication and JWT implementation.
- Identify and resolve development errors.
- Prepare API integration tests.
- Organize project documentation.

### CodeZero Usage

CodeZero was selected as an AI-assisted development tool for repository analysis and code-related assistance.

**Important:** Add the following activity records only after completing the actual tasks using CodeZero.

| No. | Development Activity | CodeZero Assistance | Independent Verification and Outcome |
|---|---|---|---|
| 1 | Repository structure analysis | To be completed | To be recorded |
| 2 | Backend API code review | To be completed | To be recorded |
| 3 | Authentication workflow review | To be completed | To be recorded |
| 4 | Issue management code review | To be completed | To be recorded |
| 5 | Code quality improvement | To be completed | To be recorded |

The CodeZero activity descriptions and outcomes will be updated with the actual work performed during development.

---

## Conclusion

CampusSignal provides a centralized platform for students to report campus infrastructure problems and for administrators to manage and track their resolution.

The project demonstrates the use of the MERN stack, REST APIs, database integration, authentication, role-based authorization and API testing.
