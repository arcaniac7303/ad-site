(function (root, $) {
    "use strict";

    function formatWon(value) {
        return Math.round(value).toLocaleString("ko-KR") + "원";
    }

    function calculateFutureSaving(monthlyDeposit, annualRate, periodMonths) {
        var principal = monthlyDeposit * periodMonths;
        var monthlyRate = annualRate / 100 / 12;
        var interest = 0;

        for (var month = 1; month <= periodMonths; month += 1) {
            interest += monthlyDeposit * monthlyRate * (periodMonths - month + 1);
        }

        var maturity = principal + interest;
        return {
            principal: principal,
            interest: interest,
            maturity: maturity
        };
    }

    function validateInputs(monthlyDeposit, annualRate, periodMonths) {
        if (monthlyDeposit < 10000 || monthlyDeposit > 500000) {
            return "월 납입액은 1만원 이상 50만원 이하로 입력해 주세요.";
        }
        if (annualRate < 6 || annualRate > 12) {
            return "연 금리는 6이상 12이하로 입력해 주세요.";
        }
        if (periodMonths < 3 || periodMonths > 36) {
            return "가입 기간은 3개월 이상 36개월 이하로 입력해 주세요.";
        }
        return "";
    }

    function renderResult(result) {
        $("#resultPrincipal").text(formatWon(result.principal));
        $("#resultInterest").text(formatWon(result.interest));
        $("#resultMaturity").text(formatWon(result.maturity));

        var principalRatio = (result.principal / result.maturity) * 100;
        var interestRatio = 100 - principalRatio;
        $("#principalBar").css("width", principalRatio.toFixed(2) + "%");
        $("#interestBar").css("width", interestRatio.toFixed(2) + "%");
    }

    function runCalculator() {
        var monthlyDeposit = Number($("#monthlyDeposit").val());
        var annualRate = Number($("#annualRate").val());
        var periodMonths = Number($("#periodMonths").val());
        var validationMessage = validateInputs(monthlyDeposit, annualRate, periodMonths);

        if (validationMessage) {
            alert(validationMessage);
            return;
        }

        var result = calculateFutureSaving(monthlyDeposit, annualRate, periodMonths);
        renderResult(result);
    }

    function appendTestResult(name, pass, detail) {
        var cls = pass ? "test-pass" : "test-fail";
        var mark = pass ? "PASS" : "FAIL";
        $("#testResults").append("<li class=\"" + cls + "\">[" + mark + "] " + name + " - " + detail + "</li>");
    }

    function runTests() {
        $("#testResults").empty();

        var caseA = calculateFutureSaving(300000, 6, 12);
        appendTestResult("원금 계산", caseA.principal === 3600000, "예상 원금 3,600,000원");
        appendTestResult("이자 양수 확인", caseA.interest > 0, "이자는 0보다 커야 함");

        var caseB = calculateFutureSaving(500000, 6.5, 36);
        appendTestResult("만기금 계산", Math.round(caseB.maturity) === Math.round(caseB.principal + caseB.interest), "원금+이자=만기금");

        appendTestResult("입력 검증(월 납입액)", validateInputs(600000, 6.5, 36) !== "", "50만원 초과 시 오류");
        appendTestResult("입력 검증(금리)", validateInputs(300000, 5.5, 36) !== "", "6% 미만 시 오류");
        appendTestResult("입력 검증(기간 최소)", validateInputs(300000, 6.5, 2) !== "", "3개월 미만 시 오류");
        appendTestResult("입력 검증(기간 최대)", validateInputs(300000, 6.5, 37) !== "", "36개월 초과 시 오류");
    }

    root.FutureSavingCalculator = {
        calculateFutureSaving: calculateFutureSaving,
        validateInputs: validateInputs,
        formatWon: formatWon
    };

    $(function () {
        $(".menu-toggle").on("click", function () {
            var expanded = $(this).attr("aria-expanded") === "true";
            $(this).attr("aria-expanded", String(!expanded));
            $(".gnb").toggleClass("open");
        });

        $("#calculator-form").on("submit", function (event) {
            event.preventDefault();
            runCalculator();
        });

        $("#runTests").on("click", function () {
            runTests();
        });

        runCalculator();
    });
}(typeof window !== "undefined" ? window : this, jQuery));
