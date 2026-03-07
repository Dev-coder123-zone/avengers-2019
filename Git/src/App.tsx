

const App = () =>  {

let arr:number[]=[1,2,3,4,5,6,7,8]
let strarr:string[]=['dev','ajay','poonam','chhavi','banty','parul']


  return (
    <div>
      {arr.map((elem,idx)=>{
              return <div key={idx}>{elem}</div>


      })}
    </div>
  )
}

export default App
