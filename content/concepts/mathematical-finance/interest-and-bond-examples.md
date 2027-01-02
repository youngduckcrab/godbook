---
title: 이자와 채권의 예
title_en: Examples on Interest and Bonds
aliases: [상환표의 예, 액면가 채권, 면역화의 예, examples of amortization, par bond, immunization example]
kind: proposition
field: mathematical-finance
msc: ["91G30"]
level: undergrad
summary: 세 번에 갚는 대출의 상환표, 이표율과 내부수익률이 만나는 액면가 채권, 할인 인자에서 읽은 여러 이율, 두 번의 지급으로 가운데 시각의 빚을 덮는 면역화를 정확한 수로 계산한다.
requires: [present-value, annuity-and-loan, internal-rate-of-return, bond-price-and-duration, discount-factors-and-forward-rates]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "files/FoundationsFE/DeterministicCashFlows.pdf, 2.2절 식 (5) 뒤의 설명 (p.5), 2.5절 Example 4 (p.7), 2.6절 Example 6 (p.8), 3.4절 Example 11 (p.12–13)"
    checked: original
    note: "출처는 p.5 에서 이율이 C/F 이면 가격이 액면가와 같다고 적는다. (2)가 그것과 그 밖의 이율에서의 꼴이다. Example 4 는 7년 뒤의 빚을 채권 셋으로 값, 듀레이션, 컨벡시티를 모두 맞추어 덮는 계산을 한다. (4)는 빚 하나를 두 번의 지급으로 덮되 값과 듀레이션만 맞추고, 차를 완전제곱으로 적는다. Example 11 은 (1)과 같은 대출을 문자로 푼다. Example 6 은 빚 하나와 0 이상의 지급을 값과 듀레이션만 맞추어 놓고 차의 이계도함수가 0 이상임을 보이는 문제로, (4)와 같은 놓임이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
현재가치는 [[present-value|이자와 현재가치]], 연금의 값 $a_n(i)$, 남은 빚, 원금의 몫은 [[annuity-and-loan|연금과 대출의 상환]], 내부수익률은 [[internal-rate-of-return|내부수익률]], 듀레이션은 [[bond-price-and-duration|채권의 가격과 듀레이션]], 현물이율과 선도이율과 액면 이표율은 [[discount-factors-and-forward-rates|할인 인자와 선도이율]]의 것이다. 다음이 성립한다.

1. (세 번에 갚는 대출) $331$을 이자율 $1/10$으로 빌려 세 번에 같은 금액으로 모두 갚으면 한 번에 갚는 금액은 $1331/10$이다. 남은 빚과 그 몫은 다음과 같다.

   | 시각 | 이자 | 원금의 몫 | 남은 빚 |
   |---|---|---|---|
   | $0$ | | | $331$ |
   | $1$ | $331/10$ | $100$ | $231$ |
   | $2$ | $231/10$ | $110$ | $121$ |
   | $3$ | $121/10$ | $121$ | $0$ |

2. (액면가 채권) $n$은 자연수, $i > -1$은 이자율, $\gamma$는 실수라 하자. 시각 $1, \dots, n$에 $\gamma$씩 주고 시각 $n$에 $1$을 더 주는 현금흐름의 현재가치는 $1 + (\gamma - i)\,a_n(i)$이다. 따라서 이 값은 $i < \gamma$이면 $1$보다 크고, $i = \gamma$이면 $1$이며, $i > \gamma$이면 $1$보다 작다. $\gamma > -1$이면, 시각 $0$에 $1$을 내고 이 지급을 받는 현금흐름의 내부수익률은 $\gamma$ 하나이다.
3. (할인 인자에서 읽기) 할인 인자가 $d = (1,\ 20/21,\ 9/10,\ 17/20)$이면 선도이율은 $1/20$, $11/189$, $1/17$이고, 만기 $3$의 액면 이표율은 $63/1135$이며, 현물이율은 $s_1 < s_2 < s_3$이다.
4. (두 지급으로 가운데의 빚을 덮기) 시각 $2$에 낼 빚 $200$이 있고 연속이율은 $y_0 = \ln(11/10)$이다. 시각 $1$의 $1000/11$과 시각 $3$의 $110$으로 된 지급은 $y_0$에서 빚과 값이 같고 듀레이션이 $2$이다. 연속이율 $y$에서 지급의 값에서 빚의 값을 뺀 것은, $v = e^{-y}$로 둘 때
   $$
   110\,v\Bigl(v - \frac{10}{11}\Bigr)^2
   $$
   이다. 따라서 모든 $y$에서 $0$ 이상이고, $0$인 것은 정확히 $y = y_0$일 때이다.
