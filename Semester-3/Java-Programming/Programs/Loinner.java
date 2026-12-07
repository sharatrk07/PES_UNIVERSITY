class OuterClass{
    void outerMethod(){
        int localValue=30;
        class LocalInnerClass{
            void display(){
                System.out.println("Local value: "+ localValue);
            }
        }
        LocalInnerClass localInner=new LocalInnerClass();
        localInner.display();
    }
}
public class Loinner {
    public static void main(String[] args) {
        OuterClass outer=new OuterClass();
        outer.outerMethod();
    }
}
