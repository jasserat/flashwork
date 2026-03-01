// express.d.ts (somewhere in your source or types directory)
import { Server } from "socket.io";

declare global {
    namespace Express {
        // This merges with the existing Express definitions
        interface Request {
            // Make these optional so they can safely be undefined in contexts where they're not yet set
            user?: {
                role: string; // or TRole if you prefer
                id: string;
                email: string;
            };
            io?: Server;
        }
    }
}
