import java.util.Scanner;
import java.util.Stack;
import java.util.EmptyStackException;
public class MenuBasedStack {
    public static void main(String[] args) {
        Stack<Integer> stack=new Stack<>();
        Scanner scanner=new Scanner(System.in);
        int choice;
        int element;
        do {
            System.out.println("\nMenu");
            System.out.println("1. Push element");
            System.out.println("2. Pop element");
            System.out.println("3. Peek at top element");
            System.out.println("4. Check if stack is empty");
            System.out.println("5. Search for an element");
            System.out.println("6. Display stack");
            System.out.println("7. Exit");
            choice=scanner.nextInt();

            switch (choice){
                case 1:
                    System.out.println("Enter element to push: ");
                    element=scanner.nextInt();
                    stack.push(element);
                    System.out.println("Element pushed.");
                    break;
                case 2:
                    try {
                        element=stack.pop();
                        System.out.println("Popped element: " + element);
                    } catch (EmptyStackException e) {
                        System.out.println("Stack is empty. Cannot pop element.");
                    }
                    break;
                case 3:
                    try {
                        element=stack.peek();
                    } catch (EmptyStackException e) {
                        System.out.println("Stack is empty. Cannot peek element.");
                    }
                    break;
                case 4:
                    if(stack.empty()){
                        System.out.println("Stack is empty.");
                    } else{
                        System.out.println("Stack is not empty");
                    }
                    break;
                case 5:
                    System.out.println("Enter element to search: ");
                    element=scanner.nextInt();
                    int position=stack.search(element);
                    if(position==-1){
                        System.out.println("Element not found in stack.");
                    } else {
                        System.out.println("Element found at position: " + position);
                    }
                    break;
                case 6:
                    System.out.println("Stack elements: "+ stack);
                    break;
                case 7:
                    System.out.println("Exiting...");
                    break;
                default:
                    System.out.println("Invalid");
            }
        } while(choice !=7);
        scanner.close();
    }
}
