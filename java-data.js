/**
 * Java Programming Laboratory Portal Data
 * GRIET University Coursework - 31 Saved Solutions across Tasks 1 to 10
 */
window.JAVA_LAB_DATA = {
  "university": "Gokaraju Rangaraju Institute of Engineering and Technology (GRIET)",
  "department": "Department of Computer Science and Engineering (Artificial Intelligence and Machine Learning)",
  "courseCode": "GR20 / CSE",
  "courseTitle": "Java Programming Laboratory",
  "academicYear": "2025-2026",
  "tasksCount": 35,
  "tasks": [
    {
      "taskNumber": "1A",
      "taskGroup": "Task 1",
      "groupTitle": "Constructors and overloading",
      "id": "task-1a",
      "title": "Class, Object and Default Constructor",
      "question": "Experiment 1(a): Create a class, create its object, and demonstrate the use of a default constructor to initialize college details (ID, name, city) and print them.",
      "aim": "To demonstrate class definition, object instantiation, and default constructor initialization in Java.",
      "tags": [
        "Java",
        "OOP",
        "Classes & Objects",
        "Default Constructor"
      ],
      "folderPath": "java",
      "filePath": "java/DefaultConstructor.java",
      "filesCount": 1,
      "files": [
        {
          "name": "DefaultConstructor.java",
          "path": "java/DefaultConstructor.java",
          "size": "548 B",
          "type": "java",
          "extension": "java",
          "content": "public class DefaultConstructor {\n    int college_id;\n    String college_name;\n    String city;\n\n    DefaultConstructor() {\n        college_id = 846;\n        college_name = \"GRIET\";\n        city = \"Hyderabad\";\n    }\n\n    void showDetails() {\n        System.out.println(\"College ID:\" + college_id);\n        System.out.println(\"College Name:\" + college_name);\n        System.out.println(\"City:\" + city);\n    }\n\n    public static void main(String[] args) {\n        DefaultConstructor obj = new DefaultConstructor();\n        obj.showDetails();\n    }\n}\n"
        }
      ]
    },
    {
      "taskNumber": "1B",
      "taskGroup": "Task 1",
      "groupTitle": "Constructors and overloading",
      "id": "task-1b",
      "title": "Parametrized Constructor",
      "question": "Experiment 1(b): Demonstrate the use of parametrized constructor alongside a default constructor to initialize student attributes and parse name components into first, middle, and last names.",
      "aim": "To implement parameterized constructors and string splitting in object-oriented Java programming.",
      "tags": [
        "Java",
        "OOP",
        "Parametrized Constructor",
        "Scanner",
        "Strings"
      ],
      "folderPath": "java",
      "filePath": "java/ParamConstructor.java",
      "filesCount": 1,
      "files": [
        {
          "name": "ParamConstructor.java",
          "path": "java/ParamConstructor.java",
          "size": "1.5 KB",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Scanner;\n\npublic class ParamConstructor {\n    int sid;\n    String sname;\n\n    ParamConstructor() {\n        sid = 125;\n        sname = \"Sindhu\";\n    }\n\n    ParamConstructor(int id, String name) {\n        sid = id;\n        sname = name;\n    }\n\n    void showDetails1() {\n        System.out.println(\"The Default value of the student is:\");\n        System.out.println(\"Sid: \" + sid);\n        System.out.println(\"Sname: \" + sname);\n    }\n\n    void showDetails2() {\n        System.out.println(\"Sid: \" + sid);\n        System.out.println(\"Name of the Student is:\");\n        \n        String[] parts = sname.trim().split(\"\\\\s+\");\n        if (parts.length == 1) {\n            System.out.println(\"firstname: \" + parts[0]);\n        } else if (parts.length == 2) {\n            System.out.println(\"firstname: \" + parts[0]);\n            System.out.println(\"lastname: \" + parts[1]);\n        } else if (parts.length >= 3) {\n            System.out.println(\"firstname: \" + parts[0]);\n            System.out.println(\"middlename: \" + parts[1]);\n            System.out.println(\"lastname: \" + parts[2]);\n        }\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        \n        int id = sc.nextInt();\n        sc.nextLine();\n        String name = sc.nextLine();\n\n        ParamConstructor defaultObj = new ParamConstructor();\n        defaultObj.showDetails1();\n        ParamConstructor paramObj = new ParamConstructor(id, name);\n        paramObj.showDetails2();\n\n        sc.close();\n    }\n}\n"
        }
      ]
    },
    {
      "taskNumber": "1C",
      "taskGroup": "Task 1",
      "groupTitle": "Constructors and overloading",
      "id": "task-1c",
      "title": "Method Overloading",
      "question": "Experiment 1(c): Implement method overloading by defining multiple display() methods accepting different argument types (char, char + int, int + double).",
      "aim": "To understand compile-time polymorphism through method overloading in Java.",
      "tags": [
        "Java",
        "OOP",
        "Method Overloading",
        "Polymorphism"
      ],
      "folderPath": "java",
      "filePath": "java/MethodOverloading.java",
      "filesCount": 1,
      "files": [
        {
          "name": "MethodOverloading.java",
          "path": "java/MethodOverloading.java",
          "size": "882 B",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Scanner;\n\nclass Demo {\n    void display(char c) {\n        System.out.println(\"Value of character = \" + c);\n    }\n    \n    void display(char c, int num) {\n        System.out.println(\"Value of character = \" + c);\n        System.out.println(\"Value of Integer number = \" + num);\n    }\n    void display(int num, double d) {\n        System.out.println(\"Value of Integer number = \" + num);\n        System.out.println(\"Value of Floating Number = \" + d);\n    }\n}\n\npublic class MethodOverloading {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        \n        char c = sc.next().charAt(0);\n        int num = sc.nextInt();\n        double d = sc.nextDouble();\n        \n        Demo demo = new Demo();\n        \n        demo.display(c);\n        demo.display(c, num);\n        demo.display(num, d);\n        \n        sc.close();\n    }\n}\n"
        }
      ]
    },
    {
      "taskNumber": "1D",
      "taskGroup": "Task 1",
      "groupTitle": "Constructors and overloading",
      "id": "task-1d",
      "title": "Constructor Overloading",
      "question": "Experiment 1(d): Demonstrate constructor overloading with default, single integer, single String, and double parameter (int, double) constructors.",
      "aim": "To implement multiple constructor definitions with varying parameters in a single class.",
      "tags": [
        "Java",
        "OOP",
        "Constructor Overloading",
        "Constructors"
      ],
      "folderPath": "java",
      "filePath": "java/ConstructorOverloading.java",
      "filesCount": 1,
      "files": [
        {
          "name": "ConstructorOverloading.java",
          "path": "java/ConstructorOverloading.java",
          "size": "1.2 KB",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Scanner;\n\npublic class ConstructorOverloading {\n    int i;\n    int j;\n\n    ConstructorOverloading() {\n        i = 100;\n        j = 200;\n        System.out.println(\"Inside default constructor\");\n        System.out.println(\"Value of i: \" + i + \" and j: \" + j);\n    }\n\n    ConstructorOverloading(int p) {\n        System.out.println(\"Inside single parameter constructor with int value = \" + p);\n    }\n\n    ConstructorOverloading(String s) {\n        System.out.println(\"Inside single parameter constructor with String object\");\n        System.out.println(\"String Value = \" + s);\n    }\n\n    ConstructorOverloading(int p, double k) {\n        System.out.println(\"Inside double parameter constructor value of p = \" + p + \" and k = \" + k);\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n\n        int intVal = sc.nextInt();\n        sc.nextLine();\n        String strVal = sc.nextLine();\n        double doubleVal = sc.nextDouble();\n\n        new ConstructorOverloading();\n        new ConstructorOverloading(intVal);\n        new ConstructorOverloading(strVal);\n        new ConstructorOverloading(intVal, doubleVal);\n\n        sc.close();\n    }\n}\n"
        }
      ]
    },
    {
      "taskNumber": "2A",
      "taskGroup": "Task 2",
      "groupTitle": "Strings",
      "id": "task-2a",
      "title": "Universal Palindrome",
      "question": "Experiment 2(a): Check whether an input string is a palindrome using StringBuilder and the reverse() method.",
      "aim": "To reverse strings and verify palindromic equivalence using Java String and StringBuilder APIs.",
      "tags": [
        "Java",
        "Strings",
        "StringBuilder",
        "Palindrome"
      ],
      "folderPath": "java",
      "filePath": "java/palindrome.java",
      "filesCount": 1,
      "files": [
        {
          "name": "palindrome.java",
          "path": "java/palindrome.java",
          "size": "669 B",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Scanner;\n\npublic class palindrome {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        \n        if (sc.hasNextLine()) {\n            String str = sc.nextLine();\n            String reversed = \"\";\n            \n            for (int i = str.length() - 1; i >= 0; i--) {\n                reversed += str.charAt(i);\n            }\n            \n            if (str.equals(reversed)) {\n                System.out.println(\"string \" + str + \" is palindrome\");\n            } else {\n                System.out.println(\"string \" + str + \" is not palindrome\");\n            }\n        }\n        \n        sc.close();\n    }\n}\n"
        }
      ]
    },
    {
      "taskNumber": "2B",
      "taskGroup": "Task 2",
      "groupTitle": "Strings",
      "id": "task-2b",
      "title": "Names in Ascending Order",
      "question": "Experiment 2(b): Read an array of N names and sort them in ascending alphabetical order using Arrays.sort().",
      "aim": "To sort string arrays in lexicographical order using Java standard utilities.",
      "tags": [
        "Java",
        "Strings",
        "Arrays.sort",
        "Sorting",
        "Scanner"
      ],
      "folderPath": "java",
      "filePath": "java/sort.java",
      "filesCount": 1,
      "files": [
        {
          "name": "sort.java",
          "path": "java/sort.java",
          "size": "742 B",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Arrays;\nimport java.util.Scanner;\n\npublic class sort {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        \n        if (sc.hasNextInt()) {\n            int n = sc.nextInt();\n            String[] names = new String[n];\n            \n            for (int i = 0; i < n; i++) {\n                names[i] = sc.next();\n            }\n            \n            Arrays.sort(names);\n            \n            System.out.print(\"Names in Sorted Order:\");\n            for (int i = 0; i < n; i++) {\n                System.out.print(names[i]);\n                if (i < n - 1) {\n                    System.out.print(\",\");\n                }\n            }\n        }\n        \n        sc.close();\n    }\n}\n"
        }
      ]
    },
    {
      "taskNumber": "2C",
      "taskGroup": "Task 2",
      "groupTitle": "Strings",
      "id": "task-2c",
      "title": "String Tokenizer",
      "question": "Experiment 2(c): Tokenize an input line of space-separated values, display total token count, compute the sum of integers, and terminate gracefully when a non-integer token is encountered.",
      "aim": "To parse delimited string tokens and perform type conversion with exception handling.",
      "tags": [
        "Java",
        "Strings",
        "StringTokenizer",
        "Parsing",
        "Exceptions"
      ],
      "folderPath": "java",
      "filePath": "java/token.java",
      "filesCount": 1,
      "files": [
        {
          "name": "token.java",
          "path": "java/token.java",
          "size": "980 B",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Scanner;\nimport java.util.StringTokenizer;\n\npublic class token {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String line = sc.nextLine();\n        StringTokenizer st = new StringTokenizer(line);\n        \n        int totalTokens = st.countTokens();\n        System.out.println(\"Total Number of tokens:\" + totalTokens);\n\n        int sum = 0;\n        while (st.hasMoreTokens()) {\n            String token = st.nextToken();\n            try {\n                int num = Integer.parseInt(token);\n                System.out.print(num+\" \");\n                sum += num;\n            } catch (NumberFormatException e) {\n                System.out.println();\n                System.out.println(\"non integer is encountered. terminated.\");\n                sc.close();\n                return;\n            }\n        }\n        System.out.println();\n        System.out.println(\"Sum of tokens :\" + sum);\n        sc.close();\n    }\n}"
        }
      ]
    },
    {
      "taskNumber": "3A",
      "taskGroup": "Task 3",
      "groupTitle": "Java keywords",
      "id": "task-3a",
      "title": "This Keyword",
      "question": "Experiment 3(a): Demonstrate the use of the 'this' keyword to access and assign instance variables while distinguishing them from local variables.",
      "aim": "To understand the 'this' keyword reference for current instance field disambiguation.",
      "tags": [
        "Java",
        "Keywords",
        "this keyword",
        "Instance Variables"
      ],
      "folderPath": "java",
      "filePath": "java/this_keyword.java",
      "filesCount": 1,
      "files": [
        {
          "name": "this_keyword.java",
          "path": "java/this_keyword.java",
          "size": "923 B",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Scanner;\n\npublic class this_keyword {\n    int x; \n    void method1(int localVar) {\n        this.x = 100;\n        localVar = 90;\n        System.out.println(\"Value of Instance variable  :\" + this.x);\n        System.out.println(\"Value of Local variable  :\" + localVar);\n    }\n\n\n    void method2() {\n        int z = 40;\n        System.out.println(\"Value of Instance variable :\" + this.x);\n        System.out.println(\"Value of Local variable z:\" + z);\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        \n        int localVal = sc.nextInt();\n        this_keyword obj = new this_keyword();\n        obj.x = sc.nextInt();\n\n        System.out.println(\"Value of Instance variable in main  :\" + obj.x);\n        System.out.println(\"Value of Local variable in main  :\" + localVal);\n\n        obj.method1(localVal);\n        obj.method2();\n\n        sc.close();\n    }\n}\n"
        }
      ]
    },
    {
      "taskNumber": "3B",
      "taskGroup": "Task 3",
      "groupTitle": "Java keywords",
      "id": "task-3b",
      "title": "Super Keyword",
      "question": "Experiment 3(b): Demonstrate the 'super' keyword to access parent class member variables from within a derived subclass.",
      "aim": "To utilize 'super' keyword to resolve superclass field references in inheritance.",
      "tags": [
        "Java",
        "Keywords",
        "super keyword",
        "Inheritance"
      ],
      "folderPath": "java",
      "filePath": "java/superExample.java",
      "filesCount": 1,
      "files": [
        {
          "name": "superExample.java",
          "path": "java/superExample.java",
          "size": "574 B",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Scanner;\n\nclass Parent {\n    int num;\n}\n\npublic class superExample extends Parent {\n    int num;\n\n    superExample() {\n        Scanner sc = new Scanner(System.in);\n        super.num = sc.nextInt();\n        this.num = sc.nextInt();\n    }\n\n    void display() {\n        System.out.println(\"Accessing Parentclass variable using super keyword: \" + super.num);\n        System.out.println(\"Accessing subclass variable: \" + this.num);\n    }\n\n    public static void main(String[] args) {\n        superExample obj = new superExample();\n        obj.display();\n    }\n}\n"
        }
      ]
    },
    {
      "taskNumber": "3C",
      "taskGroup": "Task 3",
      "groupTitle": "Java keywords",
      "id": "task-3c",
      "title": "Static Counter",
      "question": "Experiment 3(c): Demonstrate static variables by incrementing a shared static counter across multiple object instantiations.",
      "aim": "To demonstrate static field memory allocation shared across all class instances.",
      "tags": [
        "Java",
        "Keywords",
        "static",
        "Static Counter",
        "Memory"
      ],
      "folderPath": "java",
      "filePath": "java/staticCounter.java",
      "filesCount": 1,
      "files": [
        {
          "name": "staticCounter.java",
          "path": "java/staticCounter.java",
          "size": "656 B",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Scanner;\n\nclass A {\n    static int count;\n\n    A() {\n        count++;\n    }\n}\n\npublic class staticCounter {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (sc.hasNextInt()) {\n            A.count = sc.nextInt();\n\n            A c1 = new A();\n            System.out.println(\"c1 count=\" + A.count);\n\n            A c2 = new A();\n            System.out.println(\"c2 count=\" + A.count);\n\n            A c3 = new A();\n            System.out.println(\"c3 count=\" + A.count);\n\n            A c4 = new A();\n            System.out.println(\"c4 count=\" + A.count);\n        }\n        sc.close();\n    }\n}\n"
        }
      ]
    },
    {
      "taskNumber": "3D",
      "taskGroup": "Task 3",
      "groupTitle": "Java keywords",
      "id": "task-3d",
      "title": "Final Keyword",
      "question": "Experiment 3(d): Demonstrate the use of the 'final' keyword to declare immutable, constant variables in Java.",
      "aim": "To enforce value immutability using the final modifier in Java.",
      "tags": [
        "Java",
        "Keywords",
        "final",
        "Constants"
      ],
      "folderPath": "java",
      "filePath": "java/FinalKeyword.java",
      "filesCount": 1,
      "files": [
        {
          "name": "FinalKeyword.java",
          "path": "java/FinalKeyword.java",
          "size": "289 B",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Scanner;\n\npublic class FinalKeyword {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (sc.hasNextInt()) {\n            final int x = sc.nextInt();\n            System.out.println(x);\n        }\n        sc.close();\n    }\n}\n"
        }
      ]
    },
    {
      "taskNumber": "4A",
      "taskGroup": "Task 4",
      "groupTitle": "Inheritance and interfaces",
      "id": "task-4a",
      "title": "Method Overriding",
      "question": "Experiment 4(a): Implement runtime polymorphism via method overriding in a Bank interest rate hierarchy (SBI, ICICI, Axis).",
      "aim": "To demonstrate method overriding and dynamic method dispatch across bank classes.",
      "tags": [
        "Java",
        "OOP",
        "Method Overriding",
        "Polymorphism",
        "Inheritance"
      ],
      "folderPath": "java",
      "filePath": "java/MethodOverriding.java",
      "filesCount": 1,
      "files": [
        {
          "name": "MethodOverriding.java",
          "path": "java/MethodOverriding.java",
          "size": "1.2 KB",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Scanner;\n\nclass Bank {\n    int getROI() {\n        return 0;\n    }\n}\n\n// Child class 1\nclass SBI extends Bank {\n    @Override\n    int getROI() {\n        return 8;\n    }\n}\n\n// Child class 2\nclass ICICI extends Bank {\n    @Override\n    int getROI() {\n        return 7;\n    }\n}\n\n// Child class 3\nclass Axis extends Bank {\n    @Override\n    int getROI() {\n        return 9;\n    }\n}\n\npublic class MethodOverriding {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int choice = scanner.nextInt();\n\n        Bank bank = null;\n\n        switch (choice) {\n            case 1:\n                bank = new SBI();\n                System.out.println(\"SBI rate of interest=\" + bank.getROI() + \"%\");\n                break;\n            case 2:\n                bank = new ICICI();\n                System.out.println(\"ICICI rate of interest=\" + bank.getROI() + \"%\");\n                break;\n            case 3:\n                bank = new Axis();\n                System.out.println(\"Axis rate of interest=\" + bank.getROI() + \"%\");\n                break;\n            default:\n                System.out.println(\"Invalid Input\");\n                break;\n        }\n\n        scanner.close();\n    }\n}\n"
        }
      ]
    },
    {
      "taskNumber": "4B",
      "taskGroup": "Task 4",
      "groupTitle": "Inheritance and interfaces",
      "id": "task-4b",
      "title": "Dynamic Method Dispatch",
      "question": "Experiment 4(b): Demonstrate dynamic method dispatch (runtime polymorphism) using superclass reference variables executing overridden callme() methods.",
      "aim": "To demonstrate polymorphic method resolution at runtime using base class reference variables.",
      "tags": [
        "Java",
        "OOP",
        "Dynamic Dispatch",
        "Polymorphism",
        "Inheritance"
      ],
      "folderPath": "java",
      "filePath": "java/DynamicMethod.java",
      "filesCount": 1,
      "files": [
        {
          "name": "DynamicMethod.java",
          "path": "java/DynamicMethod.java",
          "size": "994 B",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Scanner;\n\nclass A {\n    int x;\n\n    A(int x) {\n        this.x = x;\n    }\n\n    void callme() {\n        System.out.println(\"Number in A: \" + x);\n    }\n}\n\nclass B extends A {\n    B(int x) {\n        super(x + 100);\n    }\n\n    @Override\n    void callme() {\n        System.out.println(\"Number in B: \" + x);\n    }\n}\n\nclass C extends A {\n    C(int x) {\n        super(x + 200);\n    }\n\n    @Override\n    void callme() {\n        System.out.println(\"Number in C: \" + x);\n    }\n}\n\npublic class DynamicMethod {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n\n        int valA = scanner.nextInt();\n        int valB = scanner.nextInt();\n        int valC = scanner.nextInt();\n\n        A objA = new A(valA);\n        B objB = new B(valB);\n        C objC = new C(valC);\n\n        A ref;\n\n        ref = objA;\n        ref.callme();\n\n        ref = objB;\n        ref.callme();\n\n        ref = objC;\n        ref.callme();\n\n        scanner.close();\n    }\n}\n"
        }
      ]
    },
    {
      "taskNumber": "4C",
      "taskGroup": "Task 4",
      "groupTitle": "Inheritance and interfaces",
      "id": "task-4c",
      "title": "Multiple Inheritance with Interface",
      "question": "Experiment 4(c): Implement multiple inheritance using an interface (Exam) combined with class inheritance (Student -> Result) to calculate percentage.",
      "aim": "To achieve multiple inheritance using Java interfaces and class extension.",
      "tags": [
        "Java",
        "OOP",
        "Interfaces",
        "Multiple Inheritance"
      ],
      "folderPath": "java",
      "filePath": "java/MultipleInheritance.java",
      "filesCount": 1,
      "files": [
        {
          "name": "MultipleInheritance.java",
          "path": "java/MultipleInheritance.java",
          "size": "1.2 KB",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Scanner;\n\ninterface Exam {\n    void percentage_call();\n}\n\nclass Student implements Exam {\n    int rollno;\n    String name;\n    int marks1, marks2;\n    double percentage;\n\n    Student(int rollno, String name, int marks1, int marks2) {\n        this.rollno = rollno;\n        this.name = name;\n        this.marks1 = marks1;\n        this.marks2 = marks2;\n    }\n\n    @Override\n    public void percentage_call() {\n        percentage = (marks1 + marks2) / 2.0;\n    }\n\n    void display() {\n        System.out.println(\"Name of Student: \" + name);\n        System.out.println(\"Roll No. of Student: \" + rollno);\n        System.out.println(\"Marks of Subject 1: \" + marks1);\n        System.out.println(\"Marks of Subject 2: \" + marks2);\n        System.out.println(\"Percentage: \" + percentage + \"%\");\n    }\n}\n\npublic class MultipleInheritance {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n\n        String name = sc.nextLine();\n        int rollno = sc.nextInt();\n        int marks1 = sc.nextInt();\n        int marks2 = sc.nextInt();\n\n        Student s = new Student(rollno, name, marks1, marks2);\n\n        s.percentage_call();\n        s.display();\n\n        sc.close();\n    }\n}"
        }
      ]
    },
    {
      "taskNumber": "4D",
      "taskGroup": "Task 4",
      "groupTitle": "Inheritance and interfaces",
      "id": "task-4d",
      "title": "Access Specifiers",
      "question": "Experiment 4(d): Demonstrate private, public, protected, and default access modifiers in Java classes and their visibility across classes.",
      "aim": "To verify encapsulation boundaries and access privileges of class members.",
      "tags": [
        "Java",
        "OOP",
        "Access Modifiers",
        "Encapsulation"
      ],
      "folderPath": "java",
      "filePath": "java/AccessSpecifier.java",
      "filesCount": 1,
      "files": [
        {
          "name": "AccessSpecifier.java",
          "path": "java/AccessSpecifier.java",
          "size": "887 B",
          "type": "java",
          "extension": "java",
          "content": "\nimport java.util.Scanner;\n\nclass A {\n    private int a;\n    public int b;\n    protected int c;\n    int d;\n\n    public void setA(int a) {\n        this.a = a;\n    }\n\n    public void print() {\n        System.out.println(a + \" \" + b + \" \" + c + \" \" + d);\n    }\n}\n\nclass B {\n    A obj = new A();\n    void display(){\n    obj.print();\n    }\n}\n\npublic class AccessSpecifier {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n\n        int a = scanner.nextInt();\n        int b = scanner.nextInt();\n        int c = scanner.nextInt();\n        int d = scanner.nextInt();\n        A objA = new A();\n        objA.setA(a);\n        objA.b = b;\n        objA.c = c;\n        objA.d = d;\n        B objb = new B();\n        objb.obj.setA(a);\n        objb.obj.b=b;\n        objb.obj.c=c;\n        objb.obj.d=d;\n        objb.display();\n        scanner.close();\n    }\n}"
        }
      ]
    },
    {
      "taskNumber": "5A",
      "taskGroup": "Task 5",
      "groupTitle": "Working with files",
      "id": "task-5a",
      "title": "File Information",
      "question": "Experiment 5(a): Query file system metadata using java.io.File: test existence, read/write permissions, check if file or directory, and get file length in bytes.",
      "aim": "To examine file attributes and permissions using the java.io.File class.",
      "tags": [
        "Java",
        "File I/O",
        "File Metadata",
        "java.io.File"
      ],
      "folderPath": "java",
      "filePath": "java/FileInformation.java",
      "filesCount": 1,
      "files": [
        {
          "name": "FileInformation.java",
          "path": "java/FileInformation.java",
          "size": "964 B",
          "type": "java",
          "extension": "java",
          "content": "import java.io.File;\nimport java.util.Scanner;\n\npublic class FileInformation {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String fileName = scanner.nextLine().trim();\n\n        File file = new File(fileName);\n\n        if (file.exists()) {\n            System.out.println(\"File exists\");\n\n            if (file.canRead()) {\n                System.out.println(\"File is readable\");\n            }\n\n            if (file.canWrite()) {\n                System.out.println(\"File is writable\");\n            }\n\n            if (file.isFile()) {\n                System.out.println(\"It is a file\");\n            } else if (file.isDirectory()) {\n                System.out.println(\"It is a directory\");\n            }\n\n            System.out.println(\"The length of the file is \" + file.length() + \" bytes\");\n        } else {\n            System.out.println(\"File does not exist\");\n        }\n\n        scanner.close();\n    }\n}\n"
        }
      ]
    },
    {
      "taskNumber": "5B",
      "taskGroup": "Task 5",
      "groupTitle": "Working with files",
      "id": "task-5b",
      "title": "Reading File with Line Numbers",
      "question": "Experiment 5(b): Read a text file line-by-line using BufferedReader and FileReader, outputting each line with its corresponding line number.",
      "aim": "To perform buffered line-oriented file reading using java.io streams.",
      "tags": [
        "Java",
        "File I/O",
        "BufferedReader",
        "FileReader"
      ],
      "folderPath": "java",
      "filePath": "java/FileReading.java",
      "filesCount": 1,
      "files": [
        {
          "name": "FileReading.java",
          "path": "java/FileReading.java",
          "size": "670 B",
          "type": "java",
          "extension": "java",
          "content": "import java.io.File;\nimport java.io.FileNotFoundException;\nimport java.util.Scanner;\npublic class FileReading {\n    public static void main(String[] args) throws FileNotFoundException {\n        Scanner scanner = new Scanner(System.in);\n        String fileName = scanner.nextLine();\n        \n        File file = new File(fileName);\n        Scanner filereader = new Scanner(file);\n        \n        int lineNumber = 1;\n        while (filereader.hasNextLine()) {\n            String line = filereader.nextLine();\n            System.out.println(lineNumber + \" \" + line);\n            lineNumber++;\n        }\n        \n        filereader.close();\n        scanner.close();\n    }\n}"
        }
      ]
    },
    {
      "taskNumber": "5C",
      "taskGroup": "Task 5",
      "groupTitle": "Working with files",
      "id": "task-5c",
      "title": "Word, Character and Line Counter",
      "question": "Experiment 5(c): Count the total number of characters, words, and lines in a given text file using BufferedReader.",
      "aim": "To calculate character, word, and line metrics from a file stream.",
      "tags": [
        "Java",
        "File I/O",
        "Word Count",
        "BufferedReader"
      ],
      "folderPath": "java",
      "filePath": "java/WordCount.java",
      "filesCount": 1,
      "files": [
        {
          "name": "WordCount.java",
          "path": "java/WordCount.java",
          "size": "1.1 KB",
          "type": "java",
          "extension": "java",
          "content": "import java.io.File;\nimport java.io.FileNotFoundException;\nimport java.util.Scanner;\npublic class WordCount {\n    public static void main(String[] args) throws FileNotFoundException {\n        Scanner scanner = new Scanner(System.in);\n        String fileName = scanner.nextLine();\n        \n        File file = new File(fileName);\n        Scanner filereader = new Scanner(file);\n        int Characters=0;\n        int words=0;\n        int lineNumber = 0;\n        while (filereader.hasNextLine()) {\n            String line = filereader.nextLine();\n            Characters+=line.length();\n            lineNumber++;\n            if (filereader.hasNextLine()){\n                Characters++;\n            }\n            String trimmed=line.trim();\n            if(!trimmed.isEmpty()){\n                String word[]=trimmed.split(\"\\\\s+\");\n                words+=word.length;\n            }\n        }\n        \n        filereader.close();\n        scanner.close();\n        System.out.println(\"\\nThe number of characters is \" + Characters);\n        System.out.println(\"The number of words is \" + words);\n        System.out.println(\"The number of lines is \" + lineNumber);\n    }\n}"
        }
      ]
    },
    {
      "taskNumber": "6A",
      "taskGroup": "Task 6",
      "groupTitle": "Exceptions",
      "id": "task-6a",
      "title": "Checked Exceptions",
      "question": "Experiment 6(a): Handle compile-time checked exceptions (IOException) using try-with-resources and catch blocks when reading files.",
      "aim": "To demonstrate handling of checked exceptions mandated by the Java compiler.",
      "tags": [
        "Java",
        "Exceptions",
        "Checked Exceptions",
        "IOException"
      ],
      "folderPath": "java",
      "filePath": "java/checkedException.java",
      "filesCount": 1,
      "files": [
        {
          "name": "checkedException.java",
          "path": "java/checkedException.java",
          "size": "657 B",
          "type": "java",
          "extension": "java",
          "content": "import java.io.BufferedReader;\nimport java.io.FileReader;\nimport java.io.IOException;\nimport java.util.Scanner;\n\npublic class checkedException {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String fileName = scanner.nextLine();\n\n        try (BufferedReader br = new BufferedReader(new FileReader(fileName))) {\n            String line;\n            while ((line = br.readLine()) != null) {\n                System.out.println(line);\n            }\n        } catch (IOException e) {\n            System.out.println(\"Error reading file\");\n        } finally {\n            scanner.close();\n        }\n    }\n}\n"
        }
      ]
    },
    {
      "taskNumber": "6B",
      "taskGroup": "Task 6",
      "groupTitle": "Exceptions",
      "id": "task-6b",
      "title": "Unchecked Exceptions",
      "question": "Experiment 6(b): Catch and handle runtime unchecked exceptions including NegativeArraySizeException and ArrayIndexOutOfBoundsException.",
      "aim": "To manage runtime exceptions and prevent application crashes using multiple catch blocks.",
      "tags": [
        "Java",
        "Exceptions",
        "Unchecked Exceptions",
        "ArrayIndexOutOfBoundsException"
      ],
      "folderPath": "java",
      "filePath": "java/uncheckedException.java",
      "filesCount": 1,
      "files": [
        {
          "name": "uncheckedException.java",
          "path": "java/uncheckedException.java",
          "size": "801 B",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Scanner;\n\npublic class uncheckedException {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n\n        try {\n            int size = scanner.nextInt();\n            \n            int[] arr = new int[size];\n\n            for (int i = 0; i < size; i++) {\n                arr[i] = scanner.nextInt();\n            }\n\n            int index = scanner.nextInt();\n\n            System.out.println(\"Element at index \" + index + \": \" + arr[index]);\n\n        } catch (NegativeArraySizeException e) {\n            System.out.println(\"Array size cannot be negative.\");\n        } catch (ArrayIndexOutOfBoundsException e) {\n            System.out.println(\"The specified index does not exist\");\n        } finally {\n            scanner.close();\n        }\n    }\n}\n"
        }
      ]
    },
    {
      "taskNumber": "7A",
      "taskGroup": "Task 7",
      "groupTitle": "Threads",
      "id": "task-7a",
      "title": "Thread.sleep() & Concurrency",
      "question": "Experiment 7(a): Create three concurrent threads printing 'Good Morning' (1s sleep), 'Hello' (2s sleep), and 'Welcome' (3s sleep) using Runnable.",
      "aim": "To implement multithreaded concurrent execution using the Runnable interface and Thread.sleep().",
      "tags": [
        "Java",
        "Multithreading",
        "Runnable",
        "Thread.sleep"
      ],
      "folderPath": "java",
      "filePath": "java/MultiThread.java",
      "filesCount": 1,
      "files": [
        {
          "name": "MultiThread.java",
          "path": "java/MultiThread.java",
          "size": "1.1 KB",
          "type": "java",
          "extension": "java",
          "content": "class First_Thread implements Runnable\n{\n    int i=0;\npublic void run()\n{\nwhile(i<5)\n{\ntry\n{\nSystem.out.println(\"Good Morning\"); \ni++;\nThread.sleep(1000);\n}\ncatch(InterruptedException e)\n{\nSystem.out.println(\"First Thread is interrupted when sleeping\");\n}\n}\n}\n}\nclass Second_Thread implements Runnable\n{\n int i=0;\npublic void run()\n{\nwhile(i<5)\n{\ntry\n{\nSystem.out.println(\"Hello\"); i++;\nThread.sleep(2000);\n}\ncatch(InterruptedException e)\n{\nSystem.out.println(\"Second Thread is interrupted when sleeping\");\n}}\n}}\nclass Third_Thread implements Runnable\n{\npublic void run()\n{\n    int i=0;\nwhile(i<5)\n{\ntry\n{\nSystem.out.println(\"Welcome\"); i++;\nThread.sleep(3000);\n}\ncatch(InterruptedException e)\n{\nSystem.out.println(\"Third Thread is interrupted when sleeping\");\n}\n}\n}\n}\npublic class MultiThread\n{\npublic static void main(String[] args)\n{\nFirst_Thread ft=new First_Thread(); \nSecond_Thread st = new Second_Thread(); \nThird_Thread tt=new Third_Thread();\nThread thread1=new Thread(ft); \nthread1.start();\nThread thread2=new Thread(st); \nthread2.start();\nThread thread3=new Thread(tt);\nthread3.start();\n}\n}"
        }
      ]
    },
    {
      "taskNumber": "7B",
      "taskGroup": "Task 7",
      "groupTitle": "Threads",
      "id": "task-7b",
      "title": "Producer Consumer Problem",
      "question": "Experiment 7(b): Implement inter-thread communication and synchronization for the Producer-Consumer problem using wait(), notify(), and a bounded queue buffer.",
      "aim": "To demonstrate inter-thread communication and mutual exclusion using Java synchronized methods.",
      "tags": [
        "Java",
        "Multithreading",
        "Synchronization",
        "Producer-Consumer",
        "wait/notify"
      ],
      "folderPath": "java",
      "filePath": "java/ProducerConsumer.java",
      "filesCount": 1,
      "files": [
        {
          "name": "ProducerConsumer.java",
          "path": "java/ProducerConsumer.java",
          "size": "2.4 KB",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Scanner;\n\nclass ProducerConsumer {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        //System.out.println(\"Enter the buffer capacity: \");\n        int capacity = scanner.nextInt();\n\n        Buffer buffer = new Buffer(capacity); \n        Producer producer = new Producer(buffer);\n        Consumer consumer = new Consumer(buffer);\n\n        Thread producerThread = new Thread(producer);\n        Thread consumerThread = new Thread(consumer);\n\n        producerThread.start();\n        consumerThread.start();\n    }\n}\n\nclass Buffer {\n    private int[] buffer;\n    private int count;\n    private int in;\n    private int out;\n    private int capacity;\n\n    public Buffer(int capacity) {\n        this.capacity = capacity;\n        this.buffer = new int[capacity];\n        this.count = 0;\n        this.in = 0;\n        this.out = 0;\n    }\n\n    public synchronized void produce(int value) throws InterruptedException {\n        while (count == capacity) {\n            wait();\n        }\n        buffer[in] = value;\n        in = (in + 1) % capacity;\n        count++;\n        System.out.println(\"Produced \" + value);\n        notifyAll();\n    }\n\n    public synchronized int consume() throws InterruptedException {\n        while (count == 0) {\n            wait();\n        }\n        int value = buffer[out];\n        out = (out + 1) % capacity;\n        count--;\n        System.out.println(\"Consumed \" + value);\n        notifyAll();\n        return value;\n    }\n}\n\nclass Producer implements Runnable {\n    private Buffer buffer;\n\n    public Producer(Buffer buffer) {\n        this.buffer = buffer;\n    }\n\n    @Override\n    public void run() {\n        int value = 0;\n        while (true) {\n            try {\n                buffer.produce(value++);\n                Thread.sleep(500); \n            } catch (InterruptedException e) {\n                Thread.currentThread().interrupt();\n                break;\n            }\n        }\n    }\n}\n\nclass Consumer implements Runnable {\n    private Buffer buffer;\n\n    public Consumer(Buffer buffer) {\n        this.buffer = buffer;\n    }\n\n   \n    public void run() {\n        while (true) {\n            try {\n                buffer.consume();\n                Thread.sleep(1000); \n            } catch (InterruptedException e) {\n                Thread.currentThread().interrupt();\n                break;\n            }\n        }\n    }\n}"
        }
      ]
    },
    {
      "taskNumber": "8A",
      "taskGroup": "Task 8",
      "groupTitle": "Collections",
      "id": "task-8a",
      "title": "ArrayList Operations",
      "question": "Experiment 8(a): Menu-driven program to perform dynamic array operations: append elements, update element at index, remove element at index, and display ArrayList.",
      "aim": "To implement collection manipulation using java.util.ArrayList.",
      "tags": [
        "Java",
        "Collections",
        "ArrayList",
        "List"
      ],
      "folderPath": "java",
      "filePath": "java/ArrayListDemo.java",
      "filesCount": 1,
      "files": [
        {
          "name": "ArrayListDemo.java",
          "path": "java/ArrayListDemo.java",
          "size": "3.7 KB",
          "type": "java",
          "extension": "java",
          "content": "import java.util.ArrayList;\nimport java.util.Scanner;\n\npublic class ArrayListDemo {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n\n        // Create the ArrayList\n        ArrayList<Integer> arrayList = new ArrayList<>();\n\n        while (true) {\n           /* System.out.println(\"\\nMenu:\");\n            System.out.println(\"1. Add elements to the ArrayList\");\n            System.out.println(\"2. Add elements at a specific index using set()\");\n            System.out.println(\"3. Remove elements by index\");\n            System.out.println(\"4. Display the ArrayList\");\n            System.out.println(\"5. Exit\");\n            System.out.print(\"Enter your choice: \"); */\n            int choice = scanner.nextInt();\n\n            switch (choice) {\n                case 1:\n                    // Add elements to the ArrayList\n                   // System.out.print(\"How many elements do you want to add? \");\n                    int numElements = scanner.nextInt();\n                    for (int i = 0; i < numElements; i++) {\n                        //System.out.print(\"Enter element to add: \");\n                        int element = scanner.nextInt();\n                        arrayList.add(element);\n                    }\n                    break;\n\n                case 2:\n                    // Add elements at a specific index using set()\n                    if (arrayList.isEmpty()) {\n                        System.out.println(\"The list is empty. Please add elements first.\");\n                    } else {\n                      //  System.out.print(\"Enter the element to add: \");\n                        int element_set = scanner.nextInt();\n                     //   System.out.print(\"Enter the index to add the element at: \");\n                        int index_set = scanner.nextInt();\n                        if (index_set >= 0 && index_set < arrayList.size()) {\n                            arrayList.set(index_set, element_set);\n                        } else {\n                            System.out.println(\"Index out of bounds. Please enter a valid index.\");\n                        }\n                    }\n                    break;\n\n                case 3:\n                    // Remove elements by index\n                    if (arrayList.isEmpty()) {\n                        System.out.println(\"The list is empty. Please add elements first.\");\n                    } else {\n                       // System.out.print(\"Enter the index of the element to remove: \");\n                        int index_remove = scanner.nextInt();\n                        if (index_remove >= 0 && index_remove < arrayList.size()) {\n                            arrayList.remove(index_remove);\n                            System.out.println(\"Element removed.\");\n                        } else {\n                            System.out.println(\"Index out of bounds. Please enter a valid index.\");\n                        }\n                    }\n                    break;\n\n                case 4:\n                    // Display the ArrayList\n                    if (arrayList.isEmpty()) {\n                        System.out.println(\"The list is empty. Please add elements first.\");\n                    } else {\n                        System.out.println(\"Current ArrayList: \" + arrayList);\n                    }\n                    break;\n\n                case 5:\n                    // Exit the program\n                    System.out.println(\"Exiting...\");\n                    scanner.close();\n                    System.exit(0);\n                    break;\n\n                default:\n                    System.out.println(\"Invalid choice. Please try again.\");\n                    break;\n            }\n        }\n    }\n}\n"
        }
      ]
    },
    {
      "taskNumber": "8B",
      "taskGroup": "Task 8",
      "groupTitle": "Collections",
      "id": "task-8b",
      "title": "Vector Operations",
      "question": "Experiment 8(b): Create, populate, and traverse a synchronized Vector containing String elements using capacity and iteration.",
      "aim": "To demonstrate synchronized dynamic collections using java.util.Vector.",
      "tags": [
        "Java",
        "Collections",
        "Vector",
        "Dynamic Array"
      ],
      "folderPath": "java",
      "filePath": "java/VectorDemo.java",
      "filesCount": 1,
      "files": [
        {
          "name": "VectorDemo.java",
          "path": "java/VectorDemo.java",
          "size": "527 B",
          "type": "java",
          "extension": "java",
          "content": "import java.util.*;\n\npublic class VectorDemo {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n\n        Vector<Integer> vec = new Vector<>();\n\n        int n = sc.nextInt();\n\n        for (int i = 0; i < n; i++) {\n            int element = sc.nextInt();\n            vec.addElement(element);\n        }\n\n        System.out.println(\"Elements are:\");\n\n        for (int i = 0; i < vec.size(); i++) {\n            System.out.print(vec.elementAt(i) + \" \");\n        }\n\n        sc.close();\n    }\n}"
        }
      ]
    },
    {
      "taskNumber": "8C",
      "taskGroup": "Task 8",
      "groupTitle": "Collections",
      "id": "task-8c",
      "title": "HashTable Key-Value Storage",
      "question": "Experiment 8(c): Store key-value mappings in a synchronized java.util.Hashtable and iterate through its keySet to display contents.",
      "aim": "To implement dictionary key-value storage using HashTable in Java Collections.",
      "tags": [
        "Java",
        "Collections",
        "Hashtable",
        "Key-Value"
      ],
      "folderPath": "java",
      "filePath": "java/HashTableDemo.java",
      "filesCount": 1,
      "files": [
        {
          "name": "HashTableDemo.java",
          "path": "java/HashTableDemo.java",
          "size": "695 B",
          "type": "java",
          "extension": "java",
          "content": "\nimport java.util.*;\n\npublic class HashTableDemo {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n\n        Hashtable<String, String> ht = new Hashtable<>();\n\n        int n = sc.nextInt();\n        sc.nextLine();\n\n        for (int i = 0; i < n; i++) {\n            String key = sc.nextLine();\n            String value = sc.nextLine();\n\n            ht.put(key, value);\n        }\n\n        System.out.println(\"Hashtable contents:\");\n\n        for (Map.Entry<String, String> entry : ht.entrySet()) {\n            System.out.println(\"Key: \" + entry.getKey() +\n                               \" Value: \" + entry.getValue());\n        }\n\n        sc.close();\n    }\n}\n"
        }
      ]
    },
    {
      "taskNumber": "8D",
      "taskGroup": "Task 8",
      "groupTitle": "Collections",
      "id": "task-8d",
      "title": "Stack LIFO Operations",
      "question": "Experiment 8(d): Menu-driven program to perform LIFO operations on java.util.Stack: push, pop, peek, check empty, and display stack elements.",
      "aim": "To implement Last-In-First-Out data structure operations using Java Stack.",
      "tags": [
        "Java",
        "Collections",
        "Stack",
        "LIFO",
        "Data Structures"
      ],
      "folderPath": "java",
      "filePath": "java/StackDemo.java",
      "filesCount": 1,
      "files": [
        {
          "name": "StackDemo.java",
          "path": "java/StackDemo.java",
          "size": "1.9 KB",
          "type": "java",
          "extension": "java",
          "content": "import java.util.*;\n\npublic class StackDemo {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n\n        Stack<Integer> stack = new Stack<>();\n\n        while (true) {\n            int choice = sc.nextInt();\n\n            switch (choice) {\n\n                case 1:\n                    int element = sc.nextInt();\n                    stack.push(element);\n                    break;\n\n                case 2:\n                    if (stack.isEmpty()) {\n                        System.out.println(\"Stack is empty. Nothing to pop.\");\n                    } else {\n                        stack.pop();\n                    }\n                    break;\n\n                case 3:\n                    if (stack.isEmpty()) {\n                        System.out.println(\"Stack is empty. Nothing to peek.\");\n                    } else {\n                        System.out.println(\"Top element: \" + stack.peek());\n                    }\n                    break;\n\n                case 4:\n                    if (stack.isEmpty()) {\n                        System.out.println(\"Stack is empty.\");\n                    } else {\n                        System.out.println(\"Stack is not empty.\");\n                    }\n                    break;\n\n                case 5:\n                    if (stack.isEmpty()) {\n                        System.out.println(\"Stack is empty. No elements to display.\");\n                    } else {\n                        System.out.println(\"Elements in the stack:\");\n                        for (int i = stack.size() - 1; i >= 0; i--) {\n                            System.out.println(stack.get(i));\n                        }\n                    }\n                    break;\n\n                case 6:\n                    System.out.println(\"Exiting program.\");\n                    sc.close();\n                    return;\n\n                default:\n                    System.out.println(\"Invalid choice.\");\n            }\n        }\n    }\n}"
        }
      ]
    },
    {
      "taskNumber": "9A",
      "taskGroup": "Task 9",
      "groupTitle": "Swing applications",
      "id": "task-9a",
      "title": "Display Simple Message with Button",
      "question": "Experiment 9(a): Design a Java Swing GUI application with a JFrame, JTextField, and JButton that displays a greeting message upon button click.",
      "aim": "To implement basic event-driven GUI forms using Swing components and ActionListener.",
      "tags": [
        "Java",
        "Swing",
        "GUI",
        "JFrame",
        "JButton",
        "ActionListener"
      ],
      "folderPath": "java",
      "filePath": "java/swingExample.java",
      "filesCount": 1,
      "files": [
        {
          "name": "swingExample.java",
          "path": "java/swingExample.java",
          "size": "722 B",
          "type": "java",
          "extension": "java",
          "content": "import javax.swing.*;\nimport java.awt.event.*;\n\npublic class swingExample {\n    public static void main(String[] args) {\n\n        JFrame frame = new JFrame(\"Button Example\");\n\n        JTextField textField = new JTextField(20);\n        JButton button = new JButton(\"Click Here\");\n\n        button.addActionListener(new ActionListener() {\n            public void actionPerformed(ActionEvent e) {\n                textField.setText(\"Welcome to griet.\");\n            }\n        });\n\n        frame.setLayout(new java.awt.FlowLayout());\n\n        frame.add(textField);\n        frame.add(button);\n\n        frame.setSize(350, 150);\n        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n        frame.setVisible(true);\n    }\n}\n"
        }
      ]
    },
    {
      "taskNumber": "9B",
      "taskGroup": "Task 9",
      "groupTitle": "Swing applications",
      "id": "task-9b",
      "title": "Factorial GUI Calculator",
      "question": "Experiment 9(b): Design a Swing GUI application using FlowLayout with input field, compute button, and output field to calculate the factorial of a number.",
      "aim": "To build interactive numerical calculator forms using Java Swing components and action listeners.",
      "tags": [
        "Java",
        "Swing",
        "GUI",
        "Factorial",
        "Event Handling"
      ],
      "folderPath": "java",
      "filePath": "java/factorialSwing.java",
      "filesCount": 1,
      "files": [
        {
          "name": "factorialSwing.java",
          "path": "java/factorialSwing.java",
          "size": "1.6 KB",
          "type": "java",
          "extension": "java",
          "content": "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\n\npublic class factorialSwing {\n    public static void main(String[] args) {\n\n        JFrame frame = new JFrame(\"Factorial Calculator\");\n\n        JLabel label1 = new JLabel(\"Enter Number:\");\n        JTextField input = new JTextField(10);\n\n        JLabel label2 = new JLabel(\"Factorial:\");\n        JTextField output = new JTextField(15);\n        output.setEditable(false);\n\n        JButton button = new JButton(\"Compute\");\n\n        button.addActionListener(new ActionListener() {\n            public void actionPerformed(ActionEvent e) {\n\n                try {\n                    int n = Integer.parseInt(input.getText());\n\n                    if (n < 0) {\n                        output.setText(\"Invalid Input\");\n                        return;\n                    }\n\n                    if (n > 20) {\n                        output.setText(\"Enter number <= 20\");\n                        return;\n                    }\n\n                    long fact = 1;\n\n                    for (int i = 1; i <= n; i++) {\n                        fact = fact * i;\n                    }\n\n                    output.setText(String.valueOf(fact));\n\n                } catch (NumberFormatException ex) {\n                    output.setText(\"Enter valid integer\");\n                }\n            }\n        });\n\n        frame.setLayout(new FlowLayout());\n\n        frame.add(label1);\n        frame.add(input);\n        frame.add(label2);\n        frame.add(output);\n        frame.add(button);\n\n        frame.setSize(350, 180);\n        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n        frame.setVisible(true);\n    }\n}\n"
        }
      ]
    },
    {
      "taskNumber": "9C",
      "taskGroup": "Task 9",
      "groupTitle": "Swing applications",
      "id": "task-9c",
      "title": "Simple GUI Calculator",
      "question": "Experiment 9(c): Build a full 16-button arithmetic calculator GUI in Swing combining BorderLayout and GridLayout with real-time operations (+, -, *, /).",
      "aim": "To implement desktop calculator software using multi-panel layout managers and arithmetic handlers.",
      "tags": [
        "Java",
        "Swing",
        "GUI",
        "Calculator",
        "GridLayout",
        "BorderLayout"
      ],
      "folderPath": "java",
      "filePath": "java/calculator.java",
      "filesCount": 1,
      "files": [
        {
          "name": "calculator.java",
          "path": "java/calculator.java",
          "size": "2.5 KB",
          "type": "java",
          "extension": "java",
          "content": "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\n\npublic class calculator {\n    public static void main(String[] args) {\n\n        JFrame frame = new JFrame(\"Simple Calculator\");\n\n        JTextField num1 = new JTextField(10);\n        JTextField num2 = new JTextField(10);\n        JTextField result = new JTextField(10);\n        result.setEditable(false);\n\n        JButton add = new JButton(\"+\");\n        JButton sub = new JButton(\"-\");\n        JButton mul = new JButton(\"*\");\n        JButton div = new JButton(\"/\");\n\n        JLabel l1 = new JLabel(\"First Number:\");\n        JLabel l2 = new JLabel(\"Second Number:\");\n        JLabel l3 = new JLabel(\"Result:\");\n\n        ActionListener calculate = new ActionListener() {\n            public void actionPerformed(ActionEvent e) {\n\n                try {\n                    double a = Double.parseDouble(num1.getText());\n                    double b = Double.parseDouble(num2.getText());\n                    double r = 0;\n\n                    String op = e.getActionCommand();\n\n                    switch (op) {\n                        case \"+\":\n                            r = a + b;\n                            break;\n\n                        case \"-\":\n                            r = a - b;\n                            break;\n\n                        case \"*\":\n                            r = a * b;\n                            break;\n\n                        case \"/\":\n                            if (b == 0) {\n                                result.setText(\"Cannot divide by zero\");\n                                return;\n                            }\n                            r = a / b;\n                            break;\n                    }\n\n                    result.setText(String.valueOf(r));\n\n                } catch (NumberFormatException ex) {\n                    result.setText(\"Enter valid numbers\");\n                }\n            }\n        };\n\n        add.addActionListener(calculate);\n        sub.addActionListener(calculate);\n        mul.addActionListener(calculate);\n        div.addActionListener(calculate);\n\n        frame.setLayout(new FlowLayout());\n\n        frame.add(l1);\n        frame.add(num1);\n\n        frame.add(l2);\n        frame.add(num2);\n\n        frame.add(l3);\n        frame.add(result);\n\n        frame.add(add);\n        frame.add(sub);\n        frame.add(mul);\n        frame.add(div);\n\n        frame.setSize(350, 250);\n        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n        frame.setVisible(true);\n    }\n}\n"
        }
      ]
    },
    {
      "taskNumber": "10A",
      "taskGroup": "Task 10",
      "groupTitle": "Mouse and keyboard events",
      "id": "task-10a",
      "title": "Mouse Events Handling",
      "question": "Experiment 10(a): Implement MouseListener and MouseMotionListener to capture and report mouse clicks, press, release, entered, exited, dragged, and moved events with coordinates.",
      "aim": "To capture, process, and log low-level mouse pointer events and coordinates in Java Swing.",
      "tags": [
        "Java",
        "Events",
        "MouseListener",
        "MouseMotionListener",
        "Swing"
      ],
      "folderPath": "java",
      "filePath": "java/Mouse_Event.java",
      "filesCount": 1,
      "files": [
        {
          "name": "Mouse_Event.java",
          "path": "java/Mouse_Event.java",
          "size": "2.8 KB",
          "type": "java",
          "extension": "java",
          "content": "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\npublic class Mouse_Event implements MouseListener,ActionListener\n{\n    static JFrame frame;\n    static JTextField text;\n    //Driver function\n    public static void main(String[] args)\n    {\n        //Create a Frame\n        frame=new JFrame(\"Mouse Event\");\n        frame.setBackground(Color.white);\n        frame.setSize(500,500);\n        frame.setLayout(null);\n        //Create a TextField\n        text=new JTextField();\n        text.setBounds(0,0,500,50);\n        frame.add(text);\n        //Create a exit button to close the frame\n        JButton exit=new JButton(\"Exit\");\n        exit.setBounds(220,235,60,30);\n        frame.add(exit);\n        //Create an object of the class Mouse_Event\n        Mouse_Event obj=new Mouse_Event();\n        //Associate MouseListener with the frame\n        frame.addMouseListener(obj);\n        //Associate ActionListener with button exit\n        exit.addActionListener(obj);\n        //Display frame\n        frame.setVisible(true);\n    }\n    //function to dispose the frame on click of exit button\n    public void actionPerformed(ActionEvent e)\n    {\n        frame.dispose();\n    }\n    //function to get co-ordinates from where cursor entered the frame\n    \n    public void mouseEntered(MouseEvent e)\n    {\n        text.setText(\"\");\n        text.setText(\"Mouse Entered the frame from point \");\n        text.setText(text.getText()+e.getX()+\" \"+e.getY());\n    }\n    //function to get co-ordinates from where cursor exited the frame\n    \n    public void mouseExited(MouseEvent e)\n    {\n        text.setText(\"\");\n        text.setText(\"Mouse Exited the frame from point \");    \n        text.setText(text.getText()+e.getX()+\" \"+e.getY());\n    }\n    //function to get co-ordinates where mouse was released\n    \n    public void mouseReleased(MouseEvent e)\n    {\n        text.setText(\"\");\n        String button=\"Right\";\n        if(e.getButton()==MouseEvent.BUTTON1)\n            button=\"Left\";\n        text.setText(button+\" Button Released at point \");\n        text.setText(text.getText()+e.getX()+\" \"+e.getY());\n    }\n    //function to get co-ordinates where and which button of mouse was pressed\n    \n    public void mousePressed(MouseEvent e)\n    {\n        text.setText(\"\");\n        String button=\"Right\";\n        if(e.getButton()==MouseEvent.BUTTON1)\n            button=\"Left\";\n        text.setText(button+\" Button Pressed at point \");\n        text.setText(text.getText()+e.getX()+\" \"+e.getY());     \n    }\n    //function to get co-ordinates where and which button of mouse was clicked\n    \n    public void mouseClicked(MouseEvent e)\n    {\n        text.setText(\"\");\n        String button=\"Right\";\n        if(e.getButton()==MouseEvent.BUTTON1)\n            button=\"Left\";\n        text.setText(button+\" Button Clicked at point \");\n        text.setText(text.getText()+e.getX()+\" \"+e.getY());    \n    }\n}\n"
        }
      ]
    },
    {
      "taskNumber": "10B",
      "taskGroup": "Task 10",
      "groupTitle": "Mouse and keyboard events",
      "id": "task-10b",
      "title": "Keyboard Events Handling",
      "question": "Experiment 10(b): Implement KeyListener to detect and display keyPressed, keyReleased, and keyTyped events with typed key characters.",
      "aim": "To capture, process, and display keyboard input events in real time using Swing.",
      "tags": [
        "Java",
        "Events",
        "KeyListener",
        "Keyboard Events",
        "Swing"
      ],
      "folderPath": "java",
      "filePath": "java/Keyboard_Event.java",
      "filesCount": 1,
      "files": [
        {
          "name": "Keyboard_Event.java",
          "path": "java/Keyboard_Event.java",
          "size": "2.0 KB",
          "type": "java",
          "extension": "java",
          "content": "import java.awt.*;\nimport java.awt.event.*;\nimport javax.swing.*;\n\npublic class Keyboard_Event \n{\n    private JFrame f1;\n    private JLabel hl;\n    private JLabel sl;\n    private JPanel p1;\n\n    public Keyboard_Event() \n    {\n        prepareGUI();\n    }\n\n    public static void main(String[] args) \n    {\n            Keyboard_Event obj = new Keyboard_Event();\n            obj.showKeyListenerDemo();\n    }\n\n    private void prepareGUI() {\n        f1 = new JFrame(\"Keyboard events\");\n        f1.setSize(400, 400);\n        f1.setLayout(new GridLayout(3, 1));\n\n        hl = new JLabel(\"\", JLabel.CENTER);\n        sl = new JLabel(\"\", JLabel.CENTER);\n        sl.setSize(350, 100);\n\n        p1 = new JPanel();\n        p1.setLayout(new FlowLayout());\n\n        f1.add(hl);\n        f1.add(p1);\n        f1.add(sl);\n        f1.setVisible(true);\n    }\n\n    private JTextField textField;\n\n    private void showKeyListenerDemo()\n    {\n        hl.setText(\"Listener in action: KeyListener\");\n        textField = new JTextField(10);\n        textField.addKeyListener(new CustomKeyListener());\n\n        JButton okButton = new JButton(\"OK\");\n        okButton.addActionListener(e -> sl.setText(\"Entered text: \" + textField.getText()));\n\n        p1.add(textField);\n        p1.add(okButton);\n        f1.setVisible(true);\n    }\n\n    class CustomKeyListener implements KeyListener \n    {\n        \n        public void keyTyped(KeyEvent e)\n        {\n            // Optional: Handle key typed events here\n        }\n\n        \n        public void keyPressed(KeyEvent e) \n        {\n            // Print the key pressed message\n            sl.setText(\"Key Pressed: \" + KeyEvent.getKeyText(e.getKeyCode()));\n             if (e.getKeyCode() == KeyEvent.VK_ENTER) {\n                sl.setText(\"Entered text: \" + textField.getText());\n               \n            }\n        }\n        public void keyReleased(KeyEvent e) \n        {\n            // Print the key released message\n            sl.setText(\"Key Released: \" + KeyEvent.getKeyText(e.getKeyCode()));\n        }\n    }\n}\n\n"
        }
      ]
    },
    {
      "taskNumber": "11A",
      "taskGroup": "Task 11",
      "groupTitle": "GUI with Exception Handling",
      "id": "task-11a",
      "title": "Integer Division Calculator (GUI Exception Handling)",
      "question": "Experiment 11(a): Develop a Java Swing GUI application with Numerator, Denominator input fields, a Divide button, and a Result field. Handle NumberFormatException for invalid inputs and display an error message when dividing by zero.",
      "aim": "To implement error handling within an event-driven Swing GUI application for numerical division.",
      "tags": [
        "Java",
        "Swing",
        "GUI",
        "Exception Handling",
        "GridLayout",
        "Division"
      ],
      "folderPath": "java",
      "filePath": "java/integerDivision.java",
      "filesCount": 1,
      "files": [
        {
          "name": "integerDivision.java",
          "path": "java/integerDivision.java",
          "size": "1.7 KB",
          "type": "java",
          "extension": "java",
          "content": "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.ActionEvent;\nimport java.awt.event.ActionListener;\n\npublic class integerDivision extends JFrame implements ActionListener {\n    private JTextField numeratorField;\n    private JTextField denominatorField;\n    private JTextArea resultArea;\n    private JButton divideButton;\n\n    public integerDivision() {\n        setTitle(\"Integer Division Calculator\");\n        setSize(350, 200);\n        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n        setLayout(new GridLayout(4, 2));\n\n        numeratorField = new JTextField();\n        denominatorField = new JTextField();\n        divideButton = new JButton(\"Divide\");\n        resultArea = new JTextArea();\n        resultArea.setEditable(false);\n\n        add(new JLabel(\"Numerator:\"));\n        add(numeratorField);\n        add(new JLabel(\"Denominator:\"));\n        add(denominatorField);\n        add(divideButton);\n        add(new JLabel(\"Result:\"));\n        add(new JScrollPane(resultArea));\n\n        divideButton.addActionListener(this);\n        setVisible(true);\n    }\n\n    public void actionPerformed(ActionEvent event) {\n        try {\n            int numerator = Integer.parseInt(numeratorField.getText());\n            int denominator = Integer.parseInt(denominatorField.getText());\n\n            if (denominator == 0) {\n                resultArea.setText(\"Error: Cannot divide by zero.\");\n            } else {\n                resultArea.setText(\"Result: \" + (numerator / denominator));\n            }\n        } catch (NumberFormatException e) {\n            resultArea.setText(\"Error: Please enter valid integers.\");\n        }\n    }\n\n    public static void main(String[] args) {\n        new integerDivision();\n    }\n}\n"
        }
      ]
    },
    {
      "taskNumber": "12A",
      "taskGroup": "Task 12",
      "groupTitle": "Graphics and Advanced Swing",
      "id": "task-12a",
      "title": "Traffic Light Simulation",
      "question": "Experiment 12(a): Simulate a traffic light using Swing components (JRadioButton, ButtonGroup) and custom Graphics painting (paint/repaint). Turning on one radio button illuminates the corresponding light (Red, Yellow, or Green).",
      "aim": "To implement custom graphical drawing with radio button event listeners in Java Swing.",
      "tags": [
        "Java",
        "Swing",
        "GUI",
        "Graphics",
        "JRadioButton",
        "Traffic Light"
      ],
      "folderPath": "java",
      "filePath": "java/trafficLight.java",
      "filesCount": 1,
      "files": [
        {
          "name": "trafficLight.java",
          "path": "java/trafficLight.java",
          "size": "1.6 KB",
          "type": "java",
          "extension": "java",
          "content": "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\n\npublic class trafficLight extends JFrame implements ItemListener {\n    JRadioButton redButton, yellowButton, greenButton;\n    ButtonGroup buttonGroup;\n\n    public trafficLight() {\n        setTitle(\"Traffic Light\");\n        setSize(200, 300);\n        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n        setLayout(new FlowLayout());\n\n        redButton = new JRadioButton(\"Red\", false);\n        yellowButton = new JRadioButton(\"Yellow\", false);\n        greenButton = new JRadioButton(\"Green\", false);\n\n        buttonGroup = new ButtonGroup();\n        buttonGroup.add(redButton);\n        buttonGroup.add(yellowButton);\n        buttonGroup.add(greenButton);\n\n        add(redButton);\n        add(yellowButton);\n        add(greenButton);\n\n        redButton.addItemListener(this);\n        yellowButton.addItemListener(this);\n        greenButton.addItemListener(this);\n    }\n\n    public void itemStateChanged(ItemEvent e) {\n        repaint();\n    }\n\n    public void paint(Graphics g) {\n        super.paint(g);\n        g.fillRect(50, 60, 80, 180);\n        g.fillRect(80, 240, 20, 130);\n\n        if (redButton.isSelected()) {\n            g.setColor(Color.red);\n            g.fillOval(75, 80, 35, 35);\n        } else if (yellowButton.isSelected()) {\n            g.setColor(Color.yellow);\n            g.fillOval(75, 130, 35, 35);\n        } else if (greenButton.isSelected()) {\n            g.setColor(Color.green);\n            g.fillOval(75, 180, 35, 35);\n        }\n    }\n\n    public static void main(String[] args) {\n        new trafficLight().setVisible(true);\n    }\n}\n"
        }
      ]
    },
    {
      "taskNumber": "12B",
      "taskGroup": "Task 12",
      "groupTitle": "Graphics and Advanced Swing",
      "id": "task-12b",
      "title": "Lines, Rectangles and Ovals Drawing",
      "question": "Experiment 12(b): Develop a Java Swing application extending JPanel that overrides paintComponent() to draw lines, rectangles, and ovals.",
      "aim": "To demonstrate 2D shape rendering using the Java AWT Graphics pipeline inside a Swing container.",
      "tags": [
        "Java",
        "Swing",
        "Graphics",
        "JPanel",
        "2D Shapes",
        "paintComponent"
      ],
      "folderPath": "java",
      "filePath": "java/shape.java",
      "filesCount": 1,
      "files": [
        {
          "name": "shape.java",
          "path": "java/shape.java",
          "size": "574 B",
          "type": "java",
          "extension": "java",
          "content": "import javax.swing.*;\nimport java.awt.*;\n\npublic class shape extends JPanel {\n    protected void paintComponent(Graphics g) {\n        super.paintComponent(g);\n        g.drawLine(40, 40, 180, 180);\n        g.drawRect(80, 240, 20, 130);\n        g.drawOval(75, 130, 35, 35);\n    }\n\n    public static void main(String[] args) {\n        JFrame frame = new JFrame(\"Draw Applet Using Swing\");\n        shape s = new shape();\n        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n        frame.setSize(200, 300);\n        frame.add(s);\n        frame.setVisible(true);\n    }\n}\n"
        }
      ]
    },
    {
      "taskNumber": "12C",
      "taskGroup": "Task 12",
      "groupTitle": "Graphics and Advanced Swing",
      "id": "task-12c",
      "title": "Table Display with JTable Component",
      "question": "Experiment 12(c): Display tabular student data read from a comma-separated file (Table.txt) dynamically populated into a JTable wrapped in JScrollPane.",
      "aim": "To read delimited file records and populate a graphical JTable component in Java Swing.",
      "tags": [
        "Java",
        "Swing",
        "JTable",
        "JScrollPane",
        "File I/O",
        "Table"
      ],
      "folderPath": "java",
      "filePath": "java/table.java",
      "filesCount": 2,
      "files": [
        {
          "name": "table.java",
          "path": "java/table.java",
          "size": "1.5 KB",
          "type": "java",
          "extension": "java",
          "content": "import java.io.*;\nimport java.awt.*;\nimport javax.swing.*;\nimport java.util.*;\n\nclass table extends JFrame {\n    static int r = 0, i = 0, j = 0, c = 0;\n    static Object d[][];\n    static Object h[];\n\n    table() {\n        setVisible(true);\n        setSize(500, 500);\n        Label l = new Label(\"Gokaraju Rangaraju Institute of Engineering and Technology\");\n        setTitle(\"TABLE DEMO\");\n        setLayout(new FlowLayout(FlowLayout.CENTER));\n        JTable jt = new JTable(d, h);\n        JScrollPane jsp = new JScrollPane(jt);\n        add(l);\n        add(jsp);\n    }\n\n    public static void main(String[] args) throws IOException {\n        FileReader f = new FileReader(\"Table.txt\");\n        BufferedReader b = new BufferedReader(f);\n        String s = b.readLine();\n        StringTokenizer g = new StringTokenizer(s, \",\");\n        c = g.countTokens();\n        h = new Object[c];\n        while (g.hasMoreTokens()) {\n            h[i] = g.nextToken();\n            i++;\n        }\n        while ((s = b.readLine()) != null) {\n            r++;\n        }\n        d = new Object[r][c];\n        BufferedReader br = new BufferedReader(new FileReader(\"Table.txt\"));\n        String e = br.readLine();\n        for (i = 0; i < r; i++) {\n            e = br.readLine();\n            StringTokenizer st = new StringTokenizer(e, \",\");\n            while (st.hasMoreTokens()) {\n                d[i][j] = st.nextToken();\n                j++;\n            }\n            j = 0;\n        }\n        new table();\n    }\n}\n"
        },
        {
          "name": "Table.txt",
          "path": "java/Table.txt",
          "size": "122 B",
          "type": "txt",
          "extension": "txt",
          "content": "NAME,NUMBER,MARKS,RESULT\nNAVEEN,501,544,PASS\nRAMESH,503,344,PASS\nDURGA,521,344,PASS\nASHOK,532,344,PASS\nMADHU,543,344,PASS\n"
        }
      ]
    }
  ]
};
