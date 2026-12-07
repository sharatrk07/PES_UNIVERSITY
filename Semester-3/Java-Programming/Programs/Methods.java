public class Methods{
    public static int add(int a, int b){
        return a+b;
    }
    public static int add(int a, int b,int c){
        return a+b+c;
    }
    public static double add(double a, double b){
        return a+b;
    }
    public static String add(){
        return ("Zero parameter method");
    }
    public static void main(String[] args){
        System.out.println(add());
        System.out.println("Sum of 10 and 20: " + add(10,20));
        System.out.println("Sum of 10,20 and 30: " + add(10,20,30));
    }
}