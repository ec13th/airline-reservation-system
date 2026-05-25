# Airline Reservation System

A complete web-based Airline Reservation System built for the CS160 Database Systems project.

## Features
- Search and book flights
- Manage reservations
- Integrated with multiple database backends (SQLite, MSSQL, MySQL)

## Tech Stack
- **Backend:** Node.js, Express.js
- **Database:** SQLite (Default), optionally MSSQL / MySQL
- **Frontend:** HTML, CSS, JavaScript (Vanilla)

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repository-url>
   cd airline-reservation-system
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up the environment variables (Create a `.env` file based on your configuration).

4. Initialize the database:
   ```bash
   npm run init-db
   ```

5. Start the server:
   ```bash
   npm start
   ```

6. Open your browser and navigate to `http://localhost:3000` (or the port specified in your server configuration).

## License
MIT License
