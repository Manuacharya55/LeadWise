export class ApiError extends Error {
  statusCode: number;
  errors: unknown[];
  success: boolean;
  data: unknown;

  constructor(statusCode: number, message: string, errors: unknown[] = [], stack = "") {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
    this.success = false;
    this.data = null;

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export class BadRequestError extends ApiError {
  constructor(message = "Bad Request", errors: unknown[] = []) {
    super(400, message, errors);
  }
}

export class ValidationError extends ApiError {
  constructor(message = "Validation failed", errors: unknown[] = []) {
    super(422, message, errors);
  }
}

export class UnauthorizedError extends ApiError {
  constructor(message = "Unauthorized", errors: unknown[] = []) {
    super(401, message, errors);
  }
}

export class ForbiddenError extends ApiError {
  constructor(message = "Forbidden", errors: unknown[] = []) {
    super(403, message, errors);
  }
}

export class NotFoundError extends ApiError {
  constructor(message = "Resource not found", errors: unknown[] = []) {
    super(404, message, errors);
  }
}

export class ConflictError extends ApiError {
  constructor(message = "Conflict", errors: unknown[] = []) {
    super(409, message, errors);
  }
}

export class TooManyRequestsError extends ApiError {
  constructor(message = "Too many requests", errors: unknown[] = []) {
    super(429, message, errors);
  }
}

export class InternalServerError extends ApiError {
  constructor(message = "Internal server error", errors: unknown[] = []) {
    super(500, message, errors);
  }
}

export class ServiceUnavailableError extends ApiError {
  constructor(message = "Service unavailable", errors: unknown[] = []) {
    super(503, message, errors);
  }
}
