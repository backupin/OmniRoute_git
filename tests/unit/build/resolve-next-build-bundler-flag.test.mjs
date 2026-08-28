import { test } from "node:test";
import assert from "node:assert/strict";

import {
  resolveNextBuildBundlerFlag,
  resolveNextBuildEnv,
} from "../../../scripts/build/build-next-isolated.mjs";

test("resolveNextBuildBundlerFlag returns --turbopack by default", () => {
  const flag = resolveNextBuildBundlerFlag({});
  assert.equal(flag, "--turbopack");
});

test("resolveNextBuildBundlerFlag returns --webpack when OMNIROUTE_USE_TURBOPACK is '0'", () => {
  const flag = resolveNextBuildBundlerFlag({ OMNIROUTE_USE_TURBOPACK: "0" });
  assert.equal(flag, "--webpack");
});

test("resolveNextBuildBundlerFlag returns --turbopack when OMNIROUTE_USE_TURBOPACK is '1'", () => {
  const flag = resolveNextBuildBundlerFlag({ OMNIROUTE_USE_TURBOPACK: "1" });
  assert.equal(flag, "--turbopack");
});

test("resolveNextBuildEnv defaults CIRCLE_NODE_TOTAL to 2", () => {
  const env = resolveNextBuildEnv({});
  assert.equal(env.CIRCLE_NODE_TOTAL, "2");
  assert.equal(env.OMNIROUTE_BUILDING, "1");
});

test("resolveNextBuildEnv preserves existing CIRCLE_NODE_TOTAL or OMNIROUTE_BUILD_WORKERS", () => {
  assert.equal(resolveNextBuildEnv({ CIRCLE_NODE_TOTAL: "4" }).CIRCLE_NODE_TOTAL, "4");
  assert.equal(resolveNextBuildEnv({ OMNIROUTE_BUILD_WORKERS: "8" }).CIRCLE_NODE_TOTAL, "8");
});