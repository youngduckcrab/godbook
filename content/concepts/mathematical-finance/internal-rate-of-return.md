---
title: 내부수익률
title_en: Internal Rate of Return
aliases: [IRR, 부호가 한 번 바뀌는 현금흐름, 내부수익률의 유일성, internal rate of return, net present value]
kind: theorem
field: mathematical-finance
msc: ["91G30", "26C10"]
level: undergrad
summary: 현금흐름의 현재가치를 0 으로 만드는 이자율을 내부수익률이라 한다. 낼 돈이 모두 받을 돈보다 먼저 오면 내부수익률이 정확히 하나 있고 현재가치의 부호를 가른다는 것을 증명한다. 부호가 여러 번 바뀌면 둘이거나 없을 수 있고, 내부수익률의 크기가 현재가치의 크기를 정하지 않는다는 것을 예로 보인다.
requires: [present-value, order-properties-of-reals, real-power, linearity-and-order-of-finite-sums, differentiable-implies-continuous, finite-sums-of-functions, intermediate-value-theorem]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "files/FoundationsFE/DeterministicCashFlows.pdf, 1.3절 Internal Rate of Return, Definition 5, 식 (1), Exercise 1 (p.2), 1.4절 Project Evaluation Criteria: NPV versus IRR (p.2–3)"
    checked: original
    note: "Exercise 1 은 c_0 < 0 이고 k ≥ 1 에서 c_k ≥ 0 일 때 0 = c_0 + c_1 z + … + c_n z^n 의 양의 근이 하나뿐이고, 모든 c_k 의 합이 양수이면 내부수익률이 양수임을 보이라고 한다. 풀이는 싣지 않는다. (1)은 낼 돈이 처음 여러 시각에 걸쳐 있어도 되게 넓힌 것이고 (2)가 둘째 물음이다. 받을 돈이 모두 0 이면 양의 근이 없으므로 이 항목은 양수인 항이 있다고 가정한다. 출처는 일반적인 현금흐름에서 근이 없거나 하나이거나 n 개까지일 수 있다고 적는다. 1.4절은 현재가치가 가장 큰 사업을 고르는 기준과 내부수익률이 가장 큰 사업을 고르는 기준을 견주고, 두 기준의 추천이 서로 다르더라도 조정할 수 있는 경우가 많다고 적는다(p.3)."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
이자율 $i > -1$, 현금흐름 $c = (c_0, \dots, c_n)$과 현재가치 $\operatorname{pv}(c; i)$는 [[present-value|이자와 현재가치]]의 것이다. $n$은 자연수이다.

**내부수익률.** $\operatorname{pv}(c; i) = 0$인 실수 $i > -1$을 $c$의 **내부수익률**(internal rate of return, IRR)이라 한다.

**부호가 한 번 바뀐다.** 현금흐름 $c$의 **부호가 음에서 양으로 한 번 바뀐다**는 것은 정확히, $0 \le m < n$인 정수 $m$이 있어 다음 둘이 성립할 때이다.

- $0 \le k \le m$인 모든 $k$에서 $c_k \le 0$이고, 그 가운데 $c_k < 0$인 것이 있다.
- $m < k \le n$인 모든 $k$에서 $c_k \ge 0$이고, 그 가운데 $c_k > 0$인 것이 있다.

다음이 성립한다.

1. (하나뿐인 내부수익률) $c$의 부호가 음에서 양으로 한 번 바뀌면 $c$의 내부수익률 $i^*$은 정확히 하나 있다. 이자율 $i$에 대하여 $i < i^*$이면 $\operatorname{pv}(c; i) > 0$이고, $i > i^*$이면 $\operatorname{pv}(c; i) < 0$이다.
2. (내부수익률의 부호) (1)에서 $i^* > 0$인 것은 정확히 $c_0 + \cdots + c_n > 0$일 때이고, $i^* = 0$인 것은 정확히 $c_0 + \cdots + c_n = 0$일 때이다.
3. (빌리는 쪽) $-c$의 부호가 음에서 양으로 한 번 바뀌면 $c$의 내부수익률 $i^*$은 정확히 하나 있고, $i < i^*$이면 $\operatorname{pv}(c; i) < 0$, $i > i^*$이면 $\operatorname{pv}(c; i) > 0$이다.
4. (부호가 두 번 바뀌는 예) $(-1, 5, -6)$의 내부수익률은 $1$과 $2$ 둘이다. $(1, -1, 1)$의 내부수익률은 없다.
5. (내부수익률과 현재가치의 크기) $c = (-100, 150)$과 $c' = (-100, 0, 196)$의 내부수익률은 각각 $1/2$과 $2/5$이지만, 이자율 $0$에서 현재가치는 각각 $50$과 $96$이다.
:::

:::english
Let $i > -1$ be an interest rate, $c = (c_0, \dots, c_n)$ a cash flow with $n$ a natural number, and $\operatorname{pv}(c; i)$ its present value.

**Internal rate of return.** A real number $i > -1$ with $\operatorname{pv}(c; i) = 0$ is called an **internal rate of return** (IRR) of $c$.

