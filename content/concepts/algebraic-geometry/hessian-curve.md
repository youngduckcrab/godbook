---
title: 헤세 곡선과 변곡점
title_en: Hessian Curve and Inflection Points
aliases: [헤세 행렬식, 곡선의 헤세 행렬식, 헤세 곡선, Hessian of a plane curve, Hessian determinant, Hessian curve]
kind: theorem
field: algebraic-geometry
msc: ["14H50"]
level: undergrad
summary: 동차다항식의 이계 편도함수로 만든 3차 정사각행렬의 행렬식을 정의하고, 사영변환을 하면 행렬식의 제곱이 곱해질 뿐임을 보인다. 표수가 2가 아니고 차수에서 1을 뺀 수가 체에서 0이 아니면, 접선이 곡선의 인수가 아닌 단순점이 변곡점인 것은 그 행렬식이 그 점에서 0일 때와 같다. 직선이 곡선의 인수이면 이 행렬식의 인수이기도 하다.
requires: [field, characteristic-of-a-ring, integral-domain, ring-homomorphism, polynomial-ring-in-several-variables, properties-of-polynomial-rings-in-several-variables, total-degree-and-homogeneous-polynomials, matrix-over-a-ring, matrix-product-over-a-ring, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, invertible-matrix-over-a-domain, projective-plane-over-a-field, projective-transformation, homogenization, formal-partial-derivatives, plane-algebraic-curve, multiplicity-of-a-point-on-a-curve, inflection-point, hessian-matrix, determinant-over-a-field]
proof: full
sources:
  - ref: borisov-adventures-algebraic-geometry
    loc: "10절 Cubic curves in CP². Group law., 식 (10.2) 뒤의 문단, p.42; p.44의 첫 문단"
    checked: original
    note: "출처는 삼차곡선 y²z = (x − α₁z)(x − α₂z)(x − α₃z) 를 직선 z = 0 으로 제한하면 0 = x³ 이므로 (0 : 1 : 0) 이 변곡점이라고 적고, p.44 에서 변곡점이 있다는 것은 증명해야 할 일이라고 하면서 증명하지 않는다. 이 항목은 접선으로 제한하는 대신 이계 편도함수로 변곡점을 판정한다. 진술 (5)와 그 증명은 출처의 것이 아니라 이 항목이 쓴 것이다. 예시 '$Y^2Z = X^3 + aXZ^2 + bZ^3$의 헤세 행렬식'의 점 [0 : 1 : 0] 은 출처의 점과 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 $S = k[X, Y, Z]$가 부정원이 셋인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. $d \ge 1$이고 $F \in S$는 $0$이 아닌 $d$차 [[total-degree-and-homogeneous-polynomials|동차다항식]], 곧 $d$차 [[plane-algebraic-curve|곡선]]이다. $\partial_1, \partial_2, \partial_3$은 $X$, $Y$, $Z$에 대한 [[formal-partial-derivatives|형식적 편도함수]]이고, 행렬식 $\det$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 것이다. $F \circ M$은 [[homogenization|동차화]], $MP$는 [[projective-transformation|사영변환]], 단순점, 특이점, 접선은 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]], 변곡점은 [[inflection-point|변곡점]]의 것이다. 정수 $n$에 대하여 $n \cdot 1$은 $k$의 $1$의 정수배이다.

$(i, j)$ 성분이 $\partial_i\partial_jF$인 $S$ 위의 $3 \times 3$ [[matrix-over-a-ring|행렬]]을 $D_F$로 쓰고
$$
\mathscr{H}_F = \det D_F \in S
$$
를 $F$의 **헤세 행렬식**(Hessian determinant)이라 한다. $\partial_i\partial_jF = \partial_j\partial_iF$이므로 $D_F$는 대칭이다. $\mathscr{H}_F$가 상수가 아닌 다항식일 때 곡선 $\mathscr{H}_F$를 $F$의 **헤세 곡선**(Hessian curve)이라 한다. [[projective-plane-over-a-field|체 위의 사영평면]] $\mathbb{P}^2(k)$의 점 $P = [p]$에 대하여 $\mathscr{H}_F(P) = 0$은 $\mathscr{H}_F(p) = 0$이라는 뜻이고, (1)의 (i)에 의해 대표 $p$와 무관하다.

