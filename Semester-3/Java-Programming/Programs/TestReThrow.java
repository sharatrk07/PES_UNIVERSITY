class TestReThrow {
    static void validate(int age){
        try{
            if(age<18)
            throw new ArithmeticException("not valid");
            else
            System.out.println("Welcome to vote");
        }
        catch(ArithmeticException ex){
            System.out.println("Error is ");
            throw ex;
        }
    }
    public static void main(String[] args) {
        try {
            validate(13);
        } catch (ArithmeticException e){
            System.out.println(e);
        }
        System.out.println("Rest of the code...");
    }
}