:::

:::english
We use present values, the annuity value $a_n(i)$, outstanding debts and principal parts, internal rates of return, durations, spot, forward and par coupon rates. The following hold.

1. (A loan repaid in three payments) If $331$ is borrowed at rate $1/10$ and repaid completely in three equal payments, each payment is $1331/10$. The outstanding debts and the parts are as follows.

   | time | interest | principal part | outstanding debt |
   |---|---|---|---|
   | $0$ | | | $331$ |
   | $1$ | $331/10$ | $100$ | $231$ |
   | $2$ | $231/10$ | $110$ | $121$ |
   | $3$ | $121/10$ | $121$ | $0$ |

2. (Par bond) Let $n$ be a natural number, $i > -1$ an interest rate and $\gamma$ a real number. The cash flow paying $\gamma$ at each of the times $1, \dots, n$ and an additional $1$ at time $n$ has present value $1 + (\gamma - i)\,a_n(i)$. Hence this value is greater than $1$ if $i < \gamma$, equal to $1$ if $i = \gamma$, and less than $1$ if $i > \gamma$. If $\gamma > -1$, the cash flow that pays out $1$ at time $0$ and receives these payments has $\gamma$ as its only internal rate of return.
3. (Reading discount factors) For the discount factors $d = (1, 20/21, 9/10, 17/20)$ the forward rates are $1/20$, $11/189$, $1/17$, the par coupon rate of maturity $3$ is $63/1135$, and the spot rates satisfy $s_1 < s_2 < s_3$.
4. (Covering a debt in the middle by two payments) Suppose a debt of $200$ is due at time $2$ and the continuously compounded rate is $y_0 = \ln(11/10)$. The payments $1000/11$ at time $1$ and $110$ at time $3$ have at $y_0$ the same value as the debt and duration $2$. At the continuously compounded rate $y$, with $v = e^{-y}$, the value of the payments minus the value of the debt is $110\,v(v - 10/11)^2$. Hence it is at least $0$ for every $y$, and it is $0$ exactly when $y = y_0$.
:::

## 직관

(1)의 표는 한 줄씩 아래로 읽습니다. 이자는 바로 윗줄의 남은 빚의 $1/10$이고, 갚는 금액에서 이자를 뺀 것이 원금의 몫입니다. 원금의 몫 $100, 110, 121$은 $1.1$배씩 커집니다.

(2)의 식은 채권의 값을 액면가 $1$과 거기서 벗어난 만큼으로 나누어 적은 것입니다. 이자율 $i$가 기준일 때 한 시기에 $i$씩 주는 채권은 꼭 $1$의 값을 가지고, 실제 이표가 $\gamma$이면 시기마다 $\gamma - i$만큼의 연금이 더해지거나 빠집니다.

(4)에서는 이율이 오르면 시각 $3$의 지급이, 내리면 시각 $1$의 지급이 빚에 비해 가벼워집니다. 그래도 둘을 합친 값이 빚보다 작아지지 않는다는 것을 완전제곱이 보여 줍니다. 이율이 모든 시각에 똑같이 움직인다는 가정 아래의 계산입니다.

## 증명

:::idea
앞의 정리에 수를 넣는다. (2)는 $i\,a_n(i) = 1 - (1 + i)^{-n}$ 하나로 나온다.
:::

:::hint
(4)에서 값의 차는 $v$의 다항식 $\frac{1000}{11}v - 200v^2 + 110v^3$이다. $110v$로 묶어 본다.
:::

:::proof
**(1)** $(1 + i)^{-3} = 1000/1331$이므로 [[annuity-and-loan|연금과 대출의 상환]]의 (1)에 의해 $a_3(1/10) = 10 \cdot 331/1331 = 3310/1331$이고, (3)의 (i)에 의해 한 번에 갚는 금액은 $331 \cdot 1331/3310 = 1331/10$이다. 남은 빚은
$$
\begin{aligned}
331 \cdot \tfrac{11}{10} - \tfrac{1331}{10} &= \tfrac{2310}{10} = 231, \\
231 \cdot \tfrac{11}{10} - \tfrac{1331}{10} &= \tfrac{1210}{10} = 121, \\
121 \cdot \tfrac{11}{10} - \tfrac{1331}{10} &= 0
\end{aligned}
$$
이다. 이자는 앞 시각의 남은 빚의 $1/10$이고, 원금의 몫은 남은 빚의 차이므로 $100$, $110$, $121$이다.

