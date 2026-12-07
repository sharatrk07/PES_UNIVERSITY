import React from 'react';

function ParentCompnent() {
  const greeting = "hello from parent";
  const user = { name: "raghu", age: 30};

  return  (
    <div>
      <h1>parent comp</h1>
      <ChildComponent message={greeting} userinfo={user} />
    </div>
  );
}


function ChildComponent({ message, userinfo }) {
  return (
    <div>
      <p>{message}</p>
      <p> Name: {userinfo.name}</p>
      <p>age: {userinfo.age}</p>
    </div>
  );
}


export default ParentCompnent;
