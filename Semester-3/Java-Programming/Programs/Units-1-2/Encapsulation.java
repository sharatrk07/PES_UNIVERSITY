class OuterClass{
	private static String message = "hello from Static Nested Class! ";

	static class StaticNestedClass
	{
		void showMessage()
		{
			System.out.println(message);
		}
	}
}

public class Encapsulation
{
	public static void main(String[] args)
	{
		OuterClass.StaticNestedClass nested =new OuterClass.StaticNestedClass();
		nested.showMessage();
	}
}
