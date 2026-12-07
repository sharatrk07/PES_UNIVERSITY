import java.util.Vector;

class vector {
    public static void main(String[] args) {
        Vector<String> vector = new Vector<>();
        vector.add("Apple");
        vector.add("Banana");
        vector.add("Cherry");
        System.out.println("Vector after addition:" + vector);
        System.out.println("Element at index 1:" + vector.get(1));
        vector.remove("Banana");
        System.out.println("Vector after removal:" + vector);
        System.out.println("Vector size:" + vector.size());
        System.out.println("Capacity:" + vector.capacity());

    }
}