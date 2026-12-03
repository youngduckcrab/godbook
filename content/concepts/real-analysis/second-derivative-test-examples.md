---
title: 다변수 이계 판정법의 예
title_en: Examples for the Second Derivative Test in Several Variables
aliases: [이계 판정법의 예, 헤세 행렬 판정의 예, examples of the second derivative test]
kind: proposition
field: real-analysis
msc: ["26B05"]
level: undergrad
summary: 편도함수가 0 인 점이 둘인 두 변수 함수에서 한 점은 엄격한 극대이지만 그 값이 최댓값이 아니고 다른 점은 극값이 아님을, 세 변수 함수의 원점이 실베스터 판정법으로 엄격한 극소임을 보이고, 헤세 행렬이 같은 양의 준정부호 행렬인데 한 함수는 엄격한 극소이고 다른 함수는 극값이 아닌 예로 준정부호에서는 판정법이 결론을 주지 않음을 보인다.
requires: [real-number-arithmetic, diagonalizable, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, matrix, determinant, standard-basis, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, quadratic-form, positive-definite-matrix, sylvester-criterion, partial-derivative, continuously-differentiable-rules, upper-bound-and-supremum, local-extremum-and-partial-derivatives, second-partial-derivatives, hessian-matrix, second-derivative-test-in-rn]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "5.4 The Chain Rule and Taylor's Theorem, Example 5.4.10, trench_real_analysis.tex:25038–25076; Theorem 5.4.10 의 (c), tex:25107–25110, 25183; 연습문제 5.4.21, tex:25533–25553; 5.3 Partial Derivatives and the Differential, Theorem 5.3.11 뒤 문단, tex:23685–23701"
    checked: original
    note: "(3)은 출처 Theorem 5.4.10 의 (c)(이계 미분형식이 준정부호이면 극값점일 수도 아닐 수도 있다)를 보이는 예이고, 출처는 그 증명을 연습문제 5.4.21 에 맡긴다. 그 연습문제의 p = x² − 2xy + y² + x⁴ + y⁴ 와 q = x² − 2xy + y² − x⁴ − y⁴ 도 같은 준정부호 이계 미분형식에서 한쪽은 극소, 다른 쪽은 극값점이 아니라는 것이어서 (3)과 같은 발상이다. 출처 Example 5.4.10 은 세 변수의 이차 동차다항식 x² + y² + z² + xy + xz + yz 가 양의 정부호임을 완전제곱으로 보이고, p_1 = x² + y² + z² + 2xy 가 준정부호, p_2 = x² − y² + z² 가 준정부호가 아님을 보인다. (2)는 세 변수의 양의 정부호라는 같은 대상을 실베스터 판정법으로 보인다. 출처 Example 5.4.10 의 마지막 줄(tex:25073)은 'p_2(1,0,0)=1 and p_2(0,1,0)=1' 로 적는데 p_2(0, 1, 0) = −1 이어야 '준정부호가 아니다' 라는 결론이 선다. 출처 5.3절(tex:23685–23701)은 x³ + y³ 의 원점을 편도함수가 0 이지만 극값점이 아닌 예로 든다. (1)의 (1, 0) 도 편도함수가 0 이지만 극값이 아닌 점이다."
  - ref: lebl-basic-analysis-2
    loc: "8.3.5소절 연습문제 8.3.11 (p.45); 8.6절 연습문제 8.6.7 (p.63)"
    checked: original
    note: "출처 연습문제 8.6.7(p.63)은 두 변수에서 ∂²f/∂x² > 0 이고 ∂²f/∂x² ∂²f/∂y² − (∂²f/∂x∂y)² > 0 이면 엄격한 극소라는 판정을 묻는다. (1)과 (3)에서 그 판정의 식을 계산한다. 출처 연습문제 8.3.11(p.45)의 페아노 곡면 (x − y²)(2y² − x)는 원점을 지나는 모든 직선 위에서 원점에서 극대이지만 원점에서 극대가 아닌 예이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(Trench 오식 두 곳 원문 대조, 반정부호 예 재확인). 자기 검토에서 직관의 거짓 문장 2건과 tex 줄 번호 5곳을 고쳤다."
added: 2026-12-02
---

