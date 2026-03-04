import express from 'express';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '@repo/backend-common/config';
import { middleware } from './middleware';
import { CreateRoomSchema, CreateUserSchema } from "@repo/common/types";
import { prismaClient } from "@repo/db/client";
import e from 'express';

const app = express();
const port = 3001;

app.post("/signup", async (req, res) => {

    const parsedData = CreateUserSchema.safeParse(req.body);
    if (!parsedData.success) {
        res.status(400).json({ message: "Invalid data" });
        return;
    }
    try{

        await prismaClient.user.create({
            data:{
                email: parsedData.data?.username,
                name: parsedData.data?.name,
                password: parsedData.data?.password
            }
        })
    }catch(e){
        res.status(411).json({ message: "user already exists with the username" });
        return;
    }

    res.json({ userId: 123 })
});

app.post("/signin", (req, res) => {

    const userId = 1;
    const token = jwt.sign({ userId }, JWT_SECRET);

    res.json({ token });
});

app.post("/create-room", middleware, (req, res) => {
    // db-call

    const data = CreateRoomSchema.safeParse(req.body);
    if (!data.success) {
        res.status(400).json({ message: "Invalid data" });
        return;
    }
    res.json({
        roomId: 123
    })
});

app.listen(port, () => {
    console.log(`HTTP backend is running at http://localhost:${port}`);
});