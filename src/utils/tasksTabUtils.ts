// src/utils/tasksTabUtils.ts
export const mapStatusToApi = (status: string): string => {
  switch (status) {
    case 'in-progress': return 'IN_PROGRESS';
    case 'done': return 'COMPLETED';
    default: return 'TODO';
  }
};

export const mapStatusFromApi = (status: string): string => {
  switch (status) {
    case 'IN_PROGRESS':
    case 'IN_PROGRESS_BY_CLIENT':
    case 'IN_REVIEW':
    case 'TO_BE_TESTED':
    case 'TO_BE_TESTED_BY_CLIENT': return 'in-progress';
    case 'DONE':
    case 'COMPLETED':
    case 'CLOSED': return 'done';
    default: return 'todo';
  }
};

export type ViewMode = 'table' | 'board' | 'cards';