:::statement
$\mathbb{R}^2$와 $\mathbb{R}^3$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고, $\lVert \cdot \rVert$는 [[norm-in-inner-product-space|노름]]이며, $e_1, e_2$는 $\mathbb{R}^2$의 [[standard-basis|표준기저]]이다. 편도함수 $\partial_j$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 이계 편도함수와 두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]]의 것이며, 헤세 행렬 $\operatorname{Hess}$는 [[hessian-matrix|헤세 행렬]]의 것이다. 극대, 극소, 최댓값은 [[local-extremum-and-partial-derivatives|극값과 편도함수]]와 [[upper-bound-and-supremum|상계와 상한]]의 것이고, 엄격한 극소와 엄격한 극대는 [[second-derivative-test-in-rn|다변수 이계 판정법]]의 것이며, 양의 정부호 등은 [[positive-definite-matrix|양의 정부호 행렬]]의 것이다. 앞 주 소행렬 $A^{[k]}$는 [[sylvester-criterion|실베스터 판정법]]의 것이고, $\det$는 [[determinant|행렬식]]의 것이다. 거듭제곱 $x_1^3$ 등은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다.

1. (편도함수가 0 인 점이 둘인 함수) $g(x) = x_1^3 - 3x_1 - x_2^2$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$에 대하여 다음이 성립한다.
   - (i) $g$는 두 번 연속미분가능하고, 모든 $x$에서 $\partial_1 g(x) = 3x_1^2 - 3$, $\partial_2 g(x) = -2x_2$이며
     $$
     \operatorname{Hess} g(x) = \begin{pmatrix} 6x_1 & 0 \\ 0 & -2 \end{pmatrix}
     $$
     이다.
   - (ii) $\partial_1 g(x) = \partial_2 g(x) = 0$인 점 $x$는 정확히 $(1, 0)$과 $(-1, 0)$이다.
   - (iii) $g$는 $(-1, 0)$에서 엄격한 극대이고, $(1, 0)$에서는 극대도 극소도 아니다.
   - (iv) $g$는 어느 점에서도 극소가 아니고, 극대인 점은 $(-1, 0)$뿐이다. $g(-1, 0) = 2$이고 $g(3, 0) = 18$이므로 $g(-1, 0)$은 $g(\mathbb{R}^2)$의 최댓값이 아니다.
2. (세 변수와 실베스터 판정법) $g(x) = 2x_1^2 + x_2^2 + 3x_3^2 - 2x_1 x_2 + 2x_2 x_3 + x_1^3$으로 정한 $g : \mathbb{R}^3 \to \mathbb{R}$에 대하여 다음이 성립한다.
   - (i) $g$는 두 번 연속미분가능하고, $\partial_1 g(0) = \partial_2 g(0) = \partial_3 g(0) = 0$이며
     $$
     \begin{aligned}
     A &= \operatorname{Hess} g(0) \\
     &= \begin{pmatrix} 4 & -2 & 0 \\ -2 & 2 & 2 \\ 0 & 2 & 6 \end{pmatrix}
     \end{aligned}
     $$
     이다. 여기서 $0$은 $\mathbb{R}^3$의 영벡터이다.
   - (ii) $\det A^{[1]} = 4$, $\det A^{[2]} = 4$, $\det A^{[3]} = 8$이고, $A$는 양의 정부호이다. 따라서 $g$는 $0$에서 엄격한 극소이다.
   - (iii) $g(-3, 0, 0) = -9 < 0 = g(0)$이므로 $g(0)$은 $g(\mathbb{R}^3)$의 최솟값이 아니다.
3. (준정부호에서는 결론이 없다) $g_1(x) = x_1^2 + x_2^4$, $g_2(x) = x_1^2 + x_2^3$으로 정한 $g_1, g_2 : \mathbb{R}^2 \to \mathbb{R}$에 대하여 다음이 성립한다.
   - (i) $g_1$, $g_2$는 두 번 연속미분가능하고, 원점에서 네 편도함수 $\partial_1 g_1$, $\partial_2 g_1$, $\partial_1 g_2$, $\partial_2 g_2$가 모두 $0$이며
     $$
     \begin{aligned}
     \operatorname{Hess} g_1(0) &= \operatorname{Hess} g_2(0) \\
     &= \begin{pmatrix} 2 & 0 \\ 0 & 0 \end{pmatrix}
     \end{aligned}
     $$
     이다. 이 행렬은 양의 준정부호이고, 양의 정부호도 음의 정부호도 부정부호도 아니다.
   - (ii) $g_1$은 원점에서 엄격한 극소이다.
   - (iii) $g_2$는 원점에서 극대도 극소도 아니다.
