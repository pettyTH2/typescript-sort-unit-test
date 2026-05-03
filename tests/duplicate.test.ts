import { merge } from "../merge";

function isAscending(arr: number[]): boolean {
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < arr[i - 1]) {
            return false;
        }
    }
    return true;
}

describe("merge function", () => {
    test("all collection have same values", () => {
        const collection_1 = [1, 1, 1];
        const collection_2 = [1, 1, 1];
        const collection_3 = [1, 1, 1];
        const merged = merge(collection_1, collection_2, collection_3);
        expect(merged).toEqual([1, 1, 1, 1, 1, 1, 1, 1, 1]);
        expect(isAscending(merged)).toBe(true);
    });

    test("duplicate values across collections", () => {
        const collection_1 = [1, 2, 3];
        const collection_2 = [3, 4, 5];
        const collection_3 = [7, 6, 5];
        const merged = merge(collection_1, collection_2, collection_3);
        expect(merged).toEqual([1, 2, 3, 3, 4, 5, 5, 6, 7]);
        expect(isAscending(merged)).toBe(true);
    });
});