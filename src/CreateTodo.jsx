import { useState } from 'react';
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';

function CreateTodo({onCreateItem}) {
const [title, setTitle] = useState("");
//   const [desc, setDesc] = useState("");

const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return; // prevent empty titles
    onCreateItem(title);
    setTitle(""); // clear after add
    // setDesc("");
  };

  return (
    <form onSubmit={handleSubmit}>
        <div className='row mb-3'>
            <label htmlFor='todoTitle' className='col-sm-2 col-form-label'>Title</label>
            <div className='col-sm-6'>
                <input type='text' className='form-control' id='todoTitle' value={title}
          onChange={(e) => setTitle(e.target.value)}/>
            </div>
            <div className='col-sm-2'>
                <button className="btn btn-primary">Create</button>
            </div>
        </div>
    </form>  
  )
}

export default CreateTodo
