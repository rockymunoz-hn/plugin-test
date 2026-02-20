import { Link } from 'react-router-dom'
import './App.css'

function App() {
  return (
    <div className="home">
      <h1>Hello!</h1>
      <Link to="/crm" className="home-link">CRM Dashboard →</Link>
      <Link to="/crm2" className="home-link home-link--dark">CRM Dashboard v2 →</Link>
      <Link to="/crm3" className="home-link home-link--warm">CRM Dashboard v3 →</Link>
    </div>
  )
}

export default App
