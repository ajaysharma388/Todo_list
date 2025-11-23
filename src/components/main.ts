import { ToDoItem } from "./ToDoItem";

function main(): ToDoItem[] {
    const task: string[] = [
        "Cleaning Home",
        "Office Work",
        "Go to Gym",
        "Finish Assignment",
        "Cooking Dinner",
        "Cleaning Car",
        "Pay Electricity Bill"
    ];
    const assigned_to: string[] = [
        "Ajay",
        "Vijay",
        "Kanika",
        "Ajay",
        "Vedanshi",
        "Deepak",
        "Ajay"
    ];
    const todos: ToDoItem[] = [
    ];    
    
    for (let i = 0; i < task.length; i++) {
        const todo = new ToDoItem(i + 1, task[i] as string, assigned_to[i] as string);
        todos.push(todo);
    }

    return todos;
}

export default main;