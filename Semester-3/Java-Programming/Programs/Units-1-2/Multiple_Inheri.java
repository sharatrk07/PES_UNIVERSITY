interface Vehicle {
    void start();
}

interface Machine{
    void stop();
}

class Car implements Vehicle,Machine{
    @Override
    public void start() {
        System.out.println("car is starting");
    }

    @Override
    public void stop() {
        System.out.println("car is stopping");
    }
}




public class Multiple_Inheri {

    public static void main(String[] args) {
        Car myCar = new Car();
        myCar.start();
        myCar.stop();
    }
}
