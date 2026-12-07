class Vehicle{
	void start()
	{
		System.out.println("The vehicle starts.");
	}
}
class Car extends Vehicle {
	@Override
	void start()
	{
		super.start();
		System.out.println("The car starts with a key.");
	}		
}
public class Test{
	public static void main(String[] args){
		Car car = new Car();
		car.start();
	}
}
