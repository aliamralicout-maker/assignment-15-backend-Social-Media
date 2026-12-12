import { multerEnum } from './../enums/multerStorage.js';
import multer from "multer"
import {tmpdir} from 'os'



export const upload = ({ storageKey = multerEnum.diskStorage }: { storageKey: multerEnum }) => {
    const storage = storageKey == multerEnum.memoryStrorage ? multer.memoryStorage() : multer.diskStorage({
        destination: (req, file, cb) => {
            cb(null, tmpdir())
        },
        filename: (req, file, cb) => {
            let uniqueName = `${Date.now}-${file.originalname}`
            cb(null, uniqueName)
        }

    })
    return multer({ storage })
}
