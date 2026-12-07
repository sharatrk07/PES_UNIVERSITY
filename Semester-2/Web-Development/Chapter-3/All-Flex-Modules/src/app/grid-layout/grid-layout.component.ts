import { Component } from '@angular/core';

// Import the AgGridModule if you're not using the module-based approach in app.module.ts
@Component({
  selector: 'app-grid-layout',
  standalone: true, // Standalone component (no need for imports in app.module.ts if standalone)
  templateUrl: './grid-layout.component.html',
  styleUrls: ['./grid-layout.component.css']
})
export class GridLayoutComponent {
  // Define the row data for the AG Grid
  rowData = [
    { make: 'Toyota', model: 'Celica', price: 35000 },
    { make: 'Ford', model: 'Mondeo', price: 32000 },
    { make: 'Porsche', model: 'Boxster', price: 72000 }
  ];

  // Define the column definitions for the AG Grid
  colDefs = [
    { field: 'make', headerName: 'Make' },
    { field: 'model', headerName: 'Model' },
    { field: 'price', headerName: 'Price' }
  ];
}
