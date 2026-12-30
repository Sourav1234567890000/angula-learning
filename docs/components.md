### components in Angular

Components are foundational building blocks for any Angular application.Each component has three parts
1. Typescript
2. HTML template
3. CSS styles

app.ts
import {Component} from '@angular/core';

@Component({
  selector: 'app-root',
  template: ` Hello `,
  styles: `
    :host {
      color: blue;
    }
  `,
})
export class App {}

essentials
 - components are the main building blocks of Angular applications. Each component represents a part of a larger webPage.Organizing an application into components helps provide structure to our project, clearly seperating our code into specific parts that are easy to maintain and grow over time.

<!-- Think of a decorator as a gift wrapper. 🎁
You already have a gift, but you want to add something extra to it without changing the actual gift.
That's exactly what a decorator does in programming.

The important distinction:

    Closure is a JavaScript/Python language concept (a behaviour).
    Decorator is a programming pattern (a way of extending existing functionality).

    NOTE
    Every closure is not a decorator, and every decorator doesn't necessarily require a closure.

 -->

 - Defining a component
  1. A @Component decorator that contains some configuration used by angular
  2. An HTML template that controls what renders into the DOM
  3. A CSS selector that defines how the component is used in HTML
  4. A typescript class with behaviours, such as handling user input or making request to server


sperating HTML and CSS into seperate files
app.ts

@Component({
  selector: 'user-profile',
  templateUrl: 'user-profile.html',
  styleUrl: 'user-profile.css',
})

export class App {}





Main Difference React VS Angular

The biggest difference is how components are created.

React:

    Components are primarily JavaScript functions.
    UI and JavaScript logic are commonly written together using JSX.
    React focuses mainly on the UI layer.

Angular:

    Components are TypeScript classes.
    Components use decorators to define their configuration.
    HTML templates and TypeScript logic are generally separated.
    Angular provides a more integrated framework.