다음이 성립한다.

1. (차수와 옮기기)
   - (i) $d = 1$이면 $\mathscr{H}_F = 0$이다. $d \ge 2$이면 $\mathscr{H}_F$는 $0$이거나 $3(d - 2)$차 동차다항식이다. 특히 $d = 2$이면 상수이다.
   - (ii) $c \in k$이고 $c \ne 0$이면 $\mathscr{H}_{cF} = c^3\mathscr{H}_F$이다.
   - (iii) $K$가 체이고 $\iota : k \to K$가 $\iota(1) = 1$인 [[ring-homomorphism|환 준동형]]이면 $\mathscr{H}_{F^\iota} = (\mathscr{H}_F)^\iota$이다.
   - (iv) $k = \mathbb{R}$이면, $x \in \mathbb{R}^3$에서 $D_F$의 성분의 값으로 만든 실행렬은 $x$에서의 값이 $F(x)$인 함수 $\mathbb{R}^3 \to \mathbb{R}$의 $x$에서의 [[hessian-matrix|헤세 행렬]]이다.
2. (사영변환) $M \in GL_3(k)$이면
   $$
   \mathscr{H}_{F \circ M} = (\det M)^2\,(\mathscr{H}_F \circ M)
   $$
   이다. 따라서 $\mathscr{H}_{F \circ M}(P) = 0$인 것은 정확히 $\mathscr{H}_F(MP) = 0$일 때이다.
3. (늘 $0$인 경우) $k$에서 $2(d - 1) \cdot 1 = 0$이면 $\mathscr{H}_F = 0$이다. 곧 $\operatorname{char} k = 2$이거나 $\operatorname{char} k \mid d - 1$이면 $\mathscr{H}_F$는 아무 점도 가려내지 못한다.
4. (특이점) $P$가 $F$의 특이점이면 $\mathscr{H}_F(P) = 0$이다.
5. (변곡점) $P$가 $F$의 단순점이고 $T$가 $P$에서의 접선의 식이라 하자.
   - (i) $T \mid F$이면 $\mathscr{H}_F(P) = 0$이다. 이때 $P$는 변곡점이 아니다.
   - (ii) $T \nmid F$이고 $k$에서 $2(d - 1) \cdot 1 \ne 0$이면, $P$가 $F$의 변곡점인 것은 정확히 $\mathscr{H}_F(P) = 0$일 때이다.
6. (직선인 인수) $L$이 직선의 식이고 $L \mid F$이면 $L \mid \mathscr{H}_F$이다.
7. (특이점이 없는 곡선) $F$가 $\mathbb{P}^2(k)$에서 특이점이 없고 $k$에서 $2(d - 1) \cdot 1 \ne 0$이라 하자. 직선의 식이 $F$를 나누지 않으면, $F$의 변곡점 전체의 집합은 $\mathbf{Z}_{\mathbb{P}}(F) \cap \mathbf{Z}_{\mathbb{P}}(\mathscr{H}_F)$이다. $F$가 기약이면 $d \ge 2$이므로 직선의 식은 $F$를 나누지 않는다.
:::

:::english
Let $k$ be a field and $S = k[X, Y, Z]$ the polynomial ring in three indeterminates. Let $d \ge 1$ and let $F \in S$ be a nonzero homogeneous polynomial of degree $d$, that is, a curve of degree $d$. Let $\partial_1, \partial_2, \partial_3$ be the formal partial derivatives with respect to $X$, $Y$, $Z$, and let $\det$ be the determinant over a commutative ring. $F \circ M$ is that of the entry on homogenization and $MP$ that of the entry on projective transformations; simple points, singular points and tangent lines are those of the entry on the multiplicity of a point on a curve, and inflection points are those of the entry of that name. For an integer $n$, $n \cdot 1$ is the integer multiple of the $1$ of $k$.

