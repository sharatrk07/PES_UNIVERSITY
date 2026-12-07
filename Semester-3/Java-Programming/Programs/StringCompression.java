public class StringCompression{
    public static String compressString(String str){
        if(str==null || str.isEmpty()){
            return str;
        }
        StringBuilder compressed=new StringBuilder();
        int countConsecutive=0;

        for(int i=0;i<str.length();i++){
            countConsecutive++;

            if(i+1>=str.length() || str.charAt(i)!=str.charAt(i+1)){
                compressed.append(str.charAt(i)).append(countConsecutive);
                countConsecutive=0;
            }
        }
        return compressed.length() < str.length() ? compressed.toString():str;
    }
    public static void main(String[] args){
        String input="aabbcccccaaa";
        System.out.println("Original: "+input);
        System.out.println("Compressed: "+ compressString(input));
    }
}