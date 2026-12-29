---
title: "라마누잔 합동식: 법 5"
title_en: "Ramanujan's Congruence Modulo 5"
aliases: ["라마누잔 합동식", "p(5n+4) ≡ 0 (mod 5)", "Ramanujan's partition congruences", "Ramanujan congruence mod 5"]
kind: theorem
field: number-theory
msc: ["11P83", "05A17"]
level: undergrad
summary: "5n + 4 의 분할의 개수가 5 로 나누어떨어진다는 라마누잔의 합동식을 증명한다. 야코비의 세제곱 등식에서 지수를 5 로 나눈 나머지와 계수를 함께 살핀다."
requires: [ring, integers-modulo-n, formal-power-series, q-shifted-factorial, summable-family-of-power-series, partition-generating-function, jacobi-cube-identity, power-series-congruences-modulo-a-prime]
proof: full
sources:
  - ref: gnang-zeilberger-ramanujan-congruences
    loc: "Preamble, p. 1; p(5n+4) is divisible by 5, pp. 1–2"
    checked: original
    note: "(1)의 진술과 증명의 길. 출처는 생성함수를 E(q)³ 의 세제곱을 E(q)¹⁰ 으로 나눈 꼴로 쓰고, 법 5 로 E(q)³ ≡ J₀ + J₁ 임을 쓴다. 이 증명은 하디의 책에 실린 것을 다듬은 것이라고 적는다."
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "4.5. References, p. 273"
    checked: original
    note: "세 합동식(법 5, 7, 11)을 라마누잔이 1919년에 발견했다고 적는다. 첫째 합동식은 5n + 4 의 분할의 개수의 생성함수를 무한곱으로 쓴 등식에서도 나온다고 하고, 그 등식의 증명은 다른 책들을 가리킨다."
  - ref: garvan-dyson-rank-conjectures
    loc: "1. Some guesses in the theory of partitions, (1.1), pp. 1–2"
    checked: original
    note: "(1)의 진술. 확인 질문 '이 증명은 $5n + 4$의 분할을 개수가 같은 다섯 묶음으로 나누는 방법도 주는가?'는 여기에 적힌 다이슨의 물음과 같은 종류이고, 다이슨은 분할의 랭크를 5 로 나눈 나머지가 그렇게 나눈다고 추측했다."
  - ref: bal-bhatnagar-partition-frequency
    loc: "7. Application 3: Infinite families of congruences, (6.1), p. 23, Theorem 7.1 (4), pp. 26–27"
    checked: original
    note: "유리수 r 에 대하여 1/(q; q)∞ 의 r제곱의 5m + 4 차 계수에 관한 합동식을 r ≡ 1 (mod 5) 일 때 진술한다. r = 1 이면 (1)이고 r = 1 − 5k 이면 (2)이다. 출처의 증명은 이 멱급수의 계수의 점화식에 대한 귀납으로, 이 항목의 증명과 다르다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\operatorname{pt}(n)$은 [[partition-generating-function|분할의 개수]]이고, $(q; q)_{\infty}$는 [[q-shifted-factorial|q-포흐하머 기호]]의 것을 [[formal-power-series|형식적 멱급수환]] $\mathbb{Z}[[{q}]]$에서 쓴 것이다. $n$은 $0$ 이상인 정수이다.

1. (라마누잔 합동식) $5 \mid \operatorname{pt}(5n + 4)$이다.
2. (무한곱의 거듭제곱) $k \ge 1$인 정수이면 $(q; q)_{\infty}^{5k-1}$의 $5n + 4$차 계수는 $5$로 나누어떨어진다.
:::

:::english
$\operatorname{pt}(n)$ is the number of partitions of $n$, and $(q; q)_{\infty}$ is as in the entry on the $q$-Pochhammer symbol, taken in the ring $\mathbb{Z}[[{q}]]$ of formal power series. Here $n$ is an integer with $n \ge 0$.

