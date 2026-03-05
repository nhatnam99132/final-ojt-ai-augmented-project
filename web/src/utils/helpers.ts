// helpers.ts

// Function to format a date to a readable string
export function formatDate(date: Date): string {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }
  
  // Function to capitalize the first letter of a string
  export function capitalizeFirstLetter(string: string): string {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }
  
  // Function to check if an email is valid
  export function isValidEmail(email: string): boolean {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }
  
  // Function to calculate the sum of an array of numbers
  export function sumArray(numbers: number[]): number {
    return numbers.reduce((acc, curr) => acc + curr, 0);
  }

  
  