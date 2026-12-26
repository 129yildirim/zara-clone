import type { Response } from 'express';
import type { ApiResponse } from '../../../app/types/api';

export function sendSuccess<T>(res: Response, data: T, message?: string, status = 200): void {
  const payload: ApiResponse<T> = {
    success: true,
    data,
    ...(message ? { message } : {}),
    timestamp: new Date().toISOString(),
  };
  res.status(status).json(payload);
}

export function sendError(res: Response, status: number, message: string): void {
  res.status(status).json({
    success: false,
    data: null,
    message,
    timestamp: new Date().toISOString(),
  });
}
