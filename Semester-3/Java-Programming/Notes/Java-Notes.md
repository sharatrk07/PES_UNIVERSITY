# CHAPTER ~ 1

## 1. Java Input Statements

```java
import java.util.Scanner;
public class InputStatements {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a byte value: ");
        byte b = sc.nextByte();
        System.out.print("Enter a short value: ");
        short s = sc.nextShort();
        System.out.print("Enter an int value: ");
        int i = sc.nextInt();
        System.out.print("Enter a float value: ");
        float f = sc.nextFloat();
        System.out.print("Enter a char value: ");
        char c = sc.next().charAt(0);
        System.out.print("Enter a boolean value: ");
        boolean bool = sc.nextBoolean();
        System.out.print("Enter a double value: ");
        double d = sc.nextDouble();
        System.out.print("Enter a long value: ");
        long l = sc.nextLong();
        
        System.out.println("Values: " + b + ", " + s + ", " + i + ", " + f + ", " + c + ", " + bool + ", " + d + ", " + l);
        sc.close();
    }
}
````

## 2. Conditional Statements (if, if-else, switch)

```java
public class ConditionalStatements {
    public static void main(String[] args) {
        int x = 10;
        if (x > 5) {
            System.out.println("x is greater than 5");
        }
        
        if (x % 2 == 0) {
            System.out.println("x is even");
        } else {
            System.out.println("x is odd");
        }
        
        int day = 3;
        switch(day) {
            case 1:
                System.out.println("Monday");
                break;
            case 2:
                System.out.println("Tuesday");
                break;
            case 3:
                System.out.println("Wednesday");
                break;
            default:
                System.out.println("Other day");
        }
    }
}
```

## 3. Iterative Statements (for, while, do-while)

```java
public class IterativeStatements {
    public static void main(String[] args) {
        // For loop
        System.out.println("For loop:");
        for (int i = 0; i < 5; i++) {
            System.out.print(i + " ");
        }
        System.out.println();
        
        // While loop
        System.out.println("While loop:");
        int j = 0;
        while (j < 5) {
            System.out.print(j + " ");
            j++;
        }
        System.out.println();
        
        // Do-while loop
        System.out.println("Do-while loop:");
        int k = 0;
        do {
            System.out.print(k + " ");
            k++;
        } while (k < 5);
        System.out.println();
    }
}
```

## 4. Java Arrays (1D, 2D)

```java
public class ArraysDemo {
    public static void main(String[] args) {
    
        // 1D array
        int[] oneD = {1, 2, 3, 4, 5};
        System.out.println("1D Array:");
        for (int num : oneD) {
            System.out.print(num + " ");
        }
        System.out.println();
        
        // 2D array
        int[][] twoD = {
            {1, 2, 3},
            {4, 5, 6}
        };
        System.out.println("2D Array:");
        for (int i = 0; i < twoD.length; i++) {
            for (int j = 0; j < twoD[i].length; j++) {
                System.out.print(twoD[i][j] + " ");
            }
            System.out.println();
        }
    }
}
```

## 5. Java Strings Operations

```java
public class StringsDemo {
    public static void main(String[] args) {
        String str1 = "Hello";
        String str2 = "World";
        
        // Concatenation
        String concatenated = str1 + " " + str2;
        System.out.println("Concatenated: " + concatenated);
        
        // Length
        System.out.println("Length: " + str1.length());
        
        // charAt
        System.out.println("Char at index 1: " + str1.charAt(1));
        
        // Substring
        System.out.println("Substring (1,4): " + str1.substring(1, 4));
        
        // equals and equalsIgnoreCase
        System.out.println("Equals: " + str1.equals("hello"));
        System.out.println("Equals Ignore Case: " + str1.equalsIgnoreCase("hello"));
        
        // compareTo
        System.out.println("CompareTo: " + str1.compareTo(str2));
        
        // contains
        System.out.println("Contains 'ell': " + str1.contains("ell"));
        
        // replace
        System.out.println("Replace 'l' with 'p': " + str1.replace('l', 'p'));
        
        // split
        String[] splitArray = concatenated.split(" ");
        System.out.println("Split:");
        for (String word : splitArray) {
            System.out.println(word);
        }
    }
}
```

## 6. Command Line Arguments

```java
public class CommandLineArgs {
    public static void main(String[] args) {
        System.out.println("Number of arguments: " + args.length);
        
        for (int i = 0; i < args.length; i++) {
            System.out.println("Arg " + i + ": " + args[i]);
        }
    }
}
```

## 7. Java Methods (Access Methods & Overloading)

```java
public class MethodsDemo {
    // Public method
    public int add(int a, int b) {
        return a + b;
    }
    
    // Private method
    private int multiply(int a, int b) {
        return a * b;
    }
    
    // Method Overloading
    public int add(int a, int b, int c) {
        return a + b + c;
    }
    
