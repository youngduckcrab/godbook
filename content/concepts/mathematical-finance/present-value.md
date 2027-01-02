---
title: 이자와 현재가치
title_en: Interest and Present Value
aliases: [현재가치, 현금흐름, 이자율, 복리, 연속이율, 잔액의 점화식, present value, future value, cash flow, compound interest, effective rate, continuous compounding]
kind: definition
field: mathematical-finance
msc: ["91G30", "26A09"]
level: undergrad
summary: 시기마다 오가는 돈을 현금흐름이라 하고, 한 시기의 이자율로 모두 처음 시각의 값으로 옮겨 더한 것을 현재가치라 한다. 현재가치는 현금흐름에 대해 선형이고, 이자를 붙이며 쌓은 잔액은 현재가치에 늘어난 비율을 곱한 것이다. 이자를 잘게 나누어 붙일 때의 상한과 극한, 같은 결과를 주는 이자율도 정한다.
requires: [telescoping-sum, series-indexed-from-zero, real-power, splitting-and-shifting-finite-sums, mathematical-induction, differentiable-implies-continuous, composition-of-continuous-functions, finite-sums-of-functions, linearity-and-order-of-finite-sums, natural-logarithm, exponential-function, limit-of-compound-interest]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "files/FoundationsFE/DeterministicCashFlows.pdf, 1절 첫머리의 Cash-flow Notation, 1.1절 Definition 2–4 (p.1), 1.2절 (p.1–2)"
    checked: original
    note: "출처는 시각 t = i 에 받는 돈을 c_i 로 쓰고, 복리(Definition 2), 연속복리(Definition 3), 실효이율(Definition 4)과 현재가치 PV, 미래가치 FV = PV(1 + r)^n 을 식으로 적는다. 이 항목의 pv 가 PV 이고 i 가 r 이다. (2)의 마지막 식이 FV 의 식이며, 이 항목은 이것을 잔액의 점화식에서 귀납법으로 얻는다. (4)의 극한은 Definition 3 의 극한이고, (5)는 Definition 4 의 생각을 거꾸로 한 시기의 이자율에서 나눈 시기의 이자율을 구하는 꼴로 쓴 것이다. p.1 은 연 10% 를 세 달마다 붙이는 복리의 실효이율을 적는다. '한 해의 이자를 나누어 붙이기'와 같은 발상이고 수가 다르다."
  - ref: lorig-introduction-to-financial-derivatives
    loc: "2.5절 Present values of certain cash flows, Theorem 2.5.1 (p.27), Definition 2.5.2 와 Theorem 2.5.3 (p.28)"
    checked: original
    note: "출처는 이자율 r 의 연속복리로 정해진 돈의 현재가치가 e^{−r(T−t)} 을 곱한 것임을 차익거래가 없다는 가정에서 이끌어 낸다. 이 항목은 시장을 두지 않고 현재가치를 정의로 삼는다. (5)의 연속이율 y 가 출처의 r 에 해당한다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Models/Rates/PeriodicCompounding.lean, one_add_pow_mul_zcbPrice_log (76–77줄), one_add_mul_pow_le_inv_zcbPrice (86–87줄), tendsto_one_add_div_pow_inv_zcbPrice (95–96줄)"
    checked: original
    note: "출처는 이자율 r 의 연속복리로 할인한 값 exp(−rT) 를 써서, 한 시기에 y 를 n 번 붙인 것이 이율 log(1 + y) 의 연속복리와 같다는 것, (1 + rt)^n ≤ exp(nrt), (1 + rT/n)^n 이 exp(rT) 로 수렴한다는 것을 증명한다. 차례로 (5)의 (ii), (4)의 부등식, (4)의 극한에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
0부터 번호가 붙은 실수 $c_0, \dots, c_n$은 [[telescoping-sum|망원 합]]의 것이고, 합 $\sum_{k=0}^{n}$은 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 것이다. 양수 $a$의 거듭제곱 $a^x$($x$는 실수)는 [[real-power|양수의 실수 거듭제곱]]의 것이고 $e^x$는 지수함수의 값이다. 시각은 $0, 1, 2, \dots$이고, 이웃한 두 시각의 사이를 한 **시기**(period)라 한다.

