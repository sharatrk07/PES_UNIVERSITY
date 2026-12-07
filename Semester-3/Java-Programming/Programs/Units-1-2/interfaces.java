interface Animal
{
	void Animal{
		void sound();
		void eat();
	}

	class Dog implements Animal{
	@Override
	public void sound()
	{
		System.out.println("Dog barks");
	}

	@override
	public void eat(){
		System.out.println("Dog eats bones");
	}
}

public class Main{
	public static void main(String[] args){
		//Creating an object of Dog
		Animal myDog = new Dog();
		
		//Calling the methods
		myDog.sound();
		myDog.eat();
	}
}
