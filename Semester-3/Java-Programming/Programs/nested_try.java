class nested_try {
    public static void main(String[] args) {
        int[] numer={4,8,16,32,64,128};
        int[] denom={2,0,4,4,0,8};

        
        try{
            for (int i=0;i<numer.length;i++){
                try {
                    System.out.println(numer[i]+"/"+denom[i]+"="+numer[i]/denom[i]);
                } catch (ArithmeticException e) {
                    System.out.println("Error is: "+e);
                }
            }
        }
        catch(ArrayIndexOutOfBoundsException el){
            System.out.println("Error is: "+el);
        }
        System.out.println("rest of the code..");
    }
}