Write $D_F$ for the $3 \times 3$ matrix over $S$ whose $(i, j)$ entry is $\partial_i\partial_jF$, and call
$$
\mathscr{H}_F = \det D_F \in S
$$
the **Hessian determinant** of $F$. Since $\partial_i\partial_jF = \partial_j\partial_iF$, the matrix $D_F$ is symmetric. If $\mathscr{H}_F$ is a nonconstant polynomial, the curve $\mathscr{H}_F$ is called the **Hessian curve** of $F$. For $P = [p] \in \mathbb{P}^2(k)$, $\mathscr{H}_F(P) = 0$ means $\mathscr{H}_F(p) = 0$; by (1)(i) this does not depend on the representative $p$.

The following hold.

1. (Degree and transport)
   - (i) If $d = 1$, then $\mathscr{H}_F = 0$. If $d \ge 2$, then $\mathscr{H}_F$ is $0$ or a homogeneous polynomial of degree $3(d - 2)$. In particular it is constant for $d = 2$.
   - (ii) If $c \in k$ and $c \ne 0$, then $\mathscr{H}_{cF} = c^3\mathscr{H}_F$.
   - (iii) If $K$ is a field and $\iota : k \to K$ is a ring homomorphism with $\iota(1) = 1$, then $\mathscr{H}_{F^\iota} = (\mathscr{H}_F)^\iota$.
   - (iv) If $k = \mathbb{R}$ and $x \in \mathbb{R}^3$, the real matrix formed by the values of the entries of $D_F$ at $x$ is the Hessian matrix at $x$ of the function $\mathbb{R}^3 \to \mathbb{R}$ with value $F(x)$ at $x$.
2. (Projective transformations) If $M \in GL_3(k)$, then
   $$
   \mathscr{H}_{F \circ M} = (\det M)^2\,(\mathscr{H}_F \circ M).
   $$
   Hence $\mathscr{H}_{F \circ M}(P) = 0$ if and only if $\mathscr{H}_F(MP) = 0$.
3. (When it is always $0$) If $2(d - 1) \cdot 1 = 0$ in $k$, then $\mathscr{H}_F = 0$. That is, if $\operatorname{char} k = 2$ or $\operatorname{char} k \mid d - 1$, then $\mathscr{H}_F$ singles out no points.
4. (Singular points) If $P$ is a singular point of $F$, then $\mathscr{H}_F(P) = 0$.
5. (Inflection points) Let $P$ be a simple point of $F$ and $T$ the equation of the tangent line at $P$.
   - (i) If $T \mid F$, then $\mathscr{H}_F(P) = 0$. In this case $P$ is not an inflection point.
   - (ii) If $T \nmid F$ and $2(d - 1) \cdot 1 \ne 0$ in $k$, then $P$ is an inflection point of $F$ if and only if $\mathscr{H}_F(P) = 0$.
6. (Linear factors) If $L$ is the equation of a line and $L \mid F$, then $L \mid \mathscr{H}_F$.
7. (Curves without singular points) Suppose that $F$ has no singular point in $\mathbb{P}^2(k)$ and that $2(d - 1) \cdot 1 \ne 0$ in $k$. If no equation of a line divides $F$, then the set of all inflection points of $F$ is $\mathbf{Z}_{\mathbb{P}}(F) \cap \mathbf{Z}_{\mathbb{P}}(\mathscr{H}_F)$. If $F$ is irreducible, then, since $d \ge 2$, no equation of a line divides $F$.
:::

## 직관

변곡점인지 확인하려면 점마다 접선을 구해 곡선에 넣어 보아야 합니다. 헤세 행렬식은 이 일을 한꺼번에 합니다. $\mathscr{H}_F$라는 다항식 하나를 계산해 두면, 변곡점을 찾는 일이 두 곡선 $F$와 $\mathscr{H}_F$의 교점을 찾는 일로 바뀝니다. (5)의 (ii)가 이 말이고, 특이점과 직선인 인수 위의 점이 덤으로 섞이는 것을 (4)와 (6)이 알려 줍니다.

