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
    test("should merge three collections correctly", () => {
        const collection_1 = [1, 4, 7];
        const collection_2 = [2, 5, 8];
        const collection_3 = [9, 6, 3];
        const merged = merge(collection_1, collection_2, collection_3);
        expect(merged).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        expect(isAscending(merged)).toBe(true);
    });

    test("should handle empty collections", () => {
        const collection_1: number[] = [];
        const collection_2: number[] = [];
        const collection_3: number[] = [];
        const merged = merge(collection_1, collection_2, collection_3);
        expect(merged).toEqual([]);
    });

    test("contains all elements from the input collections", () => {
        const collection_1 = [1, 4, 7];
        const collection_2 = [2, 5, 8];
        const collection_3 = [9, 6, 3];
        const merged = merge(collection_1, collection_2, collection_3);
        expect(merged).toHaveLength(collection_1.length + collection_2.length + collection_3.length);
        expect(merged).toEqual(expect.arrayContaining([1, 2, 3, 4, 5, 6, 7, 8, 9]));
    });
});