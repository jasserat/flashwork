import { Socket } from "socket.io";

const notificationHandler = (socket: Socket) => {
     socket.on("notification", (data) => {
          socket.emit("notification", data);
     });
};

export default notificationHandler;
