import { Injectable, signal, computed } from '@angular/core';
import { Ebook } from './ebook';


@Injectable({
  providedIn: 'root'
})
export class EbookService {

 
  ebooks = signal<Ebook[]>([
    { id: 1, title: 'Atomic Habits', author: 'James Clear', price: 30 },
    { id: 2, title: 'The Slight Edge', author: 'Jeff Olsen', price: 25 }
  ]);

  
  lastId = computed(() => {
    const list = this.ebooks();
    return list.length ? list[list.length - 1].id : 0;
  });

  getEbooks() {
    return this.ebooks();
  }

  getEbookById(id: number) {
    return this.ebooks().find(e => e.id === id);
  }

  addEbook(ebook: Ebook) {
    this.ebooks.update(list => [...list, ebook]);
  }

  editEbook(updated: Ebook) {
    this.ebooks.update(list =>
      list.map(e => e.id === updated.id ? updated : e)
    );
  }

  deleteEbook(id: number) {
    this.ebooks.update(list =>
      list.filter(e => e.id !== id)
    );
  }

}