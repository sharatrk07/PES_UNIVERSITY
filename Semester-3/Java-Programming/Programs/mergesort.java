import java.util.*;
public class mergesort {
    public static void main(String[] args) {
        LinkedList<Integer> l1=new LinkedList<>();
        l1.add(1);
        l1.add(2);
        l1.add(3);

        LinkedList<Integer> l2=new LinkedList<>();
        l2.add(4);
        l2.add(5);
        l2.add(6);

        LinkedList<Integer> mergedList=new LinkedList<>();
        int i=0, j=0;

        while(i<l1.size() && j<l2.size()){
            if(l1.get(i)<l2.get(j)){
                mergedList.add(l1.get(i));
                i++;
            } else{
                mergedList.add(l2.get(j));
                j++;
            }
        }
        while(i<l1.size()){
            mergedList.add(l1.get(i));
            i++;
        }
        while(j<l2.size()){
            mergedList.add(l2.get(j));
            j++;
        }
        System.out.println("Merge sorted list: " + mergedList);
    }
}