    public static void main(String[] args) {
        MethodsDemo obj = new MethodsDemo();
        
        System.out.println("add(2,3): " + obj.add(2, 3));
        System.out.println("add(2,3,4): " + obj.add(2, 3, 4));
        System.out.println("multiply(2,3): " + obj.multiply(2, 3));
    }
}
```

## 8. Java Constructors (Default, Parameterized, Overloading, Constructor Chaining)

```java
public class ConstructorsDemo {
    String name;
    int age;
    
    // Default constructor (calls parameterized constructor)
    public ConstructorsDemo() {
        this("Unknown", 0);
    }
    
    // Parameterized constructor
    public ConstructorsDemo(String name, int age) {
        this.name = name;
        this.age = age;
    }
    
    // Constructor Overloading
    public ConstructorsDemo(String name) {
        this(name, 18);
    }
    
    public void display() {
        System.out.println("Name: " + name + ", Age: " + age);
    }
    
    public static void main(String[] args) {
        ConstructorsDemo obj1 = new ConstructorsDemo();
        ConstructorsDemo obj2 = new ConstructorsDemo("Alice");
        ConstructorsDemo obj3 = new ConstructorsDemo("Bob", 25);
        
        obj1.display();
        obj2.display();
        obj3.display();
    }
}
```

## 9. Java Static and Instance Blocks

```java
public class StaticInstanceBlocks {
    static {
        System.out.println("Static block executed.");
    }
    
    {
        System.out.println("Instance block executed.");
    }
    
    public StaticInstanceBlocks() {
        System.out.println("Constructor executed.");
    }
    
    public static void main(String[] args) {
        new StaticInstanceBlocks();
        new StaticInstanceBlocks();
    }
}
```

## 10. Nameless / Anonymous Object

```java
public class AnonymousObjectDemo {
    public void display() {
        System.out.println("Anonymous object method call.");
    }
    
    public static void main(String[] args) {
        new AnonymousObjectDemo().display();
    }
}
```

## 11. Special For Loop & VarArgs Method

```java
public class VarArgsDemo {
    public static int sum(int... numbers) {
        int total = 0;
        
        for (int n : numbers) {
            total += n;
        }
        return total;
    }
    
    public static void main(String[] args) {
        System.out.println("Sum: " + sum(1, 2, 3, 4, 5));
    }
}
```

## 12. Inheritance (Single Inheritance)

```java
// Single Inheritance Example
class Parent {
    public void show() {
        System.out.println("Parent method");
    }
}

class Child extends Parent {
    public void display() {
        System.out.println("Child method");
    }
}

public class SingleInheritanceDemo {
    public static void main(String[] args) {
        Child c = new Child();
        c.show();
        c.display();
    }
}
```

## 13. Interfaces (Multiple Inheritance via Interfaces)

```java
interface InterfaceA {
    void methodA();
}

interface InterfaceB {
    void methodB();
}

class InterfaceImpl implements InterfaceA, InterfaceB {
    public void methodA() {
        System.out.println("Method A implementation");
    }
    
    public void methodB() {
        System.out.println("Method B implementation");
    }
}

public class InterfaceDemo {
    public static void main(String[] args) {
        InterfaceImpl obj = new InterfaceImpl();
        obj.methodA();
        obj.methodB();
    }
}
```

## 14. Abstract Class and Interface

```java
abstract class Animal {
    abstract void makeSound();
    public void sleep() {
        System.out.println("Sleeping...");
    }
}

class Dog extends Animal {
    void makeSound() {
        System.out.println("Bark");
    }
}

interface Vehicle {
    void drive();
}

class Car implements Vehicle {
    public void drive() {
        System.out.println("Driving car");
    }
}

public class AbstractInterfaceDemo {
    public static void main(String[] args) {
        Animal animal = new Dog();
        animal.makeSound();
        animal.sleep();
        
        Vehicle car = new Car();
        car.drive();
    }
}
```

## 15. Polymorphism (Runtime Polymorphism / Method Overriding)

```java
class Animal {
    public void sound() {
        System.out.println("Animal sound");
    }
}

class Cat extends Animal {
    @Override
    public void sound() {
        System.out.println("Meow");
    }
}

class Dog extends Animal {
    @Override
    public void sound() {
        System.out.println("Bark");
    }
}

public class PolymorphismDemo {
    public static void main(String[] args) {
        Animal a;
        a = new Cat();
        a.sound();
        
        a = new Dog();
        a.sound();
    }
}
```

## 16. Wrapper Class: Autoboxing and Unboxing

```java
public class WrapperDemo {
    public static void main(String[] args) {
        // Autoboxing
        Integer intObj = 100;       // primitive int to Integer
        Double doubleObj = 10.5;      // primitive double to Double
        
        // Unboxing
        int num = intObj;
        double d = doubleObj;
        
        System.out.println("Integer object: " + intObj);
        System.out.println("Unboxed int: " + num);
        System.out.println("Double object: " + doubleObj);
        System.out.println("Unboxed double: " + d);
    }
}
```


---


---

# CHAPTER ~ 2


