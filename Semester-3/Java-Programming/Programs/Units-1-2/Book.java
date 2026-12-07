import java.util.Scanner;

class BookStore {
    public void processOrder() {
        Scanner scanner = new Scanner(System.in);
        int numberOfBooks = 0;
        boolean validInput = false;

        System.out.println("Welcome to the Book Store!");

        while (!validInput) {
            System.out.print("Enter the number of books you want to order: ");
            String input = scanner.nextLine();

            try {
                numberOfBooks = Integer.parseInt(input);
                if (numberOfBooks < 0) {
                    throw new NumberFormatException("Negative number entered.");
                }
                validInput = true;
            } catch (NumberFormatException e) {
                System.out.println("Invalid input. Please enter a positive integer value.");
            }
        }

        System.out.println("You have successfully ordered " + numberOfBooks + " book(s).");
        System.out.println("Thank you for shopping with us!");

        scanner.close();
    }
}

public class Book {
    public static void main(String[] args) {
        BookStore bookStore = new BookStore();
        bookStore.processOrder();
    }
}