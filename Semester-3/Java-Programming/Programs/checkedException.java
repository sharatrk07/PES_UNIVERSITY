import java.io.FileNotFoundException;
import java.io.FileReader;
import java.io.BufferedReader;

public class checkedException {
    public static void main(String[] args){
        try{
            FileReader file=new FileReader("nonexistentfile.txt");
            BufferedReader fileInput=new BufferedReader(file);
            System.err.println(fileInput);
        }
        catch (FileNotFoundException e){
            System.out.println("File not found");
        }
    }
}
