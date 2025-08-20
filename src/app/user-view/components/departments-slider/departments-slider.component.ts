import { Component, input } from '@angular/core';
import { CarouselModule } from 'primeng/carousel';
@Component({
  selector: 'app-departments-slider',
  imports: [CarouselModule],
  templateUrl: './departments-slider.component.html',
  styleUrl: './departments-slider.component.scss',
})
export class DepartmentsSliderComponent {
  sliderImages = input.required<string[]>();
  responsiveOptions = [
    {
      breakpoint: '1400px',
      numVisible: 2,
      numScroll: 1,
    },
    {
      breakpoint: '1199px',
      numVisible: 3,
      numScroll: 1,
    },
    {
      breakpoint: '767px',
      numVisible: 2,
      numScroll: 1,
    },
    {
      breakpoint: '575px',
      numVisible: 1,
      numScroll: 1,
    },
  ];
}
