type Callback = (result: number) => void;

function calculate(a: number, b: number, callback: Callback): void {
  const sum: number = a + b;
  callback(sum);
}

const printResult: Callback = (result: number): void => {
  console.log("Kết quả là:", result);
};

export function Ex1() {
  calculate(5, 7, printResult);
  return <div>Ex1</div>;
}
