import java.util.LinkedList;
import java.util.Queue;
import java.util.Scanner;
public class MenueBasedQueue {
    public static void main(String[] args){
        Queue<Integer> queue=new LinkedList<>();
        Scanner scanner=new Scanner(System.in);
        int choice;
        int element;

        do { 
            System.out.println("\nMenu: ");
            System.out.println("1. Enqueue element");
            System.out.println("2. Dequeue element");
            System.out.println("3. Peek at front");
            System.out.println("4. Check if queue is empty");
            System.out.println("5. Display queue");
            System.out.println("6. Exit");
            choice=scanner.nextInt();

            switch (choice) {
                case 1:
                    System.out.println("Enter element to enqueue: ");
                    element=scanner.nextInt();
                    queue.offer(element);
                    System.out.println("Elemeent enqueued.");
                    break;
                case 2:
                    Integer dequeuedElement= queue.poll();
                    if(dequeuedElement != null){
                        System.out.println("Dequeued Element: " + dequeuedElement);
                    } else{
                        System.out.println("Queue is empty. Cannot dequeue element.");
                    }
                    break;
                case 3:
                    Integer frontElement=queue.peek();
                    if(frontElement != null){
                        System.out.println("Front element: " + frontElement);
                    } else {
                        System.out.println("Queue is empty. No front element.");
                    }
                    break;
                case 4:
                    if(queue.isEmpty()){
                        System.out.println("Queue is empty.");
                    } else {
                        System.out.println("Queue is not empty.");
                    }
                    break;
                case 5:
                    System.out.println("Queue elements: " + queue);
                    break;
                case 6:
                System.out.println("Exiting...");
                break;
                default:
                    System.out.println("Invalid choice. Please try again");
            }
        } while (choice !=6);
        scanner.close();
    }
}
