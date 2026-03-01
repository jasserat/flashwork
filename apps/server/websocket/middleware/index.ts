import { Socket } from "socket.io";
import { ExtendedError } from "socket.io/dist/namespace";
import { decodeToken } from "../../utils";
export const socketMiddleware = (socket: Socket, next: (err?: ExtendedError) => void) => {
     const cookie = socket.handshake.headers.authorization;
     if (!cookie) return next(new Error("Not authorized"));
     try {
          const session = decodeToken(cookie as string);
          if (!session) throw new Error("Not authorized");
          next();
     } catch (error) {
          return next(new Error("Not authorized"));
     }
};
