import React, {useState} from "react";

function AddToDoForm(props: { addToDo: Function }) {
    const [description, setDescription] = useState("");
    const [assignedTo, setAssignedTo] = useState("");

    const handleSubmit = () => {
        if (description !== "" && assignedTo !== "" ) {
            props.addToDo(assignedTo, description);
            setAssignedTo("");
            setDescription("");
        }
    }

    return (
        <div className='mt-5'>
            <form>
                <div className="mt-3">
                    <label className="form-label">Task</label>
                    <input 
                        type="text" 
                        className="form-control" 
                        onChange={e => setDescription(e.target.value)} 
                        value={description}
                        required
                    />
                </div>
                <div className="form-group mt-3">
                    <label className="form-label" htmlFor="assigned_to">Assigned To</label>
                    <input 
                        type="text" 
                        className="form-control"  
                        required
                        onChange={e => setAssignedTo(e.target.value)}
                        value={assignedTo}
                    />
                </div>
                <button className="btn btn-primary mt-5" onClick={handleSubmit}>Add Task</button>
            </form>
        </div>
    );
}

export default AddToDoForm;