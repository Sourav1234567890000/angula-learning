Angular Control Flow – Quick Revision
1. @if

Used for conditional rendering.
Syntax

@if (condition) {
  <h3>Condition is true</h3>
} @else if (anotherCondition) {
  <h3>Another condition is true</h3>
} @else {
  <h3>Default content</h3>
}

Example

@if (isLoggedIn()) {
  <h3>Welcome User!</h3>
} @else {
  <h3>Please Login</h3>
}

2. @for

Used to iterate over arrays and display list items.
Syntax

@for (item of items; track item.id) {
  <div>
    {{ item.name }}
  </div>
} @empty {
  <p>No items found</p>
}

Example
typescript

users = [
  { id: 1, name: 'Sourav', role: 'Developer' },
  { id: 2, name: 'Ankit', role: 'Designer' }
];

@for (user of users; track user.id) {
  <h3>{{ user.name }} - {{ user.role }}</h3>
} @empty {
  <p>No users found</p>
}

3. @for Contextual Variables

Angular automatically provides these variables inside @for.
Variable	Meaning
$index	Current item's index (0-based)
$first	True if first item
$last	True if last item
$even	True if index is even
$odd	True if index is odd
$count	Total number of items
Examples

@for (user of users; track user.id) {

  <p>{{ $index }} - {{ user.name }}</p>

  @if ($first) {
    <p>First User</p>
  }

  @if ($last) {
    <p>Last User</p>
  }

  @if ($even) {
    <p>Even Position</p>
  }

  @if ($odd) {
    <p>Odd Position</p>
  }
}

4. Important Points to Remember

    @if → Conditional rendering.
    @else if → Multiple conditions.
    @else → Default condition.
    @for → Iterate over arrays.
    track → Helps Angular identify list items efficiently.
    @empty → Displays content when the array is empty.
    $index → Starts from 0.
    Contextual variables are automatically available inside @for.

React vs Angular
React	Angular
condition && (...)	@if
Ternary operator	@if / @else
.map()	@for
key={item.id}	track item.id

Remember: Prefer a unique ID with track instead of $index when your list items have stable unique identifiers.

<!--  -->
The technical term is Structural Directives.

In interviews, you can say:

"*ngIf is an Angular Structural Directive used to conditionally add or remove elements from the DOM."

Similarly:

    *ngIf → Structural Directive
    *ngFor → Structural Directive
    *ngSwitch → Structural Directive

Modern Angular terminology:

    @if, @for, @switch → Built-in Control Flow.

Interview tip: If asked what type of directive *ngIf is, answer: Structural Directive, not Attribute Directive.
