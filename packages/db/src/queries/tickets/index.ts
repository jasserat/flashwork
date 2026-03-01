// queries/tickets.ts
import { PrismaClient } from "@prisma/client";
import { TCreateTicketInput, TTicket, TTicketWithAccount } from "@repo/db";

const prisma = new PrismaClient();

export const getTicketById = async (id: string): Promise<TTicketWithAccount | null> => {
    return prisma.tickets.findUnique({
        where: { id },
        include: { Account: true, enterprise: true },
    });
};

export const getAllTickets = async (): Promise<TTicket[]> => {
    return prisma.tickets.findMany({ include: { Account: true, enterprise: true } });
};

export const getTicketsByAccountId = async (accountId: string): Promise<TTicket[]> => {
    return prisma.tickets.findMany({
        where: { AccountId: accountId },
        include: { Account: true, enterprise: true },
    });
};

export const getTicketsByEnterpriseId = async (enterpriseId: string): Promise<TTicket[]> => {
    return prisma.tickets.findMany({
        where: { enterpriseId },
        include: { Account: true, enterprise: true },
    });
};

export const createTicket = async (data: TCreateTicketInput): Promise<any> => {
    return prisma.tickets.create({ data });
};

export const updateTicket = async (
    id: string,
    data: Partial<TCreateTicketInput>
): Promise<TTicketWithAccount> => {
    return prisma.tickets.update({
        where: { id },
        data,
        include: { Account: true, enterprise: true },
    });
};

export const deleteTicket = async (id: string): Promise<any> => {
    return prisma.tickets.delete({ where: { id } });
};
