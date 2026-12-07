
# 7. NodeJS

1. **Introduction to Node.js**
    
    - What is Node.js?
    - History and Evolution of Node.js
    - Node.js Architecture (Single-threaded, Event Loop, Non-blocking I/O)
    - How Node.js works (V8 Engine, Libuv)
    - Advantages and Disadvantages of Node.js
    - Node.js Use Cases (Real-time apps, APIs, Microservices)
2. **Core Modules in Node.js**
    
    - `http`: Creating a basic HTTP server
    - `fs`: File System (Reading, Writing, Modifying Files)
    - `path`: Working with file and directory paths
    - `events`: Event Emitter and listeners
    - `os`: Operating System information
    - `url`: URL parsing and manipulation
    - `querystring`: Query string parsing
    - `util`: Utility functions
    - `stream`: Stream handling (Readable, Writable, Duplex, Transform)
    - `buffer`: Handling binary data
    - `child_process`: Spawning child processes
3. **NPM (Node Package Manager)**
    
    - Introduction to npm
    - Installing packages with npm
    - `package.json` file (dependencies, scripts, versioning)
    - Semantic versioning
    - Installing global and local packages
    - Working with `npm install`, `npm update`, `npm uninstall`
    - Using `npx` to execute packages
4. **Asynchronous Programming in Node.js**
    
    - Callback functions
    - Promises and `then`, `catch`
    - Async/Await syntax
    - Handling Errors in async code (try/catch, error-first callbacks)
    - Event Loop and Event-driven architecture
5. **Express.js Framework**
    
    - Introduction to Express.js
    - Setting up an Express server
    - Request and Response objects
    - HTTP methods (GET, POST, PUT, DELETE)
    - Middleware in Express
    - Routing in Express
    - Error handling in Express
    - Template engines (EJS, Pug)
    - Serving static files in Express
6. **RESTful API Development**
    
    - What is REST?
    - Designing RESTful APIs
    - HTTP methods and status codes
    - CRUD operations (Create, Read, Update, Delete)
    - API versioning
    - Authentication (JWT, OAuth)
    - Working with JSON and Form data
7. **Database Integration**
    
    - Working with Databases (MongoDB, MySQL, PostgreSQL)
    - ORM vs Query Builders
    - Using Mongoose for MongoDB
    - Database connection and querying in Node.js
    - Handling database errors and optimization
8. **Authentication and Authorization**
    
    - Basic Authentication (Username/Password)
    - JWT (JSON Web Tokens) Authentication
    - OAuth 2.0
    - Passport.js (Authentication middleware)
    - Session management (Cookies, JWT)
    - Role-based Access Control (RBAC)
9. **Error Handling and Debugging**
    
    - Synchronous vs Asynchronous error handling
    - Error-first callbacks
    - Global error handlers in Express
    - Logging (Winston, Morgan)
    - Debugging with `node --inspect` and VS Code
10. **File Handling and Streams**
    
    - Reading and writing files (Sync vs Async)
    - Streams (Readable, Writable, Transform)
    - Buffering data
    - File uploads (multer)
    - Streaming data with pipes
11. **Testing in Node.js**
    
    - Introduction to Testing frameworks (Mocha, Chai, Jest)
    - Unit testing and integration testing
    - Test-driven development (TDD)
    - Mocking and stubbing
    - Writing test cases for Express apps
12. **Security in Node.js**
    
    - Securing APIs (Helmet.js, CORS, rate limiting)
    - SQL Injection and NoSQL Injection prevention
    - Cross-Site Scripting (XSS) prevention
    - Cross-Site Request Forgery (CSRF) protection
    - Environment variables and secrets management
    - HTTPS and Secure Socket Layer (SSL/TLS)
13. **Performance Optimization**
    
    - Asynchronous programming for scalability
    - Load balancing
    - Caching (Redis, in-memory caching)
    - Clustering (Node.js cluster module)
    - Optimizing database queries
    - Profiling and performance monitoring (PM2, New Relic)
14. **Microservices Architecture**
    
    - What are Microservices?
    - Advantages and challenges of Microservices
    - Inter-service communication (REST, gRPC, messaging)
    - Scaling Microservices
    - Using Node.js for Microservices
15. **Deployment and Monitoring**
    
    - Deploying Node.js applications (Heroku, AWS, DigitalOcean)
    - Continuous Integration and Deployment (CI/CD)
    - Containerization with Docker
    - Monitoring and logging tools (PM2, Loggly, Grafana)
16. **Event-Driven Programming**
    
    - Event-driven architecture and Event Emitters
    - Handling asynchronous events
    - Event Loop deep dive
    - Using EventEmitter for custom events
17. **Node.js Process Management**
    
    - Understanding the Event Loop
    - Child processes and forking
    - Managing long-running processes in Node.js
    - Memory management and leaks
    - Garbage collection in Node.js

---
# 8. Express JS

1. **Introduction to Express.js**
    
    - What is Express.js?
    - History and Evolution of Express.js
    - Advantages of Express.js
    - Setting up an Express.js application
    - Express.js vs other Node.js frameworks
    - The role of Express.js in building web applications and APIs
2. **Basic Setup and Structure**
    
    - Initializing a new Express app with `express` module
    - Understanding the directory structure of an Express app
    - Creating a basic HTTP server with Express
    - Setting up static file serving (e.g., images, stylesheets)
    - Understanding the `app.listen()` method for starting a server
3. **Middleware in Express**
    
    - What is Middleware?
    - Types of Middleware (Built-in, Third-party, Custom)
    - Adding middleware to your Express application
    - `app.use()`, `app.all()`, and `next()` in middleware
    - Error-handling middleware in Express
    - Built-in middleware (express.json(), express.urlencoded(), express.static())
4. **Routing in Express**
    
    - Defining routes in Express (`app.get()`, `app.post()`, `app.put()`, `app.delete()`)
    - Route parameters and query strings
    - Dynamic routing and routing with parameters (e.g., `/user/:id`)
    - Route handling for different HTTP methods
    - Chaining route handlers and using `.all()` for middleware
    - Router object in Express for modular routing (`express.Router()`)
5. **Request and Response Objects**
    
    - The `req` object (Request object)
        - Accessing route parameters, query strings, and body
        - Retrieving headers, cookies, and files from the request
    - The `res` object (Response object)
        - Sending responses with `res.send()`, `res.json()`, `res.render()`
        - Setting status codes with `res.status()`
        - Redirecting requests with `res.redirect()`
        - Handling file downloads and uploads with `res.download()`
6. **Templating Engines**
    
    - What are templating engines?
    - Setting up a view engine in Express (e.g., EJS, Pug, Handlebars)
    - Rendering views and passing data to templates (`res.render()`)
    - Understanding the syntax of common templating engines (e.g., EJS)
7. **Handling Forms and Data**
    
    - Parsing form data with `express.urlencoded()` and `express.json()`
    - Handling form submissions (POST requests)
    - Working with `req.body` for form data
    - File uploads in Express using third-party middleware (e.g., `multer`)
8. **Error Handling in Express**
    
    - Understanding the error-handling middleware in Express
    - Creating custom error handlers
    - Using `next()` to pass errors to middleware
    - Handling synchronous and asynchronous errors
9. **Handling Cookies and Sessions**
    
    - Setting, getting, and deleting cookies with `res.cookie()`, `req.cookies`
    - Session management in Express with `express-session` middleware
    - Storing session data (in-memory, database, or file-based stores)
10. **Authentication and Authorization**
    
    - Authentication in Express (JWT, OAuth, Passport.js)
    - Protecting routes with authentication middleware
    - Role-based authorization and access control (RBAC)
    - Using Passport.js for user authentication
11. **Request Validation and Sanitization**
    
    - Validating and sanitizing user input using libraries like `express-validator` or `joi`
    - Preventing SQL injection and XSS attacks
    - Middleware for input validation before route handlers
12. **Working with APIs in Express**
    
    - Creating RESTful APIs with Express
    - Structuring routes for a RESTful API (GET, POST, PUT, DELETE)
    - Versioning APIs in Express
    - Sending JSON responses with `res.json()`
    - Handling API rate-limiting with middleware
13. **Security in Express**
    
    - Setting HTTP headers with `helmet` middleware
    - Cross-Origin Resource Sharing (CORS) in Express
    - Preventing Cross-Site Scripting (XSS) and SQL Injection
    - Using HTTPS in Express
    - Secure session handling (cookies, JWT)
14. **Performance Optimization**
    
    - Caching in Express (with Redis or in-memory)
    - Load balancing with Node.js and Express
    - Compression middleware (`compression`)
    - Using `pm2` for process management and scaling
15. **Logging and Monitoring**
    
    - Setting up logging with `morgan`, `winston`, or `bunyan`
    - Log rotation and persistent logging
    - Using `debug` module for debugging in development
    - Real-time monitoring with tools like `New Relic` or `PM2`
16. **Testing in Express**
    
    - Unit and integration testing with `Mocha`, `Chai`, or `Jest`
    - Writing test cases for Express route handlers
    - Mocking requests and responses
    - Test-driven development (TDD) in Express.js
17. **Deployment of Express Applications**
    
    - Deploying an Express app to cloud platforms (e.g., Heroku, AWS, DigitalOcean)
    - Setting up a production environment in Express
    - Using Docker containers to deploy Express applications
    - Continuous Integration and Deployment (CI/CD) for Express apps
