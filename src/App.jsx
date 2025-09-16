
import { Suspense } from 'react'
import './App.css'
import Counter from './Counter'
import Score from './Score'
import Users from './Users'



const fetchUsers = async ()=>{
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    return res.json();
  }


function App() {

  const usersPromise = fetchUsers();
  // const btnHandler = () =>{
  //   return alert("Button Clicked")
  // }

  // const Addition = (num) =>{
  //   const newNum = num + 5;
  //   return alert(newNum);
  // }

  return (
    <>
      <h1>Vite + React</h1>
      <Suspense fallback={<h4>Loading....</h4>}>
        <Users usersPromise={usersPromise}></Users>
      </Suspense>

      <Score></Score>
      {/* <Counter></Counter>
      <button onClick={btnHandler}>Click Me</button> <br /> <br />
      <button onClick={()=> alert('Clicked 2')}>Click Me 2</button>
      <button onClick={()=> Addition (20)}>Add Button</button> */}
    </>
  )
}

export default App