:::

:::english
$\mathbb{R}^2$ and $\mathbb{R}^3$ carry the euclidean metric, $\lVert \cdot \rVert$ is the norm, and $e_1, e_2$ is the standard basis of $\mathbb{R}^2$. Partial derivatives $\partial_j$, second-order partial derivatives, twice continuous differentiability and the Hessian $\operatorname{Hess}$ are as in the corresponding entries. Relative maxima and minima and the maximum of a set are as in the entries on local extrema and on suprema; strict relative minima and maxima are as in the entry on the second derivative test in several variables; positive definite and the related words are as in the entry on positive definite matrices. The leading principal submatrices $A^{[k]}$ are as in Sylvester's criterion and $\det$ is the determinant. Powers such as $x_1^3$ are as in the entry on powers of reals.

1. (A function with two points where the partial derivatives vanish) For $g : \mathbb{R}^2 \to \mathbb{R}$ defined by $g(x) = x_1^3 - 3x_1 - x_2^2$:
   - (i) $g$ is twice continuously differentiable, and for every $x$ we have $\partial_1 g(x) = 3x_1^2 - 3$, $\partial_2 g(x) = -2x_2$ and
     $$
     \operatorname{Hess} g(x) = \begin{pmatrix} 6x_1 & 0 \\ 0 & -2 \end{pmatrix}.
     $$
   - (ii) The points $x$ with $\partial_1 g(x) = \partial_2 g(x) = 0$ are exactly $(1, 0)$ and $(-1, 0)$.
   - (iii) $g$ has a strict relative maximum at $(-1, 0)$, and at $(1, 0)$ it has neither a relative maximum nor a relative minimum.
   - (iv) $g$ has a relative minimum at no point, and $(-1, 0)$ is the only point where it has a relative maximum. Since $g(-1, 0) = 2$ and $g(3, 0) = 18$, $g(-1, 0)$ is not the maximum of $g(\mathbb{R}^2)$.
