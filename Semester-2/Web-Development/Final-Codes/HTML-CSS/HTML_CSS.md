 
# 1. Semantic Tags and flexbox

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Movie Review Page</title>
    <style>
        body {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            font-family: Arial, sans-serif;
        }
        main {
            display: flex;
            flex-direction: column;
            gap: 20px;
            max-width: 600px;
        }
        section {
            padding: 10px;
            border: 1px solid #ccc;
        }
        #reviewInput {
            width: 100%;
            padding: 10px;
        }
        #submitBtn {
            padding: 10px;
            cursor: pointer;
        }
    </style>
</head>
<body>
    <main>
        <header>
            <h1>Movie Review</h1>
        </header>
        <section>
            <label for="reviewInput">Write your review:</label>
            <textarea id="reviewInput" rows="4"></textarea>
            <button id="submitBtn">Submit</button>
        </section>
        <section>
            <h2>Recent Reviews</h2>
            <div id="reviews"></div>
        </section>
    </main>

    <script>
        const input = document.getElementById('reviewInput');
        const reviewsDiv = document.getElementById('reviews');
        const submitBtn = document.getElementById('submitBtn');

        input.addEventListener('keydown', function(event) {
            if (event.key === 'Enter') {
                event.preventDefault();
                addReview();
            }
        });

        submitBtn.addEventListener('click', addReview);

        function addReview() {
            if (input.value.trim()) {
                const newReview = document.createElement('p');
                newReview.textContent = input.value;
                reviewsDiv.appendChild(newReview);
                input.value = '';
            }
        }
    </script>
</body>
</html>

```


## 2. **Explain the difference between block and inline elements in HTML.**

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Block vs Inline</title>
    <style>
        .block-element {
            background-color: lightblue;
        }
        .inline-element {
            background-color: lightgreen;
        }
    </style>
</head>
<body>
    <div class="block-element">I am a block element (div).</div>
    <span class="inline-element">I am an inline element (span).</span>
    <span class="inline-element">I am also inline.</span>
</body>
</html>

```




### 2. **How would you implement a responsive navigation bar using Flexbox?**

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Responsive Navbar</title>
    <style>
        nav {
            display: flex;
            justify-content: space-between;
            background-color: #333;
            padding: 10px;
        }
        nav a {
            color: white;
            text-decoration: none;
            padding: 10px;
        }
        .logo {
            font-weight: bold;
        }
        @media (max-width: 600px) {
            nav {
                flex-direction: column;
            }
        }
    </style>
</head>
<body>
    <nav>
        <div class="logo">Logo</div>
        <div class="links">
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
        </div>
    </nav>
</body>
</html>

```


### 3. **What are semantic tags in HTML, and why are they important?**

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Semantic Tags</title>
</head>
<body>
    <header>
        <h1>Welcome to My Website</h1>
    </header>
    <nav>
        <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Contact</a></li>
        </ul>
    </nav>
    <section>
        <article>
            <h2>Article Title</h2>
            <p>This is an article.</p>
        </article>
    </section>
    <footer>
        <p>© 2024 My Website</p>
    </footer>
</body>
</html>

```


### 5. **Describe how to create a grid layout using CSS Grid.**

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS Grid Layout</title>
    <style>
        .grid-container {
            display: grid;
            grid-template-columns: auto auto auto;
            gap: 10px;
            background-color: lightgray;
            padding: 10px;
        }
        .grid-item {
            background-color: #4CAF50;
            padding: 20px;
            text-align: center;
        }
    </style>
</head>
<body>
    <div class="grid-container">
        <div class="grid-item">1</div>
        <div class="grid-item">2</div>
        <div class="grid-item">3</div>
        <div class="grid-item">4</div>
        <div class="grid-item">5</div>
        <div class="grid-item">6</div>
    </div>
</body>
</html>

```


### 6. **Explain the role of `event.preventDefault()` in form submission.**

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>event.preventDefault()</title>
</head>
<body>
    <form id="myForm">
        <label for="name">Name:</label>
        <input type="text" id="name" name="name">
        <button type="submit">Submit</button>
    </form>

    <script>
        document.getElementById('myForm').addEventListener('submit', function(event) {
            event.preventDefault();
            alert('Form submission prevented!');
        });
    </script>
</body>
</html>

```


