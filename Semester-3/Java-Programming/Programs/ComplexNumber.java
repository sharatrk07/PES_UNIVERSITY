class ComplexNumber {
    double real;
    double imaginary;

    public ComplexNumber(double real, double imaginary) {
        this.real = real;
        this.imaginary = imaginary;
    }

    public ComplexNumber add(ComplexNumber other) {
        double newReal = this.real + other.real;
        double newImaginary = this.imaginary + other.imaginary;
        return new ComplexNumber(newReal, newImaginary);
    }

    public void display() {
        System.out.println(this.real + "+" + this.imaginary + "i");
    }

    public static void main(String[] args) {
        ComplexNumber num1 = new ComplexNumber(3.5, 2.5);
        ComplexNumber num2 = new ComplexNumber(1.5, 4.5);
        ComplexNumber result = num1.add(num2);
        System.out.print("The sum of ");
        num1.display();
        System.out.print(" and ");
        num2.display();
        System.out.print(" is ");
        result.display();
    }
}