2. (Three variables and Sylvester's criterion) For $g : \mathbb{R}^3 \to \mathbb{R}$ defined by $g(x) = 2x_1^2 + x_2^2 + 3x_3^2 - 2x_1 x_2 + 2x_2 x_3 + x_1^3$:
   - (i) $g$ is twice continuously differentiable, $\partial_1 g(0) = \partial_2 g(0) = \partial_3 g(0) = 0$, and
     $$
     \begin{aligned}
     A &= \operatorname{Hess} g(0) \\
     &= \begin{pmatrix} 4 & -2 & 0 \\ -2 & 2 & 2 \\ 0 & 2 & 6 \end{pmatrix}
     \end{aligned}.
     $$
     Here $0$ is the zero vector of $\mathbb{R}^3$.
   - (ii) $\det A^{[1]} = 4$, $\det A^{[2]} = 4$, $\det A^{[3]} = 8$, and $A$ is positive definite. Hence $g$ has a strict relative minimum at $0$.
   - (iii) Since $g(-3, 0, 0) = -9 < 0 = g(0)$, $g(0)$ is not the minimum of $g(\mathbb{R}^3)$.
3. (No conclusion in the semidefinite case) For $g_1, g_2 : \mathbb{R}^2 \to \mathbb{R}$ defined by $g_1(x) = x_1^2 + x_2^4$ and $g_2(x) = x_1^2 + x_2^3$:
   - (i) $g_1$ and $g_2$ are twice continuously differentiable, the four partial derivatives $\partial_1 g_1$, $\partial_2 g_1$, $\partial_1 g_2$, $\partial_2 g_2$ all vanish at the origin, and
     $$
     \begin{aligned}
     \operatorname{Hess} g_1(0) &= \operatorname{Hess} g_2(0) \\
     &= \begin{pmatrix} 2 & 0 \\ 0 & 0 \end{pmatrix}
     \end{aligned}.
     $$
     This matrix is positive semidefinite and is neither positive definite, negative definite nor indefinite.
   - (ii) $g_1$ has a strict relative minimum at the origin.
   - (iii) $g_2$ has neither a relative maximum nor a relative minimum at the origin.
:::

## 직관

판정법을 쓸 때는 먼저 편도함수가 모두 $0$인 점을 연립방정식으로 찾고, 그 점마다 헤세 행렬을 계산해 정부호인지 부정부호인지 가립니다. (1)은 그런 점이 둘인데 한 점에서는 행렬이 음의 정부호이고 다른 점에서는 부정부호인 경우입니다. 엄격한 극대는 둘레의 점과만 비교한 것이어서, (1)의 $g$처럼 멀리 가면 더 큰 값이 나올 수 있습니다.

(2)는 세 변수라서 두 변수 식 $ac - bb$를 쓸 수 없는 경우입니다. 실베스터 판정법은 왼쪽 위에서부터 $1 \times 1$, $2 \times 2$, $3 \times 3$ 행렬식을 차례로 보아 양의 정부호를 가립니다. 이 판정은 원점 둘레만 말하고, $x_1^3$ 항 때문에 멀리서는 원점보다 작은 값이 있습니다.

(3)은 판정법이 왜 준정부호에서 멈추는지 보여 줍니다. 두 함수는 원점에서 일계와 이계 편도함수가 모두 같아서 이계 테일러 정리의 이차식이 $x_1^2$으로 같습니다. 이 이차식은 둘째 좌표축 방향에서 $0$이어서 그 방향에서는 세제곱 이상의 항이 부호를 정하는데, $x_2^4$는 늘 $0$ 이상이고 $x_2^3$은 부호가 바뀝니다.

## 증명

:::proof
"판정 (n)"은 [[second-derivative-test-in-rn|다변수 이계 판정법]]의 번호, "순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이다. 이 항목의 함수와 그 편도함수는 모두 좌표 함수와 상수의 곱과 합이다. 그런 함수는 [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1), (3), (4)에 의해 연속미분가능하고, 그 편도함수는 [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)으로 구한다. 함수와 그 일계 편도함수가 모두 이런 꼴이면 [[hessian-matrix|헤세 행렬]]의 (1)에 의해 함수는 두 번 연속미분가능하고, 이계 편도함수는 일계 편도함수를 다시 편미분해 구한다(같은 항목의 (1)의 끝 문장). 거듭제곱은 [[power-of-a-real-number|실수의 거듭제곱]]에 의해 곱 $x_1^3 = x_1 x_1 x_1$ 등이다. 아래에서는 이 근거를 매번 적지 않는다.

**(1).** (i) 위 방법으로 $\partial_1 g(x) = 3x_1^2 - 3$, $\partial_2 g(x) = -2x_2$이고, 이 둘도 같은 꼴이므로 $g$는 두 번 연속미분가능하다. 다시 편미분하면 $\partial_1 \partial_1 g(x) = 6x_1$, $\partial_2 \partial_1 g(x) = 0$, $\partial_1 \partial_2 g(x) = 0$, $\partial_2 \partial_2 g(x) = -2$이다.

(ii) $-2x_2 = 0$인 것은 정확히 $x_2 = 0$일 때이다. $3x_1^2 - 3 = 3(x_1 - 1)(x_1 + 1)$이다([[real-number-arithmetic]]의 (K1)–(K9)). $3 \ne 0$이므로 (K10)과 (K9)에 의해 이것이 $0$인 것은 정확히 $x_1 - 1 = 0$이거나 $x_1 + 1 = 0$일 때, 곧 $x_1 = 1$이거나 $x_1 = -1$일 때이다.

(iii) $(-1, 0)$에서는 판정 (5)의 $a = -6$, $b = 0$, $c = -2$이므로 $ac - bb = 12 > 0$이고 $a < 0$이다. 판정 (5)의 (ii)에 의해 엄격한 극대이다. $(1, 0)$에서는 $a = 6$, $b = 0$, $c = -2$이므로 $ac - bb = -12 < 0$이고, 판정 (5)의 (iii)에 의해 극대도 극소도 아니다.

(iv) $g$가 어떤 점 $x$에서 극대이거나 극소이면 [[local-extremum-and-partial-derivatives|극값과 편도함수]]의 (2)에 의해 $\partial_1 g(x) = \partial_2 g(x) = 0$이므로 (ii)에 의해 $x$는 $(1, 0)$이거나 $(-1, 0)$이다. (iii)에 의해 $(1, 0)$은 둘 다 아니다. $(-1, 0)$에서 극소라고 하자. 극소의 양수 $\delta$와 (iii)의 엄격한 극대의 양수 $\delta'$을 잡고 $s = \frac{1}{2} \min\{\delta, \delta'\}$로 두면 [[absolute-value|절댓값]]의 (10)과 순서 (8)에 의해 $0 < s < \delta$, $s < \delta'$이다. $x = (-1, s)$는 $x \ne (-1, 0)$이고 $\lVert x - (-1, 0) \rVert = \lVert s e_2 \rVert = s$이므로([[norm-in-inner-product-space|노름]]의 (3), (8)), 엄격한 극대에서 $g(x) < g(-1, 0)$이고 극소에서 $g(-1, 0) \le g(x)$이다. 이 둘은 순서 (1)의 (i)에 의해 함께 성립할 수 없다. 따라서 $g$는 어느 점에서도 극소가 아니고, 극대인 점은 $(-1, 0)$뿐이다(극대인 것은 판정 (1)에 의해). 끝으로 $g(-1, 0) = -1 + 3 - 0 = 2$이고 $g(3, 0) = 27 - 9 - 0 = 18$이며 $2 < 18$이다. [[upper-bound-and-supremum|상계와 상한]]의 최댓값은 집합의 모든 원소 이상인 원소이므로 $2$는 $g(\mathbb{R}^2)$의 최댓값이 아니다.

