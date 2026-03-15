import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet],
  template: `
    <div class="app-layout">
      <!-- Sidebar goes here -->
      <aside class="sidebar">
        <h1 class="logo text-gradient">Nexus-Core</h1>
        <p class="subtitle">Rule Engine & Event Stream</p>
      </aside>

      <!-- Main Content -->
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'nexus-core-frontend';
}
