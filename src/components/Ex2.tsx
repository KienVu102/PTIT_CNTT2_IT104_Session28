type Callback = () => void;

function delayedCallback(callback: Callback, delay: number): void {
  setTimeout(callback, delay);
}

const sayHello: Callback = () => {
  console.log("Hello after delay!");
};

export function Ex2() {
  delayedCallback(sayHello, 2000);
  return <div>Ex2</div>;
}