**One sign change.** The cash flow $c$ **changes sign once from negative to positive** exactly when there is an integer $m$ with $0 \le m < n$ such that: $c_k \le 0$ for all $0 \le k \le m$ with $c_k < 0$ for some of them; and $c_k \ge 0$ for all $m < k \le n$ with $c_k > 0$ for some of them.

1. (A single IRR) If $c$ changes sign once from negative to positive, then $c$ has exactly one internal rate of return $i^*$. For an interest rate $i$, $\operatorname{pv}(c; i) > 0$ if $i < i^*$, and $\operatorname{pv}(c; i) < 0$ if $i > i^*$.
2. (Sign of the IRR) In (1), $i^* > 0$ exactly when $c_0 + \cdots + c_n > 0$, and $i^* = 0$ exactly when $c_0 + \cdots + c_n = 0$.
3. (The borrower's side) If $-c$ changes sign once from negative to positive, then $c$ has exactly one internal rate of return $i^*$, with $\operatorname{pv}(c; i) < 0$ for $i < i^*$ and $\operatorname{pv}(c; i) > 0$ for $i > i^*$.
4. (Examples with two sign changes) The cash flow $(-1, 5, -6)$ has exactly the two internal rates of return $1$ and $2$. The cash flow $(1, -1, 1)$ has none.
5. (IRR and the size of the present value) The cash flows $c = (-100, 150)$ and $c' = (-100, 0, 196)$ have internal rates of return $1/2$ and $2/5$ respectively, but at rate $0$ their present values are $50$ and $96$ respectively.
:::

## 직관

먼저 돈을 내고 나중에 받는 계약을 생각합니다. 이자율이 오르면 먼 시각의 돈일수록 현재의 값이 더 큰 비율로 줄어듭니다. 받을 돈이 낼 돈보다 모두 뒤에 있으면, 마지막으로 낼 시각 $m$을 기준으로 옮겨 볼 때 낼 돈의 무게는 커지거나 그대로이고 받을 돈의 무게는 줄어듭니다. 그래서 한쪽으로만 기우는 저울처럼 평형이 되는 이자율이 한 번만 나타납니다.

부호가 여러 번 바뀌면 저울의 양쪽 무게가 함께 변해 평형이 여러 번 나타나거나 한 번도 나타나지 않을 수 있습니다.

내부수익률은 현금흐름 하나의 성질이고, 금액의 크기나 기간의 길이를 담지 않습니다. (5)의 두 현금흐름은 처음에 내는 돈이 같지만 받는 시각과 금액이 달라, 두 기준이 매기는 순서가 이자율 $0$에서 서로 다릅니다. 어느 기준이 옳은지는 이 정리가 말하는 것이 아닙니다.

## 증명

:::idea
$z = (1 + i)^{-1}$의 함수로 바꾸고 $z^m$으로 나눈다. 그러면 모든 항이 줄지 않는 함수가 되고 적어도 하나는 순증가이다.
:::

:::hint
$k < m$이면 $z^{k-m}$은 순감소이고 $c_k \le 0$이다. 곱 $c_kz^{k-m}$은 어떻게 변하는가?
:::

:::hint
양의 값과 음의 값을 갖는 $z$를 계수로 직접 적을 수 있다. 음의 값은 $z \le 1$인 작은 $z$에서, 양의 값은 $z \ge 1$인 큰 $z$에서 찾는다.
:::

:::proof
$z > 0$에서 $f(z) = \sum_{k=0}^{n} c_kz^k$로 두면 $\operatorname{pv}(c; i) = f\bigl((1 + i)^{-1}\bigr)$이다. $i$를 $(1 + i)^{-1}$로 보내는 함수는 $(-1, \infty)$에서 $(0, \infty)$로의 순감소인 전단사이다. $z > 0$의 상대는 $i = z^{-1} - 1$이다([[order-properties-of-reals|실수의 순서의 성질]]의 (6)의 (ii)).

**(1)** $m$을 정의의 정수라 하고 $z > 0$에서
$$
g(z) = z^{-m}f(z) = \sum_{k=0}^{n} c_kz^{k-m}
$$
으로 둔다. $z^{-m} > 0$이므로 $f(z)$와 $g(z)$의 부호는 같다.

*$g$는 순증가이고 연속이다.* [[real-power|양수의 실수 거듭제곱]]의 (6)의 (ii)에 의해 $z^{k-m}$은 $k < m$이면 순감소, $k = m$이면 상수, $k > m$이면 순증가이다. $k \le m$이면 $c_k \le 0$이므로 $c_kz^{k-m}$은 단조증가이고, $k > m$이면 $c_k \ge 0$이므로 역시 단조증가이며, $k > m$이고 $c_k > 0$인 항은 순증가이다. 그런 항이 있으므로 합 $g$는 순증가이다([[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (7)). 각 항이 연속이므로(양수의 실수 거듭제곱의 (7)의 (ii)와 [[differentiable-implies-continuous|미분가능하면 연속]]) 합도 연속이다([[finite-sums-of-functions|함수의 유한 합]]의 (6)의 (ii)).

*음의 값.* $c_r < 0$인 $r \le m$을 잡고 $C = \sum_{k=m+1}^{n} c_k$로 두면 $C > 0$이다. $0 < z \le 1$이면 $k \le m$에서 $z^{k-m} \ge 1$이고 $c_k \le 0$이므로 $c_kz^{k-m} \le c_k \le 0$이며, $k > m$에서 $z^{k-m} \le z$이므로 $c_kz^{k-m} \le c_kz$이다. 따라서 $g(z) \le c_r + Cz$이다. $z_1 = \min\{1, -c_r/(2C)\}$로 두면 $g(z_1) \le c_r/2 < 0$이다.

*양의 값.* $c_p > 0$인 $p > m$을 잡고 $B = -\sum_{k=0}^{m} c_k$로 두면 $B > 0$이다. $z \ge 1$이면 $k \le m$에서 $z^{k-m} \le 1$이므로 $c_kz^{k-m} \ge c_k$이고, $z^{p-m} \ge z$이다. 따라서 $g(z) \ge -B + c_pz$이다. $z_2 = \max\{1, 2B/c_p\}$로 두면 $g(z_2) \ge B > 0$이다.

$g(z_1) < 0 < g(z_2)$이고 $g$가 순증가이므로 $z_1 < z_2$이다. [[intermediate-value-theorem|사잇값 정리]]의 (1)에 의해 $g(z^*) = 0$인 $z^* > 0$이 있고, 순증가이므로 하나뿐이며 $z < z^*$이면 $g(z) < 0$, $z > z^*$이면 $g(z) > 0$이다. $i^* = 1/z^* - 1$로 두면 $i < i^*$인 것과 $(1 + i)^{-1} > z^*$인 것이 같은 말이므로 결론이 나온다.

**(2)** $\operatorname{pv}(c; 0) = c_0 + \cdots + c_n$이다. (1)에 의해 이 수가 양수인 것은 정확히 $0 < i^*$일 때이고, $0$인 것은 정확히 $i^* = 0$일 때이다.

**(3)** $\operatorname{pv}(-c; i) = -\operatorname{pv}(c; i)$이므로(이자와 현재가치의 (1)) $c$와 $-c$의 내부수익률은 같다. $-c$에 (1)을 쓰고 부호를 바꾼다.

**(4)** $z > 0$이라 하자. $-1 + 5z - 6z^2 = -(2z - 1)(3z - 1)$이므로 $0$이 되는 $z$는 $1/2$과 $1/3$이고, $i = 1/z - 1$은 $1$과 $2$이다. $1 - z + z^2 = (z - 1/2)^2 + 3/4 > 0$이므로 $(1, -1, 1)$의 내부수익률은 없다.

**(5)** $-100 + 150z = 0$인 $z$는 $2/3$이고 $i = 1/2$이다. $-100 + 196z^2 = 0$인 $z > 0$은 $5/7$이고 $i = 2/5$이다. 이자율 $0$에서 현재가치는 모든 항의 합이므로 $50$과 $96$이다.
:::

## 예시와 반례

:::example[두 번 내고 한 번 받는 현금흐름]
$c = (-50, -60, 120)$은 $m = 1$로 부호가 한 번 바뀝니다. 합이 $10 > 0$이므로 (2)에 의해 내부수익률은 양수입니다. $z$의 식 $-50 - 60z + 120z^2 = 0$의 양의 근은 $z = (3 + \sqrt{69})/12$로 $0.9422$쯤이고, $i^*$은 $0.0613$쯤입니다(반올림한 값).
:::

:::counterexample[합이 음수인 현금흐름]
$c = (-100, 90)$의 내부수익률은 $-1/10$입니다. 내부수익률은 음수일 수 있습니다. 이자율이 $-1/10$보다 작을 때에만 현재가치가 양수입니다.
:::

:::counterexample[내부수익률이 둘인 현금흐름의 부호]
$c = (-1, 5, -6)$의 현재가치는 이자율이 $1$과 $2$ 사이일 때에만 양수입니다. 예를 들어 $i = 3/2$이면 $z = 2/5$이고 $-1 + 2 - 24/25 = 1/25$입니다. $i = 0$이면 $-2$, $i = 4$이면 $-1 + 1 - 6/25 = -6/25$입니다. "이자율이 내부수익률보다 낮으면 현재가치가 양수"라는 말을 쓸 수 없습니다.
:::

## 확인 질문

:::check[부호가 음에서 양으로 한 번 바뀌는 현금흐름의 모든 금액을 세 배로 하면 내부수익률은 어떻게 될까요?]
그대로입니다. $\operatorname{pv}(3c; i) = 3\operatorname{pv}(c; i)$이므로 $0$이 되는 이자율이 같습니다. 현재가치는 세 배가 됩니다.
:::

:::check[시각 0 에 가격 A 를 내고 시각 1, 2, 3 에 1 씩 받는 현금흐름의 내부수익률이 0 이라면 A 는 얼마일까요?]
(2)에 의해 $-A + 3 = 0$이므로 $A = 3$입니다. 이자율 $0$에서는 연금의 현재가치가 받는 횟수와 같다는 것과 맞습니다.
:::
