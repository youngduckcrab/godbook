---
written_by: Claude
status: reviewed
sources:
  - ref: macdonald-modern-algebra
    loc: "Canonical Forms 장, Rational Canonical Form 절의 Rational Heads Prevail 소절, Example 'Finding IFs and RCF'(exe-finding-ifs-and-rcf), source/main.ptx:18095–18127 — 문제 '두 체 위의 3 × 3 행렬의 불변 인자와 유리 표준형'과 같은 종류의 계산(출처는 xI₃ − A 의 스미스 표준형으로 3 × 3 유리수 행렬의 불변 인자와 유리 표준형을 구한다)"
  - ref: macdonald-modern-algebra
    loc: "Qualifying Exams 부록, May 2018 절의 Section II: Rings, Modules, and Linear Algebra 소절, Problem 6, source/main.ptx:28310–28363 — 문제 '두 체 위의 3 × 3 행렬의 불변 인자와 유리 표준형'과 같은 종류(실수 위의 3 × 3 행렬의 유리 표준형을 구한다)"
  - ref: macdonald-modern-algebra
    loc: "Qualifying Exams 부록, January 2015 절, Problem 8 (*), source/main.ptx:30311–30342 — 문제 '두 체 위의 3 × 3 행렬의 불변 인자와 유리 표준형'과 같은 종류(3 × 3 행렬의 유리 표준형을 구한다)"
added: 2026-12-08
---

