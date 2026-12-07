# Python and Flask

Python programming, organised by syllabus unit, ending with web development in Flask.

| Folder | Topics |
|---|---|
| [Unit-1-Python-Basics](Unit-1-Python-Basics) | Data collections, lists, dictionaries, scope, packing/unpacking, `*args`/`**kwargs`, lambdas, recursion, `random`; graded and ungraded programs with test cases |
| [Unit-2-OOP](Unit-2-OOP) | Classes, encapsulation, inheritance, composition, aggregation, class/static methods, method overloading |
| [Unit-3-Files-Errors-Data-Formats](Unit-3-Files-Errors-Data-Formats) | File I/O, CSV, JSON, XML (ElementTree, BeautifulSoup), pickling, error handling and custom exceptions, modules and packages |
| [Unit-4-Flask](Unit-4-Flask) | Flask apps: routing, templates and inheritance, static files, links, forms, flash messages, custom errors, Bootstrap, Flask-Moment, SQLAlchemy (basic, CRUD, relationships) |
| [Flask-Practice](Flask-Practice) | My own practice versions of the Unit 4 demos |
| [Flask-Notes-HTML](Flask-Notes-HTML) | Lecture notebooks exported to HTML |
| [Python-Notebooks](Python-Notebooks) | Chapter-wise Python practice notebooks |
| [Mini-Project-Calculator](Mini-Project-Calculator) | Calculator with an HTML front end |

## Running a Flask demo
```bash
pip install flask flask-sqlalchemy flask-wtf flask-bootstrap flask-moment
cd "Unit-4-Flask/Flask-Forms"
jupyter notebook   # most demos are notebooks that start the Flask app
```
SQLite `instance/*.db` files are generated at runtime and are git-ignored.
