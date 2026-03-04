import { Request, Response } from "express";
import { prisma } from "../../lib/prisma";

export const getProjects = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const projects = await prisma.project.findMany();

  res.status(200).json(projects);
};

export const createProject = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { name, description, startDate, endDate } = req.body;

  const project = await prisma.project.create({
    data: {
      name,
      description,
      startDate: startDate,
      endDate: endDate,
    },
  });

  res.status(201).json(project);
};
