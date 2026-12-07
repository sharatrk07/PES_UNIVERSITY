import { Component, OnInit } from '@angular/core';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { NgFor } from '@angular/common';
import listings from '../../assets/listings.json';

type listingType={
  id: number,
  name: string,
  email: string
}

@Component({
  selector: 'app-listing-details',
  standalone: true,
  imports: [NgFor, RouterModule],
  templateUrl: './listing-details.component.html',
  styleUrl: './listing-details.component.css'
})

export class ListingDetailsComponent implements OnInit {
contacts: listingType[] = listings;
/*
[
  { "id": 1, "name": "Alice", "email": "alice@example.com" },
  { "id": 2, "name": "Bob", "email": "bob@example.com" },
  { "id": 3, "name": "Charlie", "email": "charlie@example.com" },
  { "id": 4, "name": "Diana", "email": "diana@example.com" }
]*/

constructor(private route: ActivatedRoute, private router:Router){}
ngOnInit(): void {}
}
