import { success } from "zod";

export const sendResponse = (
  res,
  status = true,
  message,
  data = null,
  error = null,
) => {
  return res.status(status).json({
    success,
    message,
    data,
    error,
  } = options;
const response = 
{
    success,
    message
}
if(data !== null) response.data = data;
if(error !== null) response.error = error;

return res.status(status).json(response);
);
};
