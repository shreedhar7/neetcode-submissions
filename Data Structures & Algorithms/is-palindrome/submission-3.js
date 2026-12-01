class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let ans = s.replace(/[^a-zA-Z0-9]/g, "").toLowerCase()


        let first_half = ans.slice(0, ans.length / 2)
        let a = first_half.split("").reverse().join("")

        let second_half = ""
        if (ans.length % 2 == 0) {
            second_half = ans.slice((ans.length / 2), ans.lenght)
        } else {
            second_half = ans.slice((ans.length / 2)+1, ans.lenght)
        }



        if (a == second_half) {
            return true
        } else {
            return false
        }
    }
}
