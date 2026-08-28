export const makeFarmer = (overrides = {}) => ({
  username: `test-${Date.now()}-${Math.random()}`,
  name: "test farmer",
  email: `test-${Date.now()}@example.com`,
  phone: "1234567890",
  address: "test_text",
  ...overrides,
});

export const makeFarm = (farmerId, overrides = {}) => ({
  farmer: farmerId,
  name: `Test Farm ${Date.now()}`,
  region: "South",
  farm_location: {
    type: "Point",
    coordinates: [-73.856077, 40.848447],
  },
  farm_size: 0,
  water_source: "Test",
  altitude: 0,
  ...overrides,
});

export const makeCrop = (farmId, overrides = {}) => ({
  farm: farmId,
  crop_type: "Test",
  variety: "Test",
  season: "Zaid",
  stage: "Planned",
  planted_on: new Date("2026-04-01"),
  expected_harvest: new Date("2026-10-01"),
  area_allocated: 0,
  irrigation_system: "Drip",
  fertilizer_used: 0,
  pesticide_used: 0,
  ...overrides,
});
export const makeSoil = (farmId, overrides = {}) => ({
  farm: farmId,
  soil_type: "Loamy",
  soil_moisture: 0,
  soil_ph: 0,
  nitrogen: 0,
  phosphorus: 0,
  potassium: 0,
  organic_carbon: 0,
  ...overrides,
});
