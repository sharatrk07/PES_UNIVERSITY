import java.util.Stack;

public class StackExample {
	public static void main(String [] args) {
		Stack<String> stack = new Stack<>();
		
		stack.push("Apple");
		stack.push("Banana");
		stack.push("Cherry");
		System.out.println("Stack after pushes:" +stack);
		
		String topElement = stack.peek();
		System.out.println("Top element:" +topElement);
		String removedElement = stack.pop();
		System.out.println("Removed element:" +removedElement);
		System.out.println("Stack after pop:" +stack);
		
		System.out.println("Is the stack empty?: " +stack.isEmpty());
	}
}