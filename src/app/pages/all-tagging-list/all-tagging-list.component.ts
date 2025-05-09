import { Component } from '@angular/core';
import { Table } from 'primeng/table';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputIconModule } from 'primeng/inputicon';
import { IconFieldModule } from 'primeng/iconfield';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-all-tagging-list',
  imports: [TableModule, ButtonModule, RouterModule, InputTextModule, InputIconModule, IconFieldModule],
  templateUrl: './all-tagging-list.component.html',
  styleUrl: './all-tagging-list.component.scss'
})
export class AllTaggingListComponent {

  searchValue: string | undefined;


  allTowerDatas = [
    { 'towerName': 'Godrej North Estate', 'location': 'Delhi', 'piRating': 'P1', 'SiteHead': 'test' },
    { 'towerName': 'Godrej North Estate', 'location': 'Mumbai', 'piRating': 'P1', 'SiteHead': 'test' },
    { 'towerName': 'Godrej North Estate', 'location': 'Mumbai', 'piRating': 'P1', 'SiteHead': 'test' },
    { 'towerName': 'Godrej North Estate', 'location': 'Mumbai', 'piRating': 'P1', 'SiteHead': 'test' },
    { 'towerName': 'Godrej North Estate', 'location': 'Mumbai', 'piRating': 'P1', 'SiteHead': 'test' },
    { 'towerName': 'Godrej North Estate', 'location': 'Mumbai', 'piRating': 'P1', 'SiteHead': 'test' },
    { 'towerName': 'Godrej North Estate', 'location': 'Mumbai', 'piRating': 'P1', 'SiteHead': 'test' },
    { 'towerName': 'Godrej North Estate', 'location': 'Mumbai', 'piRating': 'P1', 'SiteHead': 'test' },
  ]


  constructor(private router: Router) { }

  clear(table: Table) {
    table.clear();
    this.searchValue = ''
  }


  viewPagenevigate() {
    this.router.navigate(['../dashboard/view-tagging-data'], {
      queryParams: {
        id: 25
      }
    })
  }

}