### 7. **How do you manage state in a single-page application (SPA)?**

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Manage State in SPA</title>
</head>
<body>
    <input type="text" id="stateInput" placeholder="Enter your name">
    <button onclick="saveState()">Save</button>
    <div id="output"></div>

    <script>
        function saveState() {
            const name = document.getElementById('stateInput').value;
            localStorage.setItem('userName', name);
            document.getElementById('output').textContent = 'Saved: ' + name;
        }

        window.onload = function() {
            const savedName = localStorage.getItem('userName');
            if (savedName) {
                document.getElementById('output').textContent = 'Welcome back, ' + savedName;
            }
        }
    </script>
</body>
</html>

```


### **8. Movie Review System** (Full Page Example)


```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Movie Review System</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
            background-color: #f0f0f0;
        }
        main {
            max-width: 800px;
            margin: 0 auto;
            background-color: white;
            padding: 20px;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        }
        h1 {
            text-align: center;
        }
        .review-form, .review-list {
            margin-top: 20px;
        }
        textarea {
            width: 100%;
            height: 100px;
            padding: 10px;
            border: 1px solid #ccc;
            margin-bottom: 10px;
        }
        button {
            padding: 10px 20px;
            background-color: #007BFF;
            color: white;
            border: none;
            cursor: pointer;
        }
        button:hover {
            background-color: #0056b3;
        }
        .review {
            border-bottom: 1px solid #ddd;
            padding: 10px 0;
        }
    </style>
</head>
<body>

<main>
    <h1>Movie Review System</h1>
    <div class="review-form">
        <label for="reviewInput">Write a Review:</label>
        <textarea id="reviewInput" placeholder="Share your thoughts about the movie..."></textarea>
        <button id="submitBtn">Submit</button>
    </div>
    
    <div class="review-list" id="reviewList">
        <h2>Recent Reviews:</h2>
    </div>
</main>

<script>
    const reviewInput = document.getElementById('reviewInput');
    const reviewList = document.getElementById('reviewList');
    const submitBtn = document.getElementById('submitBtn');

    submitBtn.addEventListener('click', addReview);

    function addReview() {
        const reviewText = reviewInput.value.trim();
        if (reviewText) {
            const reviewItem = document.createElement('div');
            reviewItem.classList.add('review');
            reviewItem.textContent = reviewText;
            reviewList.appendChild(reviewItem);
            reviewInput.value = '';
        }
    }
</script>

</body>
</html>

```


### **9. Complete Login Page**


```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login Page</title>
    <style>
        body {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            font-family: Arial, sans-serif;
            background-color: #f0f0f0;
            margin: 0;
        }
        .login-container {
            background-color: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 0 15px rgba(0, 0, 0, 0.1);
            width: 300px;
        }
        h2 {
            text-align: center;
            margin-bottom: 20px;
        }
        label {
            display: block;
            margin-bottom: 8px;
        }
        input {
            width: 100%;
            padding: 10px;
            margin-bottom: 20px;
            border: 1px solid #ccc;
            border-radius: 4px;
        }
        button {
            width: 100%;
            padding: 10px;
            background-color: #007BFF;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
        }
        button:hover {
            background-color: #0056b3;
        }
    </style>
</head>
<body>

<div class="login-container">
    <h2>Login</h2>
    <form>
        <label for="username">Username:</label>
        <input type="text" id="username" placeholder="Enter your username">
        
        <label for="password">Password:</label>
        <input type="password" id="password" placeholder="Enter your password">
        
        <button type="submit">Login</button>
    </form>
</div>

</body>
</html>

```


### **10. Responsive Flexbox Website**


```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Responsive Flexbox Website</title>
    <style>
        * {
            box-sizing: border-box;
        }
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
        }
        header {
            background-color: #007BFF;
            color: white;
            padding: 20px;
            text-align: center;
        }
        nav {
            background-color: #333;
            color: white;
            display: flex;
            justify-content: space-around;
            padding: 10px;
        }
        nav a {
            color: white;
            text-decoration: none;
            padding: 10px;
        }
        main {
            display: flex;
            flex-wrap: wrap;
            padding: 20px;
        }
        .column {
            flex: 1;
            min-width: 300px;
            padding: 10px;
        }
        .column h2 {
            background-color: #f0f0f0;
            padding: 10px;
        }
        .column p {
            background-color: #f9f9f9;
            padding: 10px;
        }
        footer {
            background-color: #007BFF;
            color: white;
            text-align: center;
            padding: 20px;
        }
        @media (max-width: 600px) {
            nav {
                flex-direction: column;
            }
        }
    </style>
