public class UncheckedException {
    public static void main(String[] args) {
        try{
            int data=100/0;
            System.err.println(data);
        }
        catch(ArithmeticException e){
            System.out.println("Division by zero is not allowed");
        }
    }
}
