---
title: "라마누잔 합동식: 법 7"
title_en: "Ramanujan's Congruence Modulo 7"
aliases: ["p(7n+5) ≡ 0 (mod 7)", "Ramanujan congruence mod 7"]
kind: theorem
field: number-theory
msc: ["11P83", "05A17"]
level: undergrad
summary: "7n + 5 의 분할의 개수가 7 로 나누어떨어진다는 라마누잔의 합동식을, 야코비의 세제곱 등식을 제곱하여 증명한다."
requires: [ring, integers-modulo-n, formal-power-series, q-shifted-factorial, summable-family-of-power-series, partition-generating-function, jacobi-cube-identity, power-series-congruences-modulo-a-prime, ramanujan-congruence-modulo-5]
proof: full
sources:
  - ref: gnang-zeilberger-ramanujan-congruences
    loc: "Preamble, p. 1; p(7n+5) is divisible by 7, p. 2; Extending Hirschhorn’s Method, p. 4; SECOND Encore: Infinitely Many Congruences, p. 7"
    checked: original
    note: "(1)의 진술과 증명의 길. 출처는 생성함수를 E(q)³ 의 제곱을 E(q)⁷ 으로 나눈 꼴로 쓰고, 법 7 로 E(q)³ ≡ J₀ + J₁ + J₃ 임을 쓴다. 하디의 책에 실린 증명을 다듬은 것이라고 적는다. 4쪽은 E(q)³ 의 몇 제곱을 쓸지를 (αℓ − a)/3 이 정수인 가장 작은 α 로 정하는데, 확인 질문 '법 $7$에서 $(q; q)_{\\infty}^3$의 세제곱이 아니라 제곱을 쓴 까닭은?'이 ℓ = 7, a = 1 인 경우이다. 7쪽은 이 증명을 법 12 로 7 이나 11 과 합동인 소수 ℓ 로 넓힌 명제와 그 증명의 개요를 적는다."
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "4.5. References, p. 273"
    checked: original
    note: "라마누잔이 1919년에 발견한 세 합동식의 둘째로 진술하고, 증명은 다른 책들을 가리킨다."
  - ref: garvan-dyson-rank-conjectures
    loc: "1. Some guesses in the theory of partitions, (1.2), p. 1"
    checked: original
    note: "(1)의 진술."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\operatorname{pt}(n)$은 [[partition-generating-function|분할의 개수]]이고, $(q; q)_{\infty}$는 [[q-shifted-factorial|q-포흐하머 기호]]의 것을 [[formal-power-series|형식적 멱급수환]] $\mathbb{Z}[[{q}]]$에서 쓴 것이다. $n$은 $0$ 이상인 정수이다.

1. (라마누잔 합동식) $7 \mid \operatorname{pt}(7n + 5)$이다.
2. (무한곱의 거듭제곱) $k \ge 1$인 정수이면 $(q; q)_{\infty}^{7k-1}$의 $7n + 5$차 계수는 $7$로 나누어떨어진다.
:::

:::english
$\operatorname{pt}(n)$ is the number of partitions of $n$, and $(q; q)_{\infty}$ is as in the entry on the $q$-Pochhammer symbol, taken in the ring $\mathbb{Z}[[{q}]]$ of formal power series. Here $n$ is an integer with $n \ge 0$.

