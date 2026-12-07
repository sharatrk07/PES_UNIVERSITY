import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.IOException;

public class BufferReaderEx {
    public static void main(String[] args) {
        try (BufferedReader reader = new BufferedReader(new InputStreamReader(System.in))) {
            System.out.print("Enter something (integer or string): ");
            String input = reader.readLine();

            try {
                int number = Integer.parseInt(input);
                System.out.println("You entered an integer: " + number);
            } catch (NumberFormatException e) {
                System.out.println("You entered a string: " + input);
            }
        } catch (IOException e) {
            System.out.println("An error occurred while reading input.");
        }
    }
}