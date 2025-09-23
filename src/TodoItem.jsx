import React from 'react';
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';

function TodoItem({title, desc, completed}) {
    // this.prop
  return (
    <div className='todo-item p-3 mb-5 d-flex justify-content-between rounded'>
    <div>
        <h5>{title}</h5>
        <p>{(!desc) ? 'Default Text' : desc}</p>
    </div>
        {/* button.btn.btn-success */}
    <button className='btn btn-danger'>{(!completed) ? 'Completed': 'Not Completed'}</button>
    </div>         
  )
}

export default TodoItem
