import java.util.*;
public class vectorEx {
    public static void main(String[] args) {
        List<String> vector=new Vector<>();

        vector.add("Apple");
        vector.add("Banana");
        vector.add("cherry");

        System.out.println("first element: " + vector.get(0));

        System.out.println("Vector elements: ");
        for(String fruit: vector){
            System.out.println(fruit);
        }
        vector.remove("Banana");
    }
}
