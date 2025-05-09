import { Component, Inject, inject, OnInit } from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule }
  from '@angular/platform-browser/animations';
import { Table } from 'primeng/table';
import { FieldsetModule } from 'primeng/fieldset';
import { ReactiveFormsModule, FormGroup, FormBuilder, FormsModule } from '@angular/forms';
import { AvatarModule } from 'primeng/avatar';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { InputIconModule } from 'primeng/inputicon';
import { IconFieldModule } from 'primeng/iconfield';
import { ButtonModule } from 'primeng/button';


@Component({
  selector: 'app-user-mapping',
  imports: [ButtonModule, InputTextModule, InputIconModule, IconFieldModule, CommonModule, AvatarModule, FieldsetModule, FormsModule, TableModule, ReactiveFormsModule],
  templateUrl: './user-mapping.component.html',
  styleUrl: './user-mapping.component.scss'
})
export class UserMappingComponent implements OnInit {


  searchValue: string | undefined;
  addUserMappingFieldSetCollapsed: boolean = true;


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

  private fb = inject(FormBuilder);


  UserRoles!: FormGroup

  constructor() { }


  ngOnInit() {
    this.formmethod()
  }

  formmethod() {
    this.UserRoles = this.fb.group({
      abc: ['']
    })
  }

  clear(table: Table) {
    table.clear();
    this.searchValue = ''
  }





}
