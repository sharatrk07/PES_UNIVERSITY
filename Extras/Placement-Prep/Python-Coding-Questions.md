## 1. Reverse a String

```python
def reverse_string(s):
    return s[::-1]

print(reverse_string("Hello, World!"))
```

## 2. Check if a String is a Palindrome

```python
def is_palindrome(s):
    return s == s[::-1]

print(is_palindrome("racecar"))
print(is_palindrome("hello"))
```

## 3. Calculate Factorial of a Number

```python
def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)

print(factorial(5))
```

## 4. Generate Fibonacci Sequence

```python
def fibonacci(n):
    seq = [0, 1]
    
    for i in range(2, n):
        seq.append(seq[i - 1] + seq[i - 2])
    return seq[:n]

print(fibonacci(10))
```

## 5. Count Vowels in a String

```python
def count_vowels(s):
    vowels = "aeiouAEIOU"
    return sum(1 for char in s if char in vowels)

print(count_vowels("Hello, World!"))
```

## 6. Find Maximum and Minimum in a List

```python
def max_min(lst):
    return max(lst), min(lst)

print(max_min([3, 1, 4, 1, 5, 9, 2, 6]))
```

## 7. Sum the Digits of a Number

```python
def sum_digits(n):
    return sum(int(digit) for digit in str(abs(n)))

print(sum_digits(12345))
```

## 8. Check if a Number is Prime

```python
def is_prime(n):
    if n < 2:
        return False
        
    for i in range(2, int(n ** 0.5) + 1):
        if n % i == 0:
            return False
    return True

print(is_prime(29))
print(is_prime(10))
```

## 9. Count Frequency of Characters in a String

```python
from collections import Counter
def char_frequency(s):
    return dict(Counter(s))

print(char_frequency("hello"))
```

## 10. Implement Bubble Sort

```python
def bubble_sort(lst):
    n = len(lst)
    for i in range(n):
        for j in range(0, n - i - 1):
            if lst[j] > lst[j + 1]:
                lst[j], lst[j + 1] = lst[j + 1], lst[j]
    return lst

print(bubble_sort([64, 34, 25, 12, 22, 11, 90]))
```

## 11. Implement Insertion Sort

```python
def insertion_sort(lst):
    for i in range(1, len(lst)):
        key = lst[i]
        j = i - 1
        
        while j >= 0 and key < lst[j]:
            lst[j + 1] = lst[j]
            j -= 1
        lst[j + 1] = key
    return lst

print(insertion_sort([12, 11, 13, 5, 6]))
```

## 12. Implement Selection Sort

```python
def selection_sort(lst):
    for i in range(len(lst)):
        min_idx = i
        
        for j in range(i + 1, len(lst)):
            if lst[j] < lst[min_idx]:
                min_idx = j
        lst[i], lst[min_idx] = lst[min_idx], lst[i]
    return lst

print(selection_sort([64, 25, 12, 22, 11]))
```

## 13. Reverse a Linked List

```python
class Node:
    def __init__(self, val):
        self.val = val
        self.next = None

def reverse_linked_list(head):
    prev = None
    current = head
    
    while current:
        nxt = current.next
        current.next = prev
        prev = current
        current = nxt
    return prev

def print_list(head):
    curr = head
    
    while curr:
        print(curr.val, end=" -> ")
        curr = curr.next
    print("None")

head = Node(1)
head.next = Node(2)
head.next.next = Node(3)

print_list(head)
head = reverse_linked_list(head)
print_list(head)
```

## 14. Find the GCD of Two Numbers

```python
def gcd(a, b):
    while b:
        a, b = b, a % b
    return a

print(gcd(48, 18))
```

## 15. Check if Two Strings are Anagrams

```python
def are_anagrams(s1, s2):
    return sorted(s1) == sorted(s2)

print(are_anagrams("listen", "silent"))
print(are_anagrams("hello", "world"))
```

## 16. Remove Duplicates from a List

```python
def remove_duplicates(lst):
    return list(dict.fromkeys(lst))

print(remove_duplicates([1, 2, 2, 3, 4, 4, 5]))
```

## 17. Find the Second Largest Element in a List

```python
def second_largest(lst):
    unique_lst = list(set(lst))
    unique_lst.sort()
    return unique_lst[-2] if len(unique_lst) >= 2 else None

print(second_largest([1, 2, 3, 4, 5]))
```

## 18. Merge Two Sorted Lists

```python
def merge_sorted_lists(lst1, lst2):
    merged = []
    i = j = 0
    while i < len(lst1) and j < len(lst2):
        if lst1[i] < lst2[j]:
            merged.append(lst1[i])
            i += 1
            
        else:
            merged.append(lst2[j])
            j += 1
    merged.extend(lst1[i:])
    merged.extend(lst2[j:])
    return merged

print(merge_sorted_lists([1, 3, 5], [2, 4, 6]))
```

## 19. Implement Binary Search

```python
def binary_search(lst, target):
    left, right = 0, len(lst) - 1
    while left <= right:
        mid = (left + right) // 2
        if lst[mid] == target:
            return mid
            
        elif lst[mid] < target:
            left = mid + 1
            
        else:
            right = mid - 1
            
    return -1

print(binary_search([1, 2, 3, 4, 5, 6, 7], 5))
print(binary_search([1, 2, 3, 4, 5, 6, 7], 8))
```

## 20. Reverse Words in a Sentence

```python
def reverse_words(sentence):
    return " ".join(sentence.split()[::-1])

print(reverse_words("Hello World from Python"))
```
