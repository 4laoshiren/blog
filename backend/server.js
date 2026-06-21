import express from "express";
import cors from "cors";
import { TosClient } from "@volcengine/tos-sdk";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());

const client = new TosClient({
    accessKeyId: process.env.ACCESS_KEY,
    accessKeySecret: process.env.SECRET_ACCESS_KEY,
    region: "cn-beijing",
    endpoint: "tos-cn-beijing.volces.com",
});

app.get("/api/tosbucket", async (req, res) => {
    const key = req.query.key;
    if (!key) return res.status(400);

    const url = await client.getPreSignedUrl({
        bucket: "zz4zz-test1",
        key: key,
        method: "GET",
        expires: 3600,
    });

    res.json({ url });
});

app.listen(3001, () => {
    console.log("bucket server on :3001");
});
