import { describe, it, expect, beforeEach } from "vitest";
import { reducer } from "@/hooks/use-toast";

type Toast = { id: string; title?: string; open?: boolean };
type State = { toasts: Toast[] };

function makeToast(overrides: Partial<Toast> = {}): Toast {
  return { id: "1", title: "Hello", open: true, ...overrides };
}

describe("use-toast reducer", () => {
  let initialState: State;

  beforeEach(() => {
    initialState = { toasts: [] };
  });

  describe("ADD_TOAST", () => {
    it("adds a toast to an empty list", () => {
      const toast = makeToast();
      const next = reducer(initialState, { type: "ADD_TOAST", toast });

      expect(next.toasts).toHaveLength(1);
      expect(next.toasts[0]).toEqual(toast);
    });

    it("prepends new toasts", () => {
      const state: State = { toasts: [makeToast({ id: "1" })] };
      const next = reducer(state, {
        type: "ADD_TOAST",
        toast: makeToast({ id: "2", title: "Second" }),
      });

      expect(next.toasts[0].id).toBe("2");
    });

    it("enforces toast limit of 1", () => {
      const state: State = { toasts: [makeToast({ id: "1" })] };
      const next = reducer(state, {
        type: "ADD_TOAST",
        toast: makeToast({ id: "2" }),
      });

      expect(next.toasts).toHaveLength(1);
      expect(next.toasts[0].id).toBe("2");
    });
  });

  describe("UPDATE_TOAST", () => {
    it("updates the matching toast by id", () => {
      const state: State = { toasts: [makeToast({ id: "1", title: "Old" })] };
      const next = reducer(state, {
        type: "UPDATE_TOAST",
        toast: { id: "1", title: "New" },
      });

      expect(next.toasts[0].title).toBe("New");
    });

    it("does not affect other toasts", () => {
      const state: State = {
        toasts: [makeToast({ id: "1", title: "Keep" })],
      };
      const next = reducer(state, {
        type: "UPDATE_TOAST",
        toast: { id: "999", title: "Changed" },
      });

      expect(next.toasts[0].title).toBe("Keep");
    });
  });

  describe("DISMISS_TOAST", () => {
    it("sets open to false for a specific toast", () => {
      const state: State = {
        toasts: [makeToast({ id: "1", open: true })],
      };
      const next = reducer(state, { type: "DISMISS_TOAST", toastId: "1" });

      expect(next.toasts[0].open).toBe(false);
    });

    it("dismisses all toasts when no toastId is provided", () => {
      const state: State = {
        toasts: [makeToast({ id: "1", open: true })],
      };
      const next = reducer(state, { type: "DISMISS_TOAST" });

      expect(next.toasts.every((t) => t.open === false)).toBe(true);
    });
  });

  describe("REMOVE_TOAST", () => {
    it("removes a specific toast by id", () => {
      const state: State = { toasts: [makeToast({ id: "1" })] };
      const next = reducer(state, { type: "REMOVE_TOAST", toastId: "1" });

      expect(next.toasts).toHaveLength(0);
    });

    it("removes all toasts when no toastId is provided", () => {
      const state: State = { toasts: [makeToast({ id: "1" })] };
      const next = reducer(state, { type: "REMOVE_TOAST" });

      expect(next.toasts).toHaveLength(0);
    });

    it("leaves other toasts intact", () => {
      const state: State = {
        toasts: [makeToast({ id: "1" }), makeToast({ id: "2" })],
      };
      const next = reducer(state, { type: "REMOVE_TOAST", toastId: "1" });

      expect(next.toasts).toHaveLength(1);
      expect(next.toasts[0].id).toBe("2");
    });
  });
});
