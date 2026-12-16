---
written_by: Claude
status: reviewed
sources:
  - ref: stein-algebraic-number-theory
    loc: "20장 Exercises, 연습문제 17, p.203"
    note: "연습문제 17 은 ℚ(√11) 의 정수환에서 아이디얼 (10) 을 소 아이디얼의 곱으로 쓰라고 한다. 문제 '노름이 46 인 주 아이디얼의 분해'는 같은 종류의 계산을 d = −5 의 주 아이디얼 (1 + 3√−5)𝒪₋₅ 에서 한다."
added: 2026-12-16
---

:::exercise[d = 15 에서 두 원소로 생성한 아이디얼]
$d = 15$이고 $I$를 아이디얼 $(5 + \sqrt{15}, 3 + \sqrt{15})$라 하자.

1. 쌍 $5 + \sqrt{15}$, $3 + \sqrt{15}$에 대한 내용 보조정리의 정수 $g$를 구하고, $[\mathcal{O}_{15} : I] = 2$임을 보여라.
2. $I$의 표준 기저를 구하고, $\sigma_{15}(I) = I$와 $I^2 = \iota(2)\mathcal{O}_{15}$를 보여라.
3. $I$는 소 아이디얼이지만 주 아이디얼이 아님을 보여라.
:::

:::solution
$15 = 4 \cdot 3 + 3$이므로 $15 \equiv 3 \pmod 4$이고, [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (3)에 의해 좌표가 $(m, n)$인 원소 $m + n\sqrt{15}$의 노름은 $m^2 - 15n^2$, 대각합은 $2m$이다. $\alpha = 5 + \sqrt{15}$, $\beta = 3 + \sqrt{15}$로 둔다.

1. $\operatorname{Nm}_{15}(\alpha) = 25 - 15 = 10$, $\operatorname{Nm}_{15}(\beta) = 9 - 15 = -6$이다. $\sigma_{15}(\beta) = 3 - \sqrt{15}$이고
   $$
   \begin{aligned}
   \alpha\,\sigma_{15}(\beta) &= 15 - 5\sqrt{15} \\
   &\quad + 3\sqrt{15} - 15 \\
   &= -2\sqrt{15}
   \end{aligned}
   $$
   이므로 $\operatorname{Tr}_{15}(\alpha\,\sigma_{15}(\beta)) = 0$이다. $\alpha \ne 0$이므로 [[content-lemma-for-quadratic-ideals|내용 보조정리]]의 (1)의 (ii)에 의해 $g = \gcd(\gcd(10, 0), -6) = \gcd(10, -6) = 2$이다.

   내용 보조정리의 (2)에 의해 $I \cdot (\sigma_{15}(\alpha)\mathcal{O}_{15} + \sigma_{15}(\beta)\mathcal{O}_{15}) = \iota(2)\mathcal{O}_{15}$이다. [[conjugate-ideal|켤레 아이디얼]]의 (2)에 의해 왼쪽의 둘째 인수는 $\sigma_{15}(I)$이므로 $I\,\sigma_{15}(I) = \iota(2)\mathcal{O}_{15}$이다. $I \ne \{0\}$($\alpha \in I$)이므로 [[product-with-conjugate-ideal|아이디얼과 그 켤레 아이디얼의 곱]]의 (1)의 유일성에 의해 $[\mathcal{O}_{15} : I] = 2$이다.

2. $I$의 표준 기저를 $(a, b, c)$라 하면 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (2)에 의해 $ac = 2$이고, [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]의 (3)의 (i)에 의해 $c \mid a$이다. $c = 2$이면 $a = 1$이 되어 $c \mid a$가 깨지므로 $c = 1$, $a = 2$이다. $\alpha \in I$이고 $[\alpha]_{\mathcal{E}_{15}} = (5, 1)$이므로 아이디얼의 ℤ-기저의 (3)의 (ii)에서 $q = 1$로 두면 $2 \mid 5 - b$이고, $0 \le b < 2$이므로 $b = 1$이다. 따라서 $I$의 표준 기저는 $(2, 1, 1)$이다.

   켤레 아이디얼의 (4)에서 $15 \equiv 3 \pmod 4$이므로 $b^*$는 $-1$을 $2$로 나눈 나머지 $1$이고, $\sigma_{15}(I)$의 표준 기저도 $(2, 1, 1)$이다. 아이디얼의 ℤ-기저의 (4)에 의해 표준 기저가 같은 두 $\{0\}$이 아닌 아이디얼은 같으므로 $\sigma_{15}(I) = I$이다. 그러면 1에서 $I^2 = I\,\sigma_{15}(I) = \iota(2)\mathcal{O}_{15}$이다.

3. $[\mathcal{O}_{15} : I] = 2$는 소수이므로 [[prime-ideals-of-quadratic-integer-ring|이차 수체의 정수환의 소 아이디얼]]의 (6)에 의해 $I$는 소 아이디얼이다. $I = \gamma\mathcal{O}_{15}$인 $\gamma$가 있다고 하자. $I \ne \{0\}$이므로 $\gamma \ne 0$이고, [[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (1)에 의해 $|\operatorname{Nm}_{15}(\gamma)| = 2$이다. $\gamma$의 좌표를 $(m, n)$이라 하면 $m^2 - 15n^2 = \pm 2$이고, $15n^2$은 $5$의 배수이므로 $m^2$을 $5$로 나눈 나머지는 $2$이거나 $3$이다. 그런데 $m$을 $5$로 나눈 나머지가 $0, 1, 2, 3, 4$일 때 $m^2$을 $5$로 나눈 나머지는 $0, 1, 4, 4, 1$이다. 모순이므로 $I$는 주 아이디얼이 아니다.
:::

:::exercise[주 아이디얼로 나누면 남는 것]
$d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $I$, $J$가 $\{0\}$이 아닌 $\mathcal{O}_d$의 아이디얼이라 하자.

1. $I$와 $IJ$가 둘 다 주 아이디얼이면 $J$도 주 아이디얼임을 보여라.
2. 1에서 "$I$가 주 아이디얼"이라는 가정을 뺄 수 없음을 앞 문제의 아이디얼로 보여라.
:::

:::solution
1. $I = \alpha\mathcal{O}_d$, $IJ = \beta\mathcal{O}_d$라 하자. $I \ne \{0\}$이므로 $\alpha \ne 0$이다. [[ideal-generated-by-two-elements-in-quadratic-ring|두 원소로 생성되는 아이디얼]]의 (3)에 의해 $(\alpha\mathcal{O}_d)J = \alpha J$이므로 $\alpha J = \beta\mathcal{O}_d$이다. $\beta \in \beta\mathcal{O}_d = \alpha J$이므로 $\beta = \alpha j$인 $j \in J$가 있다. 그러면
   $$
   \begin{aligned}
   \beta\mathcal{O}_d &= \{\alpha j x : x \in \mathcal{O}_d\} \\
   &= \alpha\,(j\mathcal{O}_d)
   \end{aligned}
   $$
   이므로 $\alpha J = \alpha\,(j\mathcal{O}_d)$이다. [[cancellation-and-divisibility-of-ideals|아이디얼의 소거와 나눔]]의 (1)의 (i)에 의해 $J = j\mathcal{O}_d$이고, $J$는 주 아이디얼이다.

2. $d = 15$이고 $I$가 앞 문제의 아이디얼이라 하자. $J = I$로 두면 $IJ = I^2 = \iota(2)\mathcal{O}_{15}$는 주 아이디얼이지만 $J = I$는 주 아이디얼이 아니다(앞 문제의 3). 이때 1의 가정 가운데 깨진 것은 "$I$가 주 아이디얼"뿐이다.
:::

:::exercise[노름이 서로 다른 두 소수의 곱인 아이디얼]
$d$가 $1$이 아닌 제곱 인수가 없는 정수이고, $p$, $q$가 서로 다른 소수이며, $I$가 $\{0\}$이 아닌 아이디얼이고 $[\mathcal{O}_d : I] = pq$라 하자. 노름이 $p$인 소 아이디얼 $P$와 노름이 $q$인 소 아이디얼 $Q$가 있어 $I = PQ$임을 보이고, $I$의 소 아이디얼 분해는 열 $P, Q$와 $Q, P$뿐임을 보여라.
:::

:::solution
$pq \ne 1$이므로 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (3)의 (iii)에 의해 $I \ne \mathcal{O}_d$이다. [[existence-of-prime-ideal-factorization|소 아이디얼 분해의 존재]]의 (1)에 의해 $I$의 소 아이디얼 분해 $P_1, \dots, P_r$이 있고, 같은 항목의 (2)의 (iii)에 의해 $r \ge 1$, (2)의 (ii)에 의해 $I \subseteq P_1$이다. $P = P_1$로 둔다.

$P$는 $\{0\}$이 아닌 소 아이디얼이므로 진아이디얼이고, 아이디얼의 노름의 (3)의 (iii)에 의해 $[\mathcal{O}_d : P] \ne 1$이다. [[cancellation-and-divisibility-of-ideals|아이디얼의 소거와 나눔]]의 (2)에 의해 $I = PL$인 아이디얼 $L$이 있고, (2)의 (i)에 의해 $L \ne \{0\}$이다. [[multiplicativity-of-ideal-norm|아이디얼의 노름의 곱셈성]]의 (2)에 의해
$$
pq = [\mathcal{O}_d : P]\,[\mathcal{O}_d : L]
$$
이다. 한편 $\ell$을 $P$ 아래의 소수라 하면 [[prime-ideals-of-quadratic-integer-ring|이차 수체의 정수환의 소 아이디얼]]의 (3)에 의해 $[\mathcal{O}_d : P]$는 $\ell$이거나 $\ell^2$이다. $\ell \mid pq$이므로 [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $\ell \mid p$이거나 $\ell \mid q$이고, 둘 다 소수이므로 $\ell = p$이거나 $\ell = q$이다. $[\mathcal{O}_d : P] = \ell^2$이면 $\ell^2 \mid pq$이므로, $\ell = p$일 때 $p \mid q$, $\ell = q$일 때 $q \mid p$가 되어 $p \ne q$와 어긋난다. 따라서 $[\mathcal{O}_d : P] = \ell$은 $p$이거나 $q$이다. $q$이면 두 소수의 이름을 바꾸어 읽으면 되므로 $[\mathcal{O}_d : P] = p$라 하자. 그러면 $[\mathcal{O}_d : L] = q$는 소수이고, 소 아이디얼의 (6)에 의해 $L$은 소 아이디얼이다. $Q = L$로 두면 $I = PQ$이다.

$P \ne Q$(노름이 다르다)이므로 열 $P, Q$와 $Q, P$는 둘 다 $I$의 소 아이디얼 분해이다([[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (1), (5)). 다른 분해 $Q_1, \dots, Q_s$가 있으면 [[unique-prime-ideal-factorization|소 아이디얼 분해의 유일성]]의 (1)에 의해 $s = 2$이고 $\{Q_1, Q_2\} = \{P, Q\}$이며, $P \ne Q$이므로 그 열은 $P, Q$이거나 $Q, P$이다.
:::

:::exercise[노름이 46 인 주 아이디얼의 분해]
$d = -5$이고 $\alpha = 1 + 3\sqrt{-5}$라 하자. $P$를 아이디얼 $(2, 1 + \sqrt{-5})$, $Q$를 아이디얼 $(23, 8 + \sqrt{-5})$라 한다.

1. $P$와 $Q$의 표준 기저를 구하고, 둘 다 소 아이디얼임을 보여라.
2. $\alpha\mathcal{O}_{-5} = PQ$임을 보여라.
3. $\alpha\mathcal{O}_{-5} \ne P\,\sigma_{-5}(Q)$임을 보여라.
4. $P$와 $Q$는 둘 다 주 아이디얼이 아님을 보여라.
:::

:::solution
$-5 \equiv 3 \pmod 4$이므로 좌표가 $(m, n)$인 원소 $m + n\sqrt{-5}$의 노름은 $m^2 + 5n^2$이다([[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (3)).

1. $\operatorname{Nm}_{-5}(1 + \sqrt{-5}) = 6$이고 $\operatorname{Nm}_{-5}(8 + \sqrt{-5}) = 64 + 5 = 69 = 3 \cdot 23$이다. 세 쌍 $(2, 1, 1)$은 $1 \mid 2$, $1 \mid 1$, $2 \mid 6$을, 세 쌍 $(23, 8, 1)$은 $1 \mid 23$, $1 \mid 8$, $23 \mid 69$를 만족하므로 [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]의 (4)에 의해 $\operatorname{span}_{\mathbb{Z}}(\iota(2), 1 + \sqrt{-5})$와 $\operatorname{span}_{\mathbb{Z}}(\iota(23), 8 + \sqrt{-5})$는 표준 기저가 각각 $(2, 1, 1)$, $(23, 8, 1)$인 아이디얼이다. [[ideal-generated-by-two-elements-in-quadratic-ring|두 원소로 생성되는 아이디얼]]의 (2)에 의해 이 두 아이디얼은 $P$와 $Q$이다. [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (2)에 의해 $[\mathcal{O}_{-5} : P] = 2$, $[\mathcal{O}_{-5} : Q] = 23$이고, 둘 다 소수이므로 [[prime-ideals-of-quadratic-integer-ring|이차 수체의 정수환의 소 아이디얼]]의 (6)에 의해 $P$와 $Q$는 소 아이디얼이며 그 아래의 소수는 $2$와 $23$이다.

2. $[\alpha]_{\mathcal{E}_{-5}} = (1, 3)$이다. 아이디얼의 ℤ-기저의 (3)의 (ii)에서 $q = 3$으로 두면, $1 - 3 \cdot 1 = -2$는 $2$의 배수이고 $1 - 3 \cdot 8 = -23$은 $23$의 배수이므로 $\alpha \in P$이고 $\alpha \in Q$이다. $\operatorname{Nm}_{-5}(\alpha) = 1 + 45 = 46$이므로 [[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (1)에 의해 $[\mathcal{O}_{-5} : \alpha\mathcal{O}_{-5}] = 46$이다.

   $\alpha\mathcal{O}_{-5} \subseteq P$이므로 [[cancellation-and-divisibility-of-ideals|아이디얼의 소거와 나눔]]의 (2)에 의해 $\alpha\mathcal{O}_{-5} = PL$인 아이디얼 $L$이 있고, (2)의 (i)에 의해 $L \ne \{0\}$, (2)의 (iii)에 의해 $\alpha\mathcal{O}_{-5} \subseteq L$이다. [[multiplicativity-of-ideal-norm|아이디얼의 노름의 곱셈성]]의 (2)에 의해 $46 = 2\,[\mathcal{O}_{-5} : L]$이므로 $[\mathcal{O}_{-5} : L] = 23$이고, 소 아이디얼의 (6)에 의해 $L$은 소 아이디얼이며 그 아래의 소수는 $23$이다. 소 아이디얼의 (1)에 의해 $\iota(23) \in L$이고, $\alpha \in L$이다. 그러면
   $$
   \begin{aligned}
   \iota(3)(8 + \sqrt{-5}) &= 24 + 3\sqrt{-5} \\
   &= \alpha + \iota(23) \in L
   \end{aligned}
   $$
   이고 $\iota(23)(8 + \sqrt{-5}) \in L$이므로
   $$
   \begin{aligned}
   & 8 + \sqrt{-5} \\
   &\quad = \iota(8) \cdot \iota(3)(8 + \sqrt{-5}) \\
   &\qquad - \iota(23)(8 + \sqrt{-5}) \\
   &\quad \in L
   \end{aligned}
   $$
   이다($8 \cdot 3 - 23 = 1$). [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (1)에 의해 $Q \subseteq L$이고, 두 노름이 $23$으로 같으므로 아이디얼의 노름의 (4)에 의해 $Q = L$이다. 따라서 $\alpha\mathcal{O}_{-5} = PQ$이다.

3. [[conjugate-ideal|켤레 아이디얼]]의 (4)에서 $-5 \equiv 3 \pmod 4$이므로 $b^*$는 $-8$을 $23$으로 나눈 나머지 $15$이고, $\sigma_{-5}(Q)$의 표준 기저는 $(23, 15, 1)$이다. $1 - 3 \cdot 15 = -44$는 $23$의 배수가 아니므로 아이디얼의 ℤ-기저의 (3)의 (ii)에 의해 $\alpha \notin \sigma_{-5}(Q)$이다. $P\,\sigma_{-5}(Q) \subseteq \sigma_{-5}(Q)$([[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (6)의 (ii))이므로 $\alpha \notin P\,\sigma_{-5}(Q)$이고, $\alpha\mathcal{O}_{-5} \ne P\,\sigma_{-5}(Q)$이다.

4. $P = \gamma\mathcal{O}_{-5}$이면 주 아이디얼의 노름의 (1)에 의해 $\gamma$의 좌표 $(m, n)$이 $m^2 + 5n^2 = 2$를 만족해야 한다. $n \ne 0$이면 왼쪽이 $5$ 이상이고 $n = 0$이면 $m^2 = 2$이므로 그런 정수는 없다. 마찬가지로 $Q$가 주 아이디얼이면 $m^2 + 5n^2 = 23$인 정수가 있어야 하는데, $|n| \ge 3$이면 왼쪽이 $45$ 이상이고, $n = 0, \pm 1, \pm 2$이면 $m^2$이 $23, 18, 3$이어야 하며 어느 것도 제곱수가 아니다. 따라서 주 아이디얼 $\alpha\mathcal{O}_{-5}$는 주 아이디얼이 아닌 두 소 아이디얼의 곱이다.
:::

:::exercise[ℤ[√−3] 에서 소 아이디얼의 곱으로 쓸 수 없는 아이디얼]
$R = \iota(\mathbb{Z})[\sqrt{-3}]$이고 $P$를 [[failure-in-z-sqrt-minus-3|정수환보다 작은 환에서 깨지는 예]]의 아이디얼 $\iota(2)R + (1 + \sqrt{-3})R$이라 하자. $R$의 아이디얼 $\iota(2)R$는, $0$ 이상인 정수 $r$과 $\{0\}$이 아닌 $R$의 소 아이디얼의 열 $Q_1, \dots, Q_r$을 어떻게 잡아도 $Q_1 \cdots Q_r$과 같지 않음을 보여라. 곱은 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 것을 환 $R$에서 쓴 것이다.
:::

:::solution
$\beta = 1 + \sqrt{-3}$으로 둔다. 정수환보다 작은 환에서 깨지는 예의 설정에 따라 $R$은 정역이고 원소마다 $m + n\sqrt{-3}$으로 쓰는 정수 $m$, $n$은 하나씩이다.

**$\iota(2)R$를 품는 소 아이디얼은 $P$뿐이다.** $Q$가 $\iota(2)R \subseteq Q$인 $R$의 소 아이디얼이라 하자.
$$
\begin{aligned}
\beta^2 &= 1 + 2\sqrt{-3} - 3 \\
&= \iota(2)(-1 + \sqrt{-3})
\end{aligned}
$$
이므로 $\beta\beta \in \iota(2)R \subseteq Q$이고, 소 아이디얼의 정의([[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]])에 의해 $\beta \in Q$이다. $\iota(2) \in Q$이므로 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (1)에 의해 $P \subseteq Q$이다. 정수환보다 작은 환에서 깨지는 예의 (1)의 (ii)에 의해 $P$는 극대 아이디얼이고, $Q$는 진아이디얼이므로 $Q = P$이다.

**곱과 같다고 하면 모순이다.** $\iota(2)R = Q_1 \cdots Q_r$이라 하자.

- $r = 0$이면 빈 곱의 정의에 의해 $\iota(2)R = R$이므로 $1 = \iota(2)(m + n\sqrt{-3})$인 정수 $m$, $n$이 있다. 좌표가 하나뿐이므로 $1 = 2m$이고, 이런 정수 $m$은 없다.
- $r \ge 1$이면 아이디얼의 유한 곱과 거듭제곱의 (6)의 (ii)에 의해 모든 $k$에서 $\iota(2)R = Q_1 \cdots Q_r \subseteq Q_k$이고, 위에서 본 것에 의해 $Q_k = P$이다. 따라서 모든 항이 $P$이고, 거듭제곱의 정의에 의해 $\iota(2)R = P^r$이다.
- $r = 1$이면 $\iota(2)R = P$인데, 이것은 정수환보다 작은 환에서 깨지는 예의 (3)과 어긋난다.
- $r \ge 2$이면 아이디얼의 유한 곱과 거듭제곱의 (8)의 (ii)와 (6)의 (ii)에 의해 $P^r = P^2 P^{r-2} \subseteq P^2$이고, 정수환보다 작은 환에서 깨지는 예의 (2)에 의해 $P^2 = \iota(2)P$이다. 그러면 $\iota(2) \in \iota(2)R = P^r \subseteq \iota(2)P$이므로 $\iota(2) = \iota(2)x$인 $x \in P$가 있고, 복소수에서 $\iota(2) \ne 0$으로 약분하면 $x = 1$이다. 곧 $1 \in P$이고 $P = R$인데, 이것은 같은 항목의 (1)의 (ii)의 $P \ne R$과 어긋난다.

어느 경우에도 모순이므로 $\iota(2)R$는 $\{0\}$이 아닌 소 아이디얼의 유한 곱이 아니다. 정수환 $\mathcal{O}_d$에서는 [[existence-of-prime-ideal-factorization|소 아이디얼 분해의 존재]]의 (1)에 의해 $\{0\}$이 아닌 모든 아이디얼이 그런 곱이므로, 이 문제는 그 정리를 $\mathcal{O}_{-3}$보다 작은 환 $R$로 옮길 수 없음을 보여 준다.
:::
