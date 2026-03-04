import { Request, Response } from "express";
import { prisma } from "../../lib/prisma";

export const getTasks = async (req: Request, res: Response): Promise<void> => {
  const { projectId } = req.query;

  if (!projectId) {
    res.status(400).json({ message: "Project ID is required." });
    return;
  }

  const tasks = await prisma.task.findMany({
    where: {
      projectId: Number(projectId),
    },
    include: {
      author: true,
      assignee: true,
      attachments: true,
      comments: true,
    },
  });

  res.status(200).json(tasks);
};

export const createTask = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const {
    title,
    description,
    status,
    priority,
    tags,
    startDate,
    dueDate,
    points,
    projectId,
    authorUserId,
    assignedUserId,
  } = req.body;

  if (!title || !projectId || !authorUserId) {
    res
      .status(400)
      .json({ message: "Title, Project ID and Author User ID are required." });
    return;
  }

  const task = await prisma.task.create({
    data: {
      title,
      description,
      status,
      priority,
      tags,
      startDate,
      dueDate,
      points,
      projectId,
      authorUserId,
      assignedUserId,
    },
  });

  res.status(201).json(task);
};

export const updateTaskStatus = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { taskId } = req.params;
  const { status } = req.body;

  if (!taskId || !status) {
    res.status(400).json({ message: "Task ID and Status are required." });
    return;
  }

  const task = await prisma.task.update({
    where: {
      id: Number(taskId),
    },
    data: {
      status,
    },
  });

  res.status(200).json(task);
};

export const getUserTasks = async (req: Request, res: Response) => {
  const { userId } = req.params;

  const tasks = await prisma.task.findMany({
    where: {
      OR: [
        {
          authorUserId: Number(userId),
        },
        {
          assignedUserId: Number(userId),
        },
      ],
    },
    include: {
      author: true,
      assignee: true,
    },
  });

  res.status(200).json(tasks);
};
