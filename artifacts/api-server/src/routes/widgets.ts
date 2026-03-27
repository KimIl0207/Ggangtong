import { Router, type IRouter } from "express";
import { db, widgetsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  CreateWidgetBody,
  UpdateWidgetBody,
  UpdateWidgetParams,
  DeleteWidgetParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/widgets", async (_req, res) => {
  const widgets = await db.select().from(widgetsTable);
  res.json(widgets);
});

router.post("/widgets", async (req, res) => {
  const body = CreateWidgetBody.parse(req.body);
  const [widget] = await db
    .insert(widgetsTable)
    .values(body)
    .returning();
  res.status(201).json(widget);
});

router.put("/widgets/:id", async (req, res) => {
  const { id } = UpdateWidgetParams.parse(req.params);
  const body = UpdateWidgetBody.parse(req.body);
  const [widget] = await db
    .update(widgetsTable)
    .set(body)
    .where(eq(widgetsTable.id, id))
    .returning();
  if (!widget) {
    res.status(404).json({ error: "Widget not found" });
    return;
  }
  res.json(widget);
});

router.delete("/widgets/:id", async (req, res) => {
  const { id } = DeleteWidgetParams.parse(req.params);
  await db.delete(widgetsTable).where(eq(widgetsTable.id, id));
  res.status(204).send();
});

export default router;
