import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';
import type { Response } from 'express';

@Catch()
export class HttpErrorFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();
    const status = exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
    const body = exception instanceof HttpException ? exception.getResponse() : 'Error interno del servidor.';
    const message = typeof body === 'object' && body && 'message' in body ? (body as { message: unknown }).message : body;
    const error = status === HttpStatus.BAD_REQUEST ? 'VALIDATION_ERROR' : status === HttpStatus.UNAUTHORIZED ? 'AUTH_ERROR' : 'REQUEST_ERROR';

    response.status(status).json({
      error,
      message,
      requestId: response.req.headers['x-request-id'] ?? null,
      statusCode: status
    });
  }
}
