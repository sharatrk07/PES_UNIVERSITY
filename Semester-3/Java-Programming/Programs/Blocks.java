public class Blocks {
    static {
        System.out.println("Static block executed.");
    }

    {
        System.out.println("Instance block executed.");
    }

    public Blocks() {
        System.out.println("Constructor executed.");
    }

    public static void main(String[] args) {
        System.out.println("Main method started.");

        // Blocks obj1 = new Blocks();
        // Blocks obj2 = new Blocks();
        
        System.out.println("Main method ended.");
    }
}