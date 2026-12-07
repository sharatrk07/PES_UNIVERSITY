class Animal{
	void eat(){
		System.out.println("This animal eats food");
	}
}

class Mammal extends Animal{
	void walks(){
		System.out.println("Mammals walk on land");
	}
}

class Cat extends Mammal {
	void meow(){
		System.out.println("The cat meows");
	}
}

public class multiLevelINheritance {
	public static void main(String [] args){
		Cat myCat = new Cat();
		myCat.eat();
		myCat.walks();
		myCat.meow();
	}
}
