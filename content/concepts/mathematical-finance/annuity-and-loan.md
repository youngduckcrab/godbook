---
title: 연금과 대출의 상환
title_en: Annuities and Loan Repayment
aliases: [연금의 현재가치, 영구연금, 원리금 균등 상환, 상환표, 원금과 이자, annuity, perpetuity, amortization, level payment, outstanding balance]
kind: theorem
field: mathematical-finance
msc: ["91G30"]
level: undergrad
summary: 같은 금액을 n 번 받는 현금흐름의 현재가치를 닫힌 식으로 구하고, n 이 커질 때의 극한을 정한다. 빌린 돈을 같은 금액으로 n 번에 갚을 때 한 번에 갚을 금액과 시각마다 남은 빚을 구하며, 갚는 금액 가운데 원금의 몫이 일정한 비율로 변한다는 것을 증명한다.
requires: [present-value, finite-sum-of-reals, real-power, geometric-series, splitting-and-shifting-finite-sums, telescoping-sum, order-properties-of-reals]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "files/FoundationsFE/DeterministicCashFlows.pdf, 2.1절 Annuities, Perpetuities and Amortization, Definition 6, 7, 식 (2)–(4) (p.5), 3.4절 Example 11 (p.12–13)"
    checked: original
    note: "식 (3)이 (1)의 닫힌 식, 식 (2)가 (2)의 극한, 식 (4)가 (3)의 A 이다. Example 11 은 대출의 남은 원금 M(k) = (1 + r)M(k−1) − B 를 풀어 M(k) = M((1 + r)^n − (1 + r)^k)/((1 + r)^n − 1) 을 적고, k 번째에 갚는 원금이 B − rM(k−1) 이라고 적는다. 이 항목의 b_k 와 p_k 가 그것이다. 출처의 식은 r ≠ 0 일 때의 것이고, 이 항목은 a_n(i) 로 써서 이자율이 0 인 경우를 함께 다룬다. '두 번에 갚는 대출'과 같은 계산을 출처는 문자로 한다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Models/Rates/LoanAmortization.lean, levelPaymentBalance (121–123줄), levelPaymentBalance_eq_annuityValue (141–143줄), levelPaymentBalance_eq_zero (154–156줄); MathFinLib/Models/Rates/CouponBonds.lean, annuityValue_closed_form (61–65줄), annuityValue_succ_mul_exp_sub (87–88줄)"
    checked: original
    note: "출처는 이자율을 exp(rΔt) − 1 로 두고, 한 번에 A 를 갚는 대출의 남은 빚이 남은 횟수의 연금의 값과 같다는 것을 귀납법으로 증명한다. (3)의 (ii)가 그것이고, (1)의 점화식이 annuityValue_succ_mul_exp_sub 에 해당한다. 이 항목은 남은 빚의 식을 현재가치의 잔액의 식에서 바로 얻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
이자율, 현금흐름, 현재가치 $\operatorname{pv}$, 잔액은 [[present-value|이자와 현재가치]]의 것이고, 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다. $i > -1$은 이자율이다.

**연금.** 시각 $1, \dots, n$에 같은 금액을 한 번씩 받는 현금흐름을 $n$번의 **연금**(annuity)이라 한다. $0$ 이상인 정수 $n$에 대하여
$$
a_n(i) = \sum_{k=1}^{n} (1 + i)^{-k}
$$
으로 둔다. $n \ge 1$이면 이것은 한 번에 $1$을 받는 연금 $(0, 1, \dots, 1)$의 현재가치이고, $a_0(i) = 0$이다. 한 번에 $A$를 받는 연금의 현재가치는 $A\,a_n(i)$이다.

1. (닫힌 식과 점화식)
   $$
   a_n(i) = \begin{cases} \dfrac{1 - (1 + i)^{-n}}{i} & i \ne 0 \\[1ex] n & i = 0 \end{cases}
   $$
   이다. 따라서 모든 $i > -1$에서 $i\,a_n(i) = 1 - (1 + i)^{-n}$이다. 또 $n \ge 1$이면 $(1 + i)\,a_n(i) - 1 = a_{n-1}(i)$이다.
