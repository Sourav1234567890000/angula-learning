# Class member             How it executes

1. Property initializer     Automatically during instance creation


- A property initializer is simply a value or expression assigned directly to a class property when declaring it.

for ecample
class Car {
  name = 'Skoda';       // Instance property initializer
  price = 1500000;      // Instance property initializer
  static country = 'India'; // Static property initializer
}


const car1 = new Car();
const car2 = new Car();

Q. Is name shared between car1 and car2?
Ans. no thats instance attribute
Q. Is company shared between car1 and car2?
Ans. yes thats class attrubute
Q. Can you access company using car1.company?
Ans you access a static property using the class name.  console.log(Car.company);    // Tata

compare with python
class Car:
  country = 'India' // class attribute
    def __init__(self):
        self.name = 'Skoda' // instance attribute
        self.price = 1500000 // // instance attribute


REMEMBER *************************************8 IMPORTANT

think of a class body as a place where you declare things:

    Properties
    Methods
    Getters/setters
    Constructors

You cannot execute arbitrary statements directly inside it.

Important distinction:

class Demo {
  // Property declaration
  name = 'Sourav';

  // Method declaration
  changeName() {
    console.log('Hello');
  }
  // ❌ Direct execution is not allowed
  console.log('Hello');
}

❌ Invalid
export class AppComponent {
  name = signal('sourav');

  setTimeout(() => {
    this.name.set('ANKITYYYYY');
  }, 4000);
}
This gives a syntax error because setTimeout() is an expression, not a class property or method.


✅ Solution 1: Use constructor
export class AppComponent {
  name = signal('sourav');

  constructor() {
    setTimeout(() => {
      this.name.set('ANKITYYYYY');
    }, 4000);
  }
}

✅ Solution 2: Use ngOnInit (Recommended)
export class AppComponent implements OnInit {
  name = signal('sourav');

  ngOnInit() {
    setTimeout(() => {
      this.name.set('ANKITYYYYY');
    }, 4000);
  }
}

✅ Solution 3: Use a class property with an arrow function
You can also define it as a property initializer:
export class AppComponent {
  name = signal('sourav');

  timer = setTimeout(() => {
    this.name.set('ANKITYYYYY');
  }, 4000);
}




2. Constructor              Automatically during instance creation

3. Normal method            When called using an instance

4. Static method            When called using the class