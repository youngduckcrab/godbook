---
written_by: Claude
status: reviewed
sources:
  - ref: stein-algebraic-number-theory
    loc: "20장 Exercises, 연습문제 16, 17, p.203"
    note: "연습문제 16 은 ℚ(√−6) 의 정수환에서 두 가지로 기약원의 곱이 되는 원소를 들고 그 주 아이디얼의 소 아이디얼 분해는 하나뿐임을 보라 하고, 연습문제 17 은 ℚ(√11) 의 정수환에서 아이디얼 (10) 을 소 아이디얼의 곱으로 쓰라고 한다. 문제 'd = −14 에서 15 위의 네 소 아이디얼'은 d = −14 에서 ι(15) = 3 · 5 = (1 + √−14)(1 − √−14) 의 두 곱과 ι(15)𝒪₋₁₄ 의 소 아이디얼 분해를 다루어 두 발상과 겹친다."
added: 2026-12-16
---

:::exercise[d = 21 에서 11 이하의 소수의 분해]
$d = 21$이고 $\theta = \frac{1 + \sqrt{21}}{2}$로 둔다.

1. $2$, $3$, $5$, $7$, $11$이 $\mathcal{O}_{21}$에서 각각 갈라지는지, 분기하는지, 관성인지 가려라.
2. 1에서 관성이 아닌 소수마다, 그 아래의 소수가 그 소수인 $\{0\}$이 아닌 소 아이디얼을 모두 $\gamma\mathcal{O}_{21}$ 꼴로 써라.
:::

