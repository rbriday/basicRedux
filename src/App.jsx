
import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { increment } from './slice/counterSlice';
import { decrement } from "./slice/counterSlice"

function App() {
  const count = useSelector((state)=>state.counter.value)
 const dispatch = useDispatch()
  console.log(count);
  
const handleIncrement = ()=>{
  // console.log("okk");
  dispatch(increment())
  
}
const handleDecrement =()=>{
  dispatch(decrement())
}

  return (
    <>
      <h2>Redux</h2>
      Redux Value : {count}
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>Increment</button>
    </>
  )
}

export default App
