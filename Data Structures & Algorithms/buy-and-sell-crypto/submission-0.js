class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let ans = []

        for (let i = 0; i < prices.length; i++) {
            for (let j = i + 1; j < prices.length; j++) {
                let wet = prices[j] - prices[i]
                ans.push(wet)
            }
        }
        let maxProfit = 0;

        for (let i = 0; i < ans.length; i++) {
            if (ans[i] > maxProfit) {
                maxProfit = ans[i];
            }
        }
        return maxProfit
    }
    
}
