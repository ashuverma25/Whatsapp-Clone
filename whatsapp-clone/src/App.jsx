import Home from "./Components/Home"
import Chat from "./Components/Chat"
import NotFoundPage from "./Components/NotFoundPage"
import Login from "./Components/login"
import {Routes,Route} from 'react-router-dom'

function App() {
  

  return (
    <>
      <h1>Whatsapp-Clone</h1>

      <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/chat/:chatId" element={<Chat />}></Route>
          <Route path="*" element={<NotFoundPage />}></Route>
      </Routes>
      
    </>
  )
}

export default App
