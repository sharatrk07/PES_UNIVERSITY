import java.util.*;

public class LinkedListReverse {
    public static void main(String[] args) {
        LinkedList<Integer> list = new LinkedList<>();
        list.add(10);
        list.add(20);
        list.add(30);
        list.add(40);
        list.add(50);

        System.out.println("Linked List before reverse: " + list);

        int start = 0;
        int end = list.size() - 1;

        while ( start < end ) {
            int t = list.get(start);
            list.set(start, list.get(end));
            list.set(end, t);

            start++;
            end--;
        }

        System.out.println("Reversed Linked List: " + list);
    }

}