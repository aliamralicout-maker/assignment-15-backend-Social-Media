
import { frindRequestStatuse } from './../../common/enums/frindRequest.enum.js';
import { userModel } from '../../dataBase/model/user.model.js';
import { frindRequestModel } from '../../dataBase/model/frindRequest.model.js';
import type { IFrindRequest } from "../../common/interface/frindRequest.interface.js";
import { databaseReposatroy } from "../../dataBase/reposatory/databaseReposatory.js";
import { Types, type Model } from 'mongoose';
import type { IUser } from '../../common/interface/user.interface.js';
import { BadRequstException, NotFoundException } from '../../common/exception/error.exception.js';
import type { dtoSendRequest } from './DTO/dtoSendRequest.js';
import type { dtoGetAllRequest } from './DTO/dtoGetAllRequest.js';






export class FrindRequest {
    private frindRequestReposatory: databaseReposatroy<IFrindRequest>
    private userModel: Model<IUser>

    constructor() {
        this.frindRequestReposatory = new databaseReposatroy<IFrindRequest>(frindRequestModel)
        this.userModel = userModel
    }

    async sendRequest(reciverId: string, senderId: string): Promise<dtoSendRequest> {

        if (!reciverId && !senderId) throw new BadRequstException('reciverId and requestId is req')

        if (reciverId == senderId) throw new BadRequstException('cant send friend request to yourself')

        const existedUser = await this.userModel.findById(reciverId)

        if (!existedUser) throw new NotFoundException('not found user')

        const existedRequest = await this.frindRequestReposatory.findOne(
            { filter: { senderId: senderId, reciverId: reciverId, status: frindRequestStatuse.pending } }
        )
        if (existedRequest) throw new BadRequstException('the friend request already exsist')

        const sendRq = await this.frindRequestReposatory.create(
            {
                data: {
                    senderId: new Types.ObjectId(senderId),
                    reciverId: new Types.ObjectId(reciverId),
                    status: frindRequestStatuse.pending
                }
            }
        )
        if (!sendRq) throw new BadRequstException('thomthing wont wrong')

        return { message: "send request successfuly", data: sendRq }

    }


    async getAllRequest(userId: string):Promise<dtoGetAllRequest> {

        const allRequest = await this.frindRequestReposatory.findAll(
            {
                filter: {
                    reciverId:new Types.ObjectId(userId)
                }
            }
        )

        if(allRequest.length == 0) throw new NotFoundException('not found frindes request')

        return {message:'all frinds' , data:allRequest}

    }


    async acceptedRequest(requestId:string,userId:string):Promise<{message:string}>{
        if(!requestId) throw new BadRequstException('request id is requierd')

        const existedRequest = await this.frindRequestReposatory.findOne({filter:{_id:requestId , reciverId:userId}})

        if(!existedRequest) throw new NotFoundException('not found request')

        if(existedRequest.status !== frindRequestStatuse.pending) throw new BadRequstException('alerdy accepted or rejected')
        existedRequest.status = frindRequestStatuse.accepted
        existedRequest.save()
        const senderData = await this.userModel.findById(existedRequest.senderId)
        const reciverData = await this.userModel.findById(existedRequest.reciverId)
        if(!senderData && !reciverData) throw new BadRequstException('thomsing wont wrong')
        senderData?.friends?.push(new Types.ObjectId(existedRequest.senderId))
        reciverData?.friends?.push(new Types.ObjectId(existedRequest.reciverId))
        senderData?.save()
        reciverData?.save()

        return {message:"friend request accepted"}}

    }