:::exercise[두 체 위의 3 × 3 행렬의 불변 인자와 유리 표준형]
1. [[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 행렬
   $$
   A = \begin{pmatrix} 3 & 1 & 3 \\ 2 & 2 & 3 \\ 0 & 0 & 1 \end{pmatrix}
   $$
   에 대하여 모든 항이 모닉인 $\mathbb{Q}^3_A$의 불변 인자의 열, $A$의 유리 표준형, $m_A$를 구하라. 또 $A$가 $\operatorname{diag}(1, 1, 4)$와 닮았음을 보여라.
2. 체 $\mathbb{Z}_3$ 위의 행렬
   $$
   B = \begin{pmatrix} [0] & [2] & [1] \\ [2] & [0] & [1] \\ [1] & [1] & [0] \end{pmatrix}
   $$
   에 대하여 모든 항이 모닉인 $\mathbb{Z}_3[X]$-가군 $(\mathbb{Z}_3)^3_B$의 불변 인자의 열과 $B$의 유리 표준형을 구하고, $B$는 어떤 대각행렬과도 닮지 않았음을 보여라.
:::

:::solution
$F$가 체이고 $C \in M_{3 \times 3}(F)$일 때 $f_1, \dots, f_s$와 $p$는 [[characteristic-matrix-presents-the-module|XIₙ − A 의 여핵]]의 (4)의 것, 곧 영이 아닌 대각성분이 모두 모닉인 $XI_3 - C$의 스미스 표준형에서 $1$이 아닌 대각성분이다. [[invariant-factors-and-minimal-polynomial|불변 인자와 특성다항식·최소다항식]]의 (1)에 의해 이것이 모든 항이 모닉인 $F^3_C$의 불변 인자의 열이다. $\mathfrak{d}_k$는 [[minors-of-a-matrix|소행렬식과 소행렬식 아이디얼]]의 것이고, $\Delta_{I,J}$는 행 $I$, 열 $J$를 남긴 $2 \times 2$ 소행렬식이다. 스미스 표준형의 대각성분을 $d_1, d_2, d_3$이라 하면 [[uniqueness-of-smith-normal-form|스미스 표준형의 유일성]]의 (1)에 의해 $\mathfrak{d}_k = (d_1 \cdots d_k)F[X]$이고, 모닉끼리 같은 아이디얼을 생성하면 같다([[irreducible-polynomial|기약 다항식]]의 (1)에 의해 가역원은 영이 아닌 상수이다).

1. *소행렬식.* $XI_3 - A$의 $(1, 2)$ 성분은 $-1$이므로 소행렬식과 소행렬식 아이디얼의 (3), (4)에 의해 $\mathfrak{d}_1 = \mathbb{Q}[X]$, $d_1 = 1$이다. 아홉 개의 $2 \times 2$ 소행렬식은
   $$
   \begin{aligned}
   &(X - 4)(X - 1), \ -3(X - 1), \\
   &3(X - 1), \ 0, \ (X - 3)(X - 1), \\
   &1 - X, \ 0, \ -2(X - 1), \\
   &(X - 2)(X - 1)
   \end{aligned}
   $$
   이다. 예컨대 행 $\{1, 3\}$, 열 $\{2, 3\}$의 것은 $(-1)(X - 1) - (-3) \cdot 0 = 1 - X$이다. 모두 $(X - 1)\mathbb{Q}[X]$에 속하고 $1 - X$가 그 가운데 있으므로 $\mathfrak{d}_2 = (X - 1)\mathbb{Q}[X]$, $d_1d_2 = X - 1$, $d_2 = X - 1$이다. [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 첫째 열 전개로
   $$
   \begin{aligned}
   &\det(XI_3 - A) \\
   &\quad = (X - 3)\bigl((X - 2)(X - 1)\bigr) \\
   &\qquad - (-2)\bigl((-1)(X - 1)\bigr) \\
   &\quad = (X - 1)(X^2 - 5X + 4) \\
   &\quad = (X - 1)^2(X - 4)
   \end{aligned}
   $$
   이고, $d_1d_2d_3 = (X - 1)^2(X - 4)$에서 $d_3 = (X - 1)(X - 4) = X^2 - 5X + 4$이다.

   *불변 인자와 유리 표준형.* $p = 1$이고 모든 항이 모닉인 불변 인자의 열은 $X - 1,\ X^2 - 5X + 4$이다. [[rational-canonical-form|유리 표준형]]의 (3)에 의해 $A$의 유리 표준형은 블록이 차례로 $C_{X-1} = (1)$과 $C_{X^2-5X+4}$인
   $$
   R = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & -4 & 5 \end{pmatrix}
   $$
   이다. 불변 인자와 특성다항식·최소다항식의 (2)에 의해 $m_A = X^2 - 5X + 4 = (X - 1)(X - 4)$이다.

   *대각행렬과 닮음.* $D = \operatorname{diag}(1, 1, 4)$이면 $XI_3 - D = \operatorname{diag}(X - 1, X - 1, X - 4)$이다. 그 성분에서 $(X - 1) - (X - 4) = 3$이고 $3$은 $\mathbb{Q}[X]$의 가역원이므로 $\mathfrak{d}_1(XI_3 - D) = \mathbb{Q}[X]$이다. $2 \times 2$ 소행렬식은 $0$이거나 $(X - 1)^2$, $(X - 1)(X - 4)$이고, $(X - 1)(X - 4) - (X - 1)^2 = -3(X - 1)$이므로 $\mathfrak{d}_2(XI_3 - D) = (X - 1)\mathbb{Q}[X]$이다. $\mathfrak{d}_3(XI_3 - D) = (X - 1)^2(X - 4)\mathbb{Q}[X]$이다. 세 아이디얼이 $XI_3 - A$의 것과 같으므로, 스미스 표준형의 유일성의 (3)에 의해 $XI_3 - A$와 $XI_3 - D$는 동치이고, $XI_n - A$ 의 여핵의 (5)의 (ㄷ)에서 (ㄱ)로 $A$와 $D$는 닮았다.

2. $\mathbb{Z}_3$에서 $-[2] = [1]$, $-[1] = [2]$이므로
   $$
   XI_3 - B = \begin{pmatrix} X & [1] & [2] \\ [1] & X & [2] \\ [2] & [2] & X \end{pmatrix}
   $$
   이다. $[1]$이 성분이므로 $d_1 = 1$이다. $2 \times 2$ 소행렬식을 $\mathbb{Z}_3$에서 계산하면 ($[4] = [1]$, $[2] \cdot [2] = [1]$)
   $$
   \begin{aligned}
   &\Delta_{12,12} = \Delta_{13,13} \\
   &\quad = \Delta_{23,23} = X^2 - [1], \\
   &\Delta_{12,13} = \Delta_{13,12} = [2](X - [1]), \\
   &\Delta_{12,23} = \Delta_{23,12} = [2] - [2]X, \\
   &\Delta_{13,23} = \Delta_{23,13} = X - [1]
   \end{aligned}
   $$
   이다. 예컨대 $\Delta_{13,23} = [1] \cdot X - [2] \cdot [2] = X - [4] = X - [1]$이다. $X^2 - [1] = (X - [1])(X + [1])$이므로 모두 $(X - [1])\mathbb{Z}_3[X]$에 속하고 $X - [1]$이 그 가운데 있으므로 $d_2 = X - [1]$이다. 첫째 열 전개로
   $$
   \begin{aligned}
   &\det(XI_3 - B) \\
   &\quad = X(X^2 - [4]) \\
   &\qquad - [1]([1] \cdot X - [4]) \\
   &\qquad + [2]([2] - [2]X) \\
   &\quad = X^3 - [9]X + [8] \\
   &\quad = X^3 - [1]
   \end{aligned}
   $$
   이고, $(X - [1])^3 = X^3 - [3]X^2 + [3]X - [1] = X^3 - [1]$이므로 $d_3 = (X - [1])^2 = X^2 + X + [1]$이다.

   *불변 인자와 유리 표준형.* 모든 항이 모닉인 불변 인자의 열은 $X - [1],\ X^2 + X + [1]$이고, $C_{X^2+X+[1]}$의 마지막 행은 $(-[1], -[1]) = ([2], [2])$이므로 $B$의 유리 표준형은
   $$
   \begin{pmatrix} [1] & [0] & [0] \\ [0] & [0] & [1] \\ [0] & [2] & [2] \end{pmatrix}
   $$
   이다.

   *대각행렬과 닮지 않는다.* $\beta$는 [[counting-invariants-of-modules|가군의 셈 불변량]]의 것이다. 불변 인자와 특성다항식·최소다항식의 (1)에 의해 $(\mathbb{Z}_3)^3_B \cong \mathcal{Z}(X - [1], (X - [1])^2; 0)$이고, 셈 불변량의 (3), (7)에 의해 $\beta_{X-[1],2}((\mathbb{Z}_3)^3_B) = 0 + 1 = 1$이다($(X - [1])^2$은 $X - [1]$을 나누지 않고, 자기 자신을 나눈다). 한편 대각행렬 $D = \operatorname{diag}(c_1, c_2, c_3)$은 [[jordan-block-over-a-ring|환 위의 조르당 블록]]의 (4)의 (ii)에 의해 블록이 모두 $J_1(c_i)$인 조르당 행렬이므로, [[rational-and-jordan-normal-forms|유리 표준형과 조르당 표준형]]의 (2)에 의해 모든 $\mu \in \mathbb{Z}_3$에서 $\beta_{X-\mu,2}((\mathbb{Z}_3)^3_D)$는 $p_i \ge 2$인 블록의 개수, 곧 $0$이다. $B$와 $D$가 닮았다면 [[similarity-and-isomorphism-of-modules|닮음과 가군의 동형]]의 (3)에 의해 두 가군이 동형이고, 셈 불변량의 (3)에 의해 $\mu = [1]$에서 $1 = 0$이 되어 모순이다.
:::

:::exercise[대각행렬이 아닌 2 × 2 행렬의 가군을 생성하는 원소]
$\mathbb{Q}$ 위의 행렬 $A = \begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}$이 정하는 $\mathbb{Q}[X]$-가군 $\mathbb{Q}^2_A$를 생각하자.

1. $\operatorname{Ann}_{\mathbb{Q}[X]}(e_1)$과 $\operatorname{Ann}_{\mathbb{Q}[X]}(e_2)$를 구하라.
2. $\mathbb{Q}^2_A = \mathbb{Q}[X]e_2$임을 보이고, $e_1 = g e_2$인 $g \in \mathbb{Q}[X]$를 하나 구하라.
3. $c \in \mathbb{Q}$이면 $\mathbb{Q}^2_A \ne \mathbb{Q}[X](ce_1)$임을 보여라.
:::

:::solution
[[module-of-a-linear-map|선형사상이 정하는 가군]]의 (1)에 의해 $\mathbb{Q}^2_A$에서 $f$와 $x$의 스칼라배는 $f(A)x$이고, 그 (6)의 (i)에 의해 $\operatorname{Ann}_{\mathbb{Q}[X]}(x) = \{f : f(A)x = 0\}$이다. 다항식의 대입은 [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 (7)의 행렬판으로 계산한다. 특히 그 (3)에 의해 상수 다항식 $c$를 넣으면 $cI_2$, $X$를 넣으면 $A$이다.

1. *$e_1$.* $Ae_1 = 2e_1$이므로 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (3)과 귀납으로 $A^ke_1 = 2^ke_1$이고, 체 위의 선형사상에 다항식 대입의 (2)에 의해 모든 $f$에서 $f(A)e_1 = f(2)e_1$이다. 따라서 $f \in \operatorname{Ann}(e_1)$인 것은 정확히 $f(2) = 0$일 때이고, [[factor-theorem-for-polynomials|인수 정리]]의 (2)에 의해 정확히 $X - 2 \mid f$일 때이다. 곧 $\operatorname{Ann}(e_1) = (X - 2)\mathbb{Q}[X]$이다.

   *$e_2$.* 직접 곱하면
   $$
   \begin{aligned}
   &(A - 2I_2)(A - 3I_2) \\
   &\quad = \begin{pmatrix} 0 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} -1 & 1 \\ 0 & 0 \end{pmatrix} = O
   \end{aligned}
   $$
   이다. $m = (X - 2)(X - 3)$이라 하자. $f \in \mathbb{Q}[X]$를 [[division-algorithm-for-polynomials|다항식의 나눗셈]]의 (1)로 $f = mq + (aX + b)$($a, b \in \mathbb{Q}$)라 쓰면, 대입의 (4)와 (5)의 (iii)에 의해 $f(A) = q(A)m(A) + aA + bI_2 = aA + bI_2$이고
   $$
   \begin{aligned}
   f(A)e_2 &= a\begin{pmatrix} 1 \\ 3 \end{pmatrix} + b\begin{pmatrix} 0 \\ 1 \end{pmatrix} \\
   &= \begin{pmatrix} a \\ 3a + b \end{pmatrix}
   \end{aligned}
   $$
   이다. 이것이 $0$인 것은 정확히 $a = b = 0$, 곧 $m \mid f$일 때이다. 따라서 $\operatorname{Ann}(e_2) = (X - 2)(X - 3)\mathbb{Q}[X]$이다.

2. $(X - 3)e_2 = (A - 3I_2)e_2 = (1, 0) = e_1$이므로 $g = X - 3$이다. $x = (x_1, x_2) \in \mathbb{Q}^2$이면
   $$
   \begin{aligned}
   x &= x_1e_1 + x_2e_2 \\
   &= \bigl(x_1(X - 3) + x_2\bigr)e_2
   \end{aligned}
   $$
   이고(상수 $c$의 스칼라배는 $cI_2$를 곱하는 것이고 가군의 분배법칙을 쓴다), 따라서 $\mathbb{Q}^2_A = \mathbb{Q}[X]e_2$이다.

3. 1에서 모든 $f$에서 $f \cdot (ce_1) = f(A)(ce_1) = cf(2)e_1$이므로 $\mathbb{Q}[X](ce_1)$의 원소는 모두 둘째 성분이 $0$이다. $e_2$는 둘째 성분이 $1$이므로 $\mathbb{Q}[X](ce_1)$에 속하지 않는다.
:::

:::exercise[순환 가군과 최소다항식의 차수]
$F$가 [[field|체]], $n$이 자연수이고 $A \in M_{n \times n}(F)$라 하자. $F^n_A$가 [[cyclic-module-and-annihilator|순환 가군]]인 것은 정확히 $\deg m_A = n$일 때임을 보여라.
:::

:::solution
$F^n_A$는 [[module-of-a-linear-map|선형사상이 정하는 가군]]의 것이다.

*순환이면.* 순환 가군과 소멸 아이디얼의 (4)에 의해 $F^n_A \cong F[X]/I$이고 $I = \operatorname{Ann}_{F[X]}(F^n_A)$이다. 선형사상이 정하는 가군의 (6)의 (iii)에 의해 $I = m_AF[X]$이다. 같은 항목의 (3)의 (ii)에 의해 $F[X]$-가군 $F[X]/I$는 $(F[X]/I)_{\mu_X}$와 같은 가군이므로, [[similarity-and-isomorphism-of-modules|닮음과 가군의 동형]]의 (4)의 (i)을 $V = F^n$, $T = T_A$와 $W = F[X]/I$, $S = \mu_X$에 쓰면 $\dim_F F^n = \dim_F F[X]/I$이다. [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 왼쪽은 $n$이고, [[basis-of-quotient-of-polynomial-ring|다항식으로 나눈 몫환의 기저]]의 (3)에 의해 오른쪽은 $\deg m_A$이다. 따라서 $\deg m_A = n$이다.

*차수가 $n$이면.* [[invariant-factors-and-minimal-polynomial|불변 인자와 특성다항식·최소다항식]]의 (6)의 (ㄴ)에서 (ㄹ)로, 차수가 $n$인 어떤 모닉 다항식 $f$에 대하여 $A$와 $C_f$가 닮았다. 닮음과 가군의 동형의 (5)에 의해 $F^n_A \cong F[X]/fF[X]$이다. $F[X]/fF[X]$는 순환 가군과 소멸 아이디얼의 (4)에 의해 순환 가군이고, 동형사상 $\varphi : F[X]/fF[X] \to F^n_A$가 있으므로 $F^n_A = F[X]\varphi(1 + fF[X])$이다. 실제로 $F^n_A$의 원소는 $\varphi(h + fF[X]) = \varphi(h(1 + fF[X])) = h\varphi(1 + fF[X])$ 꼴이다. 따라서 $F^n_A$는 순환 가군이다.
:::

:::exercise[가군을 생성하는 원소가 있는 행렬과 교환하는 행렬]
$F$가 [[field|체]], $n$이 자연수이고 $A, B \in M_{n \times n}(F)$이며 $AB = BA$라 하자.

1. $F^n_A = F[X]v$인 $v \in F^n$이 있으면 $B = h(A)$인 $h \in F[X]$가 있음을 보여라.
2. $A = I_2$, $B = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이면 $AB = BA$이지만 $B = h(A)$인 $h$가 없음을 보여라.
:::

:::solution
[[module-of-a-linear-map|선형사상이 정하는 가군]]의 (1)에 의해 $F^n_A$에서 $f$와 $x$의 스칼라배는 $f(A)x$이다. "대입의 (n)"은 [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 (n)을 그 (7)의 행렬판으로 읽은 것이다.

1. $Bv \in F^n = F[X]v$이므로 $Bv = h(A)v$인 $h \in F[X]$가 있다. $x \in F^n$이면 같은 이유로 $x = g(A)v$인 $g$가 있다. 대입의 (4)의 (iii)에 의해 $AB = BA$에서 $g(A)B = Bg(A)$이고, 대입의 (4)의 (ii)에 의해 $g(A)h(A) = h(A)g(A)$이므로, [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (3)으로
   $$
   \begin{aligned}
   Bx &= B\bigl(g(A)v\bigr) = g(A)(Bv) \\
   &= g(A)\bigl(h(A)v\bigr) \\
   &= h(A)\bigl(g(A)v\bigr) = h(A)x
   \end{aligned}
   $$
   이다. 모든 $x$에서 $Bx = h(A)x$이므로 환 위의 행렬의 곱과 전치의 (2)에 의해 $B = h(A)$이다.

2. 환 위의 행렬의 곱과 전치의 (4)에 의해 $I_2B = B = BI_2$이다. 대입의 (6)의 (i)에 의해 모든 $h$에서 $h(I_2) = h(1)I_2$이고, 그 $(1, 2)$ 성분은 $0$이다. $B$의 $(1, 2)$ 성분은 $1$이므로 $B \ne h(I_2)$이다. 1과 견주면, $F^2_{I_2}$는 순환 가군이 아니다($m_{I_2} = X - 1$의 차수가 $1 < 2$이므로 문제 3에 의해).
:::

:::exercise[세제곱이 단위행렬인 유리수 행렬]
$n$이 자연수이고 $A \in M_{n \times n}(\mathbb{Q})$가 $A^3 = I_n$을 만족하며 $A - I_n$이 가역이라 하자.

1. $m_A = X^2 + X + 1$이고 $n$은 짝수임을 보여라.
2. $B \in M_{n \times n}(\mathbb{Q})$도 $B^3 = I_n$을 만족하고 $B - I_n$이 가역이면 $A$와 $B$가 닮았음을 보여라.
3. 1의 결론이 깨지는 예를, $\mathbb{Q}$를 체 $\mathbb{Z}_7$로 바꾸어 하나, $A - I_n$이 가역이라는 가정을 빼고 하나 들어라.
:::

:::solution
"대입의 (n)"은 [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 (n)을 그 (7)의 행렬판으로 읽은 것이고, $f_1, \dots, f_s$는 [[invariant-factors-and-minimal-polynomial|불변 인자와 특성다항식·최소다항식]]의 것이다.

1. *$A^2 + A + I_n = O$.* $X^3 - 1 = (X - 1)(X^2 + X + 1)$이므로 대입의 (4), (5)의 (iii)에 의해
   $$
   \begin{aligned}
   O &= A^3 - I_n \\
   &= (A - I_n)(A^2 + A + I_n)
   \end{aligned}
   $$
   이다. $A - I_n$의 역행렬을 왼쪽에 곱하면 $A^2 + A + I_n = O$이다.

   *최소다항식.* 대입의 (9)의 (iv)에 의해 $m_A \mid X^2 + X + 1$이고 $\deg m_A \ge 1$이다. $\deg m_A = 1$이면 $m_A = X - c$인 $c \in \mathbb{Q}$가 있고, [[factor-theorem-for-polynomials|인수 정리]]의 (2)와 [[evaluation-homomorphism|대입 준동형]]의 (2)에 의해 $c^2 + c + 1 = 0$이다. 그런데
   $$
   c^2 + c + 1 = \Bigl(c + \frac{1}{2}\Bigr)^2 + \frac{3}{4} > 0
   $$
   이므로 모순이다. 따라서 $\deg m_A = 2$이고, $X^2 + X + 1 = m_Aq$에서 [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $q$는 차수가 $0$, 곧 상수이며, 두 쪽의 최고차계수가 $1$이므로 $q = 1$이다. 곧 $m_A = X^2 + X + 1$이다. 같은 계산으로 $X^2 + X + 1$은 $\mathbb{Q}$ 안에 근이 없으므로 [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 기약이다.

   *$n$이 짝수.* 불변 인자와 특성다항식·최소다항식의 (2)에 의해 모든 $i$에서 $f_i \mid m_A$이다. $f_i$는 차수가 $1$ 이상인 모닉 다항식이므로([[characteristic-matrix-presents-the-module|XIₙ − A 의 여핵]]의 (4)의 (ii)) $X^2 + X + 1 = f_iq_i$에서 차수 $1$인 $f_i$는 위처럼 $\mathbb{Q}$의 근을 주어 불가능하고, 따라서 위와 같이 $f_i = X^2 + X + 1$이다. 불변 인자와 특성다항식·최소다항식의 (3)에 의해 $n = \deg f_1 + \cdots + \deg f_s = 2s$이다.

2. 1에서 $n = 2s$이고, $A$의 모든 항이 모닉인 불변 인자의 열은 $X^2 + X + 1$을 $s$번 늘어놓은 열이다. 같은 논법으로 $B$의 것도 $X^2 + X + 1$을 $s$번 늘어놓은 같은 열이다($B$에서도 개수의 두 배가 $n = 2s$이므로). [[rational-canonical-form|유리 표준형]]의 (5)의 (ㄴ)에서 (ㄱ)로 $A$와 $B$는 닮았다. 그 공통의 유리 표준형은 블록이 모두
   $$
   C_{X^2+X+1} = \begin{pmatrix} 0 & 1 \\ -1 & -1 \end{pmatrix}
   $$
   인 $s$개의 블록의 블록 대각행렬이다.

3. *$\mathbb{Z}_7$.* $n = 1$, $A = ([2]) \in M_{1 \times 1}(\mathbb{Z}_7)$이면 $A^3 = ([8]) = ([1]) = I_1$이고 $A - I_1 = ([1])$은 가역이지만 $n = 1$은 홀수이다. 실제로 $\mathbb{Z}_7$에서 $[2]^2 + [2] + [1] = [7] = [0]$이어서 $X^2 + X + [1]$이 근 $[2]$를 갖고, 1의 근이 없다는 단계가 깨진다.

   *가정을 뺀 경우.* $n = 1$, $A = I_1 \in M_{1 \times 1}(\mathbb{Q})$이면 $A^3 = I_1$이지만 $A - I_1 = O$는 가역이 아니고, $m_A = X - 1$이며 $n = 1$은 홀수이다.
:::
