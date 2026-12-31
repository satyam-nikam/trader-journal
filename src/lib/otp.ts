import { randomInt } from "crypto";

export const generateOTP = () => randomInt(1000, 10000).toString();
