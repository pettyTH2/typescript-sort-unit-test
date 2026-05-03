export function merge(
    collection_1: number[],
    collection_2: number[],
    collection_3: number[]
): number[] {
    const reverseCollection_3 = reverseArray(collection_3);

    const mergedTwoCol = mergeAscending(collection_1, collection_2);
    return mergeAscending(mergedTwoCol, reverseCollection_3);
}

function reverseArray(array: number[]): number[] {
    const reversedArray: number[] = [];
    for (let i = array.length - 1; i >= 0; i--) {
        reversedArray.push(array[i]);
    }
    return reversedArray;
}

function mergeAscending(
    arr_1: number[],
    arr_2: number[],
): number[] {
    const mergedArray: number[] = [];
    let i = 0, j = 0;

    while (i < arr_1.length && j < arr_2.length) {
        if (arr_1[i] < arr_2[j]) {
            mergedArray.push(arr_1[i]);
            i++;
        } else {
            mergedArray.push(arr_2[j]);
            j++;
        }
    }
    while (i < arr_1.length) {
        mergedArray.push(arr_1[i]);
        i++;
    }
    while (j < arr_2.length) {
        mergedArray.push(arr_2[j]);
        j++;
    }
    return mergedArray;
}