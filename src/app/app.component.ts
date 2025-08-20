import { Component, inject } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { DOCUMENT } from '@angular/common';
import { RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-root',
  imports: [TranslateModule, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  standalone: true,
})
export class AppComponent {
  title = 'ngx-translate-demo';
  currentLanguage = 'en';
  userName = 'John';
  private document = inject(DOCUMENT);
  constructor(private translate: TranslateService) {
    translate.addLangs(['en', 'ar']);
    translate.setDefaultLang('ar');
    this.setLanguage('ar');
  }
  setLanguage(lang: string) {
    this.translate.use(lang);
    this.document.documentElement.lang = lang;
    this.document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }
  switchLanguage(language: string) {
    this.currentLanguage = language;
    this.setLanguage(language);
  }
}
