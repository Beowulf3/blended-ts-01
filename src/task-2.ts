type Currency = "USD" | "EUR" | "UAH";
type ConvertCurrency = {
    amount: number;
    currency: Currency;
}
function convertCurrency({ amount, currency }: ConvertCurrency): void {
  console.log(`Converting ${amount} to ${currency}`);
}

convertCurrency({ amount: 300, currency: 'USD' });