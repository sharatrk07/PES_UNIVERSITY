class OuterClass {
    static int srn = 101;
    static String title = "Java";

    class InnerClass {
        void display() {
            System.out.println("Enter SRN: " + srn);
            System.out.println("Enter book name: " + title);
        }
    }
}

public class library {
    public static void main(String[] args) {
        OuterClass outer = new OuterClass();
        OuterClass.InnerClass inner = outer.new InnerClass();
        inner.display();
    }
}
