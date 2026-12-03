---
written_by: Claude
status: reviewed
sources:
  - ref: stacks-project-algebra
    loc: "Miscellany 절(태그 00DR), Lemma 00DT 의 증명, algebra.tex:2641–2643 — 문제 '서로소인 두 아이디얼로 아이디얼 쪼개기'의 1과 같은 발상(합이 환 전체인 아이디얼들의 합에 다른 아이디얼을 곱해 그 아이디얼을 곱들의 합으로 쓴다. 출처는 이것을 여러 아이디얼의 곱 I_1⋯Î_i⋯I_r 에 쓰고, 이 문제는 두 아이디얼 I, J 와 아무 아이디얼 K 에 쓴다)"
added: 2026-12-03
---

:::exercise[ℤ₁₂의 두 주 아이디얼의 합, 곱, 교집합]
환 $\mathbb{Z}_{12}$에서 $I = [2]\mathbb{Z}_{12}$, $J = [6]\mathbb{Z}_{12}$라 하자.

1. $I$와 $J$의 원소를 모두 적어라.
2. $I + J$, $IJ$, $I \cap J$를 구하고, $IJ \ne I \cap J$임을 보여라.
3. $I$와 $J$가 서로소가 아님을 보여라.
:::

:::solution
[[ring-examples|환의 예]]의 (3)에 의해 $\mathbb{Z}_{12}$는 단위원 $[1]$을 갖는 가환환이므로, [[ideal|아이디얼]]의 (6)에 의해 $I$와 $J$는 아이디얼이다.

1. $I = \{[2][k] : k \in \mathbb{Z}\} = \{[2k] : k \in \mathbb{Z}\}$이다. 정수 $k$를 [[division-theorem|나눗셈 정리]]로 $k = 6q + r$($0 \le r \le 5$)로 쓰면 $2k = 12q + 2r$이므로 $[2k] = [2r]$이다. 따라서
   $$I = \{[0], [2], [4], [6], [8], [10]\}$$
   이다. 같은 방법으로 $k = 2q + r$($0 \le r \le 1$)로 쓰면 $6k = 12q + 6r$이므로 $J = \{[0], [6]\}$이다.

