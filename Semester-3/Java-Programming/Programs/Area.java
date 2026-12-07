public class Area{
    public static double area(double r,double pi){
        return pi*r*r;
    }
    public static double area(int x,int y){
        return x*y;
    }
    public static double area(int s){
        return s*s;
    }
    public static void main(String[] args){
        System.out.println(area(5,3.14));
        System.out.println(area(5,2));
        System.out.println(area(5));
    }
}