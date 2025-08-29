export const formatUserId = (userId) => {
    return `User ID: ${userId}`;
};

export const sanitizeInput = (input) => {
    return input.replace(/[^a-zA-Z0-9\s]/g, '');
};

export const isEven = (num) => {
    return num % 2 === 0;
};

export const isOdd = (num) => {
    return num % 2 !== 0;
};

export const isAlphabet = (char) => {
    return /^[a-zA-Z]$/.test(char);
};

export const isSpecialCharacter = (char) => {
    return /[^a-zA-Z0-9]/.test(char);
};