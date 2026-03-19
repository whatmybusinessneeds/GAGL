import { Router, type IRouter } from "express";
import healthRouter from "./health";
import storageRouter from "./storage";
import projectsRouter from "./projects";
import partnersRouter from "./partners";
import articlesRouter from "./articles";

const router: IRouter = Router();

router.use(healthRouter);
router.use(storageRouter);
router.use(projectsRouter);
router.use(partnersRouter);
router.use(articlesRouter);

export default router;
