import { Router } from "express";
import { startQuiz, submitQuiz } from "../services/quizService.js";

const router = Router();

router.post("/start", async (req, res) => {
  try {
    const { category = "characters", numQuestions = 10 } = req.body;
    const quiz = await startQuiz(category, numQuestions);
    res.json(quiz);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to start quiz" });
  }
});

router.post("/:quizId/submit", async (req, res) => {
  try {
    const { quizId } = req.params;
    const { answers } = req.body;
    const result = await submitQuiz(quizId, answers);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to submit quiz" });
  }
});

export default router;
//  http://localhost:5173/