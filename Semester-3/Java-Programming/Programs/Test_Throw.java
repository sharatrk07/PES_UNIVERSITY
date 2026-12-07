class Test_Throw {
    static void validate(int age){
        if(age<18)
        throw new ArithmeticException("not valid");
        else
        System.out.println("Welcome to vote");
    }
    public static void main(String[] args) {
        try {
            validate(13);
        } catch (ArithmeticException ex) {
            System.out.println("Error: "+ex);
        }
        System.out.println("Rest of the code...");
    }
}
