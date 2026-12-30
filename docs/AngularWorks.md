## HOW ANGULAR WORKS
Angular compiles your template
Angular doesn't simply execute your HTML as-is.
It compiles the template into JavaScript instructions that Angular uses to create and update DOM elements.

conceptually this HTML becomes instruction to
Create an <h1> element.
Read the count value.
Display it.
Update the text when necessary.

Angular has its own runtime framework that creates component instances using JavaScript/TypeScript class constructors

You don't create the instances yourself because Angular's runtime does it for you.

1. First, understand normal TypeScript
Suppose you have:
class Car {
  name = 'Skoda';

  constructor() {
    console.log('Car instance created');
  }
}

Nothing happens just because you declare the class.
You need to create an instance:
const car = new Car();

Now the constructor executes, and the property initializer runs.

2. Now let's see Angular
@Component({
  selector: 'app-car',
  template: `<h1>{{ name }}</h1>`
})
export class CarComponent {

  name = 'Skoda';

  constructor() {
    console.log('Car instance created');
  }

}

Now use it in another component's HTML:
<app-car></app-car>

You never wrote: new CarComponent();
So who creates the instance?
Ans. Angular!

3. How does Angular know which class to instantiate?
look at this
@Component({
  selector: 'app-car',
  template: `<h1>{{ name }}</h1>`
})
export class CarComponent {}

The @Component() decorator provides Angular with metadata.
Among other things, Angular learns:
Component class: CarComponent
Selector: app-car
Template: <h1>{{ name }}</h1>
When Angular processes a template containing:
<app-car></app-car>

It identifies the component associated with that selector.
Angular's runtime then creates the component instance through its internal component creation and dependency injection machinery.

Conceptually, you can imagine:
const instance = new CarComponent();

This is just a simplified illustration, not Angular's actual internal implementation.

4. What happens internally?
Angular Application Starts
          |
          v
Angular Processes Component Template
          |
          v
Finds <app-car>
          |
          v
Identifies CarComponent
          |
          v
Creates Component Instance
          |
          v
Initializes Class Properties
          |
          v
Executes Constructor
          |
          v
Initializes Component
          |
          v
Renders Component Template

5. But who triggers all this?
Angular's rendering engine.
Angular uses its internal runtime instructions to create and manage component instances.
