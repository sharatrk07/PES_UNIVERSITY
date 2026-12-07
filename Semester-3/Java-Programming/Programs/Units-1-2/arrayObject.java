public class arrayObject {
	public static void main(String[] args) {
		int numbers[] = new int[5];
		System.out.println(numbers instanceof Object);
		System.out.println(numbers.getClass().getName());
		System.out.println(numbers.length);
	}
}