</head>
<body>

<header>
    <h1>My Responsive Flexbox Website</h1>
</header>

<nav>
    <a href="#">Home</a>
    <a href="#">Services</a>
    <a href="#">Contact</a>
    <a href="#">About</a>
</nav>

<main>
    <div class="column">
        <h2>Column 1</h2>
        <p>This is some text inside column 1.</p>
    </div>
    <div class="column">
        <h2>Column 2</h2>
        <p>This is some text inside column 2.</p>
    </div>
    <div class="column">
        <h2>Column 3</h2>
        <p>This is some text inside column 3.</p>
    </div>
</main>

<footer>
    <p>© 2024 My Responsive Website</p>
</footer>

</body>
</html>

```


### **11. Registration Form with Validation**


```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Registration Form</title>
    <style>
        body {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            font-family: Arial, sans-serif;
        }
        form {
            border: 1px solid #ccc;
            padding: 20px;
            border-radius: 8px;
            width: 300px;
        }
        input {
            width: 100%;
            padding: 10px;
            margin-bottom: 10px;
        }
        button {
            width: 100%;
            padding: 10px;
            background-color: #007BFF;
            color: white;
            border: none;
        }
    </style>
</head>
<body>

<form id="registrationForm">
    <h2>Register</h2>
    <input type="text" id="username" placeholder="Username">
    <input type="email" id="email" placeholder="Email">
    <input type="password" id="password" placeholder="Password">
    <input type="password" id="confirmPassword" placeholder="Confirm Password">
    <button type="submit">Register</button>
</form>

<script>
    document.getElementById('registrationForm').addEventListener('submit', function(event) {
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        if (password !== confirmPassword) {
            event.preventDefault();
            alert('Passwords do not match');
        }
    });
</script>

</body>
</html>

```


### **12. Responsive Navigation Bar with Dropdown**



```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Responsive NavBar</title>
    <style>
        body {
            margin: 0;
            font-family: Arial, sans-serif;
        }
        nav {
            background-color: #333;
            color: white;
            padding: 10px;
            display: flex;
            justify-content: space-between;
        }
        nav a {
            color: white;
            text-decoration: none;
            padding: 10px;
        }
        .dropdown {
            position: relative;
        }
        .dropdown-content {
            display: none;
            position: absolute;
            background-color: #f9f9f9;
            min-width: 160px;
            box-shadow: 0px 8px 16px rgba(0, 0, 0, 0.2);
        }
        .dropdown-content a {
            color: black;
            padding: 12px 16px;
            display: block;
        }
        .dropdown:hover .dropdown-content {
            display: block;
        }
    </style>
</head>
<body>

<nav>
    <a href="#">Home</a>
    <a href="#">About</a>
    <div class="dropdown">
        <a href="#">Services</a>
        <div class="dropdown-content">
            <a href="#">Web Design</a>
            <a href="#">Development</a>
        </div>
    </div>
    <a href="#">Contact</a>
</nav>

</body>
</html>

```


### **13. Responsive Grid Layout**



```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Responsive Grid Layout</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
        }
        .grid-container {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
        }
        .grid-item {
            background-color: #007BFF;
            color: white;
            padding: 20px;
            text-align: center;
        }
    </style>
</head>
<body>

<div class="grid-container">
    <div class="grid-item">Item 1</div>
    <div class="grid-item">Item 2</div>
    <div class="grid-item">Item 3</div>
    <div class="grid-item">Item 4</div>
</div>

</body>
</html>

```


### **14. Contact Form with Email Validation**



```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact Form</title>
    <style>
        body {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            font-family: Arial, sans-serif;
        }
        form {
            border: 1px solid #ccc;
            padding: 20px;
            border-radius: 8px;
            width: 300px;
        }
        input, textarea {
            width: 100%;
            padding: 10px;
            margin-bottom: 10px;
        }
        button {
            width: 100%;
            padding: 10px;
            background-color: #007BFF;
            color: white;
            border: none;
        }
    </style>
