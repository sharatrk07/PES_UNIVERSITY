public class AutoboxingEx {
    public static void main(String[] args) {
        //Autoboxing
        int num=10;
        Integer wrapperNum=num; //int to Integer
        System.out.println("Autoboxed Integer: "+wrapperNum);

        //Unboxing
        Integer boxedNum=Integer.valueOf(20);
        int unboxedNum=boxedNum; //Integer to int(unboxing)
        System.out.println("Unboxed int: "+unboxedNum);

        //using in Collections
        java.util.ArrayList<Integer> numbers=new java.util.ArrayList<>();

        //Autoboxing when adding primitive to a collection
        numbers.add(30); //int to Integer
        numbers.add(40);

        //unboxing when retriving elements
        int firstNum=numbers.get(0); //integer to int
        int secondNum=numbers.get(1);

        System.out.println("First number: "+firstNum);
        System.out.println("Second number: "+secondNum);
    }
}
