### Angular @Input()

1. first, understand the concept

In React, a parent component passes info to child through props.
Angular solves the same problem through component inputs.
- Parent component has a collection of booked loads.
- Child component displays an indiviual load card
- Parent decides which load the child should display
- Child receives that information

The important concept is one-way data flow: Parent → Child.

2. What is @Input()?
@Input() is an Angular decorator.
A decorator tells Angular something about a class property.
In this case, it tells Angular:
This property can receive a value from parent component

3. How does communication happen?
There are two sides to understand:
Parent side:
- identifies the child component
- Passes information into it using property binding.

Child side:
- Declares which info it accepts
- Receives that info through its input property
- Uses the received info in template

4. Important: @Input() vs input()
# Feature	          @Input()	                input()
Type	              Decorator	                Function
Introduced	          Traditional Angular	    Angular 17.1
Purpose 	          Receive parent data	    Receive parent data
Status	              Supported	                Recommended for new development


## sending data from parent to child

parent
<app-load-card [load]="load"></app-load-card>

The left side identifies where the data goes.
The right side identifies where the data comes from.
They can have different names!

A. app-load-card
This is your child component's selector.
Angular recognises this as an instance of your LoadCard component.

B. [load]
The square brackets represent property binding.
we`re telling Angular
"I want to dynamically pass a value into the child's load property."
That property corresponds to the child's @Input() declaration

C. "load"
This is the variable from your parent component's template.
A loop iterating through booked loads.
Each iteration gives you the current load through l.
You're passing that current load to the child.



