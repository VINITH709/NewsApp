import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Sidebar from './components/Sidebar';
import News from './components/News';
import NavBar from './components/NavBar';
import { useState } from 'react';

function App() {
  const [categories, setCategories] = useState(null); // or [] depending on how you use it

  return (
    <Sidebar>
      <NavBar setCategories={setCategories} />
      <News categories={categories} />
    </Sidebar>
  );
}

export default App;
