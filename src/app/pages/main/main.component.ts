import { Component, effect, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { sharedSignal } from '../../cores/signals'

@Component({
  selector: 'app-main',
  imports: [RouterModule, CommonModule],
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss'
})
export class MainComponent implements OnInit, OnChanges {

  sidebarExpandedclass: boolean = false;
  childclassforViewtagginglist: boolean = false

  constructor(private router: Router, private activaterouter: ActivatedRoute) {
    effect(() => {
      debugger
      const value = sharedSignal();
      if (value == '1') {
        // Do something with it
        console.log('Received from child via signal:', value);
        this.childclassforViewtagginglist = true;
      } else {
        this.childclassforViewtagginglist = false;
      }
    });

  }

  ngOnChanges() {
    debugger
    setInterval(() => {
      const url = this.router.url.includes('view-tagging-data')
      if (url) {
        this.childclassforViewtagginglist = true
      } else {
        this.childclassforViewtagginglist = false
      }
    }, 1000)
  }

  ngOnInit() {

  }



  isTaggingActive() {
    // const url = this.activaterouter.url.includes()
    return this.router.url.startsWith('../dashboard/all-tagging-list') ||
      this.router.url.startsWith('/dashboard/view-tagging-data');
  }

  toggelesidenav() {
    this.sidebarExpandedclass = !this.sidebarExpandedclass

    console.log(this.sidebarExpandedclass)
  }

}
