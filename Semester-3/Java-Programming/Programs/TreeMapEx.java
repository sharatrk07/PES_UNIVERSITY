import java.util.Map;
import java.util.TreeMap;

public class TreeMapEx {
    public static void main(String[] args) {
        Map<String, Integer> map = new TreeMap<>();

        // Adding key-value pairs to the map
        map.put("Apple", 1);
        map.put("Banana", 2);
        map.put("Cherry", 3);

        // Accessing a value by key
        System.out.println("Value for key 'Apple': " + map.get("Apple"));

        // Removing a key-value pair
        map.remove("Banana");
        System.out.println("Map after removing 'Banana': " + map);

        // Checking if the Map contains a key or value
        System.out.println("Map contains 'Cherry': " + map.containsKey("Cherry"));
        System.out.println("Map contains value 2: " + map.containsValue(2));

        // Iterating over the Map's entries
        System.out.println("Map entries: ");
        for (Map.Entry<String, Integer> entry : map.entrySet()) {
            System.out.println(entry.getKey() + "=" + entry.getValue());
        }

        // Displaying the size of the map
        System.out.println("Size of the map: " + map.size());
    }
}
