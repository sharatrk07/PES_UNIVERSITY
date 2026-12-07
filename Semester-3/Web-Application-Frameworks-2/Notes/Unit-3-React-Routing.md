## 1. Simple Routing
### Content.jsx

```jsx
import React from "react";
import { BrowserRouter as Router, Route, Redirect, Switch } from "react-router-dom";
import IssueList from "./IssueList";
import IssueReport from "./IssueReport";

const NotFound = () => <h1>Page Not Found</h1>;

export default function Contents() {
  return (
    <Router>
      <Switch>
        <Route path="/issues" component={IssueList} />
        <Route path="/report" component={IssueReport} />
        <Redirect exact from="/" to="/issues" />
        <Route component={NotFound} />
      </Switch>
    </Router>
  );
}
```

### Navigation Bar

```jsx
import React from "react";

function NavBar() {
  return (
    <div>
      <a href="/#/">Home</a> {' | '}
      <a href="/#/issues">Issue List</a> {' | '}
      <a href="/#/report">Reports</a>
    </div>
  );
}

export default NavBar;
```

### App.jsx

```jsx
import React from "react";
import { HashRouter as Router } from "react-router-dom";
import NavBar from "./NavBar";
import Contents from "./Contents";

export default function App() {
  return (
    <Router>
      <NavBar />
      <Contents />
    </Router>
  );
}
```

## 2.  Route Parameters

### IssueEdit.jsx

```jsx
import React from "react";
import { useParams } from "react-router-dom";

function IssueEdit() {
  const { id } = useParams();
  return <h1>Editing Issue {id}</h1>;
}

export default IssueEdit;
```

### Adding Route for Issue Edit

```jsx
<Route path="/edit/:id" component={IssueEdit} />
```

## 3. Query Strings

### Parsing Query Strings

```jsx
import React from "react";
import { useLocation } from "react-router-dom";

function SearchResults() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const query = searchParams.get("q");

  return <h1>Search Results for: {query}</h1>;
}

export default SearchResults;
```

## 4. Programmatic Navigation

### Updating URL with Query String

```jsx
import React from "react";
import { withRouter } from "react-router-dom";

class IssueFilter extends React.Component {
  constructor() {
    super();
    this.onChangeStatus = this.onChangeStatus.bind(this);
  }

  onChangeStatus(e) {
    const status = e.target.value;
    const { history } = this.props;
    history.push({ pathname: "/issues", search: status ? `?status=${status}` : "" });
  }

  render() {
    return (
      <div>
        Status:{' '}
        <select onChange={this.onChangeStatus}>
          <option value="">(All)</option>
          <option value="New">New</option>
        </select>
      </div>
    );
  }
}

export default withRouter(IssueFilter);
```

## 5. Nested Routes

### Parent and Child Routing

```jsx
import React from "react";
import { Route, Outlet } from "react-router-dom";

function Parent() {
  return <Outlet />;
}

<Route path="parent" element={<Parent />}>
  <Route path="child" element={<Child />} />
</Route>
```

## 6. Express Routing

### Basic Express Server

```js
const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send("Router Working");
});

app.listen(PORT, () => {
  console.log(`Server listening on PORT ${PORT}`);
});
```

## 7. Handler Function and Middleware
### server.js

```javascript
const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use('/public', express.static('public'));

app.get('/user/:id', (req, res) => {
  const id = req.params.id;
  const headerValue = req.get('X-Custom-Header');
  res.json({
    id,
    header: headerValue,
    path: req.path,
    query: req.query,
    url: req.url,
    originalUrl: req.originalUrl
  });
});

app.post('/data', (req, res) => {
  res.status(201).json({ received: req.body });
});

app.get('/file', (req, res) => {
  res.sendFile(path.join(__dirname, 'sample.txt'));
});

app.get('/', (req, res) => {
  res.send('Hello World');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

## 8. GraphQL Server

### package.json

```json
{
  "name": "hello-world-server",
  "private": true,
  "scripts": {
    "start": "nodemon --ignore data/ server.js"
  },
  "dependencies": {
    "apollo-server-express": "^1.4.0",
    "body-parser": "^1.18.3",
    "cors": "^2.8.4",
    "express": "^4.16.3",
    "graphql": "^0.13.2",
    "graphql-tools": "^3.1.1"
  },
  "devDependencies": {
    "nodemon": "1.17.1"
  }
}
````

### db.js

```javascript
const { DataStore } = require('notarealdb');
const store = new DataStore('./data');
module.exports = {
  students: store.collection('students'),
  colleges: store.collection('colleges')
};
```

### schema.graphql

```graphql
type Query {
  test: String
}
```

### resolvers.js

```javascript
const Query = {
  test: () => 'Test Success, GraphQL server is up & running !!'
};
module.exports = { Query };
```

### server.js

```javascript
const bodyParser = require('body-parser');
const cors = require('cors');
const express = require('express');
const fs = require('fs');
const db = require('./db');
const port = process.env.PORT || 9000;
const app = express();

const typeDefs = fs.readFileSync('./schema.graphql', { encoding: 'utf-8' });
const resolvers = require('./resolvers');
const { makeExecutableSchema } = require('graphql-tools');
const schema = makeExecutableSchema({ typeDefs, resolvers });

app.use(cors(), bodyParser.json());

const { graphiqlExpress, graphqlExpress } = require('apollo-server-express');
app.use('/graphql', graphqlExpress({ schema }));
app.use('/graphiql', graphiqlExpress({ endpointURL: '/graphql' }));

app.listen(port, () => console.info(`Server started on port ${port}`));
```

### ErrorHandlingApp.jsx

```jsx
import React from 'react';

async function graphQLFetch(query, variables = {}) {
  try {
    const response = await fetch('/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, variables }),
    });
    const body = await response.text();
    const result = JSON.parse(body);

    if (result.errors) {
      const error = result.errors[0];
      if (error.extensions && error.extensions.code === 'BAD_USER_INPUT') {
        const details = error.extensions.exception.errors.join('\n');
        alert(`${error.message}:\n${details}`);
      } else {
        alert(`Error: ${error.message}`);
      }
    }
    return result.data;
  } catch (e) {
    alert(`Error in sending data to server: ${e.message}`);
    return null;
  }
}

export default function ErrorHandlingApp() {
  async function handleClick() {
    const query = `query { test }`;
    const data = await graphQLFetch(query);
    if (data) {
      alert(`Data from server: ${data.test}`);
    }
  }

  return (
    <div>
      <h1>GraphQL Error Handling</h1>
      <button onClick={handleClick}>Fetch Data</button>
    </div>
  );
}
```