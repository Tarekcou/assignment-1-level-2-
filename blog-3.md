3. How Generics Help Build Reusable and Type-Safe Code in TypeScript?

Introduction: Generics in TypeScript help us write reusable code without losing type safety.
function getValue<T>(value: T): T {
  return value;
}

const numberValue = getValue<number>(10);
const stringValue = getValue<string>("Hello");

Why It Is Useful: Without generics, we might use any, but then TypeScript cannot protect us from type mistakes.