'use strict';

function calcTip(price) {
    const tip = (price <= 300 && price >= 50 ? price * 0.15 : price * 0.2);
    return tip;
}

function calcAverage(array) {
    let summ = 0;
    array.forEach((value) => {
        summ += value;
    });
    return summ / array.length;
}

console.log(calcTip(100));

const bills = [22, 295, 176, 440, 37, 105, 10, 1100, 86, 52];

const tips = [];
const totals = [];

bills.forEach((value, index) => {
    tips.push(calcTip(value));
    totals.push(bills[index] + tips[index]);
});

console.log(calcAverage(totals));