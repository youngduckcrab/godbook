---
title: 조기 행사
title_en: Early Exercise
aliases: [미국형 콜의 조기 행사, 조기 행사의 이득, early exercise, American call]
kind: theorem
field: mathematical-finance
msc: ["91G20", "60G42"]
level: undergrad
summary: 이자가 음수가 아니고 주식이 배당을 주지 않는 완비 시장에서, 가격이 0 일 때의 값이 0 이하인 볼록함수로 정한 보수는 끝까지 기다리는 것이 최적이고 미국형과 유럽형의 가격이 같음을 증명한다. 콜이 이 경우이고, 풋에서는 이자가 없을 때 성립하며 이자가 있으면 부등식만 남는다.
requires: [american-option-price, multi-period-market, fundamental-theorem-multi-period, snell-envelope, optimal-stopping-in-finite-time, finite-supermartingale, finite-martingale, conditional-expectation-as-a-function, conditional-expectation, jensen-inequality-for-expectation, convex-function, expectation, linearity-of-expectation, absolute-value]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "MartingalePricingDiscreteModels.pdf, Appendix B, Theorem 16 과 그 증명, Remark 8 (p.26–27)"
    checked: original
    note: "출처는 콜에서 할인한 보수가 하방 마팅게일임을 보이고, Remark 8 에서 볼록한 보수로 넓어지며 옌센 부등식을 쓴다고만 말한다. 이 항목은 볼록한 보수에서 증명하고 g(0) ≤ 0 이라는 조건을 진술에 넣는다. 출처의 Remark 8 은 이 조건을 적지 않는다."
  - ref: lorig-introduction-to-financial-derivatives
    loc: "Theorem 2.11.1 과 그 증명 (p.33–34); Exercise 3.6 (p.63), 풀이 (p.174)"
    checked: original
    note: "출처는 콜의 가격의 아래쪽 경계로 증명하고, 같은 논법이 풋에는 통하지 않는다고 덧붙인다. Exercise 3.6 은 이자가 없는 한 시기의 이항 모형에서 볼록한 보수이면 기다리는 것이, 오목한 보수이면 바로 행사하는 것이 가장 큰 값을 준다는 문제이고, 볼록한 쪽은 (3)의 N = 1 인 경우와 같은 발상이다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Models/Binomial/AmericanParity.lean, americanPrice_call_sub_put_mem_Icc (86행); MertonAmericanCallTree.lean, bermudanCallPrice_eq_binomialPrice (271행), americanCallPrice_eq_binomialPrice (284행)"
    checked: original
    note: "86행은 (4)의 두 부등식을, 284행은 이율이 0 이상일 때의 (2)를 이항 모형에서 진술한다. 271행은 행사할 수 있는 시각을 일부로 줄인 경우이다. 이 항목은 완비인 유한 시장에서, 자산 0 의 가격이 상태에 따라 달라도 되는 꼴로 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$N$시기의 유한 시장에 차익거래가 없고 완비라고 하자. 시장의 말과 $S^0_t$, $S^i_t$, $Z_{\le t}$는 [[multi-period-market|여러 시기의 유한 시장]]의 것이고, 하나뿐인 위험중립 확률 $q$와 $\mathbb{E}_q$, 미국형 청구권 $Y_0, \dots, Y_N$과 그 가격 $\Pi_t$, 유럽형은 [[american-option-price|미국형 옵션의 가격]]의 것이다. 유럽형 $Y_N$의 시각 $t$의 가격은 $S^0_t\,\mathbb{E}_q(Y_N/S^0_N \mid Z_{\le t})$이다. 최적 멈춤 시각은 [[optimal-stopping-in-finite-time|유한 시각의 최적 정지]]의 것이고, $(\Omega, q)$ 위에서 할인한 보수 $Y_t/S^0_t$에 관한 것이다.

자산 가운데 하나를 골라 **주식**이라 하고 그 가격을 $S_0, \dots, S_N$으로 쓴다. 자산 $0$은 아니다. 모든 $t$에서 $S_t \ge 0$이라 하자. 이 시장에는 배당이 없다. 볼록은 [[convex-function|볼록함수]]의 것이고 $a^+ = \max\{a, 0\}$이다([[absolute-value|절댓값]]의 $\max$).

다음이 성립한다.

