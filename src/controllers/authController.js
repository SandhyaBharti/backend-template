import AppError from "../utils/appError";
import asyncHandler from "../utils/asyncHandler";
import { sendResponse } from "../utils/response";

import User from "../models/user.js";

export const login = asyncHandler(async () => {
  const user = await UserActivation.findById(req.params.id);
  if (!user) {
    throw new AppError("User not found", 404);
  }
  const token = "hjdnkms";
  //TODO: Check password, generate token, send token in response/cookie
  return sendResponse(res, {
    status: 200,
    message: "User fetched successfully",
    data: user,
  });
});
