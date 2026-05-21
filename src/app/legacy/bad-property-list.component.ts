// DO NOT FIX IN PLACE during the interview unless you want to.
// You may delete this file and replace it with a clean structure of your choosing.
// The candidate is expected to identify the smells out loud first.

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-bad-property-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Properties</h2>

    <input [(ngModel)]="search" placeholder="Search..." />

    <ul>
      <li
        *ngFor="let p of properties"
        [hidden]="
          search &&
          p.name.toLowerCase().indexOf(search.toLowerCase()) === -1 &&
          p.city.toLowerCase().indexOf(search.toLowerCase()) === -1
        "
      >
        <strong>{{ p.name }}</strong>
        — {{ p.city }}, {{ p.state }}
        ({{ p.units }} units,
        {{ p.occupancy > 1 ? 'INVALID' : (p.occupancy * 100).toFixed(1) + '%' }})

        <button (click)="toggleFav(p)">
          {{ favs.indexOf(p.id) > -1 ? 'Unfav' : 'Fav' }}
        </button>
      </li>
    </ul>

    <p *ngIf="properties.length === 0">Loading or empty, who knows.</p>
  `,
})
export class BadPropertyListComponent implements OnInit {
  properties: any[] = [];
  search = '';
  favs: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http
      .get<any>('http://localhost:4200/mock-api/properties.json')
      .subscribe((res) => {
        this.properties = res.properties;
        for (let i = 0; i < this.properties.length; i++) {
          if (this.properties[i].occupancy > 1) {
            console.log('bad row', this.properties[i]);
          }
        }
      });
  }

  toggleFav(p: any) {
    const i = this.favs.indexOf(p.id);
    if (i > -1) {
      this.favs.splice(i, 1);
    } else {
      this.favs.push(p.id);
    }
    localStorage.setItem('favs', JSON.stringify(this.favs));
  }
}
