---
written_by: Claude
status: reviewed
sources:
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, Computation of class numbers 절, proposition [ℤ[√7] is a UFD] alg-NT/classgrp.tex:728–748 — 문제 '노름이 소수인 아이디얼이 주 아이디얼일 때'의 2는 출처가 ℤ[√7] 에서 아이디얼 (2, √7 − 1) = (3 − √7) 을 확인하게 하는 것처럼, d = 7 의 노름이 소수인 아이디얼을 원소 하나로 생성한다"
  - ref: chen-napkin
    loc: "Unique factorization (finally!) 장, 문제 절, problem alg-NT/dedekind.tex:765 의 풀이의 각주 :789–793 — 문제 'd = 7 에서 노름이 9 인 아이디얼'의 3은 출처 각주가 예로 드는 곱 (3, 1 + √7)(3, 1 − √7) 이 (3) 에 들어간다는 것을, 두 아이디얼을 주 아이디얼로 써서 등식으로 보인다"
added: 2026-12-16
---

:::exercise[d = 7 에서 표준 기저의 후보]
$d = 7$이라 하자. 다음 정수의 세 쌍 $(a, b, c)$ 각각에 대하여, 표준 기저가 $(a, b, c)$인 $\mathcal{O}_7$의 아이디얼이 있는지 가리고, 있으면 그 노름을 구하라.
$$
\begin{gathered}
(3, 1, 1), \quad (3, 2, 1), \quad (6, 1, 1), \\
(5, 2, 1), \quad (4, 2, 2), \quad (3, 0, 1)
\end{gathered}
$$
:::

:::solution
$7 \equiv 3 \pmod 4$이므로 $\mathcal{E}_7$은 $1, \sqrt{7}$이고, 좌표가 $(b, c)$인 원소는 $b + c\sqrt{7}$이다. [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]의 (4)에 의해 표준 기저가 $(a, b, c)$인 아이디얼이 있는 것은 정확히 $a > 0$, $c > 0$, $0 \le b < a$이고
$$
c \mid a, \quad c \mid b, \quad ac \mid b^2 - 7c^2
$$
일 때이다. 여섯 쌍은 모두 $a > 0$, $c > 0$, $0 \le b < a$를 만족하고, $c \mid a$와 $c \mid b$도 모두 만족한다($c = 1$이거나, $(4, 2, 2)$에서 $2 \mid 4$, $2 \mid 2$).

| $(a, b, c)$ | $b^2 - 7c^2$ | $ac$ | 결과 |
|---|---|---|---|
| $(3, 1, 1)$ | $-6$ | $3$ | 있다 |
| $(3, 2, 1)$ | $-3$ | $3$ | 있다 |
| $(6, 1, 1)$ | $-6$ | $6$ | 있다 |
| $(5, 2, 1)$ | $-3$ | $5$ | 없다 |
| $(4, 2, 2)$ | $-24$ | $8$ | 있다 |
| $(3, 0, 1)$ | $-7$ | $3$ | 없다 |

