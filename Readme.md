# 🏥 MedFlow AI – Offline Intelligent Symptom Triage Builder

> An offline-first, customizable decision-tree-based triage system that enables frontline healthcare workers to perform structured, risk-scored patient assessment without internet dependency.

---

# 1. Problem Statement

## Problem Title
Rigid and Inconsistent Symptom Triage in Low-Resource Healthcare Settings

## Problem Description
In primary care settings, rural clinics, and field health programs, frontline healthcare workers rely on static paper-based flowcharts and manual symptom checklists to assess patient urgency. These systems are difficult to update, hard to navigate during high-pressure situations, and lack structured risk scoring or conditional logic.

This results in inconsistent triage decisions, delayed identification of high-risk cases, and increased cognitive burden on healthcare workers.

## Target Users
- Community Health Workers (ASHA workers)
- Nurses in PHCs
- Paramedics
- Rural clinic staff
- Field medical teams
- Primary care administrators

## Existing Gaps
- Paper-based flowcharts are difficult to modify
- No dynamic conditional branching
- No embedded risk scoring logic
- Lack of offline digital tools
- No standardized triage execution interface
- Poor scalability of updated protocols

---

# 2. Problem Understanding & Approach

## Root Cause Analysis

| Root Cause | Impact |
|------------|--------|
| Static triage protocols | Hard to adapt to regional needs |
| Manual navigation | Increased cognitive load |
| No scoring mechanism | Inconsistent urgency classification |
| Internet dependency | Not usable in rural areas |
| Poor documentation | No structured audit trail |

## Solution Strategy

We propose building a:

**Customizable, offline-first triage flowchart builder with embedded decision logic and risk scoring engine.**

The system will:
- Digitize triage flowcharts
- Enable drag-and-drop customization
- Embed conditional branching
- Automatically compute risk scores
- Run completely offline

---

# 3. Proposed Solution

## Solution Overview
MedFlow AI provides a visual flowchart builder where medical administrators can design triage decision trees and deploy them as offline triage applications for healthcare workers.

## Core Idea

The system operates in two modes:

### 1️⃣ Admin Mode (Builder)
- Create decision-tree-based protocols
- Assign conditional logic & scoring
- Export offline package

### 2️⃣ Triage Mode (Execution)
- Healthcare worker answers guided prompts
- System navigates decision tree
- Risk score automatically computed
- Outputs urgency level + recommended action

## Key Features
- Drag-and-drop flowchart builder
- Conditional branching logic
- Risk scoring engine
- Color-coded priority classification (Red / Yellow / Green)
- Offline-first architecture
- Protocol version control
- Printable triage summary
- Multi-language support (Future Scope)

---

# 4. System Architecture

## High-Level Flow

User → Frontend → Decision Engine → Risk Scoring Module → Local Database → Priority Output

## Architecture Description

### Frontend
- Flowchart Builder UI (Admin)
- Guided Triage Interface (Healthcare Worker)

### Backend / Logic Layer
- Parses decision-tree JSON
- Evaluates conditional branching
- Calculates cumulative risk score

### Model Layer
- Rule-based scoring engine
- Risk classification thresholds

### Database
- Stores flowcharts
- Stores triage session logs
- Local storage (IndexedDB / SQLite)

### Offline Support
- Progressive Web App (Service Workers)
OR
- Electron Desktop Application

---

## Architecture Diagram

(Add system architecture diagram image here)

---

# 5. Database Design

## Entities
- User
- Flowchart
- Node
- Condition
- TriageSession
- RiskScore

## ER Diagram
(Add ER diagram image here)

## ER Diagram Description

### Flowchart
Stores triage protocol metadata.

### Node
Represents each decision node in the tree.

### Condition
Defines branching logic linked to nodes.

### TriageSession
Stores each patient assessment session.

### RiskScore
Stores computed score and final classification.

---

# 6. Dataset Selected

## Dataset Name
Simulated Symptom-Risk Mapping Dataset

## Source
- WHO triage guidelines (reference)
- Public emergency symptom references
- Manually curated rule-based dataset

## Data Type
Structured symptom-condition mapping

## Selection Reason
Ensures explainability, transparency, and offline compatibility.

## Preprocessing Steps
- Symptom normalization
- Risk weight assignment
- Threshold calibration

---

# 7. Model Selected

## Model Name
Rule-Based Risk Scoring Model

## Selection Reasoning
- Transparent & explainable
- Suitable for healthcare decision support
- Lightweight and offline-compatible
- No heavy training requirement

## Alternatives Considered
- Decision Trees
- Random Forest
- Logistic Regression

## Evaluation Metrics
- Classification accuracy
- Sensitivity (Emergency detection)
- Specificity
- Consistency of output

---

# 8. Technology Stack

## Frontend
- React
- React Flow
- Tailwind CSS

## Backend
- Node.js
- Express.js

## ML / AI
- Rule-based scoring engine

## Database
- IndexedDB (PWA mode)
OR
- SQLite (Electron mode)

## Deployment
- Progressive Web App (Offline-first)
OR
- Electron Desktop Application

---

# 9. API Documentation & Testing

## API Endpoints

### 1️⃣ Create Flowchart
POST /create-flowchart

### 2️⃣ Evaluate Triage
POST /evaluate-triage

### 3️⃣ Get Flowchart
GET /flowchart/:id

(Add Postman / Thunder Client screenshots here)

---

# 10. Module-wise Development & Deliverables

## Checkpoint 1: Research & Planning
- Finalized problem statement
- Architecture draft
- UI wireframes

## Checkpoint 2: Backend Development
- Decision engine logic
- Risk scoring module
- API endpoints

## Checkpoint 3: Frontend Development
- Flowchart builder UI
- Triage execution interface

## Checkpoint 4: Model Configuration
- Risk scoring calibration
- Threshold definition

## Checkpoint 5: Model Integration
- Frontend + backend integration
- Live triage evaluation

## Checkpoint 6: Deployment
- Offline-ready build
- Demo-ready version

---

# 11. End-to-End Workflow

1. Admin creates triage protocol
2. Protocol stored locally
3. Healthcare worker starts triage session
4. Answers guided symptom prompts
5. System evaluates decision tree
6. Risk score calculated
7. Priority level displayed
8. Session stored for audit

---

# 12. Demo & Video

Live Demo Link: (Add here)  
Demo Video Link: (Add here)  
GitHub Repository: (Add here)

---

# 13. Hackathon Deliverables Summary

✔ Clear problem definition  
✔ Defined user persona  
✔ Offline-first system architecture  
✔ Risk scoring engine  
✔ Structured database design  
✔ Functional prototype  
✔ Complete documentation  

---

# 14. Team Roles & Responsibilities

| Member Name | Role | Responsibilities |
|------------|------|-----------------|
| KD | System Architect | Architecture, Backend Logic |
| Nitin | Frontend Developer | UI & Flowchart Builder |
| Nayan | Data & Model Engineer | Risk scoring logic |

---

# 15. Future Scope & Scalability

## Short-Term
- Multi-language support
- Cloud sync option
- Analytics dashboard

## Long-Term
- AI-assisted protocol optimization
- Integration with EMR systems
- Real-time epidemiological monitoring
- Android mobile deployment
- National-scale implementation

---

## 🚀 Vision

To standardize frontline medical triage through intelligent, explainable, and offline-ready decision support systems that improve patient prioritization and healthcare efficiency.