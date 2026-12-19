# 🤖 AI Resume Analyzer

<p align="center">
  <b>An intelligent web-based resume analysis system that helps candidates evaluate their resumes against specific job descriptions.</b>
</p>

---

## 📌 About The Project

AI Resume Analyzer is a web application designed to simplify the resume evaluation process. It analyzes uploaded resumes against job descriptions, identifies relevant skills, highlights missing qualifications, and provides useful feedback to help candidates improve their resumes.

The application aims to help job seekers understand how well their profiles match specific job opportunities.

## 🎯 Project Objectives

- Automate the resume analysis process.
- Evaluate resume compatibility with job descriptions.
- Identify matching and missing skills.
- Generate an ATS-style compatibility score.
- Provide actionable resume improvement suggestions.
- Help candidates make better career decisions.

## ✨ Key Features

- 📄 **Resume Upload:** Upload resumes in supported PDF or DOCX formats.
- 🔍 **Resume Parsing:** Extract relevant information such as skills, education, and experience.
- 📊 **ATS Compatibility Score:** Calculate a compatibility score based on resume and job description matching.
- 🧠 **Skill Matching:** Identify skills that match the job requirements.
- ⚠️ **Skill Gap Analysis:** Highlight missing or insufficiently represented skills.
- 💡 **Improvement Suggestions:** Provide recommendations to improve resume quality.
- 📈 **Analysis Dashboard:** Display results in an organized and understandable format.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| 🌐 HTML | Frontend structure |
| 🎨 CSS | Styling and user interface |
| ⚡ JavaScript | Frontend functionality |
| ☕ Java | Backend programming |
| 🍃 Spring Boot | Backend framework and REST APIs |
| 🐬 MySQL | Database management |
| 📦 Maven | Dependency management and build automation |

## 🏗️ Project Architecture

The application follows a frontend-backend-database architecture.

```text
       👤 USER
          |
          ▼
   🌐 FRONTEND
  HTML / CSS / JS
          |
          ▼
    ☕ BACKEND
     Spring Boot
          |
     ┌────┴─────┐
     ▼          ▼
  Resume     Analysis
  Parsing    Engine
     |          |
     └────┬─────┘
          |
          ▼
     🐬 MySQL
       Database
          |
          ▼
   📊 ANALYSIS RESULTS
```

## 📂 Project Structure

```text
AI-Resume-Analyzer/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   │           └── application.properties
│   └── pom.xml
│
├── database/
│   └── schema.sql
│
├── screenshots/
│
├── README.md
└── .gitignore
```

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### 1️⃣ Prerequisites

Make sure you have installed:

- Java JDK 17 or compatible project version
- Apache Maven
- MySQL Server
- Visual Studio Code
- Git

### 2️⃣ Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

```bash
cd AI-Resume-Analyzer
```

### 3️⃣ Configure MySQL Database

Create a database in MySQL:

```sql
CREATE DATABASE resume_analyzer;
```

Update your database credentials in `application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/resume_analyzer
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

⚠️ Never upload your actual database password to GitHub.

### 4️⃣ Run the Backend

Navigate to the backend directory:

```bash
cd backend
```

Run the Spring Boot application:

```bash
mvn spring-boot:run
```

### 5️⃣ Run the Frontend

Open the frontend `index.html` file in your browser or use the VS Code Live Server extension, according to your project configuration.

## 📸 Application Screenshots

Add screenshots of your actual working application here.

| Section | Screenshot |
|---|---|
| 🏠 Homepage | Add homepage screenshot |
| 📄 Resume Upload | Add upload screenshot |
| 📊 Analysis Dashboard | Add results screenshot |
| 💡 Recommendations | Add feedback screenshot |

## 🔮 Future Enhancements

- 🤖 Integration with advanced AI and NLP models.
- 📑 Support for additional resume formats.
- 🎯 Personalized job recommendations.
- 📈 Advanced resume analytics.
- 🌍 Multi-language resume analysis.
- 🔐 User authentication and profile management.

## 🎓 Academic Project

**Project Name:** AI Resume Analyzer

**Domain:** Artificial Intelligence / Web Development

**Degree:** B.Tech Computer Science and Engineering (Data Science & AI)

**Purpose:** Academic Summer Project Evaluation

## 👨‍💻 Developer

Developed as an academic project to explore full-stack web development, resume processing, and intelligent job compatibility analysis.

---

⭐ If you find this project interesting, consider giving this repository a star!

**Thank you for visiting AI Resume Analyzer!** 🚀
