# Todo List React

A simple task-management app built with React and Vite. Create tasks with a date and time, edit a specific task, mark it complete, and remove it when it is no longer needed.

## Features

- Add a task with a description, due date, and time
- Edit a task without affecting any other task
- Mark tasks as complete or incomplete
- Delete individual tasks
- Sort the displayed tasks by date
- Use the current date and time as form defaults

## How editing works

Each new task gets a unique ID. Selecting **Edit** finds that task by ID, fills the form with its current values, and records its ID as the task being edited. Selecting **Save Task** updates only the task with that matching ID.

Matching by ID, rather than task text, prevents accidental changes when two tasks have the same name.

## Tech stack

- [React](https://react.dev/) 19
- [Vite](https://vite.dev/)
- [UUID](https://www.npmjs.com/package/uuid) for unique task IDs
- ESLint
- Bootstrap and Font Awesome classes for UI styling and icons

## Project structure

```text
src/
├── App.jsx          # Root app component
├── Todo.jsx         # Task state, form, and task-list UI
├── App.css          # App-specific styles
├── index.css        # Global styles
├── main.jsx         # React entry point
├── Task.jsx         # Reserved task component
├── TasksList.jsx    # Reserved task-list component
└── assets/          # Static assets
```

The current behavior is concentrated in `src/Todo.jsx`. `Task.jsx` and `TasksList.jsx` are available for a future component refactor.

## Getting started

### Prerequisites

Install a current LTS version of [Node.js](https://nodejs.org/), which includes npm.

### Installation

```bash
git clone <your-repository-url>
cd todo-list-react
npm install
```

Start the development server:

```bash
npm run dev
```

Vite displays a local URL in the terminal—commonly `http://localhost:5173`—which you can open in a browser.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the development server with hot module replacement. |
| `npm run build` | Creates an optimized production build in `dist/`. |
| `npm run preview` | Serves the production build locally. |
| `npm run lint` | Runs ESLint across the project. |

## Using the app

### Add a task

1. Enter a task description.
2. Set its time and date, if needed.
3. Select **Add Task**.

All three fields need a value.

### Edit a task

1. Select the pencil icon beside the desired task.
2. Update its description, time, or date.
3. Select **Save Task**.

### Complete or delete a task

- Select the checkbox icon to toggle its completed state.
- Select the trash icon to permanently remove it from the current list.

## Data model

```js
{
  id: "unique-task-id",
  text: "Finish project README",
  time: "14:30",
  date: "2026-08-20",
  isDone: false
}
```

Tasks are currently held in React component state, so refreshing the page resets the list. `localStorage` or a backend API can add persistence.

## Future improvements

- Add local or server-side persistence
- Add a cancel-edit action
- Preserve completion status during an edit
- Sort by both date and time
- Split `Todo.jsx` into form, task, and list components
- Add validation feedback and automated tests

## License

No license is currently specified. Add a `LICENSE` file before public distribution or reuse.
