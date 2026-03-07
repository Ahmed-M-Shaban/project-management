import { Request, Response } from "express";
import { prisma } from "../../lib/prisma";
import { Webhook } from "svix";

export const getUsers = async (req: Request, res: Response) => {
  const users = await prisma.user.findMany({});

  res.status(200).json(users);
};

export const getAuthUser = async (req: Request, res: Response) => {
  const { clerkId } = req;

  const user = await prisma.user.findUnique({
    where: {
      clerkId: clerkId,
    },
  });

  res.status(200).json(user);
};

export const createUser = async (req: Request, res: Response) => {
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET || "";

  const headers = req.headers;

  const payload = req.body;

  const svix_id = headers["svix-id"]?.toString();
  const svix_timestamp = headers["svix-timestamp"]?.toString();
  const svix_signature = headers["svix-signature"]?.toString();

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return res.status(400).json({ error: "Missing svix headers" });
  }

  const wh = new Webhook(WEBHOOK_SECRET);

  let evt;

  try {
    evt = wh.verify(JSON.stringify(payload), {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as { type: string; data: Record<string, string> };
  } catch (err) {
    return res.status(400).json({ error: "Invalid webhook signature" });
  }

  const { type, data } = evt;

  if (type === "user.created") {
    await prisma.user.create({
      data: {
        clerkId: data.id,
        username: `${data.first_name} ${data.last_name}`,
        profilePictureUrl: "i1.jpg",
        // profilePictureUrl: data.image_url || "i1.jpg",
        teamId: 1,
      },
    });
  }

  res.status(200).json({ received: true });
};
