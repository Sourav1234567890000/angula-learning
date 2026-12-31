import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { LoadCard } from '../load-card/load-card';

@Component({
  selector: 'app-load-list',
  standalone: true,
  imports: [FormsModule, LoadCard],
  templateUrl: './load-list.html',
  styleUrl: './load-list.css'
})

export class LoadList {
  private http = inject(HttpClient);
  users: any[] = [];
  loads: any[] = [];
  bookings: any[] = [];
  getUsers() {
    this.http.get<any[]>('http://localhost:3000/users').subscribe({
      next: (data) => {
        this.users = data
      },
      error: (err) => {
        console.log(err)
      }
    })
  }

  getLoads() {
    this.http.get<any[]>('http://localhost:3000/loads').subscribe({
      next: (data) => {
        this.loads = data
      },
      error: (err) => {
        console.log(err)
      }
    })
  }

  getBookings() {
    this.http.get<any[]>('http://localhost:3000/bookings').subscribe({
      next: (data) => {
        this.bookings = data
      },
      error: (err) => {
        console.log(err)
      }
    })
  }

  load: any[] = []
  isShowDetails = signal(false)

  bookLoad(id: string) {
    console.log(id);
    if (id !== '' && id !== null && id !== undefined) {
      for (let l of this.loads) {
        if (id === l.id) {
          this.load.push(l)
          this.isShowDetails.set(true)
        }
      }
    }
    console.log(this.load)
  }


}
