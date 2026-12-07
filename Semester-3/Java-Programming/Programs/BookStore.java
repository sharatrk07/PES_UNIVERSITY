import java.util.Scanner;

public class BookStore {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.println("Welcome to the Bookstore!");
        System.out.print("Enter the number of books you want to order: ");

        try {
            String input = scanner.nextLine();
            int numberOfBooks = Integer.parseInt(input);

            System.out.println("You have successfully ordered " + numberOfBooks + " books.");
            
        } catch (NumberFormatException e) {
            System.out.println("Error: Please enter a valid number for the number of books.");
        } finally {
            scanner.close();
        }
    }
}
