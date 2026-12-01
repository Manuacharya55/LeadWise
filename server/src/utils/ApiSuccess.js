export class ApiSuccess {
  constructor(statusCode, data, message = "Success") {
    this.statusCode = statusCode;
    this.data = data;
    this.message = message;
    this.success = true;
  }

  send(res) {
    return res.status(this.statusCode).json({
      success: this.success,
      message: this.message,
      data: this.data,
    });
  }

  static ok(res, data, message) {
    return new ApiSuccess(200, data, message).send(res);
  }

  static created(res, data, message = "Created") {
    return new ApiSuccess(201, data, message).send(res);
  }

  static noContent(res) {
    return res.status(204).send();
  }
}
