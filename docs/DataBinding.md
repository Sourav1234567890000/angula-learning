## Data Binding in Angular works in both directions.

1. TypeScript → HTML (Displaying data)
This is called Interpolation or Property Binding.
TypeScript:
export class AppComponent {
  username = 'John';
  age = 25;
}

HTML:
<h1>{{ username }}</h1>
<p>Age: {{ age }}</p>

Here, Typescript sends data to HTML
We can also bind properties:  <input [value]="username">

2. HTML → TypeScript (Sending data)
This is called Event Binding

TypeScript:
export class AppComponent {
  username = '';

  getName() {
    console.log(this.username);
  }
}

HTML: <button (click)="getName()">Get Name</button>
User clicks the button in HTML.
HTML triggers the getName() method.
TypeScript executes that method

So, HTML communicates with TypeScript through events.

3. Two-way Data Binding (Both directions)
Angular also provides two-way data binding using [(ngModel)].

TypeScript:
export class AppComponent {
  username = 'John';
}

HTML:
<input [(ngModel)]="username">
<h2>{{ username }}</h2>

What happens?
Initially, the input displays John.
You change John to David in the input.
The TypeScript variable username automatically becomes David.
The <h2> also displays David.

REMEBER to use ngModel we need to import 
import { FormsModule } from '@angular/forms';
