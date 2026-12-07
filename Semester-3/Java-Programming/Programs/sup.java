class Animal{
    public void sound(){
        System.out.println("Animal makes sound");
    }
}
class Dog extends Animal{
    @Override
    public void sound(){
        System.out.println("Dog barks");

    }
    public void parentSound(){
        super.sound();
    }
}
public class sup{
    public static void main(String[] args){
        Dog dog=new Dog();
        dog.sound();
        dog.parentSound();
    }
}