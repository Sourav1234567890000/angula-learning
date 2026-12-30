import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoadList } from './components/load-list/load-list';

@Component({
  imports: [RouterOutlet, LoadList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('ompa-load-board');
}
