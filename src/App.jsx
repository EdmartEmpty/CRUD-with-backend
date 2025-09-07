import { BrowserRouter, Routes, Route } from "react-router";
import './App.css'

import HomePage from './components/HomePage/HomePage';
import PostCreate from './components/PostCreate/PostCreate';
import Post from './components/Post/Post';
import PostEdit from './components/PostEdit/PostEdit';

function App() {
  return (
    <BrowserRouter>
     <Routes>
      <Route path='/' element={<HomePage/>}/>
      <Route path='/posts/new' element={<PostCreate/>}/>
      <Route path='/posts/:id' element={<Post/>}/>
      <Route path='/posts/:id/edit' element={<PostEdit/>}/>
     </Routes>
    </BrowserRouter>
  )
}

export default App
