2. How Pick and Omit Help Reduce Code Duplication in TypeScript?

Introduction: In TypeScript, Pick and Omit are utility types that help us create smaller versions of an existing interface

Using Pick:

Pick is used when we only want a few properties from a larger interface.
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

type UserProfile = Pick<User, "name" | "email">;

Using Omit:

Omit is used when we want everything except some specific properties.
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

type SafeUser = Omit<User, "password">;

Conclusion: Pick and Omit help create specialized “slices” from a master interface without rewriting code.