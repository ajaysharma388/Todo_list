import React from 'react';
import { ToDoItem } from "./ToDoItem";
import { ToDoRow } from "./ToDoRow";

export const ToDoTable: React.FC<{todos: ToDoItem[], deleteTask: Function}> = (props) => {
    return (
        <table className="table table-hover" >
              <thead>
                <tr>
                    <th scope="col">ID</th>
                    <th scope="col">Task</th>
                    <th scope="col">Assigned</th>
                    <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                {(props.todos || []).map(element => (
                    <ToDoRow 
                        key = {element.getId}
                        row_id = {element.getId}
                        task_name = {element.getTask}
                        assigned_to = {element.getAssignedTo}
                        deleteTask = {props.deleteTask}
                    />
                ))}
              </tbody>
          </table>
    );
}