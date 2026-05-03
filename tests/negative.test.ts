import { merge } from "../merge";

describe("merge function - negative tests", () => {
    test("all negative values", () => {
        const collection_1 = [-7, -4, -1];
        const collection_2 = [-8, -5, -2];
        const collection_3 = [-3, -6, -9];
        const merged = merge(collection_1, collection_2, collection_3);
        expect(merged).toEqual([-9, -8, -7, -6, -5, -4, -3, -2, -1]);
    });

    test("mixed negative and positive values", () => {
        const collection_1 = [-3, 0, 3];
        const collection_2 = [-4, 1, 4];
        const collection_3 = [5, 2, -5];
        const merged = merge(collection_1, collection_2, collection_3);
        expect(merged).toEqual([-5, -4, -3, 0, 1, 2, 3, 4, 5]);
    });
});