// import { useState } from "react";

// const App=()=>{
//   const [add,setadd]=useState([{name:"react",age:29,subject:"node"}])

//   return(<>
//   <div>
//     {arrobj.map((e,i))}
//   </div>
//   </>);
// };
// export default App;

// import { useState } from "react";

// // const App = () => {

//   const [arr, setArr] = useState(["React", "Node"]);

//   const addData = () => {
//     setArr([...arr, "JavaScript"]);
//   };

//   return (
//     <>
//       <button onClick={addData}>Add</button>

//       {arr.map((e, i) => (
//         <p key={i}>{e}</p>
//       ))}
//     </>
//   );
// };

// export default App;

import { useState } from "react";
const App=()=>{
  const [nav,setNav]=useState([1,2,3,5,6,7,91]);

  const navData=()=>{
    setNav([...nav,"javascript"]);
  };
  return(<>
  <div>
    <button onClick={navData}>ADD</button>
    {nav.map((e,i)=>(
      <p key={i}>{e}</p>
    ))}
  </div>
  </>);

};
export default App;
 


