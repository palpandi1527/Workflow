import { create } from "zustand";

export const useWorkflowStore = create((set) => ({
  workflows: [],
  selectedWorkflow: null,
  setWorkflows: (workflows) => set({ workflows }),
  setSelectedWorkflow: (selectedWorkflow) => set({ selectedWorkflow })
}));
