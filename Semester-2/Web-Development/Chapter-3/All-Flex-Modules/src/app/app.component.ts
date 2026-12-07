import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FlexLayoutModule } from '@angular/flex-layout';
import { GridLayoutComponent } from './grid-layout/grid-layout.component';
import { FlexLayoutComponent } from './flex-layout/flex-layout.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FlexLayoutModule, GridLayoutComponent, FlexLayoutComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'flex-layout';
}
