import { USER_ROLE_TITLES } from "../config/config";

/**
 * Make first letter uppercase
 */
export function MakeFirstLetterUpperCase(inputStr: string = ""): string {
  const str1 = typeof inputStr === "string" ? inputStr.trim() : "";
  return str1.charAt(0).toUpperCase() + str1.slice(1);
}

/**
 * Get full name
 */
export function getFullName(user: {
  firstName: string;
  lastName: string;
}): string {
  let fullName = "";
  if (typeof user.firstName === "string" && user.firstName.trim() !== "") {
    fullName += MakeFirstLetterUpperCase(user.firstName.trim());
  }
  if (typeof user.lastName === "string" && user.lastName.trim() !== "") {
    fullName +=
      (fullName.trim() !== "" ? " " : "") +
      MakeFirstLetterUpperCase(user.lastName.trim());
  }
  if (fullName.trim() === "") {
    return "User";
  }

  return fullName;
}

/**
 * Get user role title
 */
export function getUserRoleTitle(role: string): string {
  let roleName: any = "User";
  if (
    typeof role === "string" &&
    role.trim() !== "" &&
    typeof USER_ROLE_TITLES?.[role.toLocaleLowerCase().trim()] === "string" &&
    USER_ROLE_TITLES[role.toLocaleLowerCase().trim()].trim() !== ""
  ) {
    roleName = USER_ROLE_TITLES[role.toLocaleLowerCase().trim()].trim();
  }
  return roleName;
}