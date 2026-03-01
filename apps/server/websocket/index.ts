import { Socket } from "socket.io";
import messageHandler from "./message";
export * from "./middleware";

const sockets = (socket: Socket) => {
     messageHandler(socket);
};

export default sockets;
