import Router from "express";
import { PsychologistController } from "../controllers/psychologist.controller.js";

const psychologistRoutes = Router();

const psychologistController = new PsychologistController();

psychologistRoutes.get("/", psychologistController.findAll);

export default psychologistRoutes;
