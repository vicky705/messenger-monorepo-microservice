import {
    Body,
    Delete,
    Get,
    Param,
    Patch,
    Post,
} from '@nestjs/common';

import { BaseService } from './base.service';
import { BaseSchema } from '../base.schema';

export class BaseController<
    T extends BaseSchema,
    CreateDto extends Partial<T>, 
    UpdateDto extends Partial<T>,
> {
    constructor(
        protected readonly service: BaseService<T>,
    ) { }

    @Post()
    create(
        @Body() body: CreateDto,
    ) {
        return this.service.create(body);
    }

    @Get()
    findAll() {
        return this.service.findAll();
    }

    @Get(':id')
    findById(
        @Param('id') id: string,
    ) {
        return this.service.findById(id);
    }

    @Patch(':id')
    update(
        @Param('id') id: string,

        @Body() body: UpdateDto,
    ) {
        return this.service.updateById(
            id,
            body,
        );
    }

    @Delete(':id')
    delete(
        @Param('id') id: string,
    ) {
        return this.service.deleteById(id);
    }
}