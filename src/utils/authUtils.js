import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import coongif from "../config/index.js";

export const hashPassword = async () => {
  const pepper = config.pepper;
  const pepperedPassword = password + pepper;
  return await bcrypt.hash(password, 10);
};

export const verifyPassword = async () => {
  const pepper = coongif.pepper;
  const pepperedPassword = password + pepper;
  return await bcrypt.compare(pepperedPassword, hashedPassword);
};

export const generateToken = async () => {
  return jwt.sign(payload, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn,
  });
};

export const verifyToken = async () => {
  return jwt.verify(token, config.jwtSecret);
};
