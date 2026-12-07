class Animal{
    //Method in parent class
    public void sound(){
        System.out.println("Animal makes sound");
    }
}
class Dog extends Animal{
    //Overriding method in child class
    @Override
    public void sound(){
        System.out.println("Dog barks");
    }
}

class BullDog extends Dog{
    public void sound(){
        System.out.println("This is my favorite dog");
    }
}
public class Metover{
    public static void main(String[] args){
        //Animal animal=new Dog();
        //Animal animal=new Animal();
        Animal animal=new BullDog();
        animal.sound();  //Calls Dog's sound method due to overriding
    }
}