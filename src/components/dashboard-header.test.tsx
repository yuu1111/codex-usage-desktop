// @vitest-environment jsdom

import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import i18n from "@/i18n";
import { DashboardHeader } from "./dashboard-header";

afterEach(async () => {
  await i18n.changeLanguage("en");
});

describe("DashboardHeader", () => {
  it("keeps Japanese navigation labels on one line", async () => {
    await i18n.changeLanguage("ja");

    render(
      <DashboardHeader
        view="settings"
        onViewChange={vi.fn()}
        updateInfo={null}
        isUpdateDismissed={false}
        updateInstallStatus="idle"
        updateProgress={{ downloaded: 0, total: null, percent: null, finished: false }}
        onUpgrade={vi.fn()}
        onRefresh={vi.fn()}
        isRefreshing={false}
        isBusy={false}
        overview={null}
        scanMessage=""
        lastRescanDurationMs={null}
      />,
    );

    for (const tab of screen.getAllByRole("tab")) {
      expect(tab).toHaveClass("whitespace-nowrap");
    }
  });
});
