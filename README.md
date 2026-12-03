Disclosure Consistency Reviewer & Evidence Analysis System

Project Overview

The Disclosure Consistency Reviewer is a full-stack web application designed to analyze and compare multiple disclosure documents to identify inconsistencies, missing information, and evidence mismatches.

This system helps reviewers, auditors, and compliance teams automatically detect errors between uploaded documents and generate structured disclosure and evidence reports.

Problem Statement

Manual review of disclosure documents is:

Time-consuming

Error-prone

Difficult to scale

Inconsistent disclosures and weak evidence alignment can lead to compliance risks, legal issues, and audit failures.

Solution

This project provides:

Secure login-based access

Upload of multiple disclosure documents

Automated comparison of files

Highlighting of errors, mismatches, and missing fields

Structured disclosure & ledger-evidence reports

 Key Features
 Authentication

Login page before accessing the application

Session-based access control

 Professional UI

Black & Blue modern theme

Clean, minimal, enterprise-style design

 File Upload

Upload two disclosure/evidence files (PDF / TXT / DOCX)

Client-side validation before processing

 Error Detection

Identifies:

Missing disclosures

Conflicting values

Evidence mismatches

Shows:

Error type

File name

Section reference

 Reports

Disclosure Consistency Report

Ledger & Evidence Summary Report (with minor variance detection)

 System Architecture

Frontend

React (Vite)

Tailwind CSS

Axios

Backend

Node.js

Express.js

Processing

Text extraction

Section comparison

Rule-based inconsistency detection

Technology Stack
Layer	Technology
Frontend	React, Vite, Tailwind CSS
Backend	Node.js, Express
File Handling	Multer
Parsing	PDF / Text parsers
Auth	Basic Login (JWT / Session)
Version Ctrl	Git & GitHub
 Project Workflow

User logs into the system

Uploads two disclosure/evidence documents

Backend extracts and processes text

System compares disclosures line-by-line

Errors and mismatches are detected

Results are displayed with clear highlights

Final reports are generated

 Sample Use Case

Compliance review

Audit preparation

Legal disclosure validation

Financial evidence verification

 Future Enhancements

AI-based semantic comparison

OCR support for scanned PDFs

Role-based access (Admin / Reviewer)

Export reports as PDF

Dashboard analytics

 How to Run the Project
# Frontend
npm install
npm run dev

# Backend
npm install
node server.js
```
🔹 Folder Structure (Simplified)
disclosure-reviewer/
│
├── frontend/
│   ├── src/
│   ├── components/
│   └── App.jsx
│
├── backend/
│   ├── routes/
│   ├── controllers/
│   └── server.js
│
└── README.md
```



Ragu Apoorva
Final-Year Software Engineering Student
Full-Stack Developer
