export const calculate = (current, previous, operator) => {
    const currentNum = parseFloat(current);
    const previousNum = parseFloat(previous);

    if (isNaN(currentNum) || isNaN(previousNum)) return "";

    switch (operator) {
        case "+":
            return (previousNum + currentNum).toString();
        case "-":
            return (previousNum - currentNum).toString();
        case "*":
            return (previousNum * currentNum).toString();
        case "/":
            if (currentNum === 0) return "Error";
            return (previousNum / currentNum).toString();
        default:
            return current;
    }
};