**(2).** (i) 위 방법으로 모든 $x$에서
$$
\begin{aligned}
\partial_1 g(x) &= 4x_1 - 2x_2 + 3x_1^2, \\
\partial_2 g(x) &= 2x_2 - 2x_1 + 2x_3, \\
\partial_3 g(x) &= 6x_3 + 2x_2
\end{aligned}
$$
이고, $g$는 두 번 연속미분가능하며 원점에서 셋 다 $0$이다. 다시 편미분하면 $\partial_1 \partial_1 g(x) = 4 + 6x_1$, $\partial_2 \partial_1 g(x) = -2$, $\partial_3 \partial_1 g(x) = 0$, $\partial_1 \partial_2 g(x) = -2$, $\partial_2 \partial_2 g(x) = 2$, $\partial_3 \partial_2 g(x) = 2$, $\partial_1 \partial_3 g(x) = 0$, $\partial_2 \partial_3 g(x) = 2$, $\partial_3 \partial_3 g(x) = 6$이다. 헤세 행렬의 $(\ell, m)$ 성분은 $\partial_m \partial_\ell g(0)$이므로 진술의 $A$를 얻는다.

(ii) [[determinant|행렬식]]의 (2), (4)에 의해
$$
\begin{aligned}
\det A^{[1]} &= 4, \\
\det A^{[2]} &= 4 \cdot 2 - (-2)(-2) = 4, \\
\det A^{[3]} &= 4(2 \cdot 6 - 2 \cdot 2) \\
&\quad - (-2)\bigl((-2) \cdot 6 - 2 \cdot 0\bigr) \\
&\quad + 0 \cdot \bigl((-2) \cdot 2 - 2 \cdot 0\bigr) \\
&= 32 - 24 + 0 = 8
\end{aligned}
$$
이다. 셋 다 양수이고 [[hessian-matrix|헤세 행렬]]의 (2)에 의해 $A$는 대칭이므로, [[sylvester-criterion|실베스터 판정법]]의 (2)에 의해 $A$는 양의 정부호이다. 판정 (4)의 (i)에 의해 $g$는 $0$에서 엄격한 극소이다.

(iii) $g(-3, 0, 0) = 2 \cdot 9 + (-27) = -9$이고 $g(0) = 0$이다. [[upper-bound-and-supremum|상계와 상한]]의 최솟값은 집합의 모든 원소 이하인 원소이므로 $0$은 $g(\mathbb{R}^3)$의 최솟값이 아니다.

