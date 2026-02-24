# AI Resume Builder - Backend API

A Node.js and Express-based backend API for the AI Resume Builder application. This server handles user authentication, resume management, and database operations.

## Table of Contents
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [Technologies Used](#technologies-used)
- [Getting Started](#getting-started)

## Features

- **User Authentication**: Register, login, and logout functionality
- **Password Security**: Encrypted passwords using bcryptjs
- **JWT Tokens**: Secure token-based authentication
- **CORS Support**: Configured for frontend communication
- **MongoDB Integration**: NoSQL database for user and resume data
- **Error Handling**: Comprehensive error handling middleware

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account or local MongoDB instance

## Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd Backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## Configuration

Create a `.env` file in the Backend directory with the following environment variables:

```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>
SECRETKEY=your-secret-jwt-key
NODE_ENV=development
```

### Environment Variables Explanation
- `PORT`: Server port (default: 5000)
- `MONGO_URI`: MongoDB connection string
- `SECRETKEY`: Secret key for JWT token generation
- `NODE_ENV`: Development or production environment

## Project Structure

```
Backend/
├── config/
│   └── db.js                 # MongoDB connection configuration
├── controller/
│   └── userController.js     # User authentication logic
├── middleware/               # Custom middleware (future expansion)
├── model/
│   ├── userModel.js          # User schema definition
│   └── resumeModel.js        # Resume schema definition
├── route/
│   └── userRoute.js          # User authentication routes
├── utils/
│   └── generateToken.js      # JWT token generation utility
├── index.js                  # Main application entry point
├── package.json              # Project dependencies
└── README.md                 # This file
```

## API Endpoints

### User Authentication

#### Register User
- **Endpoint**: `POST /api/user/register`
- **Description**: Create a new user account
- **Request Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securePassword123"
  }
  ```
- **Response** (201):
  ```json
  {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "token": "jwt_token",
    "message": "User registered successfully"
  }
  ```

#### Login User
- **Endpoint**: `POST /api/user/login`
- **Description**: Authenticate user and receive JWT token
- **Request Body**:
  ```json
  {
    "email": "john@example.com",
    "password": "securePassword123"
  }
  ```
- **Response** (200):
  ```json
  {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "token": "jwt_token",
    "message": "Login successful"
  }
  ```

#### Logout User
- **Endpoint**: `POST /api/user/logout`
- **Description**: Clear authentication cookie and logout user
- **Response** (200):
  ```json
  {
    "message": "Logout successful"
  }
  ```

## Technologies Used

- **Express.js**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **JWT (jsonwebtoken)**: Secure token authentication
- **bcryptjs**: Password hashing and encryption
- **CORS**: Cross-Origin Resource Sharing
- **dotenv**: Environment variable management
- **express-async-handler**: Async error handling

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   - Create `.env` file with required variables (see Configuration section)

3. **Connect to MongoDB**
   - Ensure MongoDB is running or connection string is valid

4. **Start the server**
   ```bash
   npm start
   # or for development with auto-reload
   npm run dev
   ```

5. **Verify the server**
   - Server will run on `http://localhost:5000`
   - Visit `http://localhost:5000` in your browser to see the welcome message

## Security Features

- ✅ HTTP-only cookies for JWT storage
- ✅ Secure cookie transmission (HTTPS in production)
- ✅ CORS configured for specific origin
- ✅ Password hashing with bcryptjs (salt rounds: 10)
- ✅ Token expiration set to 7 days
- ✅ Error handling middleware

## Future Enhancements

- [ ] Email verification
- [ ] Password reset functionality
- [ ] User profile management
- [ ] Resume CRUD operations
- [ ] AI-powered resume suggestions
- [ ] File upload for resume templates
- [ ] Rate limiting

## License

ISC

## Contributing

Feel free to submit issues and enhancement requests.
