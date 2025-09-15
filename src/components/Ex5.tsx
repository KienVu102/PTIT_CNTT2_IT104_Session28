import { useEffect } from "react";

type Callback = (result: boolean) => void;

function checkCondition(condition: boolean, callback: Callback): void {
  setTimeout(() => {
    callback(condition);
  }, 1000);
}

export function Ex5() {
  useEffect(() => {
    const display: Callback = (result) => {
      console.log("Điều kiện trả về:", result);
    };

    checkCondition(true, display);
    checkCondition(false, display);
  }, []);

  return <div>Ex5</div>;
}
