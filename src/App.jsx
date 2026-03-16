import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import Sidebar from "./components/Sidebar";
import TaskForm from "./components/TaskForm";
import TodoList from "./components/TodoList";
import TopBar from "./components/TopBar"

function App() {

  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);

  const addTodo = (todo) => {
    setTodos([...todos, todo]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const updateTodo = (updatedTodo) => {
    setTodos(
      todos.map(todo =>
        todo.id === updatedTodo.id
          ? updatedTodo
          : todo
      )
    );

    setEditingTodo(null);
  };

  return (
    <Container fluid>
      <Row>
        <TopBar />
      </Row>
      <Row>

        <Col md={2}>
          <Sidebar />
        </Col>

        <Col md={10} className="p-4">

          <TaskForm
            addTodo={addTodo}
            editingTodo={editingTodo}
            updateTodo={updateTodo}
          />

          <TodoList
            todos={todos}
            deleteTodo={deleteTodo}
            toggleComplete={toggleComplete}
            setEditingTodo={setEditingTodo}
          />

    

        </Col>

      </Row>
    </Container>
  );
}

export default App;