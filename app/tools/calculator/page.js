"use client";

import { useCallback, useEffect, useState } from "react";
import { Calculator as CalculatorIcon, Delete } from "lucide-react";
import Navbar from "@/components/Navbar.js";

function evaluateExpression(expression) {
    let position = 0;

    const parseNumber = () => {
        const match = expression
            .slice(position)
            .match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/iu);

        if (!match) throw new SyntaxError("Expected a number.");
        position += match[0].length;
        return { value: Number(match[0]), isPercent: false };
    };

    const parsePrimary = () => {
        if (expression[position] === "(") {
            position += 1;
            const result = parseSum();
            if (expression[position] !== ")") {
                throw new SyntaxError("Expected a closing parenthesis.");
            }
            position += 1;
            return result;
        }
        return parseNumber();
    };

    const parsePercent = () => {
        let result = parsePrimary();
        while (expression[position] === "%") {
            result = { value: result.value / 100, isPercent: true };
            position += 1;
        }
        return result;
    };

    const parseUnary = () => {
        if (expression[position] === "+") {
            position += 1;
            return parseUnary();
        }
        if (expression[position] === "-") {
            position += 1;
            const result = parseUnary();
            return { ...result, value: -result.value };
        }
        return parsePercent();
    };

    const parseProduct = () => {
        let result = parseUnary();

        while (expression[position] === "*" || expression[position] === "/") {
            const operator = expression[position];
            position += 1;
            const nextResult = parseUnary();

            if (operator === "/" && nextResult.value === 0) {
                throw new RangeError("Cannot divide by zero.");
            }
            result = {
                value:
                    operator === "*"
                        ? result.value * nextResult.value
                        : result.value / nextResult.value,
                isPercent: false,
            };
        }

        return result;
    };

    const parseSum = () => {
        let result = parseProduct();

        while (expression[position] === "+" || expression[position] === "-") {
            const operator = expression[position];
            position += 1;
            const nextResult = parseProduct();
            const nextValue = nextResult.isPercent
                ? result.value * nextResult.value
                : nextResult.value;
            result = {
                value:
                    operator === "+"
                        ? result.value + nextValue
                        : result.value - nextValue,
                isPercent: false,
            };
        }

        return result;
    };

    try {
        if (!expression) return null;

        const { value } = parseSum();
        if (position !== expression.length) {
            throw new SyntaxError("Unexpected input.");
        }
        return Number.isFinite(value) ? value : "Error";
    } catch (error) {
        if (error instanceof SyntaxError) return null;
        if (error instanceof RangeError) return "Error";
        throw error;
    }
}

function formatResult(value) {
    if (value === "Error") return value;
    if (value === 0) return "0";
    return String(Number(value.toPrecision(12)));
}

const keys = [
    { label: "AC", action: "clear", style: "utility" },
    { label: "DEL", action: "delete", style: "utility" },
    { label: "(", action: "parenthesis", style: "utility" },
    { label: ")", action: "parenthesis", style: "utility" },
    { label: "%", action: "percent", style: "utility" },
    { label: "÷", action: "/", style: "operator" },
    { label: "7", action: "digit", style: "number" },
    { label: "8", action: "digit", style: "number" },
    { label: "9", action: "digit", style: "number" },
    { label: "×", action: "*", style: "operator" },
    { label: "4", action: "digit", style: "number" },
    { label: "5", action: "digit", style: "number" },
    { label: "6", action: "digit", style: "number" },
    { label: "−", action: "-", style: "operator" },
    { label: "1", action: "digit", style: "number" },
    { label: "2", action: "digit", style: "number" },
    { label: "3", action: "digit", style: "number" },
    { label: "+", action: "+", style: "operator" },
    { label: "0", action: "digit", style: "number", wide: true },
    { label: ".", action: "decimal", style: "number" },
    { label: "=", action: "equals", style: "equals" },
];

