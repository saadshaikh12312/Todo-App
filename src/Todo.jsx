import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

export default function Todo() {
    const now = new Date();

    const currentDate = `${now.getFullYear()}-${String(
        now.getMonth() + 1
    ).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

    const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(
        now.getMinutes()
    ).padStart(2, '0')}`;

    let [tasks, setTask] = useState([]);
    let [newTaskText, setNewTaskText] = useState("");
    let [newTaskTime, setNewTaskTime] = useState(currentTime);
    let [newTaskDate, setNewTaskDate] = useState(currentDate);
    let [editTaskId, setEditTaskId] = useState(null); // Variable to store the ID of the task being edited


    function updateNewTaskTextValue(event) {
        setNewTaskText(event.target.value);
    }

    function updateNewTaskTimeValue(event) {
        setNewTaskTime(event.target.value);
    }

    function updateNewTaskDateValue(event) {
        setNewTaskDate(event.target.value);
    }

    // Function to add a new task (generate simple unique id)
    function handleAddTask() {
        if (newTaskText.trim() !== "" && newTaskTime.trim() !== "" && newTaskDate.trim() !== "") {
            if (editTaskId) {
                let EditedTask = {
                    id: editTaskId,
                    text: newTaskText,
                    time: newTaskTime,
                    date: newTaskDate,
                    isDone: false,
                }
                setTask((prevTask) => (
                    prevTask.map((task) => (
                        task.id == editTaskId ?
                            task = EditedTask
                            : task
                    ))
                ))
                setEditTaskId(null);
            } else {
                setTask((prev) => [...prev, { id: uuidv4(), text: newTaskText, time: newTaskTime, date: newTaskDate, isDone: false, }]);

                setNewTaskText("");
                setNewTaskTime(currentTime);
                setNewTaskDate(currentDate);
            }
        }
    }

    // handle delete task
    function handleDelete(taskId) {
        setTask((prev) => prev.filter((task) => task.id !== taskId));
    }

    //handle edit task
    function handleEdit(taskId) {
        const taskToEdit = tasks.find((task) => task.id === taskId);

        // set input values to the task to edit
        if (taskToEdit) {
            setNewTaskText(taskToEdit.text);
            setNewTaskTime(taskToEdit.time);
            setNewTaskDate(taskToEdit.date);
            setEditTaskId(taskId);
        }
    }

    function handleToggleDone(taskId) {
        setTask((prevTask) => (
            prevTask.map((task) => (
                (task.id == taskId) ?
                    {
                        ...task,
                        isDone: !task.isDone,
                    }
                    : task
            ))
        ))
    }

    // create a sorted copy for rendering instead of mutating state
    const sortedTasks = [...tasks].sort((a, b) => a.date.localeCompare(b.date));

    return (
        <>
            <div className="todo  offset-md-3 col-md-6 mt-5 ">
                <h1 className="app-title">Todo App</h1>

                <div className="entry-form input-group" >
                    <input
                        className='form-control'
                        type="text"
                        placeholder="Add a new task..."
                        value={newTaskText}
                        onChange={updateNewTaskTextValue}
                    />
                    <input
                        type="time"
                        name="time"
                        className='form-control'
                        value={newTaskTime}
                        onChange={updateNewTaskTimeValue}
                    />
                    <input
                        type="date"
                        name='date'
                        className='form-control'
                        value={newTaskDate}
                        onChange={updateNewTaskDateValue}
                    />
                    <button className='btn btn-primary' onClick={handleAddTask}>
                        {editTaskId ? "Save Task" : "Add Task"}
                    </button>
                </div>

                {sortedTasks.length === 0 ? (
                    <p className="no-tasks mt-4">
                        No tasks available
                    </p>
                ) : (
                    <ul className="tasks list-group list-group-flush mt-3">
                        {sortedTasks.map((task) => (
                            <li key={task.id} className={`task list-group-item ${task.isDone ? 'done' : ''}`}>
                                <div className="task-left">
                                    <button className="mark action-btn" onClick={() => handleToggleDone(task.id)} aria-pressed={task.isDone} title={task.isDone ? 'Mark as not done' : 'Mark as done'}>
                                        <i className={`fa-regular ${task.isDone ? "fa-check-square" : "fa-square"}`}></i>
                                    </button>
                                    <div className="task-main">
                                        <span className="task-text">{task.text}</span>
                                        <div className="task-date-time centered">
                                            <span className="task-time" >{task.time}</span>
                                            <span className="task-date">
                                                {task.date.split("-").reverse().join("-")}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="task-actions">
                                    <button className="action-btn" onClick={() => handleEdit(task.id)} title="Edit">
                                        <i className="fa-regular fa-pen-to-square"></i>
                                    </button>
                                    <button className="action-btn" onClick={() => handleDelete(task.id)} title="Delete">
                                        <i className="fa-regular fa-trash-can"></i>
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </>
    )
}