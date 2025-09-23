import React from 'react';
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';

function TodoItem({title, desc, completed}) {
    let descText = (!desc) ? 'Default Text' : desc

    let completeText = 'Not Completed'
    let completeClass = 'danger'
    if (completed) {
        completeText = 'Completed'
        completeClass = 'success'
    }
    let buttonClass = `btn btn-${completeClass}`

  return (
    <div className='todo-item p-3 mb-5 d-flex justify-content-between rounded'>
    <div>
        <h5>{title}</h5>
        <p>{descText}</p>
    </div>
        {/* button.btn.btn-success */}
    <button className={buttonClass}>{completeText}</button>
    </div>         
  )
}

export default TodoItem
