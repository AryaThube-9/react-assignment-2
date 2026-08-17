import { createRoot } from 'react-dom/client'
import StudentCard from './StudentCard.jsx'
import './StudentCard.css'

// Document level css
const btnStyle = {
  backgroundColor: 'blue',
  color: 'white',
  padding: '10px 20px',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer',
  marginLeft: '670px',
  marginTop: '20px',
  marginBottom: '20px',
}

// component 1
function Login({click}){
  return (
    <div>
      <button style={btnStyle}>{click}</button>
    </div>
  )
}

// component 2
function Button({university}) {
  return (
    <div>
      <button style={btnStyle}>{university}</button>
    </div>
  )
}

const root = createRoot(document.getElementById('root'))

root.render(<>

  {/*  Inline Css */}

  <h1 style={{ textAlign: 'center' }}>Welcome To The Student Dataset</h1>
  <Login click="Login" />
  <div className="Card-info">
    <StudentCard image="./public/image-university-1.avif" name="Arya" address="Student at Pune" age="21" />
    <StudentCard image="./public/image-university-2.jpg" name="Roma" address="Student at Mumbai" age="22" />
    <StudentCard image="./public/image-university-3.jpeg" name="Anandi" address="Student at Nagpur" age="20" />
  </div>
  <Button university="Explore More Universities" />

</>)