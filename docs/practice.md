HTML

<p>load-list works!</p>
<!-- task 1  -->
<h1>TASK 1</h1>
<button (click)="login()">login</button>
<button (click)="logout()">logout</button>

@if(isLoggedIn()) {
<h1>Welcome back, sourav!</h1>
} @else{
<h1>Please login to continue</h1>
}

<!-- task 2 -->
<h1>TASK 2</h1>
<button (click)="setAdmin()">Admin</button>
<button (click)="setUser()">user</button>
<button (click)="setGuest()">Guest</button>

@if (userRole() === 'admin') {
<h2>Welcome Admin!</h2>
} @else if(userRole() === 'user') {
<h2>Welcome User!</h2>
} @else {
<h2>Please login first</h2>
}


<!-- task 3 -->
<h1>TASK 3</h1>

<button (click)="login2()">login2</button>
<button (click)="logout2()">logout2</button>
<button (click)="activatePremium()">activate premium</button>

@if (!isLoggedIn2() && !isPremium()) {
<h3>please login</h3>
} @else if (isLoggedIn2() && !isPremium()) {
<h3>Welcome! Upgrade to Premium</h3>
} @else {
<h3>Welcome to Premium Dashboard</h3>
}


<!-- task A -->
<h1>TASK A</h1>

<h1>User LISt</h1>
@for (user of users; track user.id) {
@if ($even) {
<h3>First User iiiii</h3>
}
<div>
    <h3>{{ user.id }}- {{ user.name }} - {{ user.role }}</h3>
</div>
} @empty {
<h3>no items found</h3>
}

<!-- task B -->
<h1>TASK B</h1>
<h2>user list with contextual variables</h2>

@for(user of users; track user.id) {
<p>{{ $index }} - {{ user.name }} - {{ user.role }}</p>
@if($first) {
<p>First User</p>
}
@if ($even) {
<p>Even position</p>
}
@if ($odd) {
    <p>Odd position</p>
}
@if ($last) {
    <p>Last user</p>
}
}


<h1>{{ userName() }}</h1>

<p>normal - {{ count }}</p>

<p> signal - {{ count2() }}</p>
<h2>name = {{ name() }}</h2>

<button (click)="activateTrial()">Activate trail</button>

@if (showTrialDuration()) {
<h3>your trail is active</h3>
}





<button (click)="changeName()">changename</button>
<button (click)="increment()">increment</button>


ts

import { Component } from '@angular/core';
import { signal, computed } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-load-list',
  styleUrl: './load-list.css',
  templateUrl: './load-list.html',
})

export class LoadList {
  userName = signal('pro_programmer_123')
  isTrial = signal(false)
  isTrailExpired = signal(false)
  showTrialDuration = computed(() => this.isTrial() && !this.isTrailExpired())

  // task1 @if
  isLoggedIn = signal(false)

  login() {
    this.isLoggedIn.set(true)
  }

  logout() {
    this.isLoggedIn.set(false)
  }


  // task2 @if
  userRole = signal('guest')

  setAdmin() {
    this.userRole.set('admin')
  }

  setUser() {
    this.userRole.set('user')
  }

  setGuest() {
    this.userRole.set('guest')
  }


  // task 3 @if
  isLoggedIn2 = signal(false)
  isPremium = signal(false)

  login2() {
    this.isLoggedIn2.set(true)
  }

  logout2(){
    this.isLoggedIn2.set(false)
    this.isPremium.set(false)
  }


  activatePremium() {
    if (this.isLoggedIn2()) {
      this.isPremium.set(true)
    }
  }



  // task A @for
  users = [
    {id : 1, name : "sourav", role : "Developer"},
    {id : 2, name : "Ankit", role : "Designer"},
    {id : 3, name : "Rahul", role : "Tester"},
    {id : 4, name : "Amit", role : "Manager"}
  ]




  activateTrial() {
    this.isTrial.set(true)
  }

  count = 0
  increment() {
    this.count++;
    this.count2.update(value => value + 1)
  }
  count2 = signal(0)

  name = signal('sourav');

  changeName() {
    setTimeout(() => {
      this.name.set('ANKITYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYTTTTTTTTTT');
    }, 4000);
  }
}
