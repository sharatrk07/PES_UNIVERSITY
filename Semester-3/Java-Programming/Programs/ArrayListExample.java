import java.util.*;

public class ArrayListExample {
    public static void main(String[] args){
        List<String> arrayList=new ArrayList<>();

        //Adding elements to the arrayList
        arrayList.add("Apple");
        arrayList.add("Banana");
        arrayList.add("Cherry");

        //Accessing elements by index
        System.out.println("First element: " + arrayList.get(0));

        //Iterating over the ArrayList
        System.out.println("ArrayList elements: ");
        for(String fruit: arrayList){
            System.out.println(fruit);
        }
        //Removing an element
        arrayList.remove("Banana");

        //Checking if the ArrayList contains an element
        System.out.println("Array contains 'Cherry': " + arrayList.contains("Cherry"));

        //size of the ArrayList
        System.out.println("Size of the ArrayList: " + arrayList.size());
    }
}