18. **WebSockets in Express**
    
    - Introduction to WebSockets
    - Real-time communication with WebSockets in Express
    - Using `socket.io` with Express for real-time applications

---
# 9. Tailwind CSS

1. **Introduction to Tailwind CSS**
    
    - What is Tailwind CSS?
    - Utility-first CSS framework
    - Advantages of Tailwind CSS over traditional CSS
    - Installation and setup (via CDN, npm, or yarn)
    - Configuration with `tailwind.config.js`
2. **Core Concepts**
    
    - Utility classes: Applying individual styles with classes (e.g., `bg-blue-500`, `text-lg`)
    - Responsive design: Using breakpoints (e.g., `sm:`, `md:`, `lg:`)
    - Customizing with the config file
    - Pseudo-classes and states: `hover:`, `focus:`, `active:`
    - Handling margins and paddings (`m-`, `p-`, `mt-`, `px-`)
3. **Layout**
    
    - Flexbox utilities (`flex`, `flex-row`, `items-center`, `justify-between`)
    - Grid utilities (`grid`, `grid-cols-3`, `gap-4`)
    - Container width (`max-w-full`, `w-auto`, `w-screen`)
    - Aligning items (`align-items`, `align-self`)
4. **Typography**
    
    - Text alignment, size, and weight (`text-center`, `text-xl`, `font-bold`)
    - Line height and letter spacing (`leading-tight`, `tracking-wide`)
    - Font family and color (`font-sans`, `text-red-500`)
5. **Colors**
    
    - Background colors (`bg-blue-500`)
    - Text colors (`text-white`)
    - Border colors (`border-gray-300`)
    - Custom colors in `tailwind.config.js`
6. **Spacing**
    
    - Margin and padding shorthand (`m-4`, `p-2`)
    - Margin/padding for specific sides (`mt-4`, `px-2`)
7. **Borders**
    
    - Border width (`border`, `border-2`)
    - Border radius (`rounded`, `rounded-lg`, `rounded-full`)
    - Border color and style (`border-solid`, `border-dashed`)
8. **Shadows**
    
    - Box shadow utilities (`shadow`, `shadow-lg`, `shadow-md`)
    - Custom shadows via the config file
9. **Positioning**
    
    - Positioning elements (`relative`, `absolute`, `fixed`, `sticky`)
    - Z-index (`z-10`, `z-auto`)
10. **Hover, Focus, and Active States**
    
    - Using `hover:`, `focus:`, `active:` for interactivity
    - Example: `hover:bg-blue-700`, `focus:outline-none`
11. **Responsive Design**
    
    - Mobile-first approach: Using Tailwind's responsive utilities
    - Example: `sm:text-lg`, `md:flex`
12. **Customizing Tailwind**
    
    - Extending Tailwind with custom utilities and themes in `tailwind.config.js`
    - Example: Adding custom colors, fonts, spacing
13. **Plugins**
    
    - Using plugins for additional utilities (e.g., `@tailwindcss/forms`, `@tailwindcss/typography`)
14. **Purging Unused CSS**
    
    - Removing unused CSS in production with the `purge` option in the configuration
15. **Integrating with Other Frameworks**
    
    - How to use Tailwind with React, Vue, Angular, and others

---
# 10. Git and GitHub

1. **Introduction to Git**
    
    - What is Git?
    - Benefits of using Git (version control, collaboration)
    - Key features of Git (local repository, branching, commits)
    - Git vs other version control systems (e.g., SVN)
2. **Basic Git Commands**
    
    - `git init`: Initialize a Git repository
    - `git clone`: Clone an existing repository
    - `git status`: View the status of files in the working directory
    - `git add`: Add files to the staging area
    - `git commit`: Commit changes to the local repository
    - `git push`: Push local changes to the remote repository
    - `git pull`: Pull changes from the remote repository
    - `git fetch`: Retrieve updates from the remote repository without merging
    - `git log`: View commit history
3. **Branching and Merging**
    
    - `git branch`: View, create, or delete branches
    - `git checkout`: Switch between branches
    - `git merge`: Merge branches together
    - `git rebase`: Rebase a branch onto another
    - Conflict resolution during merging
    - Fast-forward merge vs. non-fast-forward merge
4. **Remote Repositories**
    
    - What is a remote repository?
    - GitHub as a remote Git service
    - `git remote`: View and manage remote repositories
    - `git push` and `git pull` with remotes
    - Forking and cloning repositories on GitHub
5. **Git Workflow**
    
    - Centralized vs. feature-branch workflow
    - Git flow: Managing releases, hotfixes, and features
    - Forking workflow in open source contributions
    - Pull requests on GitHub
6. **Collaboration with GitHub**
    
    - What is GitHub? (web-based Git repository hosting)
    - GitHub branches, commits, pull requests, issues
    - Creating and managing pull requests
    - Reviewing pull requests on GitHub
    - Merge conflicts and resolving them
    - GitHub Actions for CI/CD
7. **Tags in Git**
    
    - What are Git tags?
    - `git tag`: Create and list tags
    - Difference between lightweight and annotated tags
    - Pushing tags to a remote repository
8. **Rewriting Git History**
    
    - `git reset`: Undo commits (soft, mixed, hard resets)
    - `git revert`: Revert a commit
    - `git rebase -i`: Interactive rebase for cleaning up commits
    - Amending commits with `git commit --amend`
9. **Stashing Changes**
    
    - `git stash`: Save changes temporarily without committing
    - `git stash pop`: Apply the stashed changes
    - `git stash list`: List all stashes
10. **GitHub Issues and Project Management**
    
    - Creating and managing GitHub Issues
    - Labels, milestones, and assignees for issues
    - Using GitHub Projects to track progress
    - Linking commits and pull requests to issues
11. **GitHub Actions**
    
    - Automating workflows with GitHub Actions
    - Setting up a CI/CD pipeline on GitHub
    - Examples: Running tests, deploying code
12. **Best Practices**
    
    - Writing clear and concise commit messages
    - Keeping commits small and focused
    - Using feature branches for new development
    - Regularly pulling updates from the remote repository
    - Keeping the main branch stable

---
# 11. POSTMAN

1. **Introduction to Postman**
    
    - What is Postman? (API testing tool)
    - Features of Postman (REST API testing, automation, monitoring)
    - Overview of Postman interface (Collections, Requests, Environment, etc.)
    - Why use Postman for API testing?
2. **Creating and Sending Requests**
    
    - Different HTTP methods in Postman: GET, POST, PUT, DELETE, PATCH
    - Setting up request URL and parameters
    - Using Headers and Body in requests
    - Setting query parameters, form-data, and raw data
    - Handling request authentication (Basic Auth, Bearer Token, etc.)
3. **Postman Collections**
    
    - What are Collections? (Grouping related requests)
    - Creating and managing Collections
    - Importing and exporting collections
    - Sharing collections with others or teams
4. **Environment and Variables**
    
    - What are Environments in Postman?
    - Creating and managing environments
    - Using variables in requests (Global, Environment, Collection)
    - Setting and using variables for dynamic requests
5. **Assertions and Tests in Postman**
    
    - Writing tests to validate API responses
    - Using built-in Postman test functions (e.g., `pm.response.to.have.status(200)`)
    - Working with response data (JSON, XML, HTML)
    - Using the `pm` object to access response data
6. **Postman Scripts**
    
    - Pre-request scripts: Writing JavaScript before sending requests
    - Post-request scripts: Writing JavaScript after receiving responses
    - Using the Postman scripting environment to handle dynamic requests
7. **Handling Response Data**
    
    - Parsing and validating JSON or XML responses
    - Viewing status code, response time, headers, and body
    - Handling different response content types (JSON, XML, HTML)
    - Extracting and storing response data in variables
8. **Testing and Automation**
    
    - Creating automated test suites in Postman
    - Running collections with the Collection Runner
    - Running tests with Newman (Postman CLI)
    - Using monitors to schedule API tests for performance and availability
9. **Mock Servers**
    
    - What are Mock Servers in Postman?
    - Setting up and using mock servers to simulate API responses
    - Managing mock response data
    - Use cases for Mock Servers in testing and development
10. **Documentation in Postman**
    
    - Automatically generating API documentation
    - Writing custom documentation for collections and requests
    - Sharing Postman collections with documentation for teams or public access
11. **Collaboration in Postman**
    
    - Using Teams and workspaces for collaboration
    - Sharing collections and environments with team members
    - Version control and maintaining API test history
12. **Postman Monitors**
    
    - What are Postman Monitors? (Automated, scheduled tests)
    - Setting up monitors to run collections periodically
    - Viewing results and reports of monitor runs
13. **Mocking API Responses**
    
    - Creating mock responses with dynamic data
    - Using mock servers to simulate API behavior during development
14. **Version Control in Postman**
    
    - Managing collection versions and revisions
    - Using Postman’s built-in version control system
15. **Postman API**
    
    - Introduction to the Postman API
    - Automating collection and environment management with the Postman API

---
---
---
----
---


# 1. PYTHON

1. **Data Types and Structures**
	- Strings, Lists, Tuples, Dictionaries, Sets 
	- Advanced Data Types (frozen-set, byte-array)
	- List Comprehensions and Generator Expressions	

2. **Control Flow**
	- If Statements, Loops (for, while) 
	- Advanced Control Flow (break, continue, pass) 

