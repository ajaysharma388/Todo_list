import React from 'react';


export const ToDoRow: React.FC<{ 
    row_id: number; 
    task_name: string; 
    assigned_to: string; 
    deleteTask: Function 
 }> = (props) => {
    return (
        <tr> 
            <th scope="row">{props.row_id}</th>
            <td>{props.task_name}</td>
            <td>{props.assigned_to}</td>
            <td>
                <button className="btn btn-danger" onClick={() => props.deleteTask(props.row_id)} >
                    &#x2716;
                </button>
            </td>
        </tr>
    );
}