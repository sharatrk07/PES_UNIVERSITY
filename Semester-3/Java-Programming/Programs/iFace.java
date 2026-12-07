interface MyInterface{
    void display();
}
public class iFace{
    public static void main(String[] args){
        MyInterface myInterface=new MyInterface(){
            public void display(){
                System.out.println("Anonymous inner class");
            }
        };
        myInterface.display();
    }
}