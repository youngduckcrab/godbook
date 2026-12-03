---
written_by: Claude
status: reviewed
sources:
  - ref: judson-abstract-algebra
    loc: "18.4절 Exercises, 연습문제 6 (p.235)과 10 (b) (p.236) — 문제 'ℤ[X]의 분수체의 표수와 가장 작은 부분체'의 2와 같은 발상(표수가 0 인 체가 ℚ 와 동형인 부분체를 품는다)"
  - ref: judson-abstract-algebra
    loc: "18.4절 Exercises, 연습문제 8 (p.235) — 문제 'ℤ[X]의 분수체의 표수와 가장 작은 부분체'의 1과 같은 발상(다항식환의 분수체의 표수를 구한다. 출처는 ℤ_p[x] 의 분수체와 표수 p)"
added: 2026-12-03
---

:::exercise[Frac ℤ의 한 원소를 정수로 옮기는 정수들]
$D = \mathbb{Z}$이고 $x = [(10, -15)] \in \operatorname{Frac} \mathbb{Z}$라 하자. $y \in \operatorname{Frac} \mathbb{Z}$에 대하여
$$
N_y = \{d \in \mathbb{Z} : \iota_{\mathbb{Z}}(d)\,y \in \iota_{\mathbb{Z}}(\mathbb{Z})\}
$$
로 쓴다.

1. $x = [(-2, 3)]$임을 보여라.
2. $N_x = 3\mathbb{Z}$임을 보여라.
3. $x^{-1}$을 둘째 성분이 양수인 쌍의 동치류로 적고, $N_{x^{-1}}$을 구하라.
:::

:::solution
[[field-of-fractions|분수체]]의 표기를 쓴다. $\mathbb{Z}$는 정역이다.

1. $10 \cdot 3 = 30 = (-15)(-2)$이므로 분수체의 (1)에 의해 $[(10, -15)] = [(-2, 3)]$이다.

