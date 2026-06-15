# KodeCamp 6.0 — Student Enrollment Portal

A React-based Student Enrollment Portal built for KodeCamp Stage 3 assessment.  
The app fetches student data from an API, allows enrollment of new students, and demonstrates controlled and uncontrolled form handling in React.

---

## 🚀 Features

- Fetches student data from external API (randomuser.me)
- Displays student roster in responsive card layout
- Adds new students via enrollment form
- Controlled and uncontrolled form inputs
- Loading and error handling states
- Class and functional components usage
- Dynamic grading system based on scores
- Responsive design (mobile, tablet, desktop)

---

## 🧠 Component-Based Architecture

This project follows React’s component-based structure:

- Each UI section is broken into reusable components
- Data flows from parent (`App.jsx`) to child components via props
- Child components communicate back using callback functions (lifting state up)

### Why this matters:
Component-based architecture improves:
- Code reusability
- Maintainability
- Separation of concerns
- Scalability of UI systems

React uses a Virtual DOM to efficiently update only the parts of the UI that change, improving performance compared to full page reloads.

---

## 🌐 API Usage

### API Used:
https://randomuser.me/api/?results=6&nat=us,gb

### Data extracted:
- First name
- Last name
- Email
- Profile image
- Unique ID

### Handling:
- Data is fetched using `useEffect`
- `async/await` with `try/catch/finally`
- Loading state shown while fetching
- Error state shown if request fails
- API data is merged with seed student data

---

## 🎯 Controlled vs Uncontrolled Forms

### Controlled Inputs (React-managed state)
Used for:
- First name
- Last name
- Track selection
- Score input

**Why controlled?**
- Real-time validation
- Instant UI feedback (preview feature)
- Predictable state management

---

### Uncontrolled Inputs (DOM-managed via refs)
Used for:
- Email input
- Active status checkbox

**Why uncontrolled?**
- Simpler for non-critical inputs
- Avoids unnecessary re-renders
- Accessed only on form submission using `useRef`

---

### Key Difference:
| Controlled | Uncontrolled |
|------------|--------------|
| Stored in React state | Stored in DOM |
| Updates on every change | Read only when needed |
| More control | Less overhead |

---

## ⚙️ How to Run the Project

```bash
npm install
npm run dev