import {
    QueryFilter as FilterQuery,
    Model,
    SortOrder,
    UpdateQuery,
} from 'mongoose';

import { BaseSchema } from '../../database/src/base.schema';
import { FilterOperation, PaginatedResponse, QueryDto } from './filter.dto';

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

    async query(
        queryDto: QueryDto,
    ): Promise<PaginatedResponse<T>> {
        const {
            filter = [],
            sortBy,
            sortOrder = 'ASC',
            page = 1,
            pageSize = 10,
        } = queryDto;

        const mongoFilter: Record<string, any> = {};

        for (const item of filter) {
            switch (item.operation) {
                case FilterOperation.EQ:
                    mongoFilter[item.key] = item.value;
                    break;

                case FilterOperation.NE:
                    mongoFilter[item.key] = { $ne: item.value };
                    break;

                case FilterOperation.GT:
                    mongoFilter[item.key] = { $gt: item.value };
                    break;

                case FilterOperation.GTE:
                    mongoFilter[item.key] = { $gte: item.value };
                    break;

                case FilterOperation.LT:
                    mongoFilter[item.key] = { $lt: item.value };
                    break;

                case FilterOperation.LTE:
                    mongoFilter[item.key] = { $lte: item.value };
                    break;

                case FilterOperation.LIKE:
                    mongoFilter[item.key] = {
                        $regex: item.value,
                        $options: 'i',
                    };
                    break;

                case FilterOperation.IN:
                    mongoFilter[item.key] = {
                        $in: Array.isArray(item.value)
                            ? item.value
                            : [item.value],
                    };
                    break;
            }
        }

        const sort = sortBy ? ({ [sortBy]: sortOrder === 'ASC' ? 1 : -1 } as Record<string, SortOrder>) : undefined;

        const skip = (page - 1) * pageSize;

        const [data, totalRecord] = await Promise.all([
            this.model
                .find(mongoFilter)
                .sort(sort)
                .skip(skip)
                .limit(pageSize),
            this.model.countDocuments(mongoFilter),
        ]);

        const totalPage = Math.ceil(totalRecord / pageSize);

        return {
            data,
            page,
            pageSize,
            totalRecord,
            totalPage,
            lastPage: skip + data.length >= totalRecord,
        };
    }
}