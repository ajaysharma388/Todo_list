import {useState} from 'react';
import ToDoTable from './components/ToDoTable';
import AddToDoForm from './components/AddToDoForm';
import main from './components/main';
import { ToDoItem } from './components/ToDoItem';
import React from 'react';

function App(): React.ReactElement {

  const [showTodoForm, setShowTodoForm] = useState(false);
  const [todos_list, updateTodo] = useState(main() as ToDoItem[]);


  const handleAddTask = (user_name: string, description: string) => {
    let rowNumber = 0;
    if (todos_list.length > 0) {
      rowNumber = (todos_list[todos_list.length - 1]?.getId ?? 0) + 1;
    }
    else {
      rowNumber = 1;
    }
    if (description !== "" && user_name !== "") {
      const newTask = new ToDoItem(rowNumber, description, user_name);
      updateTodo((todos_list: ToDoItem[]) => [...todos_list, newTask]);
    }
  }

  const deleteTask = (taskId: number) => {
    const updatedTasks = todos_list.filter((task: { getId: number; }) => task.getId !== taskId);
    updateTodo(updatedTasks);
  }

  return (
    <div className="mt-5 container">
      <div className="card">
        <div className="card-header">
          Our Todo List
        </div>
        <div className="card-body">
          <ToDoTable todos={todos_list as ToDoItem[]} deleteTask={deleteTask as Function} />
          <button className="btn btn-success mt-3" onClick={() => setShowTodoForm(!showTodoForm)}>
            { showTodoForm ? "Close New ToDo" : "New ToDo" }
          </button>
          { showTodoForm &&
            <div className='mb-5 mt-5 container'>
              <AddToDoForm addToDo={handleAddTask} />
            </div>
          }
        </div>
      </div>
    </div>
  );
}

export default App;
