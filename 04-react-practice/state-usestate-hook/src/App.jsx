import { useState } from "react";

const App = () => {
  // Wrong apprach
  // let value2 = 0;
  // const changeValueUsingJS = () => {
  //   value2 = value2 + 1;
  //   console.log(value2)
  // }

  const [value, setValue] = useState(0);
  const changeValueUsingUseState = () => {
    setValue(value + 1);
  };
  return (
    <main className="h-screen grid place-items-center">
      <h1 className="text-3xl font-bold">
        ReactJS Topic - State and useState() Hook
      </h1>
      <div className="grid place-items-center gap-10">
        <h2 className="text-7xl font-semibold">{value}</h2>
        {/* <h2 className="text-7xl font-semibold">{value2}</h2>
        <button
          className="w-fit px-2 py-0.5 border rounded-2xl cursor-pointer hover:text-white hover:bg-black active:scale-95"
          onClick={changeValueUsingJS}
        >
          Change value using JS
        </button> */}
        <button
          className="w-fit px-2 py-0.5 border rounded-2xl cursor-pointer hover:text-white hover:bg-black active:scale-95"
          onClick={changeValueUsingUseState}
        >
          Change value using useState()
        </button>
      </div>
    </main>
  );
};

export default App;
