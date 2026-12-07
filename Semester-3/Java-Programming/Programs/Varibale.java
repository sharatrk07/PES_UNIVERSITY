class Sample1 extends Varibale {
    // Sample1 can have its own methods and variables if needed
}

public class Varibale {
    static int Staticvariable = 30;
    int instancevariable = 20;

    void fun1() {
        int localvariable = 10;
        System.out.println(localvariable);
    }

    public static void main(String[] args) {
        Varibale obj1 = new Sample1();
        System.out.println(obj1.instancevariable);
        System.out.println(Varibale.Staticvariable);
        obj1.fun1();
    }
}