</head>
<body>

<form id="contactForm">
    <h2>Contact Us</h2>
    <input type="text" id="name" placeholder="Your Name">
    <input type="email" id="email" placeholder="Your Email">
    <textarea id="message" placeholder="Your Message"></textarea>
    <button type="submit">Send</button>
</form>

<script>
    document.getElementById('contactForm').addEventListener('submit', function(event) {
        const email = document.getElementById('email').value;
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if (!email.match(emailPattern)) {
            event.preventDefault();
            alert('Please enter a valid email address');
        }
    });
</script>

</body>
</html>

```


# 1. Responsive Web Design Example

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Responsive Web Design</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
        }
        .container {
            display: flex;
            flex-wrap: wrap;
        }
        .box {
            flex: 1 1 100%;
            padding: 20px;
            margin: 10px;
            background-color: #0073e6;
            color: white;
            text-align: center;
        }
        @media (min-width: 600px) {
            .box {
                flex: 1 1 45%;
            }
        }
        @media (min-width: 900px) {
            .box {
                flex: 1 1 30%;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="box">Box 1</div>
        <div class="box">Box 2</div>
        <div class="box">Box 3</div>
    </div>
</body>
</html>

```

# 2. Media Queries Example

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Media Queries Example</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
        }
        .box {
            background-color: #ff6600;
            color: white;
            padding: 30px;
            margin: 10px;
            text-align: center;
            transition: background-color 0.3s;
        }
        @media (max-width: 600px) {
            .box {
                background-color: lightblue;
            }
        }
        @media (min-width: 601px) and (max-width: 900px) {
            .box {
                background-color: lightgreen;
            }
        }
        @media (min-width: 901px) {
            .box {
                background-color: lightcoral;
            }
        }
    </style>
</head>
<body>
    <div class="box">Resize the window to see the color change!</div>
</body>
</html>

```

# 3. Different Levels of Stylesheet Example

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Stylesheet Levels</title>
    <style>
        h1 {
            color: blue;
        }
    </style>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <h1 style="color: red;">Hello World!</h1>
</body>
</html>

```


# 4. Pseudo Class and Pseudo Element Example

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pseudo Class and Pseudo Element</title>
    <style>
        a {
            color: blue;
            text-decoration: none;
        }
        a:hover {
            color: red;
        }
        p::first-line {
            font-weight: bold;
        }
    </style>
</head>
<body>
    <a href="#">Hover over this link</a>
    <p>This is a sample paragraph to demonstrate the pseudo-element.</p>
</body>
</html>

```

# 5. CSS Color Property Types Example

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS Color Types</title>
    <style>
        body {
            background-color: #ff5733;
        }
        h1 {
            color: rgb(0, 255, 0);
        }
        p {
            color: rgba(0, 0, 255, 0.5);
        }
        h2 {
            color: hsl(240, 100%, 50%);
        }
    </style>
</head>
<body>
    <h1>Header with RGB Color</h1>
    <h2>Header with HSL Color</h2>
    <p>Paragraph with RGBA Color</p>
</body>
</html>

```

# 6. Text and Box Shadow Example

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Text and Box Shadow</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f4f4f4;
            padding: 20px;
        }
        h1 {
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
        }
        .box {
            width: 200px;
            height: 100px;
            background-color: #0073e6;
            box-shadow: 4px 4px 10px rgba(0, 0, 0, 0.5);
            margin: 20px auto;
            text-align: center;
            line-height: 100px;
            color: white;
        }
    </style>
</head>
<body>
    <h1>Text Shadow Example</h1>
    <div class="box">Box Shadow Example</div>
</body>
</html>

```


# 7. Flexible Images Contribution to Responsive Design Example

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Flexible Images</title>
    <style>
        .responsive-img {
            max-width: 100%;
            height: auto;
        }
    </style>
</head>
<body>
    <h1>Responsive Images Example</h1>
    <img src="image.jpg" alt="Sample Image" class="responsive-img">
</body>
</html>

```

# 8. Media Queries and How They Work Example


