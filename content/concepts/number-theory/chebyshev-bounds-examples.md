---
title: 체비쇼프 어림의 예
title_en: Examples of Chebyshev's Bounds
aliases: [20 이하인 소수, 소수 계승 20#, 체비쇼프 어림의 수치, examples of Chebyshev bounds]
kind: proposition
field: number-theory
msc: ["11N05", "11A41"]
level: undergrad
summary: 20 이하인 소수가 2, 3, 5, 7, 11, 13, 17, 19 의 8개임을 확인하고, 20# = 9699690 과 ϑ(20) = ln 9699690 을 구한 뒤, x = 20 에서 체비쇼프의 소수 어림의 아래 어림은 4 보다 작고 위 어림은 8 보다 크다는 것을 로그의 간단한 어림으로 보인다.
requires: [set, finite-set, number-of-elements-is-unique, prime-number, divisibility, divisibility-is-transitive, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, natural-logarithm, laws-of-logarithm, floor-function, prime-counting, primorial, primorial-at-most-four-to-the-n, chebyshev-theta, chebyshev-bounds-for-primes]
proof: full
sources:
  - ref: mathlib4-prime-estimates
    loc: Mathlib/NumberTheory/Chebyshev.lean 의 pi_ge_of_four_le (Chebyshev.lean:880–887), Mathlib/NumberTheory/Primorial.lean 의 primorial_lt_four_pow (Primorial.lean:121–139)
    checked: original
    note: "출처의 pi_ge_of_four_le 는 n ≥ 4 에서 n log 2/log n ≤ π n 을 진술하고, n ≥ 7 은 ψ 의 아래 어림으로, 4 ≤ n ≤ 6 은 지수함수로 옮긴 부등식을 직접 계산(decide)으로 확인한다(880–887). 이 항목도 작은 x 에서 어림을 직접 계산으로 확인한다. primorial_lt_four_pow 는 이 항목의 (2)가 쓰는 n# < 4ⁿ 이다(121)."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
$\operatorname{Pr}(x)$와 $|\operatorname{Pr}(x)|$은 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이고, 소수 계승 $N\#$은 [[primorial|소수 계승]]의 것이며, $\vartheta$는 [[chebyshev-theta|체비쇼프 함수 ϑ]]의 것이다. $\ln$은 [[natural-logarithm|자연로그]]의 것이다.

다음이 성립한다.

1. ($20$ 이하인 소수) $\operatorname{Pr}(20) = \{2, 3, 5, 7, 11, 13, 17, 19\}$이고 $|\operatorname{Pr}(20)| = 8$이다.
2. ($20\#$과 $\vartheta(20)$)
   $$
   \begin{aligned}
   20\# &= 2 \cdot 3 \cdot 5 \cdot 7 \\
   &\quad \cdot 11 \cdot 13 \cdot 17 \cdot 19 \\
   &= 9699690
   \end{aligned}
   $$
   이고, $\vartheta(20) = \ln 9699690$이며 $9699690 < 4^{20}$이다.
3. ($x = 20$에서의 어림) [[chebyshev-bounds-for-primes|체비쇼프의 소수 어림]]의 (5)와 (3)이 $x = 20$에서 주는 두 수에 대하여
   $$
   \begin{aligned}
   \frac{\ln 2}{2} \cdot \frac{20}{\ln 20} - 1 &< 4 < 8 \\
   &< \frac{6 \cdot 20}{\ln 20}
   \end{aligned}
   $$
   이다.
:::

:::english
$\operatorname{Pr}(x)$ and $|\operatorname{Pr}(x)|$ are as in the entry on the set and number of primes up to $x$, the primorial $N\#$ is as in the entry on the primorial, and $\vartheta$ is as in the entry on the Chebyshev function $\vartheta$. $\ln$ is as in the entry on the natural logarithm.

The following hold.

1. (Primes up to $20$) $\operatorname{Pr}(20) = \{2, 3, 5, 7, 11, 13, 17, 19\}$ and $|\operatorname{Pr}(20)| = 8$.
2. ($20\#$ and $\vartheta(20)$)
   $$
   \begin{aligned}
   20\# &= 2 \cdot 3 \cdot 5 \cdot 7 \\
   &\quad \cdot 11 \cdot 13 \cdot 17 \cdot 19 \\
   &= 9699690,
   \end{aligned}
   $$
   $\vartheta(20) = \ln 9699690$, and $9699690 < 4^{20}$.
3. (The bounds at $x = 20$) For the two numbers given by (5) and (3) of the entry on Chebyshev's bounds for the number of primes at $x = 20$,
   $$
   \begin{aligned}
   \frac{\ln 2}{2} \cdot \frac{20}{\ln 20} - 1 &< 4 < 8 \\
   &< \frac{6 \cdot 20}{\ln 20}.
   \end{aligned}
   $$
:::

## 직관

어림 하나하나를 작은 수에서 손으로 따라가 보는 항목입니다. 소수 계승은 소수 여덟 개만 곱해도 일곱 자리가 되지만, $4^{20}$은 열세 자리여서 [[primorial-at-most-four-to-the-n|소수 계승은 4의 거듭제곱보다 작다]]의 어림에는 여유가 많습니다. 로그로는 $\vartheta(20) \approx 16.09$, $20 \ln 4 \approx 27.73$입니다.

$x = 20$에서 체비쇼프의 소수 어림의 아래 어림은 약 $1.31$, 위 어림은 약 $40.06$이고 실제 개수는 $8$입니다. 증명에서 쓴 것은 이 근삿값이 아니라 $3 \ln 2 < \ln 20 \le 7$ 같은 거친 어림뿐입니다.

## 증명

:::proof
정수의 계산과 부등식은 [[prime-number|소수]]의 (Z1)–(Z3)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z7)로 다루고, 실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 번호를 "순서의"로 인용한다.

**(1)** $2 \le n \le 20$인 정수 $n$이 소수가 아니라 하자. 그러면 $1 < a < n$인 양의 약수 $a$가 있고 $n = ab$인 자연수 $b$가 있으며 $1 < b < n$이다. $a$와 $b$ 가운데 작은 쪽을 $c$라 하면 $c \cdot c \le ab = n \le 20$이므로 $c \le 4$이다($c \ge 5$이면 $c \cdot c \ge 25$). $c \in \{2, 3, 4\}$이고 $c \mid n$이므로 $2 \mid n$이거나 $3 \mid n$이다($c = 4$이면 $2 \mid 4$이고 [[divisibility-is-transitive|나누어떨어짐은 추이적이다]]에 의해 $2 \mid n$이다). 따라서 $2 \le n \le 20$인 정수 $n$이 소수가 아니면 $1 < c < n$이고 $2 \mid n$이거나 $3 \mid n$이다. $2$는 $1 < c < 2$인 정수가 없으므로, $3$은 $c = 2$인데 $2 \nmid 3$이므로, $5, 7, 11, 13, 17, 19$는 $2$로도 $3$으로도 나누어떨어지지 않으므로 모두 소수이다. $1$은 소수가 아니고, 남은 $4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20$은 각각 $2 \cdot 2$, $2 \cdot 3$, $2 \cdot 4$, $3 \cdot 3$, $2 \cdot 5$, $2 \cdot 6$, $2 \cdot 7$, $3 \cdot 5$, $2 \cdot 8$, $2 \cdot 9$, $2 \cdot 10$이어서 $1$도 자기 자신도 아닌 약수 $2$나 $3$을 가지므로 소수가 아니다. 따라서 $\operatorname{Pr}(20)$은 진술의 집합이고, 여덟 원소가 서로 다르므로 $|\operatorname{Pr}(20)| = 8$이다.

**(2)** 소수 계승의 정의를 $N = 1, \dots, 19$에 차례로 쓰면 $(N + 1)\#$은 $N + 1$이 소수일 때만 $N\#$에 $N + 1$을 곱한 것이므로, (1)에 의해 $20\#$은 진술의 여덟 소수의 곱이다. 곱을 차례로 계산하면 $2$, $6$, $30$, $210$, $2310$, $30030$, $510510$, $9699690$이다. [[chebyshev-theta|체비쇼프 함수 ϑ]]의 (4)에 의해 $\vartheta(20) = \ln 20\# = \ln 9699690$이고, 소수 계승은 4의 거듭제곱보다 작다의 (2)에 의해 $9699690 < 4^{20}$이다.

**(3)** [[laws-of-logarithm|로그의 법칙]]의 (1), (3)에 의해 $\ln 20 = \ln 4 + \ln 5 = 2 \ln 2 + \ln 5$이다. [[natural-logarithm|자연로그]]의 (3)에 의해 $0 < \ln 2 < \ln 5$이므로 $\ln 20 > 3 \ln 2 > 0$이고, 따라서 $\ln 2 / \ln 20 < 1/3$이며(순서의 (6)의 (iv))
$$
\frac{\ln 2}{2} \cdot \frac{20}{\ln 20} - 1 < \frac{10}{3} - 1 < 4
$$
이다. 한편 자연로그의 (6)에 의해 $\ln 4 \le 3$, $\ln 5 \le 4$이므로 $\ln 20 \le 7 < 15$이고, 순서의 (6)의 (iv)에 의해
$$
\frac{6 \cdot 20}{\ln 20} = \frac{120}{\ln 20} > \frac{120}{15} = 8
$$
이다.
:::

## 확인 질문

:::check[$\operatorname{Pr}(20)$을 구할 때 $2$나 $3$으로 나누어떨어지는지만 보면 되는 까닭은?]
$20$ 이하인 소수가 아닌 수 $n = ab$($1 < a, b$)에서 작은 쪽 인수 $c$는 $c \cdot c \le 20$이라 $4$ 이하이고, $2$, $3$, $4$ 가운데 하나이므로 $n$은 $2$나 $3$으로 나누어떨어집니다.
:::

:::check[$\vartheta(20)$과 $\vartheta(19)$, $\vartheta(18)$은 어떤 관계인가?]
$19$는 소수이고 $20$은 아니므로 체비쇼프 함수 ϑ의 (3)에 의해 $\vartheta(20) = \vartheta(19) = \vartheta(18) + \ln 19$입니다.
:::
