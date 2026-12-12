
import {
    S3Client,
    PutObjectCommand,
    ObjectCannedACL
} from "@aws-sdk/client-s3";

import { createReadStream } from "fs";

import { multerEnum } from '../../enums/multerStorage.js'
import { env } from "../../../config/env.service.js";

export class S3Service {
    private client: S3Client;

    constructor() {
        this.client = new S3Client({
            region: env.REGGION,
            credentials: {
                accessKeyId: env.S3_ACCESS_KEY,
                secretAccessKey: env.S3_SECRIT_KEY
            }
        });
    }

    async uploadAsset({
        storageKey = multerEnum.memoryStrorage,
        Bucket = env.S3_BUCKETNAME,
        path = "general",
        file,
        ACL = ObjectCannedACL.private,
        ContentType
    }: {
        storageKey?: multerEnum;
        Bucket?: string;
        path?: string;
        file: Express.Multer.File;
        ACL?: ObjectCannedACL;
        ContentType?: string;
    }) {
        const key = `socialMedia/${path}/${Math.round(
            Math.random() * 1E9
        )}-${file.originalname}`;

        const command = new PutObjectCommand({
            Bucket,
            Key: key,
            ACL,
            Body:
                storageKey === multerEnum.memoryStrorage
                    ? file.buffer
                    : createReadStream(file.path),
            ContentType: ContentType || file.mimetype
        });

        await this.client.send(command);

        return key;
    }
}
