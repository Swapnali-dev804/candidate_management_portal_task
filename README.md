# Candidate Management Portal

## Project Overview

I developed this Candidate Management Portal as part of a technical interview assignment. The main purpose of this application is to make it easier to manage candidate information, track their details, and organize their skills in one place.

The application has two types of users: Admin and Recruiter. Both can manage candidate information, while certain operations, such as deleting candidates and adding skills, are restricted to Admin users.

## Technologies Used

- **Frontend:** Angular, Angular Material, Reactive Forms, RxJS
- **Backend:** Node.js, Express.js, TypeScript
- **Database:** Microsoft SQL Server
- **ORM:** Sequelize
- **Authentication:** JWT
- **Password Security:** bcrypt
- **Request Validation:** Zod

## 1. Prerequisites

Before running the project, make sure you have installed:

- Node.js 20 or above
- Microsoft SQL Server or SQL Server Express
- SQL Server Management Studio (SSMS)
- Angular CLI (compatible with the Angular version used in the project)

## 2. Database Setup

1. Open SQL Server Management Studio.
2. Open the `database/schema.sql` file.
3. Execute the SQL script.
4. The script creates the `candidate_management` database and the following tables:
   - Users
   - Candidates
   - Skills
   - CandidateSkills
5. Configure your SQL Server connection details in the backend `.env` file.

## 3. Backend Setup

Open the terminal and navigate to the backend folder:

```bash
cd backend
npm install
```

Create your environment file:

```bash
copy .env.example .env
```

Update the database credentials and JWT secret in the `.env` file.

Run the following commands:

```bash
npm run seed:admin
npm run dev
```

The backend server will start at:

`http://localhost:4000`

### Default Admin Login

For local development, you can use the following credentials:

- **Email:** admin@example.com
- **Password:** Admin@123

The default password and JWT secret should be changed before using the application outside local development.

## 4. API Endpoints

The following APIs are available in the application:

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/login` | Public |
| GET | `/api/candidates` | Public read |
| GET | `/api/candidates/:id` | Public read |
| POST | `/api/candidates` | Admin / Recruiter |
| PUT | `/api/candidates/:id` | Admin / Recruiter |
| DELETE | `/api/candidates/:id` | Admin |
| GET | `/api/skills` | Public read |
| POST | `/api/skills` | Admin |

### Candidate Search and Filtering

The candidate listing API supports pagination, search, filtering, and sorting.

Example:

```text
GET /api/candidates?page=1&limit=10&search=rahul&status=ACTIVE&skill=Angular&sortBy=createdAt&order=DESC
```

This allows users to find candidates based on their details, status, and skills without loading all records at once.

## 5. Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
npm install
```

Start the Angular application:

```bash
npx ng serve
```

Open the application in your browser:

`http://localhost:4200`

The frontend uses Angular standalone components, Angular Material, and Reactive Forms to provide the login screen and candidate management interface.

The project currently uses Angular 20 package versions as a baseline. If you are using a newer Angular CLI version, make sure the Angular dependencies are compatible.

## 6. Important Implementation Details

- JWT authentication is used to protect backend APIs.
- Passwords are hashed using bcrypt before being stored in the database.
- Admin and Recruiter roles have different permissions.
- Zod is used to validate incoming request data.
- Sequelize handles database operations and relationships.
- Candidates and Skills have a many-to-many relationship through the `CandidateSkills` table.
- Transactions are used when creating or updating candidates so that candidate details and skill relationships are saved together.
- The SQL schema is maintained separately rather than using `sequelize.sync()` to modify the database automatically.

## 7. Possible Improvements

Some improvements that can be considered in the future:

- Add a user management screen for creating Recruiter accounts.
- Add resume upload functionality.
- Add advanced candidate filters.
- Add candidate activity history.
- Improve error handling and application logging.
- Use database migrations for schema changes.
- Use HTTPS and secure cookie-based token storage for production deployment.

## Conclusion

This project helped me work with Angular, Node.js, Express, and SQL Server in a practical application. It also gave me an opportunity to implement authentication, role-based access, REST APIs, database relationships, and CRUD operations in one project.