1. (Ramanujan's congruence) $7 \mid \operatorname{pt}(7n + 5)$.
2. (Powers of the infinite product) If $k \ge 1$ is an integer, then the coefficient of degree $7n + 5$ of $(q; q)_{\infty}^{7k-1}$ is divisible by $7$.
:::

## 직관

$6 = 3 \cdot 2$이므로 $(q; q)_{\infty}^6$은 $(q; q)_{\infty}^3$의 제곱입니다. 법 $7$에서는 이 제곱만 보면 됩니다.

삼각수를 $7$로 나눈 나머지는 $0$, $1$, $3$, $6$입니다. 이 가운데 $6$은 $k = 3, 10, 17, \dots$에서만 나오고, 그때 계수 $2k + 1 = 7, 21, 35, \dots$은 $7$의 배수입니다. 그래서 법 $7$로는 $0$, $1$, $3$만 남습니다.

$0$, $1$, $3$에서 둘을 (같은 것도 허락하여) 골라 더하면 $0, 1, 2, 3, 4, 6$이 나오고 $5$만 빠집니다. 빠진 자리가 (1)의 $5$입니다.

## 증명

:::idea
$(q; q)_{\infty}^6$을 $(q; q)_{\infty}^3$의 제곱으로 보고 지수를 $7$로 나눈 나머지를 따진다.
:::

:::hint
지수가 $6$과 합동인 항의 계수를 보라.
:::

:::proof
$S = \mathbb{Z}_7[[{q}]]$라 하고 $J = (q; q)_{\infty}^3 \in S$라 하자. 나머지 부분 $J_{\langle s \rangle}$은 법 $7$에 대한 것이다([[power-series-congruences-modulo-a-prime|소수를 법으로 한 멱급수의 거듭제곱]]).

**$J$의 지수.** [[jacobi-cube-identity|야코비의 세제곱 등식]]의 (2)를 $R = \mathbb{Z}_7$에 쓰면
$$
J = \sum_{k \ge 0} (-1)^k [2k + 1]\, q^{k(k+1)/2}
$$
이다. $k$를 $k + 7$로 바꾸면 $k(k+1)/2$는 $7(k + 4)$만큼, $2k + 1$은 $14$만큼 커지므로 둘을 $7$로 나눈 나머지는 $k$를 $7$로 나눈 나머지로 정해진다.

| $k$ | $k(k+1)/2$ | $2k + 1$ |
|---|---|---|
| 0 | 0 | 1 |
| 1 | 1 | 3 |
| 2 | 3 | 5 |
| 3 | 6 | 0 |
| 4 | 3 | 2 |
| 5 | 1 | 4 |
| 6 | 0 | 6 |

표는 두 수를 $7$로 나눈 나머지이다. 지수가 $6$과 합동인 항은 $k \equiv 3$인 것뿐이고 그 계수는 $[0]$이다. 지수가 $2$, $4$, $5$와 합동인 항은 없다. 따라서 $s \in \{2, 4, 5, 6\}$이면 $J_{\langle s \rangle} = 0$이다.

**제곱.** 위 항목의 (4)의 (ii)에 의해 $(J^2)_{\langle 5 \rangle}$는 $0$ 이상 $6$ 이하인 정수의 순서쌍 $(s_1, s_2)$ 가운데 $s_1 + s_2 \equiv 5 \pmod 7$인 것에 걸친 $J_{\langle s_1 \rangle} J_{\langle s_2 \rangle}$의 합이다. $s_1$과 $s_2$가 모두 $\{0, 1, 3\}$에 속하면 합은 $0$, $1$, $2$, $3$, $4$, $6$ 가운데 하나이므로 $5$와 합동이 아니다. 그러므로 합의 모든 항에는 $0$인 인수가 있고 $(J^2)_{\langle 5 \rangle} = 0$이다.

**결론.** $J^2$은 $\mathbb{Z}[[{q}]]$의 $(q; q)_{\infty}^6$을 법 $7$로 옮긴 멱급수이다. 따라서 $n \equiv 5 \pmod 7$인 모든 $n \ge 0$에서 $(q; q)_{\infty}^6$의 $n$차 계수는 $7$의 배수이다. $6 = 7 \cdot 1 - 1$이므로 위 항목의 (6)에 의해 그런 모든 $n$에서 $7 \mid \operatorname{pt}(n)$이다. 이것이 (1)이다. 같은 (6)을 아무 $k \ge 1$에 거꾸로 쓰면 (2)이다.
:::

## 예시와 반례

:::example[작은 값]
$\operatorname{pt}(5) = 7$, $\operatorname{pt}(12) = 77$, $\operatorname{pt}(19) = 490$, $\operatorname{pt}(26) = 2436 = 7 \cdot 348$입니다. $19 = 5 \cdot 3 + 4 = 7 \cdot 2 + 5$이므로 $\operatorname{pt}(19)$는 [[ramanujan-congruence-modulo-5|법 5의 합동식]]에도 걸리고, $490$은 $35$의 배수입니다.
:::

:::example[(2)에서 $k = 1$]
$$
\begin{aligned}
&(q; q)_{\infty}^6 \\
&\quad = 1 - 6q + 9q^2 + 10q^3 \\
&\qquad - 30q^4 + 0q^5 + 11q^6 \\
&\qquad + 42q^7 + 0q^8 - 70q^9 \\
&\qquad + 18q^{10} - 54q^{11} \\
&\qquad + 49q^{12} + \cdots
\end{aligned}
$$
에서 $5$차 계수는 $0$, $12$차 계수는 $49$입니다.
:::

:::counterexample[다른 나머지]
$n = 0, 1, 2, 3, 4, 6$에서 $\operatorname{pt}(n)$은 차례로 $1, 1, 2, 3, 5, 11$이고 어느 것도 $7$의 배수가 아닙니다. 그러므로 (1)의 $5$를 $0$ 이상 $6$ 이하인 다른 정수로 바꾼 주장은 모두 $n = 0$에서 거짓입니다.
:::

## 확인 질문

:::check[법 $7$에서 $(q; q)_{\infty}^3$의 세제곱이 아니라 제곱을 쓴 까닭은?]
$(q; q)_{\infty}$의 지수가 $7k - 1$이어야 분할의 개수로 돌아갈 수 있습니다. $6 = 7 \cdot 1 - 1$은 $3$의 배수이므로 $(q; q)_{\infty}^3$의 제곱이 됩니다. 세제곱이면 지수가 $9$인데 $9 = 7k - 1$인 정수 $k$는 없습니다. 법 $5$에서는 $9 = 5 \cdot 2 - 1$이라 세제곱이 맞습니다.
:::

:::check[$n \ge 0$이고 $n \equiv 19 \pmod{35}$이면 $35 \mid \operatorname{pt}(n)$인가?]
그렇습니다. $19 \equiv 4 \pmod 5$이고 $19 \equiv 5 \pmod 7$이므로 두 합동식에서 $5$와 $7$이 모두 $\operatorname{pt}(n)$을 나눕니다. $5$와 $7$은 서로 다른 소수이므로 $35$도 나눕니다.
:::
