import { beforeAll, describe, expect, test, vitest } from "vitest";
import { ADDON_ID, BRANCH_SWITCHER_ID, PARAM_KEY } from "./constants";

const addons = vitest.hoisted(() => ({
  register: vitest.fn(),
  add: vitest.fn(),
}));
vitest.mock("storybook/manager-api", () => ({
  addons,
  types: { TOOL: "TOOL" },
}));

describe("manager", () => {
  let registerArgs: unknown[];

  beforeAll(async () => {
    await import("./manager");
    registerArgs = addons.register.mock.calls[0];
  });

  test("should register the addon", () => {
    expect(registerArgs).toEqual([ADDON_ID, expect.any(Function)]);
  });

  test("should add a tool", () => {
    (registerArgs[1] as (api: null) => void)(null);
    expect(addons.add).toHaveBeenCalledWith(BRANCH_SWITCHER_ID, {
      title: "Branches",
      type: "TOOL",
      match: expect.any(Function),
      render: expect.any(Function),
      paramKey: PARAM_KEY,
    });
  });
});
