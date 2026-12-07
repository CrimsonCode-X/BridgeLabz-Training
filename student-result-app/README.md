# Student Result Management System

A beginner-friendly React CRUD application following the supplied project brief.

## Stack
- React components and `useState` for state
- JSON Server as the REST backend
- Fetch API for GET, POST, PUT, DELETE
- No `useEffect`: loading is intentionally triggered by the **Load Students** button

## Run locally
1. Install dependencies: `npm install`
2. Start JSON Server from this folder: `npx json-server --watch db.json --port 3007`
3. In a second terminal, start React: `npm start`
4. Open the local React URL shown by the development server.
5. Click **Load Students** to fetch the sample records.

## Features
- Load and view students in a table
- Add and edit using one controlled form
- Delete with a confirmation prompt
- View a read-only student details screen
- Basic validation for name, grade, and marks (0–100)
- After a mutation, an alert instructs the user to click **Load Students** again, as required by the assignment.

The database starts with five sample students.