class ArrayService {
    filterEvenNumbers(array) {
        return array.filter(item => typeof item === 'number' && item % 2 === 0);
    }

    filterOddNumbers(array) {
        return array.filter(item => typeof item === 'number' && item % 2 !== 0);
    }

    extractAlphabets(array) {
        return array.filter(item => typeof item === 'string' && /^[a-zA-Z]+$/.test(item));
    }

    extractSpecialCharacters(array) {
        return array.filter(item => typeof item === 'string' && /[^a-zA-Z0-9]/.test(item));
    }

    calculateSum(array) {
        return array.reduce((sum, item) => {
            if (typeof item === 'number') {
                return sum + item;
            }
            return sum;
        }, 0);
    }

    concatenateStrings(array) {
        return array.filter(item => typeof item === 'string').join('');
    }

    processArray(array) {
        return {
            evenNumbers: this.filterEvenNumbers(array),
            oddNumbers: this.filterOddNumbers(array),
            alphabets: this.extractAlphabets(array),
            specialCharacters: this.extractSpecialCharacters(array),
            sum: this.calculateSum(array),
            concatenatedString: this.concatenateStrings(array)
        };
    }
}

module.exports = ArrayService;