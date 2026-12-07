public class ArrayASObject{
	public static void main(String[] args){
		ArrayASObject obj = new ArrayASObject();
		
		Class<?> objClass = obj.getClass();
		String className = objClass.getName();
		System.out.println("Class name: " + className);

		System.out.println(obj.getClass().getName());
	}
}
