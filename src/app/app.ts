import { Component, computed, effect, Input, Output, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Home } from "./home/home";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Home, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  userName = "Laxman"
  height = signal(100);
  width = signal(20)
  area = computed(()=> this.height()*this.width())
  updateUser: any;
  constructor(){
    effect(()=>{
      // console.log(this.count)
      // console.log(this.countSignal())
      // if (this.countSignal()===15){
      //   this.countSignal.set(10)
      // }
      console.log(`area is updateing,`)
    })
  }
  count = 10
  countSignal = signal(10)
  protected readonly title = signal('angular21-practice');

  updateData(){
    this.count++
  }

  updateHeight(){
    this.height.set(this.height()+10)
  }
  updateSignal(){
    this.countSignal.set(this.countSignal()+1)
  }

  getEvent(data:any){
    this.updateUser = data;
  }
}
