import java.util.Scanner;

public class UserInfo{
    public static void main(String[] args){
        Scanner scanner=new Scanner(System.in);

        System.out.print("Enter your name: ");
        String name=scanner.nextLine();

        System.out.print("Enter your age: ");
        int age=scanner.nextInt();
        scanner.nextLine();

        System.out.print("Enter your SRN number: ");
        String srn=scanner.nextLine();

        System.err.println("Name: " + name);
        System.err.println("Age: " + age);
        System.err.println("SRN: " + srn);

        scanner.close();
    }
}