class ArrayController {
    async processArray(req, res) {
        try {
            const inputArray = req.body.data; // <-- changed from 'array' to 'data'
            if (!Array.isArray(inputArray)) {
                return res.status(400).json({ error: 'Input must be an array' });
            }

            const { ArrayService } = require('../services/arrayService');
            const arrayService = new ArrayService();

            const evenNumbers = arrayService.filterEvenNumbers(inputArray);
            const oddNumbers = arrayService.filterOddNumbers(inputArray);
            const alphabets = arrayService.extractAlphabets(inputArray);
            const specialCharacters = arrayService.extractSpecialCharacters(inputArray);
            const sum = arrayService.calculateSum(inputArray);
            const concatenatedString = arrayService.generateConcatenatedString(inputArray);

            return res.json({
                evenNumbers,
                oddNumbers,
                alphabets,
                specialCharacters,
                sum,
                concatenatedString
            });
        } catch (error) {
            return res.status(500).json({ error: 'An error occurred while processing the array' });
        }
    }
}

module.exports = ArrayController;