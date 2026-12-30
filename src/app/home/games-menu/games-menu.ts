import { Component } from '@angular/core';
import {GamesMenuItem} from './games-menu-item/games-menu-item';

@Component({
  selector: 'app-games-menu',
  imports: [
    GamesMenuItem
  ],
  templateUrl: './games-menu.html',
  styleUrl: './games-menu.css',
})
export class GamesMenu {
  games = ["Bataille navale"];
}
