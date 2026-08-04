# AI-Driven Career Recommendation & Resume Analyzer

> **An intelligent AI-powered career guidance platform that leverages Natural Language Processing (NLP), Machine Learning, and semantic similarity models to analyze resumes, evaluate ATS compatibility, recommend career paths, and generate personalized learning roadmaps.**

---

# Table of Contents

* Overview
* Problem Statement
* Objectives
* Key Features
* System Workflow
* System Architecture
* AI Pipeline
* Technology Stack
* Project Structure
* Database Design
* API Endpoints
* Machine Learning Approach
* Resume Scoring Engine
* Recommendation Engine
* Installation
* Running the Project
* Future Enhancements
* Project Highlights
* Learning Outcomes
* License

---

# Overview

The **AI-Driven Career Recommendation & Resume Analyzer** is a full-stack artificial intelligence application designed to bridge the gap between job seekers and industry expectations. The system automatically analyzes resumes, extracts relevant skills using advanced NLP techniques, predicts suitable career roles based on semantic similarity and machine learning, evaluates resume quality for Applicant Tracking Systems (ATS), and recommends personalized learning resources to improve employability.

Unlike traditional resume checkers that rely solely on keyword matching, this platform combines **Natural Language Processing**, **Sentence Embeddings**, **Machine Learning**, and **rule-based analytics** to understand the semantic meaning of resumes and generate intelligent career recommendations.

The application is built with scalability, modularity, and real-world deployment in mind, making it suitable for educational institutions, recruitment platforms, career counseling services, and professional development applications.

---

# Problem Statement

Many students and early-career professionals struggle to identify the most suitable career path due to a lack of personalized guidance. At the same time, recruiters increasingly rely on Applicant Tracking Systems (ATS) that reject resumes lacking relevant keywords, formatting, or technical skills.

Current solutions often provide generic feedback without understanding the candidate's complete profile.

This project addresses these challenges by providing an AI-driven platform capable of:

* Understanding resume content
* Identifying technical and soft skills
* Predicting appropriate career roles
* Measuring ATS compatibility
* Suggesting improvements
* Recommending learning resources for missing skills

---

# Objectives

The primary objectives of this project are:

* Develop an intelligent resume analysis platform using Artificial Intelligence.
* Extract meaningful information from resumes using Natural Language Processing.
* Recommend suitable career roles based on user skills and experience.
* Evaluate resume quality using ATS-inspired scoring metrics.
* Identify skill gaps for target career roles.
* Recommend personalized learning paths.
* Provide an intuitive dashboard for users to visualize their profile and recommendations.
* Build a modular and scalable full-stack application following industry best practices.

---

# Key Features

## Resume Upload

* Upload resumes in PDF format
* DOCX support
* TXT support
* Secure file storage
* Resume history management

---

## Resume Parsing

Automatically extracts:

* Candidate Name
* Email Address
* Contact Number
* Education
* Work Experience
* Technical Skills
* Soft Skills
* Certifications
* Projects
* Achievements

Supported Formats:

* PDF
* DOCX
* TXT

Libraries Used:

* PyMuPDF
* pdfplumber
* python-docx

---

## Natural Language Processing

The NLP pipeline performs:

* Text extraction
* Text cleaning
* Tokenization
* Stop-word removal
* Lemmatization
* Named Entity Recognition (NER)
* Skill extraction
* Semantic embedding generation

Technologies:

* SpaCy
* NLTK
* Sentence-BERT
* Custom Skill Dictionary

---

## AI Skill Extraction

The system intelligently identifies technical and professional skills including:

* Python
* Java
* C++
* JavaScript
* TypeScript
* React
* Angular
* Vue
* Node.js
* Express
* FastAPI
* Django
* Flask
* Spring Boot
* SQL
* MongoDB
* PostgreSQL
* MySQL
* Redis
* Docker
* Kubernetes
* Jenkins
* AWS
* Azure
* GCP
* Git
* GitHub
* Machine Learning
* Deep Learning
* TensorFlow
* PyTorch
* NLP
* Computer Vision
* Data Analysis
* Power BI
* Tableau
* Excel
* REST APIs
* GraphQL
* Microservices

