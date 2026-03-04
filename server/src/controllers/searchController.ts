import { Request, Response } from "express";
import { prisma } from "../../lib/prisma";

export const search = async (req: Request, res: Response): Promise<void> => {
  const { query } = req.query;

  if (!query) {
    res.status(400).json({ message: "Query is required to make search." });
    return;
  }

  const tasks = await prisma.task.findMany({
    where: {
      OR: [
        {
          title: { contains: query as string },
        },
        { description: { contains: query as string } },
      ],
    },
  });

  const projects = await prisma.project.findMany({
    where: {
      OR: [
        {
          name: { contains: query as string },
        },
        { description: { contains: query as string } },
      ],
    },
  });

  const users = await prisma.user.findMany({
    where: {
      OR: [
        {
          username: { contains: query as string },
        },
      ],
    },
  });

  res.status(200).json({ tasks, projects, users });
};
