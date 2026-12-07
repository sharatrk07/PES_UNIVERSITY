class TestTc2 {
    public static void main(String[] args) {
        try {
            int data=50/0;
            System.err.println(data);
        } catch (ArithmeticException e) {
            System.out.println("Error is "+e);
        }
        System.out.println("rest of the code....");
    }
}
