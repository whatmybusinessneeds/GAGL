import { Router, type IRouter, type Request, type Response } from "express";
import { Readable } from "stream";
import { ObjectStorageService, ObjectNotFoundError } from "../lib/objectStorage";
import { ObjectPermission } from "../lib/objectAcl";

const router: IRouter = Router();

router.post(
  "/storage/uploads/request-url",
  async (req: Request, res: Response) => {
    try {
      const { name, size, contentType } = req.body;
      if (!name || !contentType) {
        res.status(400).json({ error: "name and contentType are required" });
        return;
      }

      const service = new ObjectStorageService();
      const uploadURL = await service.getObjectEntityUploadURL();
      const objectPath = service.normalizeObjectEntityPath(uploadURL);

      await service.trySetObjectEntityAclPolicy(uploadURL, {
        ownerId: "admin",
        permissions: [ObjectPermission.READ, ObjectPermission.WRITE],
        accessGroups: [],
      });

      res.json({ uploadURL, objectPath });
    } catch (err) {
      console.error("Upload URL error:", err);
      res.status(500).json({ error: "Failed to generate upload URL" });
    }
  }
);

router.get(
  "/storage/objects/{*objectPath}",
  async (req: Request, res: Response) => {
    try {
      const objectPath = "/objects/" + (req.params as any).objectPath;
      const service = new ObjectStorageService();
      const file = await service.getObjectEntityFile(objectPath);
      const downloadResponse = await service.downloadObject(file, 3600);

      res.setHeader(
        "Content-Type",
        downloadResponse.headers.get("Content-Type") || "application/octet-stream"
      );

      const cacheControl = downloadResponse.headers.get("Cache-Control");
      if (cacheControl) {
        res.setHeader("Cache-Control", cacheControl);
      }

      if (downloadResponse.body) {
        const nodeReadable = Readable.fromWeb(downloadResponse.body as any);
        nodeReadable.pipe(res);
      } else {
        res.status(404).json({ error: "Object not found" });
      }
    } catch (err) {
      if (err instanceof ObjectNotFoundError) {
        res.status(404).json({ error: "Object not found" });
        return;
      }
      console.error("Object serve error:", err);
      res.status(500).json({ error: "Failed to serve object" });
    }
  }
);

router.get(
  "/storage/public-objects/{*filePath}",
  async (req: Request, res: Response) => {
    try {
      const filePath = (req.params as any).filePath;
      const service = new ObjectStorageService();
      const file = await service.searchPublicObject(filePath);

      if (!file) {
        res.status(404).json({ error: "Object not found" });
        return;
      }

      const downloadResponse = await service.downloadObject(file, 86400);

      res.setHeader(
        "Content-Type",
        downloadResponse.headers.get("Content-Type") || "application/octet-stream"
      );

      const cacheControl = downloadResponse.headers.get("Cache-Control");
      if (cacheControl) {
        res.setHeader("Cache-Control", cacheControl);
      }

      if (downloadResponse.body) {
        const nodeReadable = Readable.fromWeb(downloadResponse.body as any);
        nodeReadable.pipe(res);
      } else {
        res.status(404).json({ error: "Object not found" });
      }
    } catch (err) {
      console.error("Public object serve error:", err);
      res.status(500).json({ error: "Failed to serve object" });
    }
  }
);

export default router;
