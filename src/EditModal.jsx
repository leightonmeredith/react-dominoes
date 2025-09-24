import { useRef, useState } from 'react';
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';

function EditModal({ initialTitle, initialDesc, onSave }) {
    const [show, setShow]=useState(false)
    const [title, setTitle] = useState(initialTitle);
    const [desc, setDesc] = useState(initialDesc || 'Default Text');

    const handleOpen = () => setShow(true);
    const handleClose = () => setShow(false);

    const handleSave = () => {
        if (onSave) {
            onSave({title, desc});
        }
        handleClose();
    };

    const modalRef = useRef(null);
    const titleRef = useRef(null);
    const descRef = useRef(null)

  return (
    <>
        <button className="btn btn-warning" onClick={handleOpen}>
            Edit
        </button>

        {show && (
        <div
        ref={modalRef}
          className="modal fade show"
          style={{ display: "block", background: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              {/* Header */}
              <div className="modal-header">
                <h5 className="modal-title">Edit Todo {initialTitle}</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={handleClose}
                ></button>
              </div>

              {/* Body */}
              <div className="modal-body">
                <div className="mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Title"
                    ref={titleRef}
                    defaultValue={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>
                <div className="mb-3">
                    <textarea cols="30" rows="5" ref={descRef}
                    className="form-control" placeholder="Description" 
                    defaultValue={desc} onChange={(e) => setDesc(e.target.value)}>
                    </textarea>
                  {/* <input
                    type="text"
                    className="form-control"
                    placeholder="Description"
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                  /> */}
                </div>
              </div>

              {/* Footer */}
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={handleClose}>
                  Cancel
                </button>
                <button className="btn btn-success" onClick={handleSave}>
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default EditModal
