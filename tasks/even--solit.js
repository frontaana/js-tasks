// Задача: Получить из массива последовательность значений кратных 2

const arr1 = [1, 2, 5, 6, 7, 8, 10, 100, 1000, 14, 15, 17];

function getEvenArr(arr) {
    return arr.filter(el => el % 2 === 0);
}

const newArr1 = getEvenArr(arr1);