3. **Functions**
	- Defining and Calling Functions 
	-  Lambda Functions, Map, Filter, and Reduce
	- Decorators and Closures

4. **Object-Oriented Programming (OOP)**
	- Class and Object Creation, Inheritance
	- Method Overloading and Overriding
	- Advanced Concepts (Meta classes, Multiple Inheritance) 

5. **Exception Handling**
	- Try, Except, Else, Finally
	- Custom Exception Classes

6. **File I/O Operations**
	- File Reading and Writing Modes
	- Working with JSON and CSV files
	- Context Managers (with statement)

7. **Modules and Packages**
	- Creating and Importing Modules
	- Virtual Environments, pip, and Package Management 

8. **Libraries and Frameworks**
	- Data Analysis (NumPy, Pandas)
	- Visualisation (Matplotlib, Seaborn, Plotly)
	- Web Development (Flask, Django)
	- Scripting (BeautifulSoup, Requests)

9. **Advanced Topics**
	- Generators and Iterators
	- Context Managers and the `with` statement
	- Multithreading and Multiprocessing
	- Asynchronous Programming (asyncio)

10. **Testing and Debugging**
	- Unit Testing (unittest, pytest) 
	- Debugging Techniques (pdb, breakpoints)
	- Code Quality and Linting (pylint, flake8) 

11. **Data Handling and Serialization**
	- Pickle, JSON Serialization
	- Working with HDF5 and SQL databases 

12. **Python Internals**
	- Memory Management and Garbage Collection
	- The Global Interpreter Lock (GIL)
	- Bytecode and the Python Virtual Machine (PVM)

---
---
# FULL NOTES

---

### 1. **Data Types and Structures**

#### Strings

Strings are sequences of characters enclosed in single (`'`), double (`"`), or triple (`'''` or `"""`) quotes. They are immutable, meaning their content cannot be modified after creation.

**Example:**
```Python
greeting = "Hello, World!"
```

#### Lists

Lists are ordered, mutable collections of items. Lists are defined with square brackets `[]`.

**Example:**
```Python
fruits = ['apple', 'banana', 'cherry']
fruits.append('date')
```

#### Tuples

Tuples are ordered, immutable collections. Once a tuple is created, it cannot be changed.

**Example:**
```Python
coordinates = (10, 20, 30)
```

#### Dictionaries

Dictionaries store key-value pairs and are unordered collections. Keys must be unique and immutable, while values can be any type.

**Example:**

```Python
person = {'name': 'John', 'age': 30}
```

#### Sets

Sets are unordered collections of unique items. Sets do not support indexing or slicing.

**Example:**
```Python
numbers = {1, 2, 3}
```

#### Advanced Data Types

- **frozenset**: An immutable version of a set.
- **bytearray**: A mutable sequence of bytes.

**Examples:**
```Python
fset = frozenset([1, 2, 3])
barray = bytearray([65, 66, 67])
```

#### List Comprehensions and Generator Expressions

- **List comprehension**: A concise way to create lists.
- **Generator expression**: Similar to list comprehensions but returns an iterator.

**Example (List comprehension):**
```Python
squares = [x**2 for x in range(5)]
```


**Example (Generator expression):**
```Python
squares_gen = (x**2 for x in range(5))
```

---

---

### 2. **Control Flow**

#### If Statements

`if` statements are used to test conditions and execute code based on whether the condition evaluates to `True`.

**Example:**
```PYTHON
if x > 5:
    print("x is greater than 5")
```

#### Loops (for, while)

- **for loop**: Iterates over a sequence (list, tuple, etc.).
- **while loop**: Continues as long as the condition is `True`.

**Example (for loop):**

```PYTHON
for i in range(5):
    print(i)
```

**Example (while loop):**
```PYTHON
x = 0
while x < 5:
    print(x)
    x += 1
```

#### Advanced Control Flow

- **break**: Exits the loop.
- **continue**: Skips the current iteration.
- **pass**: A placeholder that does nothing.

**Example:**
```PYTHON
for i in range(5):
    if i == 2:
        continue
    if i == 4:
        break
    pass
```

---

### 3. **Functions**

#### Defining and Calling Functions

Functions are defined using the `def` keyword. They can accept parameters and return values.

**Example:**
```PYTHON
def greet(name):
    return f"Hello, {name}"

print(greet("Alice"))
```

#### Lambda Functions, Map, Filter, and Reduce

- **Lambda functions** are anonymous functions.
- **map()** applies a function to all items in an iterable.
- **filter()** filters items based on a function.
- **reduce()** applies a rolling computation to a list.

**Lambda function example:**
```PYTHON
multiply = lambda x, y: x * y
print(multiply(2, 3))
```

**map() example:**
```PYTHON
numbers = [1, 2, 3]
squared = list(map(lambda x: x**2, numbers))
```

**filter() example:**
```PYTHON
even_numbers = list(filter(lambda x: x % 2 == 0, numbers))
```

**reduce() example:**
```PYTHON
from functools import reduce
product = reduce(lambda x, y: x * y, numbers)
```

#### Decorators and Closures

- **Decorators** are functions that modify other functions.
- **Closures** are nested functions that remember the values from their enclosing scope.

**Example (Decorator):**
```PYTHON
def decorator(func):
    def wrapper():
        print("Before the function")
        func()
        print("After the function")
    return wrapper

@decorator
def greet():
    print("Hello!")

greet()
```

---

### 4. **Object-Oriented Programming (OOP)**

#### Class and Object Creation, Inheritance

- **Class**: A blueprint for creating objects.
- **Object**: An instance of a class.
- **Inheritance**: Allows a class to inherit attributes and methods from another class.

**Example:**
```PYTHON
class Animal:
    def speak(self):
        print("Animal speaks")

class Dog(Animal):
    def speak(self):
        print("Dog barks")

dog = Dog()
dog.speak()  # Output: Dog barks
```

#### Method Overloading and Overriding

- **Overloading**: Python does not support traditional method overloading, but you can use default parameters to achieve a similar effect.
- **Overriding**: Redefining a method in a subclass.

**Example (Overriding):**
```PYTHON
class Animal:
    def speak(self):
        print("Animal speaks")

class Dog(Animal):
    def speak(self):
        print("Dog barks")

dog = Dog()
dog.speak()  # Output: Dog barks
```

#### Multiple Inheritance

A class can inherit from more than one class.

**Example:**
```PYTHON
class A:
    def speak(self):
        print("A speaks")

class B:
    def talk(self):
        print("B talks")

class C(A, B):
    pass

c = C()
c.speak()  # Output: A speaks
c.talk()   # Output: B talks
```

---

### 5. **Exception Handling**

#### Try, Except, Else, Finally

Exception handling allows you to manage errors.

- **try**: Contains code that might raise an exception.
- **except**: Catches and handles the exception.
- **else**: Executes code if no exception is raised.
- **finally**: Always executes code after the try-except block, regardless of errors.

**Example:**
```PYTHON
try:
    x = 1 / 0
except ZeroDivisionError:
    print("Cannot divide by zero")
else:
    print("No errors")
finally:
    print("This runs no matter what")
```

#### Custom Exception Classes

Custom exceptions are defined by subclassing the `Exception` class.

**Example:**
```PYTHON
class CustomError(Exception):
    pass

try:
    raise CustomError("Something went wrong!")
except CustomError as e:
    print(e)
```

---

### 6. **File I/O Operations**

#### File Reading and Writing Modes

Files can be opened in different modes:

- **`r`**: Read (default mode).
- **`w`**: Write (creates a new file or overwrites an existing file).
- **`a`**: Append.
- **`r+`**: Read and write.

**Example:**
```PYTHON
with open('file.txt', 'w') as file:
    file.write("Hello, World!")
```

#### Working with JSON and CSV files

- **JSON**: A lightweight format for data exchange.
- **CSV**: Stores tabular data as plain text.

**Example (JSON):**
```PYTHON
import json
data = {'name': 'John', 'age': 30}
with open('data.json', 'w') as file:
    json.dump(data, file)
```

**Example (CSV):**
```Python
import csv
data = [['name', 'age'], ['Alice', 30], ['Bob', 25]]
with open('data.csv', 'w', newline='') as file:
    writer = csv.writer(file)
    writer.writerows(data)
```

#### Context Managers (with statement)

The `with` statement ensures that resources are properly managed (e.g., file handles are closed after use).

**Example:**
```Python
with open('file.txt', 'r') as file:
    data = file.read()
```

---

### 7. **Modules and Packages**

#### Creating and Importing Modules

A module is a file containing Python code. You can import a module using `import`.

**Example:**
```Python
# mymodule.py
def greet(name):
    return f"Hello, {name}"

# main.py
import mymodule
print(mymodule.greet("Alice"))
```

#### Virtual Environments, pip, and Package Management

- **pip**: A package manager for Python.
- **virtualenv**: A tool to create isolated Python environments.

**Example (virtual environment):**
```Python
python -m venv myenv
source myenv/bin/activate  # Linux/Mac
myenv\Scripts\activate     # Windows
```

### 8. **Libraries and Frameworks**

#### Data Analysis (NumPy, Pandas)

- **NumPy**: A library for numerical operations.
- **Pandas**: A library for data manipulation and analysis.

**Example (NumPy):**
```Python
import numpy as np
arr = np.array([1, 2, 3])
```

**Example (Pandas):**
```Python
import pandas as pd
df = pd.DataFrame({'name': ['Alice', 'Bob'], 'age': [25, 30]})
```

