import React, { useState, useEffect } from "react";
import { Card, Form, Button } from "react-bootstrap";

function TaskForm({ addTodo, editingTodo, updateTodo }) {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [attachment, setAttachment] = useState(null);

  useEffect(() => {

    if (editingTodo) {
      setTitle(editingTodo.title);
      setDescription(editingTodo.description);
      setAssignedTo(editingTodo.assignedTo);
      setAttachment(editingTodo.attachment);
    }

  }, [editingTodo]);

  const handleSubmit = (e) => {

    e.preventDefault();

    const todo = {
      id: editingTodo ? editingTodo.id : Date.now(),
      title,
      description,
      assignedTo,
      attachment,
      completed: editingTodo ? editingTodo.completed : false
    };

    if (editingTodo) {
      updateTodo(todo);
    } else {
      addTodo(todo);
    }

    setTitle("");
    setDescription("");
    setAssignedTo("");
    setAttachment(null);
  };

  return (
    <Card className="mb-4">
      <Card.Body>

        <Form onSubmit={handleSubmit}>

          <Form.Group className="mb-3">
            <Form.Label>Title</Form.Label>
            <Form.Control
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Assign Person</Form.Label>
            <Form.Select
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
            >
              <option value="">Select person</option>
              <option>John</option>
              <option>Emma</option>
              <option>Alex</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Attachment</Form.Label>

            <Form.Control
              type="file"
              onChange={(e) => setAttachment(e.target.files[0])}
            />

            {attachment && (
              <div className="mt-2">

                📎 {attachment.name}

                <Button
                  variant="outline-danger"
                  size="sm"
                  className="ms-2"
                  onClick={() => setAttachment(null)}
                >
                  Remove
                </Button>

              </div>
            )}

          </Form.Group>

          <Button type="submit">

            {editingTodo ? "Update Task" : "Add Task"}

          </Button>

        </Form>

      </Card.Body>
    </Card>
  );
}

export default TaskForm;