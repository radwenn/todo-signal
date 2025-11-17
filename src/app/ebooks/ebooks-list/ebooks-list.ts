import { Component, inject, OnInit } from '@angular/core';
import { Ebook } from '../ebook';
import { EbookService } from '../ebook-service';

@Component({
  selector: 'app-ebooks-list',
  standalone : false,
  templateUrl: './ebooks-list.html',
  styleUrl: './ebooks-list.css'
})
export class EbooksList {
  ebooks : Ebook[] = [];
  //private ebookServc = inject(EbookService);

  constructor(public ebookSrvc : EbookService){
  }

  deleteEbook(id : number){
    this.ebookSrvc.deleteEbook(id);
  }

  

}