#### Web Development (Flask, Django)

- **Flask**: A micro web framework for small applications.
- **Django**: A high-level web framework for large applications.

**Example (Flask):**
```Python
from flask import Flask
app = Flask(__name__)

@app.route('/')
def hello():
    return "Hello, World!"

app.run()
```

---

### 9. **Advanced Python Concepts**

#### Generators and Iterators

**Generators**: Functions that return an iterable set of items, one at a time, using `yield`.  
**Iterators**: Objects that implement the `__iter__()` and `__next__()` methods.

**Example (Generator):**
```Python
def count_up_to(max):
    count = 1
    while count <= max:
        yield count
        count += 1
```

#### Context Managers and the `with` statement

Already covered under **File I/O Operations**.

#### Multithreading and Multiprocessing

Used for concurrent execution of tasks, with **multithreading** being suitable for I/O-bound tasks and **multiprocessing** for CPU-bound tasks.

**Example (multiprocessing):**
```Python
import multiprocessing
def worker(num):
    print(f"Worker {num}")

if __name__ == '__main__':
    processes = []
    for i in range(5):
        process = multiprocessing.Process(target=worker, args=(i,))
        processes.append(process)
        process.start()
```

#### Asynchronous Programming (asyncio)

Used for I/O-bound and high-level structured network code.

**Example:**
```Python
import asyncio

async def main():
    print("Hello")
    await asyncio.sleep(1)
    print("World")

asyncio.run(main())
```

---
### 10. **Testing and Debugging**

#### Unit Testing (unittest, pytest)

- **unittest**: Built-in Python module for unit testing.
- **pytest**: Third-party testing framework.

#### Debugging Techniques (pdb, breakpoints)

**pdb**: Python debugger for stepping through code.

#### Code Quality and Linting (pylint, flake8)

**pylint** and **flake8** are used to enforce coding standards.

---
### 11. **Data Handling and Serialization**

#### Pickle, JSON Serialization

- **Pickle**: Serializes Python objects into a byte stream.
- **JSON**: A text-based format for data exchange.

---

### 12. **Python Internals**

#### Memory Management and Garbage Collection

Python handles memory automatically and uses **garbage collection** to clean up unused objects.

#### The Global Interpreter Lock (GIL)

The GIL ensures that only one thread executes Python bytecode at a time, limiting multi-threaded performance.

#### Bytecode and the Python Virtual Machine (PVM)

Python code is compiled into bytecode, which is then interpreted by the PVM.

---
---
---
---
---
---
---

# 2. C PROGRAMMING

1. **Data Types and Variables**    
    - Primitive Types (int, char, float, double)
    - Derived Types (arrays, pointers, structs, unions)
    - Type Modifiers (signed, unsigned)

1. **Control Flow**
    - If-Else Statements, Switch-Case Statements
    - Loops (for, while, do-while)
    - Break, Continue, and Goto Statements

1. **Functions**    
    - Defining and Calling Functions
    - Passing by Value and Reference
    - Recursion and Inline Functions
    - Function Pointers

4. **Memory Management**    
    - Static and Dynamic Memory Allocation (malloc, calloc, realloc, free)
    - Memory Leaks and Error Handling
    - Stack vs. Heap Memory

5. **Pointers**    
    - Basics of Pointers, Pointer Arithmetic
    - Pointers and Arrays, Pointers to Pointers
    - Function Pointers and Callbacks

6. **Arrays and Strings**    
    - Single and Multidimensional Arrays
    - String Handling Functions (string.h library)
    - Array-Pointer Interchangeability

7. **Structures and Unions**    
    - Defining and Using Structures
    - Nested Structures, Bit Fields in Structures
    - Unions and Memory Optimization

8. **File I/O**    
    - File Handling Functions (fopen, fclose, fread, fwrite)
    - Text vs. Binary Files
    - File Positioning Functions (fseek, ftell)

9. **Preprocessors and Macros**    
    - #define, #include, #if, #else, #endif
    - Function-like Macros and Inline Functions
    - Conditional Compilation

10. **Standard Library Functions**    
    - Common Libraries (stdio.h, stdlib.h, math.h, string.h)
    - Using qsort, bsearch for Sorting and Searching
    - Memory Management Functions (malloc, free)

11. **Error Handling**    
    - Return Codes and errno
    - Using assert and perror for Debugging
    - Signal Handling and Exceptions

12. **Advanced Topics**    
    - Linked Lists, Stacks, and Queues
    - Dynamic Data Structures (trees, graphs)
    - Function Pointers in Data Structures

13. **Concurrency and Multithreading**    
    - Basics of Threads (POSIX Threads)
    - Synchronization (mutexes, semaphores)
    - Inter-process Communication (pipes, message queues)

14. **Compiler and Linker Basics**    
    - Compilation Process (preprocessing, compiling, linking)
    - Static and Dynamic Libraries
    - Memory Layout (stack, heap, data segment)

15. **Low-Level Programming**    
    - Bitwise Operations
    - Working with Pointers and Memory Addresses
    - Inline Assembly (platform-specific)


---
---
# FULL NOTES

---

### 1. **Data Types and Variables**

#### Primitive Types

- **int**: Integer type used for whole numbers. Size varies based on the system architecture (typically 4 bytes).
- **char**: Used to store single characters. Typically 1 byte in size.
- **float**: Stores single precision floating point numbers (approx. 6-7 digits of precision).
- **double**: Stores double precision floating point numbers (approx. 15-16 digits of precision).

#### Derived Types

- **Arrays**: A collection of elements of the same type stored in contiguous memory locations.
- **Pointers**: Variables that store the memory address of another variable.
- **Structs**: User-defined data types that group variables of different types.
- **Unions**: Similar to structs but with memory sharing between its members, only one member can be used at a time.

#### Type Modifiers

- **signed**: Allows both positive and negative values.
- **unsigned**: Allows only positive values, effectively doubling the range of the variable.

---

### 2. **Control Flow**

#### If-Else Statements

- Used for decision-making. It executes a block of code if the condition is true, otherwise, it executes the `else` block.

```C
if (x > 10) {
    printf("Greater than 10");
} else {
    printf("Less than or equal to 10");
}
```

#### Switch-Case Statements

- An alternative to multiple `if-else` checks, ideal for comparing a single variable against many values.

```c
switch (x) {
    case 1:
        printf("One");
        break;
    case 2:
        printf("Two");
        break;
    default:
        printf("Other");
}
```

#### Loops

- **for**: A loop with a known number of iterations.

```c
for (int i = 0; i < 10; i++) {
    printf("%d ", i);
}
```

- **while**: A loop that runs while a condition is true.

```c
while (x < 10) {
    x++;
}
```

- **do-while**: A loop that guarantees one execution before checking the condition.

```c
do {
    printf("%d ", x);
} while (x < 10);
```

#### Break, Continue, and Goto

- **break**: Exits the loop or switch.
- **continue**: Skips the remaining code in the current loop iteration and moves to the next iteration.
- **goto**: Jumps to a specific label within the code. Generally discouraged for cleaner code structure.

---

### 3. **Functions**

#### Defining and Calling Functions

- Functions allow code to be modular and reusable.
```c
int add(int a, int b) {
    return a + b;
}
int result = add(5, 3);
```

#### Passing by Value and Reference

- **Pass by Value**: The function gets a copy of the argument.
- **Pass by Reference**: The function gets the address of the argument (using pointers), modifying the original variable.

#### Recursion and Inline Functions

- **Recursion**: A function calling itself.

```c
int factorial(int n) {
    if (n == 1) return 1;
    return n * factorial(n - 1);
}
```

- **Inline Functions**: Functions that are expanded at the point of use to improve performance.

#### Function Pointers

- Function pointers allow dynamic function calls and are used for callbacks.

```c
void (*func_ptr)(void);
func_ptr = &some_function;
func_ptr();
```

---

### 4. **Memory Management**

#### Static and Dynamic Memory Allocation

- **Static Allocation**: Memory is allocated at compile-time.
- **Dynamic Allocation**: Memory is allocated at runtime using functions like `malloc`, `calloc`, `realloc`, and freed with `free`.

```c
int *arr = (int *)malloc(5 * sizeof(int));  // dynamically allocate memory
free(arr);  // free memory
```

#### Memory Leaks and Error Handling

- **Memory Leaks**: Occurs when dynamically allocated memory is not freed.
- Use `malloc` and `free` carefully to avoid leaks.

#### Stack vs. Heap Memory

- **Stack Memory**: Automatically allocated and deallocated, used for local variables.
- **Heap Memory**: Manually allocated and deallocated using dynamic memory functions (`malloc`, `free`).

---

### 5. **Pointers**

#### Basics of Pointers

- A pointer holds the address of a variable.

```c
int a = 5;
int *p = &a;  // p holds the address of a
```

#### Pointer Arithmetic

- **Pointer Arithmetic**: Allows incrementing/decrementing pointers and moving through arrays.

```c
int arr[] = {1, 2, 3};
int *ptr = arr;
ptr++;  // Moves to next element
```

#### Pointers and Arrays

- Arrays are closely linked with pointers. The name of an array represents the address of its first element.

```c
int arr[] = {1, 2, 3};
int *p = arr;
```

#### Function Pointers and Callbacks

- Function pointers can be used to pass functions as arguments or store them for dynamic execution.

