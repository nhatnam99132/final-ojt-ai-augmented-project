# Local Execution Guide (Backend & Frontend)

This document provides detailed instructions for setting up and running the project locally, including Database, Backend, and Frontend configurations.

---

## 1. Prerequisites

Before you begin, ensure you have the following tools installed:
- **Java JDK 17** (to run the Backend)
- **Node.js (v16 or higher)** & **npm** (to run the Frontend)
- **MySQL 8.0+** (or Docker to run a MySQL container)
- **Maven** (optional, as the project includes `mvnw`)

---

## 2. Database Setup (MySQL)

You need a MySQL database running on port `3306` with a database named `mock_project`.

### Option 1: Using Docker (Recommended & Fastest)

If you have Docker installed, run the following command to initialize the MySQL container:

```bash
docker run --name mysql-mock-project \
  -e MYSQL_ROOT_PASSWORD=your_password \
  -e MYSQL_DATABASE=mock_project \
  -p 3306:3306 \
  -d mysql:latest
```

*Note: Replace `your_password` with your desired password (must match the configuration in `application.properties`).*

### Option 2: Direct MySQL Community Server Installation

1. Visit the [MySQL Community Downloads](https://dev.mysql.com/downloads/installer/) page.
2. Download and install the **MySQL Installer** for Windows.
3. During installation, select **MySQL Server**.
4. Set a password for the `root` user (e.g., `your_password`).
5. Once installed, use MySQL Workbench or the command line to create the database:
   ```sql
   CREATE DATABASE mock_project;
   ```

---

## 3. Running the Backend (Spring Boot)

1. Open a terminal and navigate to the `app` directory:
   ```bash
   cd app
   ```
2. Verify the database connection settings in `src/main/resources/application.properties`:
   - `spring.datasource.url=jdbc:mysql://localhost:3306/mock_project`
   - `spring.datasource.username=root`
   - `spring.datasource.password=your_password` (Ensure this matches the password set in Step 2)

3. Launch the application:
   - **On Windows:**
     ```powershell
     .\mvnw.cmd spring-boot:run
     ```
   - **On Linux/macOS:**
     ```bash
     ./mvnw spring-boot:run
     ```

*The backend will default to: `http://localhost:8080`*

---

## 4. Running the Frontend (React)

1. Open a new terminal and navigate to the `web` directory:
   ```bash
   cd web
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React application:
   ```bash
   npm start
   ```

*The frontend will default to: `http://localhost:3000`*

---

## 5. Accessing the Application

Once both Backend and Frontend are running:
- **User Interface:** Open your browser and go to [http://localhost:3000](http://localhost:3000)
- **API Documentation (if available):** [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)
- **Default Credentials (based on SecurityConfig):**
  - Username: `admin`
  - Password: `admin` (or check `application.properties`)

---

## Troubleshooting

- **Database Connection Error:** Ensure MySQL is running and that the username/password in `application.properties` matches your setup.
- **Port 8080 or 3000 already in use:** You can change the port in the configuration files (`application.properties` for backend or `PORT` environment variable for frontend).
- **Maven/npm Errors:** Try deleting the `target` folder (backend) or `node_modules` (frontend) and re-running the installation/start commands.
