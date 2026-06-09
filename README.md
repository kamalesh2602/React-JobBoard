# Job Tracker - React Learning Project

## Overview

This project was built with a learning-first approach.

The goal was not simply to create a Job Tracker application, but to understand and apply important React concepts through a practical project.

The application allows users to:

* Add job applications
* Edit job applications
* Delete job applications
* Search jobs
* Filter jobs by status
* View job statistics
* Persist data using localStorage

---

# Features

## Job Management

* Add new job applications
* Edit existing job applications
* Delete job applications
* View detailed job information

## Search & Filter

* Search jobs by company name
* Filter jobs by application status

Available statuses:

* Applied
* Interview
* Rejected
* Offer

## Dashboard

Displays:

* Total Jobs
* Applied Jobs
* Interview Jobs
* Rejected Jobs
* Offer Jobs

## Persistence

* Data is stored in localStorage
* Jobs remain available after page refresh

---

# React Concepts Learned

## 1. React Router

Used to create navigation between different pages without reloading the browser.

### Concepts Covered

* BrowserRouter
* Routes
* Route
* Link
* NavLink
* useNavigate
* useParams

### Where It Was Used

#### Navigation

```text
Dashboard
Add Job
Jobs
```

#### Dynamic Routing

```text
/jobs/:id
/jobs/edit/:id
```

#### Programmatic Navigation

After creating or editing a job:

```text
Form Submit
↓
Navigate to Jobs page
```

using:

```javascript
useNavigate()
```

#### Route Parameters

Used to retrieve job IDs:

```javascript
useParams()
```

---

## 2. React Hook Form

Used to manage forms with less code and better performance.

### Concepts Covered

* useForm
* register
* handleSubmit
* Validation
* Error Messages
* Default Values

### Where It Was Used

#### Add Job Form

* Company
* Role
* Status
* Applied Date

#### Edit Job Form

Existing values were automatically loaded using:

```javascript
defaultValues
```

---

## 3. useMemo

Used to memoize calculated values and avoid unnecessary recalculations.

### Why It Exists

React re-renders components whenever state changes.

Without optimization:

```text
Render
↓
Filter Again
↓
Calculate Again
```

even when the relevant data has not changed.

### Concepts Covered

* Derived Data
* Memoized Filtering
* Memoized Statistics
* Dependency Arrays

### Where It Was Used

#### Job Search

```javascript
filteredJobs
```

depends on:

* jobs
* searchTerm
* statusFilter

#### Dashboard Statistics

```javascript
stats
```

depends on:

* jobs

Statistics were generated using:

```javascript
reduce()
```

instead of multiple filter operations.

---

## 4. useCallback

Used to memoize function references.

### Why It Exists

Functions are recreated on every render.

Example:

```javascript
const deleteJob = () => {}
```

creates a new function each time the component renders.

### Concepts Covered

* Function Recreation
* Stable Function References
* React.memo
* Preventing Unnecessary Child Renders

### Where It Was Used

#### JobCard Component

```javascript
React.memo(JobCard)
```

#### Delete Function

```javascript
useCallback(deleteJob)
```

This prevented unnecessary re-renders of JobCard components.

---

## 5. Context API

Used to share state across multiple pages without prop drilling.

### Why It Exists

Many pages needed access to job data:

```text
Dashboard
Jobs
Add Job
Edit Job
```

Instead of passing props through multiple levels:

```text
App
↓
Page
↓
Component
```

Context provided a centralized store.

### Concepts Covered

* createContext
* useContext
* Provider Pattern
* Shared State

### Where It Was Used

#### JobContext

Managed:

* jobs
* addJob()
* updateJob()
* deleteJob()
* getJob()

---

## 6. localStorage

Used to persist application data.

### Problem

React state resets on refresh:

```text
Refresh
↓
State Lost
```

### Solution

Store jobs in:

```javascript
localStorage
```

### Concepts Covered

* localStorage.getItem()
* localStorage.setItem()
* JSON.parse()
* JSON.stringify()
* useEffect()

### Result

```text
Add Job
↓
Refresh
↓
Data Still Exists
```

---

# Project Structure

```text
src
│
├── components
│   └── JobCard.jsx
│
├── context
│   └── JobContext.jsx
│
├── pages
│   ├── Dashboard.jsx
│   ├── AddJob.jsx
│   ├── Jobs.jsx
│   ├── EditJob.jsx
│   └── JobDetails.jsx
│
├── styles
│   └── app.css
│
├── App.jsx
└── main.jsx
```

---

# Data Flow

```text
Add Job Form
        ↓
React Hook Form
        ↓
Context API
        ↓
Jobs State
        ↓
localStorage
        ↓
Dashboard / Jobs Page
```

---

# Key Takeaways

This project was used to learn how React applications are built using:

* Routing
* Forms
* Shared State
* Derived Data
* Memoization
* Local Storage Persistence

The focus was on understanding:

```text
Why a concept exists
↓
What problem it solves
↓
How to use it correctly
```

rather than simply implementing features.

---

# Technologies Used

* React
* React Router DOM
* React Hook Form
* Context API
* Local Storage
* CSS
* JavaScript (ES6+)

---

# Future Improvements

Possible enhancements:

* Toast Notifications
* Sorting Jobs
* Pagination
* Dark Mode
* Custom useLocalStorage Hook
* Responsive Mobile Design
* Backend Integration (Node.js + MongoDB)
* Authentication

---

## Final Outcome

By completing this project, the following React concepts were practiced in a real-world application:

✅ React Router

✅ React Hook Form

✅ useMemo

✅ useCallback

✅ React.memo

✅ Context API

✅ localStorage

✅ CRUD Operations

✅ Component Reusability

✅ State Management

This project serves as a foundation for building larger React applications.
