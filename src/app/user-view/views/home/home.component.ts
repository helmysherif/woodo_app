import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { TranslateModule } from '@ngx-translate/core';
import { DepartmentsSliderComponent } from '../../components/departments-slider/departments-slider.component';
import { CarpenterComponent } from '../../components/carpenter/carpenter.component';
import { Carpenter, ClientIdea } from '../../models/carpenter.model';
import { HomeService } from '../../services/home.service';
import { CommonModule, DOCUMENT } from '@angular/common';
import { Set } from '../../models/set.model';
import { SetComponent } from '../../components/set/set.component';
import { AnimatedButtonComponent } from '../../components/animated-button/animated-button.component';
import { ClientsIdeasComponent } from '../../components/clients-ideas/clients-ideas.component';
@Component({
  selector: 'app-home',
  imports: [
    NavbarComponent,
    TranslateModule,
    DepartmentsSliderComponent,
    CarpenterComponent,
    CommonModule,
    SetComponent,
    AnimatedButtonComponent,
    ClientsIdeasComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  sliderImages: string[] = [];
  carpenters: Carpenter[] = [];
  modernSets: Set[] = [];
  modernProducts: Set[] = [];
  clientsIdeas: ClientIdea[] = [];
  private document = inject(DOCUMENT);
  homeService = inject(HomeService);
  @ViewChild('sectionElement') sectionElement!: ElementRef;
  animationState = 'hidden';
  direction: 'ltr' | 'rtl' = 'ltr';
  ngOnInit() {
    this.sliderImages = this.homeService.getSliderImages();
    this.carpenters = this.homeService.getCarpenters();
    this.modernSets = this.homeService.getModernSets();
    this.modernProducts = this.homeService.getModernProducts();
    this.clientsIdeas = this.homeService.getClientsIdeas();
    const dir = this.document.documentElement.dir;
    this.direction = dir === 'rtl' ? 'rtl' : 'ltr';
  }
}
