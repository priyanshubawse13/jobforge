import User from "../models/User";
import Job from "../models/Job";
import Application from "../models/Application";

describe("Models", () => {
  it("User schema has all fields", () => {
    expect(User.schema.path("email")).toBeDefined();
    expect(User.schema.path("visa.status")).toBeDefined();
    expect(User.schema.path("preferences.autoApplyThreshold")).toBeDefined();
  });
  it("Job schema has sponsorship field", () => {
    expect(Job.schema.path("sponsorship")).toBeDefined();
    expect(Job.schema.path("h1bHistory")).toBeDefined();
  });
  it("Application schema has autoApplied field", () => {
    expect(Application.schema.path("autoApplied")).toBeDefined();
    expect(Application.schema.path("interviewDate")).toBeDefined();
  });
});