2. (횟수를 늘릴 때) 수열 $(a_n(i))$는 순증가이다. $i > 0$이면 모든 $n$에서 $a_n(i) < 1/i$이고 이 수열은 $1/i$로 수렴한다. $-1 < i \le 0$이면 $a_n(i) \ge n$이고 이 수열은 위로 유계가 아니다.
3. (같은 금액으로 갚기) $L > 0$을 시각 $0$에 빌리고 시각 $1, \dots, n$에 $A$씩 갚는다고 하자. $n$은 자연수이고 $A$는 실수이다. 시각 $k$의 남은 빚 $b_k$를 $b_0 = L$, $b_k = (1 + i)b_{k-1} - A$($1 \le k \le n$)로 정한다.
   - (i) $0 \le k \le n$에서 $b_k = (1 + i)^k\bigl(L - A\,a_k(i)\bigr)$이다. $b_n = 0$인 것은 정확히
     $$
     A = \frac{L}{a_n(i)}
     $$
     일 때이다.
   - (ii) $b_n = 0$이면 $0 \le k \le n$에서 $b_k = A\,a_{n-k}(i)$이다. 곧 남은 빚은 남은 지급의 현재가치이다.
4. (원금과 이자) (3)에서 $b_n = 0$이라 하자. $1 \le k \le n$에서 $k$번째에 갚는 금액 $A$는 이자 $i\,b_{k-1}$과 **원금의 몫** $p_k = b_{k-1} - b_k$의 합이고
   $$
   p_k = A(1 + i)^{-(n - k + 1)}
   $$
   이다. 따라서 $1 \le k < n$에서 $p_{k+1} = (1 + i)p_k$이고, $p_1 + \cdots + p_n = L$이다.
5. (이자율에 따른 변화) $n$이 자연수이면 $a_n(i)$는 $i$의 순감소함수이고, $b_n = 0$이 되게 하는 금액 $L/a_n(i)$는 $i$의 순증가함수이다.
:::

:::english
We use the notation of interest rates, cash flows, present values and balances. Let $i > -1$ be an interest rate.

**Annuity.** A cash flow that receives the same amount once at each of the times $1, \dots, n$ is called an **annuity** of $n$ payments. For an integer $n \ge 0$ put $a_n(i) = \sum_{k=1}^{n} (1 + i)^{-k}$. For $n \ge 1$ it is the present value of the annuity $(0, 1, \dots, 1)$ paying $1$ each time, and $a_0(i) = 0$. The present value of the annuity paying $A$ each time is $A\,a_n(i)$.

1. (Closed form and recursion) $a_n(i) = (1 - (1 + i)^{-n})/i$ if $i \ne 0$, and $a_n(0) = n$. Hence $i\,a_n(i) = 1 - (1 + i)^{-n}$ for all $i > -1$. If $n \ge 1$, then $(1 + i)\,a_n(i) - 1 = a_{n-1}(i)$.
2. (Increasing the number of payments) The sequence $(a_n(i))$ is strictly increasing. If $i > 0$, then $a_n(i) < 1/i$ for all $n$ and the sequence converges to $1/i$. If $-1 < i \le 0$, then $a_n(i) \ge n$ and the sequence is not bounded above.
3. (Level repayment) Suppose $L > 0$ is borrowed at time $0$ and $A$ is repaid at each of the times $1, \dots, n$, where $n$ is a natural number and $A$ a real number. Define the outstanding debt $b_k$ at time $k$ by $b_0 = L$ and $b_k = (1 + i)b_{k-1} - A$ for $1 \le k \le n$.
   - (i) For $0 \le k \le n$, $b_k = (1 + i)^k\bigl(L - A\,a_k(i)\bigr)$. We have $b_n = 0$ exactly when $A = L/a_n(i)$.
   - (ii) If $b_n = 0$, then $b_k = A\,a_{n-k}(i)$ for $0 \le k \le n$; that is, the outstanding debt is the present value of the remaining payments.
4. (Principal and interest) Let $b_n = 0$ in (3). For $1 \le k \le n$ the $k$-th payment $A$ is the sum of the interest $i\,b_{k-1}$ and the **principal part** $p_k = b_{k-1} - b_k$, and $p_k = A(1 + i)^{-(n - k + 1)}$. Hence $p_{k+1} = (1 + i)p_k$ for $1 \le k < n$, and $p_1 + \cdots + p_n = L$.
5. (Dependence on the rate) If $n$ is a natural number, $a_n(i)$ is a strictly decreasing function of $i$, and the amount $L/a_n(i)$ that makes $b_n = 0$ is a strictly increasing function of $i$.
:::