The skill database can easily be expanded with additional domains.

---

# Career Recommendation Engine

The recommendation engine predicts the most suitable career paths by analyzing:

* Extracted skills
* Academic background
* Projects
* Professional experience
* User interests
* Semantic similarity between resume and job profiles

Recommended roles include:

* Software Engineer
* Full Stack Developer
* Backend Developer
* Frontend Developer
* Machine Learning Engineer
* AI Engineer
* Data Scientist
* Data Analyst
* Business Analyst
* Cloud Engineer
* DevOps Engineer
* Cyber Security Analyst
* QA Engineer
* Mobile Application Developer
* UI/UX Designer
* Product Manager
* Site Reliability Engineer
* Data Engineer

Each recommendation includes:

* Match percentage
* Skill comparison
* Missing skills
* Suggested improvements

---

# Resume Scoring Engine

The Resume Analyzer evaluates resumes across multiple dimensions.

Evaluation Parameters:

* ATS keyword optimization
* Technical skill relevance
* Resume formatting
* Grammar quality
* Project quality
* Experience relevance
* Education alignment
* Career objective quality
* Section completeness
* Overall readability

Example:

| Category          | Score |
| ----------------- | ----: |
| Skills Match      |    92 |
| ATS Compatibility |    87 |
| Formatting        |    90 |
| Grammar           |    85 |
| Project Quality   |    88 |

Overall Resume Score:

**88 / 100**

The system also generates actionable recommendations for improvement.

---

# Personalized Learning Path

Based on missing competencies, the platform recommends structured learning resources.

Examples:

* Coursera
* Udemy
* freeCodeCamp
* Kaggle Learn
* Microsoft Learn
* AWS Skill Builder
* Google Cloud Skills Boost

Learning recommendations are generated according to the target career role.

---

# Dashboard

The interactive dashboard provides:

* Resume Score
* Career Match Percentage
* Skill Distribution
* Missing Skills
* Learning Recommendations
* Resume History
* Career Insights
* Progress Analytics

Visualization Components:

* Pie Charts
* Bar Charts
* Radar Charts
* Progress Indicators
* Interactive Cards

---

# System Workflow

```
User Uploads Resume
            │
            ▼
Document Parsing
            │
            ▼
Text Extraction
            │
            ▼
Text Preprocessing
            │
            ▼
Natural Language Processing
            │
            ▼
Skill Extraction
            │
            ▼
Sentence Embedding Generation
            │
            ▼
Career Recommendation Model
            │
            ▼
Resume Scoring Engine
            │
            ▼
Learning Path Generator
            │
            ▼
Dashboard & Reports
```

---

# System Architecture

```
                        React Frontend
                               │
                               │
                      REST API (Axios)
                               │
                               ▼
                     FastAPI Backend Server
                               │
     ┌───────────────┬──────────┴──────────┬───────────────┐
     │               │                     │               │
Resume Parser     NLP Engine      Recommendation API   ATS Engine
     │               │                     │               │
     └───────────────┴──────────┬──────────┴───────────────┘
                                │
                     Machine Learning Models
                                │
                                ▼
                         MongoDB Database
```

---

# AI Pipeline

```
Resume Upload
      │
      ▼
Extract Resume Text
      │
      ▼
Clean & Normalize Text
      │
      ▼
Tokenization
      │
      ▼
Named Entity Recognition
      │
      ▼
Skill Extraction
      │
      ▼
Sentence-BERT Embeddings
      │
      ▼
Career Similarity Matching
      │
      ▼
Resume Score Generation
      │
      ▼
Learning Recommendation
      │
      ▼
Final Dashboard
```

---

# Technology Stack

## Frontend

* React.js
* Tailwind CSS
* Material UI
* Axios
* React Router
* Chart.js

## Backend

* Python
* FastAPI
* Uvicorn
* Pydantic
* SQLAlchemy (Optional)

## Artificial Intelligence

* SpaCy
* Sentence Transformers
* Sentence-BERT
* NLTK
* Scikit-learn

## Machine Learning

* Random Forest
* Support Vector Machine (SVM)
* Logistic Regression
* Cosine Similarity
* TF-IDF Vectorization

## Database

