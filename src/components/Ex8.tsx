import { useEffect, useState } from "react";

export function Ex8() {
  const [filteredNumbers1, setFilteredNumbers1] = useState<number[]>([]);
  const [filteredNumbers2, setFilteredNumbers2] = useState<number[]>([]);

  function myFilter<T>(
    arr: T[],
    value: T,
    callback: (item: T, value: T) => boolean
  ): T[] {
    const result: T[] = [];
    for (let i = 0; i < arr.length; i++) {
      if (callback(arr[i], value)) {
        result.push(arr[i]);
      }
    }
    return result;
  }

  useEffect(() => {
    const numbers: number[] = [1, 2, 2, 3, 4, 5, 6];
    const callback = (item: number, value: number) => item === value;

    setFilteredNumbers1(myFilter(numbers, 2, callback));
    setFilteredNumbers2(myFilter(numbers, 10, callback));
  }, []);

  return (
    <div>
      <p>Mảng gốc: [1, 2, 2, 3, 4, 5, 6]</p>
      <p>Kết quả lọc với giá trị 2: [{filteredNumbers1.join(", ")}]</p>
      <p>Kết quả lọc với giá trị 10: [{filteredNumbers2.join(", ")}]</p>
    </div>
  );
}