**(2)** 값은 $\gamma\,a_n(i) + (1 + i)^{-n}$이다. 연금과 대출의 상환의 (1)에 의해 $(1 + i)^{-n} = 1 - i\,a_n(i)$이므로 $1 + (\gamma - i)\,a_n(i)$이다. $n \ge 1$이면 $a_n(i) > 0$이므로 값과 $1$의 크기는 $\gamma - i$의 부호가 정한다. 시각 $0$에 $1$을 내면 현재가치는 $(\gamma - i)\,a_n(i)$이고, 이것이 $0$인 이자율 $i > -1$은 $\gamma > -1$일 때 $\gamma$ 하나이다.

**(3)** 선도이율은 $d_{k-1}/d_k - 1$이므로
$$
\begin{aligned}
f_1 &= \tfrac{21}{20} - 1 = \tfrac{1}{20}, \\
f_2 &= \tfrac{20}{21} \cdot \tfrac{10}{9} - 1 = \tfrac{200}{189} - 1 = \tfrac{11}{189}, \\
f_3 &= \tfrac{9}{10} \cdot \tfrac{20}{17} - 1 = \tfrac{18}{17} - 1 = \tfrac{1}{17}
\end{aligned}
$$
이다. [[discount-factors-and-forward-rates|할인 인자와 선도이율]]의 (4)에 의해 액면 이표율은 $(1 - 17/20)/(20/21 + 9/10 + 17/20)$이다. 분모는 $(400 + 378 + 357)/420 = 1135/420$이고 분자는 $63/420$이므로 $63/1135$이다.

$189 < 220$이므로 $f_2 = 11/189 > 11/220 = 1/20 = s_1$이고, 같은 항목의 (3)에 의해 $s_1 < s_2 < f_2$이다. $11 \cdot 17 = 187 < 189$이므로 $f_2 < 1/17 = f_3$이다. 따라서 $s_2 < f_3$이고 다시 (3)에 의해 $s_2 < s_3$이다.

**(4)** $v = e^{-y}$일 때 지급의 값은 $\frac{1000}{11}v + 110v^3$이고 빚의 값은 $200v^2$이다. 차는
$$
\begin{aligned}
&110\,v\Bigl(v^2 - \frac{20}{11}v + \frac{100}{121}\Bigr) \\
&\quad = 110\,v\Bigl(v - \frac{10}{11}\Bigr)^2
\end{aligned}
$$
이다. $v > 0$이므로 $0$ 이상이고, $0$인 것은 정확히 $v = 10/11$, 곧 $y = \ln(11/10)$일 때이다. $v = 10/11$에서 두 지급의 값은 $\frac{1000}{11} \cdot \frac{10}{11} = \frac{10000}{121}$과 $110 \cdot \frac{1000}{1331} = \frac{10000}{121}$로 같으므로 무게는 $1/2$씩이고 듀레이션은 $\frac{1}{2}(1 + 3) = 2$이다.
:::

## 예시와 반례

:::example[면역화한 지급의 값을 세 이율에서 보기]
(4)에서 $y = 0$이면 $v = 1$이고 지급의 값은 $2210/11$, 빚의 값은 $200$으로 차는 $10/11$입니다. $v = 1/2$(이율 $\ln 2$)이면 차는 $55 \cdot (9/22)^2 = 405/44$입니다. $v = 10/11$에서만 차가 없습니다.
:::

:::counterexample[시각마다 이율이 따로 움직이면]
(4)의 지급이 빚을 덮는 것은 모든 시각의 이율이 같은 수일 때입니다. 할인 인자가 $d_1 = 10/11$, $d_2 = 100/121$에서 그대로이고 $d_3$만 $1000/1331$에서 $7/10$으로 작아지면, 지급의 값은 $10000/121 + 77$이고 빚의 값은 $20000/121$입니다. $10000/121$은 $82$보다 크므로 지급의 값이 빚의 값보다 작습니다.
:::

## 확인 질문

:::check[이표율이 0 인 채권의 값은 (2)의 식에서 어떻게 나올까요?]
$\gamma = 0$이면 $1 - i\,a_n(i) = (1 + i)^{-n}$입니다. 시각 $n$에 $1$만 주는 지급의 현재가치와 같습니다.
:::

:::check[(1)의 대출에서 갚는 금액의 합은 빌린 금액보다 얼마나 클까요?]
$3 \cdot 1331/10 - 331 = 683/10$입니다. 표의 이자를 더한 $331/10 + 231/10 + 121/10$과 같습니다.
:::