2. $d$가 정수이면 분수체의 (5)에 의해 $\iota_{\mathbb{Z}}(d) = [(d, 1)]$이고, (3)에 의해
   $$
   \begin{aligned}
   \iota_{\mathbb{Z}}(d)\,x &= [(d, 1)] \cdot [(10, -15)] \\
   &= [(10d,\ -15)]
   \end{aligned}
   $$
   이다. 분수체의 (7)에 의해 이것이 $\iota_{\mathbb{Z}}(\mathbb{Z})$에 드는 것은 정확히 환 $\mathbb{Z}$에서 $-15 \mid 10d$일 때이고, [[polynomial-ring|다항식환]]의 (6)에 의해 이것은 정수의 [[divisibility|나누어떨어짐]] $-15 \mid 10d$와 같다. 정수 $m$에 대하여 $m = (-15)k$인 정수 $k$가 있는 것은 정확히 $m = 15(-k)$인 정수 $-k$가 있을 때이므로, $-15 \mid 10d$인 것은 정확히 $15 \mid 10d$일 때이다. 또 $10d = 15k$와 $5(2d) = 5(3k)$는 같은 등식이므로 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (2)에 의해 $10d = 15k$인 것은 정확히 $2d = 3k$일 때이다. 따라서 $15 \mid 10d$인 것은 정확히 $3 \mid 2d$일 때이다.

   $3 \mid d$이면 다항식환의 (6)의 (iii)에 의해 $3 \mid 2d$이다. 거꾸로 $3 \mid 2d$이면, $3$은 소수이고 $3 \nmid 2$이므로($0 < 2 < 3$) [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $3 \mid d$이다. 따라서 $d \in N_x$인 것은 정확히 $3 \mid d$일 때, 곧 $d \in 3\mathbb{Z}$일 때이고, $N_x = 3\mathbb{Z}$이다.

3. $10 \ne 0$이므로 분수체의 (4)의 (iv)에 의해 $x^{-1} = [(-15, 10)]$이다. $(-15) \cdot (-2) = 30 = 10 \cdot 3$이므로 분수체의 (1)에 의해 $x^{-1} = [(3, -2)]$이고, $3 \cdot 2 = 6 = (-2)(-3)$이므로 같은 이유로 $[(3, -2)] = [(-3, 2)]$이다. 따라서 $x^{-1} = [(-3, 2)]$이다.

   2와 같이 하면 정수 $d$에 대하여 $\iota_{\mathbb{Z}}(d)\,x^{-1} = [(d, 1)] \cdot [(-3, 2)] = [(-3d,\ 2)]$이고, 이것이 $\iota_{\mathbb{Z}}(\mathbb{Z})$에 드는 것은 정확히 $2 \mid -3d$일 때이다. $-3d = 2k$인 것은 정확히 $3d = 2(-k)$일 때이므로 이것은 $2 \mid 3d$와 같다. $2 \mid d$이면 $2 \mid 3d$이고, 거꾸로 $2 \mid 3d$이면 $2$는 소수이고 $2 \nmid 3$이므로($3 = 2 \cdot 1 + 1$이고 $0 < 1 < 2$) 유클리드 보조정리의 (1)에 의해 $2 \mid d$이다. 따라서 $N_{x^{-1}} = 2\mathbb{Z}$이다.
:::

:::exercise[분수체의 원소를 정역으로 옮기는 원소들의 아이디얼]
$D$가 정역이고 $x \in \operatorname{Frac} D$라 하자. $N_x = \{d \in D : \iota_D(d)\,x \in \iota_D(D)\}$로 쓴다.

1. $N_x$는 $D$의 아이디얼임을 보여라.
2. $x = [(a, b)]$이면 $b \in N_x$임을 보여라. 따라서 $N_x \ne \{0\}$이다.
3. $N_x = D$인 것은 정확히 $x \in \iota_D(D)$일 때임을 보여라.
:::

:::solution
[[field-of-fractions|분수체]]의 표기를 쓰고 $\iota = \iota_D$로 줄인다. 분수체의 (5)에 의해 $\iota$는 환 준동형이고 $\iota(1) = 1$이다. [[ring-homomorphism|환 준동형]]의 (3)의 (i)에 의해 $\iota(D)$는 $\operatorname{Frac} D$의 부분환이므로, $\iota(D)$의 두 원소의 차와 곱은 $\iota(D)$에 든다.

1. [[ideal|아이디얼]]의 (1)의 판정법을 쓴다. $\iota(0)\,x = 0 \cdot x = 0 = \iota(0)$이므로(환 준동형의 (1)과 [[ring-basic-properties|환의 기본 성질]]의 (1)) $0 \in N_x$이고 $N_x \ne \emptyset$이다.

   $d, e \in N_x$이면 환 준동형의 (1)과 분배법칙에 의해
   $$
   \iota(d - e)\,x = \iota(d)\,x - \iota(e)\,x
   $$
   이고, 오른쪽은 $\iota(D)$의 두 원소의 차이므로 $\iota(D)$에 든다. 따라서 $d - e \in N_x$이다.

   $r \in D$이고 $d \in N_x$이면 결합법칙에 의해 $\iota(rd)\,x = \iota(r)\bigl(\iota(d)\,x\bigr)$이고, 이것은 $\iota(D)$의 두 원소의 곱이므로 $\iota(D)$에 든다. 따라서 $rd \in N_x$이다. $D$는 가환환이므로 $dr = rd \in N_x$이다. 두 흡수가 성립하므로 $N_x$는 $D$의 아이디얼이다.

2. $(a, b) \in S$이므로 $b \ne 0$이고, 분수체의 (6)에 의해 $\iota(b) \ne 0$이며 $x = \iota(a)\,\iota(b)^{-1}$이다. 따라서
   $$
   \begin{aligned}
   \iota(b)\,x &= \iota(b)\,\iota(a)\,\iota(b)^{-1} \\
   &= \iota(a) \in \iota(D)
   \end{aligned}
   $$
   이고($\operatorname{Frac} D$는 가환이다) $b \in N_x$이다. $b \ne 0$이므로 $N_x \ne \{0\}$이다.

3. 1에 의해 $N_x$는 아이디얼이므로, 아이디얼의 (4)에 의해 $N_x = D$인 것은 정확히 $1 \in N_x$일 때이다. $\iota(1)\,x = 1 \cdot x = x$이므로 $1 \in N_x$인 것은 정확히 $x \in \iota(D)$일 때이다.
:::

:::exercise[정역의 자기동형을 분수체로 늘이기]
$D$가 정역이고 $\sigma : D \to D$가 환 동형사상이라 하자.

1. 모든 $a \in D$에서 $\hat\sigma(\iota_D(a)) = \iota_D(\sigma(a))$인 환 준동형 $\hat\sigma : \operatorname{Frac} D \to \operatorname{Frac} D$가 정확히 하나 있고, 그것은 환 동형사상이며 모든 $(a, b) \in S$에서 $\hat\sigma([(a, b)]) = [(\sigma(a), \sigma(b))]$임을 보여라.
2. $D = \mathbb{Z}[X]$이고 $\sigma = \tau_1$([[evaluation-homomorphism|대입 준동형]]의 (9))일 때 $\hat\sigma([(1, X)])$를 구하고, $\hat\sigma$가 항등함수가 아님을 보여라.
:::

:::solution
[[field-of-fractions|분수체]]의 표기를 쓰고 $\iota = \iota_D$로 줄인다.

1. $\varphi = \iota \circ \sigma : D \to \operatorname{Frac} D$라 하자. [[ring-homomorphism|환 준동형]]의 (6)의 (i)에 의해 $\varphi$는 환 준동형이고, $\sigma$와 $\iota$(분수체의 (5))가 단사이므로 [[composition-preserves-injectivity-and-surjectivity|합성은 단사와 전사를 보존한다]]의 (1)에 의해 $\varphi$는 단사이다. $\operatorname{Frac} D$는 체이다(분수체의 (4)).

   **$(\operatorname{Frac} D, \varphi)$는 분수체 꼴의 쌍이다.** $z \in \operatorname{Frac} D$이면 분수체의 (6)에 의해 $z = \iota(a)\,\iota(b)^{-1}$인 $a, b \in D$, $b \ne 0$이 있다. $\sigma$는 전사이므로 $\sigma(a') = a$, $\sigma(b') = b$인 $a', b' \in D$가 있고, $\sigma(0) = 0$(환 준동형의 (1))이므로 $b' \ne 0$이다. 그러면 $z = \varphi(a')\,\varphi(b')^{-1}$이다. 따라서 [[universal-property-of-field-of-fractions|분수체의 보편 성질]]의 (4)의 뜻으로 $(\operatorname{Frac} D, \varphi)$는 $D$의 분수체 꼴의 쌍이다.

   **늘이기.** 보편 성질의 (2)를 $E = \operatorname{Frac} D$와 이 $\varphi$에 쓰면, 모든 $(a, b) \in S$에서 $\hat\sigma([(a, b)]) = \varphi(a)\,\varphi(b)^{-1}$인 단사 환 준동형 $\hat\sigma$가 있고 모든 $a \in D$에서 $\hat\sigma(\iota(a)) = \varphi(a) = \iota(\sigma(a))$이다. 보편 성질의 (3)에 의해 이 조건을 만족하는 환 준동형은 $\hat\sigma$뿐이고, (4)에 의해 $\hat\sigma$는 환 동형사상이다.

   $(a, b) \in S$이면 $\sigma$가 단사이고 $\sigma(0) = 0$이므로 $\sigma(b) \ne 0$, 곧 $(\sigma(a), \sigma(b)) \in S$이고, 분수체의 (6)에 의해
   $$
   \begin{aligned}
   \hat\sigma([(a, b)]) &= \iota(\sigma(a))\,\iota(\sigma(b))^{-1} \\
   &= [(\sigma(a), \sigma(b))]
   \end{aligned}
   $$
   이다.

2. $\mathbb{Z}[X]$는 [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 정역이고, 대입 준동형의 (9)의 (i)에 의해 $\tau_1 : \mathbb{Z}[X] \to \mathbb{Z}[X]$는 환 동형사상이다. (9)에 의해 $\tau_1$은 상수 다항식 $1$을 $1$로, $X$를 $X + 1$로 보내므로 1에 의해
   $$
   \begin{aligned}
   \hat\sigma([(1, X)]) &= [(\tau_1(1), \tau_1(X))] \\
   &= [(1,\ X + 1)]
   \end{aligned}
   $$
   이다. 분수체의 (1)에 의해 $[(1, X + 1)] = [(1, X)]$인 것은 정확히 $1 \cdot X = (X + 1) \cdot 1$, 곧 $X = X + 1$일 때인데, 두 다항식의 $0$차 계수는 [[polynomial-ring|다항식환]]의 (2), (3), (4)의 (iii)에 의해 $0$과 $1$로 다르다. 따라서 $\hat\sigma([(1, X)]) \ne [(1, X)]$이고 $\hat\sigma$는 항등함수가 아니다.
:::

:::exercise[ℤ[X]의 분수체의 표수와 가장 작은 부분체]
$F = \operatorname{Frac} \mathbb{Z}[X]$라 하자.

1. $\operatorname{char} F = 0$임을 보여라.
2. [[smallest-subfield-of-characteristic-zero|표수가 0 인 체의 가장 작은 부분체]]의 $\theta(\mathbb{Q})$가
   $$
   \{[(a, b)] : a, b \in \mathbb{Z},\ b \ne 0\}
   $$
   임을 보여라. 여기서 $a$, $b$는 [[polynomial-ring|다항식환]]의 (3)의 (iv)의 약속대로 상수 다항식 $\kappa(a)$, $\kappa(b)$를 뜻한다.
3. $[(X, 1)] \notin \theta(\mathbb{Q})$임을 보여라. 따라서 $\theta(\mathbb{Q}) \ne F$이다.
:::

:::solution
[[field-of-fractions|분수체]]의 표기를 쓰고 $\iota = \iota_{\mathbb{Z}[X]}$로 줄인다. [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $\mathbb{Z}[X]$는 정역이고, 분수체의 (4)에 의해 $F$는 체이다.

1. $\mu = \iota \circ \kappa : \mathbb{Z} \to F$라 하자. 다항식환의 (3)의 (i)에 의해 $\kappa$는 단사 환 준동형이고 $\kappa(1)$은 $\mathbb{Z}[X]$의 단위원이며, 분수체의 (5)에 의해 $\iota$도 그렇다. [[ring-homomorphism|환 준동형]]의 (6)의 (i)과 [[composition-preserves-injectivity-and-surjectivity|합성은 단사와 전사를 보존한다]]의 (1)에 의해 $\mu$는 단사 환 준동형이고 $\mu(1) = \iota(1) = 1$이다. [[characteristic-of-a-ring|환의 표수]]의 (5)의 (ii)와 (4)에 의해 $\operatorname{char} F = \operatorname{char} \mathbb{Z} = 0$이다.

2. 정수 $k$에 대하여 환 준동형의 (1)에 의해 $\mu(k) = \mu(k \cdot 1) = k \cdot \mu(1) = k \cdot 1$이다. 곧 $F$의 정수배 $k \cdot 1$은 $\iota(\kappa(k))$이다. 따라서 정수 $a$, $b$($b \ne 0$)에 대하여, 표수가 0 인 체의 가장 작은 부분체의 (2)에 의해
   $$
   \theta(a/b) = \iota(\kappa(a))\,\iota(\kappa(b))^{-1}
   $$
   이다. $\kappa$가 단사이고 $\kappa(0) = 0$이므로 $\kappa(b) \ne 0$이고, 분수체의 (6)에 의해 오른쪽은 $[(\kappa(a), \kappa(b))]$이다. $\mathbb{Q}$의 모든 원소는 정수 $a$, $b$($b \ne 0$)로 $a/b$라 쓰이므로 $\theta(\mathbb{Q})$는 주어진 집합에 포함된다. 거꾸로 주어진 집합의 원소 $[(\kappa(a), \kappa(b))]$는 위 식에 의해 $\theta(a/b)$이다. 따라서 둘은 같다.

3. $[(X, 1)] \in \theta(\mathbb{Q})$라 하면 2에 의해 $[(X, 1)] = [(\kappa(a), \kappa(b))]$인 정수 $a$, $b$($b \ne 0$)가 있다. 분수체의 (1)에 의해 $X\kappa(b) = 1 \cdot \kappa(a) = \kappa(a)$이다. 다항식환의 (4)의 (i)과 (3)에 의해 왼쪽의 $1$차 계수는 $\operatorname{coef}_0(\kappa(b)) = b \ne 0$이고, 오른쪽의 $1$차 계수는 (3)에 의해 $0$이다. 이것은 모순이므로 $[(X, 1)] \notin \theta(\mathbb{Q})$이다.
:::

:::exercise[X를 X²로 보내 얻은 분수체 꼴이 아닌 쌍]
$s : \mathbb{Z}[X] \to \mathbb{Z}[X]$를 [[evaluation-homomorphism|대입 준동형]]의 (6)을 $\varphi = \kappa : \mathbb{Z} \to \mathbb{Z}[X]$와 $X^2 \in \mathbb{Z}[X]$에 쓴 환 준동형, 곧 $s(f) = f^{\kappa}(X^2)$라 하자. $F = \operatorname{Frac} \mathbb{Z}[X]$, $\iota = \iota_{\mathbb{Z}[X]}$이고 $j = \iota \circ s : \mathbb{Z}[X] \to F$라 하자.

1. 모든 $f \in \mathbb{Z}[X]$와 $0$ 이상인 정수 $k$에서 $\operatorname{coef}_{2k}(s(f)) = \operatorname{coef}_k(f)$이고 $\operatorname{coef}_{2k+1}(s(f)) = 0$임을 보여라.
2. $j$는 단사 환 준동형이지만 $(F, j)$는 $\mathbb{Z}[X]$의 분수체 꼴의 쌍이 아님을 보여라.
3. [[universal-property-of-field-of-fractions|분수체의 보편 성질]]의 (2)가 $j$에 주는 $\psi : F \to F$는 단사 환 준동형이지만 전사가 아님을 보여라.
:::

:::solution
[[field-of-fractions|분수체]]의 표기를 쓴다. [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $\mathbb{Z}[X]$는 정역이다.

1. $f \in \mathbb{Z}[X]$이고 $n > N$인 모든 $n$에서 $\operatorname{coef}_n(f) = 0$이라 하고, $a_k = \operatorname{coef}_k(f)$로 쓴다. 대입 준동형의 (6)과 [[polynomial-ring|다항식환]]의 (3)의 (iv)의 읽는 약속에 의해
   $$
   \begin{aligned}
   s(f) &= \sum_{k=0}^{N} a_k\, (X^2)^k \\
   &= \sum_{k=0}^{N} a_k X^{2k}
   \end{aligned}
   $$
   이다. 둘째 등호는 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (iii)이다. $n$이 $0$ 이상인 정수이면 다항식환의 (2)와 (3)의 (iii)에 의해 $\operatorname{coef}_n(s(f)) = \sum_{k=0}^{N} a_k \operatorname{coef}_n(X^{2k})$이고, (4)의 (iii)에 의해 $\operatorname{coef}_n(X^{2k})$는 $n = 2k$일 때 $1$, 아닐 때 $0$이다. 따라서 $n = 2k$이고 $k \le N$이면 $\operatorname{coef}_{2k}(s(f)) = a_k$이고, $k > N$이면 $\operatorname{coef}_{2k}(s(f)) = 0 = a_k$이다. $n = 2k + 1$이면 $n$은 어떤 $2k'$와도 같지 않으므로([[even-and-odd|짝수와 홀수]]) $\operatorname{coef}_{2k+1}(s(f)) = 0$이다.

2. $s(f) = 0$이면 1에 의해 모든 $k$에서 $\operatorname{coef}_k(f) = \operatorname{coef}_{2k}(s(f)) = 0$이므로 $f = 0$이다. [[ring-homomorphism|환 준동형]]의 (2)에 의해 $s$는 단사이고, 분수체의 (5)에 의해 $\iota$도 단사 환 준동형이므로, 환 준동형의 (6)의 (i)과 [[composition-preserves-injectivity-and-surjectivity|합성은 단사와 전사를 보존한다]]의 (1)에 의해 $j$는 단사 환 준동형이다.

   $(F, j)$가 분수체 꼴의 쌍이라 하자. 그러면 $\iota(X) = j(a)\,j(b)^{-1}$인 $a, b \in \mathbb{Z}[X]$, $b \ne 0$이 있다. $j$가 단사이고 $j(0) = 0$이므로 $j(b) \ne 0$이고, 양변에 $j(b)$를 곱하면 $\iota(X)\,\iota(s(b)) = \iota(s(a))$, 곧 $\iota(X s(b)) = \iota(s(a))$이다. $\iota$가 단사이므로 $X s(b) = s(a)$이다. 모든 $0$ 이상인 정수 $k$에서 다항식환의 (4)의 (i)과 1에 의해
   $$
   \begin{aligned}
   \operatorname{coef}_{2k+1}(X s(b)) &= \operatorname{coef}_{2k}(s(b)) \\
   &= \operatorname{coef}_k(b)
   \end{aligned}
   $$
   이고, 1에 의해 $\operatorname{coef}_{2k+1}(s(a)) = 0$이다. 따라서 모든 $k$에서 $\operatorname{coef}_k(b) = 0$, 곧 $b = 0$이 되어 모순이다. 그러므로 $(F, j)$는 분수체 꼴의 쌍이 아니다.

3. 보편 성질의 (2)에 의해 $\psi$는 단사 환 준동형이다. 보편 성질의 (6)에 의해 $\psi(F) = \{j(a)\,j(b)^{-1} : (a, b) \in S\}$이다. 2에서 $\iota(X)$가 이 꼴이 아님을 보였으므로 $\iota(X) \notin \psi(F)$이고, 환 준동형의 (3)의 (i)에 의해 $\psi$는 전사가 아니다.

   그래서 보편 성질의 (4)에서 "$E$의 모든 원소가 $\varphi(a)\varphi(b)^{-1}$ 꼴"이라는 조건을 빼면, 공역이 $\operatorname{Frac} D$와 같은 체여도 $\psi$가 환 동형사상이 아닐 수 있다.
:::
