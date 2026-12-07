import React from "react";

function App() {
  const message = "hello from the parent comp";

  return (
    <div>
      <h1>parent comp</h1>
      {/* Passing data to the child comp */}
      <Child>{message}</Child>
    </div>
  );
}

function Child({ children }) {
  return (
    <div>
      <h2>Child comp</h2>
      {/* display the content passed as children */}
      <p>{children}</p>
    </div>
  );
}

export default Child;
