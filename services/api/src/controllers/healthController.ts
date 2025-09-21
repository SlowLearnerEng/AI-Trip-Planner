import { Request, Response } from 'express';

export const getHealth = (req: Request, res: Response) => {
  // In a real app, check DB, Firebase, Maps, etc.
  res.status(200).json({ status: 'ok' });
};
