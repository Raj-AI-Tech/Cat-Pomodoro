export function createCompletionGuard() {
  let completed = false;

  return {
    tryComplete() {
      if (completed) return false;
      completed = true;
      return true;
    },
    reset() {
      completed = false;
    },
  };
}
