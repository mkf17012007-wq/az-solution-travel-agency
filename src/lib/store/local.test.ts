import { beforeEach, describe, expect, it, vi } from "vitest";

const fsMock = vi.hoisted(() => ({
  readFile: vi.fn(),
  mkdir: vi.fn(),
  writeFile: vi.fn()
}));

vi.mock("node:fs", () => ({ promises: fsMock }));

async function loadDriver() {
  vi.resetModules();
  const mod = await import("@/lib/store/local");
  return mod.localStoreDriver;
}

beforeEach(() => {
  fsMock.readFile.mockReset();
  fsMock.mkdir.mockReset();
  fsMock.writeFile.mockReset();
  fsMock.mkdir.mockResolvedValue(undefined);
  fsMock.writeFile.mockResolvedValue(undefined);
});

describe("localStoreDriver", () => {
  it("retourne un store vide quand le fichier est absent", async () => {
    fsMock.readFile.mockRejectedValue(new Error("ENOENT"));
    const driver = await loadDriver();
    const total = await driver.withRead((store) => store.pageViews.total);
    expect(total).toBe(0);
  });

  it("lit et normalise un fichier existant", async () => {
    fsMock.readFile.mockResolvedValue(
      JSON.stringify({ pageViews: { total: 3 } })
    );
    const driver = await loadDriver();
    const store = await driver.withRead((data) => data);
    expect(store.pageViews.total).toBe(3);
    expect(store.inquiries).toEqual([]);
  });

  it("applique et persiste une transaction sur disque", async () => {
    fsMock.readFile.mockRejectedValue(new Error("ENOENT"));
    const driver = await loadDriver();
    const total = await driver.withTransaction((store) => {
      store.pageViews.total += 5;
      return store.pageViews.total;
    });

    expect(total).toBe(5);
    expect(fsMock.writeFile).toHaveBeenCalledOnce();
    const content = fsMock.writeFile.mock.calls[0][1];
    expect(JSON.parse(String(content)).pageViews.total).toBe(5);
  });

  it("conserve la valeur en mémoire si l'écriture échoue", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    fsMock.readFile.mockRejectedValue(new Error("ENOENT"));
    fsMock.writeFile.mockRejectedValue(new Error("disk full"));
    const driver = await loadDriver();

    await driver.withTransaction((store) => {
      store.pageViews.total = 9;
    });
    const total = await driver.withRead((store) => store.pageViews.total);

    expect(total).toBe(9);
    warn.mockRestore();
  });
});
