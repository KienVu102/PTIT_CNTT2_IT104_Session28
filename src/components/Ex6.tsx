import { useEffect } from "react";

type Callback = () => void;

function task1(callback: Callback): void {
  setTimeout(() => {
    console.log("Task 1 được thực thi");
    callback();
  }, 1000);
}

function task2(callback: Callback): void {
  setTimeout(() => {
    console.log("Task 2 được thực thi");
    callback();
  }, 1500);
}

function task3(callback: Callback): void {
  setTimeout(() => {
    console.log("Task 3 được thực thi! Hoàn thành");
    callback();
  }, 2000);
}

export function Ex6() {
  useEffect(() => {
    task1(() => {
      task2(() => {
        task3(() => {
          console.log("Chuỗi tác vụ đã xong.");
        });
      });
    });
  }, []);

  return <div>Ex6</div>;
}
