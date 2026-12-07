# CHAPTER ~ 1

# Introduction to ES6

## Difference between var, let, and const

```javascript
var a = 10;
let b = 20;
const c = 30;
a = 15;
b = 25;
// c = 35; // Error: Assignment to constant variable
```

## Default Parameters

```javascript
function greet(name = "Guest") {
  return `Hello, ${name}!`;
}
console.log(greet());
console.log(greet("Alice"));
```

## Rest Parameters

```javascript
function sum(...numbers) {
  return numbers.reduce((acc, num) => acc + num, 0);
}
console.log(sum(1, 2, 3, 4));
```

## Spread Operator

```javascript
const arr = [1, 2, 3];
const newArr = [0, ...arr, 4];
console.log(newArr);
```

## Object Literal

```javascript
const name = "Bob";
const age = 25;
const person = { name, age };
console.log(person);
```

## for…of Loop

```javascript
const numbers = [10, 20, 30];
for (const n of numbers) {
  console.log(n);
}
```

## Octal and Binary Literals

```javascript
const octal = 0o10;
const binary = 0b1010;
console.log(octal, binary);
```

## Template Literals

```javascript
const language = "JavaScript";
const message = `Hello, ${language}!`;
console.log(message);
```

## Array and Object Destructuring

```javascript
// Array Destructuring
const arrDestruct = [1, 2, 3];
const [first, second, third] = arrDestruct;
console.log(first, second, third);

// Skipping elements
const [, secondElement] = arrDestruct;
console.log(secondElement);

// Destructuring with default values
const [x = 5, y = 10] = [1];
console.log(x, y);

// Object Destructuring
const objDestruct = { a: 10, b: 20 };
const { a, b } = objDestruct;
console.log(a, b);
```

## ES6 Modules

### Named Export

#### utils.js

```javascript
export function add(a, b) {
  return a + b;
}
export function subtract(a, b) {
  return a - b;
}
```

#### main_named.js

```javascript
import { add, subtract } from './utils.js';
console.log(add(5, 3));
console.log(subtract(5, 3));
```

### Default Export

#### math.js

```javascript
export default function multiply(a, b) {
  return a * b;
}
```

#### main_default.js

```javascript
import multiply from './math.js';
console.log(multiply(4, 2));
```

### Renaming Imports and Exports

#### helpers.js

```javascript
export function greetUser(name) {
  return `Hello, ${name}!`;
}
export function farewellUser(name) {
  return `Goodbye, ${name}!`;
}
export { greetUser as greet, farewellUser as farewell };
```

#### main_rename.js

```javascript
import { greet, farewell } from './helpers.js';
console.log(greet("John"));
console.log(farewell("John"));
```

## Arrow Functions

```javascript
const add = (x, y) => x + y;
console.log(add(5, 7));
```

# ES6 Classes

## Getters and Setters

```javascript
class Person {
  constructor(name) {
    this._name = name;
  }
  get name() {
    return this._name;
  }
  set name(newName) {
    this._name = newName;
  }
}
const p = new Person("Bob");
console.log(p.name);
p.name = "Charlie";
console.log(p.name);
```

## Promises

```javascript
const promise = new Promise((resolve, reject) => {
  setTimeout(() => resolve("Success"), 1000);
});
promise.then(result => console.log(result));
```

## Map Object

```javascript
const user1 = { name: "John" };
const user2 = { name: "Jane" };
const roles = new Map([
  [user1, "admin"],
  [user2, "editor"]
]);

for (const [user, role] of roles.entries()) {
  console.log(user.name, role);
}
```

# ES6 Operators

## Negation Operator

```javascript
let num = 5;
console.log(-num);
```

## String Operator (+)

```javascript
const str1 = "Hello, ";
const str2 = "World!";
console.log(str1 + str2);
```

## Conditional (Ternary) Operator

```javascript
const score = 85;
const grade = score > 80 ? "A" : "B";
console.log(grade);
```

## typeof Operator

```javascript
console.log(typeof 42);
console.log(typeof "text");
console.log(typeof true);
```

