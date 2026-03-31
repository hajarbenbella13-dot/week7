import './Components/Car';
import './App.css'
import Car from './Components/Car';
import Events from './Components/Events';


function App() {
  const carinfo = {name: "Ford", model: "Mustang"};

  return (
    <>
      <Car model={carinfo.model} />
      <Events />
    </>
  )
}

export default App;
