import { request, response } from "express";
import PsychologistService from "../services/psychologist.service.js";

const psychologistService = new PsychologistService();

export class PsychologistController {
  async findAll(req = request, res = response) {
    try {
      const psychologists = await psychologistService.findAll();

      return res.status(200).json(psychologists);
    } catch (error) {
      console.error("Error fetching psychologists:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  }
}