## 직관

원금 $1/i$을 이자율 $i > 0$으로 맡기면 시기마다 이자가 $1$입니다. 이자만 꺼내 쓰면 원금은 줄지 않으므로 $1$씩 끝없이 받을 수 있고, 그래서 끝없는 연금의 값은 $1/i$입니다. $n$번만 받는 연금은 시각 $n$에 원금 $1/i$을 돌려주는 것과 같으므로 그 현재가치 $(1 + i)^{-n}/i$을 뺍니다. 이것이 (1)의 닫힌 식입니다.

(3)의 (ii)는 빚을 두 방향에서 본 것입니다. 지난 일을 따라 계산한 남은 빚과, 앞으로 낼 돈을 지금의 값으로 옮긴 것이 같습니다.

$i > 0$이면 처음에는 빚이 많아 갚는 금액의 큰 부분이 이자이고, 빚이 줄면서 원금의 몫이 커집니다. (4)는 그 몫이 정확히 한 시기에 $1 + i$배씩 커진다고 말합니다. $i < 0$이면 원금의 몫이 오히려 작아지고, $i = 0$이면 늘 같습니다.

## 증명

:::idea
연금의 현재가치는 등비급수의 부분합이다. 남은 빚은 현금흐름 $(L, -A, \dots, -A)$의 잔액이므로 잔액의 식을 그대로 쓴다.
:::

:::hint
(1)의 점화식은 합의 각 항에 $1 + i$를 곱하고 첫째 항을 떼어 본다.
:::

:::hint
(3)의 (ii)에서는 $L = A\,a_n(i)$를 넣고 $a_n(i) - a_k(i)$의 항에 $(1 + i)^k$을 곱해 본다.
:::

:::proof
$r = (1 + i)^{-1}$로 두면 $r > 0$이고 $(1 + i)^{-k} = r^k$이다([[real-power|양수의 실수 거듭제곱]]의 (2)). $r = 1$인 것은 정확히 $i = 0$일 때이다.

**(1)** $a_n(i) = \sum_{k=1}^{n} r\,r^{k-1}$은 $n \ge 1$일 때 첫째 항과 공비가 $r$인 [[geometric-series|등비급수]]의 $n$번째 부분합이다. 그 항목의 (1)에 의해 $i = 0$이면 $n$이고, $i \ne 0$이면
$$
\frac{r(1 - r^n)}{1 - r} = \frac{1 - r^n}{r^{-1} - 1} = \frac{1 - (1 + i)^{-n}}{i}
$$
이다. $n = 0$이면 두 쪽이 모두 $0$이다. 양변에 $i$를 곱한 식은 $i = 0$에서도 $0 = 0$으로 성립한다. $n \ge 1$이면 $(1 + i)(1 + i)^{-k} = (1 + i)^{-(k-1)}$이므로
$$
\begin{aligned}
(1 + i)\,a_n(i) &= \sum_{k=1}^{n} (1 + i)^{-(k-1)} \\
&= 1 + a_{n-1}(i)
\end{aligned}
$$
이다($k = 1$인 항이 $1$이고 나머지는 첨자를 하나 옮긴 것이다. [[splitting-and-shifting-finite-sums|유한 합의 쪼개기와 첨자 옮기기]]의 (1), (2)).

**(2)** $a_{n+1}(i) - a_n(i) = (1 + i)^{-(n+1)} > 0$이므로 순증가이다. $i > 0$이면 (1)에서 $a_n(i) = 1/i - (1 + i)^{-n}/i < 1/i$이다. $0 < r < 1$이므로 등비급수의 (2)에 의해 이 수열의 극한은
$$
\frac{r}{1 - r} = \frac{1}{r^{-1} - 1} = \frac{1}{i}
$$
이다. $-1 < i \le 0$이면 $0 < 1 + i \le 1$이므로 모든 $k \ge 1$에서 $(1 + i)^{-k} \ge 1$이고([[real-power|양수의 실수 거듭제곱]]의 (6)의 (ii)), 더하면 $a_n(i) \ge n$이다.

