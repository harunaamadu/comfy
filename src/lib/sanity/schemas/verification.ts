export default {
  name: "verificationToken",
  type: "document",
  fields: [
    { name: "email", type: "string" },
    { name: "token", type: "string" },
    { name: "expires", type: "datetime" },
  ],
}