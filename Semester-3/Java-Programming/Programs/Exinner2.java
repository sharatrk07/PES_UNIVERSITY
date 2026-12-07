class OuterClass {
    private int outerValue=10;
    class InnerClass{
        void display(){
            System.out.println("Outer value: "+ outerValue);
        }
    }
}
public class Exinner2{
    public static void main(String[] args) {
        OuterClass outer=new OuterClass();
        OuterClass.InnerClass inner=outer.new InnerClass();
        inner.display();
    }
}