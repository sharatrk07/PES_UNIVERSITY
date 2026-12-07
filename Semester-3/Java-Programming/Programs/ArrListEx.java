import java.util.*;
public class ArrListEx {
   public static void main(String[] args) {
        List<Integer> L1=new ArrayList<>();
        L1.add(0,1);
        L1.add(1,2);
        System.out.println(L1);

        List<Integer> L2=new ArrayList<>();

        L2.add(1);
        L2.add(2);
        L2.add(3);
        L2.add(2);
        //Will add list L2 from 1 index
        L1.addAll(1,L2);
        System.out.println(L1);
        //Removes element from index 1
        L1.remove(1);
        //Printing the updated List 1
        System.out.println(L1);
        System.out.println(L1.indexOf(2));
        System.out.println(L1.lastIndexOf(2));

        System.out.println(L1.contains(3));
        boolean isPresent=L1.contains(2);

        //printing the result
        System.out.println("Is 2 present in the list? " + isPresent);

        //Prints element at index 3 in list1 using get() method
        System.out.println(L1.get(3));

        //Replace 0th element with 5 in List 1
        L1.set(0,5);
        //Again printing the updated List 1
        System.out.println(L1);
   } 
}
