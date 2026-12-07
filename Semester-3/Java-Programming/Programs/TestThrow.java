import java.io.*;
class TestThrow {
    public static void main(String[] args)
    throws IOException{
        int i;
        BufferedReader br=new BufferedReader(
            new InputStreamReader(System.in)
        );
        try {
            System.out.println("Enter a number");
            i=Integer.parseInt(br.readLine());
            if(i<10)
            throw new ArithmeticException();
            else
            System.out.println("i= "+i);
        } catch (IOException ex) {
            System.out.println("Some input error");
        }
        catch(Exception ex){
            System.out.println("Some input error");
        }
    }
}
