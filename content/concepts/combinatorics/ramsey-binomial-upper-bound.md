---
title: 램지 수의 이항계수 상한
title_en: The Binomial Upper Bound for Ramsey Numbers
aliases: [에르되시–세케레시 상한, 램지 수의 상한, Erdős–Szekeres bound, binomial bound for Ramsey numbers]
kind: theorem
field: combinatorics
msc: ["05D10", "05C55"]
level: undergrad
summary: "램지 수 R(s, t) 는 이항계수 C(s + t − 2, s − 1) 이하이다. 점화식 R(s, t) ≤ R(s − 1, t) + R(s, t − 1) 이 파스칼 규칙과 같은 꼴이라는 것을 쓴다. 따라서 R(s, s) ≤ 4ˢ⁻¹ 이고, R(3, t) 의 2배는 t(t + 1) 이하이다."
requires: [prime-number, well-ordering-principle, mathematical-induction, prime-power-divisors, binomial-coefficient, central-binomial-coefficient-bounds, ramsey-number]
proof: full
sources:
  - ref: keller-trotter-applied-combinatorics
    loc: "A First Taste of Ramsey Theory, Theorem (Ramsey's Theorem for Graphs)의 증명, source/ch_probmeth.ptx:51–70; Estimating Ramsey Numbers, source/s_ramsey_estimatesize.ptx:1–17"
    checked: original
    note: "출처의 증명은 R(m, n) 이 있고 C(m + n − 2, m − 1) 이하라는 것을 m + n 에 대한 귀납으로 한꺼번에 보인다. m ≤ 2 이거나 n ≤ 2 인 경우는 'trivial' 이라 하고 t = 5 이하를 귀납의 바탕으로 둔다. (1)과 같은 결론이다. 이 항목은 존재와 점화식을 '두 색의 램지 수'에서 이미 증명했으므로 파스칼 규칙만 쓰고, 한 인수가 1 인 경우를 바탕으로 둔다. s_ramsey_estimatesize.ptx:12–15 는 R(n, n) ≤ C(2n − 2, n − 1) 을 적고 오른쪽을 스털링 공식으로 2^{2n}/(4√(πn)) 에 가깝다고 어림한다. (2)는 그 앞부분에 4^{s−1} 이라는 더 거친 상한을 붙인 것이다."
  - ref: conlon-fox-sudakov-graph-ramsey-theory
    loc: "1 Introduction, p.2; 2.1 Complete graphs, p.3–4"
    checked: original
    note: "p.2 는 r(s, t) ≤ C(s + t − 2, s − 1) 을 Erdős 와 Szekeres 가 증명한 상한으로 적고, p.3 은 이것을 Erdős–Szekeres bound 라 부른다. 두 쪽 모두 s = t 이면 r(t) = O(4^t/√t) 가 나온다고 적는다. (2)는 같은 대입에서 √t 를 버리고 상수를 밝힌 꼴이다. p.3 은 이 상한의 증명이 r(s, t) ≤ r(s, t − 1) + r(s − 1, t) 에 기댄다고 적고 그 부등식을 증명한다. p.2 는 s 를 고정하면 r(s, t) ≤ t^{s−1} 이라고도 적는다. (3)은 s = 3 에서 이항계수를 그대로 계산한 것이다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "2.3 A first fact: The Ramsey number R(3, 3) = 6, Proposition 2.3.5 와 그 앞뒤 문단, p.17–18"
    checked: original
    note: "Proposition 2.3.5 는 꼭짓점이 C(r + s − 2, r − 1) 개 이상이면 서로 인접한 r 개나 서로 인접하지 않은 s 개가 있다는 것이고, 증명은 p.17 끝에서 다른 책에 맡긴다. 뒤 문단은 r = s = 3 에서는 이 수를 줄일 수 없지만 r = s = 4 에서는 20 대신 18 이 가장 좋은 값이라고 적고, 그 아래 표에 R(3, 4) = 9 를 적는다. 반례 '상한이 참값과 다른 경우'의 두 값이 그것이다."
  - ref: afp-ramsey-and-random-graphs
    loc: "thys/Ramsey_Bounds/Ramsey_Bounds.thy:510–537, 542–549"
    checked: original
    note: "형식 증명이다. 510 의 RN_le_choose_strong 이 (1)이고 증명은 k + l 에 대한 귀납과 502 의 점화식을 쓴다. 542 의 RN_le_power4 가 (2)의 R(s, s) ≤ 4^{s−1} 이다. 출처는 이항계수를 2 의 거듭제곱으로 어림해 얻고, 이 항목은 중심 이항계수의 어림을 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
