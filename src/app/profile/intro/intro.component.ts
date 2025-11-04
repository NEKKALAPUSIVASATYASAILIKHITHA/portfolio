import { Component, OnInit } from '@angular/core';
import Typed from 'typed.js';

@Component({
  selector: 'app-intro',
  templateUrl: './intro.component.html',
  styleUrls: ['./intro.component.scss'],
})
export class IntroComponent implements OnInit {
  cvUrl: any;
  constructor() {}

  ngOnInit(): void {
    this.cvUrl =
    
      'https://drive.google.com/file/d/1d2Yn5ZeZ6xmhiSqIrrqPGUJLHQJFOA7s/view?usp=drive_link';
    const options = {
      strings: [
  'Aspiring Software Engineer',
  'Generative AI Enthusiast',
  'Passionate Explorer of the AI World',
],
      typeSpeed: 50,
      backSpeed: 50,
      loop: true,
    };

    const typed = new Typed('#typed-text', options);
  }
}
