import './App.css'
import TestController from '../src/modules/test/test.controller.js'
function App() {

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <a href="" className="navbar-brand">ADJ - Demo</a>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav">
              <li className="navbar-item">
                <a href="" className="nav-link active">Home</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className='container mt-4'>
        <h2>Inicio</h2>
        <br />
        <button className='btn btn-success' onClick={TestController.callToApi}>Llamar a mi api</button>
      </div>
    </>
  )
}

export default App