import { useEffect } from "react";

type Callback<T> = (element: T, index: number, array: T[]) => void;

function myForEach<T>(array: T[], callback: Callback<T>): void {
  for (let i = 0; i < array.length; i++) {
    callback(array[i], i, array);
  }
}

export function Ex7() {
  useEffect(() => {
    const numbers: number[] = [1, 2, 3, 4, 5, 6];

    const callback: Callback<number> = (element, index, array) => {
      console.log(`Vị trí: ${index} | Phần tử: ${element} | Mảng: [${array}]`);
    };

    myForEach(numbers, callback);
  }, []);

  return <div>Ex7</div>;
}
