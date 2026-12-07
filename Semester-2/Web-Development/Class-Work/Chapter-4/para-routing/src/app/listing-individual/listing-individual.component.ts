import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import listings from '../../assets/listings.json';

type listingType = {
  id: number;
  name: string;
  email: string;
};

@Component({
  selector: 'app-listing-individual',
  standalone: true,
  imports: [],
  templateUrl: './listing-individual.component.html',
  styleUrls: ['./listing-individual.component.css']
})

export class ListingIndividualComponent {
  contacts: listingType[] = listings;

  listingId: number | null = null;
  currentName: string | null = '';
  currentEmail: string | null = '';

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const idParam = params.get('id');
      this.listingId = idParam ? parseInt(idParam) : null;

      if (this.listingId !== null) {
        const listing = this.contacts.find(l => l.id === this.listingId);
        
        if (listing) {
          this.currentName = listing.name;
          this.currentEmail = listing.email;
        } else {
          console.error('Listing not found for ID:', this.listingId);
        }
      } else {
        console.error('Invalid or missing listing ID');
      }
    });
  }
}
