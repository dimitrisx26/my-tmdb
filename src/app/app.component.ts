import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/header/header.component';
import { RouterEffectsService } from './core/services/router-effects.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {

  /**
   * @param routerEffects The RouterEffectsService to handle router side effects.
   */
  constructor(
    private routerEffects: RouterEffectsService
  ) { }

  /**
   * Initializes the component.
   */
  ngOnInit(): void {
    this.routerEffects.init();
  }
}
