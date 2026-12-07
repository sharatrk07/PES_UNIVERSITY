import java.util.*;
public class LinkedListEx {
    public static void main(String[] args) {
        LinkedList<String> linkedList=new LinkedList<>();
        Scanner scanner=new Scanner(System.in);
        int choice;

        do { 
            System.out.println("\nMenu: ");
            System.out.println("1. Add element");
            System.out.println("2. Remove element");
            System.out.println("3. Display elements");
            System.out.println("4. Check if list contains an element");
            System.out.println("5. Get element by index");
            System.out.println("6. Exit");
            System.out.println("Enter your choice: ");
            choice=scanner.nextInt();
            scanner.nextLine();

            switch (choice){
                case 1:
                    System.out.println("Enter element to add: ");
                    String elementToAdd=scanner.nextLine();
                    linkedList.add(elementToAdd);
                    System.out.println("element added");
                    break;
                case 2:
                    System.out.println("Eneter element to remove: ");
                    String elementToRemove=scanner.nextLine();
                    if(linkedList.remove(elementToRemove)){
                        System.out.println("Element removed.");
                    } else{
                        System.out.println("Element not found.");
                    }
                    break;
                case 3:
                    System.out.println("Linked list element ");
                    for(String element: linkedList){
                        System.out.println(element);
                    }
                    break;
                case 4:
                    System.out.println("Element to check: ");
                    String elementToCheck=scanner.nextLine();
                    if(linkedList.contains(elementToCheck)){
                        System.out.println("Element is in the list.");
                    } else {
                        System.out.println("Element is not in the list.");
                    }
                    break;
                case 5:
                    System.out.println("Enter index: ");
                    int index=scanner.nextInt();
                    scanner.nextLine();
                    if(index>=0 && index <linkedList.size()){
                        System.out.println("Element at index " + index + ": " + linkedList.get(index));
                    } else {
                        System.out.println("Invalid index");
                    }
                    break;
                case 6:
                    System.out.println("Exiting....");
                    break;
                default:
                System.out.println("Invalid choice. Please try again.");
                break;
            }
        } while(choice!=6);
        scanner.close();
    }
}