```c
void (*ptr)(int) = &some_function;
ptr(5);  // Call function via pointer
```

---

### 6. **Arrays and Strings**

#### Single and Multidimensional Arrays

- **Single-Dimensional Arrays**: Used to store a collection of items of the same type.

```c
int arr[5] = {1, 2, 3, 4, 5};
```

- **Multidimensional Arrays**: Arrays of arrays, used for matrices.

```c
int mat[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
```

#### String Handling Functions

- Strings in C are arrays of characters terminated by a null character (`'\0'`).
- Common functions: `strcpy`, `strlen`, `strcat`, `strcmp`.

#### Array-Pointer Interchangeability

- Arrays and pointers are interchangeable in many contexts.

```c
int arr[] = {1, 2, 3};
int *ptr = arr;
```

---

### 7. **Structures and Unions**

#### Defining and Using Structures

- A structure is a collection of variables of different types.

```c
struct Person {
    char name[50];
    int age;
};
```

#### Nested Structures, Bit Fields

- **Nested Structures**: A structure within another structure.

```c
struct Address {
    char street[100];
    int zip;
};
struct Person {
    char name[50];
    struct Address address;
};
```

- **Bit Fields**: Used to allocate a specific number of bits for a member.
```c
struct Flags {
    unsigned int flag1 : 1;
    unsigned int flag2 : 1;
};
```

#### Unions and Memory Optimization

- **Unions**: All members share the same memory location, saving space.
```c
union Data {
    int i;
    float f;
};
```

---

### 8. **File I/O**

#### File Handling Functions

- **fopen**: Opens a file for reading or writing.
- **fclose**: Closes a file.
- **fread/fwrite**: Used for reading and writing binary data.

```c
FILE *f = fopen("file.txt", "r");
fclose(f);
```

#### Text vs. Binary Files

- **Text Files**: Store data in readable text form.
- **Binary Files**: Store data in a binary format for faster reading and writing.

#### File Positioning Functions

- **fseek**: Moves the file pointer to a specific position.
- **ftell**: Returns the current position of the file pointer.

```c
fseek(f, 0, SEEK_SET);
long pos = ftell(f);
```

---

### 9. **Preprocessors and Macros**

#### #define, #include, #if, #else, #endif

- **#define**: Defines constants or macros.
- **#include**: Includes header files.
- **#if, #else, #endif**: Conditional compilation.

#### Function-like Macros and Inline Functions

- Function-like macros are preprocessor directives that behave like functions.

```c
#
define MAX(x, y) ((x) > (y) ? (x) : (y))
```

---
### 10. **Standard Library Functions**

#### Common Libraries

- **stdio.h**: Input/Output functions.
- **stdlib.h**: Memory allocation, process control.
- **math.h**: Mathematical functions.
- **string.h**: String handling functions.

#### Using `qsort`, `bsearch` for Sorting and Searching

- **qsort**: Sorts an array.
- **bsearch**: Performs binary search on a sorted array.

---

### 11. **Error Handling**

#### Return Codes and `errno`

- Functions often return error codes (e.g., `-1`) and set the global `errno` variable.

#### Using `assert` and `perror`

- **assert**: Used for debugging, checks if a condition is true.
- **perror**: Prints error messages.

#### Signal Handling and Exceptions

- **signal**: Used to handle signals like interruptions.

---

### 12. **Advanced Topics**

#### Linked Lists, Stacks, and Queues

- **Linked List**: A collection of nodes, where each node points to the next.
- **Stack**: A data structure that follows LIFO (Last In, First Out) principle.
- **Queue**: A data structure that follows FIFO (First In, First Out) principle.

#### Dynamic Data Structures

- **Trees**: Hierarchical data structure.
- **Graphs**: A collection of nodes connected by edges.

---

### 13. **Concurrency and Multithreading**

#### Basics of Threads (POSIX Threads)

- Threads allow parallel execution within a process.
- **pthread_create**: Creates a new thread.

#### Synchronization

- **mutexes**: Used to prevent multiple threads from accessing shared data simultaneously.
- **semaphores**: Used to control access to resources.

#### Inter-process Communication

- **pipes** and **message queues** allow processes to communicate with each other.

---

### 14. **Compiler and Linker Basics**

#### Compilation Process

- **Preprocessing**: Includes header files and processes directives.
- **Compiling**: Translates code to machine language.
- **Linking**: Combines object files into an executable.

---

### 15. **Low-Level Programming**

#### Bitwise Operations

- Operations that manipulate individual bits of data (e.g., AND, OR, XOR, shift).

#### Working with Pointers and Memory Addresses

- Direct manipulation of memory and addresses.

#### Inline Assembly

- Low-level programming using assembly code in C (platform-specific).


---
---
---
---
---
---
---

# 3.  JAVASCRIPT

1. **Data Types and Variables**
    
    - Primitive Types (undefined, null, boolean, number, string, symbol, bigint)
    - Reference Types (objects, arrays, functions)
    - Variable Declarations (var, let, const)
2. **Control Flow**
    
    - Conditional Statements (if, else, switch)
    - Loops (for, while, do-while)
    - Break and Continue Statements
3. **Functions**
    
    - Function Declarations and Expressions
    - Arrow Functions, Anonymous Functions
    - Higher-Order Functions, Callbacks
4. **Scope and Closures**
    
    - Global, Local, and Block Scope
    - Closures and Lexical Scope
    - Immediately Invoked Function Expressions (IIFE)
5. **Objects and Prototypes**
    
    - Object Creation, Properties, and Methods
    - Prototypes and Prototype Chain
    - Object-Oriented Programming (classes, inheritance)
6. **Asynchronous JavaScript**
    
    - Callbacks, Promises
    - Async and Await
    - Event Loop, Microtasks and Macrotasks
7. **Error Handling**
    
    - Try, Catch, Finally
    - Throw Statements, Custom Errors
    - Promise Error Handling (catch)
8. **DOM Manipulation**
    
    - Selecting and Manipulating DOM Elements
    - Event Handling and Event Propagation (bubbling, capturing)
    - Browser Events (load, resize, scroll)
9. **JavaScript Events**
    
    - Event Listeners (click, input, submit, etc.)
    - Debouncing and Throttling
    - Custom Events
10. **Advanced JavaScript**
    
    - ES6 Features (let, const, destructuring, spread/rest operators)
    - Template Literals and Tagged Templates
    - Modules (import/export)
11. **Data Structures**
    
    - Arrays (methods like map, filter, reduce)
    - Sets, Maps, WeakSets, WeakMaps
    - Iterators and Generators
12. **JavaScript Engine Internals**
    
    - JavaScript Execution Context and Stack
    - Hoisting and Temporal Dead Zone (TDZ)
    - Memory Management and Garbage Collection
13. **Event Loop and Concurrency Model**
    
    - Understanding the Event Loop, Call Stack
    - Microtasks and Macrotasks
    - Asynchronous JavaScript Execution Flow
14. **Error Handling and Debugging**
    
    - Debugging Tools and Techniques (console.log, breakpoints)
    - Common Debugging Techniques and Error Types
15. **Modules and Tooling**
    
    - ES Modules and CommonJS
    - Webpack, Babel, and Transpilers
    - NPM and Package Management
16. **Browser APIs**
    
    - Fetch API, XMLHttpRequest
    - Web Storage (localStorage, sessionStorage)
    - Geolocation, Canvas, Audio/Video APIs
17. **Security**
    
    - Cross-Site Scripting (XSS), Content Security Policy (CSP)
    - Cross-Origin Resource Sharing (CORS)
    - Cookies and Same-Site Policy
18. **Testing and Automation**
    
    - Unit Testing (Jest, Mocha)
    - End-to-End Testing (Cypress, Selenium)
    - Mocking and Stubbing in Tests

---

---
# FULL NOTES

---

## 1. **Data Types and Variables**

### Primitive Types

- **Undefined**: A variable without a value is `undefined`.
- **Null**: Represents an intentional absence of value.
- **Boolean**: `true` or `false`.
- **Number**: Numeric data type (e.g., `42`, `3.14`).
- **String**: Text data (e.g., `"Hello"`).
- **Symbol**: Unique and immutable values.
- **BigInt**: For large integers beyond the safe integer limit.

```Javascript
let name = "Alice"; // String
let age = 25; // Number
let isStudent = false; // Boolean
let bigNumber = BigInt(123456789012345678901234567890);
```

### Reference Types

- **Objects**: Collections of key-value pairs.
- **Arrays**: Ordered collections of data.
- **Functions**: Blocks of code.

```Javascript
let person = { name: "Alice", age: 25 };
let numbers = [1, 2, 3];
function greet() { console.log("Hello"); }
```

### Variable Declarations

- **`var`**: Function-scoped, can be redeclared.
- **`let`**: Block-scoped, can be updated but not redeclared.
- **`const`**: Block-scoped, cannot be updated or redeclared.

---

## 2. **Control Flow**

### Conditional Statements

- **If-Else**: Executes code based on a condition.
- **Switch**: Executes code based on multiple possible values.

```Javascript
let age = 18;
if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}

let color = "red";
switch (color) {
    case "red":
        console.log("Stop");
        break;
    case "green":
        console.log("Go");
        break;
}
```

### Loops

- **for**: Iterates a block of code multiple times.
- **while**: Loops while a condition is `true`.
- **do-while**: Executes once, then checks condition.

---

## 3. **Functions**

