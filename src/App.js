import logo from './logo.svg';
import './App.css';
import { useSelector, useDispatch } from 'react-redux';
import { addEvent } from './pizzaSlice';

function App() {

  const pizza = useSelector((state) => state.pizza);
  const dispatch = useDispatch();

  return (
    <div className="App">
      {pizza.pizzas.map(pizzas => (
        <h3 key={pizzas}>{pizzas}</h3>
        
      ))}
      <button onClick={() => dispatch(addEvent("Hawaiian"))}>Add Hawaiian Pizza</button>
    </div>
  );
}

export default App;
