abstract class Animal{
//abstract method
    abstract void makeSound();
//Concrete method
    void sleep(){
        System.out.println("Sleeping...");
    }
}
//Subclass
class Dog extends Animal{
//Implementing the abstract method
    void makeSound(){
        System.out.println("Barking");
    }
}
public class Abs1{
    public static void main(String[] args){
        Dog myDog=new Dog();
        //Animal a=new Animal();     abstract class cannot instantiated.
        myDog.makeSound();
        myDog.sleep();
    }
}