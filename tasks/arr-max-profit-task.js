// Нужно купить акцию в один день и продать в последующий, чтобы разница цен была максимальной

// Дан массив цен
// [130, 100, 90, 95, 97, 80, 85, 100, 95, 81, 125, 70]
// { profit: 45, buyProfit: 80, sellPrice: 125 }

const prices = [130, 100, 90, 95, 97, 80, 85, 100, 95, 81, 125, 70];

function findBestTransaction(prices) {
    let maxProfit = 0;
    let buyPrice = prices[0];
    let sellPrice = prices[1];

    let minPrice = prices[0];

    for (let i = 1; i < prices.length; i++) {
        const currentPrice = prices[i];

        const currentProfit = currentPrice - buyPrice;

        if (currentProfit > maxProfit) {
            maxProfit = currentProfit;
            sellPrice = currentPrice;
            buyPrice = minPrice;
        }

        if (currentPrice < minPrice) {
            minPrice = currentPrice;
        }
    }

    return { maxProfit, buyPrice, sellPrice };
}

console.log(findBestTransaction(prices))