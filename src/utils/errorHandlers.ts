import { toast } from "react-hot-toast";

export function handleError(error: any) {
  let errorMessage = "Something went wrong";
  if (
    typeof error?.response?.data?.message === "string" &&
    error?.response?.data?.message.trim() !== ""
  ) {
    errorMessage = error?.response?.data?.message.trim();
  } else if (
    typeof error?.message === "string" &&
    error.message.trim() !== ""
  ) {
    errorMessage = error.message.trim();
  }

  toast.error(errorMessage);
}
