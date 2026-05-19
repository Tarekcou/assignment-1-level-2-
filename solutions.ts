//Problem 1:
const filterEvenNumbers = (numbers: number[]): number[] => {
  return numbers.filter((num) => num % 2 === 0);
};

//Problem 2:

const reverseString = (str: string): string => {
  return str.split("").reverse().join("");
};

//Problem 3:
type StringOrNumber = string | number;
const checkType = (value: StringOrNumber): string => {
  return typeof value === "string" ? "String" : "Number";
};

//Problem 4:
const getProperty = <T, K extends keyof T>(obj: T, key: K): T[K] => {
  return obj[key];
}


//Problem 5:
interface Book {
  title: string;  
  author: string;
  publishedYear: number;
}

const toggleReadStatus = (book: Book & { isRead?: boolean }): Book & { isRead: boolean } => {
  return { ...book, isRead: !book.isRead };
}

//Problem 6:
class Person{
   name: string;
   age: number;
  
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}
class Student extends Person {
  grade: string;
  
  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }
  
  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}



//Problem 7:
const getIntersection = <T>(arr1: T[], arr2: T[]): T[] => {
  return arr1.filter((value) => arr2.includes(value));
};



