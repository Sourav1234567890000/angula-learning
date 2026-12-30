Angular template: Describes the UI and works with Angular's template compilation and change detection mechanisms.
React JSX: Describes the UI using JavaScript syntax and is processed during component rendering.
React transforms JSX into JavaScript calls that create React elements.
For example: <h1>Hello</h1> Conceptually becomes: React.createElement("h1", null, "Hello");

## React	     Angular
onClick	         (click)
onChange	     (change)
onInput	         (input)
onSubmit	     (submit)
onMouseOver	     (mouseover)
onKeyDown	     (keydown)
onBlur	         (blur)
onFocus	         (focus)

## Concept	              React	                  Angular
Event binding	          onClick={changeName}	(click)="changeName()"
Pass function reference	  Yes	                Template expression
Executes immediately?	  No	                No
Executes on click?	      Yes	                Yes