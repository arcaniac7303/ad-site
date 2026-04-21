function calculateFutureSaving(monthlyDeposit, annualRate, periodMonths) {
    var principal = monthlyDeposit * periodMonths;
    var monthlyRate = annualRate / 100 / 12;
    var interest = 0;
    for (var month = 1; month <= periodMonths; month += 1) {
        interest += monthlyDeposit * monthlyRate * (periodMonths - month + 1);
    }
    return {
        principal: principal,
        interest: interest,
        maturity: principal + interest
    };
}

function validateInputs(monthlyDeposit, annualRate, periodMonths) {
    if (monthlyDeposit < 10000 || monthlyDeposit > 500000) {
        return false;
    }
    if (annualRate < 6 || annualRate > 12) {
        return false;
    }
    if (periodMonths < 3 || periodMonths > 36) {
        return false;
    }
    return true;
}

function assert(name, condition) {
    if (!condition) {
        throw new Error("FAIL: " + name);
    }
    WScript.Echo("PASS: " + name);
}

function run() {
    var c1 = calculateFutureSaving(300000, 6, 12);
    assert("principal calculation", c1.principal === 3600000);
    assert("interest positive", c1.interest > 0);
    assert("maturity match", Math.round(c1.maturity) === Math.round(c1.principal + c1.interest));

    assert("monthly cap validation", validateInputs(510000, 6.5, 36) === false);
    assert("rate validation", validateInputs(300000, 5.9, 36) === false);
    assert("period min validation", validateInputs(300000, 6.5, 2) === false);
    assert("period max validation", validateInputs(300000, 6.5, 37) === false);
    assert("valid input", validateInputs(300000, 6.5, 36) === true);
    assert("valid middle period", validateInputs(300000, 6.5, 24) === true);
}

run();
