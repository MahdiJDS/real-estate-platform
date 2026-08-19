import { z } from "zod";

export const optionalString = (schema: z.ZodString) =>
    z.preprocess(
        (value) => {
            if (
                value === "" ||
                value === undefined ||
                value === null
            ) {
                return undefined;
            }

            return value;
        },
        schema.optional()
    );