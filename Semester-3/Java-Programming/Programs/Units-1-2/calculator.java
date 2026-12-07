//Anonnymous function

class calculator{
	public int square(int num){
		return num * num;
	}
	
	public int cube(int num){
		return num * num * num;
	}

	public static void main(String[] args){
		System.out.println("Square of 5: "+ new calculator().square(5));
		System.out.println("Cube of 5: "+ new calculator().cube(5));
	}
}
