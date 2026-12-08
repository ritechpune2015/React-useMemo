import { useState, useMemo } from "react";
export function DemoComponent() {
  const [count, setCount] = useState(0);
  const [num, setNum] = useState(5);

  const factorial = (n) => {
    console.log("fact called!");
    if (n <= 0) return 1;
    return n * factorial(n - 1);
  };

  const fact = useMemo(() => factorial(num), [num]);

  return (
    <>
      <h2> Demo Component </h2>
      <p>
        Factorial of {num} is {fact} <br />
        Count is: {count} <br></br>
        <button onClick={() => setNum(num + 1)}>Increase Number</button>
        <button onClick={() => setCount(count + 1)}>Incement Count</button>
      </p>
    </>
  );
}
