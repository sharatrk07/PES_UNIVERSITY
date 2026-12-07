abstract class Animal {
    abstract void makeSound();

    void sleep() {
        System.out.println("Zzz...");
    }
}

interface Pet {
    void play();
}

class Dog extends Animal implements Pet {
    @Override
    public void makeSound() {
        System.out.println("Dog barks");
    }

    @Override
    public void play() {
        System.out.println("Dog is playing");
    }
}

public class Abs2 {
    public static void main(String[] args) {
        Dog myDog = new Dog();
        myDog.sleep();
        myDog.play();
        myDog.makeSound();
    }
}