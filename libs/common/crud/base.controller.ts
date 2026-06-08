import {
    Body,
    Delete,
    Get,
    HttpCode,
    HttpStatus,
    Param,
    Post,
    Put,
} from '@nestjs/common';

import { BaseService } from './base.service';
import { BaseSchema } from '../../database/src/base.schema';
import { QueryDto } from './filter.dto';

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

    @Post('query')
    @HttpCode(HttpStatus.OK)
    query(
        @Body() query: QueryDto,
    ) {
        return this.service.query(query);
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

    @Put(':id')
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