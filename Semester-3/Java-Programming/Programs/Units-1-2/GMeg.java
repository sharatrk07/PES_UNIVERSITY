public class GMeg {
	public static <T> void printArray(T[] array)
	{
		for(T element:array)
			System.out.println(element);
	}
	
	public static void main(String [] args) {
		Integer [] intArray = {1,2,3,4};
		printArray(intArray);
		String[] stringArray = {"Apple","Banana","Cherry"};
		printArray(stringArray);
		Double[] doubleArray = {1.1,2.2,3.3};
		printArray(doubleArray);
	}
}
