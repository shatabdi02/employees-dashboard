# Employee Management Dashboard

A responsive Employee Management Dashboard built using **ReactJS, JavaScript (ES6+), Bootstrap 5, and CSS3**. This project allows users to view, search, filter, and add employees through a clean and user-friendly interface.

## Features

- **Dashboard Overview:** Displays total employees, active employees, inactive employees, and total departments.
- **Employee Listing:** Displays employee information in a structured table.
- **Search Employees:** Search employees by name.
- **Department Filter:** Filter employees by department.
- **Add Employee:** Add new employees using a form.
- **Form Validation:** Validates required fields and email format.
- **Dynamic Summary Cards:** Automatically updates employee statistics when a new employee is added.
- **Employee Details:** View individual employee information.
- **Responsive Design:** Supports desktop, tablet, and mobile screens.

## Tech Stack

- ReactJS
- JavaScript (ES6+)
- HTML5
- CSS3
- Bootstrap 5
- Bootstrap Icons
- Vite

## Project Structure

```text
employee-dashboard/
│
├── index.html
├── package.json
│
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    │
    ├── data/
    │   └── employees.js
    │
    └── components/
        ├── Navbar.jsx
        ├── SummaryCards.jsx
        ├── EmployeeTable.jsx
        └── AddEmployee.jsx
```
## Component Structure
```text
src/components/
 ├── Navbar/                         This component is used for the navigation in the website.
 ├── SummaryCards/                   This component is used to get the information of the employees in a cards format.
 ├── EmployeeTable/                  This component is used to give structure to the employees data defined in the code.
 └── AddEmployee/                    This component is used for adding new employees to the existing table.
```
##  Installation and Setup

### 1. Clone the repository

```bash
git clone <your-repository-url>
```

### 2. Navigate to the project directory

```bash
cd employee-dashboard
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in browser

Visit:

```text
http://localhost:5173
```

##  Dashboard Components

| Component | Description |
|---|---|
| Navbar | Application navigation and profile section |
| SummaryCards | Displays employee statistics |
| EmployeeTable | Employee listing, search, and filtering |
| AddEmployee | Employee registration form |
| employees.js | Sample employee data |
| App.jsx | Main application and state management |

##React Concepts Used

- Functional Components
- React Hooks (`useState`)
- Props and Component Communication
- Array Methods (`map`, `filter`)
- JavaScript Spread Operator
- Conditional Rendering
- Event Handling
- Form Handling and Validation
- Dynamic State Management

## Sample Employee Information

The application initially includes five sample employees across different departments:

- IT
- HR
- Engineering
- Marketing
- Finance

## Future Enhancements

- Edit and delete employee records.
- Integrate a database for persistent storage.
- Implement employee authentication.
- Add pagination to the employee table.
- Add advanced search and filtering.
- Create employee profile pages.

## Note

This project currently uses local React state and sample employee data. Newly added employees are not persisted after refreshing the browser.

## Application Screenshot
<img width="1896" height="955" alt="image" src="https://github.com/user-attachments/assets/1a6f41cc-753b-400b-981a-6f98152c2aaa" />


## Author
**Shatabdi Mohanty**
MCA Graduate | Software Engineering | ReactJS
---
