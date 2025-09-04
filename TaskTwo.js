class TaskManager {
  constructor(maxConcurrentTasks) {
    this.tasks = new Map();
    this.queue = [];
    this.runningTasks = new Set();
    this.maxConcurrentTasks = maxConcurrentTasks;
    this.nextTaskId = 0;
  }
  addTask(task, priority, dependencies = [], timeout = null) {
    const newTask = {
      id,
      task,
      priority,
      dependencies,
      timeout,
      status: "pending",
      result: null,
      error: null,
      promise: null,
    };
    this.tasks.set(newTask.id, newTask);
    return id;
  }
}
