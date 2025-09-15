import React, { useState } from "react";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import ProjectList from "./ProjectList";
import SearchBar from "./SearchBar";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [projects, setProjects] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all"); 

  // Додавання 
  const addTodo = (todo) => {
    setTodos([...todos, { ...todo, id: Date.now() }]);
  };

  // Видалення 
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Редагування 
  const editTodo = (id, updatedTodo) => {
    setTodos(todos.map((todo) => (todo.id === id ? updatedTodo : todo)));
  };

  const addProject = (project) => {
    setProjects([...projects, project]);
  };

  //  за пошуком
  const filteredTodos = todos.filter((todo) => {
    const q = searchQuery.toLowerCase();
    const matchText =
      todo.title.toLowerCase().includes(q) ||
      todo.description.toLowerCase().includes(q) ||
      todo.tags.some((tag) => tag.toLowerCase().includes(q)) ||
      todo.priority.toLowerCase().includes(q);
    return matchText;
  });

  //  за часом
  const now = new Date();
  const timeFilteredTodos = filteredTodos.filter((todo) => {
    if (!todo.date) return true;
    const todoDate = new Date(todo.date);
    if (activeFilter === "day") {
      return (
        todoDate.getFullYear() === now.getFullYear() &&
        todoDate.getMonth() === now.getMonth() &&
        todoDate.getDate() === now.getDate()
      );
    }
    if (activeFilter === "week") {
      const weekStart = new Date(now);
      weekStart.setDate(now.getDate() - now.getDay());
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekStart.getDate() + 6);
      return todoDate >= weekStart && todoDate <= weekEnd;
    }
    if (activeFilter === "month") {
      return (
        todoDate.getFullYear() === now.getFullYear() &&
        todoDate.getMonth() === now.getMonth()
      );
    }
    return true; 
  });

  return (
    <div className="app">
      <h1>Список справ</h1>

      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <div className="filter-buttons">
        <button
          className={activeFilter === "day" ? "active" : ""}
          onClick={() => setActiveFilter("day")}
        >
          День
        </button>
        <button
          className={activeFilter === "week" ? "active" : ""}
          onClick={() => setActiveFilter("week")}
        >
          Тиждень
        </button>
        <button
          className={activeFilter === "month" ? "active" : ""}
          onClick={() => setActiveFilter("month")}
        >
          Місяць
        </button>
        <button
          className={activeFilter === "all" ? "active" : ""}
          onClick={() => setActiveFilter("all")}
        >
          Всі
        </button>
      </div>

      <TodoForm addTodo={addTodo} projects={projects} />
      <TodoList
        todos={timeFilteredTodos}
        deleteTodo={deleteTodo}
        editTodo={editTodo}
      />
      <ProjectList addProject={addProject} projects={projects} />
    </div>
  );
}

export default App;
