# Array Processor API

## Overview
The Array Processor API is a RESTful API designed to process an array of mixed data types. It can filter even and odd numbers, extract alphabets and special characters, and provide various statistics about the input data.

## Features
- Process an input array to return:
  - Even numbers
  - Odd numbers
  - Alphabets
  - Special characters
  - Sum of numbers
  - Concatenated string of alphabets

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node package manager)

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd array-processor-api
   ```
3. Install the dependencies:
   ```
   npm install
   ```

### Running the API
To start the server, run:
```
npm start
```
The server will be running on `http://localhost:3000`.

### API Endpoints
- **POST /bfhl**
  - **Request Body**: An array of mixed data types (numbers, strings, etc.)
  - **Response**: A JSON object containing:
    - Even numbers
    - Odd numbers
    - Alphabets
    - Special characters
    - Sum of numbers
    - Concatenated string of alphabets

### Example Request
```json
POST /bfhl
{
  "data": [1, 2, "a", "b", "!", 3, 4, 5, "@", 6]
}
```

### Example Response
```json
{
  "evenNumbers": [2, 4, 6],
  "oddNumbers": [1, 3, 5],
  "alphabets": ["a", "b"],
  "specialCharacters": ["!","@"],
  "sum": 21,
  "concatenatedString": "ab"
}
```

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.