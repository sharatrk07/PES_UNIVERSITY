import java.util.PriorityQueue;

class Task implements Comparable<Task> {
	private String name;
	private int priority;
	
	public Task(String name,int priority) {
		this.name = name;
		this.priority = priority;
	}
	
	public String getName() {
		return name;
	} 
	@Override
	public int compareTo(Task other) {
		return Integer.compare(other.priority,this.priority);
	}
	@Override
	public String toString(){
		return "Task{name='" +name +"', priority=" +priority +"}";
	}
}
public class TaskScheduler {
	public static void main(String[] args) {
		PriorityQueue<Task> taskQueue = new PriorityQueue<>();
		
		taskQueue.add(new Task("Task1",3));
		taskQueue.add(new Task("Task1",5));
		taskQueue.add(new Task("Task1",1));
		
		System.out.println("Executing tasks based on priority:");
		while(!taskQueue.isEmpty()) {
			System.out.println(taskQueue.poll());
		}
	}
}