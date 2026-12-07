import { Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[appCustomStyle]',
  standalone: true
})
export class CustomStyleDirective {

  constructor(e1: ElementRef) { 
    e1.nativeElement.style.color = 'red';
  }

}
