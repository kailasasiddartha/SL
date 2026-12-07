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
          "size": "450 B",
          "type": "java",
          "extension": "java",
          "content": "class DefaultConstructor\n{\n    int college_id;\n    String college_name;\n    String city;\n\n    DefaultConstructor(){\n    college_id=846;\n    college_name=\"GRIET\";\n    city = \"Hyderabad\";\n    }\n    void showDetails(){\n    System.out.println(\"CollegeID:\"+college_id+\"\\nCollege Name:\"+college_name+\"\\nCity:\"+city);\n    }\n\npublic static void main(String[] args){\n    DefaultConstructor object = new DefaultConstructor();\n    object.showDetails();\n    }\n}\n"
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
          "size": "1.4 KB",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Scanner;\nclass ParamConstructor {\n    int Sid;\n    String Sname;\n    ParamConstructor() {\n        Sid = 125;\n        Sname = \"Sindhu\";\n    }\n    ParamConstructor(int x, String n) {\n        Sid = x;\n        Sname = n;\n    }\n\n    void showDetails1() {\n        System.out.println(\"The Default value of the student is:\");\n        System.out.println(\"Sid: \" + Sid);\n        System.out.println(\"Sname: \" + Sname);\n    }\n    void showDetails2() {\n        System.out.println(\"Sid: \" + Sid);\n        String[] arr = Sname.split(\" \");\n             System.out.println(\"Name of the Student is:\");\n        if (arr.length==1){\n            System.out.println(\"firstname: \" + arr[0]);\n        }\n        else if (arr.length == 2) {\n            System.out.println(\"firstname: \" + arr[0]);\n            System.out.println(\"middlename: \" + arr[1]);\n        }\n        else if (arr.length == 3) {\n            System.out.println(\"firstname: \" + arr[0]);\n            System.out.println(\"middlename: \" + arr[1]);\n            System.out.println(\"lastname: \" + arr[2]);\n        }\n    }\n    public static void main(String[] args)\n    {\n        ParamConstructor p = new ParamConstructor();\n        Scanner obj = new Scanner(System.in);\n        int x = obj.nextInt();\n          obj.nextLine();\n        String y = obj.nextLine();\n        ParamConstructor p2 = new ParamConstructor(x, y);\n        p.showDetails1();\n        p2.showDetails2();\n\n        obj.close();\n    }\n}\n"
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
          "size": "712 B",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Scanner;\nclass Demo\n{\npublic void display(char c)\n{\nSystem.out.println(\"Value of character = \"+c);\n}\npublic void display(char c, int num)\n{\nSystem.out.println(\"Value of character = \"+c);\nSystem.out.println(\"Value of Integer number = \"+num);\n}\npublic void display(int num, double d)\n{\nSystem.out.println(\"Value of Integer number = \"+num);\nSystem.out.println(\"Value of Floating Number = \"+d);\n}\n}\nclass MethodOverloading\n{\npublic static void main(String args[])\n{\nScanner obj = new Scanner(System.in);\nchar c = obj.next().charAt(0);\nint number = obj.nextInt();\ndouble float_number = obj.nextDouble();\nDemo ob = new Demo();\nob.display(c);\nob.display(c,number);\nob.display(number,float_number);\n}\n}\n"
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
          "content": "import java.util.Scanner;\nclass ConstructorOverloading {\n    int i, j;\n\n    public ConstructorOverloading() {\n        i = 100;\n        j = 200;\n        System.out.println(\"Inside default constructor\");\n        System.out.println(\"Value of i: \" + i + \" and j: \" + j);\n    }\n    public ConstructorOverloading(int q) {\n        System.out.println(\"Inside single parameter constructor with int value = \" + q);\n    }\n    public ConstructorOverloading(String str) {\n        System.out.println(\"Inside single parameter constructor with String object\");\n        System.out.println(\"String Value = \" + str);\n    }\n    public ConstructorOverloading(int p, double k) {\n        System.out.println(\"Inside double parameter constructor value of p = \" + p + \" and k = \" + k);\n    }\n    public static void main(String args[]) {\n        Scanner ob = new Scanner(System.in);\n        int x = ob.nextInt();\n        ob.nextLine();\n        String str = ob.nextLine();\n        double y = ob.nextDouble();\n        ConstructorOverloading ob1 = new ConstructorOverloading();\n        ConstructorOverloading ob2 = new ConstructorOverloading(x);\n        ConstructorOverloading ob3 = new ConstructorOverloading(str);\n        ConstructorOverloading ob4 = new ConstructorOverloading(x, y);\n    }\n}\n"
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
          "size": "563 B",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Scanner;\npublic class palindrome\n{\npublic static void main(String[] args)\n{\n    Scanner input=new Scanner(System.in);\n    String s=input.nextLine();\n    if(isPalindrome(s))\n        System.out.println(\"String \"+s +\" is palindrome\");\n    else\n        System.out.println(\"String \"+s+\" is not palindrome\");\n}\npublic static boolean isPalindrome(String s1)\n{\n    int low=0;\n    int high=s1.length()-1;\n    while(low<high)\n    {\n        if(s1.charAt(low)!=s1.charAt(high))\n        return false;\n        low++;\n        high--;\n    }\n    return true;\n}\n}\n"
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
          "size": "894 B",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Scanner;\npublic class sort\n{\n    public static void main(String[] args)\n    {\n        int n;\n        String temp;\n        Scanner s = new Scanner(System.in);\n        n = s.nextInt();\n        s.nextLine();\n        String names[] = new String[n];\n\n        for(int i = 0; i < n; i++)\n        {\n            names[i] = s.nextLine();\n\n        }\n\n        for (int i = 0; i < n; i++)\n        {\n            for (int j = i + 1; j < n; j++)\n            {\n                if (names[i].compareTo(names[j])>0)\n                {\n                    temp = names[i];\n                    names[i] = names[j];\n                    names[j] = temp;\n                }\n            }\n        }\n        System.out.print(\"Names in Sorted Order:\");\n        for (int i = 0; i < n - 1; i++)\n        {\n            System.out.print(names[i] + \",\");\n        }\n        System.out.print(names[n - 1]);\n    }\n}\n"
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
          "size": "888 B",
          "type": "java",
          "extension": "java",
          "content": "import java.util.*;\nimport java.util.Scanner;\nclass token\n{\n    public static void main(String[] args)\n    {\n        String temp; int k,total=0;\n        Scanner input=new Scanner(System.in);\n        String sentence=input.nextLine();\n\n        StringTokenizer s1=new StringTokenizer(sentence);\n        System.out.println(\"Total Number of tokens:\"+s1.countTokens());\n        while(s1.hasMoreTokens())\n        {\n            temp=s1.nextToken();\n            try{\n            k=Integer.parseInt(temp);\n            System.out.print(k+\" \");\n            total=total+k;\n            }\n            catch(NumberFormatException e)\n            {\n                System.out.println();\n                System.out.println(\"non integer is encountered. terminated.\");\n                return;\n            }\n\n        }\n        System.out.println();\n        System.out.println(\"Sum of tokens :\"+total);\n    }\n}\n"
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
          "size": "711 B",
          "type": "java",
          "extension": "java",
          "content": "import java.util.*;\nclass this_keyword\n{\nint class_var;\npublic static void main(String args[])\n{\nthis_keyword  obj = new this_keyword ();\nScanner s=new Scanner(System.in);\nint x=s.nextInt();\nobj.class_var=s.nextInt();\nSystem.out.println(\"Value of Instance variable in main  :\" +obj.class_var);\nSystem.out.println(\"Value of Local variable in main  :\" + x);\nobj.method(x);\nobj.method();\n}\nvoid method(int y)\n{\ny=90;\nclass_var = 100;\nSystem.out.println(\"Value of Instance variable  :\" + this.class_var);\nSystem.out.println(\"Value of Local variable  :\" + y);\n}\nvoid method()\n{\nint z = 40;\nSystem.out.println(\"Value of Instance variable :\" + this.class_var);\nSystem.out.println(\"Value of Local variable z:\" + z);\n}}\n"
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
          "size": "625 B",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Scanner;\nclass Parentclass\n {    int num;\n}\nclass superExample extends Parentclass {\n    int num1;\n    superExample() {\n        Scanner scanner = new Scanner(System.in);\n\n        super.num=scanner.nextInt();\n        this.num1 = scanner.nextInt();\n        scanner.close();\n       }\n    void printNumber() {\n        System.out.println(\"Accessing parentclass variable using super keyword: \" + super.num);\n        System.out.println(\"Accessing subclass variable: \" + this.num1);\n    }\n    public static void main(String args[]) {\n        superExample obj = new superExample();\n        obj.printNumber();\n    }\n}\n"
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
          "size": "549 B",
          "type": "java",
          "extension": "java",
          "content": "import java.util.*;\nclass Counter2\n{\n    static Scanner obj=new Scanner(System.in);\n    static int count=obj.nextInt();\n    Counter2()\n    {\n    count++;\n    }\n}\nclass staticCounter\n{\n    public static void main(String args[])\n    {\n    Counter2 c1=new Counter2();\n    System.out.println(\"c1 count=\"+c1.count);\n    Counter2 c2=new Counter2();\n    System.out.println(\"c2 count=\"+c2.count);\n    Counter2 c3=new Counter2();\n    System.out.println(\"c3 count=\"+c3.count);\n    Counter2 c4=new Counter2();\n    System.out.println(\"c4 count=\"+c4.count);\n}\n}\n"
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
          "size": "429 B",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Scanner;\nclass FinalKeyword {\n    final int MAX_VALUE;\n     FinalKeyword(int value)\n    {\n        MAX_VALUE = value;\n    }\n    void myMethod()\n    {\n        System.out.println(MAX_VALUE);\n    }\n    public static void main(String args[]) {\n        Scanner scanner = new Scanner(System.in);\n        int value = scanner.nextInt();\n        FinalKeyword obj = new FinalKeyword(value);\n        obj.myMethod();\n    }\n}\n"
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
          "size": "1.1 KB",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Scanner;\nclass Bank {\n    int getROI() {\n        return 0;\n    }\n}\nclass SBI extends Bank {\n    int getROI() {\n        return 8;\n    }\n}\nclass ICICI extends Bank {\n    int getROI() {\n        return 7;\n    }\n}\nclass Axis extends Bank {\n    int getROI() {\n        return 9;\n    }\n}\nclass MethodOverriding {\n    public static void main(String[] args) {\n        Scanner obj = new Scanner(System.in);\n        int c = obj.nextInt();\n        if (c >= 1 && c <= 3) {\n            switch (c) {\n                case 1:\n                    SBI s = new SBI();\n                    System.out.println(\"SBI rate of interest=\" + s.getROI() + \"%\");\n                    break;\n                case 2:\n                    ICICI i = new ICICI();\n                    System.out.println(\"ICICI rate of interest=\" + i.getROI() + \"%\");\n                    break;\n                case 3:\n                    Axis a = new Axis();\n                    System.out.println(\"Axis rate of interest=\" + a.getROI() + \"%\");\n                    break;\n            }\n        } else {\n            System.out.println(\"Invalid Input\");\n        }\n    }\n}\n"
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
          "size": "1.0 KB",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Scanner;\nclass A {\n    int number;\n    A(int number) {\n        this.number = number;\n    }\n    void callme() {\n        System.out.println(\"Number in A: \" + number);\n    }\n}\nclass B extends A {\n    B(int number) {\n        super(number);\n        this.number = 100 + number;\n    }\n    void callme() {\n        System.out.println(\"Number in B: \" + number);\n    }\n}\nclass C extends A {\n    C(int number) {\n        super(number);\n        this.number = 200 + number;\n    }\n        void callme() {\n        System.out.println(\"Number in C: \" + number);\n    }\n}\npublic class DynamicMethod {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n       int num1 = scanner.nextInt();\n       int num2 = scanner.nextInt();\n        int num3 = scanner.nextInt();\n        A a = new A(num1);\n        B b = new B(num2);\n        C c = new C(num3);\n        A r;\n         r=a;\n        r.callme();\n        r=b;\n        r.callme();\n       r=c;\n        r.callme();\n        scanner.close();\n    }\n}\n"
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
          "size": "1.3 KB",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Scanner;\ninterface Exam {\n    void percent_cal();\n}\nclass Student {\n    String name;\n    int roll_no, mark1, mark2;\n    Student(String n, int r, int m1, int m2) {\n        name = n;\n        roll_no = r;\n        mark1 = m1;\n        mark2 = m2;\n    }\n    void display() {\n        System.out.println(\"Name of Student: \" + name);\n        System.out.println(\"Roll No. of Student: \" + roll_no);\n        System.out.println(\"Marks of Subject 1: \" + mark1);\n        System.out.println(\"Marks of Subject 2: \" + mark2);\n    }\n}\nclass Result extends Student implements Exam {\n    Result(String n, int r, int m1, int m2) {\n        super(n, r, m1, m2);\n    }\n    public void percent_cal() {\n        int total = (mark1 + mark2);\n        float percent = total * 100.0f / 200;\n        System.out.println(\"Percentage: \" + percent + \"%\");\n    }\n    void display() {\n        super.display();\n    }\n}\nclass MultipleInheritance {\n    public static void main(String args[]) {\n        Scanner obj = new Scanner(System.in);\n        String sname = obj.nextLine();\n        int rollno = obj.nextInt();\n        int m1 = obj.nextInt();\n        int m2 = obj.nextInt();\n        Result R = new Result(sname, rollno, m1, m2);\n        R.display();\n        R.percent_cal();\n        obj.close();\n    }}\n"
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
          "size": "699 B",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Scanner;\nclass A {\n    private int a;\n    public int b;\n    protected int c;\n    int d;\n    void setA(int a) {\n        this.a = a;\n    }\n    void print() {\n        System.out.println(a + \" \" + b + \" \" + c + \" \" + d);\n    }\n}\nclass B {\n    A x = new A();\n    void print1() {\n        x.print();\n    }\n}\nclass AccessSpecifier {\n    public static void main(String[] args) {\n       Scanner sc = new Scanner(System.in);\n       A objA = new A();\n        int a = sc.nextInt();\n        objA.setA(a);\n       objA.b = sc.nextInt();\n        objA.c = sc.nextInt();\n        objA.d = sc.nextInt();\n        B y = new B();\n        y.x = objA;\n        y.print1();\n       sc.close();\n         }\n    }\n"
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
          "size": "1.1 KB",
          "type": "java",
          "extension": "java",
          "content": "import java.io.*;\nimport java.util.*;\nimport java.nio.file.*;\nimport java.time.*;\nclass FileInformation {\n    public static void main(String[] args) {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        try {\n            String s = br.readLine();\n            File f = new File(s);\n            if (f.exists()) {\n                System.out.println(\"File exists\");\n                if (f.canRead()) {\n                    System.out.println(\"File is readable\");\n                }\n                if (f.canWrite()) {\n                    System.out.println(\"File is writable\");\n                }\n                if (f.isFile()) {\n                    System.out.println(\"It is a file\");\n                } else if (f.isDirectory()) {\n                    System.out.println(\"It is a directory\");\n                }\n                System.out.println(\"The length of the file is \" + f.length() + \" bytes\");\n\n            } else {\n                System.out.println(\"File does not exist\");\n            }\n        } catch (IOException e) {\n            System.out.println(\"An error occurred: \" + e.getMessage());\n        }\n    }\n}\n"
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
          "size": "616 B",
          "type": "java",
          "extension": "java",
          "content": "import java.io.*;\nclass FileReading {\n    public static void main(String[] args) throws IOException {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        String s = br.readLine();\n        int s1, i = 1;\n        FileInputStream fin = new FileInputStream(s);\n        System.out.print(i++ + \" \");\n\n        do {\n            s1 = fin.read();\n            if (s1 != -1) {\n                System.out.print((char) s1);\n            }\n            if ((char) s1 == '\\n') {\n                System.out.print(i++ + \" \");\n            }\n        } while (s1 != -1);\n\n        fin.close();\n    }\n}\n"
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
          "size": "902 B",
          "type": "java",
          "extension": "java",
          "content": "import java.io.*;\nclass WordCount {\n    public static void main(String[] args) throws IOException {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        String s = br.readLine();\n        int s1, ch = 0, ln = 0, wd = 0;\n        FileInputStream fin = new FileInputStream(s);\n        do {\n            s1 = fin.read();\n            if (s1 != -1) {\n                ch++;\n                 if ((char) s1 == '\\n') {\n                    ln++;\n                }\n            }\n                if ((char) s1 == ' ' || (char) s1 == '\\n') {\n                    wd++;\n                }\n\n        } while (s1 != -1);\n         if (ch > 0 ) {\n            wd++;\n        }\n        System.out.println(\"The number of characters is \" + ch);\n        System.out.println(\"The number of words is \" + wd);\n        System.out.println(\"The number of lines is \" + ln);\n        fin.close();\n    }\n}\n"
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
          "size": "878 B",
          "type": "java",
          "extension": "java",
          "content": "import java.io.BufferedReader;\nimport java.io.FileReader;\nimport java.io.IOException;\nimport java.util.Scanner;\npublic class checkedException {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String filepath = scanner.nextLine();\n        BufferedReader br = null;\n        String line;\n        try {\n            br = new BufferedReader(new FileReader(filepath));\n            while ((line = br.readLine()) != null) {\n                System.out.println(line);\n            }\n        } catch (IOException e) {\n            System.err.println(\"Error reading file\");\n        } finally {\n            try {\n                if (br != null) br.close();\n            } catch (IOException e) {\n                System.err.println(\"Error closing BufferedReader: \" + e.getMessage());\n            }\n        }\n        scanner.close();\n    }\n}\n"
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
          "size": "888 B",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Scanner;\npublic class uncheckedException {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        try {\n            int size = scanner.nextInt();\n\n            int[] arr = new int[size];\n            for (int i = 0; i < size; i++) {\n                arr[i] = scanner.nextInt();\n            }\n            int index = scanner.nextInt();\n            System.out.println(\"Element at index \" + index + \": \" + arr[index]);\n\n        } catch (NegativeArraySizeException e) {\n            System.out.println(\"Array size cannot be negative.\");\n        } catch (ArrayIndexOutOfBoundsException e) {\n            System.out.println(\"The specified index does not exist\");\n        } catch (Exception e) {\n            System.out.println(\"An error occurred: \" + e.getMessage());\n        } finally {\n            scanner.close();\n        }\n    }\n}\n"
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
          "content": "class First_Thread implements Runnable\n{\n    int i=0;\npublic void run()\n{\nwhile(i<5)\n{\ntry\n{\nSystem.out.println(\"Good Morning\");\ni++;\nThread.sleep(1000);\n}\ncatch(InterruptedException e)\n{\nSystem.out.println(\"First Thread is interrupted when sleeping\");\n}\n}\n}\n}\nclass Second_Thread implements Runnable\n{\n int i=0;\npublic void run()\n{\nwhile(i<5)\n{\ntry\n{\nSystem.out.println(\"Hello\");\n i++;\nThread.sleep(2000);\n}\ncatch(InterruptedException e)\n{\nSystem.out.println(\"Second Thread is interrupted when sleeping\");\n}}\n}}\nclass Third_Thread implements Runnable\n{\npublic void run()\n{\n    int i=0;\nwhile(i<5)\n{\ntry\n{\nSystem.out.println(\"Welcome\");\ni++;\nThread.sleep(3000);\n}\ncatch(InterruptedException e)\n{\nSystem.out.println(\"Third Thread is interrupted when sleeping\");\n}\n}\n}\n}\npublic class MultiThread\n{\npublic static void main(String[] args)\n{\nFirst_Thread ft=new First_Thread();\nSecond_Thread st = new Second_Thread();\nThird_Thread tt=new Third_Thread();\nThread thread1=new Thread(ft);\nthread1.start();\nThread thread2=new Thread(st);\nthread2.start();\nThread thread3=new Thread(tt);\nthread3.start();\n}\n}\n"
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
          "size": "2.3 KB",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Scanner;\nclass ProducerConsumer {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int capacity = scanner.nextInt();\n        Buffer buffer = new Buffer(capacity);\n        Producer producer = new Producer(buffer);\n        Consumer consumer = new Consumer(buffer);\n        Thread producerThread = new Thread(producer);\n        Thread consumerThread = new Thread(consumer);\n        producerThread.start();\n        consumerThread.start();\n    }\n}\nclass Buffer {\n    private int[] buffer;\n    private int count;\n    private int in;\n    private int out;\n    private int capacity;\n    public Buffer(int capacity) {\n        this.capacity = capacity;\n        this.buffer = new int[capacity];\n        this.count = 0;\n        this.in = 0;\n        this.out = 0;\n    }\n    public synchronized void produce(int value) throws InterruptedException {\n        while (count == capacity) {\n            wait();\n        }\n        buffer[in] = value;\n        in = (in + 1) % capacity;\n        count++;\n        System.out.println(\"Produced \" + value);\n        notifyAll();\n    }\n    public synchronized int consume() throws InterruptedException {\n        while (count == 0) {\n            wait();\n        }\n        int value = buffer[out];\n        out = (out + 1) % capacity;\n        count--;\n        System.out.println(\"Consumed \" + value);\n        notifyAll();\n        return value;\n    }\n}\nclass Producer implements Runnable {\n    private Buffer buffer;\n    public Producer(Buffer buffer) {\n        this.buffer = buffer;\n    }\n    @Override\n    public void run() {\n        int value = 0;\n        while (true) {\n            try {\n                buffer.produce(value++);\n                Thread.sleep(500);\n            } catch (InterruptedException e) {\n                Thread.currentThread().interrupt();\n                break;\n            }\n        }\n    }\n}\nclass Consumer implements Runnable {\n    private Buffer buffer;\n    public Consumer(Buffer buffer) {\n        this.buffer = buffer;\n    }\n    public void run() {\n        while (true) {\n            try {\n                buffer.consume();\n                Thread.sleep(1000);\n            } catch (InterruptedException e) {\n                Thread.currentThread().interrupt();\n                break;\n            }\n        }\n    }\n}\n"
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
          "size": "2.6 KB",
          "type": "java",
          "extension": "java",
          "content": "import java.util.ArrayList;\nimport java.util.Scanner;\npublic class ArrayListDemo {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        ArrayList<Integer> arrayList = new ArrayList<>();\n        while (true) {\n            int choice = scanner.nextInt();\n           switch (choice) {\n                case 1:\n                    int numElements = scanner.nextInt();\n                    for (int i = 0; i < numElements; i++) {\n                        int element = scanner.nextInt();\n                        arrayList.add(element);\n                    }\n                    break;\n               case 2:\n                    if (arrayList.isEmpty()) {\n                        System.out.println(\"The list is empty. Please add elements first.\");\n                    } else {\n                        int element_set = scanner.nextInt();\n                        int index_set = scanner.nextInt();\n                        if (index_set >= 0 && index_set < arrayList.size()) {\n                            arrayList.set(index_set, element_set);\n                        } else {\n                      System.out.println(\"Index out of bounds. Please enter a valid index.\");\n                        }\n                    }\n                    break;\n                case 3:\n                    if (arrayList.isEmpty()) {\n                        System.out.println(\"The list is empty. Please add elements first.\");\n                    } else {\n                        int index_remove = scanner.nextInt();\n                        if (index_remove >= 0 && index_remove < arrayList.size()) {\n                            arrayList.remove(index_remove);\n                            System.out.println(\"Element removed.\");\n                        } else {\n                      System.out.println(\"Index out of bounds. Please enter a valid index.\");\n                        }\n                    }\n                    break;\n                case 4:\n                    if (arrayList.isEmpty()) {\n                        System.out.println(\"The list is empty. Please add elements first.\");\n                    } else {\n                        System.out.println(\"Current ArrayList: \" + arrayList);\n                    }\n                    break;\n                case 5:\n                    System.out.println(\"Exiting...\");\n                    scanner.close();\n                    System.exit(0);\n                    break;\n                default:\n                    System.out.println(\"Invalid choice. Please try again.\");\n                    break;\n            }\n        }\n    }\n}\n"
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
          "size": "639 B",
          "type": "java",
          "extension": "java",
          "content": "import java.util.*;\npublic class VectorDemo {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n            Vector<String> vec = new Vector<>();\n        int numElements = scanner.nextInt();\n        scanner.nextLine();\n        for (int i = 0; i < numElements; i++) {\n            String element = scanner.nextLine();\n            vec.addElement(element);\n        }\n        Enumeration<String> en = vec.elements();\n        System.out.println(\"\\nElements are:\");\n        while (en.hasMoreElements()) {\n            System.out.print(en.nextElement() + \" \");\n        }\n        scanner.close();\n    }\n}\n"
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
          "size": "845 B",
          "type": "java",
          "extension": "java",
          "content": "import java.util.Hashtable;\nimport java.util.Enumeration;\nimport java.util.Scanner;\npublic class HashTableDemo {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        Hashtable<String, String> hashtable = new Hashtable<>();\n        int numPairs = scanner.nextInt();\n        scanner.nextLine();\n        for (int i = 0; i < numPairs; i++) {\n            String key = scanner.nextLine();\n            String value = scanner.nextLine();\n            hashtable.put(key, value);\n        }\n        Enumeration<String> keys = hashtable.keys();\n        System.out.println(\"\\nHashtable contents:\");\n        while (keys.hasMoreElements()) {\n            String key = keys.nextElement();\n            System.out.println(\"Key: \" + key + \" Value: \" + hashtable.get(key));\n        }\n        scanner.close();\n    }\n}\n"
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
          "size": "2.2 KB",
          "type": "java",
          "extension": "java",
          "content": "import java.util.*;\npublic class StackDemo {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        Stack<String> stack = new Stack<>();\n        boolean exit = false;\n        while (!exit) {\n            int choice = scanner.nextInt();\n            scanner.nextLine();\n            switch (choice) {\n                case 1:\n                    String pushElement = scanner.nextLine();\n                    stack.push(pushElement);\n                    break;\n                case 2:\n                    if (stack.isEmpty()) {\n                        System.out.println(\"Stack is empty. Nothing to pop.\");\n                    } else {\n                        String poppedElement = stack.pop();\n                    }\n                    break;\n                case 3:\n                    if (stack.isEmpty()) {\n                        System.out.println(\"Stack is empty. Nothing to peek.\");\n                    } else {\n                        String topElement = stack.peek();\n                    System.out.println(\"Top element of the stack is \\\"\" + topElement + \"\\\".\");\n                    }\n                    break;\n                case 4:\n                    if (stack.isEmpty()) {\n                        System.out.println(\"The stack is empty.\");\n                    } else {\n                        System.out.println(\"The stack is not empty.\");\n                    }\n                    break;\n                case 5:\n                    if (stack.isEmpty()) {\n                        System.out.println(\"Stack is empty. No elements to display.\");\n                    } else {\n                        System.out.println(\"Elements in the stack:\");\n                        for (String element : stack) {\n                            System.out.println(element);\n                        }\n                    }\n                    break;\n                case 6:\n                    exit = true;\n                    System.out.println(\"Exiting program.\");\n                    break;\n                default:\n               System.out.println(\"Invalid choice. Please enter a number between 1 and 6.\");\n                    break;\n            }        }\n        scanner.close();\n    }\n}\n"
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
          "size": "586 B",
          "type": "java",
          "extension": "java",
          "content": "import java.awt.event.*;\nimport javax.swing.*;\npublic class swingExample {\npublic static void main(String[] args)\n{\n    JFrame f=new JFrame(\"Button Example\");\n    final JTextField tf=new JTextField();\n    tf.setBounds(50,50,150,30);\n    JButton b=new JButton(\"Click Here\");\n    b.setBounds(50,150,150,30);\n\n    b.addActionListener(new ActionListener()\n    {\n        public void actionPerformed(ActionEvent e)\n        {\n            tf.setText(\"Welcome to griet.\");\n        }\n    });\n\n    f.add(b);\n    f.add(tf);\n    f.setSize(500,400);\n   f.setLayout(null);\n    f.setVisible(true);\n}\n}\n"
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
          "size": "1.3 KB",
          "type": "java",
          "extension": "java",
          "content": "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\npublic class factorialSwing extends JFrame implements ActionListener {\n    JTextField iTF, oTF;\n    JButton B1;\n        public factorialSwing() {\n        setLayout(new FlowLayout());\n        JLabel inputLabel = new JLabel(\"Enter an integer:\");\n        iTF = new JTextField(10);\n        JLabel outputLabel = new JLabel(\"Factorial:\");\n        oTF = new JTextField(10);\n        oTF.setEditable(false);\n        B1 = new JButton(\"Compute\");\n        add(inputLabel);\n        add(iTF);\n        add(outputLabel);\n        add(oTF);\n        add(B1);\n        B1.addActionListener(this);\n        setTitle(\"Factorial Calculator\");\n        setSize(300, 150);\n        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n        setVisible(true);\n        setLocationRelativeTo(null);\n    }\n    public void actionPerformed(ActionEvent e) {\n        try {\n            int number = Integer.parseInt(iTF.getText());\n            int result = factorial(number);\n            oTF.setText(String.valueOf(result));\n        } catch (NumberFormatException ex) {\n            oTF.setText(\"Invalid input\");\n        }\n    }\n    public int factorial(int n) {\n        if (n == 0)\n            return 1;\n        else\n            return n * factorial(n - 1);\n    }\n    public static void main(String[] args) {\n        new factorialSwing();\n    }\n}\n"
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
          "size": "3.8 KB",
          "type": "java",
          "extension": "java",
          "content": "import java.awt.event.*;\nimport javax.swing.*;\nimport java.awt.*;\nclass calculator extends JFrame implements ActionListener\n{\n    static JFrame f;\n\n    static JTextField l;\n\n    String s0, s1, s2;\n\n    calculator()\n    {\n        s0 = s1 = s2 = \"\";\n    }\n\n    public static void main(String args[])\n    {\n        f = new JFrame(\"calculator\");\n\n        calculator c = new calculator();\n\n        l = new JTextField(16);\n\n        l.setEditable(false);\n\n        JButton b0, b1, b2, b3, b4, b5, b6, b7, b8, b9, ba, bs, bd, bm, be, beq, beq1;\n\n        b0 = new JButton(\"0\");\n        b1 = new JButton(\"1\");\n        b2 = new JButton(\"2\");\n        b3 = new JButton(\"3\");\n        b4 = new JButton(\"4\");\n        b5 = new JButton(\"5\");\n        b6 = new JButton(\"6\");\n        b7 = new JButton(\"7\");\n        b8 = new JButton(\"8\");\n        b9 = new JButton(\"9\");\n\n        beq1 = new JButton(\"=\");\n\n        ba = new JButton(\"+\");\n        bs = new JButton(\"-\");\n        bd = new JButton(\"/\");\n        bm = new JButton(\"*\");\n        beq = new JButton(\"C\");\n\n        be = new JButton(\".\");\n\n        JPanel p = new JPanel();\n\n        bm.addActionListener(c);\n        bd.addActionListener(c);\n        bs.addActionListener(c);\n        ba.addActionListener(c);\n        b9.addActionListener(c);\n        b8.addActionListener(c);\n        b7.addActionListener(c);\n        b6.addActionListener(c);\n        b5.addActionListener(c);\n        b4.addActionListener(c);\n        b3.addActionListener(c);\n        b2.addActionListener(c);\n        b1.addActionListener(c);\n        b0.addActionListener(c);\n        be.addActionListener(c);\n        beq.addActionListener(c);\n        beq1.addActionListener(c);\n\n        p.add(l);\n        p.add(ba);\n        p.add(b1);\n        p.add(b2);\n        p.add(b3);\n        p.add(bs);\n        p.add(b4);\n        p.add(b5);\n        p.add(b6);\n        p.add(bm);\n        p.add(b7);\n        p.add(b8);\n        p.add(b9);\n        p.add(bd);\n        p.add(be);\n        p.add(b0);\n        p.add(beq);\n        p.add(beq1);\n\n        p.setBackground(Color.blue);\n\n        f.add(p);\n\n        f.setSize(200, 220);\n     f.show();\n    }\n    public void actionPerformed(ActionEvent e)\n    {\n        String s = e.getActionCommand();\n\n        if ((s.charAt(0) >= '0' && s.charAt(0) <= '9') || s.charAt(0) == '.')\n        {\n            if (!s1.equals(\"\"))\n                s2 = s2 + s;\n            else\n                s0 = s0 + s;\n\n            l.setText(s0 + s1 + s2);\n        }\n        else if (s.charAt(0) == 'C') {\n            s0 = s1 = s2 = \"\";\n\n            l.setText(s0 + s1 + s2);\n        }\n        else if (s.charAt(0) == '=') {\n\n            double te;\n\n            if (s1.equals(\"+\"))\n                te = (Double.parseDouble(s0) + Double.parseDouble(s2));\n            else if (s1.equals(\"-\"))\n                te = (Double.parseDouble(s0) - Double.parseDouble(s2));\n            else if (s1.equals(\"/\"))\n                te = (Double.parseDouble(s0) / Double.parseDouble(s2));\n            else\n                te = (Double.parseDouble(s0) * Double.parseDouble(s2));\n\n            l.setText(s0 + s1 + s2 + \"=\" + te);\n\n            s0 = Double.toString(te);\n\n            s1 = s2 = \"\";\n        }\n        else {\n            if (s1.equals(\"\") || s2.equals(\"\"))\n                s1 = s;\n            else {\n                double te;\n\n                if (s1.equals(\"+\"))\n                    te = (Double.parseDouble(s0) + Double.parseDouble(s2));\n                else if (s1.equals(\"-\"))\n                    te = (Double.parseDouble(s0) - Double.parseDouble(s2));\n                else if (s1.equals(\"/\"))\n                    te = (Double.parseDouble(s0) / Double.parseDouble(s2));\n                else\n                    te = (Double.parseDouble(s0) * Double.parseDouble(s2));\n\n                s0 = Double.toString(te);\n\n                s1 = s;\n\n                s2 = \"\";\n            }\n\n            l.setText(s0 + s1 + s2);\n        }\n    }\n}\n"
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
          "size": "2.2 KB",
          "type": "java",
          "extension": "java",
          "content": "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\npublic class Mouse_Event implements MouseListener,ActionListener\n{\n    static JFrame frame;\n    static JTextField text;\n    public static void main(String[] args)\n    {\n        frame=new JFrame(\"Mouse Event\");\n        frame.setBackground(Color.white);\n        frame.setSize(500,500);\n        frame.setLayout(null);\n        text=new JTextField();\n        text.setBounds(0,0,500,50);\n        frame.add(text);\n        JButton exit=new JButton(\"Exit\");\n        exit.setBounds(220,235,60,30);\n        frame.add(exit);\n        Mouse_Event obj=new Mouse_Event();\n        frame.addMouseListener(obj);\n        exit.addActionListener(obj);\n        frame.setVisible(true);\n    }\n    @Override\n    public void actionPerformed(ActionEvent e)\n    {\n        frame.dispose();\n    }\n    @Override\n    public void mouseEntered(MouseEvent e)\n    {\n        text.setText(\"\");\n        text.setText(\"Mouse Entered the frame from point \");\n        text.setText(text.getText()+e.getX()+\" \"+e.getY());\n    }\n    @Override\n    public void mouseExited(MouseEvent e)\n    {\n        text.setText(\"\");\n        text.setText(\"Mouse Exited the frame from point \");\n        text.setText(text.getText()+e.getX()+\" \"+e.getY());\n    }\n    @Override\n    public void mouseReleased(MouseEvent e)\n    {\n        text.setText(\"\");\n        String button=\"Right\";\n        if(e.getButton()==MouseEvent.BUTTON1)\n            button=\"Left\";\n        text.setText(button+\" Button Released at point \");\n        text.setText(text.getText()+e.getX()+\" \"+e.getY());\n    }\n    @Override\n    public void mousePressed(MouseEvent e)\n    {\n        text.setText(\"\");\n        String button=\"Right\";\n        if(e.getButton()==MouseEvent.BUTTON1)\n            button=\"Left\";\n        text.setText(button+\" Button Pressed at point \");\n        text.setText(text.getText()+e.getX()+\" \"+e.getY());\n    }\n    @Override\n    public void mouseClicked(MouseEvent e)\n    {\n        text.setText(\"\");\n        String button=\"Right\";\n        if(e.getButton()==MouseEvent.BUTTON1)\n            button=\"Left\";\n        text.setText(button+\" Button Clicked at point \");\n        text.setText(text.getText()+e.getX()+\" \"+e.getY());\n    }\n}\n"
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
          "size": "1.8 KB",
          "type": "java",
          "extension": "java",
          "content": "import java.awt.*;\nimport java.awt.event.*;\nimport javax.swing.*;\npublic class Keyboard_Event\n{\n    private JFrame f1;\n    private JLabel hl;\n    private JLabel sl;\n    private JPanel p1;\n    public Keyboard_Event()\n    {\n        prepareGUI();\n    }\n    public static void main(String[] args)\n    {\n            Keyboard_Event obj = new Keyboard_Event();\n            obj.showKeyListenerDemo();\n    }\n    private void prepareGUI() {\n        f1 = new JFrame(\"Keyboard events\");\n        f1.setSize(400, 400);\n        f1.setLayout(new GridLayout(3, 1));\n        hl = new JLabel(\"\", JLabel.CENTER);\n        sl = new JLabel(\"\", JLabel.CENTER);\n        sl.setSize(350, 100);\n        p1 = new JPanel();\n        p1.setLayout(new FlowLayout());\n        f1.add(hl);\n        f1.add(p1);\n        f1.add(sl);\n        f1.setVisible(true);\n    }\n    private JTextField textField;\n    private void showKeyListenerDemo()\n    {\n        hl.setText(\"Listener in action: KeyListener\");\n        textField = new JTextField(10);\n        textField.addKeyListener(new CustomKeyListener());\n        JButton okButton = new JButton(\"OK\");\n        okButton.addActionListener(e -> sl.setText(\"Entered text: \" + textField.getText()));\n        p1.add(textField);\n        p1.add(okButton);\n        f1.setVisible(true);\n    }\n    class CustomKeyListener implements KeyListener\n    {\n        @Override\n        public void keyTyped(KeyEvent e)\n        {\n        }\n        @Override\n        public void keyPressed(KeyEvent e)\n        {\n            sl.setText(\"Key Pressed: \" + KeyEvent.getKeyText(e.getKeyCode()));\n             if (e.getKeyCode() == KeyEvent.VK_ENTER) {\n                sl.setText(\"Entered text: \" + textField.getText());\n\n            }\n        }\n        @Override\n        public void keyReleased(KeyEvent e)\n        {\n            sl.setText(\"Key Released: \" + KeyEvent.getKeyText(e.getKeyCode()));\n        }\n    }\n}\n"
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
          "size": "2.3 KB",
          "type": "java",
          "extension": "java",
          "content": "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.ActionEvent;\nimport java.awt.event.ActionListener;\npublic class integerDivision extends JFrame\n{\n    private JTextField tf1, tf2, tf3;\n    private JButton b1;\n    public integerDivision()\n    {\n        setTitle(\"Integer Division\");\n        setSize(300, 200);\n        JPanel inputPanel = new JPanel(new GridLayout(2, 2));\n        JPanel resultPanel = new JPanel(new GridLayout(1, 2));\n        JLabel num1Label = new JLabel(\"Num1:\");\n        tf1 = new JTextField(10);\n        JLabel num2Label = new JLabel(\"Num2:\");\n        tf2 = new JTextField(10);\n        b1 = new JButton(\"Divide\");\n        tf3 = new JTextField(10);\n        tf3.setEditable(false);\n        inputPanel.add(num1Label);\n        inputPanel.add(tf1);\n        inputPanel.add(num2Label);\n        inputPanel.add(tf2);\n        resultPanel.add(b1);\n        resultPanel.add(tf3);\n        setLayout(new BorderLayout());\n        add(inputPanel, BorderLayout.CENTER);\n        add(resultPanel, BorderLayout.SOUTH);\n        b1.addActionListener(new ActionListener()\n        {\n            @Override\n            public void actionPerformed(ActionEvent e)\n            {\n                try\n                {\n                    int num1 = Integer.parseInt(tf1.getText());\n                    int num2 = Integer.parseInt(tf2.getText());\n                    int result = num1 / num2;\n                    tf3.setText(Integer.toString(result));\n                }\n                catch (NumberFormatException ex)\n                {\n                    JOptionPane.showMessageDialog(integerDivision.this,\n                            \"Please enter valid integers for Num1 and Num2.\",\n                            \"NumberFormatException\",\n                            JOptionPane.ERROR_MESSAGE);\n                }\n                catch (ArithmeticException ex)\n                {\n                    JOptionPane.showMessageDialog(integerDivision.this,\n                            \"Cannot divide by zero. Please enter a non-zero value for Num2.\",\n                            \"ArithmeticException\",\n                            JOptionPane.ERROR_MESSAGE);\n                }\n            }\n        });\n        setVisible(true);\n    }\n    public static void main(String[] args) {\n\n                new integerDivision();\n\n    }\n}\n"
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
          "size": "1.8 KB",
          "type": "java",
          "extension": "java",
          "content": "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\npublic class trafficLight extends JFrame implements ActionListener {\n    private JRadioButton redButton, yellowButton, greenButton;\n    private ButtonGroup bg;\n    private JPanel lp;\n    public trafficLight() {\n        setTitle(\"Traffic Light Simulator\");\n        setSize(300, 400);\n        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n        setLocationRelativeTo(null);\n        redButton = new JRadioButton(\"Red\");\n        yellowButton = new JRadioButton(\"Yellow\");\n        greenButton = new JRadioButton(\"Green\");\n        bg = new ButtonGroup();\n        bg.add(redButton);\n        bg.add(yellowButton);\n        bg.add(greenButton);\n        redButton.addActionListener(this);\n        yellowButton.addActionListener(this);\n        greenButton.addActionListener(this);\n        lp = new JPanel();\n        lp.setPreferredSize(new Dimension(200, 200));\n        lp.setBackground(Color.black);\n        Container cp = getContentPane();\n        cp.setLayout(new FlowLayout());\n        cp.add(redButton);\n        cp.add(yellowButton);\n        cp.add(greenButton);\n        cp.add(lp);\n        setVisible(true);\n    }\n    @Override\n    public void actionPerformed(ActionEvent e) {\n        if (e.getSource() == redButton) {\n            setLight(Color.red);\n            JOptionPane.showMessageDialog(this, \"Stop! (Red light)\");\n\n        } else if (e.getSource() == yellowButton) {\n            setLight(Color.yellow);\n            JOptionPane.showMessageDialog(this, \"Caution! (Yellow light)\");\n        } else if (e.getSource() == greenButton) {\n            setLight(Color.green);\n            JOptionPane.showMessageDialog(this, \"Go! (Green light)\");\n        }\n    }\n    private void setLight(Color color) {\n        lp.setBackground(color);\n    }\n    public static void main(String[] args) {\n        new trafficLight();\n    }\n}\n"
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
          "size": "3.5 KB",
          "type": "java",
          "extension": "java",
          "content": "import javax.swing.*;\nimport java.awt.*;\nimport java.awt.event.*;\npublic class shape extends JFrame {\n    private JPanel p;\n    private int startX, startY, endX, endY;\n    private ShapeType currentShapeType;\n    private enum ShapeType {\n        LINE, RECTANGLE, OVAL\n    }\n    public shape()\n    {\n        setTitle(\"Shape Drawer\");\n        setSize(600, 400);\n        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n        setLocationRelativeTo(null);\n        p = new JPanel()\n        {\n            @Override\n            protected void paintComponent(Graphics g)\n            {\n                super.paintComponent(g);\n                switch (currentShapeType)\n                {\n                    case LINE:\n                        g.setColor(Color.black);\n                        g.drawLine(startX, startY, endX, endY);\n                        break;\n                    case RECTANGLE:\n                        g.setColor(Color.blue);\n                        int width = Math.abs(endX - startX);\n                        int height = Math.abs(endY - startY);\n                        g.drawRect(Math.min(startX, endX), Math.min(startY, endY), width, height);\n                        break;\n                    case OVAL:\n                        g.setColor(Color.green);\n                        width = Math.abs(endX - startX);\n                        height = Math.abs(endY - startY);\n                        g.drawOval(Math.min(startX, endX), Math.min(startY, endY), width, height);\n                        break;\n                }\n            }\n        };\n        p.setBackground(Color.white);\n        p.addMouseListener(new MouseAdapter()\n        {\n            @Override\n            public void mousePressed(MouseEvent e)\n            {\n                startX = e.getX();\n                startY = e.getY();\n                endX = startX;\n                endY = startY;\n            }\n            @Override\n            public void mouseReleased(MouseEvent e)\n            {\n                endX = e.getX();\n                endY = e.getY();\n                repaint();\n            }\n        });\n        p.addMouseMotionListener(new MouseMotionAdapter()\n        {\n            @Override\n            public void mouseDragged(MouseEvent e)\n            {\n                endX = e.getX();\n                endY = e.getY();\n                repaint();\n            }\n        });\n        JButton lineButton = new JButton(\"Line\");\n        lineButton.addActionListener(new ActionListener()\n        {\n            public void actionPerformed(ActionEvent e)\n            {\n                currentShapeType = ShapeType.LINE;\n            }\n        });\n        JButton rectangleButton = new JButton(\"Rectangle\");\n        rectangleButton.addActionListener(new ActionListener()\n        {\n            public void actionPerformed(ActionEvent e)\n            {\n                currentShapeType = ShapeType.RECTANGLE;\n            }\n        });\n        JButton ovalButton = new JButton(\"Oval\");\n        ovalButton.addActionListener(new ActionListener()\n        {\n            public void actionPerformed(ActionEvent e)\n            {\n                currentShapeType = ShapeType.OVAL;\n            }\n        });\n        JPanel buttonPanel = new JPanel();\n        buttonPanel.add(lineButton);\n        buttonPanel.add(rectangleButton);\n        buttonPanel.add(ovalButton);\n        getContentPane().setLayout(new BorderLayout());\n        getContentPane().add(buttonPanel, BorderLayout.NORTH);\n        getContentPane().add(p, BorderLayout.CENTER);\n        setVisible(true);\n    }\n    public static void main(String[] args)\n    {\n\n                new shape();\n\n    }\n}\n"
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
          "size": "1.2 KB",
          "type": "java",
          "extension": "java",
          "content": "import java.io.*;\nimport java.util.*;\nimport javax.swing.*;\nimport javax.swing.table.*;\npublic class table extends JFrame {\n    private JTable table;\n    public table() {\n        setTitle(\"Display Data in Table\");\n        setSize(600, 400);\n        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n        DefaultTableModel model = new DefaultTableModel();\n        table = new JTable(model);\n        model.addColumn(\"Column 1\");\n        model.addColumn(\"Column 2\");\n        model.addColumn(\"Column 3\");\n        model.addColumn(\"Column 4\");\n        try (Scanner scanner = new Scanner(new File(\"Table.txt\"))) {\n            while (scanner.hasNextLine()) {\n                String line = scanner.nextLine();\n                String[] data = line.split(\",\");\n                model.addRow(data);\n            }\n        } catch (FileNotFoundException ex) {\n            ex.printStackTrace();\n            JOptionPane.showMessageDialog(this, \"Error reading file: \" + ex.getMessage(),\n                    \"Error\", JOptionPane.ERROR_MESSAGE);\n        }\n        JScrollPane scrollPane = new JScrollPane(table);\n        getContentPane().add(scrollPane);\n        setVisible(true);\n    }\n    public static void main(String[] args) {\n\n                new table();\n\n    }\n}\n"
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