1. (**볼록한 보수**) $0 \le t < N$인 모든 $t$에서 $S^0_t \le S^0_{t+1}$이라 하자. $g : [0, \infty) \to \mathbb{R}$가 볼록이고 $g(0) \le 0$이면, $Y_t = g(S_t)$로 정한 미국형 청구권에서 $Y_0/S^0_0, \dots, Y_N/S^0_N$은 $(\Omega, q)$ 위의 하방 마팅게일이다. 따라서 모든 $t$에서 미국형의 가격 $\Pi_t$는 유럽형 $g(S_N)$의 가격과 같고, 값이 $N$인 상수함수는 최적 멈춤 시각이다.
2. (**콜**) $K \ge 0$이고 모든 $t < N$에서 $S^0_t \le S^0_{t+1}$이면, 미국형 콜 $Y_t = (S_t - K)^+$의 가격은 모든 시각에 유럽형 콜의 가격과 같다.
3. (이자가 없을 때) 모든 $t$에서 $S^0_t = S^0_0$이면, 모든 볼록함수 $g : [0, \infty) \to \mathbb{R}$에서 (1)의 결론이 성립한다. 특히 미국형 풋 $Y_t = (K - S_t)^+$의 가격은 유럽형 풋의 가격과 같다.
4. (콜과 미국형 풋) $K \ge 0$이고 모든 $t < N$에서 $S^0_t \le S^0_{t+1}$이라 하자. 행사가격이 $K$인 콜의 시각 $0$의 가격을 $c_0$, 미국형 풋의 시각 $0$의 가격을 $p_0$이라 하면
   $$
   \begin{aligned}
   S_0 - K &\le c_0 - p_0 \\
   &\le S_0 - K\,\mathbb{E}_q\Bigl(\frac{S^0_0}{S^0_N}\Bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
Assume that a finite market with $N$ periods has no arbitrage and is complete. The vocabulary of markets and $S^0_t$, $S^i_t$, $Z_{\le t}$ are as in the entry on finite markets with several periods; the unique risk-neutral probability $q$ and $\mathbb{E}_q$, American claims $Y_0, \dots, Y_N$ with their prices $\Pi_t$, and European claims are as in the entry on the price of an American option. The time-$t$ price of the European claim $Y_N$ is $S^0_t\,\mathbb{E}_q(Y_N/S^0_N \mid Z_{\le t})$. Optimal stopping times are as in the entry on optimal stopping in finite time, for the discounted reward $Y_t/S^0_t$ on $(\Omega, q)$.

Choose one of the assets other than asset $0$, call it the **stock**, and write $S_0, \dots, S_N$ for its prices. Assume $S_t \ge 0$ for all $t$. There are no dividends in this market. Convexity is as in the entry on convex functions, and $a^+ = \max\{a, 0\}$ (with $\max$ as in the entry on absolute value).

The following hold.

1. (**Convex payoffs**) Assume $S^0_t \le S^0_{t+1}$ for all $t$ with $0 \le t < N$. If $g : [0, \infty) \to \mathbb{R}$ is convex and $g(0) \le 0$, then for the American claim $Y_t = g(S_t)$ the sequence $Y_0/S^0_0, \dots, Y_N/S^0_N$ is a submartingale on $(\Omega, q)$. Hence for all $t$ the American price $\Pi_t$ equals the price of the European claim $g(S_N)$, and the constant function with value $N$ is an optimal stopping time.
2. (**Calls**) If $K \ge 0$ and $S^0_t \le S^0_{t+1}$ for all $t < N$, then the price of the American call $Y_t = (S_t - K)^+$ equals the price of the European call at every time.
3. (Without interest) If $S^0_t = S^0_0$ for all $t$, then the conclusion of (1) holds for all convex functions $g : [0, \infty) \to \mathbb{R}$. In particular the price of the American put $Y_t = (K - S_t)^+$ equals the price of the European put.
4. (Calls and American puts) Let $K \ge 0$ and $S^0_t \le S^0_{t+1}$ for all $t < N$. If $c_0$ is the time-$0$ price of the call and $p_0$ the time-$0$ price of the American put, both with strike price $K$, then
   $$
   \begin{aligned}
   S_0 - K &\le c_0 - p_0 \\
   &\le S_0 - K\,\mathbb{E}_q\Bigl(\frac{S^0_0}{S^0_N}\Bigr).
   \end{aligned}
   $$
:::

## 직관

콜을 일찍 행사하면 주식을 일찍 받는 대신 $K$를 일찍 냅니다. 배당이 없는 시장에서는 주식을 일찍 받아도 더 얻는 것이 없습니다. $K$를 늦게 내면 이자가 음수가 아닌 한 손해가 아니고, 그동안 가격이 $K$ 아래로 내려가면 사지 않을 수도 있습니다. 세 가지 모두 기다리는 쪽이 못하지 않습니다.

풋은 $K$를 받는 계약이므로 첫째와 둘째가 반대입니다. 일찍 행사하면 $K$를 일찍 받습니다. 이자가 있으면 이것이 이득이 될 수 있고, 가격이 오르면 팔지 않아도 되는 권리의 값과 견주어야 합니다. 이자가 없으면 일찍 받을 까닭이 사라지므로 풋에서도 기다리는 것이 못하지 않습니다.

(1)의 조건 $g(0) \le 0$이 두 경우를 가릅니다. 콜의 보수는 가격이 $0$일 때 $0$이고 풋의 보수는 $K$입니다. 정리는 기다리는 것이 최적 가운데 하나라고 말할 뿐이고, 일찍 행사해도 같은 값을 얻는 경우가 있습니다.

## 증명

:::idea
$g(\lambda x) \le \lambda g(x)$($0 \le \lambda \le 1$)로 할인의 비율을 함수 안으로 넣고, 역사마다 옌센 부등식을 씁니다.
:::

:::hint
$\lambda = S^0_t/S^0_{t+1}$로 두면 $\lambda S_{t+1}$의 조건부 기댓값은 $S_t$입니다.
:::

:::proof
**1의 증명.** $0 \le t < N$이라 하고 $\lambda = S^0_t/S^0_{t+1}$로 두자. 가정에 의해 모든 상태에서 $0 < \lambda \le 1$이다. $x \ge 0$이면 $\lambda x = (1 - \lambda) \cdot 0 + \lambda x$이므로 $g$의 볼록과 $g(0) \le 0$에 의해
$$
\begin{aligned}
g(\lambda x) &\le (1 - \lambda)g(0) + \lambda g(x) \\
&\le \lambda g(x)
\end{aligned}
$$
이다. 따라서
$$
\frac{g(S_{t+1})}{S^0_{t+1}} = \frac{\lambda g(S_{t+1})}{S^0_t} \ge \frac{g(\lambda S_{t+1})}{S^0_t}
$$
이다. 이것을 (★)이라 하자.

$h \in Z_{\le t}(\Omega)$를 고정하고 $F = \{Z_{\le t} = h\}$라 하자. $q > 0$이므로 $F$의 확률은 양수이다. $S^0_t$와 $S_t$는 $F$ 위에서 상수이고 그 값을 $a$, $x$라 하자. 할인가격 $S_t/S^0_t$가 $(\Omega, q)$ 위의 마팅게일이므로
$$
\begin{aligned}
\mathbb{E}_q(\lambda S_{t+1} \mid F) &= a\,\mathbb{E}_q\Bigl(\frac{S_{t+1}}{S^0_{t+1}} \Bigm| F\Bigr) \\
&= a \cdot \frac xa = x
\end{aligned}
$$
이다. $F$가 주어졌을 때의 조건부 기댓값은 이산 확률공간 $(\Omega, q(\cdot \mid F))$의 기댓값이고([[conditional-expectation|조건부 기댓값]]), $\lambda S_{t+1}$의 값은 $[0, \infty)$에 든다. [[jensen-inequality-for-expectation|기댓값의 옌센 부등식]]의 (3)에 의해
$$
\mathbb{E}_q\bigl(g(\lambda S_{t+1}) \mid F\bigr) \ge g(x)
$$
이다. (★)과 합치면 $\mathbb{E}_q(Y_{t+1}/S^0_{t+1} \mid F) \ge g(x)/a$이고, 오른쪽은 $F$ 위의 $Y_t/S^0_t$의 값이다. [[conditional-expectation-as-a-function|함수로서의 조건부 기댓값]]의 (7)에 의해 하방 마팅게일이다.

[[snell-envelope|스넬 포락]]의 (3)의 (ii)에 의해 $U_t = \mathbb{E}_q(Y_N/S^0_N \mid Z_{\le t})$이고, $S^0_t$를 곱하면 두 가격이 같다. $t = 0$에서 기댓값을 취하면 $\mathbb{E}_q(Y_N/S^0_N) = \mathbb{E}_q(U_0)$이므로 [[optimal-stopping-in-finite-time|유한 시각의 최적 정지]]의 (1)의 (iii)에 의해 값이 $N$인 상수함수는 최적이다.

**2의 증명.** $g(x) = (x - K)^+$는 두 아핀 함수의 최댓값이므로 볼록이고([[convex-function|볼록함수]]의 (2)의 (ii)와 (5)의 (i)), $K \ge 0$이므로 $g(0) = 0$이다. (1)을 쓴다.

**3의 증명.** $\lambda = 1$이므로 (★)이 $g(0)$의 부호와 상관없이 등호로 성립한다. (1)의 나머지 증명이 그대로 통한다. $(K - x)^+$도 볼록이다.

**4의 증명.** (2)에 의해 콜이 미국형이든 유럽형이든 $c_0$은 같다. 할인한 주식의 가격은 마팅게일이므로 모든 멈춤 시각 $\tau$에서 $S^0_0\,\mathbb{E}_q(S_\tau/S^0_\tau) = S_0$이다. 실수 $z$에서 $(K - z)^+ = (z - K)^+ + K - z$임을 쓴다.

왼쪽 부등식: $\tau$를 풋의 최적 멈춤 시각이라 하자. [[american-option-price|미국형 옵션의 가격]]의 (2)와 $S^0_0 \le S^0_\tau$에 의해
$$
\begin{aligned}
p_0 &= S^0_0\,\mathbb{E}_q\Bigl(\frac{(K - S_\tau)^+}{S^0_\tau}\Bigr) \\
&= S^0_0\,\mathbb{E}_q\Bigl(\frac{(S_\tau - K)^+}{S^0_\tau}\Bigr) \\
&\quad + K\,\mathbb{E}_q\Bigl(\frac{S^0_0}{S^0_\tau}\Bigr) - S_0 \\
&\le c_0 + K - S_0
\end{aligned}
$$
이다.

오른쪽 부등식: 같은 항목의 (2)에 의해 $p_0$은 유럽형 풋의 가격 이상이므로
$$
\begin{aligned}
p_0 &\ge S^0_0\,\mathbb{E}_q\Bigl(\frac{(K - S_N)^+}{S^0_N}\Bigr) \\
&= c_0 + K\,\mathbb{E}_q\Bigl(\frac{S^0_0}{S^0_N}\Bigr) - S_0
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[가격의 제곱을 받는 계약]
$g(x) = x^2$은 볼록이고 $g(0) = 0$이므로, 이자가 음수가 아니면 $S_t^2$을 받는 미국형 계약은 끝까지 기다리는 것이 최적입니다. $g(x) = x$이면 할인한 보수가 마팅게일이라 언제 행사해도 값이 같습니다. 최적 멈춤 시각이 하나뿐이라는 말은 아닙니다.
:::

:::counterexample[이자가 있을 때의 풋]
한 시기의 시장에서 $S^0_0 = 1$, $S^0_1 = \tfrac54$이고 주식의 가격이 $4$에서 $8$이나 $2$로 간다고 합시다. $q$는 $\tfrac12$씩입니다. 행사가격이 $10$인 풋을 지금 행사하면 $6$을 받고, 기다리는 값은 $\tfrac45 \cdot \tfrac{2 + 8}{2} = 4$입니다. 미국형의 가격은 $6$, 유럽형은 $4$입니다. $g(x) = (10 - x)^+$는 볼록이지만 $g(0) = 10 > 0$이라 (1)의 조건을 만족하지 않습니다.
:::

:::counterexample[자산 0 의 가격이 내려갈 때의 콜]
한 시기의 시장에서 $S^0_0 = 1$, $S^0_1 = \tfrac34$이고 주식의 가격이 $8$에서 $16$이나 $4$로 간다고 합시다. 할인가격이 마팅게일이려면 오를 확률은 $\tfrac16$입니다. 행사가격이 $2$인 콜을 지금 행사하면 $6$을 받고, 기다리는 값은 $\tfrac43\bigl(\tfrac16 \cdot 14 + \tfrac56 \cdot 2\bigr) = \tfrac{16}{3} < 6$입니다. (2)의 조건 $S^0_t \le S^0_{t+1}$이 깨졌습니다.
:::

## 확인 질문

:::check[(4)에서 이자가 없으면 두 부등식은 무엇이 되는가?]
$S^0_0/S^0_N = 1$이므로 양쪽이 모두 $S_0 - K$가 되어 $c_0 - p_0 = S_0 - K$입니다. (3)에 의해 미국형 풋의 가격이 유럽형과 같으므로 풋–콜 패리티와 같은 식입니다.
:::

:::check[콜을 일찍 행사해도 손해가 없는 경우가 있는가?]
있습니다. $K = 0$이면 콜의 보수는 $S_t$이고 할인한 보수가 마팅게일이므로 모든 멈춤 시각이 최적입니다. (2)는 기다리는 것이 최적이라고만 말하고, 일찍 행사하면 반드시 손해라고는 말하지 않습니다.
:::