**이자율.** 한 시기의 **이자율**(interest rate)은 $i > -1$인 실수 $i$이다. 이자율이 $i$라는 것은 한 시기마다 금액에 $1 + i$를 곱한다는 약속이다. 곧 금액 $A$는 $k$시기 뒤에 $(1 + i)^kA$가 된다. 이렇게 이자에도 이자를 붙이는 것을 **복리**(compound interest)라 한다. $i$는 $0$이거나 음수여도 된다.

**현금흐름과 현재가치.** $n$이 $0$ 이상인 정수일 때 0부터 번호가 붙은 실수 $c = (c_0, \dots, c_n)$을 $n$시기의 **현금흐름**(cash flow)이라 한다. $c_k$는 시각 $k$에 받는 금액이고, 음수이면 내는 금액이다. $i > -1$일 때
$$
\operatorname{pv}(c; i) = \sum_{k=0}^{n} c_k(1 + i)^{-k}
$$
을 이자율 $i$에서 $c$의 **현재가치**(present value)라 한다.

다음이 성립한다. $c = (c_0, \dots, c_n)$은 현금흐름이고 $i > -1$이다.

1. (선형성과 미루기)
   - (i) $c'$도 $n$시기의 현금흐름이고 $\alpha$, $\beta$가 실수이면 $\operatorname{pv}(\alpha c + \beta c'; i) = \alpha\operatorname{pv}(c; i) + \beta\operatorname{pv}(c'; i)$이다. 여기서 $\alpha c + \beta c'$의 $k$번째 값은 $\alpha c_k + \beta c'_k$이다.
   - (ii) $j$가 $0$ 이상인 정수이고 $c''$이 $c$를 $j$시기 미룬 현금흐름, 곧 $0 \le k < j$에서 $c''_k = 0$이고 $j \le k \le n + j$에서 $c''_k = c_{k-j}$인 것이면 $\operatorname{pv}(c''; i) = (1 + i)^{-j}\operatorname{pv}(c; i)$이다.
2. (잔액) $b_0 = c_0$이고 $1 \le k \le n$에서
   $$
   b_k = (1 + i)b_{k-1} + c_k
   $$
   인 실수 $b_0, \dots, b_n$이 정확히 하나 있고, $0 \le k \le n$에서
   $$
   \begin{aligned}
   b_k &= \sum_{l=0}^{k} c_l(1 + i)^{k-l} \\
   &= (1 + i)^k\sum_{l=0}^{k} c_l(1 + i)^{-l}
   \end{aligned}
   $$
   이다. 특히 $b_n = (1 + i)^n\operatorname{pv}(c; i)$이다. $b_k$를 시각 $k$의 **잔액**(balance)이라 한다.
3. (이자율에 따른 변화) $i$에서의 값이 $\operatorname{pv}(c; i)$인 함수 $(-1, \infty) \to \mathbb{R}$는 연속이다. $1 \le k \le n$인 모든 $k$에서 $c_k \ge 0$이고 그 가운데 양수가 있으면 이 함수는 순감소이다.
4. (나누어 붙이는 이자) $x \ge 0$이고 $m$이 자연수이면 $(1 + x/m)^m \le e^x$이고, 등호는 정확히 $x = 0$일 때 성립한다. $m$번째 항이 $(1 + x/m)^m$인 수열은 $e^x$로 수렴한다.
5. (같은 결과를 주는 이자율)
   - (i) $m$이 자연수이면 $(1 + i_m)^m = 1 + i$인 실수 $i_m > -1$은 정확히 하나 있고, $i_m = (1 + i)^{1/m} - 1$이다.
   - (ii) $e^y = 1 + i$인 실수 $y$는 정확히 하나 있고, $y = \ln(1 + i)$이다. 이 $y$를 이자율 $i$의 **연속이율**(continuously compounded rate)이라 한다. 모든 정수 $k \ge 0$에서 $(1 + i)^{-k} = e^{-yk}$이다.
:::

:::english
Times are $0, 1, 2, \dots$; the interval between consecutive times is a **period**. Powers $a^x$ with $a > 0$ are real powers.

**Interest rate.** An **interest rate** per period is a real number $i > -1$; it means that an amount is multiplied by $1 + i$ in each period, so that $A$ becomes $(1 + i)^kA$ after $k$ periods (**compound interest**). The rate may be $0$ or negative.

**Cash flow and present value.** For an integer $n \ge 0$, a family of reals $c = (c_0, \dots, c_n)$ is called a **cash flow** of $n$ periods; $c_k$ is the amount received at time $k$ (paid, if negative). For $i > -1$ the **present value** of $c$ at rate $i$ is $\operatorname{pv}(c; i) = \sum_{k=0}^{n} c_k(1 + i)^{-k}$.

Let $c = (c_0, \dots, c_n)$ be a cash flow and $i > -1$.

1. (Linearity and delay)
   - (i) If $c'$ is also a cash flow of $n$ periods and $\alpha, \beta \in \mathbb{R}$, then $\operatorname{pv}(\alpha c + \beta c'; i) = \alpha\operatorname{pv}(c; i) + \beta\operatorname{pv}(c'; i)$, where the $k$-th value of $\alpha c + \beta c'$ is $\alpha c_k + \beta c'_k$.
   - (ii) If $j \ge 0$ is an integer and $c''$ is $c$ delayed by $j$ periods, that is $c''_k = 0$ for $0 \le k < j$ and $c''_k = c_{k-j}$ for $j \le k \le n + j$, then $\operatorname{pv}(c''; i) = (1 + i)^{-j}\operatorname{pv}(c; i)$.
2. (Balance) There is exactly one family $b_0, \dots, b_n$ of reals with $b_0 = c_0$ and $b_k = (1 + i)b_{k-1} + c_k$ for $1 \le k \le n$, and for $0 \le k \le n$ we have $b_k = \sum_{l=0}^{k} c_l(1 + i)^{k-l} = (1 + i)^k\sum_{l=0}^{k} c_l(1 + i)^{-l}$. In particular $b_n = (1 + i)^n\operatorname{pv}(c; i)$. The number $b_k$ is called the **balance** at time $k$.
3. (Dependence on the rate) The function $(-1, \infty) \to \mathbb{R}$ with value $\operatorname{pv}(c; i)$ at $i$ is continuous. If $c_k \ge 0$ for all $1 \le k \le n$ and some of these are positive, it is strictly decreasing.
4. (Compounding more often) If $x \ge 0$ and $m$ is a natural number, then $(1 + x/m)^m \le e^x$, with equality exactly when $x = 0$. The sequence with $m$-th term $(1 + x/m)^m$ converges to $e^x$.
5. (Equivalent rates)
   - (i) For a natural number $m$ there is exactly one real $i_m > -1$ with $(1 + i_m)^m = 1 + i$, namely $i_m = (1 + i)^{1/m} - 1$.
   - (ii) There is exactly one real $y$ with $e^y = 1 + i$, namely $y = \ln(1 + i)$. It is called the **continuously compounded rate** of $i$. For every integer $k \ge 0$, $(1 + i)^{-k} = e^{-yk}$.
:::

## 직관

시각이 다른 금액은 그대로 더할 수 없습니다. 길이를 더할 때 센티미터와 인치를 먼저 한 단위로 바꾸듯, 금액도 먼저 한 시각으로 옮깁니다. 이자율 $i$의 약속에서는 한 시각 뒤로 옮길 때 $1 + i$를 곱하고 앞으로 당길 때 $1 + i$로 나눕니다. 모두 시각 $0$으로 당겨 더한 것이 현재가치입니다. 비유에서 단위를 바꾸는 비율이 $(1 + i)^{-k}$입니다. $i \ne 0$이면 이 비율이 시각마다 다르다는 것이 길이의 경우와 다른 점입니다.

(2)는 어느 시각으로 옮겨 더해도 같은 정보를 얻는다는 말입니다. 통장의 잔액은 지금까지의 돈을 모두 시각 $k$로 옮겨 더한 것이고, 마지막 잔액은 현재가치에 $(1 + i)^n$을 곱한 것입니다. $(1 + i)^n$은 양수이므로 마지막 잔액과 현재가치의 부호가 같습니다.

현재가치는 이 항목에서 정의일 뿐입니다. 이 값이 거래되는 가격이어야 하는 까닭은 시장과 차익거래를 정한 뒤에야 말할 수 있습니다.

## 증명

:::idea
모두 $(1 + i)^k$을 묶어 내는 계산이다. 이자율에 따른 변화는 항마다 보고, 나누어 붙이는 이자는 $\ln$의 어림 하나로 본다.
:::

:::hint
(2)는 $k$에 관한 귀납법이다. $b_{k-1}$의 식에 $1 + i$를 곱하면 지수가 하나씩 커진다.
:::

:::hint
(4)에서 $(1 + x/m)^m$의 로그는 $m\ln(1 + x/m)$이다. $\ln u \le u - 1$을 쓴다.
:::

:::proof
$i > -1$이므로 $1 + i > 0$이고, 정수 $k$에서 $(1 + i)^{-k}$은 [[real-power|양수의 실수 거듭제곱]]의 것이다. 그 항목의 (4)의 (ii)의 지수법칙을 쓴다.

**(1)** (i) [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 (5)와 (4)에 의해 합은 선형이다.

(ii) $0 \le k < j$인 항은 $0$이다. $j = 0$이면 $c'' = c$이다. $j \ge 1$이면 같은 항목의 (3)에 의해
$$
\operatorname{pv}(c''; i) = \sum_{k=j}^{n+j} c_{k-j}(1 + i)^{-k}
$$
이고, 첨자를 $j$만큼 옮기면([[splitting-and-shifting-finite-sums|유한 합의 쪼개기와 첨자 옮기기]]의 (2)를 한 칸 옮긴 항에 쓴 것) 오른쪽은
$$
\begin{aligned}
&\sum_{k=0}^{n} c_k(1 + i)^{-k-j} \\
&\quad = (1 + i)^{-j}\operatorname{pv}(c; i)
\end{aligned}
$$
이다.

**(2)** 첫째 식의 오른쪽을 $b_k$라 두자. $b_0 = c_0$이다. $1 \le k \le n$이면 $(1 + i)(1 + i)^{k-1-l} = (1 + i)^{k-l}$이므로
$$
\begin{aligned}
&(1 + i)b_{k-1} + c_k \\
&\quad = \sum_{l=0}^{k-1} c_l(1 + i)^{k-l} + c_k(1 + i)^0 \\
&\quad = b_k
\end{aligned}
$$
이다. 따라서 조건을 만족하는 것이 있다. 조건은 $b_0$을 정하고 $b_{k-1}$이 정해지면 $b_k$를 정하므로, 번호에 관한 [[mathematical-induction|수학적 귀납법]]에 의해 그런 것은 하나뿐이다. 둘째 식은 $(1 + i)^{k-l} = (1 + i)^k(1 + i)^{-l}$에서 나오고, $k = n$으로 두면 마지막 말이 나온다.

**(3)** $0 \le k \le n$인 정수 $k$마다 $i$에서의 값이 $(1 + i)^{-k}$인 함수는 연속함수 $i + 1$과 연속함수 $x^{-k}$의 합성이므로([[real-power|양수의 실수 거듭제곱]]의 (7)의 (ii)에 의해 뒤의 것은 미분가능하고 [[differentiable-implies-continuous|미분가능하면 연속]]이다) [[composition-of-continuous-functions|연속함수의 합성]]의 (2)에 의해 연속이다. 상수배와 유한 합도 연속이다([[finite-sums-of-functions|함수의 유한 합]]의 (6)의 (ii)).

$-1 < i < i'$이라 하자. $k \ge 1$이면 $-k < 0$이므로 양수의 실수 거듭제곱의 (6)의 (ii)에 의해 $(1 + i')^{-k} < (1 + i)^{-k}$이다. $c_k \ge 0$이면 $c_k(1 + i')^{-k} \le c_k(1 + i)^{-k}$이고, $c_k > 0$이면 진짜 부등식이다. $k = 0$인 항은 두 쪽에서 모두 $c_0$이다. 더하면 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (7)에 의해 $\operatorname{pv}(c; i') < \operatorname{pv}(c; i)$이다.

**(4)** $x = 0$이면 두 쪽이 모두 $1$이다. $x > 0$이면 $1 + x/m > 1$이므로 [[natural-logarithm|자연로그]]의 (6)에 의해 $\ln(1 + x/m) < x/m$이다. 따라서
$$
\begin{aligned}
(1 + x/m)^m &= e^{m\ln(1 + x/m)} \\
&< e^x
\end{aligned}
$$
이다([[exponential-function|지수함수]]의 (2)). 극한은 [[limit-of-compound-interest|복리의 극한]]의 (2)이다.

**(5)** (i) 양수의 실수 거듭제곱의 (3)에 의해 $s^m = 1 + i$인 양수 $s$는 정확히 하나이고 $s = (1 + i)^{1/m}$이다. $i_m > -1$과 $1 + i_m > 0$은 같은 말이므로 $i_m = s - 1$이다.

(ii) 지수함수의 (1)에 의해 그런 $y$는 $\ln(1 + i)$ 하나이다. 이때 $(1 + i)^{-k} = (e^y)^{-k} = e^{-yk}$이다(양수의 실수 거듭제곱의 (4)의 (iii)).
:::

## 예시와 반례

:::example[두 번 받는 돈의 현재가치]
$c = (0, 110, 121)$이고 $i = 1/10$이면 $\operatorname{pv}(c; i) = 110 \cdot 10/11 + 121 \cdot 100/121 = 100 + 100 = 200$입니다. 잔액은 $b_0 = 0$, $b_1 = 110$, $b_2 = 110 \cdot 11/10 + 121 = 242$이고, (2)대로 $(11/10)^2 \cdot 200 = 242$입니다.
:::

:::example[한 해의 이자를 나누어 붙이기]
한 해의 이자율을 $x = 1/5$로 적어 놓고 이자를 한 해에 $m$번 나누어 붙이면 한 해 뒤의 배수는 $(1 + x/m)^m$입니다. $m = 1$이면 $1.2$, $m = 2$이면 $1.21$, $m = 4$이면 $(21/20)^4 = 194481/160000$으로 $1.2155$쯤입니다. 아무리 잘게 나누어도 (4)에 의해 $e^{1/5}$보다 작고, $e^{1/5}$은 $1.2214$쯤입니다(반올림한 값).
:::

:::counterexample[받을 돈 가운데 음수가 있는 현금흐름]
(3)의 순감소에는 부호의 조건이 있어야 합니다. $c = (0, -1)$이면 $\operatorname{pv}(c; i) = -(1 + i)^{-1}$이고, 이것은 $i$가 커질수록 커집니다. 나중에 낼 돈은 이자율이 높을수록 지금의 값으로는 가벼운 빚입니다.
:::

## 확인 질문

:::check[이자율이 한 시기에 21% 일 때, 반 시기의 이자율로 같은 결과를 내려면 얼마여야 할까요?]
(5)의 (i)에서 $m = 2$이고 $i_2 = (121/100)^{1/2} - 1 = 11/10 - 1 = 1/10$입니다. $21\%$의 반인 $10.5\%$가 아닙니다. $10.5\%$를 두 번 붙이면 $1.105^2 = 1.221025$로 $1.21$보다 큽니다.
:::

:::check[이자율이 0 이면 현재가치는 무엇일까요?]
모든 $k$에서 $(1 + 0)^{-k} = 1$이므로 $\operatorname{pv}(c; 0) = c_0 + c_1 + \cdots + c_n$입니다. 시각을 옮겨도 금액이 달라지지 않습니다.
:::
