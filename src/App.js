import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/Navbar/Navbar';
import Header from './container/Header/Header';
import AboutUs from './container/AboutUs/AboutUs';
import BookTable from './container/BookTable/BookTable';
import SpecialMenu from './container/Menu/SpecialMenu';
import Contact from './container/Contact/Contact';


function App() {
  return (
    <div className="App">
      <Navbar />
      <Header />
      <AboutUs />
      <BookTable />
      <SpecialMenu />
      <Contact />
    </div>
  );
}

export default App;
