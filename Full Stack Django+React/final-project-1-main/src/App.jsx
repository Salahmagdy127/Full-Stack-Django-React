import { RouterProvider } from "react-router-dom"; // تأكد إنها react-router-dom
import "./App.css";
import router from "./Routes/Routes";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function App() {
  return (
    <>
      {/* 1. الـ Container لازم يتحط هنا عشان يشتغل في كل الصفحات */}
      <ToastContainer 
        position="top-center" 
        autoClose={1000} 
        hideProgressBar={false} 
        newestOnTop={false} 
        closeOnClick 
        rtl={false} 
        pauseOnFocusLoss 
        draggable 
        pauseOnHover 
      />

      {/* 2. الـ Router بتاعك */}
      <RouterProvider router={router} />
    </>
  );
}