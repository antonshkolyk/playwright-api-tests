import fs from "fs";
const authFile= '.auth/userAuth.json'

export function GetAccessToken():string{
  const authState = JSON.parse(fs.readFileSync(authFile, "utf-8"));
  const accessToken = authState.origins
    ?.flatMap((origin:any) => origin.localStorage ?? [])
    .find((item:any) => item.name === "jwtToken")?.value;

 if (!accessToken) {
    throw new Error(`Token not found in ${authFile}`);
 }
 return accessToken;
}