왜 이계 편도함수가 나올까요? 단순점 $P$를 $[0 : 0 : 1]$로, 접선을 $y = 0$으로 옮기고 $z = 1$로 두면 곡선의 식은 $\beta y + ax^2 + bxy + cy^2 + \cdots$입니다. 접선 위에서는 $ax^2 + \cdots$만 남으므로 세 번 이상 겹치는 것은 $a = 0$이라는 뜻입니다. 이 $a$는 이차항의 계수이고, 이계 편도함수로 읽으면 $2a$가 나옵니다. 행렬식을 전개하면 $\mathscr{H}_F(P)$는 $-2a$에 $(d - 1)^2\beta^2$을 곱한 값입니다.

그 식의 $2$와 $(d - 1)^2$이 체에서 $0$이면 $a$가 무엇이든 값은 $0$입니다. (3)이 다루는 경우가 이것이고, 이때는 접선을 직접 보아야 합니다.

실함수의 [[hessian-matrix|헤세 행렬]]은 극대와 극소를 가리는 데 씁니다. 행렬을 만드는 방법은 같지만, 여기서는 변수가 셋인 동차다항식에 쓰고 행렬식이 $0$인지만 봅니다.

## 증명

:::idea
사영변환을 하면 $D_F$의 양쪽에 $M^T$와 $M$이 곱해지므로 행렬식은 $(\det M)^2$배가 된다. 그래서 $P = [0 : 0 : 1]$, 접선 $y = 0$인 경우만 계산하면 된다. 늘 $0$인 경우와 특이점은 오일러의 등식에서 나오는 $D_F \cdot (X, Y, Z) = (d - 1)(\partial_1F, \partial_2F, \partial_3F)$로 처리한다.
:::

:::hint
$\partial_jF$는 $d - 1$차 동차다항식입니다. 여기에 오일러의 등식을 쓰면 $D_F$의 $j$번째 행에 대해 무엇을 알 수 있습니까?
:::

:::hint
$F \circ M = \beta YZ^{d-1} + (aX^2 + bXY + cY^2)Z^{d-2} + \cdots$일 때 $(0, 0, 1)$에서 이계 편도함수 여섯 개의 값을 구해 보세요.
:::

:::proof
**(ㄱ) 대칭행렬의 행렬식.** $R$가 단위원을 갖는 가환환이고 $A \in M_{3 \times 3}(R)$가 대칭, 곧 $a_{i,j} = a_{j,i}$이면, 첫째 열 전개를 풀어 쓰면
$$
\begin{aligned}
\det A ={}& a_{1,1}a_{2,2}a_{3,3} \\
&+ 2a_{1,2}a_{1,3}a_{2,3} \\
&- a_{1,1}a_{2,3}^2 - a_{2,2}a_{1,3}^2 \\
&- a_{3,3}a_{1,2}^2
\end{aligned}
$$
이다.

