public class VarArgs{
    //Method to calculate the sum of a variable number of arguments
    public static int sum(int... numbers){
        int total=0;
        for(int num:numbers){
            total+=num;
        }
        return total;
    }
    public static void main(String[] args){
        //Calling the sum method with different numbers of arguments
        System.out.println("Sum of 1,2: "+sum(1,2));
        System.out.println("Sum of 1,2,3,4: "+sum(1,2,3,4));
        System.out.println("Sum of 5,10,15: "+sum(5,10,15));
    }
}