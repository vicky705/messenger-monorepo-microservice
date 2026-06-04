import {
    QueryFilter as FilterQuery,
    Model,
    UpdateQuery,
} from 'mongoose';

import { BaseSchema } from '../base.schema';

export class BaseService<
    T extends BaseSchema,
> {
    constructor(
        protected readonly model: Model<T>,
    ) { }

    async create(data: Partial<T>) {
        return this.model.create(data);
    }

    async findAll(
        filter: FilterQuery<T> = {},
    ) {
        return this.model.find(filter);
    }

    async findById(id: string) {
        return this.model.findById(id);
    }

    async updateById(
        id: string,
        data: UpdateQuery<T>,
    ) {
        return this.model.findByIdAndUpdate(
            id,
            data,
            { new: true },
        );
    }

    async deleteById(id: string) {
        return this.model.findByIdAndDelete(id);
    }
}