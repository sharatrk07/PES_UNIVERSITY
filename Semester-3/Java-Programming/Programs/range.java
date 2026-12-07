//Q) if greater then 100 print high, if between 50 and 100 medium and if less then 50 low
import java.util.Scanner;

public class range{
    public static void main(String[] args){
        Scanner scanner=new Scanner(System.in);

        System.out.print("Enter no.: ");
        int num=scanner.nextInt();

        if(num>100){
            System.out.println("High");
        }
        else if(num<=50){
            System.out.println("Media");
        }
        else{
            System.out.println("Low");
        }
        scanner.close();
    }
}
