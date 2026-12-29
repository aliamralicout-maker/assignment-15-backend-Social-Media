import express from 'express';
import { env } from './config/env.service.js';
import authRouter from './module/auth/auth.controller.js';
import userRouter from './module/user/user.controller.js';
import postRouter from './module/posts/post.controller.js';
import messageRouter from './module/messages/message.controller.js';
import frindRequest from './module/frindRequest/frindRequest.controller.js';
import { globalHandlingErros } from './common/utils/handlingError.js';
import { databaseConnection } from './dataBase/connection.js';
import { redisDatabaseConnection } from './dataBase/redis/redis.service.js';
const app = express();
app.use(express.json());
app.use('/auth', authRouter);
app.use("/user", userRouter);
app.use("/post", postRouter);
app.use("/message", messageRouter);
app.use("/frindRequest", frindRequest);
databaseConnection();
redisDatabaseConnection.connect();
// globalHandlingError
app.use(globalHandlingErros);
// listen 
app.listen(env.port, () => {
    console.log({ message: `server is run successfully in port ${env.port}` });
});
