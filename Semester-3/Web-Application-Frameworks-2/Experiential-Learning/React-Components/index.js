import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

/*
//const myElement = <h1>I like JSX!</h1>;
let a=10,b=20;
const myElement =   
  (<><h1>React is {a + b} times better with JSX</h1>
    <ul>
      <li>Apples</li>
      <li>Bananas</li>
      <li>Cherries</li>
    </ul> 
    <p>End of the List</p>
    <label>Event Name:</label>
    <input type="text" id="event-name" className="color" />
  </>  //fragment of code
  );
*/
/*
const x = 5;
const myElement = <h1>{(x) < 10 ? "Hello" : "Goodbye"}</h1>;
/*
let text = "Goodbye";
if (x < 10) {
  text = "Hello";
}
const myElement = <h1>{text}</h1>;
root.render(myElement);
*/
const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
 <React.StrictMode>
   <App />
 </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
