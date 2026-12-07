public class ErrorEx {
    public static void main(String[] args) {
        try {
            int[] array=new int[Integer.MAX_VALUE];
            System.err.println(array);
        } catch (OutOfMemoryError e) {
            System.out.println("Out of the memory");
        }
    }
}
