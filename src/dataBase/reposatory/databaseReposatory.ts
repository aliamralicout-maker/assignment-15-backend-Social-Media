import type { Model, PopulateOptions, QueryFilter } from "mongoose";





export class databaseReposatroy<TRow> {

    constructor(private model: Model<TRow>) {
        this.model = model
    }

    create({ data }: { data: TRow }) {
        return this.model.create(data)
    }

    findAll({ filter, select, populate }: { filter: QueryFilter<TRow>, select?: string, populate?: PopulateOptions | PopulateOptions[] }) {
        let query = this.model.find(filter)

        if (select) query = query.select(select)

        if (populate) query = query.populate(populate)

        return query
    }

    findOne({ filter, select, populate }: { filter: QueryFilter<TRow>, select?: string, populate?: PopulateOptions | PopulateOptions[] }) {
        let query = this.model.findOne(filter)

        if (select) query = query.select(select)

        if (populate) query = query.populate(populate)

        return query
    }

    findById(id: string) {
        return this.model.findById(id)
    }

    delete(filter: QueryFilter<TRow>) {
        return this.model.deleteOne(filter)
    }

    deleteById(id: string) {
        return this.model.findByIdAndDelete(id);
    }

    update(id: string, data: Partial<TRow>) {
        return this.model.findByIdAndUpdate(id, data);
    }

    findByIdAndUpdate(id: string, data: any) {
        return this.model.findByIdAndUpdate(id, data, { new: true })
    }

    updateOne(filter: QueryFilter <TRow>, data?: Partial<TRow>) {
        return this.model.findOneAndUpdate(
            filter,
            data,
            { new: true }
        )
    }

    deleteOne(filter: QueryFilter <TRow>) {
        return this.model.findOneAndDelete(filter);
    }

}