```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Media Queries Example</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #fff;
        }
        .container {
            padding: 20px;
        }
        .box {
            background-color: #0073e6;
            color: white;
            padding: 20px;
            margin: 10px 0;
        }
        @media (max-width: 600px) {
            .box {
                background-color: lightblue;
            }
        }
        @media (min-width: 601px) {
            .box {
                background-color: lightgreen;
            }
        }
        @media (min-width: 901px) {
            .box {
                background-color: lightcoral;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="box">Resize the window to see the background color change!</div>
    </div>
</body>
</html>

```


# 9.  nav<> Element and Accessibility Example

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Navigation Accessibility</title>
    <style>
        nav {
            background-color: #333;
            color: white;
            padding: 10px;
        }
        nav a {
            color: white;
            text-decoration: none;
            padding: 10px;
        }
        nav a:hover {
            background-color: #444;
        }
    </style>
</head>
<body>
    <nav>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#contact">Contact</a>
    </nav>
    <h1>Website Navigation Example</h1>
    <p>The <code>&lt;nav&gt;</code> element improves accessibility by defining navigation links clearly for screen readers.</p>
</body>
</html>

```


# 10. Difference Between article<> and section<> Example
```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Article vs Section</title>
    <style>
        article {
            background-color: #e0f7fa;
            padding: 20px;
            margin: 10px 0;
        }
        section {
            background-color: #ffe0b2;
            padding: 20px;
            margin: 10px 0;
        }
    </style>
</head>
<body>
    <article>
        <h2>Article Title</h2>
        <p>This is an article. It can stand alone and makes sense on its own.</p>
    </article>
    <section>
        <h2>Section Title</h2>
        <p>This is a section. It is part of a larger document.</p>
    </section>
</body>
</html>

```


# 11. When to Use aside<> Element Example
```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Aside Element Example</title>
    <style>
        aside {
            background-color: #f0f4c3;
            padding: 15px;
            margin: 10px 0;
        }
    </style>
</head>
<body>
    <h1>Main Article</h1>
    <p>This is the main content of the article.</p>
    <aside>
        <h2>Related Links</h2>
        <p>This aside contains related links or information that complements the main content.</p>
    </aside>
</body>
</html>

```


# 12. How figure<> and figcaption<> Elements Work Together Example

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Figure and Figcaption Example</title>
    <style>
        figure {
            text-align: center;
        }
        figcaption {
            font-style: italic;
            color: #555;
        }
    </style>
</head>
<body>
    <figure>
        <img src="image.jpg" alt="Sample Image">
        <figcaption>This is a sample image with a caption.</figcaption>
    </figure>
</body>
</html>

```


# 13. Common Text-Level Semantic Elements in HTML Example

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Text-Level Semantic Elements</title>
    <style>
        strong {
            color: red;
        }
        em {
            color: blue;
        }
        mark {
            background-color: yellow;
        }
    </style>
</head>
<body>
    <h1>Common Text-Level Semantic Elements</h1>
    <p><strong>Strong</strong> text is important.</p>
    <p><em>Emphasized</em> text adds stress.</p>
    <p>This is a <mark>highlighted</mark> text.</p>
</body>
</html>

```


# 14. Attributes Used with video<> Element Example
```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Video Element Attributes</title>
</head>
<body>
    <h1>HTML5 Video Example</h1>
    <video width="320" height="240" controls autoplay loop>
        <source src="movie.mp4" type="video/mp4">
        Your browser does not support the video tag.
    </video>
    <p>Attributes used: <code>controls</code>, <code>autoplay</code>, <code>loop</code>.</p>
</body>
</html>
```

# 15. Embedding Audio Content in HTML5 Example

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Audio Element Example</title>
</head>
<body>
    <h1>Audio Embedding Example</h1>
    <audio controls autoplay loop>
        <source src="audio.mp3" type="audio/mpeg">
        Your browser does not support the audio element.
    </audio>
    <p>Attributes used: <code>controls</code>, <code>autoplay</code>, <code>loop</code>.</p>
</body>
</html>

```

# 16. Main Form Controls and Their HTML Elements Example

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Main Form Controls</title>
</head>
<body>
    <h1>Form Controls Example</h1>
    <form>
        <label for="name">Name:</label>
        <input type="text" id="name" name="name"><br><br>
        <label for="email">Email:</label>
        <input type="email" id="email" name="email"><br><br>
        <label for="password">Password:</label>
        <input type="password" id="password" name="password"><br><br>
        <label for="gender">Gender:</label>
        <select id="gender" name="gender">
            <option value="male">Male</option>
            <option value="female">Female</option>
        </select><br><br>
        <input type="submit" value="Submit">
    </form>
