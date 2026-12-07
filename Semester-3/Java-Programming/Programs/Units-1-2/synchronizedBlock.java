class Printer {
    public void printDoc(int copies, String docName) {
        synchronized (this) {
            for (int i = 1; i <= copies; i++) {
                System.out.println("Printing " + docName + " copy# " + i);
            }
        }
    }
}

public class SynchronizedBlock {
    public static void main(String[] args) {
        Printer printer = new Printer();
        Thread t1 = new Thread(() -> printer.printDoc(5, "Thread1_Doc"));
        Thread t2 = new Thread(() -> printer.printDoc(5, "Thread2_Doc"));
        t1.start();
        t2.start();
    }
}
