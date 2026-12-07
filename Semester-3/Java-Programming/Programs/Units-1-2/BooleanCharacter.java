public class BooleanCharacter{
	public static void main(String[] args){
		Boolean isTrue = true;
		Character letter = 'A';
		
		boolean primitiveBool = isTrue;
		char primitiveChar = letter;
		
		System.out.println("Boolean Wrapper: " + isTrue);
		System.out.println("Boolean Primitive: " + primitiveBool);
		System.out.println("Character Wrapper: " + letter);
		System.out.println("Character Primitive: " + primitiveChar);
	}
}
