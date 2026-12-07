public class Car{
    private String brand;
    private String model;
    private int year;

    // Parameterized constructor
    public Car(String brand, String model, int year) {
        this.brand = brand;
        this.model = model;
        this.year = year;
        System.out.println("Parameterized constructor called");
    }

    public String getBrand() {
        return brand;
    }

    public String getModel() {
        return model;
    }

    public int getYear() {
        return year;
    }

    public static void main(String[] args) {
        Car myCar = new Car("Pushpa", "nangGottilla", 2024);
        System.out.println(myCar.getBrand());
        System.out.println(myCar.getModel());
        System.out.println(myCar.getYear());
    }
}