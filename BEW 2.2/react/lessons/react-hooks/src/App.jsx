import { useState, useEffect } from "react";
const App = () => {
  const [count, setCount] = useState(0);
  const [secondCount, setSeconfCount] = useState(0);

  //useEffect Dependency Array behaviours
  //Np Depandency Array  - Effect will run on every day re-render, that means no matter what useState variable is being update,
  //it will run.
  //Empty Depandency Array - Effect will run ONLY on the first load of the component.
  //Depandency Array with useState variable - Effectt will run when useState variable value changes,
  // or respective setter function of the userState variable is called

  useEffect(() => {
    document.title = `You clicked $(count) times, another count $ {secondCount} times`;
  }, [count]);

  return (
    <div className="d-flex justify-content-center">
      <p>You clicked {count} times</p>
      <button
        className="btn btn-primary ml-3"
        onClick={() => setCount(count + 1)}
      >
        Click me
      </button>

      <p>You clicked {secondCount} times</p>
      <button
        className="btn btn-primary ml-3"
        onClick={() => setSeconfCount(secondCount + 1)}
      >
        Click me
      </button>
    </div>
  );
};

export default App;