### Function Declarations and Expressions

```Javascript
function add(a, b) { return a + b; }
let multiply = function(a, b) { return a * b; };
```

### Arrow Functions

```Javascript
const square = x => x * x;
```

### Higher-Order Functions and Callbacks

- Functions that take other functions as arguments or return them.

```Javascript
function greet(name, callback) {
    console.log("Hello " + name);
    callback();
}
greet("Alice", () => console.log("Callback executed"));
```

---

## 4. **Scope and Closures**

### Global, Local, and Block Scope

- **Global**: Available anywhere in the code.
- **Local**: Limited to a function.
- **Block**: Limited to `{ }`.

### Closures

- Functions that remember their lexical scope.

```Javascript
function outer() {
    let count = 0;
    return function inner() {
        count++;
        return count;
    };
}
const counter = outer();
console.log(counter()); // 1
console.log(counter()); // 2
```

---

## 5. **Objects and Prototypes**

### Object Creation

```Javascript
let person = { name: "Alice", age: 25 };
```

### Prototypes and Inheritance

```Javascript
function Animal(name) { this.name = name; }
Animal.prototype.speak = function() { console.log(this.name + " makes a noise"); };

let dog = new Animal("Dog");
dog.speak(); // Dog makes a noise
```

### Classes

```Javascript
class Animal {
    constructor(name) { this.name = name; }
    speak() { console.log(this.name + " makes a noise"); }
}
```

---

## 6. **Asynchronous JavaScript**

### Promises

```Javascript
let promise = new Promise((resolve, reject) => {
    setTimeout(() => resolve("Done!"), 1000);
});
promise.then(result => console.log(result)); // Done!
```

### Async and Await

```Javascript
async function fetchData() {
    let response = await fetch("https://api.example.com/data");
    let data = await response.json();
    console.log(data);
}
```

## 7. **Error Handling**

```Javascript
try {
    let result = riskyOperation();
} catch (error) {
    console.log("Error:", error.message);
} finally {
    console.log("Cleanup actions");
}
```

## 8. **DOM Manipulation**

### Selecting and Manipulating Elements

```Javascript
document.getElementById("myElement").textContent = "New Content";
```

### Event Handling

```Javascript
document.getElementById("myButton").addEventListener("click", () => console.log("Clicked"));
```

---
## 9. **JavaScript Events**

### Debouncing and Throttling

- **Debouncing**: Limits calls to once every specified interval.
- **Throttling**: Limits calls to a set frequency.

---

## 10. **Advanced JavaScript**

### ES6 Features

```Javascript
const [a, b] = [1, 2]; // Destructuring
const merged = { ...obj1, ...obj2 }; // Spread operator
```

---

## 11. **Data Structures**

### Arrays
```Javascript
[1, 2, 3].map(x => x * 2);
```

### Sets and Maps

```Javascript
let set = new Set([1, 2, 3]);
let map = new Map([["a", 1], ["b", 2]]);
```

---

## 12. **JavaScript Engine Internals**

- **Execution Context**: The environment where code runs.
- **Hoisting**: Declarations are moved to the top.
- **Garbage Collection**: Automatic memory management.

---

## 13. **Event Loop and Concurrency Model**

- **Event Loop**: Handles asynchronous tasks.
- **Microtasks and Macrotasks**: Determines the execution order of tasks.

---

## 14. **Error Handling and Debugging**

```Javascript
console.log("Debugging");
debugger;
```

## 15. **Modules and Tooling**

### ES Modules

```Javascript
import { myFunction } from './module.js';
export const myFunction = () => {};
```

### NPM

```Javascript
npm install package-name
```

---

## 16. **Browser APIs**

### Fetch API

```Javascript
fetch('https://api.example.com/data')
    .then(response => response.json())
    .then(data => console.log(data));
```

---

## 17. **Security**

- **XSS**: Prevent by sanitizing inputs.
- **CORS**: Cross-Origin requests policy.
- **Cookies**: Use `SameSite` and `HttpOnly` attributes for security.

---

## 18. **Testing and Automation**

### Unit Testing

- Tools: Jest, Mocha

```Javascript
test('adds 1 + 2 to equal 3', () => {
    expect(1 + 2).toBe(3);
});
```

### End-to-End Testing

- Tools: Cypress, Selenium

---
---
---
---
---
---

# 4. TYPESCRIPT

1. **Basic Types**
    
    - Primitives (string, number, boolean)
    - Special Types (any, unknown, never, void)
    - Arrays, Tuples, and Enums
2. **Type Annotations and Inference**
    
    - Explicit Type Annotations
    - Type Inference
    - Type Assertions (casting)
3. **Interfaces and Type Aliases**
    
    - Defining Interfaces and Extending Interfaces
    - Type Aliases and Differences from Interfaces
    - Read-only and Optional Properties
4. **Functions**
    
    - Parameter and Return Types
    - Optional and Default Parameters
    - Function Overloading
5. **Classes**
    
    - Class Definitions, Constructors, and Properties
    - Public, Private, and Protected Modifiers
    - Read-only Properties, Static Properties, and Methods
6. **Inheritance and Interfaces in Classes**
    
    - Inheritance and Method Overriding
    - Implementing Interfaces in Classes
    - Abstract Classes and Methods
7. **Generics**
    
    - Generic Functions and Classes
    - Generic Constraints (extends)
    - Using Generics with Interfaces and Types
8. **Modules**
    
    - Importing and Exporting Modules
    - Namespaces (for organizing code)
    - Ambient Declarations (declare keyword)
9. **Advanced Types**
    
    - Union and Intersection Types
    - Literal Types (string, number literals)
    - Conditional Types and Mapped Types
10. **Type Guards and Type Narrowing**
    
    - Using `typeof`, `instanceof`, and Custom Type Guards
    - Type Predicates (is keyword)
    - Type Narrowing Techniques
11. **Decorators**
    
    - Class, Method, and Property Decorators
    - Parameter Decorators
    - Metadata with Reflect
12. **Utility Types**
    
    - Partial, Readonly, Pick, Omit, Record, and other Built-In Utility Types
    - Using Utility Types for Type Transformations
13. **Error Handling**
    
    - Error Types and Handling in TypeScript
    - Using the `never` Type for Exhaustiveness Checking
    - Assertion Functions
14. **Type Compatibility and Structural Typing**
    
    - Structural vs. Nominal Typing
    - Type Compatibility Rules
    - Duck Typing in TypeScript
15. **Advanced Topics**
    
    - Advanced Type Inference and Conditional Types
    - Recursive Types and Complex Type Expressions
    - Template Literal Types and Key Remapping
16. **Tooling and Configuration**
    
    - tsconfig.json Configuration Options
    - Type Checking Options (strict mode)
    - Integrating with JavaScript Projects

---
---
# FULL NOTES

---

## 1. **Basic Types**

### Primitives

- **`string`**: Textual data.
- **`number`**: Numeric data.
- **`boolean`**: True/false values.

```Typescript
let username: string = "Alice";
let age: number = 25;
let isAdmin: boolean = true;
```

### Special Types

- **`any`**: Disables type checking (use sparingly).
- **`unknown`**: Similar to `any`, but safer.
- **`never`**: Indicates a function that never returns.
- **`void`**: For functions that do not return a value.

```Typescript
let result: any;
let input: unknown;
let unhandled: never;
function logMessage(): void { console.log("Message"); }
```

### Arrays, Tuples, and Enums

- **Arrays**: `number[]` or `Array<number>`.
- **Tuples**: Fixed-length arrays with known types.
- **Enums**: Named constants.

```Typescript
let numbers: number[] = [1, 2, 3];
let pair: [string, number] = ["Alice", 25];
enum Role { User, Admin, SuperAdmin }
let userRole: Role = Role.Admin;
```

---

## 2. **Type Annotations and Inference**

### Explicit Type Annotations

```Typescript
let message: string = "Hello";
```

### Type Inference

- TypeScript infers the type if not explicitly declared.

```Typescript
let inferredMessage = "Hello"; // inferred as string
```

### Type Assertions (Casting)

```Typescript
let someValue: unknown = "Hello";
let valueLength = (someValue as string).length;
```

---

## 3. **Interfaces and Type Aliases**

### Defining Interfaces and Extending Interfaces

```Typescript
interface Person {
    name: string;
    age: number;
}

interface Employee extends Person {
    role: string;
}

let employee: Employee = { name: "Alice", age: 25, role: "Developer" };
```

### Type Aliases and Differences from Interfaces

- **Type Aliases** define complex types but can’t be extended.

```Typescript
type Point = { x: number; y: number };
```

### Read-Only and Optional Properties

```Typescript
interface Car {
    readonly model: string;
    year?: number;
}
```

---

## 4. **Functions**

### Parameter and Return Types

```Typescript
function add(a: number, b: number): number {
    return a + b;
}
```

### Optional and Default Parameters

```Typescript
function greet(name: string, greeting: string = "Hello") {
    console.log(`${greeting}, ${name}`);
}
```

### Function Overloading
```Typescript
function makeRequest(url: string): string;
function makeRequest(url: string, method: string): string;
function makeRequest(url: string, method?: string): string {
    return `Request made to ${url} with ${method || "GET"}`;
}
```

---

## 5. **Classes**

### Class Definitions, Constructors, and Properties

```Typescript
class Animal {
    name: string;
    constructor(name: string) { this.name = name; }
}
```

