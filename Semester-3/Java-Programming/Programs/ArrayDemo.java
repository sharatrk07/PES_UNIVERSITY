public class ArrayDemo {
    public static void main(String[] args) {
        int[] a = new int[0];
        System.out.println(a.length);

        int[] b = new int[5];
        System.out.println("Size of b: " + b.length);

        int[] c = new int[0];
        System.out.println("Size of c: " + c.length);

        try {
            int[] d = new int[-3];
            System.err.println(d);
        } catch (NegativeArraySizeException e) {
            System.out.println("Exception: Cannot create array with negative size - " + e);
        }

        int[] e = new int['b'];
        System.out.println("Size of e (ASCII value of 'b): " + e.length);

        System.out.println("Class of b: " + b.getClass());
        System.out.println("Class of c: " + c.getClass());
        System.out.println("Class of e: " + e.getClass());
        System.out.println("Component type of b: " + b.getClass().getComponentType());
    }
}