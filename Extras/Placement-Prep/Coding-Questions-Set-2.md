
## Reverse a String  
**Description:** Returns the reversed version of the given string.

```python
def reverse_string(s):
    return s[::-1]

print(reverse_string("hello"))
```

---

## Palindrome Check  
**Description:** Checks whether a string is the same forward and backward.

```python
def is_palindrome(s):
    return s == s[::-1]

print(is_palindrome("madam"))
```

---

## Count Vowels and Consonants  
**Description:** Counts number of vowels and consonants in a string.

```python
def count_vowels_consonants(s):
    vowels = "aeiouAEIOU"
    v, c = 0, 0

    for ch in s:
        if ch.isalpha():
            if ch in vowels:
                v += 1
            else:
                c += 1

    return v, c

print(count_vowels_consonants("hello"))
```

---

## Remove Special Characters  
**Description:** Removes all non-alphanumeric characters.

```python
def clean_string(s):
    return ''.join(ch for ch in s if ch.isalnum())

print(clean_string("he@llo world!"))
```

---

## Find Maximum and Minimum  
**Description:** Returns largest and smallest values in a list.

```python
def find_max_min(arr):
    return max(arr), min(arr)

print(find_max_min([3, 7, 1, 9]))
```

---

## Second Largest Number  
**Description:** Finds the second highest unique number.

```python
def second_largest(arr):
    arr = list(set(arr))
    arr.sort()
    return arr[-2]

print(second_largest([10, 20, 4, 45, 99]))
```

---

## Find Duplicate Elements  
**Description:** Returns duplicate values in a list.

```python
def find_duplicates(arr):
    seen = set()
    dup = set()

    for num in arr:
        if num in seen:
            dup.add(num)
        else:
            seen.add(num)

    return list(dup)

print(find_duplicates([1, 2, 3, 2, 1]))
```

---

## Sum of Array  
**Description:** Returns sum of all elements.

```python
def sum_array(arr):
    return sum(arr)

print(sum_array([1, 2, 3, 4]))
```

---

## Prime Number Check  
**Description:** Checks if a number is prime.

```python
def is_prime(n):
    if n <= 1:
        return False

    for i in range(2, int(n**0.5) + 1):
        if n % i == 0:
            return False

    return True

print(is_prime(11))
```

---

## Factorial  
**Description:** Computes factorial of a number.

```python
def factorial(n):
    result = 1
    for i in range(1, n + 1):
        result *= i
    return result

print(factorial(5))
```

---

## Fibonacci Series  
**Description:** Prints Fibonacci sequence up to n terms.

```python
def fibonacci(n):
    a, b = 0, 1
    for _ in range(n):
        print(a, end=" ")
        a, b = b, a + b

fibonacci(6)
```

---

## Even or Odd  
**Description:** Checks whether a number is even or odd.

```python
def check_even_odd(n):
    return "Even" if n % 2 == 0 else "Odd"

print(check_even_odd(7))
```

---

## Count Digits  
**Description:** Counts number of digits in a number.

```python
def count_digits(n):
    return len(str(n))

print(count_digits(12345))
```

---

## Reverse a Number  
**Description:** Reverses digits of a number.

```python
def reverse_number(n):
    return int(str(n)[::-1])

print(reverse_number(1234))
```

---

## Check Armstrong Number  
**Description:** Checks if number equals sum of its digits power length.

```python
def is_armstrong(n):
    digits = str(n)
    power = len(digits)
    total = sum(int(d)**power for d in digits)
    return total == n

print(is_armstrong(153))
```

---

## Find GCD  
**Description:** Finds greatest common divisor.

```python
def gcd(a, b):
    while b:
        a, b = b, a % b
    return a

print(gcd(12, 18))
```

---

## Find LCM  
**Description:** Finds least common multiple.

```python
def lcm(a, b):
    def gcd(x, y):
        while y:
            x, y = y, x % y
        return x

    return (a * b) // gcd(a, b)

print(lcm(12, 18))
```

---

## Linear Search  
**Description:** Searches element in list.

```python
def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1

print(linear_search([1, 2, 3, 4], 3))
```

---

## Binary Search  
**Description:** Searches element in sorted list.

```python
def binary_search(arr, target):
    low, high = 0, len(arr) - 1

    while low <= high:
        mid = (low + high) // 2

        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1

    return -1

print(binary_search([1, 2, 3, 4, 5], 4))
```

---

## Sort an Array  
**Description:** Sorts list in ascending order.

```python
def sort_array(arr):
    return sorted(arr)

print(sort_array([5, 2, 9, 1]))
```

---

## Star Pattern Triangle  
**Description:** Prints a triangle star pattern.

```python
def star_pattern(n):
    for i in range(1, n + 1):
        print("*" * i)

star_pattern(5)
```

---
