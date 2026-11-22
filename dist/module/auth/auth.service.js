import { userModel } from '../../dataBase/model/user.model.js';
import { databaseReposatroy } from '../../dataBase/reposatory/databaseReposatory.js';
export class AuthService {
    authReposatory;
    constructor() {
        this.authReposatory = new databaseReposatroy(userModel);
    }
    async singUp(data) {
        const { name, email, password } = data;
        const user = await this.authReposatory.create(data);
        return user;
    }
}
