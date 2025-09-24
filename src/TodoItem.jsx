import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';

function TodoItem({title, desc, completed, onToggleCompleted}) {
//     const [isCompleted ,setComplete] = useState(completed)

//     const toggleButton = (_v) => {
//         console.log(_v)
//         setComplete((prev) => {
//             let current = !prev
//             return current
//         }
//     );
//   };

    let descText = desc || 'Default Text'
    let completeText = completed ? 'Completed' :'Not Completed';
    // let completeClass = completed ? 'success': 'danger'    
    let buttonClass = `btn btn-${completed ? 'success': 'danger'}`

  return (
    <div className='todo-item p-3 mb-5 d-flex justify-content-between rounded'>
    <div>
        <h5>{title}</h5>
        <p>{descText}</p>
    </div>
        {/* button.btn.btn-success */}
    <button className={buttonClass} onClick={onToggleCompleted}>{completeText}</button>
    </div>         
  )
}

export default TodoItem
