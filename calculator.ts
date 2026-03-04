//data
//initial amount
//annual contrinbution
//expected return
//duration
type InvestmentData = {
    initialAmount: number;
    annualContribution: number;
    expectedReturn: number;
    duration: number;
}
type InvestmentResult = {
    year: string;
    totalAmount: number;
    totalContribiutions: number;
    totalInterestEarned: number;
};
type CalculationResult = InvestmentResult[] | string
function calculateInvestment(data: InvestmentData): CalculationResult { //==>result[]
    const {initialAmount, annualContribution, expectedReturn, duration} = data;

    if(initialAmount < 0) {
        return 'Initial investment amount must be at least zero'
    }
    if(duration <= 0){
        return 'No valid amount of years providec'
    }
    if(expectedReturn < 0){
        return 'Expected return must be at least 0'
    }
    let total = initialAmount;
    let totalContribiutions = 0;
    let totalInterestEarned = 0;

    const annualResults: InvestmentResult[] = [];

    for(let i = 0; i < duration; i++){
        total = total * (1+ expectedReturn) //0.08
        totalInterestEarned = total - totalContribiutions - initialAmount;
        totalContribiutions = totalContribiutions + annualContribution;
        total = total + annualContribution;

        annualResults.push({
            year: `Year ${i + 1}`,
            totalAmount: total,
            totalInterestEarned,
            totalContribiutions
        });
    }
    return annualResults;
}
function printResult(results: CalculationResult) {
    if(typeof results === 'string'){
        console.log(results)
        return;
    }
    for(const yearEndResult of results){
        console.log(yearEndResult.year);
        console.log(`Total: ${yearEndResult.totalAmount.toFixed(0)}`)
        console.log(`Total Contributions: ${yearEndResult.totalContribiutions.toFixed(0)}`);
        console.log(`Total Interest Earned: ${yearEndResult.totalInterestEarned.toFixed(0)}`);
        console.log('-----------------------')
    }
}
const investmentData: InvestmentData = {
    initialAmount: 5000,
    annualContribution: 500,
    expectedReturn: 0.08,
    duration: 10
}


const results = calculateInvestment(investmentData)

printResult(results)