### Public, Private, and Protected Modifiers

- **public**: Accessible anywhere.
- **private**: Accessible only within the class.
- **protected**: Accessible within the class and subclasses.

```Typescript
class Employee {
    public name: string;
    private salary: number;
    protected role: string;
    constructor(name: string, salary: number, role: string) {
        this.name = name;
        this.salary = salary;
        this.role = role;
    }
}
```

### Read-Only Properties, Static Properties, and Methods

```Typescript
class Circle {
    readonly PI = 3.14;
    static shape = "circle";
}
```

---
## 6. **Inheritance and Interfaces in Classes**

### Inheritance and Method Overriding

```Typescript
class Animal {
    makeSound() { console.log("Some sound"); }
}

class Dog extends Animal {
    makeSound() { console.log("Bark"); }
}
```

### Implementing Interfaces in Classes
```Typescript
interface Printable {
    print(): void;
}

class Document implements Printable {
    print() { console.log("Printing document..."); }
}
```

### Abstract Classes and Methods

```Typescript
abstract class Shape {
    abstract area(): number;
}
class Square extends Shape {
    side: number;
    constructor(side: number) { super(); this.side = side; }
    area() { return this.side * this.side; }
}
```

---

## 7. **Generics**

### Generic Functions and Classes

```Typescript
function identity<T>(arg: T): T { return arg; }
class Box<T> { contents: T; }
```

### Generic Constraints

```Typescript
function getLength<T extends { length: number }>(arg: T): number {
    return arg.length;
}
```

---

## 8. **Modules**

### Importing and Exporting Modules

```Typescript
// file1.ts
export function add(a: number, b: number): number { return a + b; }
// file2.ts
import { add } from './file1';
```

### Namespaces

```Typescript
namespace Geometry {
    export class Square {
        side: number;
        constructor(side: number) { this.side = side; }
    }
}
```

### Ambient Declarations

```Typescript
declare var myLib: any;
```

## 9. **Advanced Types**

### Union and Intersection Types

```Typescript
type NumberOrString = number | string;
type AnimalAndPet = Dog & Cat;
```

### Literal Types

```Typescript
let direction: "up" | "down";
```

---

## 10. **Type Guards and Type Narrowing**

### `typeof`, `instanceof`, and Custom Type Guards

```Typescript
function isString(value: any): value is string {
    return typeof value === "string";
}
```

### Type Narrowing Techniques

- Use type guards to narrow types within conditionals.

---

## 11. **Decorators**

### Class, Method, and Property Decorators

```Typescript
function log(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    console.log(`Method ${propertyKey} called`);
}
class Example {
    @log
    method() { console.log("Inside method"); }
}
```

---
## 12. **Utility Types**

- **Partial**, **Readonly**, **Pick**, **Omit**, etc., provide transformations on types.

```Typescript
type PartialPerson = Partial<Person>;
type ReadonlyPerson = Readonly<Person>;
```

---

## 13. **Error Handling**

### Using the `never` Type for Exhaustiveness Checking

```Typescript
function assertNever(value: never): never {
    throw new Error(`Unexpected value: ${value}`);
}
```

---

## 14. **Type Compatibility and Structural Typing**

- **Structural Typing**: TypeScript uses shape-based typing (duck typing).

```Typescript
interface Named { name: string; }
let obj: Named = { name: "Alice" };
```

---

## 15. **Advanced Topics**

### Recursive Types and Complex Type Expressions

- Recursive types allow types that reference themselves.

---

## 16. **Tooling and Configuration**

### tsconfig.json Configuration Options

```Typescript
{
    "compilerOptions": {
        "target": "es6",
        "module": "commonjs",
        "strict": true
    }
}
```


---
---
---
---
---
---
---

# 5. MySQL

1. **Basics of Databases**
    
    - Database, Table, and Schema Concepts
    - Data Types (INTEGER, VARCHAR, DATE, etc.)
    - Primary Key, Foreign Key, and Constraints
2. **SQL Basics**
    
    - CRUD Operations (INSERT, SELECT, UPDATE, DELETE)
    - Basic SELECT Statements with Filtering (WHERE)
    - Sorting (ORDER BY) and Limiting Results (LIMIT)
3. **Aggregate Functions**
    
    - COUNT, SUM, AVG, MIN, MAX
    - GROUP BY and HAVING Clauses
4. **Joins**
    
    - Inner Join, Left Join, Right Join, Full Outer Join
    - Cross Join and Self Join
    - Using Aliases in Joins
5. **Subqueries**
    
    - Subqueries in SELECT, WHERE, and FROM Clauses
    - Correlated vs. Non-Correlated Subqueries
    - EXISTS and IN Clauses
6. **Indexes**
    
    - Creating and Dropping Indexes
    - Index Types (Single-Column, Multi-Column, Unique Index)
    - Pros and Cons of Indexing (performance, storage)
7. **Stored Procedures and Functions**
    
    - Creating and Calling Stored Procedures
    - User-Defined Functions (UDFs)
    - Parameters and Return Values in Procedures
8. **Triggers**
    
    - Creating and Managing Triggers
    - BEFORE and AFTER Triggers
    - Using Triggers for Data Validation and Auditing
9. **Views**
    
    - Creating, Updating, and Dropping Views
    - Using Views for Simplifying Complex Queries
    - Updatable Views and Restrictions
10. **Transactions**
    
    - ACID Properties (Atomicity, Consistency, Isolation, Durability)
    - BEGIN, COMMIT, and ROLLBACK Statements
    - Transaction Isolation Levels (READ UNCOMMITTED, READ COMMITTED, etc.)
11. **User Management and Security**
    
    - Creating and Managing Users
    - Privileges and Granting Permissions (GRANT, REVOKE)
    - Security Best Practices (password policies, roles)
12. **Data Import and Export**
    
    - Importing Data with LOAD DATA INFILE
    - Exporting Data to CSV or SQL Format
    - Using mysqldump for Backups
13. **Performance Optimization**
    
    - Query Optimization Techniques (EXPLAIN, Query Plans)
    - Index Optimization and Maintenance
    - Optimizing Storage and Memory Usage
14. **Replication and Backup**
    
    - Types of Replication (Master-Slave, Master-Master)
    - Setting Up and Managing Replication
    - Backup Strategies and Recovery (full, incremental, point-in-time)
15. **Partitioning**
    
    - Types of Partitioning (Range, List, Hash, Key)
    - Creating and Managing Partitions
    - Advantages of Partitioning for Large Data Sets
16. **NoSQL and JSON Support**
    
    - Storing and Querying JSON Data
    - MySQL Document Store and CRUD Operations
    - Using JSON Functions (JSON_EXTRACT, JSON_ARRAY, etc.)
17. **Advanced Topics**
    
    - Stored Procedures with Cursors
    - Full-Text Search and Indexing
    - Handling Deadlocks and Concurrency Issues
18. **Database Design Best Practices**
    
    - Normalization and Denormalization
    - ER Diagrams and Relational Model Design
    - Referential Integrity and Cascade Operations

---
---
# FULL NOTES

---

## 1. **Basics of Databases**

**Database**: A structured collection of data stored in tables. Each **table** consists of rows (records) and columns (fields). A **schema** defines the organization, data types, and relationships between tables.

**Data Types**:

- Common data types include:
    - **INTEGER**: Numeric values without decimal.
    - **VARCHAR**: Variable-length strings.
    - **DATE**: Date values (e.g., `YYYY-MM-DD`).

**Primary Key and Foreign Key**:

- **Primary Key**: Uniquely identifies each record in a table.
- **Foreign Key**: Links a record in one table to a primary key in another.

``` sql
CREATE DATABASE Library;
USE Library;

CREATE TABLE Books (
    BookID INT PRIMARY KEY,
    Title VARCHAR(255),
    PublishedDate DATE,
    AuthorID INT,
    FOREIGN KEY (AuthorID) REFERENCES Authors(AuthorID)
);

CREATE TABLE Authors (
    AuthorID INT PRIMARY KEY,
    Name VARCHAR(100)
);
```

---

## 2. **SQL Basics**

**CRUD Operations**:

- **INSERT**: Adds new records.
- **SELECT**: Retrieves data.
- **UPDATE**: Modifies existing records.
- **DELETE**: Removes records.

**Filtering and Sorting**:

- `WHERE` filters records.
- `ORDER BY` sorts results, and `LIMIT` restricts the number of returned records.

``` sql
-- Insert records into Authors table
INSERT INTO Authors (AuthorID, Name) VALUES (1, 'George Orwell');

-- Select records with sorting and filtering
SELECT * FROM Books WHERE PublishedDate > '2000-01-01' ORDER BY Title LIMIT 5;

-- Update and delete records
UPDATE Books SET Title = 'New Title' WHERE BookID = 1;
DELETE FROM Books WHERE BookID = 1;
```

---

## 3. **Aggregate Functions**

Aggregate functions perform calculations on a set of values, returning a single result.

- **COUNT**: Counts rows.
- **SUM, AVG**: Calculates sum and average.
- **MIN, MAX**: Finds minimum and maximum values.

**GROUP BY**: Groups rows sharing values. **HAVING**: Filters groups (used with aggregate functions).

``` sql
SELECT COUNT(*) AS TotalBooks FROM Books;

SELECT AuthorID, AVG(PublishedDate) AS AvgPublishedYear
FROM Books
GROUP BY AuthorID
HAVING AVG(PublishedDate) > 2000;
```

