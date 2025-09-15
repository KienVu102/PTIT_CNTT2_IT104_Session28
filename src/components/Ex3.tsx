import { useEffect } from "react";
type Callback = (value: number, index: number) => void;

function processArray(arr: number[], callback: Callback): void {
  arr.forEach((value, index) => {
    setTimeout(() => {
      callback(value, index);
    }, (index + 1) * 1000);
  });
}

export function Ex3() {
  useEffect(() => {
    const numbers: number[] = [1, 2, 3, 4, 5];
    const printElement: Callback = (value, index) => {
      console.log(`Phần tử thứ ${index + 1}: ${value}`);
    };
    processArray(numbers, printElement);
  }, []);

  return <div>Ex3</div>;
}
