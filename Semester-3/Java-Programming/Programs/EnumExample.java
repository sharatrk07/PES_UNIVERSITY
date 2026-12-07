enum Day{
    MONDAY,TUESDAY,WEDNESDAY,THURSDAY,FRIDAY,SATURDAY,SUNDAY
};
public class EnumExample{
    public static void main(String[] args){
        System.out.println("Days of the week:");
        for (Day day:Day.values()){
            System.out.println(day);
        }

        System.out.println("\nOrdinal values of each day: ");
        for(Day day:Day.values()){
            System.out.println(day+"->"+day.ordinal());
        }
    }
}