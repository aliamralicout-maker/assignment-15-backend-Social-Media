export class databaseRepository {
    model;
    constructor(model) {
        this.model = model;
    }
    create(data) {
        return this.model.create(data);
    }
    findOne(filter, select, populate) {
        const data = this.model.findOne(filter);
        if (select)
            data.select(select);
        if (populate)
            data.populate(populate);
        return data;
    }
    findById(id) {
        return this.model.findById(id);
    }
}
