# 🔍 Khojx — Campus Lost & Found

### Report it. Find it. Claim it with proof. Hand it over on the record.

A secure campus lost-and-found platform featuring private ownership verification, role-based staff access, and a tamper-evident custody history.

<p align="center">
  <a href="https://campus-lost-and-found-platform.vercel.app/">
    <img src="https://img.shields.io/badge/Live-Demo-success?style=for-the-badge&logo=vercel" alt="Live Demo"/>
  </a>
  <img src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js" alt="Next.js"/>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react" alt="React"/>
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb" alt="MongoDB"/>
  <img src="https://img.shields.io/badge/Authentication-JWT-orange?style=for-the-badge" alt="JWT"/>
</p>

<p align="center">
  <a href="https://campus-lost-and-found-platform.vercel.app/">🌐 Live Demo</a>
</p>

---

## 📌 Table of Contents

- [Overview](#-overview)
- [The Problem](#-the-problem)
- [Objectives](#-objectives)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [System Architecture](#-system-architecture)
- [Project Structure](#-project-structure)
- [How It Works](#-how-it-works)
- [Item Lifecycle](#-item-lifecycle)
- [Tamper-Evident Custody Chain](#-tamper-evident-custody-chain)
- [Database Design](#-database-design)
- [API Reference](#-api-reference)
- [Security & Privacy](#-security--privacy)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Deployment](#-deployment)
- [Demo Walkthrough](#-demo-walkthrough)
- [Design Decisions](#-design-decisions)
- [Known Limitations](#-known-limitations)
- [Future Improvements](#-future-improvements)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🚀 Overview

**Khojx** is a campus lost-and-found web application that helps students report missing belongings, discover found items, and verify ownership before an item is returned.

Traditional lost-and-found systems often depend on WhatsApp groups, notice boards, or informal communication. Khojx brings these activities into one centralized platform.

The platform introduces a private ownership verification mechanism where the finder creates a question about a found item. A claimant must provide the correct answer to prove ownership.

Once ownership is verified, authorized staff can record the security receipt and final handover.

Every important event is stored in a hash-linked custody history, allowing the application to detect modifications to previously recorded events.

### 🎯 Core Concept

**Report → Discover → Verify Ownership → Security Receipt → Final Handover**

## ❗ The Problem

Traditional campus lost-and-found systems have several problems:

| Problem | Traditional Approach | Khojx Solution |
|---|---|---|
| Discoverability | WhatsApp groups and notice boards | Centralized searchable listings |
| Ownership verification | Anyone can claim an item | Private question and answer verification |
| Accountability | No proper handover record | Staff-recorded custody history |
| Transparency | No reliable event history | Hash-linked audit trail |
| Accessibility | Information scattered across platforms | One centralized web application |

## 🎯 Objectives

- Provide a centralized platform for reporting lost and found belongings.
- Make item discovery easier through search and category filters.
- Protect private ownership verification information.
- Implement secure authentication and role-based authorization.
- Allow authorized staff to manage item handovers.
- Maintain a verifiable history of important item-related events.
- Improve transparency and accountability in campus property recovery.

## ✨ Features

### 👨‍🎓 Student Features

- **Create Reports:** Submit lost or found item reports with title, category, location, description, and optional photo.
- **Search & Filter:** Find reports using keywords, item type, and category.
- **Possible Matches:** Discover up to three similar open reports of the opposite type.
- **Ownership Verification:** Answer a private verification question to claim a found item.
- **Attempt Protection:** Three failed verification attempts per user per item.
- **Feedback & Ratings:** Share feedback after successful item handover.
- **AI Chat Assistant:** Ask questions about the platform and search available listings.

### 🛡️ Staff Features

- **Security Receipt:** Record when an item is received by campus security.
- **Final Handover:** Record the transfer of an item to its verified owner.
- **Role-Based Access:** Only authorized staff accounts can perform handover operations.
- **Custody Tracking:** Maintain a record of important item-related activities.

### 🔐 Platform Features

- JWT-based authentication.
- HTTP-only session cookies.
- Password hashing with bcrypt.
- SHA-256 based private answer verification.
- Tamper-evident custody chain.
- Public API responses exclude sensitive information.
- Groq-powered AI assistant.

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React 19 | User interface |
| Framework | Next.js 15 | App Router and API routes |
| Styling | CSS | Responsive UI |
| Animations | Framer Motion | UI transitions |
| Database | MongoDB | Data storage |
| ODM | Mongoose 8 | Database models |
| Authentication | jose / JWT | Session authentication |
| Password Security | bcryptjs | Password hashing |
| Cryptography | Node.js SHA-256 | Answer hashing and custody chain |
| AI Integration | Groq API | Chat assistant |
| Deployment | Vercel | Application hosting |

## 🏗️ System Architecture

```text
              STUDENT / STAFF
                     |
                     v
              Next.js Frontend
               (React 19)
                     |
                     v
              Next.js API Routes
                     |
          +----------+----------+
          |          |          |
          v          v          v
       Auth API   Items API   Chat API
          |          |          |
          v          v          v
       JWT Auth   Business    Groq API
                  Logic
                     |
          +----------+----------+
          |                     |
          v                     v
      MongoDB              Hash Helpers
      Database             SHA-256
          |
          v
    User / Item / Feedback
```

### Request Flow

1. The user interacts with the React frontend.
2. The frontend sends requests to Next.js API route handlers.
3. Protected routes validate the user's JWT session.
4. Business logic validates permissions and item status.
5. Mongoose communicates with MongoDB.
6. Hash helpers generate and verify ownership and custody hashes.
7. The API returns the appropriate response to the frontend.

## 📂 Project Structure

```text
Khojx/
│
├── app/
│   ├── api/
│   │   ├── auth/
│   │   ├── items/
│   │   ├── feedback/
│   │   └── chat/
│   │
│   ├── page.js
│   └── ...
│
├── components/
│   ├── Navbar
│   ├── Footer
│   ├── Chatbot
│   └── ...
│
├── lib/
│   ├── db.js
│   ├── auth.js
│   └── chain.js
│
├── models/
│   ├── User
│   ├── Item
│   └── Feedback
│
├── public/
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

*Note: This is a representative structure. Refer to the actual repository for the complete file structure.*

## ⚙️ How It Works

### 1. Reporting a Lost or Found Item

- A student registers or logs in.
- Selects Lost or Found.
- Enters the item's title, category, location, and description.
- Optionally uploads a photo.
- For found items, the finder also provides a private verification question and answer.
- The server normalizes and hashes the answer using SHA-256.
- The initial custody event is recorded.

The original verification answer is not stored in plain text.

### 2. Finding an Item

Users can:

- Search using keywords.
- Filter by Lost or Found.
- Filter by category.
- View item details.
- Explore possible matching reports.

The matching mechanism currently uses keyword overlap rather than machine learning.

### 3. Claiming an Item

- A signed-in user opens a found item.
- The user answers the private verification question.
- The server normalizes and hashes the submitted answer.
- The generated digest is compared with the stored digest.
- A successful match changes the status to `claimed`.
- An `ownership_verified` event is added to the custody chain.

Failed attempts are limited to three per user per item.

### 4. Staff Handover

After ownership verification:

1. Authorized staff records `received_by_security`.
2. Staff verifies the handover process.
3. Staff records `handed_over`.
4. The item status changes to `handed_over`.
5. The item becomes eligible for feedback.

## 🔄 Item Lifecycle

```text
        REPORT CREATED
              |
              v
          OPEN ITEM
              |
              v
     OWNERSHIP VERIFIED
              |
              v
          CLAIMED
              |
              v
     SECURITY RECEIPT
              |
              v
       FINAL HANDOVER
              |
              v
        HANDED OVER
```

| Status | Meaning |
|---|---|
| `open` | Item is available for action |
| `claimed` | Ownership has been successfully verified |
| `handed_over` | Staff has recorded the final transfer |

**Important:** An item cannot be marked as handed over while its status is still `open`.

## 🔗 Tamper-Evident Custody Chain

One of the core features of Khojx is its hash-linked custody history.

Every important event is recorded with:

| Field | Description |
|---|---|
| Action | Event performed |
| Actor | Person who performed the event |
| Note | Optional event description |
| Time | Event timestamp |
| Previous Hash | Hash of the preceding event |
| Hash | SHA-256 digest of the current event |

### How It Works

Each event is linked to the previous event through its hash.

```text
GENESIS
   |
   v
Event 1: reported_found
   |
   v
Event 2: ownership_verified
   |
   v
Event 3: received_by_security
   |
   v
Event 4: handed_over
```

Conceptually:

```text
H1 = SHA256(GENESIS + Event1Data)

H2 = SHA256(H1 + Event2Data)

H3 = SHA256(H2 + Event3Data)

H4 = SHA256(H3 + Event4Data)
```

When an item detail page is requested, the application recomputes the event hashes and checks the links.

If an event is modified, its hash validation fails and subsequent links become invalid.

The application exposes a `chainValid` result to indicate whether the recorded chain passes verification.

**Note:** This is not blockchain technology. It is an application-level tamper-evident hash chain. It can detect modifications to the recorded sequence but cannot prevent a privileged database operator from rewriting the entire history and recomputing the hashes.

## 🗄️ Database Design

Khojx uses MongoDB with Mongoose.

### User Collection

| Field | Description |
|---|---|
| name | User display name |
| email | Unique email address |
| password | bcrypt password hash |
| role | student or staff |
| timestamps | Created and updated dates |

### Item Collection

| Field | Description |
|---|---|
| kind | lost or found |
| title | Item title |
| description | Item description |
| category | Item category |
| location | Last known or found location |
| photo | Optional image data URL |
| secretQ | Private verification question |
| secretHash | SHA-256 verification digest |
| reporter | User reference |
| status | open, claimed, handed_over |
| claims | Private claim-attempt records |
| custody | Hash-linked custody events |
| timestamps | Created and updated dates |

### Feedback Collection

| Field | Description |
|---|---|
| item | Reference to handed-over item |
| display name | Name shown with feedback |
| rating | Rating from 1 to 5 |
| comment | Feedback message |
| timestamps | Created and updated dates |

## 🔌 API Reference

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| GET | `/api/items` | List and search reports | Public |
| POST | `/api/items` | Create an item report | Authenticated |
| GET | `/api/items/:id` | Item details and possible matches | Public |
| POST | `/api/items/:id/claim` | Verify ownership | Authenticated |
| POST | `/api/items/:id/handover` | Record receipt or handover | Staff |
| POST | `/api/auth/register` | Register an account | Public |
| POST | `/api/auth/login` | Login | Public |
| GET | `/api/auth/me` | Get current user | Authenticated |
| POST | `/api/auth/logout` | Logout | Authenticated |
| GET | `/api/feedback` | Retrieve feedback | Public |
| POST | `/api/feedback` | Submit feedback | Currently public |
| POST | `/api/chat` | AI chat interaction | Public |

## 🔒 Security & Privacy

Security is an important part of Khojx.

| Security Area | Implementation |
|---|---|
| Password Protection | bcrypt hashing |
| Authentication | JWT signed sessions |
| Session Storage | HTTP-only cookies |
| Session Expiry | 7 days |
| Authorization | Role-based access control |
| Ownership Verification | SHA-256 digest comparison |
| Claim Protection | Three failed attempts per user per item |
| Public API | Excludes private fields |
| Search Protection | Escaped regular expressions |
| Audit History | Hash-linked custody events |

### Important Security Considerations

- Verification answers are never stored in plain text.
- Private hashes, claim records, reporter references, and custody arrays are excluded from public item responses.
- Staff permissions are checked on protected handover routes.
- Staff accounts are provisioned using the `STAFF_EMAILS` environment variable.
- Verification answers should be specific and difficult to guess.

SHA-256 is a hashing algorithm, not encryption. Weak verification answers may be vulnerable to offline guessing if their digest is exposed.

## 💻 Getting Started

Follow these instructions to run Khojx locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB or MongoDB Atlas account
- Git
- Groq API key (optional, for chatbot functionality)

### 1. Clone the Repository

```bash
git clone <your-repository-url>
```

```bash
cd <your-repository-folder>
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create Environment File

Create a `.env.local` file in the project root.

```env
MONGODB_URI=mongodb://127.0.0.1:27017/campus-lost-found

JWT_SECRET=your-long-random-secret

STAFF_EMAILS=staff@example.edu,security@example.edu

GROQ_API_KEY=your-groq-api-key
```

### 4. Start Development Server

```bash
npm run dev
```

### 5. Open in Browser

```text
http://localhost:3000
```

Congratulations! Your local Khojx application is running.

## 🔑 Environment Variables

| Variable | Required | Description |
|---|---|---|
| `MONGODB_URI` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | Secret used for signing JWT tokens |
| `STAFF_EMAILS` | Yes | Comma-separated authorized staff emails |
| `GROQ_API_KEY` | Optional | API key for chatbot functionality |

**Security Reminder:** Never upload `.env.local` or expose private API keys on GitHub.

## ☁️ Deployment on Vercel

Khojx is deployed using Vercel.

### Deployment Steps

1. Push your project to GitHub.
2. Log in to [Vercel](https://vercel.com/).
3. Import your GitHub repository.
4. Configure the environment variables.
5. Connect your MongoDB Atlas database.
6. Deploy the application.
7. Test authentication, reporting, claiming, and handover features.

Environment variable changes require a new deployment to take effect.

### 🌐 Live Application

**[https://campus-lost-and-found-platform.vercel.app/](https://campus-lost-and-found-platform.vercel.app/)**

## 🧪 Demo Walkthrough

You can explore the following workflow using test accounts.

| Step | Action | Expected Result |
|---|---|---|
| 1 | Open homepage | Browse available listings |
| 2 | Register as student | Student account created |
| 3 | Create a found report | Report appears in listings |
| 4 | Submit wrong answer | Ownership verification fails |
| 5 | Submit correct answer | Item status becomes claimed |
| 6 | Log in as staff | Staff features become available |
| 7 | Record security receipt | Custody event added |
| 8 | Complete handover | Status becomes handed_over |
| 9 | Check custody history | Chain verification result displayed |

Use fictional details and made-up verification answers during testing.

Staff functionality requires an email configured in `STAFF_EMAILS`.

## 🧠 Design Decisions

### Why Next.js?

Next.js provides frontend pages and API route handlers within a single application, simplifying development and deployment.

### Why MongoDB?

MongoDB's document-oriented structure is suitable for storing item reports, claim attempts, and custody events.

### Why SHA-256?

SHA-256 allows the server to compare verification answers without storing their original values.

### Why Separate Claimed and Handed Over?

Ownership verification and physical item transfer are two different processes. Separating them improves accountability and prevents unauthorized handovers.

### Why a Hash Chain?

A normal event log can be silently modified. Linking events with hashes makes changes to the recorded sequence detectable during verification.

## ⚠️ Known Limitations

- Possible matches use keyword overlap rather than semantic search.
- Images are stored as data URLs in MongoDB, which is not ideal for large-scale production.
- The custody chain does not prevent complete rewriting by privileged database operators.
- Staff provisioning through `STAFF_EMAILS` is prototype-level.
- Feedback submission currently does not require authentication.
- The chatbot requires a valid Groq API key.
- Geolocation depends on browser permissions and configuration.
- Automated tests are not yet included.

## 🚀 Future Improvements

- [ ] Automated testing for authentication and authorization.
- [ ] Move image storage to cloud object storage.
- [ ] Add pagination and indexed search.
- [ ] Implement AI-powered semantic item matching.
- [ ] Require authentication for feedback submissions.
- [ ] Add email and notification alerts.
- [ ] Improve staff dashboard and analytics.
- [ ] Add monitoring and application logging.
- [ ] Periodically anchor custody hashes outside the primary database.
- [ ] Improve production-level security and validation.

## 🛠️ Troubleshooting

| Problem | Possible Solution |
|---|---|
| Database connection failed | Verify `MONGODB_URI` and database access |
| Login not working | Check `JWT_SECRET` and session cookies |
| Account not recognized as staff | Verify the email in `STAFF_EMAILS` |
| Chatbot not responding | Check `GROQ_API_KEY` |
| Handover rejected | Ensure the item is claimed and the account is staff |
| Claim attempts blocked | Three failed attempts have been reached |

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

1. Fork the repository.
2. Create a new branch.

```bash
git checkout -b feature/your-feature
```

3. Commit your changes.

```bash
git commit -m "Add your feature"
```

4. Push the branch.

```bash
git push origin feature/your-feature
```

5. Open a Pull Request describing your changes.

## 📄 License

This project is available for educational and demonstration purposes. Add a LICENSE file to the repository if you intend to distribute it under a specific open-source license.

---

<p align="center">
  <b>🔍 Khojx — Making Campus Lost & Found Smarter, Safer, and More Accountable.</b>
</p>

<p align="center">
  Built with ❤️ using Next.js, React, and MongoDB.
</p>
q2  1
