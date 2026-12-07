import java.util.Scanner;
public class Calculator{
    public static void main(String[] args){
        Scanner scanner=new Scanner(System.in);

        System.out.print("Enter first number: ");
        int num1=scanner.nextInt();

        System.out.print("Enter second number: ");
        int num2=scanner.nextInt();

        System.out.println("The sum is: "+ (num1 + num2));
        System.out.println("The multiplication is: "+ (num1 - num2));
        System.out.println("The subtraction is: "+ (num1 * num2));
        System.out.println("The division is: "+ (num1 / num2));

        scanner.close();
    }
}