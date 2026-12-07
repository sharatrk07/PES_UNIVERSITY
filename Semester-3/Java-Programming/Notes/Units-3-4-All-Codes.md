
# CHAPTER ~ 3

## 1. Class.forName()

``` java
public class Katti {
    static {
        System.out.println("Katti class loaded");
    }

    public static void main(String[] args) {
        try {
            Class.forName("Katti");
        } catch (ClassNotFoundException e) {
            e.printStackTrace();
        }
    }
}
```

## 2. JDBC Connection

``` java
package sqliteexample;

import java.sql.*;

public class SQLiteExample {
    public static void main(String[] args) {
        String url = "jdbc:sqlite:c:/Sample.db";

        try {
            Connection conn = DriverManager.getConnection(url);
            System.out.println("Connection to SQLite is established");
        } catch (Exception ex) {
            System.out.println("Class Not Found");
        }
    }
}
```

## 3. Accessing Data from ResultSet

``` java
import java.sql.*;

public class JDBCExample {
    public static void main(String[] args) {
        String url = "jdbc:sqlite:your_database.db";
        String user = "your_username";
        String pwd = "your_password";

        try {
            Connection conn = DriverManager.getConnection(url, user, pwd);
            System.out.println("Connection to SQLite established");

            Statement st = conn.createStatement();
            ResultSet rs = st.executeQuery("SELECT * FROM students");

            while (rs.next()) {
                int srn = rs.getInt("srn");
                String username = rs.getString(2);
                String email = rs.getString("email");

                System.out.println("SRN: " + srn);
                System.out.println("Name: " + username);
                System.out.println("Email: " + email);
            }

            rs.close();
            st.close();
            conn.close();
        } catch (SQLException ex) {
            System.out.println("Class Not Found");
        }
    }
}
```

## 4. Queries

``` java
import java.sql.*;

public class DatabaseExample {
    public static void main(String[] args) {
        try {
            Class.forName("org.h2.Driver");
            Connection con = DriverManager.getConnection("jdbc:h2:mem:test", "sa", "");
            
            Statement st = con.createStatement();
            st.execute("CREATE TABLE Movies (id INT, title VARCHAR(100), lead VARCHAR(100), actress VARCHAR(100))");
            st.executeUpdate("INSERT INTO Movies VALUES (1, 'Inception', 'Leonardo', 'Elliot')");
            st.execute("INSERT INTO Movies VALUES (2, 'Interstellar', 'Matthew', 'Anne')");
            
            ResultSet rs = st.executeQuery("SELECT * FROM Movies");
            while (rs.next()) {
                System.out.println(rs.getInt("id") + " " + rs.getString("title") + " " + rs.getString("lead") + " " + rs.getString("actress"));
            }
            
            String psQuery = "INSERT INTO Movies VALUES (?, ?, ?, ?)";
            PreparedStatement ps = con.prepareStatement(psQuery);
            ps.setInt(1, 3);
            ps.setString(2, "Bahubali");
            ps.setString(3, "Prabhas");
            ps.setString(4, "Anushka");
            ps.executeUpdate();
            
            ResultSet rs2 = st.executeQuery("SELECT * FROM Movies");
            while (rs2.next()) {
                System.out.println(rs2.getInt("id") + " " + rs2.getString("title") + " " + rs2.getString("lead") + " " + rs2.getString("actress"));
            }
            
            rs.close();
            rs2.close();
            ps.close();
            st.close();
            con.close();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
```


## 5. Stored Procedure / Callable Statements

``` java
import java.sql.*;

public class StoredProcedureExample {
    public static void main(String[] args) {
        try {
            Class.forName("com.mysql.cj.jdbc.Driver");
            Connection con = DriverManager.getConnection("jdbc:mysql://localhost:3306/testdb", "root", "password");
            Statement stmt = con.createStatement();
            stmt.execute("DROP TABLE IF EXISTS employees");
            stmt.execute("CREATE TABLE employees (id INT PRIMARY KEY, name VARCHAR(100))");
            stmt.executeUpdate("INSERT INTO employees VALUES (101, 'John Doe')");
            stmt.execute("DROP PROCEDURE IF EXISTS GetEmployeeName");
            stmt.execute("CREATE PROCEDURE GetEmployeeName(IN empID INT, OUT empName VARCHAR(100)) BEGIN SELECT name INTO empName FROM employees WHERE id = empID; END");
            CallableStatement cs = con.prepareCall("{call GetEmployeeName(?, ?)}");
            cs.setInt(1, 101);
            cs.registerOutParameter(2, Types.VARCHAR);
            cs.execute();
            System.out.println("Employee Name: " + cs.getString(2));
            cs.close();
            stmt.close();
            con.close();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
```