````markdown
# JSX and React Setup (with Babel)
```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>React Babel Setup</title>
    <script src="https://unpkg.com/react@18/umd/react.development.js" crossorigin></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js" crossorigin></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  </head>
  <body>
    <div id="root"></div>
    <script type="text/babel">
      const App = () => {
        return <h1>Hello, world!</h1>;
      };
      ReactDOM.render(<App />, document.getElementById('root'));
    </script>
  </body>
</html>
````

# Imperative vs Declarative Programming in React

```javascript
// Imperative Approach
const div = document.createElement('div');
div.innerText = "Hello, imperative world!";
document.getElementById('root').appendChild(div);

// Declarative Approach
const DeclarativeComponent = () => <h1>Hello, declarative world!</h1>;
ReactDOM.render(<DeclarativeComponent />, document.getElementById('root'));
```

# React JSX Fragmentation

```jsx
import React from 'react';
const FragmentExample = () => (
  <>
    <h1>Title</h1>
    <p>This is a paragraph.</p>
  </>
);
export default FragmentExample;
```

# React Components

```jsx
// Functional Component
import React from 'react';
const Greeting = ({ name }) => <h1>Hello, {name}!</h1>;
export default Greeting;

// Class Component
import React, { Component } from 'react';
class GreetingClass extends Component {
  render() {
    return <h1>Hello, {this.props.name}!</h1>;
  }
}
export default GreetingClass;
```

# Passing Data to Components (Props and Children)

```jsx
// Parent Component
import React from 'react';
import Child from './Child';
const Parent = () => (
  <div>
    <h1>Parent Component</h1>
    <Child message="Data from Parent">
      <p>This is a child element passed as children.</p>
    </Child>
  </div>
);
export default Parent;

// Child Component
import React from 'react';
const Child = ({ message, children }) => (
  <div>
    <h2>{message}</h2>
    {children}
  </div>
);
export default Child;
```

# Dynamic Component Composition

```jsx
import React from 'react';
const Item = ({ data }) => <li>{data}</li>;
const List = ({ items }) => (
  <ul>
    {items.map((item, index) => <Item key={index} data={item} />)}
  </ul>
);
const DynamicComposition = () => {
  const items = ['Apple', 'Banana', 'Cherry'];
  return (
    <div>
      <h1>Dynamic List</h1>
      <List items={items} />
    </div>
  );
};
export default DynamicComposition;
```


---

---

# CHAPTER ~ 2

## 1. Life Cycle Example

```jsx
import React, { Component } from 'react';

class LifecycleExample extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0, text: '' };
  }

  componentDidMount() {
    this.timerID = setInterval(() => {
      this.setState(prevState => ({ count: prevState.count + 1 }));
    }, 1000);
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.count !== this.state.count) {
      console.log('Count updated:', this.state.count);
    }
  }

  componentWillUnmount() {
    clearInterval(this.timerID);
  }

  shouldComponentUpdate(nextProps, nextState) {
    return nextState.count % 2 === 0;
  }

  render() {
    return (
      <div>
        <h1>Lifecycle Example</h1>
        <p>Count: {this.state.count}</p>
        <input
          type="text"
          value={this.state.text}
          onChange={e => this.setState({ text: e.target.value })}
        />
      </div>
    );
  }
}

export default LifecycleExample;
````


## 2. All in One

## index.html

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Issue Tracker</title>
</head>
<body>
  <div id="root"></div>
  <script src="index.js" type="module"></script>
</body>
</html>

```

# index.js

```jsx
import React from 'react';
import ReactDOM from 'react-dom';
import IssueList from './IssueList.jsx';

ReactDOM.render(<IssueList />, document.getElementById('root'));
```

# IssueList.jsx

```jsx
import React, { Component } from 'react';
import IssueTable from './IssueTable.jsx';
import IssueAdd from './IssueAdd.jsx';

