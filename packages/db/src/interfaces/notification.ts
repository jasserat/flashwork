// interfaces/news.ts
import { Prisma } from "@prisma/client";

export type TNotification = Prisma.NotificationGetPayload<undefined>;
