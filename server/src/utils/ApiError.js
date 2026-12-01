export class ApiError extends Error {
  constructor(statusCode, message, errors = [], stack = "") {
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
  constructor(message = "Bad Request", errors = []) {
    super(400, message, errors);
  }
}

export class ValidationError extends ApiError {
  constructor(message = "Validation failed", errors = []) {
    super(422, message, errors);
  }
}

export class UnauthorizedError extends ApiError {
  constructor(message = "Unauthorized", errors = []) {
    super(401, message, errors);
  }
}

export class ForbiddenError extends ApiError {
  constructor(message = "Forbidden", errors = []) {
    super(403, message, errors);
  }
}

export class NotFoundError extends ApiError {
  constructor(message = "Resource not found", errors = []) {
    super(404, message, errors);
  }
}

export class ConflictError extends ApiError {
  constructor(message = "Conflict", errors = []) {
    super(409, message, errors);
  }
}

export class TooManyRequestsError extends ApiError {
  constructor(message = "Too many requests", errors = []) {
    super(429, message, errors);
  }
}

export class InternalServerError extends ApiError {
  constructor(message = "Internal server error", errors = []) {
    super(500, message, errors);
  }
}

export class ServiceUnavailableError extends ApiError {
  constructor(message = "Service unavailable", errors = []) {
    super(503, message, errors);
  }
}
