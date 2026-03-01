# Contact App

A full stack contact management web application built with Angular and Spring Boot.

## Project Structure
```
contact-app/
├── frontend/    → Angular application
└── backend/     → Spring Boot REST API
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Angular, Bootstrap 5 |
| Backend | Java, Spring Boot |
| Security | JWT Authentication |
| Database | PostgreSQL |
| ORM | Spring Data JPA / Hibernate |

## Getting Started

### Prerequisites
- Node.js and npm installed
- Java 17+ installed
- PostgreSQL running locally

### Run the Backend
1. Open the `backend` folder in IntelliJ IDEA
2. Configure your database in `application.properties`
3. Run the Spring Boot application — it starts on `http://localhost:8080`

### Run the Frontend
1. Open the `frontend` folder
2. Run `npm install`
3. Run `ng serve`
4. Open `http://localhost:4200` in your browser

## Features
- User registration and login with JWT
- Add, edit, and delete contacts
- Paginated contact list
- Profile management
- Form validation on both frontend and backend