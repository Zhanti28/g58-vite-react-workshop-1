import React from "react";
import { Card, Button, Badge } from "react-bootstrap";

function TodoList({ todos, deleteTodo, toggleComplete, setEditingTodo }) {

  return (
    <Card className="mt-4">

      <Card.Header>
        Todos
      </Card.Header>

      <Card.Body>

        {todos.length === 0 && (
          <p>No tasks yet</p>
        )}

        {todos.map((todo) => (

          <div
            key={todo.id}
            className="border rounded p-3 mb-3 d-flex justify-content-between"
          >

            <div>

              <h5
                style={{
                  textDecoration: todo.completed ? "line-through" : "none"
                }}
              >
                {todo.title}
              </h5>

              <p>{todo.description}</p>

              <p>
                👤 {todo.assignedTo || "Unassigned"}
              </p>

              {todo.attachment && (
                <div>
                  <Badge bg="secondary">
                    📎 {todo.attachment.name}
                  </Badge>
                </div>
              )}

            </div>

            <div className="d-flex gap-2">

              <Button
                variant={todo.completed ? "success" : "outline-success"}
                size="sm"
                style={{ height: '35px' }}
                onClick={() => toggleComplete(todo.id)}
              >
                ✓
              </Button>

              <Button
                variant="outline-primary"
                size="sm"
                style={{ height: '35px' }}
                onClick={() => setEditingTodo(todo)}
              >
                Edit
              </Button>

              <Button
                variant="danger"
                size="sm"
                style={{ height: '35px' }}
                onClick={() => deleteTodo(todo.id)}
              >
                Delete
              </Button>

            </div>

          </div>

        ))}

      </Card.Body>

    </Card>
  );
}

export default TodoList;