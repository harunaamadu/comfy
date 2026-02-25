import { sanityWriteClient } from "@/lib/sanity/client";

export async function syncUserToSanity(user: any) {
  const existing = await sanityWriteClient.fetch(
    `*[_type=="user" && email==$email][0]`,
    { email: user.email }
  );

  if (!existing) {
    await sanityWriteClient.create({
      _type: "user",
      name: user.name,
      email: user.email,
      image: user.image,
      role: "customer",
      emailVerified: !!user.emailVerified,
    });
  }
}