import { Component } from '@angular/core';

@Component({
  selector: 'app-hobbies',
  templateUrl: './hobbies.html',
  styleUrl: './hobbies.css'
})
export class Hobbies {
  hobbies = [
    {
      title: 'Taekwondo & Home Workouts',
      desc: 'Campus Taekwondo training every semester paired with structured home workouts.'
    },
    {
      title: 'Cooking & Air-Fryer Experiments',
      desc: 'Cooking alongside my mother and trying quick air-fryer & comfort recipes.'
    },
    {
      title: 'Music, K-Pop & Dramas',
      desc: 'Listening to SEVENTEEN, Taylor Swift, hip-hop, and relaxing with dramas.'
    },
    {
      title: 'UI & Web Crafting',
      desc: 'Experimenting with layouts, soft pastel aesthetics, and interactive web pages.'
    }
  ];
}
