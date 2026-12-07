public class MethodExample{
	public static void main(String[] args){
		printWrapper(10); // Autoboxing : int to integer

		int result = add(15, Integer.valueOf(20)); //Unboxing during addition
		System.out.println("Result: " + result);
	}
	
	public static void printWrapper(Integer number){
		System.out.println("Wrapper: "+ number);}
	public static int add(int a, int b){
		return a + b;

	}
}
