import Login from './component/Login'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ForgetPassword from './component/ForgetPassowrd';
import Register  from './component/Register';
function App() {
  return (
<Router>
  <Routes>
   <Route path="/" element={<Login />} />
   <Route path="/login" element={<Login />} />
      <Route path="/forget-password" element={<ForgetPassword />} />
       <Route path="/register" element={<Register />} />
   </Routes>
</Router>
  )

}

export default App
