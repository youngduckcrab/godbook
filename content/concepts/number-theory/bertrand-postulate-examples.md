---
title: 베르트랑 공준의 예
title_en: Examples of Bertrand's Postulate
aliases: [10 과 20 사이의 소수, n = 10 에서의 베르트랑 공준, examples of Bertrand's postulate]
kind: proposition
field: number-theory
msc: ["11N05", "11A41"]
level: undergrad
summary: 10 < p ≤ 20 인 소수가 11, 13, 17, 19 의 넷이고 7 < q < 14 인 소수가 11, 13 의 둘임을 확인하고, n = 10 에서는 베르트랑의 소수가 없을 때의 위 어림이 중심 이항계수의 아래 어림보다 커서 증명의 모순이 생기지 않는다는 것을 로그로 보인다.
requires: [set, set-operations, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, square-root-exists, natural-logarithm, laws-of-logarithm, floor-function, prime-counting, binomial-coefficient, central-binomial-coefficient-bounds, chebyshev-bounds-examples, central-binomial-without-bertrand-prime, bertrand-postulate, bertrand-postulate-consequences]
proof: full
sources:
  - ref: paker-erdos-bertrand
    loc: 2.4절 (p.9), 2.5절 (p.10)
    checked: original
    note: "출처는 2.4절에서 n ≥ 4000 일 때 모순을 얻고, 2.5절에서 그보다 작은 n 을 소수의 목록 2, 3, 5, 7, 13, 23, 43, 83, 163, 317, 631, 1259, 2503, 4001 로 다룬다. 이 항목의 (2)는 작은 n 에서 목록이 필요한 까닭을 n = 10 의 수치로 보인다. 예시 'n = 10 에서 증명이 고르는 소수'의 13 은 출처의 목록에서 7 다음의 수이고, 예시 'p = 7 에서 따름의 소수'의 13 도 같은 수이다(p.10)."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(주 부등식의 문턱을 다시 계산, F(32) 와 소수 목록 확인). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
$\operatorname{Pr}(x)$는 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이고, $C(2n, n)$은 [[binomial-coefficient|이항계수]]의 것이며, $\ln$은 [[natural-logarithm|자연로그]]의 것이다. 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다.

다음이 성립한다.

1. ($n = 10$) $10 < p \le 20$인 소수는 정확히 $11$, $13$, $17$, $19$이다. 곧 $\operatorname{Pr}(20) - \operatorname{Pr}(10) = \{11, 13, 17, 19\}$이고, 그 가운데 $20$과 같은 것은 없다.
2. ($n = 10$에서의 두 어림) $\lfloor \sqrt{20} \rfloor = 4$이고 $\left\lfloor \frac{20}{3} \right\rfloor = 6$이다. 따라서 [[central-binomial-without-bertrand-prime|베르트랑의 소수가 없을 때의 위 어림]]의 (2)의 오른쪽은 $n = 10$에서 $3 \ln 20 + 6 \ln 4$이고, 다음이 성립한다.
   $$
   \begin{aligned}
   &(3 \ln 20 + 6 \ln 4) \\
   &\quad - (10 \ln 4 - \ln 10) \\
   &\quad = \ln 80000 - \ln 256 > 0
   \end{aligned}
   $$
3. ($p = 7$) $7 < q < 14$인 소수는 정확히 $11$과 $13$이다.
:::

:::english
$\operatorname{Pr}(x)$ is as in the entry on the set and number of primes up to $x$, $C(2n, n)$ is the binomial coefficient, $\ln$ is the natural logarithm, and $\lfloor x \rfloor$ is the floor.

The following hold.

1. ($n = 10$) The primes $p$ with $10 < p \le 20$ are exactly $11$, $13$, $17$, $19$; that is, $\operatorname{Pr}(20) - \operatorname{Pr}(10) = \{11, 13, 17, 19\}$, and none of them equals $20$.
2. (The two bounds at $n = 10$) $\lfloor \sqrt{20} \rfloor = 4$ and $\lfloor 20/3 \rfloor = 6$. Hence the right-hand side of (2) of the upper bound when there is no Bertrand prime is $3 \ln 20 + 6 \ln 4$ at $n = 10$, and
   $$
   \begin{aligned}
   &(3 \ln 20 + 6 \ln 4) \\
   &\quad - (10 \ln 4 - \ln 10) \\
   &\quad = \ln 80000 - \ln 256 > 0.
   \end{aligned}
   $$
3. ($p = 7$) The primes $q$ with $7 < q < 14$ are exactly $11$ and $13$.
:::

## 직관

[[bertrand-postulate|베르트랑 공준]]은 모든 $n$에 소수가 있다고 말하지만, 증명은 $n \ge 512$와 그보다 작은 $n$을 다르게 다룹니다. (1)은 $n = 10$에서 공준이 말하는 소수가 실제로 넷이나 있다는 것을, (2)는 그런데도 $n = 10$에서는 큰 $n$의 논법이 통하지 않는다는 것을 보여 줍니다.

큰 $n$의 논법은 "소수가 없다면 $\ln C(2n, n)$이 위 어림 이하여야 하는데, 실제로는 아래 어림 $n \ln 4 - \ln n$보다 크다"는 모순입니다. [[central-binomial-coefficient-bounds|중심 이항계수의 어림]]의 (6)이 $n \ge 4$에서 $n \ln 4 - \ln n < \ln C(2n, n)$을 주므로, (2)에서 위 어림이 $10 \ln 4 - \ln 10$보다 크다는 것은 두 어림 사이에 $\ln C(20, 10)$이 들어갈 자리가 있다는 뜻입니다. 그래서 모순이 생기지 않고, 작은 $n$은 증명의 목록 $2, 3, 5, 7, 13, 23, \dots$으로 따로 다룹니다. 그물의 눈이 고기보다 크면 고기가 빠져나가므로, 작은 고기는 손으로 잡는 셈입니다.

## 증명

:::proof
실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 번호를 "순서의"로 인용하고, 정수의 순서는 [[prime-number|소수]]의 (Z1)–(Z3)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z7)로 다루며, 순서의 (10)에 의해 정수의 부등식은 실수의 부등식으로 읽어도 같다.

