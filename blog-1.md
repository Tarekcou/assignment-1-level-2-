1. Why any is Called a Type Safety Hole in TypeScript?

Introduction: In TypeScript, any is called a type safety hole because it removes TypeScript’s checking system. When we use any, TypeScript stops checking if the code is correct or not.

Example
let data: any = "hello";

Here, TypeScript gives no error, 

#Why unknown is Better?

unknown is safer because TypeScript forces us to check the type before using it.

let data: unknown = "hello";


#Type Narrowing?
if (typeof data === "string") {
  console.log(data.toUpperCase());
}

This process is called type narrowing.

Conclusion
Those way helps us to check data validation