## 6. EXPERIENTIAL LEARNING ~ Library Management System (Optional)

``` java
import java.sql.*;

public class LibraryManagementSystem {
    public static void main(String[] args) {
        try {
            Class.forName("org.h2.Driver");
            Connection con = DriverManager.getConnection("jdbc:h2:mem:librarydb", "sa", "");
            Statement stmt = con.createStatement();
            stmt.execute("CREATE TABLE Books (book_id INT PRIMARY KEY, title VARCHAR(255), author VARCHAR(255))");
            stmt.execute("CREATE TABLE Members (member_id INT PRIMARY KEY, name VARCHAR(255))");
            stmt.execute("CREATE TABLE Transactions (transaction_id INT PRIMARY KEY, book_id INT, member_id INT, borrow_date DATE, status VARCHAR(20))");
            
            PreparedStatement psBook = con.prepareStatement("INSERT INTO Books VALUES (?, ?, ?)");
            psBook.setInt(1, 1);
            psBook.setString(2, "Book Title");
            psBook.setString(3, "Author Name");
            psBook.executeUpdate();
            psBook.close();
            
            PreparedStatement psMember = con.prepareStatement("INSERT INTO Members VALUES (?, ?)");
            psMember.setInt(1, 1);
            psMember.setString(2, "John Doe");
            psMember.executeUpdate();
            psMember.close();
            
            PreparedStatement psTrans = con.prepareStatement("INSERT INTO Transactions VALUES (?, ?, ?, ?, ?)");
            psTrans.setInt(1, 1);
            psTrans.setInt(2, 1);
            psTrans.setInt(3, 1);
            psTrans.setDate(4, Date.valueOf("2023-02-15"));
            psTrans.setString(5, "borrowed");
            psTrans.executeUpdate();
            psTrans.close();
            
            ResultSet rs = stmt.executeQuery("SELECT t.transaction_id, b.title, m.name, t.borrow_date, t.status FROM Transactions t JOIN Books b ON t.book_id = b.book_id JOIN Members m ON t.member_id = m.member_id");
            while(rs.next()){
                System.out.println(rs.getInt(1) + " " + rs.getString(2) + " " + rs.getString(3) + " " + rs.getDate(4) + " " + rs.getString(5));
            }
            rs.close();
            stmt.close();
            con.close();
        } catch(Exception e) {
            e.printStackTrace();
        }
    }
}
```

## 7. JSP Scripting Elements

``` html
<html>
<body>
<!-- Declarative Tag -->
<%! int data = 50; %>

<!-- Expression Tag -->
<%= "Value of the variable is: " + data %>

<!-- Scriptlet Tag -->
<% out.print("welcome to jsp"); %>

<form action="welcome.jsp">
    <input type="text" name="uname">
    <input type="submit" value="go">
</form>

<!-- Expression Tag -->
<%= "Welcome " + request.getParameter("uname") %>
</body>
</html>
```

## 8.  Java - MongoDB Connectivity

``` java
import com.mongodb.MongoClient;
import com.mongodb.client.MongoCollection;
import com.mongodb.client.MongoDatabase;
import com.mongodb.client.FindIterable;
import org.bson.Document;

public class MongoDBConnection {
    public static void main(String[] args) {
        MongoClient mongoClient = new MongoClient("localhost", 27017);
        MongoDatabase database = mongoClient.getDatabase("Sem3");

        MongoCollection<Document> collection = database.getCollection("testCollection");
        
        if (collection == null) {
            database.createCollection("testCollection");
            collection = database.getCollection("testCollection");
        }

        Document doc1 = new Document("name", "Alice")
                .append("age", 25)
                .append("city", "Bangalore");

        Document doc2 = new Document("name", "Bob")
                .append("age", 30)
                .append("city", "Mumbai");

        collection.insertOne(doc1);
        collection.insertOne(doc2);

        FindIterable<Document> documents = collection.find();
        System.out.println("Documents in the collection:");
        
        for (Document doc : documents) {
            System.out.println(doc.toJson());
        }

        mongoClient.close();
    }
}
```


---

---

# CHAPTER ~ 4

## 1.  JavaBeans

