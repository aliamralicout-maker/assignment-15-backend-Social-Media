import type { Model, PopulateOptions, QueryFilter, QueryOptions } from "mongoose";







export class databaseRepository<TRow> {
    private model: Model<TRow>
    constructor(model: Model<TRow>) {
        this.model = model
    }

    create(data:TRow){
        return this.model.create(data)
    }

    findOne(filter:QueryFilter<TRow> , select?:string  , populate?:PopulateOptions | PopulateOptions[]){
        const data  = this.model.findOne(filter)

        if(select) data.select(select)

        if(populate) data.populate(populate)

        return data
    }

    findById(id:string){
        return this.model.findById(id)
    }

}