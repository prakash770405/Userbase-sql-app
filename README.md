# ProjectSQL

A simple Node.js web application for managing users with SQL database integration. This project uses Express.js and EJS for server-side rendering and provides basic CRUD (Create, Read, Update, Delete) operations for user data.

## Features

- **Home Page**: View a list of all users in the database.
- **Add User**: Fill out a form to add a new user to the database.
- **Edit User**: Update details of an existing user.
- **Delete User**: Remove a user from the database.
- **View User Details**: See detailed information about a specific user.
- **Simple UI**: Clean and easy-to-use interface built with EJS templates.
- **SQL Database**: Stores all user data securely in a SQL database.

## Folder Structure

- `index.js` - Main server file
- `public/` - Static assets (CSS, images, etc.)
- `views/` - EJS templates for rendering pages
  - `home.ejs` - Home page listing users
  - `add.ejs` - Form to add a user
  - `edit.ejs` - Form to edit a user
  - `user.ejs` - User details page
- `package.json` - Project dependencies and scripts

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   node index.js
   ```
3. Open your browser and go to `http://localhost:8080`

## Requirements
- Node.js
- npm
- SQL database (e.g., MySQL, SQLite)

## License
This project is open source and free to use.