</body>
</html>

```

# 17. Common Types of input<> Element Example
```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Input Types Example</title>
</head>
<body>
    <h1>Common Input Types</h1>
    <form>
        <label for="text">Text:</label>
        <input type="text" id="text"><br><br>
        <label for="email">Email:</label>
        <input type="email" id="email"><br><br>
        <label for="password">Password:</label>
        <input type="password" id="password"><br><br>
        <label for="number">Number:</label>
        <input type="number" id="number"><br><br>
        <label for="date">Date:</label>
        <input type="date" id="date"><br><br>
        <input type="submit" value="Submit">
    </form>
</body>
</html>

```


# 18. How the select<> Element Works Example
```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Select Element Example</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
        }
        select {
            width: 200px;
            padding: 10px;
            border: 1px solid #0073e6;
            border-radius: 5px;
        }
    </style>
</head>
<body>
    <h1>Select Element Example</h1>
    <select>
        <option value="apple">Apple</option>
        <option value="banana">Banana</option>
        <option value="orange">Orange</option>
    </select>
</body>
</html>
```


# 19. Validating Form Data in HTML5 Example

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Form Validation Example</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
        }
        input {
            padding: 10px;
            border: 1px solid #0073e6;
            border-radius: 5px;
            margin-bottom: 10px;
        }
        input:invalid {
            border-color: red;
        }
    </style>
</head>
<body>
    <h1>Form Validation Example</h1>
    <form>
        <input type="text" placeholder="Enter your name" required>
        <input type="email" placeholder="Enter your email" required>
        <button type="submit">Submit</button>
    </form>
</body>
</html>

```


# 20. What Are the Main Properties of a Flexbox Container

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Flexbox Container Example</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
        }
        .container {
            display: flex;
            justify-content: space-between;
            margin-bottom: 20px;
        }
        .box {
            background-color: #0073e6;
            color: white;
            padding: 20px;
            flex: 1;
            margin: 5px;
            text-align: center;
        }
    </style>
</head>
<body>
    <h1>Flexbox Container Example</h1>
    <div class="container">
        <div class="box">Box 1</div>
        <div class="box">Box 2</div>
        <div class="box">Box 3</div>
    </div>
</body>
</html>

```


# 21. What Are the Main Properties of a Flexbox Item

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Flexbox Item Properties Example</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
        }
        .container {
            display: flex;
        }
        .item {
            background-color: #0073e6;
            color: white;
            padding: 20px;
            margin: 5px;
            flex-grow: 1;
            flex-basis: 100px;
        }
    </style>
</head>
<body>
    <h1>Flexbox Item Properties Example</h1>
    <div class="container">
        <div class="item">Item 1</div>
        <div class="item">Item 2</div>
        <div class="item">Item 3</div>
    </div>
</body>
</html>
```


# 22. What Is CSS Grid Layout

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS Grid Layout Example</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
        }
        .grid-container {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 10px;
        }
        .grid-item {
            background-color: #0073e6;
            color: white;
            padding: 20px;
            text-align: center;
        }
    </style>
</head>
<body>
    <h1>CSS Grid Layout Example</h1>
    <div class="grid-container">
        <div class="grid-item">1</div>
        <div class="grid-item">2</div>
        <div class="grid-item">3</div>
    </div>
</body>
</html>

```


# 23. What Are the Benefits of Using CSS Variables

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS Variables Example</title>
    <style>
        :root {
            --main-color: #0073e6;
            --text-color: white;
        }
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
        }
        .box {
            background-color: var(--main-color);
            color: var(--text-color);
            padding: 20px;
            text-align: center;
        }
    </style>
</head>
<body>
    <h1>CSS Variables Example</h1>
    <div class="box">CSS Variable Box</div>
</body>
</html>
```


# 24. How Do CSS Transitions Work

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS Transitions Example</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
        }
        .box {
            width: 100px;
            height: 100px;
            background-color: #0073e6;
            transition: background-color 0.5s;
        }
        .box:hover {
            background-color: #005bb5;
        }
    </style>
</head>
<body>
    <h1>CSS Transitions Example</h1>
    <div class="box"></div>
