import { Socket } from "socket.io";

const messageHandler = (socket: Socket) => {
     socket.on("message", (data) => {
          socket.emit("message", data);
     });
};

export default messageHandler;
