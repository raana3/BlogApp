
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Posts from "./pages/posts";
import PostDetails from "./pages/PostDetails";
import Favorites from "./pages/Favorites";
import './App.css'

function App() {


  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Posts/>}/>    
        <Route path='/posts/:id' element={<PostDetails/>}/>
        <Route path='/favorites' element={<Favorites/>}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
