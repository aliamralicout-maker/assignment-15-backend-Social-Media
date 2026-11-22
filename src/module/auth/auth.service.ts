import type { IUser } from '../../common/interface/user.interface.js';
import { userModel } from '../../dataBase/model/user.model.js'
import { databaseReposatroy } from '../../dataBase/reposatory/databaseReposatory.js'




export class AuthService{

    private authReposatory : databaseReposatroy<IUser>

    constructor(){
        this.authReposatory = new databaseReposatroy<IUser>(userModel)
    }


    async singUp(data: IUser){
        const {name , email ,  password} = data
        const user = await this.authReposatory.create(data)
        return user
    }

}