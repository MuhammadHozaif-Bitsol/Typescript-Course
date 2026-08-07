type Person = {
  name: string;
  age: number;
  isStudent: boolean;
  address: {
    city: string;
    zipCode: number;
    country: string;
  };
};
let person1: Person = {
  name: "ali",
  age: 34,
  isStudent: false,
  address: {
    city: "Rawalpindi",
    zipCode: 234,
    country: "Pakistan",
  },
};
let person2: Person = {
  name: "hozaif",
  age: 25,
  isStudent: true,
  address: {
    city: "Islamabad",
    zipCode: 341,
    country: "Pakistan",
  },
};
