import { Component } from '@angular/core';
import { provideIcons } from '@ng-icons/core';
import { featherArrowRight } from '@ng-icons/feather-icons';

@Component({
  imports: [],
  selector: 'monauppi-hero',
  templateUrl: 'hero.component.html',
  viewProviders: [provideIcons({ featherArrowRight })],
})
export class HeroComponent {}
