import { Controller, Get, Param } from '@nestjs/common';
import { PlusService } from './plus.service';

/** Public catalog of Scelu PLUS differentiators (Entrega 13). */
@Controller('plus')
export class PlusController {
  constructor(private readonly plus: PlusService) {}

  @Get()
  list() {
    return this.plus.getCatalog();
  }

  @Get('brand-flags')
  brandFlags() {
    return this.plus.getBrandFlags();
  }

  @Get(':id')
  one(@Param('id') id: string) {
    return this.plus.getOne(id);
  }
}