export default function Calculator() {
    const [expression, setExpression] = useState("");
    const [finalResult, setFinalResult] = useState(null);

    const appendDigit = useCallback(
        (digit) => {
            setExpression((current) =>
                finalResult !== null ? digit : `${current}${digit}`,
            );
            setFinalResult(null);
        },
        [finalResult],
    );

    const appendOperator = useCallback(
        (operator) => {
            const currentExpression = finalResult ?? expression;
            if (!currentExpression && operator !== "-") return;

            setExpression((current) => {
                const base = finalResult ?? current;
                if (!base) return operator;
                if (/[+\-*/]$/u.test(base)) {
                    return `${base.slice(0, -1)}${operator}`;
                }
                return `${base}${operator}`;
            });
            setFinalResult(null);
        },
        [expression, finalResult],
    );

    const appendDecimal = useCallback(() => {
        if (finalResult !== null) {
            setExpression("0.");
            setFinalResult(null);
            return;
        }

        const currentNumber = expression.split(/[+\-*/]/u).at(-1) ?? "";
        if (currentNumber.includes(".") || currentNumber.endsWith("%")) return;

        setExpression((current) => {
            const base = finalResult ?? current;
            return `${base}${/[+\-*/]$/u.test(base) || !base ? "0" : ""}.`;
        });
        setFinalResult(null);
    }, [expression, finalResult]);

    const appendPercent = useCallback(() => {
        const currentExpression = finalResult ?? expression;
        if (!currentExpression || /[+\-*/%]$/u.test(currentExpression)) return;

        setExpression(`${currentExpression}%`);
        setFinalResult(null);
    }, [expression, finalResult]);

    const appendParenthesis = useCallback(
        (parenthesis) => {
            if (finalResult !== null && parenthesis === ")") return;
            const base = finalResult !== null ? "" : expression;
            setExpression(`${base}${parenthesis}`);
            setFinalResult(null);
        },
        [expression, finalResult],
    );

    const clear = useCallback(() => {
        setExpression("");
        setFinalResult(null);
    }, []);

    const deleteLast = useCallback(() => {
        const currentExpression = finalResult ?? expression;
        setExpression(currentExpression.slice(0, -1));
        setFinalResult(null);
    }, [expression, finalResult]);

    const calculate = useCallback(() => {
        const value = evaluateExpression(expression);
        if (value !== null) setFinalResult(formatResult(value));
    }, [expression]);

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.altKey || event.ctrlKey || event.metaKey) return;
            if (
                event.target instanceof HTMLElement &&
                (event.target.isContentEditable ||
                    ["INPUT", "TEXTAREA", "SELECT"].includes(
                        event.target.tagName,
                    ))
            ) {
                return;
            }

            if (/^\d$/u.test(event.key)) {
                event.preventDefault();
                appendDigit(event.key);
            } else if (event.key === "." || event.key === ",") {
                event.preventDefault();
                appendDecimal();
            } else if (["+", "-", "*", "/"].includes(event.key)) {
                event.preventDefault();
                appendOperator(event.key);
            } else if (event.key === "%") {
                event.preventDefault();
                appendPercent();
            } else if (event.key === "(" || event.key === ")") {
                event.preventDefault();
                appendParenthesis(event.key);
            } else if (event.key === "Enter" || event.key === "=") {
                event.preventDefault();
                calculate();
            } else if (event.key === "Backspace") {
                event.preventDefault();
                deleteLast();
            } else if (event.key === "Escape" || event.key === "Delete") {
                event.preventDefault();
                clear();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [
        appendDecimal,
        appendDigit,
        appendOperator,
        appendParenthesis,
        appendPercent,
        calculate,
        clear,
        deleteLast,
    ]);

    const preview = finalResult ?? evaluateExpression(expression);
    const displayedExpression = expression
        .replaceAll("*", "×")
        .replaceAll("/", "÷")
        .replaceAll("-", "−");
    const mainDisplay = finalResult ?? (displayedExpression || "0");
    const resultDisplay =
        finalResult !== null
            ? displayedExpression || " "
            : preview === null
              ? "—"
              : formatResult(preview);
    const functionKeys = keys.slice(0, 6);
    const keypadKeys = keys.slice(6);

    const renderKey = (key, isFunctionKey = false) => {
        const className =
            key.style === "equals"
                ? "bg-(--raspberry) text-white shadow-lg shadow-(--raspberry)/20 hover:brightness-110"
                : key.style === "operator"
                  ? "border border-(--border) bg-white/5 text-(--raspberry) hover:bg-(--raspberry)/10"
                  : key.style === "utility"
                    ? "border border-(--border) bg-black/15 text-(--dust-grey)/80 hover:bg-white/10"
                    : "border border-(--border) bg-white/3 text-(--foreground) hover:bg-white/10";

        return (
            <button
                key={`${key.label}-${key.action}`}
                type="button"
                onClick={() => {
                    if (key.action === "digit") {
                        appendDigit(key.label);
                    } else if (key.action === "decimal") {
                        appendDecimal();
                    } else if (key.action === "percent") {
                        appendPercent();
                    } else if (key.action === "parenthesis") {
                        appendParenthesis(key.label);
                    } else if (key.action === "clear") {
                        clear();
                    } else if (key.action === "delete") {
                        deleteLast();
                    } else if (key.action === "equals") {
                        calculate();
                    } else {
                        appendOperator(key.action);
                    }
                }}
                aria-label={
                    key.action === "clear"
                        ? "Clear"
                        : key.action === "delete"
                          ? "Delete last character"
                          : key.action === "parenthesis"
                            ? `${key.label === "(" ? "Open" : "Close"} parenthesis`
                            : key.action === "equals"
                              ? "Calculate"
                              : key.action === "/"
                                ? "Divide"
                                : key.label
                }
                className={`flex ${isFunctionKey ? "h-12 sm:h-14" : "h-14 sm:h-16"} items-center justify-center rounded-xl text-lg font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--raspberry) active:scale-[0.98] ${key.wide ? "col-span-2" : ""} ${className}`}
            >
                {key.action === "delete" ? <Delete size={19} /> : key.label}
            </button>
        );
    };

    return (
        <main id="main-content" className="min-h-screen">
            <Navbar />
            <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
                <div className="mb-8 text-center sm:mb-10">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-(--border) bg-(--surface) px-3 py-1.5 text-xs font-medium text-(--dust-grey)/75">
                        <CalculatorIcon
                            size={14}
                            className="text-(--raspberry)"
                        />
                        Quick, clear calculations
                    </div>
                    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                        Calculator
                    </h1>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-(--dust-grey)/60 sm:text-base">
                        Work through everyday calculations with a little more
                        clarity.
                    </p>
                </div>
                <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl border border-(--border) bg-(--surface) p-4 shadow-[0_24px_80px_rgba(0,0,0,0.28)] sm:p-6">
                    <div className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-(--raspberry)/10 blur-3xl" />
                    <div className="relative mb-4 flex items-center px-1">
                        <div className="flex items-center gap-2">
                            <span className="flex size-9 items-center justify-center rounded-xl border border-(--border) bg-white/5 text-(--raspberry)">
                                <CalculatorIcon size={17} />
                            </span>
                            <span className="text-sm font-semibold">
                                Standard
                            </span>
                        </div>
                    </div>
                    <div className="relative mb-4 flex min-h-32 flex-col items-end justify-end overflow-hidden rounded-2xl border border-(--border) bg-black/20 px-4 py-4 text-right sm:min-h-36 sm:px-5">
                        <output
                            className="mb-2 w-full overflow-x-auto whitespace-nowrap font-mono text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl"
                            aria-live="polite"
                            aria-label={
                                finalResult === null
                                    ? "Current calculation"
                                    : "Calculation result"
                            }
                        >
                            {mainDisplay}
                        </output>
                        <p
                            className="min-h-6 w-full overflow-x-auto whitespace-nowrap font-mono text-sm text-(--dust-grey)/55"
                            aria-label={
                                finalResult === null
                                    ? "Calculation preview"
                                    : "Completed expression"
                            }
                        >
                            {resultDisplay}
                        </p>
                    </div>
                    <div
                        className="relative mb-2 grid grid-cols-6 gap-2 sm:gap-3"
                        role="group"
                        aria-label="Calculator function keys"
                    >
                        {functionKeys.map((key) => renderKey(key, true))}
                    </div>
                    <div
                        className="relative grid grid-cols-4 gap-2 sm:gap-3"
                        role="group"
                        aria-label="Calculator keypad"
                    >
                        {keypadKeys.map((key) => renderKey(key))}
                    </div>
                    <p className="relative mt-4 text-center text-xs text-(--dust-grey)/40">
                        Function keys above. Keyboard: numbers, + − × ÷, %,
                        parentheses, Enter, Backspace, Esc
                    </p>
                </div>
            </section>
        </main>
    );
}
