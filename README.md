# Numerical Discussion System

A one-page web application that represents a numerical discussion system, similar to posts and comment trees in social networks, but based on mathematical operations.

## Architecture

The project is organized as a monorepo with two services:
- **Client**: React + TypeScript (Vite).
- **Server**: Node.js + Express + TypeScript.

### Data Model
- **User**: Username and password hash.
- **Node**: A root number or an operation (+, -, *, /). Nodes form a tree structure. Each node stores the computed value so far.

## Getting Started

### Prerequisites
- Docker and Docker Compose

### Running the Application

1. Build and start the services:
   ```bash
   docker-compose up --build
   ```

2. Access the application:
   - Frontend: [http://localhost:8080](http://localhost:8080)
   - Backend API: [http://localhost:3000](http://localhost:3000)

## API Endpoints

### Auth
- `POST /api/auth/register` - Register a new user (`{ username, password }`)
- `POST /api/auth/login` - Login (`{ username, password }`)

### Calculation
- `GET /api/calculations` - Get all calculation trees
- `POST /api/calculations` - Create a root number (`{ value }`) (Auth required)
- `POST /api/calculations/:nodeId/operation` - Add an operation (`{ operator, operand }`) (Auth required)

## Features
- **Unregistered Users**: View all calculation trees.
- **Registered Users**: Create root numbers, reply with operations, login/register.
- **Recursive UI**: Visualizes nested calculations indefinitely.

## Development
- **Server**: `cd server && npm run dev` (Runs on port 3000)
- **Client**: `cd client && npm run dev` (Runs on port 5173 - Note: update API URL in client/src/api/client.ts if running outside Docker to localhost:3000)
