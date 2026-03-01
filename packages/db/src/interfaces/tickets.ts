// interfaces/tickets.ts
import { Prisma } from "@prisma/client";

export type TTicket = Prisma.TicketsGetPayload<{ include: { Account: true; enterprise: true } }>;

export type TTicketWithAccount = Prisma.TicketsGetPayload<{
    include: { Account: true; enterprise: true };
}>;

export type TTicketWithEnterprise = Prisma.TicketsGetPayload<{
    include: { Account: true; enterprise: true };
}>;

export type TCreateTicketInput = Pick<
    Prisma.TicketsCreateInput,
    "type" | "title" | "content" | "category" | "ticketUrl" | "Account" | "enterprise"
>;

export type TUpdateTicketInput = Pick<
    Prisma.TicketsUpdateInput,
    "type" | "title" | "content" | "category" | "ticketUrl" | "Account" | "enterprise"
>;
