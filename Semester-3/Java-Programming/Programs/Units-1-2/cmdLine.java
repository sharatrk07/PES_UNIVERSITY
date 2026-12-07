public class cmdLine{
	public static void main(String[] args){
		System.out.println("C-L Arguments: ");
		
		for(int i = 0; i < args.length; i++){
			System.out.println("Argument " +(i+1) +" : " +args[i]);
		}
	}
}
