/** @jest-environment node */
import { GET } from "../app/api/health/route";

describe("GET /api/health", () => {
  it("returns 200 with ok status", async () => {
    const res = await GET();
    expect(res.status).toBe(200);

    const body = await res.json();
    expect(body.status).toBe("ok");
    expect(typeof body.timestamp).toBe("string");
    expect(new Date(body.timestamp).getTime()).not.toBeNaN();
  });
});
