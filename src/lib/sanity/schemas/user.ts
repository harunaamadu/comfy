export default {
  name: "user",
  title: "User",
  type: "document",
  fields: [
    { name: "name", type: "string" },
    { name: "email", type: "string" },
    { name: "image", type: "url" },
    { name: "role", type: "string", initialValue: "customer" },
    { name: "emailVerified", type: "boolean", initialValue: false },
  ],
};