* MongoDB

Optional:

* PostgreSQL

## File Processing

* PyMuPDF
* pdfplumber
* python-docx

---

# Project Structure

```
career-recommender/
│
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   ├── models/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── schemas/
│   │   ├── config.py
│   │   ├── database.py
│   │   └── main.py
│   │
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── assets/
│   │   └── App.jsx
│   │
│   └── package.json
│
├── ml/
│   ├── datasets/
│   ├── notebooks/
│   ├── models/
│   ├── embeddings/
│   └── training/
│
├── docs/
├── screenshots/
├── README.md
└── LICENSE
```

---

# Database Design

## User

* user_id
* name
* email
* password_hash
* created_at

## Resume

* resume_id
* user_id
* file_path
* parsed_text
* uploaded_at

## Skills

* skill_id
* resume_id
* skill_name

## Career Recommendation

* recommendation_id
* user_id
* recommended_roles
* match_score
* generated_at

---

# REST API Endpoints

## Authentication

| Method | Endpoint           |
| ------ | ------------------ |
| POST   | /api/auth/register |
| POST   | /api/auth/login    |

## Resume

| Method | Endpoint                  |
| ------ | ------------------------- |
| POST   | /api/resume/upload        |
| GET    | /api/resume/{id}          |
| GET    | /api/resume/user/{userId} |

## Recommendation

| Method | Endpoint                     |
| ------ | ---------------------------- |
| POST   | /api/recommendation/generate |
| GET    | /api/recommendation/{userId} |

## Resume Score

| Method | Endpoint          |
| ------ | ----------------- |
| POST   | /api/resume/score |

## Learning Path

| Method | Endpoint                  |
| ------ | ------------------------- |
| GET    | /api/learning-path/{role} |

---

# Machine Learning Approach

The recommendation engine combines semantic search and supervised learning techniques.

### Text Representation

* Sentence-BERT Embeddings
* TF-IDF Vectorization

### Similarity Calculation

* Cosine Similarity

### Classification Models

* Random Forest
* Support Vector Machine
* Logistic Regression

Evaluation Metrics

* Accuracy
* Precision
* Recall
* F1-Score

---

# Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/career-recommendation-system.git

cd career-recommendation-system
```

## Backend

```bash
cd backend

python -m venv venv

source venv/bin/activate

# Windows
venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

## Frontend

```bash
cd frontend

npm install

npm run dev
```

---

# Future Enhancements

* GPT-powered Resume Rewriting
* AI Career Chatbot
* Resume Version Comparison
* LinkedIn Profile Analysis
* GitHub Portfolio Evaluation
* Job Description Matching
* Interview Preparation Assistant
* AI Cover Letter Generator
* Resume Ranking System
* Multi-language Resume Analysis
* Company-specific Resume Optimization
* Chrome Extension for Instant Job Match Analysis

---

# Project Highlights

* AI-powered semantic career recommendation
* End-to-end resume analysis pipeline
* ATS compatibility evaluation
* Advanced NLP-based skill extraction
* Modular FastAPI backend architecture
* Interactive React dashboard
* Scalable and production-ready design
* Clean RESTful API architecture
* Machine Learning–based recommendation engine
* Personalized learning roadmap generation

---

# Learning Outcomes

This project demonstrates practical expertise in:

* Full-Stack Web Development
* FastAPI Backend Development
* React Frontend Development
* REST API Design
* JWT Authentication
* Resume Parsing
* Natural Language Processing
* Named Entity Recognition
* Sentence Embeddings
* Machine Learning Model Development
* Semantic Search
* Recommendation Systems
* Database Design
* Data Visualization
* Deployment of AI Applications

---

# License

This project is licensed under the **MIT License**.

---

# Author

Tiya Roy

GitHub: [https://github.com/yourusername](https://github.com/codinggirl9)

LinkedIn: [https://linkedin.com/in/yourprofile](https://www.linkedin.com/in/tiya-roy-a9190036a/)

Email: [your.email@example.com](tiyaroy998@gmail.com)

---

## ⭐ Star This Repository

If you found this project helpful or interesting, consider giving it a **⭐ Star** on GitHub. Your support helps improve the project and motivates future development.