램지 수 $\operatorname{R}(s, t)$는 [[ramsey-number|두 색의 램지 수]]의 것이고, 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이며, $0$ 이상인 정수를 지수로 하는 정수의 거듭제곱은 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이다. 다음이 성립한다. $s$와 $t$는 자연수이다.

1. $\operatorname{R}(s, t) \le C(s + t - 2, s - 1)$이다.
2. $\operatorname{R}(s, s) \le C(2s - 2, s - 1) \le 4^{s - 1}$이다.
3. $2 \cdot \operatorname{R}(3, t) \le t(t + 1)$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z3)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z6), (Z7)을 쓴다.
:::

:::english
The Ramsey number $\operatorname{R}(s, t)$ is as in the entry on Ramsey numbers for two colors, the binomial coefficient $C(n, k)$ as in the entry on binomial coefficients, and powers of integers with exponent an integer $\ge 0$ as in the entry on divisors of prime powers. The following hold. Here $s$ and $t$ are natural numbers.

1. $\operatorname{R}(s, t) \le C(s + t - 2, s - 1)$.
2. $\operatorname{R}(s, s) \le C(2s - 2, s - 1) \le 4^{s - 1}$.
3. $2 \cdot \operatorname{R}(3, t) \le t(t + 1)$.

In the proofs we use, for the arithmetic and the order of integers, (Z3) of the entry on prime numbers and the arithmetic rules, (Z6) and (Z7) of the statement of the well-ordering principle.
:::

## 직관

램지 수의 점화식 $\operatorname{R}(s, t) \le \operatorname{R}(s - 1, t) + \operatorname{R}(s, t - 1)$은 파스칼 규칙에서 등호를 부등호로 바꾼 것과 같은 모양입니다. 파스칼 삼각형에서 한 칸은 위의 두 칸의 합이고, 램지 수의 표에서 한 칸은 이웃한 두 칸의 합 이하입니다. 표의 가장자리에서는 둘 다 $1$입니다. 그러므로 가장자리에서 안쪽으로 한 칸씩 들어가면 램지 수가 이항계수를 넘지 못합니다.

이 상한이 말해 주는 것은 위쪽 한계뿐입니다. 아래 표의 수는 램지 수가 아니라 상한 $C(s + t - 2, s - 1)$의 값입니다. $s \le 2$이거나 $t \le 2$인 칸에서는 상한과 램지 수가 같습니다.

| | $t = 1$ | $t = 2$ | $t = 3$ | $t = 4$ |
|---|---|---|---|---|
| $s = 1$ | $1$ | $1$ | $1$ | $1$ |
| $s = 2$ | $1$ | $2$ | $3$ | $4$ |
| $s = 3$ | $1$ | $3$ | $6$ | $10$ |
| $s = 4$ | $1$ | $4$ | $10$ | $20$ |

## 증명

:::idea
$s + t$에 대한 귀납법이다. 한 인수가 $1$이면 두 쪽이 모두 $1$이고, 그렇지 않으면 점화식의 두 항을 귀납 가정으로 누른 뒤 파스칼 규칙으로 합친다. (2)와 (3)은 $s$를 정해 넣은 것이다.
:::

:::hint
$n = s + t - 3$으로 두면 파스칼 규칙이 $C(n + 1, s - 1) = C(n, s - 2) + C(n, s - 1)$입니다. $\operatorname{R}(s - 1, t)$와 $\operatorname{R}(s, t - 1)$의 상한의 위쪽 수가 모두 $n$이라는 것을 확인해 보세요.
:::

:::proof
**(1)의 증명.** $N \ge 2$인 정수 $N$에 대하여 "$s + t = N$인 모든 자연수 $s$, $t$에서 $\operatorname{R}(s, t) \le C(s + t - 2, s - 1)$이다"를 [[mathematical-induction|수학적 귀납법]]으로 보인다.

