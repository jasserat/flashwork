// import * as DB from "@repo/db";
import { TReq } from "@repo/types";
import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import http from "http";
import morgan from "morgan";
import * as path from "path";
import { Server } from "socket.io";
import router from "./routes";
import sockets, { socketMiddleware } from "./websocket";

const origin = ["http://localhost:3000", "https://staged.flashwork.ca", "http://localhost:3001"];
const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin,
        credentials: true,
    },
});
app.use(morgan("dev"));
app.use(express.json());
app.use(cookieParser());
app.use(
    cors({
        origin,
        credentials: true,
    })
);
app.use((req, _res, next) => {
    (req as TReq).io = io;
    next();
});

app.use("/assets", express.static(path.join(__dirname, "assets")));

app.use(router);

io.use(socketMiddleware);
io.on("connection", (socket) => {
    console.log("a user connected with id => ", socket.id);
    sockets(socket);
});

app.get("/", (_req, res) => {
    res.send("Hello World!");
});
const port = process.env.PORT || 3333;
server.listen(port, () => {
    console.log(`Listening at http://localhost:${port}`);
});
server.on("error", console.error);

// cron.schedule("0 * * * *", async () => {
//     console.log("Running appointment status update...");

//     await DB.updateAppointments();
// });
