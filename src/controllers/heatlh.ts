import { Router } from "express";

export const healthRouter: Router = Router()

healthRouter.get('/health', (req, res) => {
  res.send({message: 'ok'})
})