export class ToDoItem {
    constructor(private _id: number, private _task: string, private _assigned_to: string) {}

    get getId() {
        return this._id;
    }

    get getTask() {
        return this._task;
    }
    
    get getAssignedTo() {
        return this._assigned_to;
    }
} 