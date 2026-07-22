import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { Timeservice } from '../../service/timeservice';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';
import { BreakpointObserver } from '@angular/cdk/layout';
import { format } from 'date-fns';

@Component({
  selector: 'app-time',
  standalone: false,
  templateUrl: './time.html',
  styleUrl: './time.css',
})
export class TimeComponent implements OnInit {
  displayedColumns: string[] = ['no', 'id', 'name', 'date', 'dateInOut'];
  dataSource = new MatTableDataSource();
  date: any;
  events: string[] = [];
  today: number = Date.now();
  now = format(new Date(), 'yyyy-MM-dd');
  @ViewChild(MatPaginator, { static: true }) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  public selected: Date = new Date();

  constructor(private service: Timeservice,private breakpointObserver: BreakpointObserver) {
    this.date = this.now;
    console.log(this.date);
    this.getTimeList();
  }

  ngOnInit() {
 this.breakpointObserver
      .observe('(max-width:768px)')
      .subscribe(result => {

          if(result.matches){
              this.displayedColumns = ['name','date','dateInOut'];
          }else{
              this.displayedColumns = ['no','id','name','date','dateInOut'];
          }

      });
  }
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }
  getData() {
    console.log("getdata")
    this.service.getTimebyDate(this.date).subscribe((response: any) => {
      this.dataSource.data = response;
    });
  }
  getTimeList() {
    this.service.getTimebyDate(this.date).subscribe((response: any) => {
      this.dataSource.data = response;
    });
  }
  getPdf() {
    this.service.downloadPDF(this.date).subscribe(response => {
      const blob = new Blob([response], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      window.open(url);
    }), (error: any) => console.log('Error downloading the file'),
      () => console.info('File downloaded successfully');
  }
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    // console.log(filterValue)
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }
  addEvent(type: string, event: MatDatepickerInputEvent<Date>) {
    this.date = format(event.value!, 'yyyy-MM-dd');
    this.events.push(`${type}: ${format(event.value!, 'yyyy-MM-dd')}`);
    console.log(this.events);
  }
}
