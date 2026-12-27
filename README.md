# Nutrition Assistant

A full-stack nutrition assistant web application.

> **Status:** Early stage. The backend is a basic Node.js server, and the application features are not yet in this repository.

## Tech Stack

- **Backend:** Node.js (built-in `http` module)
- **Frontend:** React with Vite (setup in progress)

## Project Structure

```
Nutrition-Assistant/
├── Backend/
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
└── Frontend/
    └── README.md
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) and npm

### Run the backend

```bash
git clone https://github.com/SureshBabu09871/Nutrition-Assistant.git
cd Nutrition-Assistant/Backend
npm install
npm start
```

The server runs at `http://localhost:3000` and replies with `Nutrition Assistant server is running.`

To use a different port, set the `PORT` environment variable.

For auto-restart during development:

```bash
npx nodemon index.js
```

## Author

**Reddy Suresh Babu** ([@SureshBabu09871](https://github.com/SureshBabu09871))
