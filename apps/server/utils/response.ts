import { Response } from "express";
import { ZodError } from "zod";

export const success = (res: Response, result: unknown, status?: number, msg?: string) => {
     return res.status(status ? status : 200).send({
          msg,
          result,
     });
};

export const failed = (
  res: Response,
  result: unknown,
  status?: number,
  msg?: string,
  err?: unknown
) => {
  let message = "Une erreur est survenue."; // ✅ default fallback

  if (err instanceof ZodError) {
    const zodError = err as ZodError;
    message = zodError.errors[0].message + ` ${zodError.errors[0].path}`;
  } else if (err instanceof Error) {
    message = err.message;
  }

  return res.status(status ?? 500).send({
    msg: msg || message,
    result,
  });
};

