//This is functional component creating funcional component

// import Aboutus from "./Aboutus";
// import Mycomponent from "./Mycomponent";
// import  Welcome  from "./Welcome";

// function App() {
//   return(
//     <div>
//     <h1>Welcome to the learning of React</h1>
//     <h4>Happy to learn react</h4>
//     <Aboutus />                      THIS STATEMENTS IS UNNECCESSARY IF WE WANT TO IMPORT
//     <Mycomponent />                    DIRECTLY BY USING IMPORT WE CANS ACCESS IT IN OUTPUT 
//     <Welcome />                          BECAUSE ALEARDY WE WRITTEN THAT SATTEMENTS IN ANOTHER COMPONNET
//     </div>                               IF WE WANT TO ACCESS JUAT WRITE IMPORT FROM THE MYCOMPONET LIKE THAT
//   )                                        JUST LIKE BELOW STATEMENTS
// }

// export default App;




//PROPERTIES
// import Mycomponent from "./Mycomponent"
// import Welcome from "./Welcome"           
// import Aboutus from "./Aboutus"
// import Display from "./Display"
// import Name from "./Name";
// import Count from "./Count";
// export default function App(){
//   let name = "Sai"
//   return(
//     <div>
//     <h1>Welcome to the learning of react </h1>
//     <Count/>
//     <Name/>
//     <Display name = {name} age = "22"/>
//     </div>
//   )
// }





import React, { useState, useMemo } from "react";



function App() {

  const [count, setCount] = useState(0);

  const [text, setText] = useState("");



  // Expensive calculation

  const expensiveCalculation = (num) => {

    console.log("Calculating...");

    for (let i = 0; i < 1000000000; i++) {} // heavy loop

    return num * 2;

  };



  const result = useMemo(() => {

    return expensiveCalculation(count);

  }, [count]);



  return (

    <div>

      <h2>Count: {count}</h2>

      <h3>Result: {result}</h3>



      <button onClick={() => setCount(count + 1)}>

        Increment Count

      </button>



      <input

        type="text"

        value={text}

        onChange={(e) => setText(e.target.value)}

        placeholder="Type something"

      />

    </div>

  );

}



export default App;