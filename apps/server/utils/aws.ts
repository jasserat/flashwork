import {
    DeleteObjectCommand,
    PutObjectCommand,
    PutObjectCommandInput,
    S3Client,
} from "@aws-sdk/client-s3";
import "multer";
import { ulid } from "ulid";

// Configure Cloudflare R2 client
const s3 = new S3Client({
    region: "auto",
    endpoint: process.env.AWS_URL,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID as string,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY as string,
    },
    forcePathStyle: true, // important for R2
});

const bucket = process.env.AWS_BUCKET_NAME as string;
const cdnUrl = process.env.CDN_URL as string;
console.log("Bucket:", bucket); // This should log: "flashwork"

export const uploadFile = async (file: Express.Multer.File) => {
    const { buffer, originalname } = file;
    const fileURL = `uploads/${originalname}`;
    const param: PutObjectCommandInput = {
        Bucket: bucket,
        Key: fileURL,
        Body: buffer,
    };
    try {
        await s3.send(new PutObjectCommand(param));
        return {
            error: false,
            fileUrl: `${cdnUrl}/${fileURL}`,
        };
    } catch (error: unknown) {
        return {
            error: true,
            fileUrl: "",
            errorMessage:
                error instanceof Error
                    ? error.message
                    : "Oops quelque chose ne s'est pas bien passé",
        };
    }
};

export const paquploadFile = async (file: Express.Multer.File) => {
    const { buffer, originalname } = file;
    const fileURL = `paq/${originalname}`;
    const param: PutObjectCommandInput = {
        Bucket: bucket,
        Key: fileURL,
        Body: buffer,
    };
    try {
        await s3.send(new PutObjectCommand(param));
        return {
            error: false,
            fileUrl: `${cdnUrl}/${fileURL}`,
        };
    } catch (error: unknown) {
        return {
            error: true,
            fileUrl: "",
            errorMessage:
                error instanceof Error
                    ? error.message
                    : "Oops quelque chose ne s'est pas bien passé",
        };
    }
};

export const uploadFiles = async (files: Express.Multer.File[]) => {
    const params = files.map((file) => {
        const { originalname, buffer } = file;
        const fileURL = `uploads/${ulid()}-${originalname}`;
        const param: PutObjectCommandInput = {
            Bucket: bucket,
            Key: fileURL,
            Body: buffer,
        };
        return { param, key: fileURL };
    });

    try {
        await Promise.all(params.map(({ param }) => s3.send(new PutObjectCommand(param))));
        return {
            error: false,
            fileUrl: params.map(({ key }) => `${cdnUrl}/${key}`),
        };
    } catch (error: unknown) {
        return {
            error: true,
            fileUrl: [],
            errorMessage:
                error instanceof Error
                    ? error.message
                    : "Oops quelque chose ne s'est pas bien passé",
        };
    }
};

export const deleteFile = async (fileUrl: string) => {
    const filePath = fileUrl.replace(`${cdnUrl}/`, "");
    try {
        await s3.send(new DeleteObjectCommand({ Bucket: bucket, Key: filePath }));
        return {
            error: false,
        };
    } catch (error: unknown) {
        return {
            error: true,
            errorMessage:
                error instanceof Error
                    ? error.message
                    : "Oops quelque chose ne s'est pas bien passé",
        };
    }
};
