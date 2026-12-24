import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FeatureCard } from './feature-card/feature-card';

@Component({
  imports: [RouterLink, FeatureCard],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  public loggedIn: boolean = !!localStorage.getItem('token');

  public logOut() {
    localStorage.removeItem('token');
    this.loggedIn = false;
  }
}
