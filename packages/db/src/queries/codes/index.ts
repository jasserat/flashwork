import { PrismaClient } from "@prisma/client";
import { TCreateCode } from "@repo/types";
const prisma = new PrismaClient();

/**
 * Creates a new code in the database.
 *
 * @param {Required<TCreateCode>} data - The data for creating the code.
 * @return {Promise<TCode>} A promise that resolves with the created code.
 */
export const createCode = async (data: Required<TCreateCode>) => {
    return await prisma.codes.create({
        data,
    });
};

/**
 * Updates a code in the database by setting its consumed status to true.
 *
 * @param {string} id - The ID of the code to update.
 * @return {Promise<TCode>} A promise that resolves with the updated code.
 */
export const consumeCode = async (id: string) => {
    return await prisma.codes.update({
        where: {
            id,
        },
        data: {
            consumed: true,
        },
    });
};

/**
 * Retrieves a code from the database based on the provided ID.
 *
 * @param {string} id - The ID of the code to retrieve.
 * @return {Promise<TCode>} A promise that resolves with the retrieved code.
 */
export const getCode = async (id: string, code: string) => {
    return await prisma.codes.findFirst({
        where: {
            id,
            consumed: false,
            expiration_date: {
                gt: new Date(),
            },
            code,
        },
    });
};
