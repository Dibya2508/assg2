# Contacts Management Application

A full-stack web application for managing contacts with JWT authentication, built with React frontend and Node.js/Express backend.

## Features

- **User Authentication**: Register and login with JWT token-based authentication
- **Contact Management**: Add, view, edit, and delete contacts
- **Secure Routes**: Protected API endpoints and frontend routes
- **Responsive Design**: Mobile-friendly user interface
- **Real-time Feedback**: Success and error messages for user actions

## Technology Stack

### Backend
- **Node.js** with Express.js framework
- **JWT** (JSON Web Tokens) for authentication
- **bcryptjs** for password hashing
- **express-validator** for input validation
- **CORS** for cross-origin resource sharing
- **In-memory storage** (for simplicity)

### Frontend
- **React** 18 with functional components and hooks
- **React Router** for navigation
- **Axios** for HTTP requests
- **Responsive CSS** for styling

## Project Structure

```
contacts-management-app/
├── backend/
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   └── ContactModal.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node Package Manager)

### Quick Setup (Recommended)

**Option 1: Use the setup script**
```bash
# On Windows
setup.bat

# On Linux/Mac
chmod +x setup.sh
./setup.sh
```

**Option 2: Use the start script (after setup)**
```bash
# On Windows - This will start both servers automatically
start-app.bat
```

### Manual Setup

#### Why Local Installation?
Unlike global npm packages, project dependencies are installed locally because:
- **Version Compatibility**: Different projects need different versions
- **Project Isolation**: Prevents conflicts between projects  
- **Reproducible Builds**: Ensures same environment across all machines
- **Team Collaboration**: Anyone can clone and run with exact dependencies

#### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the backend server:
   ```bash
   npm start
   ```
   
   The backend server will run on http://localhost:5000

#### Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```
   
   The frontend application will run on http://localhost:3000

## How to Use

1. **Registration**: 
   - Visit http://localhost:3000
   - Click "Register here" to create a new account
   - Fill in your name, email, and password (minimum 6 characters)

2. **Login**:
   - Enter your email and password to log in
   - You'll be redirected to the dashboard upon successful authentication

3. **Managing Contacts**:
   - **Add Contact**: Click "Add New Contact" button and fill in the details
   - **View Contacts**: All your contacts are displayed in a grid layout
   - **Edit Contact**: Click the "Edit" button on any contact card
   - **Delete Contact**: Click the "Delete" button and confirm the action

4. **Logout**: Click the "Logout" button in the header to end your session

## Application Architecture

### JWT Authentication Flow

1. **Registration/Login**: User provides credentials
2. **Token Generation**: Server creates a JWT token with user information
3. **Token Storage**: Frontend stores the token in localStorage
4. **Protected Requests**: Token is sent in Authorization header for protected routes
5. **Token Verification**: Server validates the token for each protected request

### API Endpoints

#### Authentication
- `POST /api/register` - User registration
- `POST /api/login` - User login

#### Contacts (Protected Routes)
- `GET /api/contacts` - Get user's contacts
- `POST /api/contacts` - Add new contact
- `PUT /api/contacts/:id` - Update contact
- `DELETE /api/contacts/:id` - Delete contact

### Security Features

- Password hashing using bcryptjs
- JWT token expiration (24 hours)
- Input validation and sanitization
- Protected routes requiring authentication
- CORS configuration for secure cross-origin requests

## UI Design Principles

The application follows modern UI/UX principles:

- **Clean and Minimalist**: Simple, uncluttered interface
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Consistent Styling**: Uniform color scheme and typography
- **User Feedback**: Clear success and error messages
- **Intuitive Navigation**: Easy-to-understand user flow

## Screenshots and Prototyping

The UI was designed with the following considerations:
- **Login/Register Forms**: Clean forms with validation feedback
- **Dashboard Layout**: Header with user info and logout, main content area
- **Contact Cards**: Grid layout with contact information and action buttons
- **Modal Forms**: Overlay forms for adding/editing contacts
- **Responsive Grid**: Adapts to different screen sizes

## Development Notes

This project demonstrates:
- Full-stack JavaScript development
- RESTful API design
- JWT authentication implementation
- React component architecture
- Responsive web design
- Form handling and validation
- Error handling and user feedback

## Limitations and Future Enhancements

### Current Limitations
- Uses in-memory storage (data is lost on server restart)
- No user profile management
- Basic search functionality not implemented

### Potential Enhancements
- Database integration (MongoDB/PostgreSQL)
- Contact search and filtering
- Contact categories/groups
- Import/export functionality
- Profile picture uploads
- Email/SMS integration

## Testing

To test the application:

1. Start both backend and frontend servers
2. Register a new user account
3. Log in with the created account
4. Add, edit, and delete contacts
5. Test logout and re-login functionality
6. Verify data persistence during the session

## Troubleshooting

### Common Issues

1. **Port Conflicts**: If ports 3000 or 5000 are in use, modify the port settings
2. **CORS Errors**: Ensure both servers are running and CORS is properly configured
3. **Token Issues**: Clear localStorage if experiencing authentication problems
4. **npm Installation Issues**: Delete `node_modules` folder and run `npm install` again

### NPM Package Management

#### Global vs Local Packages
```bash
# Global packages (installed once, used everywhere)
npm install -g nodemon          # Development tool
npm install -g create-react-app # Project scaffolding
npm install -g typescript      # Language tools

# Local packages (installed per project)
npm install express    # Project-specific dependencies
npm install react     # Framework for this project
npm install axios     # HTTP client for this app
```

#### Why We Don't Install Everything Globally:
- **Version Control**: Different projects need different versions
- **Dependency Isolation**: Prevents version conflicts
- **Reproducible Environments**: Exact same setup on any machine
- **Security**: Local packages are sandboxed to the project

### Error Messages

The application provides clear error messages for:
- Invalid login credentials
- Registration validation errors
- Network connectivity issues
- Server errors

## Conclusion

This Contacts Management Application demonstrates a complete full-stack solution with modern web technologies, proper authentication, and a user-friendly interface. It serves as a solid foundation for a production-ready contact management system.
