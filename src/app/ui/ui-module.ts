import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Destaque } from '../diretivas/destaques';
import { ParcelasPipe } from '../pipes/parcelas';



@NgModule({
  imports: [Destaque, ParcelasPipe],
  exports: [Destaque, ParcelasPipe]
})
export class UiModule {}
