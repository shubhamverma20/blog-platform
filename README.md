# Full-Stack Blog Platform

A modern, fully-featured blog platform built with the MERN stack (MongoDB, Express, React, Node.js) and Tailwind CSS.

## Features

- **User Authentication**: Secure signup and login using JWT (JSON Web Tokens) and bcrypt password hashing.
- **Blog Posts (CRUD)**: Authenticated users can create, read, update, and delete their own blog posts.
- **Comment System**: Users can view comments on any post and authenticated users can add or delete their own comments.
- **Unified Deployment**: The React frontend is built and served statically through the Express backend, meaning the entire application runs on a single port.
- **Modern UI**: Designed with Tailwind CSS v4, featuring a clean, responsive, and beautiful user interface.

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Axios, React Router Dom
- **Backend**: Node.js, Express.js
- **Database**: MongoDB, Mongoose

## Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/shubhamverma20/blog-platform.git
cd blog-platform
```

### 2. Install dependencies
Install dependencies for both the client and the server:
```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### 3. Setup Environment Variables
Create a `.env` file inside the `server` directory and add the following variables (refer to `.env.example`):
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key
```

### 4. Run the Application
Since the app uses a unified serving approach, you first need to build the frontend, and then start the backend server:

```bash
# 1. Build the React frontend
cd client
npm run build

# 2. Start the unified Express server
cd ../server
node server.js
```

The application will now be running at `http://localhost:5000/`.

## API Endpoints

### Auth
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Posts
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create a new post (Private)
- `GET /api/posts/:id` - Get a specific post
- `PUT /api/posts/:id` - Update a post (Private, Owner only)
- `DELETE /api/posts/:id` - Delete a post (Private, Owner only)
- `GET /api/posts/user/me` - Get logged in user's posts (Private)

### Comments
- `GET /api/comments/:postId` - Get all comments for a post
- `POST /api/comments/:postId` - Add a comment to a post (Private)
- `DELETE /api/comments/:id` - Delete a comment (Private, Owner only)