2. *$J \subseteq I$.* $[6] = [2][3] \in I$이므로 아이디얼의 (6)의 (ii)에 의해 $J = [6]\mathbb{Z}_{12} \subseteq I$이다. 1의 목록으로도 보인다.

   *합.* 아이디얼의 (8)의 (ii)에 의해 $I \subseteq I + J$이다. 거꾸로 $I$는 $I \subseteq I$이고 $J \subseteq I$인 아이디얼이므로 같은 (8)의 (ii)에 의해 $I + J \subseteq I$이다. 따라서 $I + J = I$이다.

   *교집합.* $J \subseteq I$이므로 $I \cap J = J = \{[0], [6]\}$이다.

   *곱.* [[product-of-ideals|아이디얼의 곱]]의 (3)에 의해 $IJ = ([2][6])\mathbb{Z}_{12} = [12]\mathbb{Z}_{12} = [0]\mathbb{Z}_{12}$이고, $[0][k] = [0]$이므로 $IJ = \{[0]\}$이다.

   [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 $[6] \ne [0]$이므로 $[6] \in I \cap J$이지만 $[6] \notin IJ$이다. 따라서 $IJ \ne I \cap J$이다.

3. 2에 의해 $I + J = I$이고, 1의 목록의 여섯 원소는 법 $n$의 정수의 (1)에 의해 모두 $[1]$과 다르므로 $[1] \notin I + J$이다. [[comaximal-ideals|서로소인 아이디얼]]의 (1)에 의해 $I$와 $J$는 서로소가 아니다.

   2의 결과와도 맞는다. 서로소였다면 서로소인 아이디얼의 (2)에 의해 $IJ = I \cap J$였을 것이다.
:::

:::exercise[서로소인 두 아이디얼의 제곱]
$R$이 단위원을 갖는 가환환이고 $I$와 $J$가 서로소인 $R$의 아이디얼이라 하자. $II$와 $JJ$도 서로소임을 보여라.
:::

:::solution
[[comaximal-ideals|서로소인 아이디얼]]의 (3)을 $I$, $J$, $K = J$에 쓰면, $I$와 $J$가 서로소이고 $I$와 $J$가 서로소이므로 $I$와 $JJ$는 서로소이다. 서로소인 아이디얼의 (1)에 의해 $JJ$와 $I$는 서로소이다.

[[product-of-ideals|아이디얼의 곱]]의 (1)에 의해 $JJ$는 $R$의 아이디얼이다. 서로소인 아이디얼의 (3)을 $JJ$, $I$, $I$에 쓰면, $JJ$와 $I$가 서로소이므로 $JJ$와 $II$는 서로소이다. 다시 (1)에 의해 $II$와 $JJ$는 서로소이다.
:::

:::exercise[서로소인 두 아이디얼로 아이디얼 쪼개기]
$R$이 단위원을 갖는 가환환이고 $I$와 $J$가 서로소인 $R$의 아이디얼이라 하자.

1. $R$의 모든 아이디얼 $K$에서 $K = KI + KJ$임을 보여라.
2. 1을 $K = I \cap J$에 써서 $I \cap J \subseteq IJ$임을 보이고, $IJ = I \cap J$를 다시 얻어라.
:::

:::solution
1. [[product-of-ideals|아이디얼의 곱]]의 (4)의 (ii)에 의해 $K(I + J) = KI + KJ$이다. $I$와 $J$가 서로소이므로 $I + J = R$이고([[comaximal-ideals|서로소인 아이디얼]]의 정의), 아이디얼의 곱의 (4)의 (iv)에 의해 $KR = K$이다. 따라서
   $$
   \begin{aligned}
   K &= KR = K(I + J) \\
   &= KI + KJ
   \end{aligned}
   $$
   이다.

2. [[ideal|아이디얼]]의 (8)의 (i)에 의해 $I \cap J$는 아이디얼이므로 1에 의해
   $$I \cap J = (I \cap J)I + (I \cap J)J$$
   이다. $I \cap J \subseteq J$이므로 아이디얼의 곱의 (4)의 (v)와 (i)에 의해 $(I \cap J)I \subseteq JI = IJ$이고, $I \cap J \subseteq I$이므로 (4)의 (v)에 의해 $(I \cap J)J \subseteq IJ$이다. 아이디얼의 곱의 (1)에 의해 $IJ$는 아이디얼이므로, 아이디얼의 (8)의 (ii)에 의해 두 아이디얼 $(I \cap J)I$와 $(I \cap J)J$의 합은 $IJ$에 포함된다. 따라서 $I \cap J \subseteq IJ$이다.

   거꾸로 아이디얼의 곱의 (1)에 의해 $IJ \subseteq I \cap J$이다. 따라서 $IJ = I \cap J$이고, 이것은 서로소인 아이디얼의 (2)와 같은 결론이다.
:::

:::exercise[환의 직곱의 아이디얼과 그 몫환]
$R_1$과 $R_2$가 단위원을 갖는 가환환이라 하자.

1. $I_1$, $I_2$가 각각 $R_1$, $R_2$의 아이디얼이면 $I_1 \times I_2$는 환 $R_1 \times R_2$의 아이디얼이고
   $$
   \begin{aligned}
   &(R_1 \times R_2)/(I_1 \times I_2) \\
   &\quad \cong R_1/I_1 \times R_2/I_2
   \end{aligned}
   $$
   임을 보여라.
2. $J$가 $R_1 \times R_2$의 아이디얼이고 $p_1$, $p_2$가 [[direct-product-of-rings|환의 직곱]]의 (3)의 사영이면 $J = p_1(J) \times p_2(J)$이고, $p_1(J)$와 $p_2(J)$는 각각 $R_1$, $R_2$의 아이디얼임을 보여라.

따라서 $R_1 \times R_2$의 아이디얼은 모두 1의 꼴이고, 그 몫환은 모두 몫환 두 개의 직곱과 동형이다.
:::

:::solution
1. $\pi_1 : R_1 \to R_1/I_1$과 $\pi_2 : R_2 \to R_2/I_2$를 [[quotient-ring|몫환]]의 (5)의 표준 준동형이라 하자. 둘 다 전사인 환 준동형이다. 환의 직곱의 (5)에 의해 각 $(a, b)$에서의 값이 $(\pi_1(a), \pi_2(b)) = (a + I_1, b + I_2)$인 함수 $\varphi : R_1 \times R_2 \to R_1/I_1 \times R_2/I_2$는 환 준동형이다.

   *전사.* $R_1/I_1 \times R_2/I_2$의 원소는 $(a + I_1, b + I_2)$($a \in R_1$, $b \in R_2$) 꼴이고, 이것은 $\varphi(a, b)$이다.

   *핵.* 환의 직곱의 (1)에 의해 $R_1/I_1 \times R_2/I_2$의 $0$은 $(0 + I_1, 0 + I_2)$이다. 순서쌍의 같음에 의해 $\varphi(a, b) = (0 + I_1, 0 + I_2)$인 것은 정확히 $a + I_1 = 0 + I_1$이고 $b + I_2 = 0 + I_2$일 때이고, 몫환의 (3)에 의해 이것은 정확히 $a \in I_1$이고 $b \in I_2$일 때이다. 따라서 $\operatorname{Ker} \varphi = I_1 \times I_2$이다.

   [[ideal|아이디얼]]의 (5)에 의해 $I_1 \times I_2$는 $R_1 \times R_2$의 아이디얼이고, [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]의 (3)에 의해 $(R_1 \times R_2)/(I_1 \times I_2) \cong R_1/I_1 \times R_2/I_2$이다.

2. 환의 직곱의 (2)에 의해 $R_1 \times R_2$는 단위원 $(1, 1)$을 갖는 가환환이고, (3)에 의해 $p_1$, $p_2$는 전사인 환 준동형이다. [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (6)의 (i)에 의해 $p_1(J)$와 $p_2(J)$는 각각 $R_1$, $R_2$의 아이디얼이다.

   *$J \subseteq p_1(J) \times p_2(J)$.* $(a, b) \in J$이면 $a = p_1(a, b) \in p_1(J)$이고 $b = p_2(a, b) \in p_2(J)$이다.

   *$p_1(J) \times p_2(J) \subseteq J$.* $a \in p_1(J)$, $b \in p_2(J)$라 하자. $p_1$, $p_2$의 정의에 의해 $(a, y) \in J$인 $y \in R_2$와 $(x, b) \in J$인 $x \in R_1$이 있다. $J$는 아이디얼이므로 흡수에 의해
   $$
   \begin{aligned}
   (a, y)(1, 0) &= (a \cdot 1, y \cdot 0) \\
   &= (a, 0), \\
   (x, b)(0, 1) &= (x \cdot 0, b \cdot 1) \\
   &= (0, b)
   \end{aligned}
   $$
   는 $J$에 든다. 여기서 $y \cdot 0 = 0$, $x \cdot 0 = 0$은 [[ring-basic-properties|환의 기본 성질]]의 (1)이다. $J$는 덧셈에 닫혀 있으므로 $(a, 0) + (0, b) = (a, b) \in J$이다.

   따라서 $J = p_1(J) \times p_2(J)$이다. 1을 $I_1 = p_1(J)$, $I_2 = p_2(J)$에 쓰면 $(R_1 \times R_2)/J \cong R_1/p_1(J) \times R_2/p_2(J)$이다.
:::

:::exercise[ℚ[X]에서 법 X²과 법 X − 1의 연립 조건]
[[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 다항식환 $\mathbb{Q}[X]$에서 $I = X^2\mathbb{Q}[X]$, $J = (X - 1)\mathbb{Q}[X]$라 하자.

1. $I$와 $J$가 서로소임을 보이고, $f - (1 + X) \in I$이고 $f - 3 \in J$인 $f \in \mathbb{Q}[X]$를 [[chinese-remainder-theorem-for-rings|환의 중국인의 나머지 정리]]의 (1)의 식으로 하나 구하라.
2. 그런 $f$ 전체의 집합을 $I$와 $J$의 곱으로 나타내어라.
3. 그런 $f$ 가운데 $0$이거나 차수가 $2$ 이하인 것은 정확히 하나 있음을 보이고 그것을 구하라.
:::

:::solution
[[polynomial-ring|다항식환]]의 (1)에 의해 $\mathbb{Q}[X]$는 단위원을 갖는 가환환이고, [[ideal|아이디얼]]의 (6)에 의해 $I$와 $J$는 아이디얼이다. [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $\mathbb{Q}[X]$는 정역이다.

1. *서로소.* $a = X^2$, $b = (X - 1)(-(X + 1))$로 두면 $a = X^2 \cdot 1 \in I$, $b \in J$이고, $(X - 1)(X + 1) = X^2 - 1$이므로
   $$a + b = X^2 - (X^2 - 1) = 1$$
   이다. [[comaximal-ideals|서로소인 아이디얼]]의 (1)의 (iii)에 의해 $I$와 $J$는 서로소이다.

   *해 하나.* 환의 중국인의 나머지 정리의 (1)을 $r = 1 + X$, $s = 3$에 쓰면 $x = rb + sa$는 $x - r \in I$, $x - s \in J$를 만족한다. $b = 1 - X^2$이므로
   $$
   \begin{aligned}
   x &= (1 + X)(1 - X^2) + 3X^2 \\
   &= 1 + X - X^2 - X^3 + 3X^2 \\
   &= 1 + X + 2X^2 - X^3
   \end{aligned}
   $$
   이다. 직접 보면 $x - (1 + X) = X^2(2 - X) \in I$이고 $x - 3 = -X^3 + 2X^2 + X - 2 = (X - 1)(-X^2 + X + 2) \in J$이다.

2. 환의 중국인의 나머지 정리의 (2)에 의해 $f - (1 + X) \in I$이고 $f - 3 \in J$인 것은 정확히 $f - x \in I \cap J$일 때이다. 서로소인 아이디얼의 (2)와 [[product-of-ideals|아이디얼의 곱]]의 (3)에 의해
   $$I \cap J = IJ = X^2(X - 1)\mathbb{Q}[X]$$
   이다. 따라서 그런 $f$ 전체의 집합은 $\{x + X^2(X - 1)h : h \in \mathbb{Q}[X]\}$이다.

3. *있다.* $h = 1$로 두면 $y_0 = x + X^2(X - 1) = x + X^3 - X^2 = 1 + X + X^2$은 2에 의해 조건을 만족하고, 다항식의 차수의 (1)에 의해 차수가 $2$이다. 직접 보면 $y_0 - (1 + X) = X^2 \in I$이고 $y_0 - 3 = X^2 + X - 2 = (X - 1)(X + 2) \in J$이다.

   *하나뿐이다.* $y_1$도 조건을 만족하고 $0$이거나 차수가 $2$ 이하라 하자. 2에 의해 $y_1 - x$와 $y_0 - x$는 $IJ$에 들고, $IJ$는 덧셈군의 부분군이므로 $y_1 - y_0 = X^2(X - 1)h$인 $h \in \mathbb{Q}[X]$가 있다. 다항식의 차수의 (3)에 의해 $y_1 - y_0$은 $0$이거나 차수가 $2$ 이하이다. $h \ne 0$이라 하면 $X^2(X - 1) = X^3 - X^2$은 다항식의 차수의 (1)에 의해 차수가 $3$이므로, 다항식의 차수의 (6)에 의해 $X^2(X - 1)h \ne 0$이고 그 차수는 $3 + \deg h \ge 3$이어서 맞지 않는다. 따라서 $h = 0$이고 $y_1 = y_0$이다.

   구하는 다항식은 $1 + X + X^2$이다.
:::

:::exercise[곱과 교집합이 같아도 서로소가 아닌 두 아이디얼]
[[comaximal-ideals|서로소인 아이디얼]]의 (2)는 서로소인 두 아이디얼의 곱이 교집합과 같다는 것이다.

1. 환 $\mathbb{Z} \times \mathbb{Z}$에서 $I = 2\mathbb{Z} \times \{0\}$, $J = \{0\} \times 2\mathbb{Z}$라 하자. $I$와 $J$가 아이디얼이고 $IJ = I \cap J$이지만, $I$와 $J$는 서로소가 아님을 보여라.
2. 환 $\mathbb{Z}$에서는 이런 일이 $0$이 아닌 주 아이디얼 사이에 일어나지 않음을 보여라. 곧 $m$, $n$이 자연수이고 $(m\mathbb{Z})(n\mathbb{Z}) = m\mathbb{Z} \cap n\mathbb{Z}$이면 $m\mathbb{Z}$와 $n\mathbb{Z}$는 서로소임을 보여라.
:::

:::solution
1. [[ring-examples|환의 예]]의 (1)과 [[direct-product-of-rings|환의 직곱]]의 (2)에 의해 $\mathbb{Z} \times \mathbb{Z}$는 단위원 $(1, 1)$을 갖는 가환환이다. [[ideal|아이디얼]]의 (7)과 (3)에 의해 $2\mathbb{Z}$와 $\{0\}$은 $\mathbb{Z}$의 아이디얼이므로, 문제 4의 1에 의해 $I$와 $J$는 $\mathbb{Z} \times \mathbb{Z}$의 아이디얼이다.

   *교집합.* $(x, y) \in I \cap J$이면 $I$의 원소이므로 $y = 0$이고 $J$의 원소이므로 $x = 0$이다. 따라서 $I \cap J = \{(0, 0)\}$이다.

   *곱.* [[product-of-ideals|아이디얼의 곱]]의 (1)에 의해 $IJ$는 아이디얼이므로 $(0, 0) \in IJ$이고, 같은 (1)에 의해 $IJ \subseteq I \cap J = \{(0, 0)\}$이다. 따라서 $IJ = \{(0, 0)\} = I \cap J$이다.

   *서로소가 아니다.* $I + J$의 원소는 $(2a, 0) + (0, 2b) = (2a, 2b)$($a, b \in \mathbb{Z}$) 꼴이다. $(1, 1) = (2a, 2b)$이면 $1 = 2a$인데, [[even-and-odd|짝수와 홀수]]에 의해 $1 = 2 \cdot 0 + 1$은 홀수이고 짝수가 아니므로 이런 $a$는 없다. 따라서 $(1, 1) \notin I + J$이고, 서로소인 아이디얼의 (1)에 의해 $I$와 $J$는 서로소가 아니다.

   그러므로 서로소인 아이디얼의 (2)의 역은 성립하지 않는다.

2. $d = \gcd(m, n)$이라 하자. [[greatest-common-divisor|최대공약수]]의 (i)에 의해 $d \ge 1$이고, 공약수이므로 $m = dm'$, $n = dn'$인 정수 $m'$, $n'$이 있다. $n \ne 0$이므로 $n' \ne 0$이다.

   정수 $mn' = dm'n' = m'n$은 $m\mathbb{Z}$에도 $n\mathbb{Z}$에도 든다. [[product-of-ideals|아이디얼의 곱]]의 (3)에 의해 $(m\mathbb{Z})(n\mathbb{Z}) = mn\mathbb{Z}$이므로, 가정에 의해 $mn' \in mn\mathbb{Z}$, 곧 $mn' = mnk$인 정수 $k$가 있다. $m \ne 0$이므로 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (2)로 양변에서 $m$을 소거하면 $n' = nk = dn'k$이고, $n' \ne 0$이므로 같은 (2)로 다시 소거하면 $dk = 1$이다. $d \ge 1$이므로 $k \ge 1$이고 $1 = dk \ge d$이다. 따라서 $d = 1$이고, 서로소인 아이디얼의 (5)에 의해 $m\mathbb{Z}$와 $n\mathbb{Z}$는 서로소이다.
:::