:::solution
$21 = 4 \cdot 5 + 1$이므로 $21 \equiv 1 \pmod 4$, $k = 5$, $t_{21} = 1$이고 $\eta_r = \theta - r$이다. [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 (1)에 의해 $\operatorname{Nm}_{21}(\eta_r) = r^2 - r - 5$이고, $r = 0, 1, \dots, 10$에서 그 값은 차례로
$$
-5, -5, -3, 1, 7, 15, 25, 37, 51, 67, 85
$$
이다. 소수의 분해의 (2)에 의해 법 $p$ 근 $r$이 있으면 $r$을 $p$로 나눈 나머지도 법 $p$ 근이므로, 근이 있는지는 $0 \le r \le p - 1$만 보면 된다.

1. - $p = 2$: $21 = 8 \cdot 2 + 5$이므로 $21 \equiv 5 \pmod 8$이고, 소수의 분해의 (6)에 의해 $2$는 관성이다.
   - $p = 3$: $r = 0, 1, 2$의 값 $-5, -5, -3$ 가운데 $3$의 배수는 $r = 2$의 것뿐이다. $t_{21} - 2 = -1 \equiv 2 \pmod 3$이므로 소수의 분해의 (4)의 (ii)에 의해 $3$은 분기한다.
   - $p = 5$: $r = 0$과 $r = 1$이 법 $5$ 근이고 $1 - 0 = 1 \not\equiv 0 \pmod 5$이므로 (4)의 (i)에 의해 $5$는 갈라진다.
   - $p = 7$: $r = 0, \dots, 6$의 값 가운데 $7$의 배수는 $r = 4$의 $7$뿐이다. $1 - 4 = -3 \equiv 4 \pmod 7$이므로 (4)의 (ii)에 의해 $7$은 분기한다.
   - $p = 11$: $r = 0, \dots, 10$의 값을 $11$로 나눈 나머지는 $6, 6, 8, 1, 7, 4, 3, 4, 7, 1, 8$이고 $0$이 없다. 법 $11$ 근이 없으므로 (4)의 (iii)에 의해 $11$은 관성이다.

2. [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (3)에 의해 좌표가 $(m, n)$인 원소 $m + n\theta$의 노름은 $m^2 + mn - 5n^2$이다. 그래서
   $$
   \begin{aligned}
   \operatorname{Nm}_{21}(1 + \theta) &= 1 + 1 - 5 = -3, \\
   \operatorname{Nm}_{21}(\theta) &= -5, \\
   \operatorname{Nm}_{21}(3 + \theta) &= 9 + 3 - 5 = 7
   \end{aligned}
   $$
   이다. [[primes-of-form-norm|노름의 절댓값이 소수인 원소]]의 (1)의 마지막 문장에 의해 $(1 + \theta)\mathcal{O}_{21}$, $\theta\mathcal{O}_{21}$, $(3 + \theta)\mathcal{O}_{21}$은 $\{0\}$이 아닌 소 아이디얼이고 그 아래의 소수는 차례로 $3$, $5$, $7$이다. 또 $\sigma_{21}(\theta)\mathcal{O}_{21}$도 노름의 절댓값이 $5$인 원소가 생성하는 소 아이디얼이고 그 아래의 소수는 $5$이다([[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (2)의 (i)에 의해 $\operatorname{Nm}_{21}(\sigma_{21}(\theta)) = \operatorname{Nm}_{21}(\theta)$).

   [[prime-ideals-are-factors-of-primes|소 아이디얼은 소수의 인수이다]]의 (2)에 의해 분기하는 $3$과 $7$ 위의 $\{0\}$이 아닌 소 아이디얼은 각각 하나뿐이므로 그것은 $(1 + \theta)\mathcal{O}_{21}$과 $(3 + \theta)\mathcal{O}_{21}$이다. 갈라지는 $5$ 위의 것은 정확히 둘이고 그것은 $P$와 $\sigma_{21}(P)$이다($P$는 갈라짐의 정의의 것). 아이디얼 $(5, \eta_0)$는 소수의 분해의 (3)에 의해 $5$ 위의 소 아이디얼이고 $\eta_0 = \theta$를 품으므로 $\theta\mathcal{O}_{21}$을 품는다. 두 아이디얼의 노름은 $5$로 같으므로([[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (1)) [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (4)에 의해 아이디얼 $(5, \eta_0)$는 $\theta\mathcal{O}_{21}$이다. [[conjugate-ideal|켤레 아이디얼]]의 (2)에 의해 그 켤레 아이디얼은 $\sigma_{21}(\theta)\mathcal{O}_{21}$이고, 소수의 분해의 (4)의 (i)에 의해 이것은 아이디얼 $(5, \eta_1)$이며 $\theta\mathcal{O}_{21}$과 다르다. 따라서 $5$ 위의 소 아이디얼은 $\theta\mathcal{O}_{21}$과 $\sigma_{21}(\theta)\mathcal{O}_{21} = (1 - \theta)\mathcal{O}_{21}$이다($\sigma_{21}(\theta) = \frac{1 - \sqrt{21}}{2} = 1 - \theta$).
:::

:::exercise[노름이 소수 p 인 아이디얼의 개수]
$d$가 $1$이 아닌 제곱 인수가 없는 정수라 하자.

1. $p$가 홀수인 소수이면, $[\mathcal{O}_d : I] = p$인 $\{0\}$이 아닌 $\mathcal{O}_d$의 아이디얼 $I$ 전체의 집합은 원소를 $1 + \left(\frac{d}{p}\right)$개 갖는 유한집합임을 보여라.
2. $p = 2$이면 그런 아이디얼의 개수는 $d \equiv 1 \pmod 8$일 때 $2$, $d \equiv 2$이거나 $d \equiv 3 \pmod 4$일 때 $1$, $d \equiv 5 \pmod 8$일 때 $0$임을 보여라.
:::

:::solution
$p$가 소수이고 $\mathcal{N}_p$를 $[\mathcal{O}_d : I] = p$인 $\{0\}$이 아닌 아이디얼 $I$ 전체의 집합이라 하자.

**$\mathcal{N}_p$를 소 아이디얼로 쓰기.** $I \in \mathcal{N}_p$이면 [[prime-ideals-of-quadratic-integer-ring|이차 수체의 정수환의 소 아이디얼]]의 (6)에 의해 $I$는 $\{0\}$이 아닌 소 아이디얼이고 그 아래의 소수는 $p$이다. 그래서 $\mathcal{N}_p$는, $p$가 그 아래의 소수인 $\{0\}$이 아닌 소 아이디얼 가운데 노름이 $p$인 것 전체의 집합이다. [[prime-ideals-are-factors-of-primes|소 아이디얼은 소수의 인수이다]]의 (2)와 (3)에 의해 다음과 같다.

- $p$가 갈라지면, $p$ 위의 소 아이디얼 전체는 원소가 둘인 $\{P, \sigma_d(P)\}$이고, $p$가 관성이 아니므로 (3)의 (i)에 의해 둘 다 노름이 $p$이다. $\mathcal{N}_p$의 원소는 $2$개이다.
- $p$가 분기하면 그 집합은 $\{P\}$이고 $P$의 노름은 $p$이다. $\mathcal{N}_p$의 원소는 $1$개이다.
- $p$가 관성이면 그 집합은 $\{\iota(p)\mathcal{O}_d\}$이고 (3)의 (ii)에 의해 그 노름은 $p^2 \ne p$이다. $\mathcal{N}_p = \varnothing$이다.

[[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 (5)에 의해 모든 소수는 이 셋 가운데 정확히 하나에 든다.

1. $p$가 홀수이면 [[splitting-and-legendre-of-discriminant|분해와 르장드르 기호]]의 (1)–(3)에 의해, $p$가 분기하는 것은 $\left(\frac{d}{p}\right) = 0$, 갈라지는 것은 $\left(\frac{d}{p}\right) = 1$, 관성인 것은 $\left(\frac{d}{p}\right) = -1$일 때이다. 위의 세 경우에서 원소의 개수는 차례로 $1 = 1 + 0$, $2 = 1 + 1$, $0 = 1 + (-1)$이므로 어느 경우에나 $1 + \left(\frac{d}{p}\right)$이다.

2. 소수의 분해의 (6)에 의해 $d \equiv 1 \pmod 8$이면 $2$는 갈라지고, $d \equiv 2$이거나 $d \equiv 3 \pmod 4$이면 분기하며, $d \equiv 5 \pmod 8$이면 관성이다. $d$는 홀수이거나 $d \equiv 2 \pmod 4$이므로(제곱 인수가 없으면 $4 \nmid d$) 이 넷 가운데 하나에 든다. 위의 세 경우에 의해 개수는 차례로 $2$, $1$, $0$이다.
:::

:::exercise[d = −14 에서 15 위의 네 소 아이디얼]
$d = -14$라 하자. $A$를 아이디얼 $(3, \sqrt{-14} - 1)$, $B$를 아이디얼 $(5, \sqrt{-14} - 1)$이라 한다.

1. $3$과 $5$가 $\mathcal{O}_{-14}$에서 갈라짐을 보이고, $A$, $\sigma_{-14}(A)$, $B$, $\sigma_{-14}(B)$의 표준 기저를 구하라. 또 $\iota(15)\mathcal{O}_{-14} = A\,\sigma_{-14}(A)\,B\,\sigma_{-14}(B)$임을 보여라.
2. $(\sqrt{-14} - 1)\mathcal{O}_{-14} = AB$이고 $(\sqrt{-14} + 1)\mathcal{O}_{-14} = \sigma_{-14}(A)\,\sigma_{-14}(B)$임을 보여라.
3. 네 아이디얼 $A$, $\sigma_{-14}(A)$, $B$, $\sigma_{-14}(B)$에서 서로 다른 둘을 골라 곱한 여섯 아이디얼 가운데 주 아이디얼인 것을 모두 찾아라.
:::

:::solution
$-14 \equiv 2 \pmod 4$이므로 $t_{-14} = 0$, $\eta_r = \sqrt{-14} - r$이고, [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 (1)에 의해 $\operatorname{Nm}_{-14}(\eta_r) = r^2 + 14$이다. 좌표가 $(m, n)$인 원소의 노름은 $m^2 + 14n^2$이다([[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (3)). $\sigma = \sigma_{-14}$, $\mathcal{O} = \mathcal{O}_{-14}$로 줄여 쓴다.

1. $\operatorname{Nm}_{-14}(\eta_1) = 15$는 $3$의 배수이고 $5$의 배수이므로 $1$은 법 $3$ 근이고 법 $5$ 근이다. $t_{-14} - 1 = -1$이고 $-1 \not\equiv 1 \pmod 3$, $-1 \not\equiv 1 \pmod 5$이므로 소수의 분해의 (4)의 (i)에 의해 $3$과 $5$는 갈라지고, $A = (3, \eta_1)$과 $B = (5, \eta_1)$에 대하여 $\sigma(A)$는 아이디얼 $(3, \eta_{-1}) = (3, \sqrt{-14} + 1)$, $\sigma(B)$는 아이디얼 $(5, \sqrt{-14} + 1)$이며, $\iota(3)\mathcal{O} = A\,\sigma(A)$, $\iota(5)\mathcal{O} = B\,\sigma(B)$이다. 소수의 분해의 (3)에 의해 표준 기저는 $-r$을 $p$로 나눈 나머지 $b$로 $(p, b, 1)$이므로
   $$
   \begin{aligned}
   A &: (3, 2, 1), & \sigma(A) &: (3, 1, 1), \\
   B &: (5, 4, 1), & \sigma(B) &: (5, 1, 1)
   \end{aligned}
   $$
   이다. [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (7)에 의해 $\iota(15)\mathcal{O} = (\iota(3)\mathcal{O})(\iota(5)\mathcal{O})$이고, 같은 항목의 (4)에 의해 이것은 $A\,\sigma(A)\,B\,\sigma(B)$이다.

2. $\eta_1 \in A$이므로 [[cancellation-and-divisibility-of-ideals|아이디얼의 소거와 나눔]]의 (2)에 의해 $\eta_1\mathcal{O} = AL$인 아이디얼 $L$이 있고, (2)의 (i), (iii)에 의해 $L \ne \{0\}$, $\eta_1 \in L$이다. [[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (1)과 [[multiplicativity-of-ideal-norm|아이디얼의 노름의 곱셈성]]의 (2)에 의해 $15 = 3\,[\mathcal{O} : L]$이므로 $[\mathcal{O} : L] = 5$이다. [[prime-ideals-of-quadratic-integer-ring|이차 수체의 정수환의 소 아이디얼]]의 (6)에 의해 $L$은 소 아이디얼이고 그 아래의 소수는 $5$이며, 같은 항목의 (1)에 의해 $\iota(5) \in L$이다. [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (1)에 의해 $B \subseteq L$이고, 노름이 둘 다 $5$이므로 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (4)에 의해 $B = L$이다. 곧 $\eta_1\mathcal{O} = AB$이다.

   [[conjugate-ideal|켤레 아이디얼]]의 (2)와 (3)의 (iii)에 의해 $\sigma(\eta_1)\mathcal{O} = \sigma(A)\,\sigma(B)$이다. $\sigma(\eta_1) = -\sqrt{-14} - 1$이고 $(-\gamma)\mathcal{O} = \gamma\mathcal{O}$이므로($-x$가 $x$와 함께 $\mathcal{O}$를 돈다) $(\sqrt{-14} + 1)\mathcal{O} = \sigma(A)\,\sigma(B)$이다.

3. 1과 2에 의해 $A\,\sigma(A) = \iota(3)\mathcal{O}$, $B\,\sigma(B) = \iota(5)\mathcal{O}$, $AB$, $\sigma(A)\,\sigma(B)$의 넷은 주 아이디얼이다. 남은 둘 $A\,\sigma(B)$와 $\sigma(A)\,B$는 주 아이디얼이 아니다.

   $A\,\sigma(B) = \gamma\mathcal{O}$라 하자. 노름의 곱셈성의 (1)에 의해 그 노름은 $15$이므로 주 아이디얼의 노름의 (1)에 의해 $\gamma$의 좌표 $(m, n)$은 $m^2 + 14n^2 = 15$를 만족한다. $n = 0$이면 $m^2 = 15$, $|n| \ge 2$이면 왼쪽이 $56$ 이상이므로 $n = \pm 1$, $m = \pm 1$이다. 그래서 $\gamma$는 $\pm(\sqrt{-14} - 1)$이거나 $\pm(\sqrt{-14} + 1)$이고, $\gamma\mathcal{O}$는 $AB$이거나 $\sigma(A)\,\sigma(B)$이다.

   - $A\,\sigma(B) = AB$이면 소거와 나눔의 (1)의 (ii)에 의해 $\sigma(B) = B$인데, 두 아이디얼의 표준 기저 $(5, 1, 1)$과 $(5, 4, 1)$이 다르므로 그렇지 않다.
   - $A\,\sigma(B) = \sigma(A)\,\sigma(B)$이면 같은 이유로 $A = \sigma(A)$이어야 하는데 표준 기저 $(3, 2, 1)$과 $(3, 1, 1)$이 다르다.

   따라서 $A\,\sigma(B)$는 주 아이디얼이 아니다. $\sigma(A)\,B = \delta\mathcal{O}$라 하면 켤레 아이디얼의 (1), (2), (3)의 (iii)에 의해 $A\,\sigma(B) = \sigma(\sigma(A)\,B) = \sigma(\delta)\mathcal{O}$가 되어 방금 본 것과 어긋나므로 $\sigma(A)\,B$도 주 아이디얼이 아니다.

   원소로 보면 $\iota(15) = \iota(3) \cdot \iota(5) = (1 + \sqrt{-14})(1 - \sqrt{-14})$의 두 곱은 네 소 아이디얼을 $(A\,\sigma(A))(B\,\sigma(B))$와 $(\sigma(A)\,\sigma(B))(AB)$로 다르게 묶은 것이다.
:::

:::exercise[법 p 근이 아닌 r 로 만든 아이디얼]
$d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $p$가 소수이며, 정수 $r$이 법 $p$ 근이 아니라 하자.

1. 아이디얼 $(p, \eta_r)$는 $\mathcal{O}_d$임을 보여라.
2. $d = 21$, $p = 5$, $r = 2$에서 1을 확인하고, $1$을 $\iota(5)$와 $\eta_2$의 $\mathcal{O}_{21}$-계수 결합으로 직접 써라. 이 예에서 [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 (3)의 결론 가운데 무엇이 깨지는지 말하라.
:::

:::solution
1. $J$를 아이디얼 $(p, \eta_r)$라 하자. $\iota(p) \in J$이므로 $J \ne \{0\}$이다. $J \ne \mathcal{O}_d$라 하자. [[existence-of-prime-ideal-factorization|소 아이디얼 분해의 존재]]의 (1)에 의해 $J$의 소 아이디얼 분해 $P_1, \dots, P_s$가 있고, (2)의 (iii)에 의해 $s \ge 1$, (2)의 (ii)에 의해 $J \subseteq P_1$이다. $\iota(p) \in P_1$이므로 [[prime-ideals-of-quadratic-integer-ring|이차 수체의 정수환의 소 아이디얼]]의 (1)에 의해 $p$는 $P_1$ 아래의 소수이다. $\eta_r \in P_1$이므로 [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]의 (2)의 (i)에 의해 $\iota(\operatorname{Nm}_d(\eta_r)) \in P_1$이고, 다시 소 아이디얼의 (1)에 의해 $p \mid \operatorname{Nm}_d(\eta_r)$이다. 이것은 $r$이 법 $p$ 근이라는 뜻이므로 가정과 어긋난다. 따라서 $J = \mathcal{O}_d$이다.

2. $21 \equiv 1 \pmod 4$, $k = 5$이므로 소수의 분해의 (1)에 의해 $\operatorname{Nm}_{21}(\eta_2) = 4 - 2 - 5 = -3$이고, $5 \nmid -3$이므로 $2$는 법 $5$ 근이 아니다. 1에 의해 아이디얼 $(5, \eta_2)$는 $\mathcal{O}_{21}$이다.

   직접 보면, $\sigma_{21}(\eta_2) \in \mathcal{O}_{21}$이고 [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 정의에 의해 $\eta_2\,\sigma_{21}(\eta_2) = \iota(\operatorname{Nm}_{21}(\eta_2)) = \iota(-3)$이다. $(-3)(-2) + 5 \cdot (-1) = 1$이므로
   $$
   \begin{aligned}
   1 = {} & \eta_2 \cdot \bigl(\iota(-2)\,\sigma_{21}(\eta_2)\bigr) \\
   & + \iota(5) \cdot \iota(-1)
   \end{aligned}
   $$
   이고, 두 계수 $\iota(-2)\,\sigma_{21}(\eta_2)$와 $\iota(-1)$은 $\mathcal{O}_{21}$의 원소이다.

   소수의 분해의 (3)은 법 $p$ 근 $r$에 대하여 아이디얼 $(p, \eta_r)$의 노름이 $p$이고 소 아이디얼이라고 말한다. 이 예에서 아이디얼 $(5, \eta_2)$는 $\mathcal{O}_{21}$이므로 그 노름은 $1$이고([[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (3)의 (iii)), 진아이디얼이 아니어서 소 아이디얼도 아니다. 곧 (3)에서 "$r$이 법 $p$ 근"이라는 가정을 빼면 결론이 모두 깨진다.
:::

:::exercise[d = 19 에서 2 의 분기]
$d = 19$라 하자.

1. $2 \nmid 19$이지만 $2$가 $\mathcal{O}_{19}$에서 분기함을 보이고, $Q$를 아이디얼 $(2, \sqrt{19} - 1)$이라 할 때 $Q^2 = \iota(2)\mathcal{O}_{19}$를 [[ideal-generated-by-two-elements-in-quadratic-ring|두 원소로 생성되는 아이디얼]]의 (3)으로 직접 확인하라.
2. 1을 써서, [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 (7)의 둘째 문장 "$p \mid \Delta_d$인 것은 정확히 $p \mid d$일 때"에서 $p$가 홀수라는 가정을 뺄 수 없음을 보여라.
:::

:::solution
1. $19 = 4 \cdot 4 + 3$이므로 $19 \equiv 3 \pmod 4$이고, 소수의 분해의 (6)에 의해 $2$는 분기하며 $\iota(2)\mathcal{O}_{19}$는 $Q$의 제곱이다. $2 \nmid 19$이다.

   직접 확인하자. $\mathcal{O} = \mathcal{O}_{19}$로 쓰고 $\beta = \sqrt{19} - 1$로 둔다. 두 원소로 생성되는 아이디얼의 (3)에 의해
   $$
   \begin{aligned}
   Q^2 = {} & \iota(4)\mathcal{O} + \iota(2)\beta\mathcal{O} \\
   & + \iota(2)\beta\mathcal{O} + \beta^2\mathcal{O}
   \end{aligned}
   $$
   이다. $\beta^2 = 19 - 2\sqrt{19} + 1 = \iota(2)(10 - \sqrt{19})$이므로 네 생성원 $\iota(4)$, $\iota(2)\beta$, $\iota(2)\beta$, $\beta^2$은 모두 $\iota(2)\mathcal{O}$에 들고, [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (1)에 의해 $Q^2 \subseteq \iota(2)\mathcal{O}$이다. 거꾸로
   $$
   \begin{aligned}
   \beta^2 + \iota(2)\beta &= 20 - 2\sqrt{19} \\
   &\quad + 2\sqrt{19} - 2 \\
   &= \iota(18) \in Q^2
   \end{aligned}
   $$
   이고 $\iota(4) \in Q^2$이므로 $\iota(2) = \iota(18) - \iota(4) \cdot \iota(4) \in Q^2$이다. 따라서 $\iota(2)\mathcal{O} \subseteq Q^2$이고 $Q^2 = \iota(2)\mathcal{O}$이다.

2. $19 \equiv 3 \pmod 4$이므로 [[discriminant-of-quadratic-field|이차 수체의 판별식]]의 정의에 의해 $\Delta_{19} = 4 \cdot 19 = 76$이다. $p = 2$이면 $2 \mid 76 = \Delta_{19}$이지만 $2 \nmid 19$이다. 그래서 "$p \mid \Delta_d$인 것은 정확히 $p \mid d$일 때"라는 말은 $p = 2$, $d = 19$에서 거짓이다. 한편 소수의 분해의 (7)의 첫째 문장 "$p$가 분기하는 것은 정확히 $p \mid \Delta_d$일 때"는 이 예에서도 맞는다(1에서 $2$는 분기하고 $2 \mid 76$). $p = 2$에서 분기를 가르는 것은 $d$가 아니라 $\Delta_d$이다.
:::
