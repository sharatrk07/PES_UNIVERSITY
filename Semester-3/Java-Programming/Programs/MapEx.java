import java.util.HashMap;
import java.util.Map;
public class MapEx {
    public static void main(String[] args) {
        Map<String, Integer> map=new HashMap<>();

        map.put("Apple", 1);
        map.put("Bamama", 2);
        map.put("Cherry", 3);

        //Accessing a value by key
        System.out.println("Value for key 'Apple': " + map.get("Apple"));

        //Removing a key-value pair
        map.remove("Banana");
        System.out.println("Map after removing 'Banana': " + map);

        //checking if the Map contains a key or value
        System.out.println("Map contains 'Cherry': " + map.containsKey("Cherry"));
        System.out.println("Map contains value 2: " + map.containsValue(2));

        //Iterating over the Map,s entries
        System.out.println("Map entries: ");
        for (Map.Entry<String, Integer> entry : map.entrySet()){
            System.out.println(entry.getKey() + "=" + entry.getValue());
        }
        //Displaying the size of the map
        System.out.println("Size of the map: " + map.size());
    }
}