``` java
import java.io.Serializable;  

public class Person implements Serializable {  
    private String firstName;  
    private String lastName;  
    private int age;  

    // Default constructor  
    public Person() {}  

    // Constructor with Parameters  
    public Person(String firstName, String lastName, int age) {  
        this.firstName = firstName;  
        this.lastName = lastName;  
        this.age = age;  
    }  

    // Getter Methods  
    public String getFirstName() {  
        return firstName;  
    }  

    public String getLastName() {  
        return lastName;  
    }  

    public int getAge() {  
        return age;  
    }  

    // Setter Methods  
    public void setFirstName(String firstName) {  
        this.firstName = firstName;  
    }  

    public void setLastName(String lastName) {  
        this.lastName = lastName;  
    }  

    public void setAge(int age) {  
        this.age = age;  
    }  
}  

public class Main {  
    public static void main(String[] args) {  
        Person person = new Person("Santosh", "Katti", 25);  
        System.out.println("First Name: " + person.getFirstName());  
        person.setAge(30);  
        System.out.println("Age: " + person.getAge());  
    }  
}  
```

## 2. POJO Class

``` java
public class Person {  
    private String name;  
    private int age;  

    public Person() {}  

    public Person(String name, int age) {  
        this.name = name;  
        this.age = age;  
    }  

    public String getName() {  
        return name;  
    }  

    public int getAge() {  
        return age;  
    }  

    public void setName(String name) {  
        this.name = name;  
    }  

    public void setAge(int age) {  
        this.age = age;  
    }  

    public static void main(String[] args) {  
        Person person = new Person("Santosh", 30);  
        System.out.println("Name: " + person.getName());  
        System.out.println("Age: " + person.getAge());  
    }  
}  
```

## 3. Bean Introspection

``` java
import java.beans.*;  

public class Person {  
    private String name;  
    private int age;  

    public Person() {}  

    public Person(String name, int age) {  
        this.name = name;  
        this.age = age;  
    }  

    public String getName() {  
        return name;  
    }  

    public int getAge() {  
        return age;  
    }  

    public void setName(String name) {  
        this.name = name;  
    }  

    public void setAge(int age) {  
        this.age = age;  
    }  

    public static class BeanIntrospection {  
        public static void main(String[] args) throws IntrospectionException {  
            BeanInfo info = Introspector.getBeanInfo(Person.class);  
            PropertyDescriptor[] properties = info.getPropertyDescriptors();  

            for (PropertyDescriptor pd : properties) {  
                System.out.println("Property Name: " + pd.getName());  
            }  
        }  
    }  
}  
```

## 4. Reflection API

``` java
class Person {
    private String name;
    private int age;

    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }
}

public class ReflectionExample {
    public static void main(String[] args) throws Exception {
        Class<?> personClass = Class.forName("Person");
        java.lang.reflect.Constructor<?> constructor = personClass.getConstructor(String.class, int.class);
        Object person = constructor.newInstance("Santosh", 30);
        java.lang.reflect.Method setNameMethod = personClass.getMethod("setName", String.class);
        setNameMethod.invoke(person, "Jane Doe");
        java.lang.reflect.Method getNameMethod = personClass.getMethod("getName");
        String name = (String) getNameMethod.invoke(person);
        System.out.println("Name: " + name);
    }
}
```

## 5. Singleton

``` java
import java.io.Serializable;  

public class SingletonBean implements Serializable {  
    private static volatile SingletonBean instance = null;  

    private SingletonBean() {}  

    public static SingletonBean getInstance() {  
        if (instance == null) {  
            synchronized (SingletonBean.class) {  
                if (instance == null) {  
                    instance = new SingletonBean();  
                }  
            }  
        }  
        return instance;  
    }  
}  
```

## 6.  Factory Pattern

``` java
public class Person {       
    private String name;       
    private int age;        

    public Person() {}        

    public Person(String name, int age) {           
        this.name = name;           
        this.age = age;       
    }        

    public String getName() {           
        return name;       
    }        

    public int getAge() {           
        return age;       
    }        

    public void setName(String name) {           
        this.name = name;       
    }        

    public void setAge(int age) {           
        this.age = age;       
    }    

    @Override    
    public String toString() {       
        return "Person{name ='" + name + "', age =" + age + "}";    
    } 
}  

// Factory Pattern
public class PersonFactory {     
    public static Person createPerson() {         
        return new Person();     
    }      

    public static Person createPerson(String name, int age) {         
        return new Person(name, age);     
    } 
}  

public class Main {     
    public static void main(String[] args) {         
        // Create a person using factory method without parameters         
        Person a = PersonFactory.createPerson();         
        a.setName("Sharat");         
        a.setAge(22);         
        System.out.println("Default Person: " + a);          

        // Create a person using factory method with parameters         
        Person b = PersonFactory.createPerson("Bob", 25);         
        System.out.println("Default Person: " + b);     
    } 
}  
```

