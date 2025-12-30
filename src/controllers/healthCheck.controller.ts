import type { Request, RequestHandler, Response } from "express";

import { ServiceResponse } from "@/models";

class HealthCheckController {
	public check: RequestHandler = (_req: Request, res: Response) => {
		const serviceResponse = ServiceResponse.success("Service is healthy", null);
		res.status(serviceResponse.statusCode).send(serviceResponse);
	};
}

export const healthCheckController = new HealthCheckController();