$5 \nmid -3$이고 $3 \nmid -7$이므로 $(5, 2, 1)$과 $(3, 0, 1)$에는 아이디얼이 없다. 나머지 넷에는 있고, [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (2)에 의해 노름은 $ac$, 곧 차례로 $3$, $3$, $6$, $8$이다.

$(4, 2, 2)$의 아이디얼은 아이디얼의 ℤ-기저의 (5)에 의해 표준 기저가 $(2, 1, 1)$인 아이디얼 $J$로 $\iota(2)J$이다. $J$의 노름은 $2$이고, [[ideal-generated-by-two-elements-in-quadratic-ring|두 원소로 생성되는 아이디얼]]의 (4)와도 맞는다($2^2 \cdot 2 = 8$).
:::

:::exercise[노름이 소수인 아이디얼이 주 아이디얼일 때]
$d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $p$가 소수이며, $I$가 노름이 $p$인 $\mathcal{O}_d$의 아이디얼이라 하자.

1. $I$가 주 아이디얼인 것은 정확히 $I$에 노름이 $p$이거나 $-p$인 원소가 있을 때임을 보여라.
2. $d = 7$에서 표준 기저가 $(3, 2, 1)$인 아이디얼과 $(3, 1, 1)$인 아이디얼이 각각 $(2 + \sqrt{7})\mathcal{O}_7$, $(2 - \sqrt{7})\mathcal{O}_7$임을 보이고, 두 아이디얼이 서로의 켤레 아이디얼임을 확인하라.
:::

:::solution
**1.** $I = \alpha\mathcal{O}_d$라 하자. $I$의 노름이 정의되어 있으므로 $I \ne \{0\}$이고 $\alpha \ne 0$이다. [[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (1)에 의해 $|\operatorname{Nm}_d(\alpha)| = [\mathcal{O}_d : I] = p$이고, $\alpha \in \alpha\mathcal{O}_d = I$이다([[ideal|아이디얼]]의 (6)의 (ii)).

거꾸로 $\alpha \in I$이고 $|\operatorname{Nm}_d(\alpha)| = p$라 하자. [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (2)의 (ii)에 의해 $\alpha \ne 0$이다. 아이디얼의 (6)의 (ii)에 의해 $\alpha\mathcal{O}_d \subseteq I$이고, 주 아이디얼의 노름의 (1)에 의해 $[\mathcal{O}_d : \alpha\mathcal{O}_d] = p = [\mathcal{O}_d : I]$이다. [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (4)에 의해 $I = \alpha\mathcal{O}_d$이다.

**2.** 앞 문제처럼 두 세 쌍에는 아이디얼이 있고 노름은 $3$이다. 표준 기저가 $(3, 2, 1)$인 아이디얼을 $Q$, $(3, 1, 1)$인 것을 $P$라 하자. [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]의 (3)의 (ii)로 원소를 가린다.

- $2 + \sqrt{7}$의 좌표는 $(2, 1)$이다. $c = 1 \mid 1$이고 $q = 1$이며 $3 \mid 2 - 1 \cdot 2 = 0$이므로 $2 + \sqrt{7} \in Q$이다. 노름은 $4 - 7 = -3$이다.
- $2 - \sqrt{7}$의 좌표는 $(2, -1)$이다. $q = -1$이고 $3 \mid 2 - (-1) \cdot 1 = 3$이므로 $2 - \sqrt{7} \in P$이다. 노름은 $-3$이다.

$3$은 소수이므로 1의 증명의 둘째 단락에 의해 $Q = (2 + \sqrt{7})\mathcal{O}_7$, $P = (2 - \sqrt{7})\mathcal{O}_7$이다.

[[conjugate-ideal|켤레 아이디얼]]의 (4)에 의해 $\sigma_7(Q)$의 표준 기저는 $(3, b^*, 1)$이고 $b^*$는 $-2$를 $3$으로 나눈 나머지 $1$이다. 표준 기저는 하나뿐이므로(아이디얼의 ℤ-기저의 (3)) $\sigma_7(Q) = P$이다. 켤레 아이디얼의 (2)로 보아도 $\sigma_7\bigl((2 + \sqrt{7})\mathcal{O}_7\bigr) = (2 - \sqrt{7})\mathcal{O}_7$이다.
:::

:::exercise[d = −15 에서 노름이 2 와 4 인 아이디얼]
$d = -15$, $\theta = \frac{1 + \sqrt{-15}}{2}$라 하자.

1. 노름이 $2$인 $\mathcal{O}_{-15}$의 아이디얼을 모두 찾고, 그것이 아이디얼 $(2, \theta)$와 그 켤레 아이디얼임을 보여라. 이 둘을 $P$, $\sigma_{-15}(P)$라 하자.
2. $P$는 주 아이디얼이 아님을 보여라.
3. $P^2 = \theta\mathcal{O}_{-15}$, $\sigma_{-15}(P)^2 = \sigma_{-15}(\theta)\mathcal{O}_{-15}$, $P\,\sigma_{-15}(P) = \iota(2)\mathcal{O}_{-15}$임을 보이고, 세 아이디얼의 표준 기저를 구하라.
4. 노름이 $4$인 $\mathcal{O}_{-15}$의 아이디얼은 3의 세 개뿐임을 보여라.
:::

:::solution
$-15 = 4 \cdot (-4) + 1$이므로 $k = -4$이고 $\mathcal{E}_{-15}$는 $1, \theta$이다. [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (3)의 (ii)에 의해 좌표가 $(m, n)$인 원소의 노름은 $m^2 + mn + 4n^2$이다. [[integral-basis-of-quadratic-field|이차 수체의 정수환의 꼴]]의 (3)에 의해 $\operatorname{Tr}_{-15}(\theta) = 1$, $\operatorname{Nm}_{-15}(\theta) = 4$이고 $\theta^2 = \theta - \iota(4)$이다.

**1.** [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (2)에 의해 노름이 $2$인 아이디얼의 표준 기저 $(a, b, c)$는 $ac = 2$이고, [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]의 (3)의 (i)에 의해 $c \mid a$이므로 $(a, c) = (2, 1)$이다. 같은 항목의 (4)에 의해 $0 \le b < 2$이고 $2 \mid b^2 + b + 4$이어야 하는데, $b = 0$이면 $4$, $b = 1$이면 $6$으로 둘 다 짝수이다. 따라서 노름이 $2$인 아이디얼은 표준 기저가 $(2, 0, 1)$인 것과 $(2, 1, 1)$인 것의 둘이다.

[[ideal-generated-by-two-elements-in-quadratic-ring|두 원소로 생성되는 아이디얼]]의 (2)에 의해 앞의 것은 아이디얼 $(2, \theta)$이고 이것이 $P$이다. [[conjugate-ideal|켤레 아이디얼]]의 (4)에 의해 $\sigma_{-15}(P)$의 표준 기저는 $(2, b^*, 1)$이고 $b^*$는 $-0 - 1 = -1$을 $2$로 나눈 나머지 $1$이므로, 뒤의 것이 $\sigma_{-15}(P)$이다.

**2.** $P = \alpha\mathcal{O}_{-15}$라면 [[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (1)에 의해 $|\operatorname{Nm}_{-15}(\alpha)| = 2$이다. 좌표가 $(m, n)$이면
$$
\begin{aligned}
&4(m^2 + mn + 4n^2) \\
&\quad = (2m + n)^2 + 15n^2
\end{aligned}
$$
이므로 노름이 $2$이려면 $(2m + n)^2 + 15n^2 = 8$이어야 한다. $n \ne 0$이면 왼쪽이 $15$ 이상이고, $n = 0$이면 $4m^2 = 8$인 정수 $m$이 없다. 노름은 $0$ 이상이므로([[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (5)) $-2$도 될 수 없다. 따라서 $P$는 주 아이디얼이 아니다.

**3.** 두 원소로 생성되는 아이디얼의 (3)에 의해 $P^2$은 길이 $4$인 열 $\iota(4), 2\theta, 2\theta, \theta^2$으로 생성한 아이디얼이다. [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 (5)에 의해 $\iota(4) = \theta\,\sigma_{-15}(\theta)$이고 $\sigma_{-15}(\theta) \in \mathcal{O}_{-15}$이므로 네 생성원은 모두 $\theta\mathcal{O}_{-15}$에 들고, [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (1)에 의해 $P^2 \subseteq \theta\mathcal{O}_{-15}$이다. 거꾸로 $\theta = \theta^2 + \iota(4) \in P^2$이므로 [[ideal|아이디얼]]의 (6)의 (ii)에 의해 $\theta\mathcal{O}_{-15} \subseteq P^2$이다. 따라서 $P^2 = \theta\mathcal{O}_{-15}$이다.

켤레 아이디얼의 (3)의 (iii)과 (2)에 의해 $\sigma_{-15}(P)^2 = \sigma_{-15}(P^2) = \sigma_{-15}(\theta)\mathcal{O}_{-15}$이다.

켤레 아이디얼의 (2)에 의해 $\sigma_{-15}(P)$는 아이디얼 $(2, \sigma_{-15}(\theta))$이므로, $P\,\sigma_{-15}(P)$는 열 $\iota(4), 2\sigma_{-15}(\theta), 2\theta, \theta\,\sigma_{-15}(\theta) = \iota(4)$로 생성된다. 넷은 모두 $\iota(2)\mathcal{O}_{-15}$에 들고, $\theta + \sigma_{-15}(\theta) = \iota(\operatorname{Tr}_{-15}(\theta)) = 1$이므로 $2\theta + 2\sigma_{-15}(\theta) = \iota(2) \in P\,\sigma_{-15}(P)$이다. 앞 단락과 같은 까닭으로 $P\,\sigma_{-15}(P) = \iota(2)\mathcal{O}_{-15}$이다.

표준 기저는 다음과 같다. 주 아이디얼의 노름의 (2)에 의해 $\theta\mathcal{O}_{-15}$의 표준 기저 $(a, b, c)$는 $c = \gcd(0, 1) = 1$, $ac = 4$이므로 $a = 4$이다. $b$의 원소 $\beta$는 좌표가 $(b, 1)$이고 $\theta - \beta = \iota(-b)$가 그 아이디얼에 들므로, 아이디얼의 ℤ-기저의 (2)의 (ii)에 의해 $4 \mid b$이고 $b = 0$이다. 곧 $P^2$의 표준 기저는 $(4, 0, 1)$이다. 켤레 아이디얼의 (4)에 의해 $\sigma_{-15}(P)^2$의 표준 기저는 $(4, b^*, 1)$이고 $b^*$는 $-0 - 1$을 $4$로 나눈 나머지 $3$이다. 아이디얼의 ℤ-기저의 (6)의 (ii)에 의해 $\iota(2)\mathcal{O}_{-15}$의 표준 기저는 $(2, 0, 2)$이다.

**4.** 노름이 $4$인 아이디얼의 표준 기저는 $ac = 4$, $c \mid a$를 만족하므로 $(a, c)$는 $(4, 1)$이거나 $(2, 2)$이다.

- $(a, c) = (4, 1)$: $0 \le b < 4$이고 $4 \mid b^2 + b + 4$, 곧 $4 \mid b(b + 1)$이어야 한다. $b(b + 1)$은 $b = 0, 1, 2, 3$에서 $0, 2, 6, 12$이므로 $b = 0$이거나 $b = 3$이다.
- $(a, c) = (2, 2)$: $c \mid b$이고 $0 \le b < 2$이므로 $b = 0$이고, 좌표가 $(0, 2)$인 $2\theta$의 노름은 $16$이어서 $ac = 4 \mid 16$이다.

따라서 노름이 $4$인 아이디얼은 표준 기저가 $(4, 0, 1)$, $(4, 3, 1)$, $(2, 0, 2)$인 세 개이고, 3에 의해 이것은 차례로 $P^2$, $\sigma_{-15}(P)^2$, $P\,\sigma_{-15}(P)$이다. $P$는 주 아이디얼이 아니지만 이 세 아이디얼은 모두 주 아이디얼이다.
:::

:::exercise[d = 7 에서 노름이 9 인 아이디얼]
$d = 7$이고, $P = (2 - \sqrt{7})\mathcal{O}_7$, $Q = (2 + \sqrt{7})\mathcal{O}_7$이라 하자(앞의 문제 '노름이 소수인 아이디얼이 주 아이디얼일 때'의 2에 의해 표준 기저는 각각 $(3, 1, 1)$, $(3, 2, 1)$이다).

1. 노름이 $9$인 $\mathcal{O}_7$의 아이디얼의 표준 기저를 모두 구하라.
2. $P^2$과 $Q^2$을 주 아이디얼로 쓰고, 그 표준 기저를 구하라.
3. $PQ = \iota(3)\mathcal{O}_7$임을 보이고, 1의 아이디얼이 모두 $P^2$, $Q^2$, $PQ$ 가운데 하나임을 확인하라.
:::

:::solution
**1.** [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (2)와 [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]의 (3)의 (i), (4)에 의해, 표준 기저 $(a, b, c)$는 $ac = 9$, $c \mid a$, $c \mid b$, $0 \le b < a$, $ac \mid b^2 - 7c^2$을 만족하는 세 쌍이다. $(a, c)$는 $(9, 1)$이거나 $(3, 3)$이다.

- $(a, c) = (9, 1)$: $9 \mid b^2 - 7$인 $0 \le b \le 8$을 찾는다. $b^2 - 7$은 $b = 0, \dots, 8$에서 $-7, -6, -3, 2, 9, 18, 29, 42, 57$이므로 $b = 4$, $b = 5$이다.
- $(a, c) = (3, 3)$: $3 \mid b$, $0 \le b < 3$이므로 $b = 0$이고, $0^2 - 7 \cdot 9 = -63$은 $9$의 배수이다.

따라서 노름이 $9$인 아이디얼의 표준 기저는 $(9, 4, 1)$, $(9, 5, 1)$, $(3, 0, 3)$의 셋이다.

**2.** [[ideal-generated-by-two-elements-in-quadratic-ring|두 원소로 생성되는 아이디얼]]의 (3)에 의해 $P^2 = (2 - \sqrt{7})^2\mathcal{O}_7$이고, [[quadratic-field|이차 수체]]의 (2)의 곱셈 식으로 $(2 - \sqrt{7})^2 = (4 + 7) - 4\sqrt{7} = 11 - 4\sqrt{7}$이다. 같은 까닭으로 $Q^2 = (11 + 4\sqrt{7})\mathcal{O}_7$이다.

$11 - 4\sqrt{7}$의 좌표는 $(11, -4)$이고 노름은 $121 - 112 = 9$이다. [[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (2)에 의해 $P^2$의 표준 기저 $(a, b, c)$는 $c = \gcd(11, -4) = 1$, $a = 9$이다. 아이디얼의 ℤ-기저의 (3)의 (ii)에 의해 $11 - 4\sqrt{7} \in P^2$이므로 $9 \mid 11 - (-4)b = 11 + 4b$이다. $0 \le b \le 8$에서 $11 + 4b$가 $9$의 배수인 것은 $b = 4$($27$)뿐이므로 $P^2$의 표준 기저는 $(9, 4, 1)$이다. [[conjugate-ideal|켤레 아이디얼]]의 (2), (3)의 (iii)에 의해 $Q^2 = \sigma_7(P)^2 = \sigma_7(P^2)$이고, 켤레 아이디얼의 (4)에 의해 그 표준 기저는 $(9, b^*, 1)$이며 $b^*$는 $-4$를 $9$로 나눈 나머지 $5$이다. 곧 $Q^2$의 표준 기저는 $(9, 5, 1)$이다.

**3.** 두 원소로 생성되는 아이디얼의 (3)에 의해 $PQ = (2 - \sqrt{7})(2 + \sqrt{7})\mathcal{O}_7 = \iota(-3)\mathcal{O}_7$이다. $\iota(-3) = \iota(-1)\,\iota(3)$이고 $\iota(-1)$은 가역원이므로 $\iota(-3)\mathcal{O}_7 = \iota(3)\mathcal{O}_7$이다. 아이디얼의 ℤ-기저의 (6)의 (ii)에 의해 그 표준 기저는 $(3, 0, 3)$이다. 1의 세 표준 기저는 차례로 $P^2$, $Q^2$, $PQ$의 것이고, 표준 기저는 아이디얼마다 하나뿐이므로(아이디얼의 ℤ-기저의 (3)) 노름이 $9$인 아이디얼은 정확히 $P^2$, $Q^2$, $PQ$이다.
:::

:::exercise[아이디얼 (2 + √7, 2 − √7)]
$d = 7$이라 하자.

1. 아이디얼 $(2 + \sqrt{7}, 2 - \sqrt{7})$이 $\mathcal{O}_7$ 전체임을 보여라. 두 생성원의 노름과 이 아이디얼의 노름을 비교하라.
2. 일반적으로 $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $\alpha$, $\beta$가 $0$이 아닌 $\mathcal{O}_d$의 원소이면, 아이디얼 $(\alpha, \beta)$의 노름은 $\operatorname{Nm}_d(\alpha)$와 $\operatorname{Nm}_d(\beta)$의 최대공약수를 나눔을 보여라. 1은 이 둘이 같지 않을 수 있음을 보인다.
3. 아이디얼 $(3, 1 + \sqrt{7})$에서는 두 값이 같음을 확인하라.
:::

:::solution
**1.** $I$를 이 아이디얼이라 하자. [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (1)에 의해 $2 + \sqrt{7}$, $2 - \sqrt{7}$은 $I$에 들고, $I$는 덧셈과 $\mathcal{O}_7$의 원소를 곱하는 것에 닫혀 있으므로
$$
\begin{aligned}
(2 + \sqrt{7}) + (2 - \sqrt{7}) &= \iota(4), \\
(2 + \sqrt{7})(2 - \sqrt{7}) &= \iota(-3)
\end{aligned}
$$
도 $I$에 든다. 따라서 $1 = \iota(4) + \iota(-3) \in I$이고, [[ideal|아이디얼]]의 (4)에 의해 $I = \mathcal{O}_7$이다. [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (3)의 (iii)에 의해 $I$의 노름은 $1$이다. 그런데 두 생성원의 노름은 모두 $4 - 7 = -3$이고, $\gcd(-3, -3) = 3$이다.

**2.** [[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (4)에 의해 아이디얼 $(\alpha, \beta)$의 노름 $N$은 $\operatorname{Nm}_d(\alpha)$와 $\operatorname{Nm}_d(\beta)$를 모두 나눈다. [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (2)의 (ii)에 의해 두 노름은 $0$이 아니므로, [[bezout-identity|베주 항등식]]에 의해 $\operatorname{Nm}_d(\alpha)x + \operatorname{Nm}_d(\beta)y = \gcd(\operatorname{Nm}_d(\alpha), \operatorname{Nm}_d(\beta))$인 정수 $x$, $y$가 있고, $N$은 왼쪽을 나누므로 최대공약수를 나눈다. 1에서는 $N = 1$이 $3$을 나누지만 $1 \ne 3$이다.

**3.** [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]의 (4)에 의해 표준 기저가 $(3, 1, 1)$인 아이디얼이 있고(앞의 문제 'd = 7 에서 표준 기저의 후보'), [[ideal-generated-by-two-elements-in-quadratic-ring|두 원소로 생성되는 아이디얼]]의 (2)에 의해 그것은 아이디얼 $(3, 1 + \sqrt{7})$이다. 아이디얼의 노름의 (2)에 의해 노름은 $3 \cdot 1 = 3$이다. 생성원의 노름은 $\operatorname{Nm}_7(\iota(3)) = 9$와 $\operatorname{Nm}_7(1 + \sqrt{7}) = 1 - 7 = -6$이고 $\gcd(9, -6) = 3$이다. 두 값이 같다.
:::
