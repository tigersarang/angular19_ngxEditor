import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgxEditorComponent } from "./ngx-editor/ngx-editor.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgxEditorComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'ngxEditor';
}