</body>
</html>
```


# 25. What Are CSS Animations and How Do They Work

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS Animations Example</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
        }
        .animate {
            width: 100px;
            height: 100px;
            background-color: #0073e6;
            animation: move 2s infinite;
        }
        @keyframes move {
            0% { transform: translateX(0); }
            50% { transform: translateX(100px); }
            100% { transform: translateX(0); }
        }
    </style>
</head>
<body>
    <h1>CSS Animations Example</h1>
    <div class="animate"></div>
</body>
</html>
```


# 26. How Do CSS Filters Work

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS Filters Example</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
        }
        img {
            width: 300px;
            filter: grayscale(100%);
        }
    </style>
</head>
<body>
    <h1>CSS Filters Example</h1>
    <img src="image.jpg" alt="Sample Image">
</body>
</html>
```


# 27. What Are the Differences Between Margin and Padding


```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Margin vs Padding Example</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
        }
        .box {
            background-color: #0073e6;
            color: white;
            padding: 20px;
            margin: 20px;
            text-align: center;
        }
    </style>
</head>
<body>
    <h1>Margin vs Padding Example</h1>
    <div class="box">Box with Margin and Padding</div>
</body>
</html>
```


# 28. How Do CSS Specificity and Inheritance Work

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS Specificity Example</title>
    <style>
        body {
            font-family: Arial, sans-serif;
        }
        .container {
            color: red;
        }
        .container p {
            color: blue;
        }
        p {
            color: green;
        }
    </style>
</head>
<body>
    <h1>CSS Specificity Example</h1>
    <div class="container">
        <p>This text is blue due to specificity.</p>
    </div>
</body>
</html>
```


# 29. What Are the Benefits of Using CSS Resets

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS Resets Example</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
        }
        h1 {
            color: #0073e6;
        }
    </style>
</head>
<body>
    <h1>CSS Resets Example</h1>
    <p>This example uses a CSS reset.</p>
</body>
</html>
```


# 30. How Do CSS Positioning Properties Work

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS Positioning Example</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
        }
        .relative {
            position: relative;
            background-color: #0073e6;
            color: white;
            padding: 20px;
        }
        .absolute {
            position: absolute;
            top: 50px;
            left: 50px;
            background-color: red;
            color: white;
            padding: 10px;
        }
    </style>
</head>
<body>
    <h1>CSS Positioning Example</h1>
    <div class="relative">
        Relative Box
        <div class="absolute">Absolute Box</div>
    </div>
</body>
</html>
```


# 31. What Are CSS Media Queries

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS Media Queries Example</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
        }
        .box {
            background-color: #0073e6;
            color: white;
            padding: 20px;
            text-align: center;
        }
        @media (max-width: 600px) {
            .box {
                background-color: lightblue;
            }
        }
    </style>
</head>
<body>
    <h1>CSS Media Queries Example</h1>
    <div class="box">Resize the window to see the effect!</div>
</body>
</html>
```


# 32. How Do CSS Frameworks Work

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS Framework Example</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.1.3/css/bootstrap.min.css">
    <style>
        body {
            margin: 20px;
        }
    </style>
</head>
<body>
    <h1>CSS Framework Example</h1>
    <div class="container">
        <div class="row">
            <div class="col">Column 1</div>
            <div class="col">Column 2</div>
            <div class="col">Column 3</div>
        </div>
    </div>
</body>
</html>
```


# 33. How Do CSS Units Work

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS Units Example</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
        }
        .box {
            width: 50vw;
            height: 50vh;
            background-color: #0073e6;
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
        }
    </style>
</head>
<body>
    <h1>CSS Units Example</h1>
    <div class="box">50% of Viewport</div>
</body>
</html>
```


# 34. How Do CSS Grid and Flexbox Compare

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Grid vs Flexbox Example</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
        }
        .flex-container {
            display: flex;
            margin-bottom: 20px;
        }
        .flex-item {
            background-color: #0073e6;
            color: white;
            padding: 20px;
            margin: 5px;
        }
        .grid-container {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
        }
        .grid-item {
            background-color: red;
            color: white;
            padding: 20px;
            margin: 5px;
        }
    </style>
</head>
<body>
    <h1>Flexbox vs Grid Example</h1>
    <h2>Flexbox</h2>
    <div class="flex-container">
        <div class="flex-item">Flex 1</div>
        <div class="flex-item">Flex 2</div>
        <div class="flex-item">Flex 3</div>
    </div>
    <h2>Grid</h2>
    <div class="grid-container">
        <div class="grid-item">Grid 1</div>
        <div class="grid-item">Grid 2</div>
        <div class="grid-item">Grid 3</div>
    </div>
</body>
</html>
```