**(3)** (i) $b_0, \dots, b_n$은 현금흐름 $c = (L, -A, \dots, -A)$의 [[present-value|이자와 현재가치]]의 (2)의 잔액이다. 그 식에 의해
$$
\begin{aligned}
b_k &= (1 + i)^k\Bigl(L - A\sum_{l=1}^{k} (1 + i)^{-l}\Bigr) \\
&= (1 + i)^k\bigl(L - A\,a_k(i)\bigr)
\end{aligned}
$$
이다. $(1 + i)^n > 0$이고 $n \ge 1$이므로 $a_n(i) > 0$이다. 따라서 $b_n = 0$인 것은 정확히 $L = A\,a_n(i)$일 때이다.

(ii) $L = A\,a_n(i)$를 (i)에 넣으면
$$
\begin{aligned}
b_k &= A(1 + i)^k\bigl(a_n(i) - a_k(i)\bigr) \\
&= A\sum_{l=k+1}^{n} (1 + i)^{-(l-k)} \\
&= A\,a_{n-k}(i)
\end{aligned}
$$
이다.

**(4)** $b_k = (1 + i)b_{k-1} - A$에서 $A = i\,b_{k-1} + (b_{k-1} - b_k)$이다. (3)의 (ii)에 의해
$$
\begin{aligned}
p_k &= A\bigl(a_{n-k+1}(i) - a_{n-k}(i)\bigr) \\
&= A(1 + i)^{-(n-k+1)}
\end{aligned}
$$
이다. $k$가 하나 커지면 지수가 하나 커지므로 $p_{k+1} = (1 + i)p_k$이다. 합은 [[telescoping-sum|망원 합]]의 (2)에 의해 $b_0 - b_n = L$이다.

**(5)** $a_n(i) = \operatorname{pv}((0, 1, \dots, 1); i)$이므로 이자와 현재가치의 (3)에 의해 순감소이다. $a_n(i) > 0$이고 $L > 0$이므로 $L/a_n(i)$는 순증가이다([[order-properties-of-reals|실수의 순서의 성질]]의 (6)의 (ii)).
:::

## 예시와 반례

:::example[두 번에 갚는 대출]
$L = 210$, $i = 1/10$, $n = 2$라 합시다. $a_2(1/10) = 10/11 + 100/121 = 210/121$이므로 $A = 121$입니다. 남은 빚은 $b_0 = 210$, $b_1 = 231 - 121 = 110$, $b_2 = 121 - 121 = 0$입니다. 원금의 몫은 $p_1 = 100$, $p_2 = 110$으로 $1.1$배가 되고, 합은 $210$입니다. 이자는 차례로 $21$과 $11$입니다.
:::

:::example[끝없는 연금]
$i = 1/20$이면 $1$씩 끝없이 받는 연금의 값은 극한 $1/i = 20$입니다. $20$번만 받으면 $a_{20}(1/20) = 20\bigl(1 - (21/20)^{-20}\bigr)$이고, 이것은 $12.46$쯤입니다(반올림한 값). 스무 번 뒤의 모든 지급을 합쳐도 지금의 값으로는 $7.54$쯤입니다.
:::

:::counterexample[이자보다 적게 갚을 때]
$L = 100$, $i = 1/10$이고 한 번에 $A = 9$를 갚으면 남은 빚은 줄지 않습니다. 첫 시기의 이자가 $10$이므로 $b_1 = 101$이고, (3)의 (i)에서 $b_k = 90 + 10(11/10)^k$입니다. $A < iL$이면 몇 번을 갚아도 빚이 없어지지 않습니다.
:::

## 확인 질문

:::check[이자율이 0 이면 원금과 이자의 몫은 어떻게 될까요?]
$a_n(0) = n$이므로 $A = L/n$입니다. 이자는 늘 $0$이고 원금의 몫은 $p_k = A$로 모두 같습니다.
:::

:::check[갚는 횟수를 두 배로 늘리면 한 번에 갚는 금액은 반으로 줄까요?]
$i > 0$이면 반보다 큽니다. $a_{2n}(i) = a_n(i) + (1 + i)^{-n}a_n(i) < 2a_n(i)$이므로 $L/a_{2n}(i) > \frac{1}{2} \cdot L/a_n(i)$입니다. $i = 0$이면 정확히 반입니다.
:::
