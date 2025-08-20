import { Component, input, InputSignal } from '@angular/core';
import { ClientIdea } from '../../models/carpenter.model';
import { CarouselModule } from 'primeng/carousel';
@Component({
  selector: 'app-clients-ideas',
  imports: [CarouselModule],
  templateUrl: './clients-ideas.component.html',
  styleUrl: './clients-ideas.component.scss',
})
export class ClientsIdeasComponent {
  idea: InputSignal<ClientIdea[]> = input.required<ClientIdea[]>();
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
