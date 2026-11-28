import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  fullName = 'Nurdiya Husna Binti Mohd Zaki';
  role = 'Linguistics & Information Technology Undergraduate (UUM)';
  matricNo = '302284';
  summary =
    'Passionate about bridging computational linguistics, data & software development, and structured web applications.';

  highlights = [
    'WacanaEd — Academic Malay discourse marker & paragraph structure analysis web app (ADDIE model).',
    'ResearchTrack — Backend CRUD & Docker containerization for a 23-table research management system.',
    'SempadanTalk & LinguaBaby — Cross-border Malay–Thai translation concept & infant communication DDR research.',
    'Corpus & Geolinguistics — TikTok commodity discourse analysis (Apify & AntConc) and Kedah–Perlis dialect field mapping.'
  ];

  education = [
    {
      institution: 'Universiti Utara Malaysia (UUM)',
      detail: 'B.A. (Hons.) Linguistics and Information Technology'
    },
    {
      institution: 'Sijil Pelajaran Malaysia (SPM)',
      detail: 'Completed in 2020'
    }
  ];

  skills = [
    'HTML, CSS, JavaScript, TypeScript',
    'Angular, Spring Boot, Java, Python',
    'MySQL, PostgreSQL, Supabase, Docker',
    'Git, GitHub, Postman, AntConc, TagAnt, Apify'
  ];
}
