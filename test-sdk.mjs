import { createUserKeyring, getPayAddressFromKeyring, isValidPayAddress } from "@anomaorg/anoma-app-sdk";
const k = createUserKeyring();
const addr = getPayAddressFromKeyring(k);
console.log("payAddress len", addr.length, "valid", isValidPayAddress(addr));
console.log(addr.slice(0,40)+"...");
