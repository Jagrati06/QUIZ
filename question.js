const allQuestions = {
  html: [
    {
    question: "What does HTML stand for?",
    options: [
      "Hyper Trainer Marking Language",
      "Hyper Text Marketing Language",
      "Hyper Text Markup Language",
      "Hyper Text Markup Leveler"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    question: "Which HTML tag is used to define an internal style sheet?",
    options: ["<style>", "<script>", "<css>", "<link>"],
    answer: "<style>"
  },
  {
    question: "Which is the correct HTML tag for the largest heading?",
    options: ["<h6>", "<heading>", "<h1>", "<head>"],
    answer: "<h1>"
  },
  {
    question: "What is the correct HTML tag for inserting a line break?",
    options: ["<br>", "<lb>", "<break>", "<linebreak>"],
    answer: "<br>"
  },
  {
    question: "Which tag is used to create a hyperlink in HTML?",
    options: ["<a>", "<link>", "<href>", "<hyper>"],
    answer: "<a>"
  },
  {
    question: "Which attribute is used to provide alternative text for an image?",
    options: ["src", "title", "alt", "href"],
    answer: "alt"
  },
  {
    question: "Which HTML tag is used to create an unordered list?",
    options: ["<ol>", "<ul>", "<li>", "<list>"],
    answer: "<ul>"
  },
  {
    question: "How can you make a numbered list in HTML?",
    options: ["<ul>", "<ol>", "<dl>", "<list>"],
    answer: "<ol>"
  },
  {
    question: "Which tag is used to display an image in HTML?",
    options: ["<image>", "<img>", "<pic>", "<src>"],
    answer: "<img>"
  },
  {
    question: "What is the correct HTML element for inserting a horizontal line?",
    options: ["<hr>", "<line>", "<horizontal>", "<br>"],
    answer: "<hr>"
  },
  {
    question: "Which tag is used to create a table row?",
    options: ["<td>", "<tr>", "<table>", "<row>"],
    answer: "<tr>"
  },
  {
    question: "Which element is used to create a dropdown list?",
    options: ["<select>", "<input type='dropdown'>", "<list>", "<dropdown>"],
    answer: "<select>"
  },
  {
    question: "How do you create a checkbox in HTML?",
    options: [
      "<checkbox>",
      "<input type='checkbox'>",
      "<input type='check'>",
      "<box>"
    ],
    answer: "<input type='checkbox'>"
  },
  {
    question: "What tag is used to create a form in HTML?",
    options: ["<form>", "<input>", "<fieldset>", "<submit>"],
    answer: "<form>"
  },
  {
    question: "Which tag is used to define a cell in a table?",
    options: ["<td>", "<tr>", "<th>", "<cell>"],
    answer: "<td>"
  },
  {
    question: "Which attribute is used to specify a link's destination?",
    options: ["href", "src", "link", "alt"],
    answer: "href"
  },
  {
    question: "What tag is used to define emphasized text?",
    options: ["<italic>", "<strong>", "<em>", "<bold>"],
    answer: "<em>"
  },
  {
    question: "Which HTML element defines the title of a document?",
    options: ["<meta>", "<title>", "<head>", "<header>"],
    answer: "<title>"
  },
  {
    question: "Which HTML attribute is used to define inline styles?",
    options: ["class", "style", "font", "css"],
    answer: "style"
  },
  {
    question: "Which HTML tag is used to define a division or section?",
    options: ["<div>", "<section>", "<span>", "<container>"],
    answer: "<div>"
  }
  ],

  ExpressJs: [
  {
    question: "What is Express.js?",
    options: [
      "A frontend framework",
      "A database system",
      "A Node.js web application framework",
      "A CSS library"
    ],
    answer: "A Node.js web application framework"
  },
  {
    question: "Which language is Express.js built on?",
    options: ["Python", "Java", "JavaScript", "C++"],
    answer: "JavaScript"
  },
  {
    question: "What is the default port used by Express applications?",
    options: ["80", "3000", "8080", "5000"],
    answer: "3000"
  },
  {
    question: "Which method is used to create an Express app?",
    options: ["expressApp()", "createApp()", "express()", "new Express()"],
    answer: "express()"
  },
  {
    question: "How do you define a GET route in Express?",
    options: [
      "app.route('/').get()",
      "app.get('/', callback)",
      "app.fetch('/', callback)",
      "app.getUrl('/', callback)"
    ],
    answer: "app.get('/', callback)"
  },
  {
    question: "Which object is used to handle HTTP requests in Express?",
    options: ["res", "req", "app", "http"],
    answer: "req"
  },
  {
    question: "Which object is used to send responses in Express?",
    options: ["req", "http", "res", "callback"],
    answer: "res"
  },
  {
    question: "Which method is used to serve static files in Express?",
    options: [
      "app.static()",
      "express.static()",
      "app.serveStatic()",
      "express.staticFiles()"
    ],
    answer: "express.static()"
  },
  {
    question: "How do you start a server in Express?",
    options: [
      "app.listen(port, callback)",
      "server.run()",
      "app.start(port)",
      "express.startServer()"
    ],
    answer: "app.listen(port, callback)"
  },
  {
    question: "What is middleware in Express?",
    options: [
      "A database connector",
      "A function that handles requests before they reach the route",
      "A frontend component",
      "A file system handler"
    ],
    answer: "A function that handles requests before they reach the route"
  },
  {
    question: "How do you install Express using npm?",
    options: [
      "npm get express",
      "npm express install",
      "npm install express",
      "install express"
    ],
    answer: "npm install express"
  },
  {
    question: "Which method is used to define middleware for all routes?",
    options: ["app.all()", "app.use()", "app.middleware()", "app.onAll()"],
    answer: "app.use()"
  },
  {
    question: "Which HTTP methods are supported by Express?",
    options: [
      "GET, POST only",
      "GET, POST, PUT, DELETE, PATCH",
      "Only GET and DELETE",
      "Only POST and PATCH"
    ],
    answer: "GET, POST, PUT, DELETE, PATCH"
  },
  {
    question: "What is `req.params` used for?",
    options: [
      "To access query string values",
      "To access route parameters",
      "To set headers",
      "To parse cookies"
    ],
    answer: "To access route parameters"
  },
  {
    question: "Which package is commonly used with Express to parse incoming request bodies?",
    options: ["body-parser", "http-parser", "data-parser", "json-parser"],
    answer: "body-parser"
  },
  {
    question: "How do you define a POST route in Express?",
    options: [
      "app.post('/', callback)",
      "app.PUT('/', callback)",
      "app.send('/', callback)",
      "app.routePost('/', callback)"
    ],
    answer: "app.post('/', callback)"
  },
  {
    question: "What is `next()` used for in middleware?",
    options: [
      "To exit the app",
      "To send response",
      "To pass control to the next middleware",
      "To restart server"
    ],
    answer: "To pass control to the next middleware"
  },
  {
    question: "How do you redirect in Express?",
    options: [
      "res.redirect('/newpath')",
      "req.redirect('/newpath')",
      "res.sendRedirect('/newpath')",
      "redirect('/newpath')"
    ],
    answer: "res.redirect('/newpath')"
  },
  {
    question: "How can you set headers in Express response?",
    options: [
      "res.header('key', 'value')",
      "res.setHeader('key', 'value')",
      "res.set('key', 'value')",
      "All of the above"
    ],
    answer: "All of the above"
  },
  {
    question: "Which Express method handles all types of HTTP requests?",
    options: ["app.use()", "app.all()", "app.any()", "app.handle()"],
    answer: "app.all()"
  }
],

  css: [
     {
    question: "What does CSS stand for?",
    options: [
      "Colorful Style Sheets",
      "Creative Style Sheets",
      "Cascading Style Sheets",
      "Computer Style Sheets"
    ],
    answer: "Cascading Style Sheets"
  },
  {
    question: "Which HTML tag is used to define an internal style sheet?",
    options: ["<style>", "<script>", "<css>", "<link>"],
    answer: "<style>"
  },
  {
    question: "Which CSS property is used to change the text color?",
    options: ["color", "font-color", "text-color", "text"],
    answer: "color"
  },
  {
    question: "Which property is used to set the background color in CSS?",
    options: ["color", "bgcolor", "background", "background-color"],
    answer: "background-color"
  },
  {
    question: "Which selector is used for a class in CSS?",
    options: [".classname", "#classname", "*classname", "classname"],
    answer: ".classname"
  },
  {
    question: "Which CSS property controls the size of text?",
    options: ["font-style", "text-size", "font-size", "text-style"],
    answer: "font-size"
  },
  {
    question: "How do you select an element with ID 'main' in CSS?",
    options: [".main", "#main", "main", "*main"],
    answer: "#main"
  },
  {
    question: "What is the default position value in CSS?",
    options: ["absolute", "fixed", "relative", "static"],
    answer: "static"
  },
  {
    question: "Which property is used to center text in CSS?",
    options: ["text-align", "align", "center", "text-center"],
    answer: "text-align"
  },
  {
    question: "Which CSS property is used to make text bold?",
    options: ["font-style", "text-decoration", "font-weight", "bold"],
    answer: "font-weight"
  },
  {
    question: "What CSS property adds space **inside** an element?",
    options: ["margin", "border", "padding", "gap"],
    answer: "padding"
  },
  {
    question: "What CSS property adds space **outside** an element?",
    options: ["margin", "border", "padding", "spacing"],
    answer: "margin"
  },
  {
    question: "Which unit is relative to the root font size?",
    options: ["em", "rem", "px", "%"],
    answer: "rem"
  },
  {
    question: "Which property controls stacking order?",
    options: ["z-index", "index", "position", "display"],
    answer: "z-index"
  },
  {
    question: "How do you add a comment in CSS?",
    options: [
      "// this is a comment",
      "<!-- comment -->",
      "/* comment */",
      "# comment"
    ],
    answer: "/* comment */"
  },
  {
    question: "Which CSS property is used to change the font family?",
    options: ["font", "font-style", "font-family", "text-font"],
    answer: "font-family"
  },
  {
    question: "Which property makes corners rounded?",
    options: ["corner", "border-radius", "radius", "round-corner"],
    answer: "border-radius"
  },
  {
    question: "What does the 'display: flex' property do?",
    options: [
      "Centers text vertically",
      "Creates a grid layout",
      "Creates a flex container",
      "Aligns text left"
    ],
    answer: "Creates a flex container"
  },
  {
    question: "What is used to apply styles only on specific screen sizes?",
    options: ["responsive tag", "media queries", "screen-css", "adaptive"],
    answer: "media queries"
  },
  {
    question: "Which property is used to hide an element but keep its space?",
    options: ["display: none", "opacity: 0", "visibility: hidden", "hidden"],
    answer: "visibility: hidden"
  }
  ],
  javascript: [
     {
    question: "What does JavaScript stand for?",
    options: [
      "Java Standard Script",
      "Just Script",
      "JavaScript",
      "JScript"
    ],
    answer: "JavaScript"
  },
  {
    question: "Which keyword is used to declare a variable in JavaScript?",
    options: ["var", "let", "const", "All of the above"],
    answer: "All of the above"
  },
  {
    question: "Inside which HTML element do we put JavaScript code?",
    options: ["<script>", "<javascript>", "<js>", "<code>"],
    answer: "<script>"
  },
  {
    question: "What will `typeof null` return?",
    options: ["null", "object", "undefined", "boolean"],
    answer: "object"
  },
  {
    question: "Which method is used to write content to the web page?",
    options: ["console.log()", "document.write()", "alert()", "window.write()"],
    answer: "document.write()"
  },
  {
    question: "Which symbol is used for single-line comments in JavaScript?",
    options: ["//", "/*", "#", "<!--"],
    answer: "//"
  },
  {
    question: "Which operator is used to assign a value to a variable?",
    options: ["*", "=", "+", "-"],
    answer: "="
  },
  {
    question: "How do you write a function in JavaScript?",
    options: [
      "function myFunction()",
      "function = myFunction()",
      "def myFunction()",
      "function:myFunction()"
    ],
    answer: "function myFunction()"
  },
  {
    question: "Which of the following is a JavaScript data type?",
    options: ["string", "boolean", "number", "All of the above"],
    answer: "All of the above"
  },
  {
    question: "How do you call a function named `myFunction`?",
    options: [
      "call myFunction()",
      "myFunction()",
      "call function myFunction()",
      "run myFunction()"
    ],
    answer: "myFunction()"
  },
  {
    question: "What does `===` mean in JavaScript?",
    options: [
      "Assignment",
      "Comparison with type conversion",
      "Strict equality (value and type)",
      "Less than or equal"
    ],
    answer: "Strict equality (value and type)"
  },
  {
    question: "Which method converts JSON to a JavaScript object?",
    options: ["JSON.stringify()", "JSON.parse()", "parseJSON()", "stringifyJSON()"],
    answer: "JSON.parse()"
  },
  {
    question: "What is the result of `NaN === NaN`?",
    options: ["true", "false", "undefined", "NaN"],
    answer: "false"
  },
  {
    question: "Which object is the root of the DOM hierarchy?",
    options: ["document", "window", "root", "body"],
    answer: "document"
  },
  {
    question: "How can you detect the type of a variable?",
    options: ["type()", "typeof", "getType()", "varType()"],
    answer: "typeof"
  },
  {
    question: "Which method adds a new element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: "push()"
  },
  {
    question: "Which function is used to delay execution in JavaScript?",
    options: ["setDelay()", "wait()", "setTimeout()", "pause()"],
    answer: "setTimeout()"
  },
  {
    question: "What is the correct syntax to refer to an external script?",
    options: [
      "<script href='app.js'>",
      "<script name='app.js'>",
      "<script src='app.js'>",
      "<script file='app.js'>"
    ],
    answer: "<script src='app.js'>"
  },
  {
    question: "Which operator is used for logical AND?",
    options: ["&&", "||", "!", "&"],
    answer: "&&"
  },
  {
    question: "What is a closure in JavaScript?",
    options: [
      "A function having access to its outer scope",
      "A method that closes a file",
      "A block that runs only once",
      "A loop with no exit"
    ],
    answer: "A function having access to its outer scope"
  }
  ],
BootStrap: [
  {
    question: "What is Bootstrap?",
    options: [
      "A database system",
      "A programming language",
      "A front-end CSS framework",
      "A back-end framework"
    ],
    answer: "A front-end CSS framework"
  },
  {
    question: "Which class is used to create a responsive fixed-width container in Bootstrap?",
    options: [".container", ".container-fluid", ".container-fixed", ".box"],
    answer: ".container"
  },
  {
    question: "Which class provides a full-width container in Bootstrap?",
    options: [".container", ".container-wide", ".container-fluid", ".full-container"],
    answer: ".container-fluid"
  },
  {
    question: "How many columns are there in Bootstrap’s grid system?",
    options: ["12", "10", "16", "8"],
    answer: "12"
  },
  {
    question: "Which class is used to create a button in Bootstrap?",
    options: [".btn", ".button", ".btn-default", ".button-default"],
    answer: ".btn"
  },
  {
    question: "Which Bootstrap class is used for a primary button?",
    options: [".btn-blue", ".btn-main", ".btn-primary", ".button-primary"],
    answer: ".btn-primary"
  },
  {
    question: "Which class in Bootstrap is used to make text bold?",
    options: [".text-bold", ".bold", ".fw-bold", ".font-weight-bold"],
    answer: ".fw-bold"
  },
  {
    question: "Which class would you use to hide an element on small screens?",
    options: [".d-none", ".d-sm-none", ".invisible", ".hide-sm"],
    answer: ".d-sm-none"
  },
  {
    question: "What does the class `.row` do in Bootstrap?",
    options: [
      "Creates columns",
      "Creates horizontal spacing for columns",
      "Adds margin to elements",
      "Centers text"
    ],
    answer: "Creates horizontal spacing for columns"
  },
  {
    question: "Which class centers text horizontally in Bootstrap?",
    options: [".center-text", ".text-center", ".align-center", ".centered"],
    answer: ".text-center"
  },
  {
    question: "What is the purpose of `.col` class in Bootstrap grid?",
    options: [
      "It defines the number of rows",
      "It specifies the column width",
      "It defines a column in the grid",
      "It hides the column"
    ],
    answer: "It defines a column in the grid"
  },
  {
    question: "How can you add margin to all sides of an element in Bootstrap?",
    options: [".m-3", ".p-3", ".margin-3", ".mt-3"],
    answer: ".m-3"
  },
  {
    question: "Which Bootstrap class is used for responsive images?",
    options: [".img-responsive", ".img-fluid", ".image-responsive", ".img-scale"],
    answer: ".img-fluid"
  },
  {
    question: "What does the class `.d-flex` do in Bootstrap?",
    options: [
      "Applies block display",
      "Centers text",
      "Makes the element a flex container",
      "Adds spacing"
    ],
    answer: "Makes the element a flex container"
  },
  {
    question: "Which component is used for creating navigation menus in Bootstrap?",
    options: [".nav", ".navbar", ".navigation", ".menu"],
    answer: ".navbar"
  },
  {
    question: "Which class makes a Bootstrap button block-level (full-width)?",
    options: [".btn-block", ".btn-full", ".btn-wide", ".btn-100"],
    answer: ".btn-block"
  },
  {
    question: "How do you create a responsive table in Bootstrap?",
    options: [
      "Wrap it in `.table-responsive`",
      "Add `.table-fluid` class",
      "Use `.responsive-table`",
      "Apply `.table-bordered`"
    ],
    answer: "Wrap it in `.table-responsive`"
  },
  {
    question: "What class is used to create a dark navbar in Bootstrap?",
    options: [".navbar-inverse", ".navbar-dark", ".navbar-black", ".navbar-bg-dark"],
    answer: ".navbar-dark"
  },
  {
    question: "Which Bootstrap class is used for a dropdown menu?",
    options: [".dropdown-menu", ".dropmenu", ".menu-dropdown", ".dropdown-list"],
    answer: ".dropdown-menu"
  },
  {
    question: "Which class adds padding on the y-axis in Bootstrap?",
    options: [".p-y-2", ".py-2", ".padding-y-2", ".pyt-2"],
    answer: ".py-2"
  }
],

React: [
  {
    question: "What is React primarily used for?",
    options: [
      "Styling web pages",
      "Building user interfaces",
      "Handling databases",
      "Writing backend logic"
    ],
    answer: "Building user interfaces"
  },
  {
    question: "Who developed React?",
    options: ["Google", "Facebook", "Twitter", "Microsoft"],
    answer: "Facebook"
  },
  {
    question: "What is JSX?",
    options: [
      "JavaScript XML",
      "Java Syntax Extension",
      "JSON-style syntax",
      "A database query language"
    ],
    answer: "JavaScript XML"
  },
  {
    question: "Which method is used to create components in class-based React?",
    options: ["render()", "component()", "return()", "function()"],
    answer: "render()"
  },
  {
    question: "What is the correct syntax to import React in a file?",
    options: [
      "import React from 'react';",
      "require('react')",
      "include React",
      "load React"
    ],
    answer: "import React from 'react';"
  },
  {
    question: "Which hook is used to manage state in a functional component?",
    options: ["useEffect()", "useState()", "useRef()", "useProps()"],
    answer: "useState()"
  },
  {
    question: "What is a prop in React?",
    options: [
      "A built-in method",
      "An internal state",
      "A function",
      "A read-only input to components"
    ],
    answer: "A read-only input to components"
  },
  {
    question: "What is the virtual DOM in React?",
    options: [
      "A real copy of the browser DOM",
      "An in-memory representation of the UI",
      "A cloud-based DOM",
      "The mobile version of DOM"
    ],
    answer: "An in-memory representation of the UI"
  },
  {
    question: "Which lifecycle method is called after a component is rendered?",
    options: ["componentDidMount", "componentWillMount", "componentWillUpdate", "componentDestroyed"],
    answer: "componentDidMount"
  },
  {
    question: "How do you pass data from a parent to a child component?",
    options: ["Using state", "Using props", "Using events", "Using context"],
    answer: "Using props"
  },
  {
    question: "Which hook is used to run side effects in functional components?",
    options: ["useState()", "useEffect()", "useContext()", "useRef()"],
    answer: "useEffect()"
  },
  {
    question: "What does the `useEffect()` hook do?",
    options: [
      "Handles form submission",
      "Fetches data or runs side effects",
      "Sets state",
      "Renders components"
    ],
    answer: "Fetches data or runs side effects"
  },
  {
    question: "Which statement is true about React components?",
    options: [
      "Components can only be defined as functions",
      "They must always return JSX",
      "Components must have state",
      "Components can be either class or function-based"
    ],
    answer: "Components can be either class or function-based"
  },
  {
    question: "How do you conditionally render elements in JSX?",
    options: [
      "Using if-else blocks directly",
      "Using switch statements",
      "Using ternary operators or logical &&",
      "Using for-loops"
    ],
    answer: "Using ternary operators or logical &&"
  },
  {
    question: "What is the purpose of `key` prop in a list?",
    options: [
      "To identify unique elements and optimize rendering",
      "To style elements",
      "To store props",
      "To bind data"
    ],
    answer: "To identify unique elements and optimize rendering"
  },
  {
    question: "What is the context API used for?",
    options: [
      "Making HTTP requests",
      "Styling components",
      "Passing data deeply without props",
      "Managing local storage"
    ],
    answer: "Passing data deeply without props"
  },
  {
    question: "What is the correct command to create a new React project?",
    options: [
      "npx create-react-app myApp",
      "npm init react myApp",
      "npm install react myApp",
      "react-create-app myApp"
    ],
    answer: "npx create-react-app myApp"
  },
  {
    question: "What is the file extension for JSX?",
    options: [".js", ".jsx", ".html", ".react"],
    answer: ".jsx"
  },
  {
    question: "What does ReactDOM.render() do?",
    options: [
      "Compiles JSX",
      "Runs a React app in the terminal",
      "Renders a React element into the DOM",
      "Converts HTML to JSX"
    ],
    answer: "Renders a React element into the DOM"
  },
  {
    question: "Which of the following is a valid use of useState?",
    options: [
      "const [count, setCount] = useState(0);",
      "let count = useState(0);",
      "setState(0);",
      "const count = new State(0);"
    ],
    answer: "const [count, setCount] = useState(0);"
  }
],

  MySQL:[
    {
    question: "What is MySQL?",
    options: [
      "A programming language",
      "A relational database management system",
      "A type of operating system",
      "A web server"
    ],
    answer: "A relational database management system"
  },
  {
    question: "Which of the following is the default port number for MySQL?",
    options: ["3306", "8080", "1433", "1521"],
    answer: "3306"
  },
  {
    question: "Which storage engine in MySQL supports transactions?",
    options: ["MyISAM", "InnoDB", "CSV", "Memory"],
    answer: "InnoDB"
  },
  {
    question: "What is the command to view all databases in MySQL?",
    options: [
      "SHOW ALL DATABASES;",
      "VIEW DATABASES;",
      "SHOW DATABASES;",
      "DISPLAY DATABASES;"
    ],
    answer: "SHOW DATABASES;"
  },
  {
    question: "How do you switch to a specific database in MySQL?",
    options: ["USE database_name;", "OPEN database_name;", "SELECT database_name;", "CHANGE database_name;"],
    answer: "USE database_name;"
  },
  {
    question: "Which command is used to create a new user in MySQL?",
    options: [
      "CREATE NEW USER;",
      "ADD USER;",
      "CREATE USER 'username'@'host' IDENTIFIED BY 'password';",
      "NEW USER;"
    ],
    answer: "CREATE USER 'username'@'host' IDENTIFIED BY 'password';"
  },
  {
    question: "Which privilege allows a user to add, delete, or modify tables?",
    options: ["SELECT", "INSERT", "UPDATE", "ALTER"],
    answer: "ALTER"
  },
  {
    question: "How do you grant privileges to a user in MySQL?",
    options: [
      "GIVE PRIVILEGES TO user;",
      "GRANT ALL PRIVILEGES ON db.* TO 'user'@'host';",
      "SET PERMISSIONS;",
      "AUTHORIZE USER;"
    ],
    answer: "GRANT ALL PRIVILEGES ON db.* TO 'user'@'host';"
  },
  {
    question: "Which command is used to delete a user in MySQL?",
    options: [
      "DELETE USER;",
      "REMOVE USER;",
      "DROP USER 'username'@'host';",
      "ERASE USER;"
    ],
    answer: "DROP USER 'username'@'host';"
  },
  {
    question: "Which function in MySQL is used to get the current date and time?",
    options: ["GETDATE()", "SYSDATE()", "CURRENT_TIMESTAMP()", "NOW()"],
    answer: "NOW()"
  },
  {
    question: "Which MySQL clause is used to limit the number of rows returned?",
    options: ["LIMIT", "ROWNUM", "TOP", "MAX"],
    answer: "LIMIT"
  },
  {
    question: "How do you list all tables in the currently selected database?",
    options: ["SHOW TABLES;", "LIST TABLES;", "SELECT TABLES;", "VIEW TABLES;"],
    answer: "SHOW TABLES;"
  },
  {
    question: "Which command will delete a table named `students`?",
    options: [
      "REMOVE students;",
      "DROP TABLE students;",
      "DELETE TABLE students;",
      "ERASE students;"
    ],
    answer: "DROP TABLE students;"
  },
  {
    question: "Which function is used to return the number of rows in MySQL?",
    options: ["ROWCOUNT()", "COUNT()", "TOTALROWS()", "NUMROWS()"],
    answer: "COUNT()"
  },
  {
    question: "In MySQL, what does the AUTO_INCREMENT attribute do?",
    options: [
      "Automatically deletes duplicate values",
      "Increases value in a column automatically",
      "Inserts a fixed value",
      "None of the above"
    ],
    answer: "Increases value in a column automatically"
  },
  {
    question: "Which data type is suitable for storing large text in MySQL?",
    options: ["VARCHAR", "TEXT", "CHAR", "INT"],
    answer: "TEXT"
  },
  {
    question: "What does the `mysqldump` command do?",
    options: [
      "Restores a database",
      "Backs up a database",
      "Starts the MySQL server",
      "Deletes tables"
    ],
    answer: "Backs up a database"
  },
  {
    question: "Which keyword is used to ensure uniqueness in a column?",
    options: ["PRIMARY", "KEY", "UNIQUE", "NOT NULL"],
    answer: "UNIQUE"
  },
  {
    question: "Which clause is used to combine rows from two or more tables based on related columns?",
    options: ["JOIN", "MERGE", "GROUP", "COMBINE"],
    answer: "JOIN"
  },
  {
    question: "How do you change the password of a MySQL user?",
    options: [
      "SET PASSWORD FOR 'user'@'host' = PASSWORD('newpass');",
      "CHANGE PASSWORD;",
      "UPDATE PASSWORD;",
      "MODIFY USER 'user' PASSWORD 'newpass';"
    ],
    answer: "SET PASSWORD FOR 'user'@'host' = PASSWORD('newpass');"
  }
  ],
   NodeJs: [
{
    question: "What is Node.js?",
    options: [
      "A JavaScript library for frontend",
      "A programming language",
      "A runtime environment for executing JavaScript on the server",
      "A type of database"
    ],
    answer: "A runtime environment for executing JavaScript on the server"
  },
  {
    question: "Which engine does Node.js use to execute JavaScript?",
    options: ["SpiderMonkey", "JavaScriptCore", "V8", "Nashorn"],
    answer: "V8"
  },
  {
    question: "What is `npm`?",
    options: [
      "Node Program Manager",
      "Node Private Module",
      "Node Package Manager",
      "New Package Manager"
    ],
    answer: "Node Package Manager"
  },
  {
    question: "Which command is used to initialize a new Node.js project?",
    options: ["npm install", "npm start", "npm init", "node init"],
    answer: "npm init"
  },
  {
    question: "Which of the following is a built-in module in Node.js?",
    options: ["express", "http", "mongoose", "nodemon"],
    answer: "http"
  },
  {
    question: "What does `require()` do in Node.js?",
    options: [
      "Includes external modules",
      "Compiles the code",
      "Sends HTTP requests",
      "Executes bash commands"
    ],
    answer: "Includes external modules"
  },
  {
    question: "How do you start a Node.js server?",
    options: ["node start", "start server.js", "node server.js", "run server.js"],
    answer: "node server.js"
  },
  {
    question: "Which module in Node.js is used to work with the file system?",
    options: ["fs", "file", "os", "path"],
    answer: "fs"
  },
  {
    question: "Which keyword is used to handle exceptions in Node.js?",
    options: ["catch", "exception", "try...catch", "error"],
    answer: "try...catch"
  },
  {
    question: "What is the purpose of `module.exports` in Node.js?",
    options: [
      "To export functions/objects from a module",
      "To import modules",
      "To create a new module",
      "To install modules"
    ],
    answer: "To export functions/objects from a module"
  },
  {
    question: "Which Node.js method is used to read a file asynchronously?",
    options: [
      "fs.readFile()",
      "fs.read()",
      "fs.openFile()",
      "fs.getFile()"
    ],
    answer: "fs.readFile()"
  },
  {
    question: "What is middleware in Express.js?",
    options: [
      "A method to manage static files",
      "A function with access to req, res, and next",
      "A route handler",
      "A database connection"
    ],
    answer: "A function with access to req, res, and next"
  },
  {
    question: "Which statement is used to create a basic HTTP server?",
    options: [
      "http.createServer()",
      "express.createServer()",
      "server.create()",
      "app.listen()"
    ],
    answer: "http.createServer()"
  },
  {
    question: "What is the default file name Node.js looks for when starting?",
    options: ["main.js", "app.js", "index.js", "server.js"],
    answer: "index.js"
  },
  {
    question: "Which of the following best describes `EventEmitter` in Node.js?",
    options: [
      "A logging tool",
      "A module to create and handle custom events",
      "A function scheduler",
      "A file manager"
    ],
    answer: "A module to create and handle custom events"
  },
  {
    question: "Which method is used to listen for events in Node.js?",
    options: ["listen()", "on()", "emit()", "subscribe()"],
    answer: "on()"
  },
  {
    question: "What does the `process` object in Node.js represent?",
    options: [
      "The current file",
      "The system's memory",
      "The current Node.js process",
      "The event queue"
    ],
    answer: "The current Node.js process"
  },
  {
    question: "Which HTTP method is used to update data?",
    options: ["GET", "POST", "PUT", "DELETE"],
    answer: "PUT"
  },
  {
    question: "What is `nodemon` used for?",
    options: [
      "Deploying Node apps",
      "Monitoring file changes and restarting the server",
      "Creating databases",
      "Unit testing"
    ],
    answer: "Monitoring file changes and restarting the server"
  },
  {
    question: "Which Express method handles GET requests?",
    options: ["app.get()", "app.post()", "app.send()", "app.route()"],
    answer: "app.get()"
  }
  
],
MongoDB: [
  {
    question: "What is MongoDB?",
    options: [
      "A relational database",
      "A NoSQL database",
      "A front-end framework",
      "A programming language"
    ],
    answer: "A NoSQL database"
  },
  {
    question: "Which data format does MongoDB use to store documents?",
    options: ["XML", "CSV", "JSON", "BSON"],
    answer: "BSON"
  },
  {
    question: "What is the equivalent of a table in MongoDB?",
    options: ["Row", "Document", "Collection", "Schema"],
    answer: "Collection"
  },
  {
    question: "What is the primary key field in every MongoDB document?",
    options: ["_id", "id", "key", "mongo_id"],
    answer: "_id"
  },
  {
    question: "Which command is used to show all databases in MongoDB shell?",
    options: ["SHOW DATABASES", "LIST DB", "db.show()", "show dbs"],
    answer: "show dbs"
  },
  {
    question: "How do you select a database in MongoDB?",
    options: ["SELECT dbname", "USE dbname", "db.use(dbname)", "switch dbname"],
    answer: "USE dbname"
  },
  {
    question: "Which method is used to insert a single document in MongoDB?",
    options: ["insertOne()", "add()", "pushOne()", "create()"],
    answer: "insertOne()"
  },
  {
    question: "Which method is used to retrieve all documents from a collection?",
    options: ["getAll()", "findAll()", "fetch()", "find()"],
    answer: "find()"
  },
  {
    question: "Which operator is used to match documents that satisfy multiple conditions?",
    options: ["$and", "$or", "$match", "$cond"],
    answer: "$and"
  },
  {
    question: "How do you update one document in MongoDB?",
    options: ["updateOne()", "update()", "modifyOne()", "change()"],
    answer: "updateOne()"
  },
  {
    question: "Which method is used to delete a single document?",
    options: ["delete()", "removeOne()", "deleteOne()", "dropOne()"],
    answer: "deleteOne()"
  },
  {
    question: "What command is used to remove an entire collection?",
    options: ["remove()", "delete()", "drop()", "clear()"],
    answer: "drop()"
  },
  {
    question: "Which aggregation stage groups documents by a field?",
    options: ["$filter", "$match", "$group", "$sum"],
    answer: "$group"
  },
  {
    question: "Which command is used to view all collections in the current database?",
    options: ["show collections", "list collections", "db.collections()", "get collections"],
    answer: "show collections"
  },
  {
    question: "Which of the following is true about MongoDB?",
    options: [
      "It requires a fixed schema",
      "It stores data in tables",
      "It supports dynamic schema",
      "It uses SQL syntax"
    ],
    answer: "It supports dynamic schema"
  },
  {
    question: "How do you create an index on a field in MongoDB?",
    options: ["createIndex()", "addIndex()", "makeIndex()", "setIndex()"],
    answer: "createIndex()"
  },
  {
    question: "Which command is used to sort query results?",
    options: ["db.sort()", "find().order()", "find().sort()", "sort()"],
    answer: "find().sort()"
  },
  {
    question: "What does the `$set` operator do?",
    options: [
      "Deletes a field",
      "Replaces the document",
      "Updates the value of a field",
      "Finds a matching field"
    ],
    answer: "Updates the value of a field"
  },
  {
    question: "What type of database is MongoDB?",
    options: ["Document-oriented", "Key-value", "Relational", "Graph-based"],
    answer: "Document-oriented"
  },
  {
    question: "Which driver is used to connect MongoDB with Node.js?",
    options: ["mongoose", "mongojs", "mongo-node", "mongodb"],
    answer: "mongodb"
  }
]

  
};
