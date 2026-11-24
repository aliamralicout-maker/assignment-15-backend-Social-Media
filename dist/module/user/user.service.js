import { BadRequstException, ConflictException, NotFoundException } from "../../common/exception/error.exception.js";
import { userModel } from "../../dataBase/model/user.model.js";
import { databaseReposatroy } from "../../dataBase/reposatory/databaseReposatory.js";
export class UserService {
    userReposatory;
    constructor() {
        this.userReposatory = new databaseReposatroy(userModel);
    }
    async getProfile(id) {
        if (!id)
            throw new BadRequstException("id is requierd");
        const userExiste = await this.userReposatory.findById(id);
        if (!userExiste)
            throw new NotFoundException("user not found");
        // const { password, ...safeUser } = userExiste
        return { message: 'found user', data: userExiste };
    }
}
