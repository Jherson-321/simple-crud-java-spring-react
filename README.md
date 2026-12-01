# Simple-CRUD-Java-Spring-React  
This project consists in a basic CRUD application using Java with Spring Boot on the backend and JavaScript with React JS on the frontend. This is part of a personal portfolio of full-stack web development projects.
The project has just two entities: Product and Category. There is a one-to-many relatioship between this two entities, where a product belongs to only one category and a category can have multiple products. 

## Features
- Complete CRUD of products and categories
- Paginated list of both entities.
- Validation of data entry on the server with success/error alerts on the frontend
- Single Page Application on the frontend

> **Note:** User authentication has not been implemented.

## Application Screenshots

### Products page
![](img/products-page.png)

### Categories page
![](img/categories-page.png)

### Pagination detail
![](img/pagination-detail.png)

### Update product detail
![](img/update-product-detail.png)

### Delete product detail
![](img/delete-product-detail.png)

### Alert success detail
![](img/alert-success-detail.png)

### Alert error detail
![](img/alert-error-detail.png)

## Download the Application
You can clone this repository with HTTPS using the command below. You'll get two folders: *"./simple-crud-api"* and *"./simple-crud-frontend"*, containing the backend and the frontend projects respectively.
```bash
git clone https://github.com/devtiagom/simple-crud-java-spring-react
```

## 1 - Backend
The backend is a rest API constructed with Java language using Spring Framework. The API uses Spring Data JPA, Hibernate Validator, Project Lombok to reduce boilerplate code, PostgreSQL as database and Gradle as build tool.

###  1.1 - To build and run the server application

#### 1.1.1 - Database
First of all you need to run a sql database instance. I used the Postgres database, but it can be easily changed including the appropriate dependency in the *"build.gradle"* file. Anyway, you should review the database url and credentials in the *"application.properties"* file.

#### 1.1.2 - Build the Spring Boot Java project
In the Spring Boot project root folder:
```bash
./gradlew clean build
```

#### 1.1.3 - Run the Spring Boot Java project
From Spring Boot project root folder, change to build/libs folder and run the *.jar* file:
```bash
cd build/libs &&
java -jar simple-crud-api-0.0.1-SNAPSHOT.jar
```
>**Note:** The server should run at http://localhost:8080 by default.

## 2 - Frontend
The frontend is a single page application constructed with JavaScript language using React JS library. The SPA uses React Hooks *useState* and *useEffect* to manage components local state and components lifecycle, was not used Redux library. Also, the interface styles was constructed using Bootstrap CSS. The application routes were managed with the  *react-router-dom* library. And, to communicate with server API, was used the Axios library. The application has been launched using *create-react-app*, and uses *yarn* as package manager.

### 2.1 - To build and run the frontend application
Just run the command below in the React project root folder:
```bash
yarn start
```
>**Note:** The development server should run at http://localhost:3000 by default.

## 3 - Docker Compose (local)

Docker Compose starts PostgreSQL, the Spring Boot API, and the React site. The database data is kept in a named volume.

Requirements: Debian (including Debian in WSL2) as the terminal environment, with Docker and the Compose plugin available there. The Docker engine must be running. Docker Desktop is one way to provide it on Windows; this setup has already confirmed the Docker engine is reachable from the Debian terminal.

From the repository root:

```bash
docker compose up --build -d
docker compose ps
```

Open the app at <http://localhost:3001>. The API is also available at <http://localhost:8080>. To stop the services, run:

```bash
docker compose down
```

To also delete the local database volume and its data, run `docker compose down -v`.

The Compose database credentials are intended for local development only. Change them before using this setup outside a local machine.

## 4 - GitHub Actions with a local runner

`.github/workflows/local-ci.yml` builds both application images, starts the Compose services, checks the frontend and API, and stops the services after each push. GitHub Actions only dispatches the job; the build runs on the machine hosting the self-hosted runner.

1. Keep the Docker engine running and available in Debian. If you use Docker Desktop on Windows, enable its WSL integration for Debian.
2. In the fork on GitHub, open **Settings → Actions → Runners → New self-hosted runner**, select **Linux** and **x64**, then follow GitHub's current instructions to download and extract the runner into a folder outside this repository (for example, `~/actions-runner` in Debian).
3. In Debian, use the `config.sh` command GitHub displays, adding the custom label `docker` with `--labels docker`. The registration token is short-lived; copy it directly from GitHub and do not commit it or send it in chat.
4. Start the runner from that Debian terminal with `./run.sh`. Keep the terminal open while jobs need to run. For a persistent service, follow GitHub's official Linux runner service instructions after verifying the runner works interactively.
5. Push a commit to the fork. In **Actions**, confirm that **Local self-hosted CI** runs on the machine and finishes green. The runner must remain online; a stopped local machine cannot execute jobs.

To run the same pipeline checks manually from the repository root in Debian, use `docker compose build`, `docker compose up -d`, check <http://localhost:3001> and <http://localhost:8080/categories>, then run `docker compose down`.
