import './Components/Car';
import './App.css'
import Car from './Components/Car';
import Events from './Components/Events';
import Phone from './Components/Phone';


function App() {
  const carinfo = {name: "Ford", model: "Mustang"};

  return (
    <>
      <Car model={carinfo.model} />
      <Events />
      <Phone />
    </>

  )
}

export default App;
