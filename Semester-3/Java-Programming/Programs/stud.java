interface College {
    void admission();
    void display();
}

class Student_EX implements College {
    String[] hobbies = {"Movies", "Video games", "Chess"};
    String specialization = "cybersecurity";

    @Override
    public void admission() {
        System.out.println("Admission process for Student_EX.");
    }

    @Override
    public void display() {
        System.out.println("Hobbies: " + String.join(", ", hobbies));
        System.out.println("Specialization: " + specialization);
    }
}

public class stud {
    public static void main(String[] args) {
        Student_EX student = new Student_EX();
        student.admission();
        student.display();
    }
}