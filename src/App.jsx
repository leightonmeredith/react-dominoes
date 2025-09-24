// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import React from 'react';
import TodoItem from './TodoItem'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';
import CreateTodo from './CreateTodo';
import EditModal from './EditModal'

function App() {
  // const [count, setCount] = useState(0)
// export default class App extends React.Component {

const [todoItems, setTodoItems] = useState([
  {title: 'Item 1', desc: 'Item 1 Desc', completed: true},
  {title: 'Item 2', completed: true},
  {title: 'Item 3', desc: 'Item 3 Desc', completed: false},
]);

const addItem = (title) => {
    const newItem = { title, completed: false };
    setTodoItems((prev) => [...prev, newItem]);
  };

  const saveItem = (index, editedItem) => {
    setTodoItems((prev) =>
      prev.map((item, i) => {
        if(i === index) {
          item.title = editedItem.title;
          item.desc = editedItem.desc
          return item
        } else {
          return item
        }
      }
      )
    );
  }

const handleToggleCompleted = (index) => {
    setTodoItems((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, completed: !item.completed } : item
      )
    );
  };

let items = todoItems.map((item, index) => (
  <div className='row align-items-center p-3' key={index}>
    <div className='col-11'>
    <TodoItem title={item.title} 
    desc={item.desc} completed={item.completed} 
    onToggleCompleted={() => handleToggleCompleted(index)}/>
    </div>
    <div className="col">
      <EditModal initialTitle={item.title}
          initialDesc={item.desc}
          onSave={(editedItem) => saveItem(index, editedItem)}/>
    </div>
  </div>
))

  return (
    <>
      <div className='container'>
        <div className='mt-2 mb-5'><CreateTodo onCreateItem={addItem}/></div>
        <div>
          {items}
          {/* <TodoItem title="Item 1" desc="Item 1 Desc" completed={true} />
          <TodoItem title="Item 2" completed={false} /> */}

          {/* <div className='todo-item p-3 mb-5 d-flex justify-content-between rounded'>
            <div>
              <h5>Item1</h5>
              <p>Short desc</p>
            </div>
            <button className='btn btn-danger'>Not Completed</button>
          </div>          */}
        </div>
      </div>


      {/* <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p> */}
    </>
  )
}

export default App
