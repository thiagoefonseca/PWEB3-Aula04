import logo from './logo.svg';
import React, {useState} from 'react';
import './App.css';
import NovoConteudo from './NovoConteudo';

function App() {
  
  const [str, setStr] = useState('Oi mundo');

  function handleClick(){
    setStr('Olá mundo que foi carregado')
  }

  return (
    <div className="App">
      <h1>{str}</h1>
      <NovoConteudo></NovoConteudo>
      <NovoConteudo valor="texto adicional"></NovoConteudo>
      <button onClick={()=>handleClick()}>
        Clique para mudar</button>
    </div>
  );
}

export default App;
