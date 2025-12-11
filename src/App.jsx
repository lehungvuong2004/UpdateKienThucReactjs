
import Header from "./layout/Header.jsx";
import Footer from "./layout/Footer.jsx";
import { Outlet } from "react-router-dom";



function App() {
  // Hàm tạo random ID
  

  return (
   <>
   <Header />
  
    <Outlet />
    <Footer />
   </>
  );
}

export default App;
