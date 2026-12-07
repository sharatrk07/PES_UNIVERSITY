import java.util.SortedSet;
import java.util.TreeSet;
public class TreeSetEx {
    public static void main(String[] args) {
        TreeSet<String> treeSet=new TreeSet<>();

        treeSet.add("Banana");
        treeSet.add("Apple");
        treeSet.add("Cherry");
        treeSet.add("Papaya");
        treeSet.add("Akrut");
        treeSet.add("Avacado");
        treeSet.add("Strawberry");

        System.out.println("TreeSet: " + treeSet);
        System.out.println("TreeSet contains 'Apple': " + treeSet.contains("Apple"));

        treeSet.remove("Banana");
        System.out.println("TreeSet after removing 'Banana': " + treeSet);

        System.out.println("First element: " +treeSet.first());
        System.out.println("Last element: " + treeSet.last());

        SortedSet<String> subSet=treeSet.headSet("Cherry");
        System.out.println("SubSet from 'Apple' to 'Cherry': " + subSet);

        SortedSet<String> headSet=treeSet.headSet("Cherry");
        System.out.println("HeadSet before 'Cherry' : " + headSet);

        SortedSet<String> tailSet= treeSet.tailSet("Apple");
        System.out.println("TailSet from 'Apple' : " + tailSet);
    }
}
