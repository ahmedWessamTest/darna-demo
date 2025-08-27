import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { imageUrl } from '@core/env/env';
import { Counter } from '../../res/interfaces/home';

@Component({
  selector: 'app-counter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './counter.component.html',
  styleUrls: ['./counter.component.scss'],
})
export class CounterComponent {
  @Input() counter: Counter[] = [];
  imageUrl = imageUrl;
}
