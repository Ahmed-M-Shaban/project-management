type User = {
  userId?: number;
  username: string;
  email: string;
  profilePictureUrl?: string;
  cognitoId?: string;
  teamId?: number;
};

type Project = {
  id: number;
  name: string;
  description?: string;
  startDate?: string;
  endDate?: string;
};

enum Status {
  ToDo = "To Do",
  WorkInProgress = "Work In Progress",
  UnderReview = "Under Review",
  Completed = "Completed",
}

enum Priority {
  Urgent = "Urgent",
  High = "High",
  Medium = "Medium",
  Low = "Low",
  Backlog = "Backlog",
}

type Task = {
  id: number;
  title: string;
  description?: string;
  status?: Status;
  priority?: Priority;
  tags?: string;
  startDate?: string;
  dueDate?: string;
  points?: number;
  projectId: number;
  authorUserId?: number;
  assignedUserId?: number;

  author?: User;
  assignee?: User;
  comments?: Comment[];
  attachments?: Attachment[];
};

type Comment = {
  id: number;
  text: string;
  taskId: number;
  userId: number;
};

type Attachment = {
  id: number;
  fileURL: string;
  fileName: string;
  taskId: number;
  uploadedById: number;
};

type SearchResults = {
  tasks?: Task[];
  projects?: Project[];
  users?: User[];
};

type Team = {
  id: number;
  teamName: string;
  projectManagerUserId?: number;
  productOwnerUsername?: string;
  projectManagerUsername: string;
};
