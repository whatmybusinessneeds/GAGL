import { Router, type IRouter } from "express";
import healthRouter from "./health";
import storageRouter from "./storage";
import projectsRouter from "./projects";
import partnersRouter from "./partners";
import articlesRouter from "./articles";
import clientProjectsRouter from "./clientProjects";
import portalRouter from "./portal";
import adminRouter from "./admin";
import jobsRouter from "./jobs";
import contactRouter from "./contact";

const router: IRouter = Router();

router.use(healthRouter);
router.use(storageRouter);
router.use(projectsRouter);
router.use(partnersRouter);
router.use(articlesRouter);
router.use(clientProjectsRouter);
router.use(portalRouter);
router.use(adminRouter);
router.use(jobsRouter);
router.use(contactRouter);

export default router;