**(3).** (i) 위 방법으로 $\partial_1 g_1(x) = 2x_1$, $\partial_2 g_1(x) = 4x_2^3$, $\partial_1 g_2(x) = 2x_1$, $\partial_2 g_2(x) = 3x_2^2$이고, 원점에서 넷 다 $0$이며 $g_1$, $g_2$는 두 번 연속미분가능하다. 이계 편도함수는 $\partial_1 \partial_1 g_1 = 2$, $\partial_2 \partial_1 g_1 = 0$, $\partial_1 \partial_2 g_1 = 0$, $\partial_2 \partial_2 g_1(x) = 12x_2^2$이고, $g_2$는 마지막 것만 $\partial_2 \partial_2 g_2(x) = 6x_2$로 다르다. 원점에서 두 헤세 행렬은 진술의 행렬 $D = \operatorname{diag}(2, 0)$이다([[diagonalizable|대각화 가능]]의 기호). [[positive-definite-matrix|양의 정부호 행렬]]의 (4)를 $S = I_2$로 쓰면 $d_1 = 2 \ge 0$, $d_2 = 0 \ge 0$이므로 $D$는 양의 준정부호이고, $d_2 = 0$이어서 모든 $d_k$가 양수이지는 않으므로 양의 정부호가 아니며, $d_1 = 2 > 0$이어서 음의 정부호가 아니고, 음수인 $d_k$가 없으므로 부정부호가 아니다.

(ii) $x \ne 0$이면 $x_1 \ne 0$이거나 $x_2 \ne 0$이다. 순서 (5)의 (i), (iii)에 의해 $x_1^2 \ge 0$, $x_2^4 = (x_2^2)^2 \ge 0$이고, $x_1 \ne 0$이면 $x_1^2 > 0$, $x_2 \ne 0$이면 $x_2^2 > 0$이므로 $x_2^4 > 0$이다. 순서 (2)의 (iv)에 의해 어느 경우든 $g_1(x) = x_1^2 + x_2^4 > 0 = g_1(0)$이다. 따라서 모든 양수 $\delta$(예를 들어 $1$)로 엄격한 극소의 정의가 성립한다.

(iii) 양수 $\delta$를 잡고 $t = \frac{1}{2}\delta$로 둔다. 두 점 $te_2$와 $-te_2$는 원점과의 거리가 $t < \delta$이다(순서 (8)). $g_2(te_2) = t^3 > 0 = g_2(0)$이고 $g_2(-te_2) = -t^3 < 0$이다(순서 (5)의 (i)로 $0 < tt$, (4)의 (i)로 $0 < (tt)t$, (3)의 (ii)). 앞의 것에 의해 어떤 $\delta$로도 극대의 정의가 성립하지 않고, 뒤의 것에 의해 극소의 정의가 성립하지 않는다.
:::

## 예시와 반례

:::example[부호를 바꾼 함수]
(1)의 $g$ 대신 $(-1)g$, 곧 $x$에서의 값이 $-x_1^3 + 3x_1 + x_2^2$인 함수를 보면 [[second-derivative-test-in-rn|다변수 이계 판정법]]의 (1)에 의해 $(-1, 0)$에서 엄격한 극소입니다. 실제로 $(-1)g$도 좌표 함수와 상수의 곱과 합이어서 두 번 연속미분가능하고 $(\pm 1, 0)$에서 편도함수가 $0$이며, 그 헤세 행렬은 $\operatorname{Hess} g(x)$의 모든 성분의 부호를 바꾼 것([[second-partial-derivatives|이계 편도함수]]의 (3))이어서 $(-1, 0)$에서 $\begin{pmatrix} 6 & 0 \\ 0 & 2 \end{pmatrix}$이고, $ac - bb = 12 > 0$, $a = 6 > 0$이므로 그 판정법의 (5)의 (i)과도 맞습니다. $(1, 0)$에서는 여전히 $ac - bb = (-6) \cdot 2 = -12 < 0$입니다.
:::

## 확인 질문

:::check[(3)의 $g_2$에서 $x_2^3$을 $-x_2^4$로 바꾼 $g_3(x) = x_1^2 - x_2^4$는 원점에서 어떠한가?]
헤세 행렬은 여전히 $\operatorname{diag}(2, 0)$이지만 극대도 극소도 아닙니다. 양수 $\delta$마다 $t = \frac{1}{2}\delta$에서 $g_3(te_1) = t^2 > 0$이고 $g_3(te_2) = -t^4 < 0$이며 $g_3(0) = 0$입니다.
:::

:::check[(2)의 $g$에서 $x_1^3$ 항을 빼면 원점에서의 헤세 행렬은 바뀌는가?]
바뀌지 않습니다. $x_1^3$에서 오는 이계 편도함수는 $\partial_1 \partial_1$의 $6x_1$뿐이고 원점에서 $0$이기 때문입니다. 판정 결과(엄격한 극소)도 같습니다.
:::
