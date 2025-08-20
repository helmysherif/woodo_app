import { Component, HostListener, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { SidebarModule } from 'primeng/sidebar';
import { DOCUMENT } from '@angular/common';
@Component({
  selector: 'app-navbar',
  imports: [TranslateModule, RouterModule, SidebarModule],

  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  private document = inject(DOCUMENT);
  sidebarVisible = false;
  direction: 'ltr' | 'rtl' = 'ltr';
  isScrolled = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    this.isScrolled = scrollY > 50; // Adjust scroll threshold as needed
  }
  ngOnInit() {
    const dir = this.document.documentElement.dir;
    this.direction = dir === 'rtl' ? 'rtl' : 'ltr';
    // console.log(this.direction);
  }
}
