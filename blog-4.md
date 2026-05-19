4. How the Four Pillars of OOP Help Reduce Complexity in TypeScript Projects
Introduction:

The four pillars of OOP are help organize code better and make large projects easier to manage.

Inheritance:

Inheritance allows one class to reuse properties and methods from another class.

class Animal {
  sound() {
    console.log("Animal sound");
  }
}

class Dog extends Animal {}

This reduces repeated code.

Polymorphism:

Polymorphism allows the same method to behave differently in different classes.

class Animal {
  sound() {
    console.log("Animal sound");
  }
}

class Dog extends Animal {
  sound() {
    console.log("Bark");
  }
}

This makes code more flexible.

Abstraction:

Abstraction hides unnecessary details and only shows important parts.

abstract class Payment {
  abstract pay(): void;
}

It helps developers focus only on required functionality.

Encapsulation:

Encapsulation protects data by keeping properties private.

class User {
  private password = "1234";
}

This prevents unwanted access or modification.

Conclusion: The four pillars of OOP help developers organize logic, reduce duplicate code, improve security, and make large TypeScript applications easier to maintain and scale.