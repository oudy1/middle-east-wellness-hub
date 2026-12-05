import { describe, expect, it } from "vitest";
import { EVENTS, getEvent, isRegistrationOpen, eventPhase, postersFor } from "../events";

const event = getEvent("ottawa-takeover-2027-01-16");
describe("Ottawa networking event", () => {
  it("uses the exact supplied Zeffy registration address", () => {
    expect(event.registrationUrl).toBe("https://www.zeffy.com/en-CA/ticketing/ottawa-healthcare-networking-event");
  });
  it("runs January 16, 2027 from 5 to 8 PM EST", () => {
    expect(event.dateIso).toBe("2027-01-16");
    expect(event.startUtc).toBe("20270116T220000Z");
    expect(event.endUtc).toBe("20270117T010000Z");
  });
  it("uses the supplied Cello Events address", () => {
    expect(event.en.place).toBe("Cello Events, 2465 St. Laurent Blvd, Ottawa, ON");
  });
  it("is entered once with both supplied posters", () => {
    expect(EVENTS.filter(e => e.id === event.id)).toHaveLength(1);
    expect(postersFor(event, "en").map(p => p.key)).toEqual(["ottawa-takeover", "ottawa-night-shift"]);
  });
  it("closes registration after the Toronto event day without claiming it was held", () => {
    expect(isRegistrationOpen(event, new Date("2027-01-17T04:59:59Z"))).toBe(true);
    expect(isRegistrationOpen(event, new Date("2027-01-17T05:00:00Z"))).toBe(false);
    expect(eventPhase(event, new Date("2027-01-17T05:00:00Z"))).toBe("ended");
  });
});