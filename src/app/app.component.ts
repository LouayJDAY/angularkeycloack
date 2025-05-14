import { Component, OnInit } from '@angular/core';
import { AuthService } from './services/auth.service';
import { Router } from '@angular/router';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  title = 'MesAnimaux';

  constructor(public authService: AuthService, private router: Router) {}

  ngOnInit() {
    if (typeof window !== 'undefined' && localStorage) {
      let isloggedin: string = localStorage.getItem('isloggedIn')!;
      let loggedUser: string = localStorage.getItem('loggedUser')!;
      if (isloggedin != 'true' || !loggedUser) {
        this.router.navigate(['/login']);
      } else {
        this.authService.setLoggedUserFromLocalStorage(loggedUser);
      }
    }
  }

  onLogout() {
    this.authService.logout();
  }
}