$s = 1$이면 [[ramsey-number|두 색의 램지 수]]의 (3)의 (ii)에 의해 $\operatorname{R}(1, t) = 1$이고, [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(t - 1, 0) = 1$이다. $t = 1$이면 같은 (3)의 (i)과 (ii)에 의해 $\operatorname{R}(s, 1) = \operatorname{R}(1, s) = 1$이고 $C(s - 1, s - 1) = 1$이다. 따라서 한 인수가 $1$이면 부등식이 (등호로) 성립하고, 특히 $N = 2$에서 성립한다.

$N$에서 성립한다고 하고 $s + t = N + 1$, $s \ge 2$, $t \ge 2$라 하자. $n = s + t - 3$으로 두면 $n \ge 1$이다. $(s - 1) + t = N$이고 $s + (t - 1) = N$이므로 귀납 가정에 의해
$$
\begin{gathered}
\operatorname{R}(s - 1, t) \le C(n, s - 2), \\
\operatorname{R}(s, t - 1) \le C(n, s - 1)
\end{gathered}
$$
이다. 두 색의 램지 수의 (4)의 (ii)와 (Z7), 이항계수의 파스칼 규칙에 의해
$$
\begin{aligned}
\operatorname{R}(s, t) &\le \operatorname{R}(s - 1, t) + \operatorname{R}(s, t - 1) \\
&\le C(n, s - 2) + C(n, s - 1) \\
&= C(n + 1, s - 1)
\end{aligned}
$$
이고 $n + 1 = s + t - 2$이다.

**(2)의 증명.** (1)에 $t = s$를 넣으면 첫째 부등식이다. $m = s - 1$은 $0$ 이상인 정수이고 $2s - 2 = 2m$이므로, 둘째 부등식은 [[central-binomial-coefficient-bounds|중심 이항계수의 어림]]의 (3)의 $C(2m, m) \le 4^m$이다.

**(3)의 증명.** (1)에 $s = 3$을 넣으면 $\operatorname{R}(3, t) \le C(t + 1, 2)$이다. 이항계수의 (4)와 (2)에 의해 $2 \cdot C(t + 1, 2) = (t + 1) \cdot C(t, 1) = (t + 1)t$이다. (Z3)에 의해 $2 \cdot \operatorname{R}(3, t) \le 2 \cdot C(t + 1, 2) = t(t + 1)$이다.
:::

## 예시와 반례

:::example[작은 s 에서의 상한]
$s = t = 3$이면 (1)은 $\operatorname{R}(3, 3) \le C(4, 2) = 6$입니다. (3)에 $t = 3$을 넣어도 $2 \cdot \operatorname{R}(3, 3) \le 12$로 같습니다. $t = 10$이면 (3)은 $\operatorname{R}(3, 10) \le 55$입니다. 곧 꼭짓점이 $55$개인 그래프에는 서로 인접한 세 꼭짓점이나 서로 인접하지 않은 열 꼭짓점이 있습니다. $s = 5$이면 (2)는 $\operatorname{R}(5, 5) \le C(8, 4) = 70 \le 4^4 = 256$입니다.
:::

:::counterexample[상한이 참값과 다른 경우]
(1)은 상한이고 등식이 아닙니다. $s = 3$, $t = 4$이면 $C(5, 2) = 10$이고, $s = t = 4$이면 $C(6, 3) = 20$입니다. 출처 Grinberg 는 $\operatorname{R}(3, 4) = 9$, $\operatorname{R}(4, 4) = 18$이라고 적습니다. 두 값 모두 상한보다 작습니다. 이 항목의 증명만으로는 어느 칸에서 등호가 깨지는지 알 수 없습니다. 점화식의 합을 $1$만큼 줄일 수 있는 경우가 있는데, 그 까닭은 다른 논법에서 나옵니다.
:::

## 확인 질문

:::check[s = 1 일 때 (2)는 무엇을 말하는가?]
$\operatorname{R}(1, 1) \le C(0, 0) \le 4^0$이고, 세 수가 모두 $1$입니다.
:::

:::check[R(2, t) 에 대한 상한은 얼마이고, 등호가 성립하는가?]
(1)에 $s = 2$를 넣으면 $C(t, 1) = t$입니다. [[ramsey-number|두 색의 램지 수]]의 (3)의 (ii)에 의해 $\operatorname{R}(2, t) = t$이므로 모든 자연수 $t$에서 등호가 성립합니다.
:::

:::check[(1)의 상한은 s 와 t 를 바꾸어도 같은가?]
같습니다. $n = s + t - 2$로 두면 $n - (s - 1) = t - 1$이므로 [[binomial-coefficient|이항계수]]의 (3)에 의해 $C(n, s - 1) = C(n, t - 1)$입니다. $\operatorname{R}(s, t) = \operatorname{R}(t, s)$와 들어맞습니다.
:::
