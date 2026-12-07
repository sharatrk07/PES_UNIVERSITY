interface Greeting{
	void sayHello();
}

public class Anonymous{
	public static void main(String[] args){
		Greeting greeting = new Greeting(){
			@Override
			public void sayHello(){
				System.out.println("Hello from Anonymous inner class!");
			}
		};
		greeting.sayHello(); //Call the method
	}
}
