import { Component, signal } from '@angular/core';
import { TextareaComponent } from '../textarea/textarea.component';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'monauppi-custom-product',
  imports: [TextareaComponent, ButtonComponent],
  templateUrl: 'custom-product.component.html',
})
export class CustomProductComponent {
  protected customProductText$ = signal<string>('');
}
