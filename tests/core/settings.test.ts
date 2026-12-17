import { describe, it, expect } from "vitest";
import {
  DEFAULT_SETTINGS,
  SUPPORTED_LANGUAGES,
  normalizeSettings,
} from "../../src/core/settings";

describe("normalizeSettings", () => {
  it("null / 非对象输入返回默认值", () => {
    expect(normalizeSettings(null)).toEqual(DEFAULT_SETTINGS);
    expect(normalizeSettings(undefined)).toEqual(DEFAULT_SETTINGS);
    expect(normalizeSettings("x")).toEqual(DEFAULT_SETTINGS);
    expect(normalizeSettings([1, 2])).toEqual(DEFAULT_SETTINGS);
  });

  it("音量钳制到 [0, 1]", () => {
    expect(normalizeSettings({ masterVolume: 5 }).masterVolume).toBe(1);
    expect(normalizeSettings({ masterVolume: -2 }).masterVolume).toBe(0);
    expect(normalizeSettings({ masterVolume: 0.42 }).masterVolume).toBe(0.42);
  });

  it("非法音量回退默认", () => {
    expect(normalizeSettings({ sfxVolume: "loud" }).sfxVolume).toBe(
      DEFAULT_SETTINGS.sfxVolume,
    );
    expect(normalizeSettings({ sfxVolume: Number.NaN }).sfxVolume).toBe(
      DEFAULT_SETTINGS.sfxVolume,
    );
  });

  it("muted 必须是布尔值", () => {
    expect(normalizeSettings({ muted: true }).muted).toBe(true);
    expect(normalizeSettings({ muted: "yes" }).muted).toBe(DEFAULT_SETTINGS.muted);
  });

  it("语言白名单校验", () => {
    expect(normalizeSettings({ language: "en" }).language).toBe("en");
    expect(normalizeSettings({ language: "fr" }).language).toBe(
      DEFAULT_SETTINGS.language,
    );
    expect(SUPPORTED_LANGUAGES).toContain("zh-CN");
  });

  it("部分字段覆盖 + 其余保持默认", () => {
    expect(normalizeSettings({ muted: true })).toEqual({
      ...DEFAULT_SETTINGS,
      muted: true,
    });
  });
});