**(ㄴ) 행 하나를 바꾸기.** $R$와 $A$가 (ㄱ)의 것이고 $x \in R^3$이며 $1 \le j \le 3$이면, $x_j \det A$는 $A$의 $j$번째 행을 $Ax$로 바꾼 행렬의 행렬식이다. $A$의 $j$번째 행을 $x_j$배 한 행렬의 행렬식은 $x_j \det A$이고([[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (1)의 (ii)), 그 행에 다른 두 행의 $x_i$배를 더해도 행렬식은 같다(같은 항목의 (2)의 (ii)). $A$의 $i$번째 행을 $r_i$라 하면 바뀐 행은 $x_1r_1 + x_2r_2 + x_3r_3$이고, $A$가 대칭이므로 이것은 $Ax$이다([[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (1), (5)의 (ii)). 특히 $Ax = 0$이면 모든 $j$에서 $x_j \det A = 0$이다.

**(ㄷ) 오일러의 등식.** $d \ge 2$라 하고 $E = (X, Y, Z) \in S^3$이라 하자. $\partial_jF$는 $d - 1$차 동차다항식이므로 형식적 편도함수와 오일러의 등식의 (5)에 의해
$$
\sum_{l=1}^{3} X_l\,\partial_l\partial_jF = (d - 1) \cdot \partial_jF
$$
이다($X_1 = X$, $X_2 = Y$, $X_3 = Z$). 곧 $D_FE$의 $j$번째 성분은 $(d - 1) \cdot \partial_jF$이다.

**(1)** (i) $d = 1$이면 $\partial_jF$가 상수이므로 $D_F$의 성분은 모두 $0$이다. $d \ge 2$이면 성분은 모두 $d - 2$차 동차다항식이고($0$일 수 있다), (ㄱ)에 의해 $\mathscr{H}_F$는 성분 셋의 곱의 합이므로 $3(d - 2)$차 동차다항식이다. (ii) $D_{cF} = cD_F$이고 가환환 위의 행렬식 함수의 (5)의 (iii)을 쓴다. (iii) 형식적 편도함수와 오일러의 등식의 (7)의 (i)에 의해 $D_{F^\iota}$는 $D_F$의 성분의 계수를 $\iota$로 옮긴 것이고, 계수를 옮기는 것은 $1$을 $1$로 보내는 환 준동형이므로 가환환 위의 행렬식의 (4)를 쓴다. (iv) 형식적 편도함수와 오일러의 등식의 (7)의 (iii)을 $F$에, 이어서 $\partial_jF$에 쓰면 $\partial_i\partial_jF(x)$는 그 함수를 $j$번째 변수로, 이어서 $i$번째 변수로 편미분한 값이다. $D_F$가 대칭이므로 두 행렬의 $(i, j)$ 성분이 같다.

**(2)** 형식적 편도함수와 오일러의 등식의 (4)의 (iii)을 두 번 쓰면
$$
\begin{aligned}
&\partial_i\partial_j(F \circ M) \\
&\ = \sum_{r=1}^{3} \sum_{l=1}^{3} m_{r,i} \\
&\qquad \cdot \bigl((\partial_r\partial_lF) \circ M\bigr)\, m_{l,j}
\end{aligned}
$$
이다. $D_F$의 성분에 모두 $M$을 대입한 행렬을 $D_F \circ M$으로 쓰면 이것은 $D_{F \circ M} = M^T(D_F \circ M)M$이라는 말이다. $G$에 $G \circ M$을 대응시키는 함수 $S \to S$는 $1$을 $1$로 보내는 환 준동형이므로(동차화의 (7)의 (ii)) $\det(D_F \circ M) = \mathscr{H}_F \circ M$이다. $S$는 [[integral-domain|정역]]이므로([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (1)) [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 (4)에 의해 $\mathscr{H}_{F \circ M} = \det M^T \cdot (\mathscr{H}_F \circ M) \cdot \det M$이다. 첫째 열 전개를 풀어 쓰면
$$
\begin{aligned}
\det M ={}& m_{1,1}m_{2,2}m_{3,3} \\
&+ m_{1,2}m_{2,3}m_{3,1} \\
&+ m_{1,3}m_{2,1}m_{3,2} \\
&- m_{1,1}m_{2,3}m_{3,2} \\
&- m_{1,2}m_{2,1}m_{3,3} \\
&- m_{1,3}m_{2,2}m_{3,1}
\end{aligned}
$$
이고, 두 첨자를 모두 맞바꾸면 첫째, 넷째, 다섯째, 여섯째 항은 그대로이고 둘째 항과 셋째 항이 서로 바뀐다. 따라서 $\det M^T = \det M$이다. $\det M \ne 0$이고 $(\mathscr{H}_F \circ M)(p) = \mathscr{H}_F(Mp)$이므로 마지막 문장이 나온다.

**(3)** $d = 1$이면 (1)의 (i)이다. $d \ge 2$라 하자. $k$는 체이므로 $2 \cdot 1 = 0$이거나 $(d - 1) \cdot 1 = 0$이다. $2 \cdot 1 = 0$이라 하자. 단항식 $X^\alpha$에 $\partial_i$를 두 번 쓰면 $0$이거나 어떤 단항식의 $\alpha_i(\alpha_i - 1)$배이고, 이 정수는 짝수이므로 $\partial_i\partial_iF = 0$이다. $D_F$의 대각성분이 모두 $0$이므로 (ㄱ)에 의해 $\mathscr{H}_F = 2\,\partial_1\partial_2F\,\partial_1\partial_3F\,\partial_2\partial_3F = 0$이다. $(d - 1) \cdot 1 = 0$이면 (ㄷ)에 의해 $D_FE = 0$이고, (ㄴ)에 의해 $X\mathscr{H}_F = 0$이다. $S$가 정역이므로 $\mathscr{H}_F = 0$이다.

"곧" 뒤의 말은 [[characteristic-of-a-ring|환의 표수]]의 (1)이다.

**(4)** 특이점이 있으므로 $d \ge 2$이다($\mathsf{m}_P(F) \le d$). $P = [p]$라 하고 $D_F$의 성분의 $p$에서의 값으로 만든 행렬을 $D$라 하면 $\det D = \mathscr{H}_F(p)$이다. 점에서 곡선의 중복도, 특이점과 접선의 (6)의 (ii)에 의해 $\partial_jF(p)$가 모두 $0$이므로 (ㄷ)에 $p$를 넣으면 $Dp = 0$이다. $p_j \ne 0$인 $j$를 잡으면 (ㄴ)에 의해 $p_j \det D = 0$이므로 $\mathscr{H}_F(p) = 0$이다.

**(6)** 동차화의 (7)의 (iv)와 (2)에 의해, $M \in GL_3(k)$일 때 $L \circ M \mid F \circ M$이고, $L \mid \mathscr{H}_F$인 것은 정확히 $L \circ M \mid \mathscr{H}_{F \circ M}$일 때이다($\mathscr{H}_F = 0$이면 둘 다 참이다). 직선 $y = 0$을 $L$의 직선으로 옮기는 $M$이 있고(사영변환의 (4)의 (ii)), 이때 $L \circ M$은 $Y$의 상수배이다. 그러므로 $L = Y$이고 $F = YG$인 경우를 보면 된다. 형식적 편도함수와 오일러의 등식의 (2)에 의해 $\partial_1\partial_1F = Y\,\partial_1\partial_1G$, $\partial_1\partial_3F = Y\,\partial_1\partial_3G$, $\partial_3\partial_3F = Y\,\partial_3\partial_3G$이다. (ㄱ)의 다섯 항에는 모두 $a_{1,1}$, $a_{1,3}$, $a_{3,3}$ 가운데 하나가 인수로 들어 있으므로 $Y \mid \mathscr{H}_F$이다.

**(5)** (i) $T \mid F$이면 (6)에 의해 $T \mid \mathscr{H}_F$이고 $T(P) = 0$이므로 $\mathscr{H}_F(P) = 0$이다. 변곡점이 아니라는 것은 변곡점의 정의이다.

(ii) $2(d - 1) \cdot 1 \ne 0$이므로 $d \ge 2$이다. 사영변환의 (4)의 (ii)에 의해 $M[0 : 0 : 1] = P$이고 직선 $y = 0$을 접선으로 옮기는 $M \in GL_3(k)$를 잡는다. 변곡점의 (3)의 (ii)에 의해 $\beta \ne 0$인 $\beta \in k$와 $a, b, c \in k$가 있어
$$
\begin{aligned}
F \circ M ={}& \beta YZ^{d-1} \\
&+ aX^2Z^{d-2} + bXYZ^{d-2} \\
&+ cY^2Z^{d-2} + F'
\end{aligned}
$$
이고, $F'$에는 $X$와 $Y$에 대한 차수의 합이 $3$ 이상인 단항식만 나온다. 그리고 $P$가 변곡점인 것은 정확히 $a = 0$일 때이다. $e = (0, 0, 1)$에서 $D_{F \circ M}$의 값은, $X$나 $Y$가 남은 항이 모두 $0$이 되므로
$$
\begin{pmatrix}
2a & b & 0 \\
b & 2c & (d - 1)\beta \\
0 & (d - 1)\beta & 0
\end{pmatrix}
$$
이다. (ㄱ)에 의해 $\mathscr{H}_{F \circ M}(e) = -2(d - 1)^2a\beta^2$이다. $2 \cdot 1$, $(d - 1) \cdot 1$, $\beta$가 모두 $0$이 아니므로 이 값이 $0$인 것은 정확히 $a = 0$일 때이다. (2)에 의해 $\mathscr{H}_{F \circ M}(e) = 0$인 것은 정확히 $\mathscr{H}_F(P) = 0$일 때이다.

**(7)** $F$ 위의 점은 모두 단순점이고 $T \nmid F$이므로 (5)의 (ii)를 점마다 쓴다. 마지막 문장은 변곡점의 (4)의 (iii)이다. $2(d - 1) \cdot 1 \ne 0$이면 $d \ne 1$이다.
:::

## 예시와 반례

:::example[$X^3 + Y^3 + Z^3$의 헤세 행렬식]
$F = X^3 + Y^3 + Z^3$이면 $D_F$는 대각성분이 $6X$, $6Y$, $6Z$인 대각행렬이고 $\mathscr{H}_F = 216XYZ$입니다. $k$의 표수가 $2$도 $3$도 아니라 합시다. 편도함수 $3X^2$, $3Y^2$, $3Z^2$의 값이 모두 $0$인 점은 없으므로 $F$는 특이점이 없습니다. 직선의 식도 $F$를 나누지 않습니다. 나눈다면 좌표를 맞바꾸어 그 식을 $Z - uX - vY$로 둘 수 있고, $Z$에 $uX + vY$를 넣은 $X^3 + Y^3 + (uX + vY)^3$이 $0$이어야 합니다. $X^3$과 $Y^3$의 계수에서 $u^3 = v^3 = -1$이고 $X^2Y$의 계수에서 $3u^2v = 0$이므로 모순입니다. 그러므로 (7)에 의해 변곡점은 $xyz = 0$인 $F$ 위의 점 전체입니다. $z = 0$이면 $x^3 + y^3 = 0$이므로 $s^3 = -1$인 $s \in k$마다 $[1 : s : 0]$이 변곡점이고, 다른 두 좌표에서도 같습니다. $k = \mathbb{Q}$이면 $[1 : -1 : 0]$, $[0 : 1 : -1]$, $[1 : 0 : -1]$ 셋입니다.
:::

:::example[$Y^2Z = X^3 + aXZ^2 + bZ^3$의 헤세 행렬식]
$a, b \in k$이고 $F = Y^2Z - X^3 - aXZ^2 - bZ^3$이면 $D_F$는

$$
\begin{pmatrix}
-6X & 0 & -2aZ \\
0 & 2Z & 2Y \\
-2aZ & 2Y & -2aX - 6bZ
\end{pmatrix}
$$

이고, 증명의 (ㄱ)으로 계산하면

$$
\begin{aligned}
\mathscr{H}_F = 8(&3XY^2 + 3aX^2Z \\
&+ 9bXZ^2 - a^2Z^3)
\end{aligned}
$$

입니다. $[0 : 1 : 0]$에서 이 값은 $0$이고, 접선 $z = 0$의 식은 $F$를 나누지 않습니다. 표수가 $2$가 아니면 (5)의 (ii)에 의해 이 점은 변곡점입니다.

$k = \mathbb{R}$, $a = 0$, $b = 1$이라 합시다. 좌표평면의 점에서 조건은 $3xy^2 + 9x = 0$, 곧 $x(y^2 + 3) = 0$이므로 $x = 0$이고 $y = \pm 1$입니다. 두 점에서의 접선은 $y = \pm z$이고, 이것을 식에 넣으면 $-X^3$이 남으므로 접선의 식은 $F$를 나누지 않습니다. $\mathscr{H}_F$가 $0$이 아닌 점은 (5)에 의해 변곡점이 아닙니다. 그래서 $\mathbb{R}$ 위의 변곡점은 $[0 : 1 : 0]$, $[0 : 1 : 1]$, $[0 : -1 : 1]$ 셋입니다.
:::

:::example[표수가 $3$일 때 변곡점이 하나뿐인 삼차곡선]
$k$의 표수가 $3$이고 앞의 예에서 $a = 1$, $b = 0$이라 합시다. $3 \cdot 1 = 0$이므로 $\mathscr{H}_F = -8Z^3 = Z^3$입니다. $2(d - 1) \cdot 1 = 4 \cdot 1 = 1$은 $0$이 아니므로 (5)의 (ii)를 쓸 수 있습니다. 이 곡선에서 $z = 0$인 점은 $[0 : 1 : 0]$뿐이고, 앞의 예에서 본 대로 이 점은 변곡점입니다. 다른 점에서는 $\mathscr{H}_F$가 $0$이 아니므로 (5)에 의해 변곡점이 아닙니다.
:::

:::counterexample[표수가 $3$일 때 변곡점이 아닌 점에서도 $0$인 사차곡선의 헤세 행렬식]
$k$의 표수가 $3$이고 $F = YZ^3 + X^2Z^2 + Y^4$이라 합시다. $d - 1 = 3$이므로 (3)에 의해 $\mathscr{H}_F = 0$입니다. $P = [0 : 0 : 1]$은 단순점이고 접선은 $y = 0$이며 $Y \nmid F$입니다. 변곡점의 (3)의 (ii)에서 $a = 1$이므로 $P$는 변곡점이 아닙니다. (5)의 (ii)에서 $2(d - 1) \cdot 1 \ne 0$이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[헤세 행렬식이 모든 점에서 $0$이지만 변곡점이 없는 실삼차곡선]
$k = \mathbb{R}$이고 $F = Y(X^2 + Y^2 + Z^2)$이라 합시다. $X^2 + Y^2 + Z^2$은 $\mathbb{P}^2(\mathbb{R})$에 점이 없으므로 $F$ 위의 점은 직선 $y = 0$의 점이고, 모두 단순점입니다. (6)에 의해 $Y \mid \mathscr{H}_F$이므로 $F$ 위의 모든 점에서 $\mathscr{H}_F$는 $0$입니다. 그러나 접선의 식 $Y$가 $F$를 나누므로 변곡점은 하나도 없습니다. (7)에서 직선의 식이 $F$를 나누지 않는다는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$d = 2$일 때 $\mathscr{H}_F$는 무엇을 말해 줍니까?]
표수가 $2$가 아니라 합시다. $\mathscr{H}_F$는 상수입니다. (4)에 의해 특이점이 있으면 $\mathscr{H}_F = 0$입니다. 거꾸로 $\mathscr{H}_F = 0$이면 상수를 성분으로 하는 행렬 $D_F$의 행렬식이 $0$이므로 [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (4)에 의해 $D_Fp = 0$인 $p \ne 0$이 있습니다. 증명의 (ㄷ)에 의해 $\partial_1F(p)$, $\partial_2F(p)$, $\partial_3F(p)$가 모두 $0$이고, 표수가 $2$를 나누지 않으므로 점에서 곡선의 중복도, 특이점과 접선의 (6)의 (ii)에 의해 $[p]$는 특이점입니다. 그래서 $\mathscr{H}_F \ne 0$이라는 것은 $F$가 특이점이 없다는 것과 같습니다. 특이점이 없으면 $F$ 위의 어느 점에서도 $\mathscr{H}_F$가 $0$이 아니고, 이차곡선에 변곡점이 없다는 변곡점의 (4)의 (i)과 맞습니다.
:::

:::check[$\mathscr{H}_F(P) = 0$이면 $P$는 $F$의 변곡점입니까?]
그렇지 않습니다. 먼저 $P$가 $F$ 위에 있어야 합니다. $F = X^3 + Y^3 + Z^3$이고 $k = \mathbb{Q}$이면 $[1 : 0 : 0]$에서 $216XYZ$의 값은 $0$이지만 이 점은 $F$ 위에 있지 않습니다. $F$ 위에 있어도 특이점이면 (4)에 의해, 접선이 $F$의 인수이면 (5)의 (i)에 의해 값이 $0$입니다. 표수에 관한 가정도 필요합니다. 이 네 가지를 모두 확인한 뒤에 (5)의 (ii)를 씁니다.
:::
