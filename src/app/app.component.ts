import { Component, ElementRef, ViewChild, viewChild } from '@angular/core';
import { SharedService } from './shared.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  @ViewChild('mymodel') model: ElementRef | undefined

  public userdata: any = [];
  userForm!: FormGroup;
  formdata: any = [];

  constructor(private data: SharedService, private fb: FormBuilder) {
    this.getallshareddata();
  };

  getallshareddata() {
    this.data.getUsers().subscribe((res) => {
      this.userdata = res;
    })

    this.submit(this.data);
  }

  title = 'demo1';
  dtOptions: any = {};

  ngOnInit(): void {
    this.dtOptions = {
      pageLength: 5,
      lengthMenu: [5, 10, 25, 50],
      paging: true,
      info: true,
      searching: true,
      dom:
        "<'row mb-2'<'col-md-6 B'><'col-md-6 text-end'f>>" +  // Buttons + Search
        "<'row'<'col-12'tr>>" +                               // Table
        "<'row mt-2 align-items-center'<'col-md-4'l><'col-md-4 text-center'p><'col-md-4 text-end'i>>",
      buttons: [
        {
          extend: 'excel',
          text: 'Export to Excel',
          className: 'btn btn-success btn-sm'
        }
      ]
    };

    this.userForm = this.fb.group({
      id: ['', Validators.required],
      Name: ['', Validators.required],
      city: ['', [Validators.required]],
    });
  }

  openModal(){
    const modal = document.getElementById("mymodel");
    if (modal != null) {
      modal.style.display = 'block';
    }
  }

  closemodel(){
    if (this.model != null) {
      this.model.nativeElement.style.display = "none";
    }
  }

  submit(data: any){
    this.data.postdata(data).subscribe((res) => {
    this.formdata = res;
      console.log(this.formdata);
    })

     $('#userModal').hide();
  }

}
