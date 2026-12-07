class Throwable_1 {
    static void validate(int age){
        try{
            if(age<18)
            throw new ArithmeticException("not valid");
            else
            System.out.println("Welcome to vote");
        }
        catch(ArithmeticException ex){
            System.out.println("Error is ");
            System.out.println("\nStack Trace:");
            ex.printStackTrace();
            System.out.println(ex.getMessage());
            throw ex;
        }
    }
    public static void main(String[] args) {
        validate(13);
    }
}
