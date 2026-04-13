import GameSavingLoader from "../app";
import read from "../reader";
import json from "../parser";

jest.mock("../reader");
jest.mock("../parser");

const mockBuffer = new ArrayBuffer(10);
const mockJsonString = "{\"id\":9,\"created\":1546300800,\"userInfo\":{\"id\":1,\"name\":\"Hitman\",\"level\":10,\"points\":2000}}";
const expectedSaving = {
  id: 9,
  created: 1546300800,
  userInfo: {
    id: 1,
    name: "Hitman",
    level: 10,
    points: 2000,
  },
};

beforeEach(() => {
  jest.resetAllMocks();
});

test("load should return correct GameSaving object", async () => {
  read.mockResolvedValue(mockBuffer);
  json.mockResolvedValue(mockJsonString);

  const saving = await GameSavingLoader.load();

  expect(read).toHaveBeenCalledTimes(1);
  expect(json).toHaveBeenCalledWith(mockBuffer);
  expect(saving).toEqual(expectedSaving);
});

test("load should propagate errors from read", async () => {
  const error = new Error("Read failed");
  read.mockRejectedValue(error);

  await expect(GameSavingLoader.load()).rejects.toThrow("Read failed");
  expect(json).not.toHaveBeenCalled();
});

test("load should propagate errors from json", async () => {
  read.mockResolvedValue(mockBuffer);
  const error = new Error("JSON parse error");
  json.mockRejectedValue(error);

  await expect(GameSavingLoader.load()).rejects.toThrow("JSON parse error");
});
