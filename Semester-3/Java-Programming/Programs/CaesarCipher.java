import java.util.Scanner;

public class CaesarCipher{
    public static void main(String[] args){
        Scanner scanner=new Scanner(System.in);

        System.out.println("Enter the plaintext:");
        String plaintext= scanner.nextLine();

        System.out.println("Enter the shift value:");
        int shift=scanner.nextInt();

        String ciphertext=encrypt(plaintext, shift);
        System.out.println("Ciphertext: "+ciphertext);

        scanner.close();
    }
    public static String encrypt(String text, int shift){
        StringBuilder result=new StringBuilder();

        for(int i=0;i<text.length();i++){
            char ch=text.charAt(i);

            if(Character.isLetter(ch)){
                char base=Character.isLowerCase(ch) ? 'a' :'A';
                ch=(char) ((ch-base+shift)%26+base);
            }
            result.append(ch);
        }
        return result.toString();
    }
}