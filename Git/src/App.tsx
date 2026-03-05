

const App = () =>  {

let arr:number[]=[1,2,3,4,5]


  return (
    <div>
      {arr.map((elem,idx)=>{
              return <div key={idx}>{elem}</div>


      })}
    </div>
  )
}

export default App
