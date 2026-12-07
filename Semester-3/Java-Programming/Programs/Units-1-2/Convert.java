public class Convert{
	public static void main(String[] args){
		double value = 123.45;
		Double wrapper = value;
		int intValue = wrapper.intValue();
		
		System.out.println("Double value: " + value);
		System.out.println("Converted to int" + intValue);
	}
}