**(1)** [[chebyshev-bounds-examples|체비쇼프 어림의 예]]의 (1)에 의해 $\operatorname{Pr}(20) = \{2, 3, 5, 7, 11, 13, 17, 19\}$이다. $\operatorname{Pr}(10)$은 $10$ 이하인 소수의 집합이므로, $20$ 이하인 소수 $p$가 $\operatorname{Pr}(10)$에 들지 않는 것은 정확히 $10 < p$일 때이다(순서의 (1)의 (iii)). 여덟 소수 가운데 $10$보다 큰 것은 $11$, $13$, $17$, $19$이고, 넷 모두 $20$보다 작다.

**(2)** $4 \cdot 4 = 16 \le 20 < 25 = 5 \cdot 5$이다. [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{16} = 4$, $\sqrt{25} = 5$이고 $4 \le \sqrt{20} < 5$이므로, 바닥 함수의 (1)의 둘째 문장에 의해 $\lfloor \sqrt{20} \rfloor = 4$이다. 또 $3 \cdot 6 = 18 \le 20 < 21 = 3 \cdot 7$이므로 순서의 (6)의 (iv)($c = 3$)에 의해 $6 \le \frac{20}{3} < 7$이고, 같은 문장에 의해 $\left\lfloor \frac{20}{3} \right\rfloor = 6$이다. 따라서 베르트랑의 소수가 없을 때의 위 어림의 (2)의 오른쪽은 $n = 10$에서 $(4 - 1) \ln 20 + 6 \ln 4$이다.

[[laws-of-logarithm|로그의 법칙]]의 (1), (3)에 의해
$$
\begin{aligned}
3 \ln 20 + \ln 10 &= \ln(20^3 \cdot 10) \\
&= \ln 80000, \\
4 \ln 4 &= \ln 4^4 = \ln 256
\end{aligned}
$$
이므로 $(3 \ln 20 + 6 \ln 4) - (10 \ln 4 - \ln 10) = (3 \ln 20 + \ln 10) - 4 \ln 4 = \ln 80000 - \ln 256$이다. $256 < 80000$이므로 [[natural-logarithm|자연로그]]의 (3)에 의해 $\ln 256 < \ln 80000$이고, 순서의 (3)의 (i)에 의해 차는 양수이다.

**(3)** 체비쇼프 어림의 예의 (1)의 여덟 소수 가운데 $7$보다 크고 $14$보다 작은 것은 $11$과 $13$이고, $14 \le 20$이므로 $7 < q < 14$인 소수는 모두 $\operatorname{Pr}(20)$에 든다.
:::

## 예시와 반례

:::example[n = 10 에서 증명이 고르는 소수]
[[bertrand-postulate|베르트랑 공준]]의 증명은 $n \le 511$이면 표에서 $n$이 드는 범위의 소수를 씁니다. $n = 10$은 $7$–$12$의 범위에 들어 소수 $13$을 씁니다. (1)의 넷 가운데 하나이고 가장 작은 $11$은 아닙니다. 증명은 가장 작은 소수를 찾는 것이 아니라 범위마다 하나를 정해 둘 뿐입니다.
:::

:::example[p = 7 에서 따름의 소수]
[[bertrand-postulate-consequences|베르트랑 공준의 따름]]의 (1)을 $p = 7$에 쓰면 $7 < q < 14$인 소수가 있다는 것이고, (3)에 의해 그런 소수는 $11$과 $13$의 둘입니다.
:::

:::counterexample[n = 10 에서 큰 n 의 논법]
(2)는 $n = 10$에서 소수가 없다고 가정해도 두 어림이 어긋나지 않는다는 것입니다. 수치로는 위 어림 $3 \ln 20 + 6 \ln 4 \approx 17.305$가 아래 어림 $10 \ln 4 - \ln 10 \approx 11.560$보다 큽니다. 그래서 큰 $n$의 논법은 $n = 10$에서 소수의 존재를 주지 못하고, 그 존재는 (1)처럼 직접 보여야 합니다.
:::

## 확인 질문

:::check[$n = 10$에서 (1)의 소수 가운데 $C(20, 10)$을 나누는 것은?]
넷 모두 나눕니다. $C(20, 10) = 184756 = 2 \cdot 2 \cdot 11 \cdot 13 \cdot 17 \cdot 19$입니다. $11 \cdot 13 = 143$, $143 \cdot 17 = 2431$, $2431 \cdot 19 = 46189$, $46189 \cdot 4 = 184756$으로 확인할 수 있습니다.
:::

:::check[$n = 20$에서 $20 < p \le 40$인 소수는 몇 개인가?]
$23$, $29$, $31$, $37$의 넷입니다. $21 = 3 \cdot 7$, $22$, $24$, $26$, $28$, $30$, $32$, $34$, $36$, $38$, $40$은 짝수, $25 = 5 \cdot 5$, $27 = 3 \cdot 9$, $33 = 3 \cdot 11$, $35 = 5 \cdot 7$, $39 = 3 \cdot 13$이고, 남은 넷은 $2$, $3$, $5$로 나누어떨어지지 않으며 $40 < 7 \cdot 7$이므로 소수입니다.
:::