# 35. How Do CSS Custom Properties Work

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS Custom Properties Example</title>
    <style>
        :root {
            --main-color: #0073e6;
            --text-color: white;
        }
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
        }
        .box {
            background-color: var(--main-color);
            color: var(--text-color);
            padding: 20px;
            text-align: center;
        }
    </style>
</head>
<body>
    <h1>CSS Custom Properties Example</h1>
    <div class="box">Custom Properties Box</div>
</body>
</html>
```

# 36. What Are the Differences Between Class and ID Selectors

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Class vs ID Selectors Example</title>
    <style>
        .box {
            background-color: #0073e6;
            color: white;
            padding: 20px;
            margin: 10px;
        }
        #unique {
            background-color: red;
            color: yellow;
        }
    </style>
</head>
<body>
    <h1>Class vs ID Selectors Example</h1>
    <div class="box">Box with Class</div>
    <div id="unique">Box with ID</div>
</body>
</html>
```


# 37. What Are the Differences Between Static, Relative, Absolute, and Fixed Positioning

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Positioning Example</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
            position: relative;
        }
        .static {
            background-color: #0073e6;
            color: white;
            padding: 20px;
        }
        .relative {
            position: relative;
            top: 10px;
            background-color: red;
            color: white;
            padding: 20px;
        }
        .absolute {
            position: absolute;
            top: 50px;
            left: 50px;
            background-color: green;
            color: white;
            padding: 20px;
        }
    </style>
</head>
<body>
    <h1>Positioning Example</h1>
    <div class="static">Static Positioning</div>
    <div class="relative">Relative Positioning</div>
    <div class="absolute">Absolute Positioning</div>
</body>
</html>
```


# 38. What Is the Purpose of Using CSS Debugging Tools

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS Debugging Tools Example</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
        }
        .box {
            width: 100px;
            height: 100px;
            background-color: #0073e6;
            border: 2px dashed red;
            margin: 10px;
        }
    </style>
</head>
<body>
    <h1>CSS Debugging Tools Example</h1>
    <div class="box">Debug Box</div>
</body>
</html>
```


# 39. What Are the Differences Between Static, Relative, Absolute, and Fixed Positioning

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Positioning Example</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
            position: relative;
        }
        .static {
            background-color: #0073e6;
            color: white;
            padding: 20px;
            margin-bottom: 10px;
        }
        .relative {
            position: relative;
            top: 10px;
            background-color: red;
            color: white;
            padding: 20px;
            margin-bottom: 10px;
        }
        .absolute {
            position: absolute;
            top: 50px;
            left: 50px;
            background-color: green;
            color: white;
            padding: 20px;
        }
        .fixed {
            position: fixed;
            bottom: 10px;
            right: 10px;
            background-color: orange;
            color: white;
            padding: 20px;
        }
    </style>
</head>
<body>
    <h1>Positioning Example</h1>
    <div class="static">Static Positioning</div>
    <div class="relative">Relative Positioning</div>
    <div class="absolute">Absolute Positioning</div>
    <div class="fixed">Fixed Positioning</div>
</body>
</html>
```


# 40. What Is the Purpose of Using CSS Debugging Tools

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS Debugging Tools Example</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
        }
        .box {
            width: 100px;
            height: 100px;
            background-color: #0073e6;
            border: 2px dashed red;
            margin: 10px;
            display: inline-block;
        }
        .tooltip {
            visibility: hidden;
            background-color: black;
            color: white;
            text-align: center;
            border-radius: 5px;
            padding: 5px;
            position: absolute;
            z-index: 1;
        }
        .box:hover .tooltip {
            visibility: visible;
        }
    </style>
</head>
<body>
    <h1>CSS Debugging Tools Example</h1>
    <div class="box">
        Debug Box
        <span class="tooltip">This is a debugging tooltip!</span>
    </div>
</body>
</html>

```


