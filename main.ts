import { Notice, Plugin } from "obsidian";
import { reportText, SCANNERS } from "../../src/scanners";
export default class FreeScoutPlugin extends Plugin {
  onload(): void {
    const scanner = SCANNERS["heading-scout"];
    this.addCommand({ id: "scan-heading-scout", name: scanner.command, callback: () => new Notice(reportText("heading-scout", scanner.run(this.app)), 12000) });
  }
}