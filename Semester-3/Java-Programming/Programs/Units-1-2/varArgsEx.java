public class varArgsEx{
	public static int sum(int ... numbers){
		int total = 0;
		for(int num: numbers){
			total += num;
		}
		return total;
	}
	
	public static void main(String[] args){
		System.out.println("Sum with no arguments: " + sum());
		System.out.println("Sum of 10, 20: " + sum(10, 20));
		System.out.println("Sum of 5, 10, 15, 20, 25: " + sum(5, 10, 15, 20, 25));				
	}
}
