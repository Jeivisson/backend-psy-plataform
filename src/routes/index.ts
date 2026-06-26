import Router from "express";
import { PsychologistController } from "../controllers/psychologist.controller.js";

const psychologistController = new PsychologistController();
const psychologistRouter = Router();

psychologistRouter.get("/psy", psychologistController.findAll);

export default psychologistRouter;