1. (Ramanujan's congruence) $5 \mid \operatorname{pt}(5n + 4)$.
2. (Powers of the infinite product) If $k \ge 1$ is an integer, then the coefficient of degree $5n + 4$ of $(q; q)_{\infty}^{5k-1}$ is divisible by $5$.
:::

## 직관

분할의 개수를 다섯 개씩 끊어 적어 봅시다.

| | | | | |
|---|---|---|---|---|
| 1 | 1 | 2 | 3 | 5 |
| 7 | 11 | 15 | 22 | 30 |
| 42 | 56 | 77 | 101 | 135 |
| 176 | 231 | 297 | 385 | 490 |

마지막 열이 모두 $5$의 배수입니다. (1)은 이 열이 끝까지 그렇다는 말입니다.

법 $5$로 볼 때에는 생성함수 대신 $(q; q)_{\infty}^9$을 보아도 됩니다. $9 = 3 \cdot 3$이므로 이것은 $(q; q)_{\infty}^3$의 세제곱입니다. 야코비의 세제곱 등식에 의해 $(q; q)_{\infty}^3$의 지수는 삼각수 $0, 1, 3, 6, 10, \dots$이고, 삼각수를 $5$로 나눈 나머지는 $0$, $1$, $3$뿐입니다. 나머지가 $3$인 항의 계수는 $5$, $-15$, $25$처럼 모두 $5$의 배수입니다.

그래서 법 $5$로는 나머지가 $0$이나 $1$인 지수만 남습니다. 그런 지수 셋을 더하면 나머지가 $0$, $1$, $2$, $3$ 가운데 하나이고 $4$에는 닿지 못합니다.

## 증명

:::idea
$(q; q)_{\infty}^9$을 $(q; q)_{\infty}^3$의 세제곱으로 보고 지수를 $5$로 나눈 나머지를 따진다.
:::

:::hint
$k(k+1)/2$를 $5$로 나눈 나머지와 $2k + 1$을 $5$로 나눈 나머지를 $k = 0, 1, 2, 3, 4$에서 나란히 적어 보라.
:::

:::proof
$S = \mathbb{Z}_5[[{q}]]$라 하고 $J = (q; q)_{\infty}^3 \in S$라 하자. 나머지 부분 $J_{\langle s \rangle}$은 법 $5$에 대한 것이다([[power-series-congruences-modulo-a-prime|소수를 법으로 한 멱급수의 거듭제곱]]).

**$J$의 지수.** [[jacobi-cube-identity|야코비의 세제곱 등식]]의 (2)를 $R = \mathbb{Z}_5$에 쓰면
$$
J = \sum_{k \ge 0} (-1)^k [2k + 1]\, q^{k(k+1)/2}
$$
이다. $k$를 $k + 5$로 바꾸면 $k(k+1)/2$는 $5(k + 3)$만큼, $2k + 1$은 $10$만큼 커지므로 둘을 $5$로 나눈 나머지는 $k$를 $5$로 나눈 나머지로 정해진다.

| $k$ | $k(k+1)/2$ | $2k + 1$ |
|---|---|---|
| 0 | 0 | 1 |
| 1 | 1 | 3 |
| 2 | 3 | 0 |
| 3 | 1 | 2 |
| 4 | 0 | 4 |

표는 두 수를 $5$로 나눈 나머지이다. 지수가 $3$과 합동인 항은 $k \equiv 2$인 것뿐이고 그 계수는 $[0]$이다. 지수가 $2$나 $4$와 합동인 항은 없다. 따라서 $J_{\langle 2 \rangle} = J_{\langle 3 \rangle} = J_{\langle 4 \rangle} = 0$이다.

**세제곱.** 위 항목의 (4)의 (ii)에 의해 $(J^3)_{\langle 4 \rangle}$는 $\{0, 1, 2, 3, 4\}$의 원소의 길이 $3$인 열 $(s_1, s_2, s_3)$ 가운데 $s_1 + s_2 + s_3 \equiv 4 \pmod 5$인 것에 걸친 $J_{\langle s_1 \rangle} J_{\langle s_2 \rangle} J_{\langle s_3 \rangle}$의 합이다. 모든 $s_i$가 $0$이나 $1$이면 합은 $0$ 이상 $3$ 이하이므로 $4$와 합동이 아니다. 그러므로 합의 모든 항에는 $J_{\langle 2 \rangle}$, $J_{\langle 3 \rangle}$, $J_{\langle 4 \rangle}$ 가운데 하나가 인수로 있고, $(J^3)_{\langle 4 \rangle} = 0$이다.

**결론.** $J^3$은 $\mathbb{Z}[[{q}]]$의 $(q; q)_{\infty}^9$을 법 $5$로 옮긴 멱급수이다. 따라서 $n \equiv 4 \pmod 5$인 모든 $n \ge 0$에서 $(q; q)_{\infty}^9$의 $n$차 계수는 $5$의 배수이다. $9 = 5 \cdot 2 - 1$이므로 위 항목의 (6)에 의해 그런 모든 $n$에서 $5 \mid \operatorname{pt}(n)$이다. 이것이 (1)이다. 같은 (6)을 아무 $k \ge 1$에 거꾸로 쓰면 (2)이다.
:::

## 예시와 반례

:::example[작은 값]
$\operatorname{pt}(4) = 5$, $\operatorname{pt}(9) = 30$, $\operatorname{pt}(14) = 135$, $\operatorname{pt}(19) = 490$, $\operatorname{pt}(24) = 1575$입니다. 모두 $5$의 배수입니다.
:::

:::example[(2)에서 $k = 1$]
$$
\begin{aligned}
&(q; q)_{\infty}^4 \\
&\quad = 1 - 4q + 2q^2 + 8q^3 \\
&\qquad - 5q^4 - 4q^5 - 10q^6 \\
&\qquad + 8q^7 + 9q^8 + 0q^9 \\
&\qquad + 14q^{10} - \cdots
\end{aligned}
$$
에서 $4$차 계수는 $-5$, $9$차 계수는 $0$입니다. $6$차 계수 $-10$도 $5$의 배수이지만, $1$차 계수 $-4$가 아니므로 나머지가 $1$인 자리 전체가 그런 것은 아닙니다.
:::

:::counterexample[다른 나머지와 법 $25$]
$\operatorname{pt}(0) = 1$, $\operatorname{pt}(1) = 1$, $\operatorname{pt}(2) = 2$, $\operatorname{pt}(3) = 3$이므로, (1)의 $4$를 $0$, $1$, $2$, $3$으로 바꾼 주장은 모두 $n = 0$에서 거짓입니다. 법을 $25$로 바꾼 주장도 $\operatorname{pt}(4) = 5$에서 거짓입니다.
:::

## 역사와 맥락

Grinberg 의 강의록은 법 $5$, $7$, $11$의 세 합동식을 라마누잔이 1919년에 발견했다고 적습니다. Gnang 과 Zeilberger 의 글에 따르면 이 항목의 증명과 [[ramanujan-congruence-modulo-7|법 7의 합동식]]의 증명은 하디의 책 "Ramanujan"에 실린 것을 조금 다듬은 것입니다.

## 확인 질문

:::check[증명에서 야코비의 세제곱 등식의 계수 $2k + 1$이 쓰이는 곳은 어디인가?]
지수가 법 $5$로 $3$과 합동인 항을 없애는 곳입니다. 그 항들이 남아 있었다면 $3 + 1 + 0 = 4$이므로 $J^3$에 지수가 $4$와 합동인 항이 생길 수 있습니다.
:::

:::check[이 증명은 $5n + 4$의 분할을 개수가 같은 다섯 묶음으로 나누는 방법도 주는가?]
주지 않습니다. 증명은 멱급수의 계수를 법 $5$로 비교할 뿐이고 분할 하나하나를 다루지 않습니다.
:::
