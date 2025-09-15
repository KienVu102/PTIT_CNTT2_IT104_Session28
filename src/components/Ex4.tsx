import { useEffect } from "react";

type Callback = (value: number) => void;

function displayNumbers(callback: Callback, delay: number): void {
  let counter = 1;
  setInterval(() => {
    callback(counter);
    counter++;
  }, delay);
}

export function Ex4() {
  useEffect(() => {
    const printNumber: Callback = (value) => {
      console.log(`Số thứ tự: ${value}`);
    };
    displayNumbers(printNumber, 1000);
  }, []);

  return <div>Ex4</div>;
}
