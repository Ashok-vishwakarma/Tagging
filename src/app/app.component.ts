import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
// import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'd4u-CP-Tagging';
}
