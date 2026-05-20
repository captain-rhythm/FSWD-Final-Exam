# Final Examination Project - Full Stack Web Development

This project contains all 5 sections of the final examination using Node.js, Express.js, MongoDB, Mongoose, and Postman API testing.

## Requirements

- Node.js installed
- MongoDB installed locally OR MongoDB Atlas connection string
- Postman installed

## Project Sections

1. `section1-http-server` - Basic Node.js HTTP server on port 3000
2. `section2-express-routing` - Express routing app on port 5000
3. `section3-postman-api` - CRUD-style dummy student API routes for Postman testing
4. `section4-mongodb-connection` - Express + MongoDB connection using Mongoose on port 4000
5. `section5-student-insert` - Student model and `/add-student` MongoDB insert API

## How to Run

Go inside each section folder and run:

```bash
npm install
npm start
```

For MongoDB sections, make sure MongoDB is running locally:

```bash
mongod
```

Default local MongoDB URL:

```bash
mongodb://127.0.0.1:27017/studentDB
```

You can also create a `.env` file using the provided `.env.example` file.

## Postman Testing

Use the routes mentioned in each section README file. Screenshots of terminal output and Postman responses should be taken after running/testing each route.
