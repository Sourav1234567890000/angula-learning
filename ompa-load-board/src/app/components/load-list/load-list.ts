import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-load-list',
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

}
