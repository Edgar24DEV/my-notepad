import { Component, OnInit } from '@angular/core';
import { NOTES } from '../notes';
import { RouterModule } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-notes-list',
  standalone: true,
  templateUrl: './notes-list.component.html',
  styleUrls: ['./notes-list.component.css'],
  imports: [RouterModule, ReactiveFormsModule],
})
export class NotesListComponent implements OnInit {
  notes = NOTES;
  filteredNotes = [...this.notes];
  searchControl = new FormControl('');

  ngOnInit() {
    this.searchControl.valueChanges
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe((value) => {
        this.filterNotes(value || '');
      });
  }

  filterNotes(query: string) {
    const lowerCaseQuery = query.toLowerCase();
    this.filteredNotes = this.notes.filter((note) =>
      note.title.toLowerCase().includes(lowerCaseQuery)
    );
  }
}
