public class FormulaOneRace {
    
    public static void main(String[] args) {
        int numCars = 4;
        int numLaps = 5;
        int lapTime = 60; 
        int stopTime = 2;  
        int[] carTimes = new int[numCars];

        for (int lap = 1; lap <= numLaps; lap++) {
            for (int car = 0; car < numCars; car++) {
                carTimes[car] += lapTime + stopTime;
            }
        }

        for (int car = 0; car < numCars; car++) {
            System.out.println("Car " + (car + 1) + ": Finished in " + carTimes[car] + " seconds");
        }
    }
}