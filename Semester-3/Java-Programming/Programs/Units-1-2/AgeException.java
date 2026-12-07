class InvalidAgeException extends Exception {
    public InvalidAgeException(String message) {
        super(message);
    }
}

public class AgeException {
    public static void validAge(int age) throws InvalidAgeException {
        // Corrected condition to check for invalid age
        if (age < 18 || age > 100) {
            throw new InvalidAgeException("Invalid Age: " + age);
        } else {
            System.out.println("Valid age: " + age);
        }
    }

    public static void main(String[] args) {
        int[] testAge = {12, 25, 102};
        for (int age : testAge) {
            try {
                validAge(age);
            } catch (InvalidAgeException e) {
                System.out.println("Exception caught: " + e.getMessage());
            }
        }
    }
}