
// 2
import java.util.*;

public class Demo {
    public static void main(String[] args) {
        int[][] a = new int[2][3];
        Scanner sc = new Scanner(System.in);

        // Input elements into the 2x3 array
        for (int i = 0; i < 2; i++) {
            for (int j = 0; j < 3; j++) {
                a[i][j] = sc.nextInt();
            }
        }

        // Print the 2x3 array
        for (int i = 0; i < 2; i++) {
            for (int j = 0; j < 3; j++) {
                System.out.print(a[i][j] + "\t");
            }
            System.out.println();
        }

        sc.close();
    }
}