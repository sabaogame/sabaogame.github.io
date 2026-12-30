import { Component } from '@angular/core';
import {NgOptimizedImage} from '@angular/common';
import {GamesMenu} from './games-menu/games-menu';

@Component({
  selector: 'app-home',
  imports: [
    NgOptimizedImage,
    GamesMenu
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
