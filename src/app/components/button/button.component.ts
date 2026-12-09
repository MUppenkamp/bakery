import { Component, input, output, computed } from '@angular/core';
import { ButtonType, ButtonVariant } from './button.type';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'monauppi-button',
  templateUrl: './button.component.html',
  imports: [NgTemplateOutlet],
})
export class ButtonComponent {
  public readonly variant$ = input<ButtonVariant>('primary');
  public readonly type$ = input<ButtonType>('button');
  public readonly disabled$ = input<boolean>(false);
  public readonly additionalClasses$ = input<string>('');
  public readonly centerButton$ = input<boolean>(false);
  public clicked = output<MouseEvent>();

  /**
   * Computes the CSS class for the button based on its variant.
   */
  public readonly variantClass$ = computed<string>(
    () => `button button-${this.variant$()} ${this.additionalClasses$()}`,
  );
}
