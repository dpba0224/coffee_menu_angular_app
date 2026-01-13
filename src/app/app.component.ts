import { Component } from '@angular/core';
import { CoffeeMenuComponent } from './components/coffee-menu/coffee-menu.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CoffeeMenuComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Coffee Menu App';
}