---

## 4. **Joins**

Joins are used to combine records from multiple tables based on related columns.

- **Inner Join**: Only matching records.
- **Left/Right Join**: All records from the left/right table, with matched records from the other.
- **Full Outer Join**: All records from both tables.
- **Self Join**: Joins a table to itself.

``` sql
SELECT Books.Title, Authors.Name
FROM Books
INNER JOIN Authors ON Books.AuthorID = Authors.AuthorID;

-- Left Join example
SELECT Books.Title, Authors.Name
FROM Books
LEFT JOIN Authors ON Books.AuthorID = Authors.AuthorID;
```

---

## 5. **Subqueries**

A subquery is a query nested inside another SQL statement, used for complex conditions.

- **In SELECT Clause**: Returns calculated fields.
- **In WHERE Clause**: Filters results.
- **Correlated Subqueries**: References outer query.
- **Non-Correlated Subqueries**: Independent of the outer query.

``` sql
-- Subquery in SELECT
SELECT Title, (SELECT Name FROM Authors WHERE AuthorID = Books.AuthorID) AS AuthorName
FROM Books;

-- Subquery in WHERE
SELECT Title FROM Books WHERE AuthorID IN (SELECT AuthorID FROM Authors WHERE Name = 'George Orwell');
```

---

## 6. **Indexes**

Indexes speed up search operations by allowing faster retrieval of records.

- **Creating and Dropping Indexes**:
    - Single-column and multi-column indexes.
    - **Unique Index**: Ensures all values are unique.

``` sql
-- Create index
CREATE INDEX idx_author ON Books (AuthorID);

-- Drop index
DROP INDEX idx_author ON Books;
```

**Pros**: Faster query performance. **Cons**: Extra storage required, affects write performance.

---

## 7. **Stored Procedures and Functions**

Stored procedures and functions encapsulate SQL logic for reuse.

- **Stored Procedures**: Perform tasks (can modify data).
- **User-Defined Functions** (UDFs): Return a value (read-only).
- **Parameters**: Input/output parameters for dynamic behavior.

``` sql
-- Stored procedure example
DELIMITER //
CREATE PROCEDURE GetBooksByAuthor(IN authorName VARCHAR(100))
BEGIN
    SELECT Title FROM Books
    INNER JOIN Authors ON Books.AuthorID = Authors.AuthorID
    WHERE Authors.Name = authorName;
END //
DELIMITER ;

CALL GetBooksByAuthor('George Orwell');
```

---

## 8. **Triggers**

Triggers automatically execute SQL code in response to certain events on a table.

- **BEFORE/AFTER INSERT, UPDATE, DELETE**.
- Commonly used for data validation and auditing.

``` sql
-- Trigger example
DELIMITER //
CREATE TRIGGER BeforeBookInsert
BEFORE INSERT ON Books
FOR EACH ROW
BEGIN
    IF NEW.PublishedDate < '2000-01-01' THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Published date must be after 2000.';
    END IF;
END //
DELIMITER ;
```

---

## 9. **Views**

Views are virtual tables based on SQL queries, simplifying complex operations.

- **Creating, Updating, and Dropping Views**.
- **Updatable Views**: Views that can be used to modify data.

``` sql
-- Create a view
CREATE VIEW ModernBooks AS
SELECT Title, PublishedDate FROM Books WHERE PublishedDate > '2000-01-01';

-- Use the view
SELECT * FROM ModernBooks;
```

---

## 10. **Transactions**

Transactions ensure data integrity, following the **ACID** properties (Atomicity, Consistency, Isolation, Durability).

- **BEGIN, COMMIT, ROLLBACK**: Start, save, and revert transactions.
- **Transaction Isolation Levels** control data visibility across transactions.

``` sql
BEGIN;
UPDATE Books SET Title = 'Updated Title' WHERE BookID = 1;
ROLLBACK; -- Reverts the change

-- Example of Isolation Level
SET TRANSACTION ISOLATION LEVEL READ COMMITTED;
BEGIN;
SELECT * FROM Books WHERE BookID = 1;
```

---

## 11. **User Management and Security**

Control access to data with users, roles, and permissions.

- **Creating Users**: `CREATE USER`
- **Granting Privileges**: `GRANT` for specific actions.
- **Revoking Privileges**: `REVOKE` to remove permissions.

``` sql
-- Create a user and assign privileges
CREATE USER 'lib_user'@'localhost' IDENTIFIED BY 'password';
GRANT SELECT ON Library.* TO 'lib_user'@'localhost';
```

---

## 12. **Data Import and Export**

Use import/export options to move data between files and databases.

- **LOAD DATA INFILE**: Imports data from a file.
- **mysqldump**: Exports database to a `.sql` file (for backup)

``` sql
-- Import data
LOAD DATA INFILE '/path/to/data.csv'
INTO TABLE Books
FIELDS TERMINATED BY ',' ENCLOSED BY '"'
LINES TERMINATED BY '\n';

-- Export with mysqldump (from terminal)
mysqldump -u username -p Library > Library_backup.sql
```

---

## 13. **Performance Optimization**

Optimize queries, indexes, and storage to improve database performance.

- **Query Optimization**: Use `EXPLAIN` to analyze query performance.
- **Index Optimization**: Regularly monitor and maintain indexes.
- **Storage Optimization**: Use efficient data types and avoid unnecessary indexing.

``` sql
-- Analyze query performance
EXPLAIN SELECT * FROM Books WHERE AuthorID = 1;

-- Index maintenance (example command)
OPTIMIZE TABLE Books;
```


---
---
---
---
---
---
---
---

# 6. DBMS

1. **Database Basics**
    
    - Definition of DBMS
    - Types of DBMS
    - Database Models (Hierarchical, Network, Relational, Object-Oriented)
    - DBMS vs RDBMS
    - Data Independence
    - Database Schema and Subschema
    - Data Dictionary
2. **Relational Model**
    
    - Relation and Tuple
    - Keys (Primary Key, Foreign Key, Candidate Key, Super Key)
    - Domain and Attribute
    - Relational Algebra and Operations
    - Relational Integrity Constraints (Entity Integrity, Referential Integrity)
    - Join Operations (Inner Join, Outer Join, Cross Join)
3. **Normalization and Denormalization**
    
    - Normal Forms (1NF, 2NF, 3NF, BCNF, 4NF, 5NF)
    - Functional Dependency
    - Decomposition and Dependency Preservation
    - Denormalization and its uses
4. **SQL (Structured Query Language)**
    
    - SQL Basics (SELECT, INSERT, UPDATE, DELETE)
    - SQL Clauses (WHERE, GROUP BY, HAVING, ORDER BY)
    - Aggregate Functions (COUNT, AVG, SUM, MAX, MIN)
    - Subqueries and Nested Queries
    - Joins (INNER, LEFT, RIGHT, FULL OUTER)
    - Set Operations (UNION, INTERSECT, EXCEPT)
    - Transactions (COMMIT, ROLLBACK, SAVEPOINT)
5. **Indexing**
    
    - Types of Indexes (Single-level, Multi-level, B-Tree, Hash Index)
    - Clustered and Non-clustered Index
    - Indexing Techniques and their uses
6. **Transaction Management**
    
    - ACID Properties (Atomicity, Consistency, Isolation, Durability)
    - Transaction States and Life Cycle
    - Concurrency Control (Locks, Deadlocks, Two-Phase Locking)
    - Serializability
    - Isolation Levels (Read Uncommitted, Read Committed, Repeatable Read, Serializable)
7. **Concurrency Control**
    
    - Locks (Shared, Exclusive, Deadlock)
    - Lock Granularity
    - Two-Phase Locking Protocol
    - Transaction Schedules and Conflicts
    - Optimistic and Pessimistic Concurrency Control
8. **Database Design**
    
    - ER (Entity-Relationship) Model
    - Entities, Attributes, and Relationships
    - ER Diagram and its Conversion to Relational Schema
    - Design of Normalized Tables
    - Relationship Types (One-to-One, One-to-Many, Many-to-Many)
9. **Database Storage and File Organization**
    
    - Storage Hierarchy (Bits, Bytes, Pages, Blocks)
    - File Organization (Heap, Sequential, Hashed, Clustered)
    - Data Storage Structures (B-Tree, B+ Tree)
10. **Backup and Recovery**
    
    - Types of Backups (Full, Incremental, Differential)
    - Backup Strategies
    - Database Recovery Techniques (Log-based Recovery, Checkpointing)
11. **Distributed Databases**
    
    - Types of Distributed Databases (Homogeneous, Heterogeneous)
    - Distributed DBMS Architecture
    - Data Fragmentation (Horizontal, Vertical, Mixed)
    - Replication and Consistency Models
    - Distributed Transactions and their Protocols (2PC, 3PC)
12. **NoSQL Databases**
    
    - Types of NoSQL Databases (Document, Key-Value, Column-Family, Graph)
    - CAP Theorem
    - Use Cases of NoSQL Databases
13. **Database Security**
    
    - Authentication and Authorization
    - SQL Injection
    - Access Control (Role-based, Privileges)
    - Encryption and Data Masking
    - Auditing and Compliance
14. **Database Administration**
    
    - DBMS Installation and Configuration
    - Backup and Restoration
    - Database Performance Tuning (Query Optimization, Indexing)
    - User and Privilege Management

---
---
# FULL NOTES

---

