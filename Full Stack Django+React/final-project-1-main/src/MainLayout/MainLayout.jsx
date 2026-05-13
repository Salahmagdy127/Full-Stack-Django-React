import Footer from '../Components/Footer/Footer'
import { Outlet } from 'react-router'
import Header from '../Components/Header/Header'
import Chatbot from '../Components/Chatbot/Chatbot'
import "./Mainlayout.css"

export default function MainLayout() {
  return (
    <div className="layout">
      <Header />
  
      <main className="content">
        <Outlet />
      </main>
      <Chatbot />
      <Footer />
    </div>
  )
}