class IssueList extends Component {
  constructor(props) {
    super(props);
    this.state = { issues: [] };
    this.createIssue = this.createIssue.bind(this);
  }
  componentDidMount() {
    this.loadData();
  }
  loadData() {
    setTimeout(() => {
      const initialIssues = [
        { id: 1, status: 'New', owner: 'Alice', title: 'Error in console' },
        { id: 2, status: 'Assigned', owner: 'Bob', title: 'UI glitch' }
      ];
      this.setState({ issues: initialIssues });
    }, 1000);
  }
  createIssue(issue) {
    const issues = this.state.issues.slice();
    issue.id = issues.length + 1;
    issue.created = new Date();
    issues.push(issue);
    this.setState({ issues });
  }
  render() {
    return (
      <div>
        <h1>Issue Tracker</h1>
        <IssueTable issues={this.state.issues} />
        <IssueAdd createIssue={this.createIssue} />
      </div>
    );
  }
}

export default IssueList;
```

# IssueTable.jsx

```jsx
import React from 'react';
import IssueRow from './IssueRow.jsx';

function IssueTable({ issues }) {
  return (
    <table border="1" cellPadding="4">
      <thead>
        <tr>
          <th>ID</th>
          <th>Status</th>
          <th>Owner</th>
          <th>Title</th>
        </tr>
      </thead>
      <tbody>
        {issues.map(issue => (
          <IssueRow key={issue.id} issue={issue} />
        ))}
      </tbody>
    </table>
  );
}

export default IssueTable;
```

# IssueRow.jsx

```jsx
import React from 'react';

function IssueRow({ issue }) {
  return (
    <tr>
      <td>{issue.id}</td>
      <td>{issue.status}</td>
      <td>{issue.owner}</td>
      <td>{issue.title}</td>
    </tr>
  );
}

export default IssueRow;
```

# IssueAdd.jsx

```jsx
import React, { Component } from 'react';

class IssueAdd extends Component {
  constructor(props) {
    super(props);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.ownerInput = React.createRef();
    this.titleInput = React.createRef();
  }
  handleSubmit(e) {
    e.preventDefault();
    const owner = this.ownerInput.current.value;
    const title = this.titleInput.current.value;
    if (owner && title) {
      const issue = { status: 'New', owner, title };
      this.props.createIssue(issue);
      this.ownerInput.current.value = '';
      this.titleInput.current.value = '';
    }
  }
  render() {
    return (
      <form name="issueAdd" onSubmit={this.handleSubmit}>
        <input type="text" placeholder="Owner" ref={this.ownerInput} required />
        <input type="text" placeholder="Title" ref={this.titleInput} required />
        <button type="submit">Add Issue</button>
      </form>
    );
  }
}

export default IssueAdd;
```

## 3. Passing Data from child component to parent component

## 3.1 ParenInput.jsx

``` jsx
import React, { useState } from 'react';
import ChildInput from './ChildInput';

function ParentInput() {
  const [dataFromChild, setDataFromChild] = useState("");

  const handleDataFromChild = (data) => {
    setDataFromChild(data);
  };

  return (
    <div>
      <h1>Data from Child: {dataFromChild}</h1>
      <ChildInput sendDataToParent={handleDataFromChild} />
    </div>
  );
}

export default ParentInput;
```

## 3.2 ChildInput.jsx

``` jsx
import React, { useState } from 'react';

function ChildInput({ sendDataToParent }) {
  const [data, setData] = useState("");

  const handleClick = () => {
    sendDataToParent(data);
  };

  return (
    <div>
      <input
        type="text"
        value={data}
        onChange={(e) => setData(e.target.value)}
      />
      <button onClick={handleClick}>Send Data to Parent</button>
    </div>
  );
}

export default ChildInput;
```


## 4. React - Bootstrap

## index.js

```jsx
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';

ReactDOM.render(<App />, document.getElementById('root'));
```

## App.jsx

``` jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Button, Label } from 'react-bootstrap';
import Home from './Home.jsx';

function App() {
  return (
    <Router>
      <React.Fragment>
        <h1><Label>Issue Tracker</Label></h1>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
        <Button variant="primary">Click Me</Button>
      </React.Fragment>
    </Router>
  );
}

export default App;
```

## Home.jsx

``` jsx
import React from 'react';
import { Button } from 'react-bootstrap';

function Home() {
  return (
    <div>
      <h2>Home Page</h2>
      <Button variant="success">Home Button</Button>
    </div>
  );
}

export default Home;
```
