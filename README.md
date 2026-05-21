# Big Data E-commerce Project

## 📌 Overview

This project is a web-based e-commerce management system developed with:

* **Node.js**
* **Express.js**
* **MongoDB**
* **REST API Architecture**

The application allows management of:

* Products
* Categories
* Database collections
* API communication between frontend and backend

The project demonstrates the use of NoSQL databases and backend technologies commonly used in Big Data and scalable web applications.

---

# 🏗️ Project Structure

```bash
interface_user/
│
├── app.js                 # Main Express server
├── db.js                  # MongoDB database connection
├── package.json           # Project dependencies
│
├── public/                # Static frontend files
│   ├── index.html
│   ├── css/
│   └── js/
│
├── routes/                # API routes
│   ├── produits.js
│   └── categories.js
│
├── node_modules/  # Installed dependencies
│
├── rapport/
│
│
├── commandes/
│       
└── README.md

---
```
## 📄 Project Documentation

### Report

The project report is available in:

```text
rapport/MINI-PROJET_BIG_DATA.pdf
```

The report contains:
- NoSQL modeling
- UML class diagram
- Embedding vs Referencing strategy
- MongoDB implementation
- Aggregation queries
- MapReduce
- Web interface explanation

---

## 🧪 MongoDB Commands

MongoDB queries and commands used in the project are available in:

```text
commandes/mongodb_commands.txt
```

This file contains:
- CRUD queries
- Aggregation pipelines
- `$lookup`
- MapReduce queries
- Update operations
- Filtering and sorting queries
---

# ⚙️ Technologies Used

## Backend

* Node.js
* Express.js
* MongoDB

## Database

* MongoDB NoSQL Database

## Frontend

* HTML
* CSS
* JavaScript

---

# 📦 Prerequisites

Before running the project, install:

* Node.js (v18 or higher recommended)
* npm
* MongoDB Community Server
* VS Code (optional)

---

# 🚀 Installation

## 1. Clone the repository

```bash
git clone <repository-url>
```

Example:

```bash
git clone https://github.com/USERNAME/REPOSITORY.git
```

---

## 2. Open the project

```bash
cd interface_user
```

---

## 3. Install dependencies

```bash
npm install
```

---

# 🗄️ Configure MongoDB

Make sure MongoDB is installed and running locally.

Default MongoDB configuration used in the project:

```js
mongodb://localhost:27017
```

Database name:

```text
ecommerce_db
```

---

# ▶️ Run the Project

Start the server:

```bash
node app.js
```

or with nodemon:

```bash
npx nodemon app.js
```

---

# 🌐 Access the Application

Open your browser and go to:

```text
http://localhost:3000
```

---

# 🔌 API Endpoints

## Products

### Get all products

```http
GET /api/produits
```

### Create a product

```http
POST /api/produits
```

---

## Categories

### Get all categories

```http
GET /api/categories
```

### Create a category

```http
POST /api/categories
```

---

# 📊 Big Data Concepts Used

This project introduces several Big Data related concepts:

* NoSQL database management with MongoDB
* Handling large collections of data
* REST API architecture
* Scalable backend structure
* Data organization using collections and documents
* JSON-based data exchange

---

# 🔐 Project Features

* Product management
* Category management
* MongoDB integration
* REST API communication
* Dynamic data handling
* Modular backend structure

---

# 🛠️ Useful Commands

## Install dependencies

```bash
npm install
```

## Start project

```bash
node app.js
```

## Run with auto reload

```bash
npx nodemon app.js
```

---
# 📄 Future Improvements

* Authentication system
* Admin dashboard
* Product image upload
* Search and filtering
* Docker support
* Cloud database deployment

---

# 👤 Authoress 

Eya Iben Radhouane

---

# 📜 License

This project was developed for educational purposes.
