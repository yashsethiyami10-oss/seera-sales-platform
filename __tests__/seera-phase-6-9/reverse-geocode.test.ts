import { describe, expect, it } from "vitest";
import { mergePlaces, parseGoogle, parseNominatim, reverseGeocode } from "@/lib/sales-distribution/reverse-geocode";

describe("GPS → place details for address auto-fill", () => {
  it("reads a small village from OpenStreetMap", () => {
    const p = parseNominatim({ address: { hamlet: "Bhojla", village: "Babina Khurd", county: "Babina", state_district: "Jhansi", state: "Uttar Pradesh", postcode: "284 401" } });
    expect(p).toMatchObject({ village: "Babina Khurd", district: "Jhansi", state: "Uttar Pradesh", pincode: "284401", city: null });
    expect(p?.formatted).toBe("Bhojla, Babina Khurd, Jhansi, Uttar Pradesh – 284401");
  });

  it("reads landmark, locality and city in a town", () => {
    const p = parseNominatim({ name: "Sipri Bazar Chowk", address: { shop: "Gupta General Store", suburb: "Sipri Bazar", city: "Jhansi", state_district: "Jhansi", state: "Uttar Pradesh", postcode: "284003" } });
    expect(p).toMatchObject({ landmark: "Gupta General Store", locality: "Sipri Bazar", city: "Jhansi", pincode: "284003" });
    expect(p?.formatted).toBe("Gupta General Store, Sipri Bazar, Jhansi, Uttar Pradesh – 284003");
  });

  it("inside a town never shows the neighbouring village OpenStreetMap also reports", () => {
    const p = parseNominatim({ address: { house_number: "12", road: "Station Road", village: "Pas Wala Gaon", town: "Koshiyhal", state_district: "Udaipur", state: "Rajasthan", postcode: "313001" } });
    expect(p).toMatchObject({ street: "12 Station Road", town: "Koshiyhal", village: null });
    expect(p?.formatted).toBe("12 Station Road, Koshiyhal, Udaipur, Rajasthan – 313001");
    expect(p?.formatted).not.toContain("Pas Wala Gaon");
  });

  it("uses Google's exact formatted address, but not a bare plus code", () => {
    const exact = parseGoogle({ status: "OK", results: [{ formatted_address: "Shop 4, Sadar Bazar, Koshiyhal, Rajasthan 313001, India", address_components: [
      { long_name: "Koshiyhal", types: ["locality"] },
      { long_name: "Rajasthan", types: ["administrative_area_level_1"] },
    ] }] });
    expect(exact?.formatted).toBe("Shop 4, Sadar Bazar, Koshiyhal, Rajasthan 313001");
    const plus = parseGoogle({ status: "OK", results: [{ formatted_address: "7JQ8+2X Koshiyhal, Rajasthan, India", types: ["plus_code"], address_components: [
      { long_name: "Koshiyhal", types: ["locality"] },
      { long_name: "Rajasthan", types: ["administrative_area_level_1"] },
    ] }] });
    expect(plus?.formatted).toBe("Koshiyhal, Rajasthan");
  });

  it("reads Google results when a key is configured", () => {
    const p = parseGoogle({ status: "OK", results: [{ formatted_address: "x", address_components: [
      { long_name: "Elite Chauraha", types: ["point_of_interest", "establishment"] },
      { long_name: "Civil Lines", types: ["sublocality_level_1", "sublocality"] },
      { long_name: "Jhansi", types: ["locality"] },
      { long_name: "Jhansi", types: ["administrative_area_level_3"] },
      { long_name: "Uttar Pradesh", types: ["administrative_area_level_1"] },
      { long_name: "284001", types: ["postal_code"] },
    ] }] });
    expect(p).toMatchObject({ landmark: "Elite Chauraha", locality: "Civil Lines", city: "Jhansi", state: "Uttar Pradesh", pincode: "284001", provider: "google" });
  });

  it("returns null for no result and never calls out for invalid coordinates", async () => {
    expect(parseGoogle({ status: "ZERO_RESULTS", results: [] })).toBeNull();
    expect(parseNominatim({})).toBeNull();
    let called = false;
    expect(await reverseGeocode(200, 78, (async () => { called = true; return new Response("{}"); }) as typeof fetch)).toBeNull();
    expect(called).toBe(false);
  });

  it("uses OpenStreetMap without a key and caches the same spot", async () => {
    delete process.env.GOOGLE_MAPS_API_KEY;
    let calls = 0;
    const fetcher = (async (url: string) => {
      calls++;
      expect(String(url)).toContain("nominatim.openstreetmap.org");
      return new Response(JSON.stringify({ address: { village: "Rajapur", state: "Uttar Pradesh", postcode: "284001" } }));
    }) as unknown as typeof fetch;
    const a = await reverseGeocode(25.41234, 78.61234, fetcher);
    const b = await reverseGeocode(25.41231, 78.61232, fetcher);
    expect(a?.village).toBe("Rajapur");
    expect(b).toEqual(a);
    expect(calls).toBe(1);
  });

  it("inside a town keeps the town from OpenStreetMap, not the neighbouring village Google names (Nathdwara, 16 Dec)", () => {
    const google = parseGoogle({ status: "OK", results: [{ formatted_address: "Pas Ka Gaon, Rajasthan 313301, India", address_components: [
      { long_name: "Main Bazar", types: ["route"] },
      { long_name: "Pas Ka Gaon", types: ["locality"] },
      { long_name: "Rajsamand", types: ["administrative_area_level_3"] },
      { long_name: "Rajasthan", types: ["administrative_area_level_1"] },
    ] }] });
    const osm = parseNominatim({ address: { town: "Nathdwara", county: "Nathdwara Tehsil", state_district: "Rajsamand", state: "Rajasthan", postcode: "313301" } });
    const p = mergePlaces(google, osm);
    expect(p).toMatchObject({ town: "Nathdwara", street: "Main Bazar", district: "Rajsamand", pincode: "313301" });
    expect(p?.formatted).toBe("Main Bazar, Nathdwara, Rajsamand, Rajasthan – 313301");
    expect(p?.formatted).not.toContain("Pas Ka Gaon");
    expect(mergePlaces(null, osm)).toBe(osm);
    expect(mergePlaces(google, null)).toBe(google);
  });
});
