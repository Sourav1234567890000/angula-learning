## Angular Signals vs Normal Variables — Explained from a React Developer's Perspective
A normal variable stores data. A Signal stores data and tells Angular when that data changes.

That difference is the foundation of Angular Signals.

1. Normal variable in Angular
Imagine building a counter application.

In Angular:
export class CounterComponent {
  count = 0;

  increment() {
    this.count++;
  }
}

HTML:
<h1>{{ count }}</h1>

<button (click)="increment()">
  Increment
</button>
This works perfectly.
Every time you click the button:
increment() executes.
count increases.
Angular updates the UI to display the new value.

So naturally, you might ask:
If normal variables already work, why do we need Signals?
Excellent question. Let's understand what's happening behind the scenes.

2. What is the problem with normal variables?
A normal JavaScript variable has no awareness of Angular.
JavaScript knows that count changed.
But the variable itself doesn't notify Angular:
"Hey Angular! My value has changed. Please update the UI."
Angular needs another mechanism to determine when to check the component and update its view.
Traditionally, Angular uses its change detection mechanism.
For example, when you click a button, Angular can recognize that an event occurred and initiate change detection.
It checks relevant parts of the component tree to determine whether the displayed values need updating.
This works, but there is an important limitation:
Angular doesn't inherently know which particular normal variable changed or which UI elements depend on that variable.
This is where Signals help.

3. What is a Signal?
- A Signal is a reactive container that holds a value and notifies Angular when that value changes

Let's implement the same counter using Signals.

import { signal } from '@angular/core';

export class CounterComponent {
  count = signal(0);

  increment() {
    this.count.update(value => value + 1);
  }
}

The important part is:
count = signal(0);

When you write:
count.set(10);

The Signal notifies Angular that its value has changed.
Angular knows which components are consuming that Signal and can schedule the relevant UI updates.

5. Now let's compare this with React
In React
import { useState } from 'react';
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <>
      <h1>{count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </>
  );
}
When setCount() executes:
React schedules a component update.
React executes the component function again.
React creates a new React element tree.
Reconciliation compares the new tree with the previous tree.
React commits the necessary DOM changes.

This is where React's reconciliation and Virtual DOM come into the picture.

What about Angular?
Angular uses a different architecture.
Angular doesn't use React's Virtual DOM reconciliation model.
   - instead it uses
   - Templates compiled into JavaScript instructions.
   - Change detection.
   - A component/view tree.
   - Signals for fine-grained dependency tracking.

6. How Angular works behind the scenes
Let's understand the flow.
code using same - used in prev
html template - <h1>{{ count() }}</h1>

Step 1: Angular compiles your template
Angular doesn't simply execute your HTML as-is.
It compiles the template into JavaScript instructions that Angular uses to create and update DOM elements.

conceptually this HTML becomes instruction to
Create an <h1> element.
Read the count value.
Display it.
Update the text when necessary.

Step 2: Angular tracks Signal dependencies
When Angular evaluates: {{ count() }}
It recognizes that this component's template depends on count.
Think of it like a dependency relationship:
       count Signal
            |
            |
            v
     Counter Component
            |
            |
            v
          <h1>
Angular remembers this relationship.

Step 3: Signal value changes
When this executes: this.count.set(10);
The Signal notifies its consumers.
Angular knows that the component reading this Signal needs to be updated.

Step 4: Angular updates the view
Angular schedules the necessary change detection/rendering work.
It evaluates the relevant template bindings and updates the DOM where necessary.

For example: <h1>0</h1> becomes <h1>10</h1>

Signals don't directly manipulate the DOM. Angular still manages rendering and DOM updates. Signals help Angular understand which views depend on which state.

This dependency tracking is called fine-grained reactivity.


0. One important misconception I want you to avoid
Don't think:
    Normal variables cannot update the Angular UI, but Signals can.
That's incorrect.
Normal variables absolutely can update the UI.

This works because Angular recognizes the template event and performs the necessary change detection.
The actual difference is:
    Normal variable: Angular doesn't track the variable as a reactive dependency.
    Signal: Angular tracks where the value is consumed and gets notified when it changes.
