import {Component, input} from '@angular/core';

@Component({
  selector: 'app-games-menu-item',
  imports: [],
  templateUrl: './games-menu-item.html',
  styleUrl: './games-menu-item.css',
})
export class GamesMenuItem {
  gameName = input<string>("");
}
