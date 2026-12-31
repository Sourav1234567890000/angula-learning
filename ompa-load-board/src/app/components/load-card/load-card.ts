import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-load-card',
  styleUrl: './load-card.css',
  templateUrl: './load-card.html',
})
export class LoadCard implements OnChanges {
  @Input() loadData: any;

  ngOnChanges(changes: SimpleChanges) {
    console.log('Child received:', this.loadData);
  }
}
