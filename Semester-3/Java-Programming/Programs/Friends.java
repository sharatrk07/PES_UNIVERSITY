import java.util.Scanner;

public class Friends {

    public void pp(String[] names) {
        for (String n : names) {
            System.out.println(n);
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        sc.nextLine();

        String[] friends = new String[n];
        for (int i = 0; i < n; i++) {
            friends[i] = sc.nextLine();
        }

        new Friends().pp(friends);
        sc.close();
    }
}