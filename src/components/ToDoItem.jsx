import { useState } from "react";

function ToDoItem({ todo, deleteTodo, toggleComplete, editTodo }) {
    const [isEditing, setIsEditing] = useState(false);
    const [text, setText] = useState(todo.text);

    return (
        <div className ="todo">
            <input
                type = "checkbox"
                className ="checkbox"
                checked = {todo.completed}
                onChange = {() => toggleComplete(todo.id)}
            />

            {isEditing ? (
                <>
                    <input
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                    />
                    <button
                        onClick = {() => {
                            editTodo(todo.id, text);
                            setIsEditing(false);
                        }}
                    >
                        Save
                    </button>
                </>
            ) : (
                <>
                    <span
                        className ="text"
                        style={{ textDecoration: todo.completed ? "line-through" : "none" }}
                    >
                        {todo.text}
                    </span>

                    <div className ="actions">
                        <button onClick={() => setIsEditing(true)}>Edit</button>
                        <button onClick={() => deleteTodo(todo.id)}>Delete</button>
                    </div>
                </>
            )}
        </div>
    );
}

export default ToDoItem;