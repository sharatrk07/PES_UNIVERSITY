class Example {
    static {
        System.out.println("static block - Hi");
    }

    static int count = 0;

    {
        System.out.println("instance block - bye");
        count++;
    }

    public Example() {
        System.out.println("Constructor executed");
    }

    static Example createPeopleObj() {
        return new Example();
    }

    public static void main(String[] args) {
        Example p = Example.createPeopleObj();
        Example p2 = new Example();
        System.out.println("count = " + Example.count);
    }
}

