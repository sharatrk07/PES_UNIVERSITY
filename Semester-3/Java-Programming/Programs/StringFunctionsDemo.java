public class StringFunctionsDemo{
    public static void main(String[] args){
        //Initialize a sample string
        String str="Hello, Java World!";
        System.out.println("Length of the string: "+str.length());
        System.out.println("Character at index 7: "+str.charAt(7));
        System.out.println("Substring from index 7:" +str.substring(7));
        System.out.println("Substring from index 7 to 11: "+str.substring(7,11));

        System.out.println("String in uppercase:" +str.toUpperCase());
        System.out.println("String in lowercase:" +str.toLowerCase());

        String str2="Hello, Java World!";
        System.out.println("str equal str2:" +str.equals(str2));

        String str3="Hello, Java World!";
        System.out.println("str equalsIgnoreCase str3:" +str.equalsIgnoreCase(str3));

        System.out.println("Replace 'Java' with 'Python': "+ str.replace("java","Python"));

        String[] words=str.split(" ");
        System.out.println("Words in the string: ");
        for(String word:words){
            System.out.println(word);
        }
        System.out.println("Contains 'Java': "+str.contains("java"));
        System.out.println("Contains 'Python': " +str.contains("Python"));

        String str4="   Hello,            I am Piyanshu     ";
        System.out.println("Trim: "+str4.trim()); //it remove the spaces from end and starting
    }
}