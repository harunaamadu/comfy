export async function sendVerificationEmail(email: string, token: string) {
  const link = `${process.env.NEXTAUTH_URL}/verify?token=${token}`;

  console.log("Send email:", link);
}