## 7. JavaBean: Indexed properties

``` java
public class Student {     
    private String[] courses;      

    public String getCourse(int index) {         
        if (index >= 0 && index < courses.length) {             
            return courses[index];         
        }         
        return null;     
    }      

    public void setCourse(int index, String course) {         
        if (index >= 0 && index < courses.length) {             
            courses[index] = course;         
        }     
    }      

    public String[] getCourses() {         
        return courses;     
    }      

    public void setCourses(String[] courses) {         
        this.courses = courses;     
    } 
}
```

## 8.  Bean Persistence

``` java
// Step 1: Define the JavaBean
import java.io.Serializable; 

public class Person implements Serializable {            
    private String name;            
    private int age;              
    
    public Person() {}              
    
    public Person(String name, int age) {                    
        this.name = name;                    
        this.age = age;            
    }              
    
    public String getName() {                    
        return name;            
    }              
    
    public int getAge() {                    
        return age;            
    }              
    
    public void setName(String name) {                    
        this.name = name;            
    }              
    
    public void setAge(int age) {                    
        this.age = age;            
    }          
    
    @Override         
    public String toString() {                
        return "Person{name ='" + name + "', age =" + age + "}";         
    }  
}

// Step 2: Serialize the JavaBean

import java.io.FileOutputStream; 
import java.io.IOException; 
import java.io.ObjectOutputStream;  

public class SerializePerson {     
    public static void main(String[] args) {         
        Person person = new Person("Tom", 30);          
        
        try (FileOutputStream fos = new FileOutputStream("person.ser");              
             ObjectOutputStream oos = new ObjectOutputStream(fos)) {              
            oos.writeObject(person);             
            System.out.println("Person object serialized: " + person);          
        } catch (IOException e) {             
            e.printStackTrace();         
        }     
    } 
}

// Step 3: Deserialize the JavaBean

import java.io.FileInputStream; 
import java.io.IOException; 
import java.io.ObjectInputStream;  

public class DeserializePerson {     
    public static void main(String[] args) {         
        try (FileInputStream fis = new FileInputStream("person.ser");              
             ObjectInputStream ois = new ObjectInputStream(fis)) {              
            Person person = (Person) ois.readObject();             
            System.out.println("Person object deserialized: " + person);          
        } catch (IOException | ClassNotFoundException e) {             
            e.printStackTrace();         
        }     
    } 
}
```

## 9. Hibernate Inheritance Mapping:

### 9.1. Single Table Inheritance

``` java
import javax.persistence.*;

@Entity
@Inheritance(strategy = InheritanceType.SINGLE_TABLE)
@DiscriminatorColumn(name = "employee_type", discriminatorType = DiscriminatorType.STRING)
abstract class EmployeeSingle {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;
    String name;
}

@Entity
@DiscriminatorValue("RegularEmployee")
class RegularEmployeeSingle extends EmployeeSingle {
    double salary;
}

@Entity
@DiscriminatorValue("ContractEmployee")
class ContractEmployeeSingle extends EmployeeSingle {
    double hourlyRate;
}
```

### 9.2. Table per Class Inheritance

``` java
import javax.persistence.*;

@Entity
@Inheritance(strategy = InheritanceType.TABLE_PER_CLASS)
abstract class EmployeeTPC {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;
    String name;
}

@Entity
class RegularEmployeeTPC extends EmployeeTPC {
    double salary;
}

@Entity
class ContractEmployeeTPC extends EmployeeTPC {
    double hourlyRate;
}
```

### 9.3. Joined Table Inheritance

``` java
import javax.persistence.*;

@Entity
@Inheritance(strategy = InheritanceType.JOINED)
abstract class EmployeeJoined {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;
    String name;
}

@Entity
class RegularEmployeeJoined extends EmployeeJoined {
    double salary;
}

@Entity
class ContractEmployeeJoined extends EmployeeJoined {
    double hourlyRate;
}
```
