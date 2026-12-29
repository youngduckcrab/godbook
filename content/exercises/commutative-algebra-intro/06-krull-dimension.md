---
written_by: Claude
status: reviewed
sources:
  - ref: mathlib4-commutative-algebra
    loc: "Polynomial.ringKrullDim_of_isNoetherianRing, RingTheory/KrullDimension/Polynomial.lean:104–112 — 문제 '정수 계수 다항식환의 크룰 차원'의 결론은 이 정리(극대 조건에 해당하는 가정 아래 R[X] 의 차원은 R 의 차원보다 1 크다)에서 R = ℤ 인 경우이다. 풀이는 ℚ[X] 와 ℤ_p[X] 로 옮겨 사슬을 직접 센다"
added: 2026-12-29
---

:::exercise[영인자가 있는 환의 크룰 차원]
$k$가 체라 하자. 다음 환의 극소 소 아이디얼을 모두 구하고 크룰 차원을 구하라. 괄호는 그 원소들이 생성한 아이디얼이다.

1. $\mathbb{Z}_{12}[X]$
2. $k[X, Y, Z]/(XY, YZ, ZX)$
3. $k[X, Y, Z, W]/(XY, ZW)$
:::

:::solution
세 환은 모두 극대 조건을 갖는다. 첫째 환은 [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 (3)의 (i)과 [[hilbert-basis-theorem-for-the-maximal-condition|극대 조건에 대한 힐베르트 기저 정리]]의 (1)에 의한 것이고, 나머지 둘은 뒤 항목의 (3)에 의한 것이다. 따라서 [[krull-dimension|소 아이디얼의 사슬과 크룰 차원]]의 (5)를 쓸 수 있다.

다음 사실도 쓴다. 환 $R$의 진아이디얼 $I$에 대하여, $I$를 포함하는 소 아이디얼의 유한 열 $P_1, \dots, P_r$이 있어 서로 다른 둘 사이에 포함관계가 없고, $I$를 포함하는 모든 소 아이디얼이 어떤 $P_i$를 포함한다고 하자. 그러면 $I$ 위의 극소 소 아이디얼은 정확히 $P_1, \dots, P_r$이다. $I \subseteq P' \subseteq P_i$인 소 아이디얼 $P'$은 어떤 $P_j$를 포함하므로 $P_j \subseteq P_i$, 곧 $j = i$이고 $P' = P_i$이다. 또 극소 소 아이디얼은 어떤 $P_i$를 포함하므로 $P_i$와 같다.

**1.** $R = \mathbb{Z}_{12}[X]$라 하자. $d$가 $2$나 $3$일 때, 계수를 법 $d$로 줄이는 환 준동형 $R \to \mathbb{Z}_d[X]$는 전사이고 그 핵은 모든 계수가 $[d]$의 배수인 다항식 전체, 곧 $dR$이다. [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]의 (3)에 의해 $R/dR \cong \mathbb{Z}_d[X]$이고 이것은 정역이므로 $2R$과 $3R$은 소 아이디얼이다. $R$의 소 아이디얼 $Q$는 $2 \cdot 2 \cdot 3 = 0$을 원소로 가지므로 $2$나 $3$을 원소로 갖는다. $3 - 2 = 1$이므로 $2R$과 $3R$ 사이에 포함관계가 없다. 따라서 극소 소 아이디얼은 $2R$과 $3R$이다. $\operatorname{kdim} \mathbb{Z}_2[X] = \operatorname{kdim} \mathbb{Z}_3[X] = 1$이므로(소 아이디얼의 사슬과 크룰 차원의 (2)의 (iii)) $\operatorname{kdim} R = 1$이다.

**2.** $B = k[X, Y, Z]$라 하자. $XY$, $YZ$, $ZX$를 원소로 갖는 소 아이디얼 $Q$는 $X$, $Y$, $Z$ 가운데 적어도 둘을 원소로 갖는다. 예를 들어 $X \notin Q$이면 $XY, ZX \in Q$에서 $Y, Z \in Q$이다. 거꾸로 $(X, Y)$, $(Y, Z)$, $(Z, X)$는 세 식을 모두 원소로 갖는다. [[dimension-of-a-polynomial-ring-over-a-field|체 위 다항식환의 크룰 차원]]의 (1)에 의해(부정원의 순서를 바꾸어 쓴다) 이 셋은 소 아이디얼이고, 셋 가운데 하나로 나눈 환은 부정원 하나의 다항식환과 동형이다. 서로 포함관계가 없으므로 이 셋이 $(XY, YZ, ZX)$ 위의 극소 소 아이디얼이다.

[[ideals-of-a-quotient-ring|몫환의 극대 아이디얼과 소 아이디얼]]의 (3)과 (4), [[correspondence-theorem-for-rings|환의 대응 정리]]의 (3)에 의해 $B/I$의 극소 소 아이디얼은 정확히 $I$ 위의 극소 소 아이디얼의 상이고, 상으로 나눈 환은 $B$를 처음의 소 아이디얼로 나눈 환과 동형이다([[homomorphism-through-a-quotient-ring|몫환을 거치는 환 준동형]]의 (5)와 환의 제1 동형 정리의 (3)). 따라서 $X$, $Y$, $Z$의 잉여류를 $x$, $y$, $z$라 하면 극소 소 아이디얼은 $(x, y)$, $(y, z)$, $(z, x)$이고 크룰 차원은 $1$이다. 도형으로는 세 좌표축의 합집합이다.

**3.** $XY$와 $ZW$를 원소로 갖는 소 아이디얼은 $X$나 $Y$를 원소로 갖고, $Z$나 $W$를 원소로 갖는다. 따라서 $(X, Z)$, $(X, W)$, $(Y, Z)$, $(Y, W)$ 가운데 하나를 포함한다. 이 넷은 두 식을 원소로 갖는 소 아이디얼이고 서로 포함관계가 없다. 2와 같은 까닭으로 극소 소 아이디얼은 이 넷의 상이고, 그것으로 나눈 환은 부정원 둘의 다항식환과 동형이다. 체 위 다항식환의 크룰 차원의 (2)에 의해 크룰 차원은 $2$이다.

2에서는 식 셋으로 나누어 차원이 $3$에서 $1$로, 3에서는 식 둘로 나누어 $4$에서 $2$로 줄었다. 줄어든 만큼은 둘 다 $2$이고 식의 개수는 다르다.
:::

:::exercise[직곱의 크룰 차원]
$R_1$, $R_2$가 단위원을 갖는 가환환이고 크룰 차원이 유한하다고 하자. 극대 조건은 가정하지 않는다.

1. $R_1 \times R_2$의 소 아이디얼은 정확히, $R_1$의 소 아이디얼 $Q_1$에 대한 $Q_1 \times R_2$와 $R_2$의 소 아이디얼 $Q_2$에 대한 $R_1 \times Q_2$임을 보여라.
2. $\operatorname{kdim} (R_1 \times R_2)$는 $\operatorname{kdim} R_1$과 $\operatorname{kdim} R_2$ 가운데 작지 않은 쪽임을 보여라.
3. $\mathbb{Z} \times \mathbb{Q}[X, Y]$에서 높이가 $1$인 극대 아이디얼과 높이가 $2$인 극대 아이디얼을 하나씩 찾아라.
:::

:::solution
$R = R_1 \times R_2$, $e = (1, 0)$, $f = (0, 1)$이라 하자. $ef = 0$이고 $e + f = 1$이다.

**1.** $Q$가 $R$의 소 아이디얼이라 하자. $ef = 0 \in Q$이므로 $e$나 $f$가 $Q$에 속하고, $e + f = 1 \notin Q$이므로 둘 다 속하지는 않는다. $f \in Q$라 하자. $Q$는 $fR = \{0\} \times R_2$를 포함한다. [[direct-product-of-rings|환의 직곱]]의 (3)에 의해 이것은 전사인 사영 $p_1 : R \to R_1$의 핵이다. [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]의 (3)과 [[ideals-of-a-quotient-ring|몫환의 극대 아이디얼과 소 아이디얼]]의 (3), (4)에 의해, $p_1$의 핵을 포함하는 $R$의 소 아이디얼은 정확히 $R_1$의 소 아이디얼 $Q_1$의 역상 $p_1^{-1}(Q_1) = Q_1 \times R_2$이다. $e \in Q$일 때는 $p_2$로 같은 말을 하면 $Q = R_1 \times Q_2$이다.

**2.** $Q_1 \times R_2 \subseteq Q_1' \times R_2$인 것은 정확히 $Q_1 \subseteq Q_1'$일 때이다. 또 $f \in Q_1 \times R_2$이고 $f \notin R_1 \times Q_2$이며 $e$에 대해서는 반대이므로, 두 종류의 소 아이디얼 사이에는 포함관계가 없다. 따라서 $R$의 소 아이디얼의 사슬은 모두 한 종류로만 이루어지고, $R_1$의 사슬이나 $R_2$의 사슬에서 하나씩 나온다. $R$에 길이 $n$인 사슬이 있는 것은 정확히 $R_1$이나 $R_2$에 길이 $n$인 사슬이 있을 때이므로, 가장 긴 사슬의 길이는 $\operatorname{kdim} R_1$과 $\operatorname{kdim} R_2$ 가운데 작지 않은 쪽이다.

**3.** 2에서 본 사슬의 대응에 의해 $R$에서 $Q_1 \times R_2$의 높이는 $R_1$에서 $Q_1$의 높이와 같고, $R_1 \times Q_2$도 같다. $\mathbb{Z}$에서 $2\mathbb{Z}$의 높이는 $1$이다. $\mathbb{Z}$는 유일 인수분해 정역이고 $2$는 기약원이므로 [[height-of-a-prime-ideal|소 아이디얼의 높이]]의 (6)의 (ii)에 의한 것이다. 그 항목의 (5)에 의해 $\mathbb{Q}[X, Y]$에서 $X$, $Y$로 생성한 아이디얼 $\mathfrak{n}$의 높이는 $2$이다. 따라서 $2\mathbb{Z} \times \mathbb{Q}[X, Y]$는 높이가 $1$, $\mathbb{Z} \times \mathfrak{n}$은 높이가 $2$이다. 이것으로 나눈 환은 각각 체 $\mathbb{Z}_2$, $\mathbb{Q}$와 동형이므로 둘 다 극대 아이디얼이다.
:::

:::exercise[한 부정원의 다항식 둘 사이의 관계]
$k$가 체라 하자.

1. $k[T]$의 두 원소로 이루어진 열은 언제나 $k$ 위에서 대수적으로 독립이 아님을 보여라.
2. $u = T^2 - 1$, $v = T^3 - T$라 하자. $k[X, Y]$에서 $f(u, v) = 0$인 $f$ 전체는 $Y^2 - X^2(X + 1)$이 생성한 아이디얼임을 보여라.
:::

:::solution
**1.** [[krull-dimension|소 아이디얼의 사슬과 크룰 차원]]의 (2)의 (iii)에 의해 $\operatorname{kdim} k[T] = 1$이다. $k[T]$는 유한생성 가환 $k$-대수이므로 [[dimension-and-algebraic-independence|유한생성 대수의 크룰 차원과 대수적 독립]]의 (2)에 의해 대수적으로 독립인 열의 길이는 $1$ 이하이다.

**2.** $B = k[X, Y]$이고 $\varphi : B \to k[T]$가 $f$를 $f(u, v)$로 보내는 $k$-대수 준동형이라 하자. $g = Y^2 - X^2(X + 1)$로 둔다. $T^2 = u + 1$이고 $v = Tu$이므로
$$
v^2 = T^2u^2 = u^2(u + 1)
$$
이고 $g \in \operatorname{Ker} \varphi$이다.

*$g$는 기약이다.* $g = hh'$이고 $h$, $h'$이 $B$의 가역원이 아니라 하자. $g$를 $k[X]$를 계수로 하는 $Y$의 다항식으로 보면([[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (4)의 (ii)) 모닉이고 차수가 $2$이다. $h$와 $h'$의 최고차계수의 곱이 $1$이므로 두 최고차계수는 $k[X]$의 가역원, 곧 $0$이 아닌 상수이다. 따라서 $h$나 $h'$의 $Y$에 대한 차수가 $0$이면 그것은 $B$의 가역원이 되어 모순이다. 두 차수는 모두 $1$이고, 상수를 곱해 $h = Y - a$, $h' = Y - b$($a, b \in k[X]$)로 둘 수 있다. $Y$의 계수를 견주면 $b = -a$이고 $a^2 = X^2(X + 1)$이다. 왼쪽의 차수는 짝수이고 오른쪽의 차수는 $3$이므로 모순이다.

*핵은 $gB$이다.* $B/\operatorname{Ker} \varphi$는 $k[T]$의 부분환 $k[u, v]$와 동형이고 정역이므로 $\operatorname{Ker} \varphi$는 소 아이디얼이다. 이것은 $g$를 원소로 가지므로 $\{0\}$이 아니다. 극대 아이디얼도 아니다. 극대라면 $k[u, v]$가 체여서 $u$의 역원이 $k[T]$에 있어야 하는데, $u$는 상수가 아닌 다항식이므로 $k[T]$의 가역원이 아니다. [[dimension-of-a-hypersurface|초곡면의 크룰 차원과 평면의 소 아이디얼]]의 (3)에 의해 $\operatorname{Ker} \varphi = hB$인 기약 다항식 $h$가 있다. $h \mid g$이고 $g$가 기약이며 $h$는 가역원이 아니므로 $h$와 $g$는 연관원이고 $\operatorname{Ker} \varphi = gB$이다.
:::

:::exercise[크룰 차원을 견주어 핵을 구하기]
$k$가 체이고 $B = k[X, Y, Z]$라 하자. $\varphi : B \to k[S, T]$는 $X$를 $S^2$으로, $Y$를 $T$로, $Z$를 $ST$로 보내는 $k$-대수 준동형이고 $C$는 그 상이다.

1. $S^2$, $T$가 $C$의 뇌터 정규화임을 보이고 $\operatorname{kdim} C$를 구하라.
2. $g = Z^2 - XY^2$이 $B$의 기약원임을 보여라.
3. $\operatorname{Ker} \varphi = gB$임을 보여라.
:::

:::solution
**1.** $C$는 $S^2$, $T$, $ST$로 생성되는 가환 $k$-대수이다. $f = \sum c_{i,j}Y_1^iY_2^j$이면 $f(S^2, T) = \sum c_{i,j}S^{2i}T^j$이고, 서로 다른 $(i, j)$는 서로 다른 단항식을 주므로 $f(S^2, T) = 0$이면 $f = 0$이다. 또 $ST$는 모닉 다항식 $U^2 - S^2T^2 \in k[S^2, T][U]$의 근이므로 $k[S^2, T]$ 위에서 정수적이고, [[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 (3)의 (ii)에 의해 $C = k[S^2, T][ST]$는 $k[S^2, T]$의 유한 확대이다. 따라서 $S^2$, $T$는 길이 $2$인 뇌터 정규화이고, [[dimension-and-algebraic-independence|유한생성 대수의 크룰 차원과 대수적 독립]]의 (1)에 의해 $\operatorname{kdim} C = 2$이다.

**2.** $g = hh'$($h, h' \in B$)이라 하자. $X$에 대한 차수의 합은 $1$이므로([[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (6)의 (i)) 한쪽, 이를테면 $h$의 $X$에 대한 차수가 $0$이고 $h' = aX + b$인 $a, b \in k[Y, Z]$가 있다. 그러면 $h \in k[Y, Z]$이고 $ha = -Y^2$, $hb = Z^2$이다. 첫 식에서 $h$의 $Z$에 대한 차수가 $0$이고, 둘째 식에서 $h$의 $Y$에 대한 차수가 $0$이다. 따라서 $h$는 $0$이 아닌 상수이고 가역원이다. $g$는 $0$도 가역원도 아니므로 기약원이다.

**3.** $Q = \operatorname{Ker} \varphi$라 하자. $(ST)^2 = S^2 \cdot T^2$이므로 $g \in Q$이다. $C$는 정역이고 $B/Q \cong C$이므로 $Q$는 소 아이디얼이다. 2와 [[dimension-of-a-hypersurface|초곡면의 크룰 차원과 평면의 소 아이디얼]]의 (2)의 (i), (1)에 의해 $gB$는 소 아이디얼이고 $D = B/gB$는 크룰 차원이 $2$인 정역이다.

$Q \ne gB$라 하자. $Q$의 상 $\overline{Q} = \{q + gB : q \in Q\}$는 $\{0\}$이 아닌 $D$의 소 아이디얼이고([[ideals-of-a-quotient-ring|몫환의 극대 아이디얼과 소 아이디얼]]의 (3)), $D/\overline{Q}$는 $B/Q$, 곧 $C$와 동형이다. [[krull-dimension|소 아이디얼의 사슬과 크룰 차원]]의 (4)의 (iii)에 의해 $\operatorname{kdim} C + 1 \le \operatorname{kdim} D$, 곧 $3 \le 2$이다. 모순이므로 $Q = gB$이다.
:::

:::exercise[공통 인수가 없는 두 곡선]
$k$가 체이고 $P = k[X, Y]$이며 $f, g \in P$는 상수 다항식이 아니라 하자. $f$와 $g$를 함께 나누는 기약 다항식이 없고 $I = fP + gP \ne P$라 하자.

1. $\operatorname{kdim} P/I = 0$이고 $P/I$가 $k$ 위에서 유한차원임을 보여라.
2. $f$와 $g$의 $k^2$ 안의 공통 영점은 $\dim_k P/I$개 이하임을 보여라.
3. $f = Y^2 - X^3$, $g = Y - X$일 때 공통 영점의 개수와 $\dim_k P/I$를 구하라.
4. 공통 인수가 없다는 가정을 빼면 1이 성립하지 않는 예를 들어라.
:::

:::solution
**1.** $Q$가 $I \subseteq Q$인 $P$의 소 아이디얼이라 하자. [[dimension-of-a-hypersurface|초곡면의 크룰 차원과 평면의 소 아이디얼]]의 (3)에 의해 $Q$는 $\{0\}$이거나, 기약 다항식 $h$에 대한 $hP$이거나, 극대 아이디얼이다. $f \in Q$이고 $f \ne 0$이므로 $Q \ne \{0\}$이다. $Q = hP$라면 $h \mid f$이고 $h \mid g$이므로 가정에 어긋난다. 따라서 $Q$는 극대 아이디얼이다. [[ideals-of-a-quotient-ring|몫환의 극대 아이디얼과 소 아이디얼]]의 (2)와 (4)에 의해 $P/I$의 모든 소 아이디얼은 극대 아이디얼이다. $P/I$는 유한생성 가환 $k$-대수이므로 [[dimension-and-algebraic-independence|유한생성 대수의 크룰 차원과 대수적 독립]]의 (5)에 의해 $\operatorname{kdim} P/I = 0$이고 $P/I$는 $k$ 위에서 유한차원이다.

**2.** 1과 [[number-of-zeros-bound|공통 영점의 개수와 몫환의 차원]]의 (5)에 의해 $\mathbf{Z}(I)$는 유한집합이고 그 원소의 개수는 $\dim_k P/I$ 이하이다. $\mathbf{Z}(I)$는 $f$와 $g$의 공통 영점 전체이다.

**3.** $(a, b)$가 공통 영점이면 $b = a$이고 $a^2 - a^3 = a^2(1 - a) = 0$이므로 $a = 0$이거나 $a = 1$이다. 공통 영점은 $(0, 0)$과 $(1, 1)$ 두 개이다. $Y$에 $X$를 대입하는 전사 준동형 $P \to k[X]$의 핵은 $gP$이고, $f$의 상은 $X^2 - X^3$이다. 따라서 $P/I \cong k[X]/(X^2 - X^3)k[X]$이고, [[basis-of-quotient-of-polynomial-ring|다항식으로 나눈 몫환의 기저]]의 (3)에 의해 $\dim_k P/I = 3$이다. $g$는 일차식이어서 기약이고 $f$의 상이 $0$이 아니므로 $g \nmid f$이다. 그래서 $f$와 $g$를 함께 나누는 기약 다항식은 없고, 이 두 식은 문제의 가정을 만족한다.

**4.** $f = X$, $g = XY$이면 $I = XP$이고 $P/I \cong k[Y]$이다. 이 환의 크룰 차원은 $1$이고 $k$ 위에서 유한차원이 아니다.
:::

:::exercise[높이가 1 인데 주 아이디얼이 아닌 소 아이디얼의 예]
$k$가 체이고 $A = \{f \in k[T] : f\text{의 }T\text{의 계수가 }0\}$이라 하자. $A$는 $k[T]$의 부분환이다. $P$를 상수항이 $0$인 $A$의 원소 전체라 하자.

1. $A = k[T^2, T^3]$이고, $P$는 $A$의 극대 아이디얼이며 $\operatorname{ht} P = 1$임을 보여라.
2. $P$는 주 아이디얼이 아님을 보여라.
3. $A$가 유일 인수분해 정역이 아님을 2에서 이끌어 내고, 기약원 분해가 두 가지인 원소를 하나 찾아라.
:::

:::solution
**1.** $n \ge 2$이면 $n = 2a + 3b$인 $0$ 이상의 정수 $a$, $b$가 있다. $n$이 짝수이면 $b = 0$, 홀수이면 $b = 1$로 두면 된다. 따라서 $T^n = (T^2)^a(T^3)^b$이고 $A \subseteq k[T^2, T^3]$이다. $T^2, T^3 \in A$이므로 반대 포함도 성립한다.

상수항을 대응시키는 함수 $A \to k$는 전사인 환 준동형이고 핵이 $P$이므로 $A/P \cong k$이고 $P$는 극대 아이디얼이다. $T$는 $A[U]$의 모닉 다항식 $U^2 - T^2$의 근이므로 $k[T] = A[T]$는 $A$의 유한 확대이다. $A$는 유한생성 가환 $k$-대수여서 극대 조건을 가지므로, [[dimension-of-an-integral-extension|정수적 확대의 크룰 차원]]의 (3)에 의해 $\operatorname{kdim} A = \operatorname{kdim} k[T] = 1$이다. [[height-of-a-prime-ideal|소 아이디얼의 높이]]의 (4)의 (i)에 의해 $\operatorname{ht} P \le 1$이고, $A$는 정역이고 $P \ne \{0\}$이므로 그 항목의 (2)에 의해 $\operatorname{ht} P \ne 0$이다. 따라서 $\operatorname{ht} P = 1$이다.

**2.** $P = aA$라 하자. $T^2 = ab$, $T^3 = ac$인 $b, c \in A$가 있다. $k[T]$에서 $T^2$의 약수는 $T^i$($0 \le i \le 2$)의 $0$이 아닌 상수배이고, $a \in P$는 상수항과 $T$의 계수가 $0$이므로 $a = \lambda T^2$인 $\lambda \in k$, $\lambda \ne 0$이 있다. 그러면 $c = \lambda^{-1}T$인데 이것은 $A$에 속하지 않는다. 모순이다.

**3.** $A$는 정역이고 $P$는 높이가 $1$인 소 아이디얼이다. $A$가 유일 인수분해 정역이라면 소 아이디얼의 높이의 (6)의 (ii)에 의해 $P$는 주 아이디얼이어야 하므로 2에 어긋난다.

$A$에는 차수가 $1$인 원소가 없고, $A$의 원소 가운데 차수가 $0$인 것은 $0$이 아닌 상수이므로 가역원이다. $T^2 = bc$이면 두 차수의 합이 $2$이고 어느 쪽도 $1$이 아니므로 한쪽의 차수가 $0$이다. $T^3 = bc$이면 두 차수의 합이 $3$이고, $1$과 $2$로 나뉠 수 없으므로 역시 한쪽의 차수가 $0$이다. $T^2$과 $T^3$은 가역원이 아니므로 둘 다 $A$의 기약원이다. 따라서
$$
T^6 = T^2 \cdot T^2 \cdot T^2 = T^3 \cdot T^3
$$
은 길이가 $3$과 $2$인 두 기약원 분해이다.
:::

:::exercise[정수 계수 다항식환의 크룰 차원]
$R = \mathbb{Z}[X]$라 하자.

1. $S = \mathbb{Z} - \{0\}$을 $R$의 곱셈에 닫힌 집합으로 볼 때 $S^{-1}R \cong \mathbb{Q}[X]$임을 보여라.
2. $Q \subseteq Q'$이 $R$의 서로 다른 소 아이디얼이고 소수 $p$가 $Q$에 속하면 $Q = pR$임을 보여라.
3. $\operatorname{kdim} R = 2$임을 보여라.
:::

:::solution
**1.** 포함 함수 $\theta : R \to \mathbb{Q}[X]$는 단사이고, $S$의 원소는 $\mathbb{Q}[X]$의 가역원으로 간다. $\mathbb{Q}[X]$의 원소의 계수를 공통 분모 $s \in S$로 쓰면 $\mathbb{Q}[X]$의 모든 원소는 $a \in R$와 $s \in S$로 $as^{-1}$ 꼴이다. [[universal-property-of-the-ring-of-fractions|분수환의 보편 성질]]의 (2)의 (i)에 의해 $S^{-1}R \cong \mathbb{Q}[X]$이다.

**2.** 계수를 법 $p$로 줄이는 전사 준동형 $R \to \mathbb{Z}_p[X]$의 핵은 $pR$이므로 $R/pR \cong \mathbb{Z}_p[X]$이고, 이것은 정역이다. 따라서 $pR$은 소 아이디얼이고 $pR \subseteq Q$이다. $Q \ne pR$이라면 $pR$, $Q$, $Q'$의 상은 [[ideals-of-a-quotient-ring|몫환의 극대 아이디얼과 소 아이디얼]]의 (3)과 [[correspondence-theorem-for-rings|환의 대응 정리]]의 (3)에 의해 $R/pR$의 길이 $2$인 소 아이디얼의 사슬이다. 그러나 [[krull-dimension|소 아이디얼의 사슬과 크룰 차원]]의 (2)의 (iii)에 의해 $\operatorname{kdim} \mathbb{Z}_p[X] = 1$이므로 모순이다.

**3.** *길이 $2$인 사슬.* $\{0\}$, $2R$, $2R + XR$을 생각한다. $2R$은 2에서 본 대로 소 아이디얼이고, $f$의 상수항을 법 $2$로 줄이는 전사 준동형 $R \to \mathbb{Z}_2$의 핵은 $2R + XR$이므로 이것은 극대 아이디얼이다. $X \notin 2R$이므로 세 아이디얼은 서로 다르다.

*길이 $3$인 사슬은 없다.* $Q_0, Q_1, Q_2, Q_3$이 $R$의 소 아이디얼의 사슬이라 하자.

$Q_2 \cap S = \emptyset$이면 [[ideals-of-a-ring-of-fractions|분수환의 아이디얼과 소 아이디얼]]의 (3)의 (ii)에 의해 $S^{-1}Q_0, S^{-1}Q_1, S^{-1}Q_2$는 $S^{-1}R$의 길이 $2$인 사슬이다. 1에 의해 $\operatorname{kdim} S^{-1}R = \operatorname{kdim} \mathbb{Q}[X] = 1$이므로 모순이다.

$Q_2$가 $0$이 아닌 정수 $m$을 원소로 갖는다고 하자. $Q_2$는 진아이디얼이므로 $m$은 $1$도 $-1$도 아니고, $m$이나 $-m$은 소수의 곱이다. $Q_2$가 소 아이디얼이므로 $m$을 나누는 어떤 소수 $p$가 $Q_2$에 속한다. $Q = Q_2$, $Q' = Q_3$으로 2를 쓰면 $Q_2 = pR$이다. $R$은 [[polynomial-ring-over-ufd-is-ufd|UFD 위의 다항식환은 UFD 이다]]의 (2)에 의해 유일 인수분해 정역이고, $p$는 [[irreducibles-of-polynomial-ring-over-ufd|UFD 위의 다항식환의 기약원]]의 (2)에 의해 $R$의 기약원이다. [[height-of-a-prime-ideal|소 아이디얼의 높이]]의 (6)의 (ii)에 의해 $\operatorname{ht} pR = 1$이다. 그러나 $Q_0, Q_1, Q_2$는 $pR$로 끝나는 길이 $2$인 사슬이므로 모순이다.

따라서 길이 $2$인 사슬은 있고 길이 $3$인 것은 없으므로 $\operatorname{kdim} R = 2$이다.
:::
