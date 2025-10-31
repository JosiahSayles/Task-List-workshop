import db from "../client.js";

export async function createTask(userId, title, done) {
  const sql = `
    INSERT INTO tasks 
    (user_id, title, done)
    VALUES
    ($1, $2, $3)
    RETURNING *
    `;
  const {
    rows: [task],
  } = await db.query(sql, [userId, title, done]);
  return task;
}

export async function getTasks() {
  const sql = `
  SELECT * 
  FROM tasks
  `;
  const { rows: tasks } = await db.query(sql);
  return tasks;
}

export async function getTasksById(id) {
  const sql = `
  SELECT * 
  FROM tasks
  WHERE id=$1
  `;
  const {
    rows: [task],
  } = await db.query(sql, [id]);
  return task;
}

export async function getTaskByUserId(id) {
  const sql = `
  SELECT * 
  FROM tasks
  WHERE user_id = $1 
  `;
  const { rows: tasks } = await db.query(sql, [id]);
  return tasks;
}

export async function updateTaskById(id, title, done) {
  const sql = `
  UPDATE tasks SET title=$2, done=$3 WHERE id=$1 RETURNING *
  `;
  const {
    rows: [task],
  } = await db.query(sql, [id, title, done]);
  return task;
}

export async function deleteTask(id) {
  const sql = `DELETE FROM tasks WHERE id=$1
   `;
  await db.query(sql, [id]);
}
