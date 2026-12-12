export class databaseReposatroy {
    model;
    constructor(model) {
        this.model = model;
        this.model = model;
    }
    create({ data }) {
        return this.model.create(data);
    }
    findAll({ filter, select, populate }) {
        let query = this.model.find(filter);
        if (select)
            query = query.select(select);
        if (populate)
            query = query.populate(populate);
        return query;
    }
    findOne({ filter, select, populate }) {
        let query = this.model.findOne(filter);
        if (select)
            query = query.select(select);
        if (populate)
            query = query.populate(populate);
        return query;
    }
    findById(id) {
        return this.model.findById(id);
    }
    delete(filter) {
        return this.model.deleteOne(filter);
    }
    deleteById(id) {
        return this.model.findByIdAndDelete(id);
    }
    update(id, data) {
        return this.model.findByIdAndUpdate(id, data);
    }
    findByIdAndUpdate(id, data) {
        return this.model.findByIdAndUpdate(id, data, { new: true });
    }
    updateOne(filter, data) {
        return this.model.findOneAndUpdate(filter, data, { new: true });
    }
    deleteOne(filter) {
        return this.model.findOneAndDelete(filter);
    }
}
