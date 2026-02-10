// Fibonacci Series
export const fibonacci = (n) => {
  let result = [];
  let a = 0, b = 1;

  for (let i = 0; i < n; i++) {
    result.push(a);
    [a, b] = [b, a + b];
  }

  return result;
};

// Prime Check
export const isPrime = (num) => {
  if (num < 2) return false;
  for (let i = 2; i * i <= num; i++) {
    if (num % i === 0) return false;
  }
  return true;
};

// GCD / HCF
export const gcd = (a, b) => {
  return b === 0 ? a : gcd(b, a % b);
};

// LCM
export const lcm = (a, b) => {
  return (a * b) / gcd(a, b);
};