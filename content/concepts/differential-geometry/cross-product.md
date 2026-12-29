---
title: 외적
title_en: Cross Product
aliases: [ℝ³ 의 외적, 라그랑주 항등식, 외적의 미분, cross product, vector product, Lagrange identity, derivative of a cross product]
kind: definition
field: differential-geometry
msc: ["15A72", "53A04"]
level: undergrad
summary: "ℝ³ 의 두 원소 x, y 의 외적 x × y 를 성분 (x₂y₃ − x₃y₂, x₃y₁ − x₁y₃, x₁y₂ − x₂y₁) 로 정한다. 외적은 쌍선형이고 교대적이며, ⟨x × y, z⟩ 는 열이 x, y, z 인 행렬의 행렬식이고, x × y 는 x 와 y 에 직교하며, 라그랑주 항등식 ‖x × y‖² = ‖x‖²‖y‖² − ⟨x, y⟩² 이 성립한다. x × y = 0 인 것은 x, y 가 일차종속일 때이고, 직교행렬 Q 에 대하여 Q(x × y) = (det Q)(Qx × Qy) 이다. 곡선 둘의 외적은 곱의 법칙으로 미분되고 연속·미분가능·연속미분가능·고계 도함수의 연속을 지킨다."
requires: [mathematical-induction, real-number-arithmetic, inner-product-space, interval, real-valued-function, real-function-space, standard-basis, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, linear-independence, matrix, matrix-vector-product, matrix-product, transpose, determinant, determinant-of-transpose, determinant-of-product, orthogonal-matrix, continuous-function, continuity-of-sum-and-product, derivative, derivative-rules, continuously-differentiable, higher-derivative, curves-and-mean-value-inequality, continuity-of-maps-into-rn]
proof: full
sources:
  - ref: hefferon-linear-algebra
    loc: "4장 Determinants, I Definition, I.1 Exploration 의 연습문제(cross product 의 정의와 그 답), src/det/det1.tex:815–858"
    checked: original
    note: "출처는 이 연습문제에서 ℝ³ 의 두 벡터의 cross product 를 첫 행이 표준기저 e₁, e₂, e₃ 이고 둘째·셋째 행이 x, y 의 성분인 형식적 행렬식으로 정의하고, 두 벡터 각각에 수직임을 보이라고 한다. 답은 그 행렬식을 (x₂y₃ − x₃y₂)e₁ + (x₃y₁ − x₁y₃)e₂ + (x₁y₂ − x₂y₁)e₃ 로 풀어 적고 x 와의 내적, y 와의 내적이 0 임을 성분으로 계산한다. 이 항목의 정의는 이 답의 성분 식과 같고, 성분이 벡터인 행렬의 행렬식을 쓰지 않으려고 성분으로 직접 정의한다. (3)이 이 연습문제의 내용이고, 이 항목은 (2)의 행렬식 꼴에서 같은 두 열로 보인다."
  - ref: treil-linear-algebra-done-wrong
    loc: "6장 Structure of operators in inner product spaces, 6절 Orientation, 6.1 Motivation 과 6.2 Formal definition, pp.193–195"
    checked: original
    note: "출처는 ℝ³ 의 정규직교 기저 v₁, v₂, v₃ 을 열로 둔 행렬 U 가 직교행렬이고 det U = 1 일 때 회전이라고 적고(p.194), 두 기저가 같은 방향인 것을 기저 바꾸기 행렬의 행렬식이 양수인 것으로 정의하며 표준기저를 양의 방향으로 둔다(6.2, p.194). (2)와 (5)의 det[x y (x × y)] > 0 은 이 정의로 x, y, x × y 가 표준기저와 같은 방향이라는 뜻이다. 출처는 오른손 규칙을 방향을 정하는 규칙의 예로 든다(p.194)."
  - ref: petrunin-curves-and-surfaces
    loc: "3 Curvature, C Tangent indicatrix, Exercise 3.5, p.30, curve-curvature-new.tex:86–102; 5 Torsion, A Frenet frame, p.47, torsion-new.tex:24–29; Exercise 5.2, 5.5, p.49, torsion-new.tex:154–157, 172–181; 8 Definitions, F Local parametrizations, p.78, surfaces-def.tex:121–124; 9 First-order structure, D Differential of map, p.86, first-order.tex:216–224; F Normal vector and orientation, pp.88–89, first-order.tex:335–340; Semisolutions 5.2, p.190, sol-new.tex:717–722"
    checked: original
    note: "출처는 외적을 정의하지 않고 쓴다. Exercise 3.5(b)(p.30)는 곡률을 |γ″ × γ′|/|γ′|³ 로 적으며 '× denotes the vector product (also known as cross product)' 라고 덧붙인다(curve-curvature-new.tex:98–99). 5A(p.47)는 t ⊥ n 이므로 b = t × n 이 단위 벡터라고 하는데, 이것은 이 항목의 (4)(라그랑주 항등식)로 ⟨t, n⟩ = 0 일 때 나오는 것이다. Exercise 5.2(p.49)는 b = t × n 을 미분하라고 하고, 그 풀이(Semisolutions, p.190)는 'By the product rule' 로 b′ = t′ × n + t × n′ 을 적는데, 이것이 (7)의 (iii)이다. Exercise 5.5(p.49)는 b 와 열률을 γ′ × γ″ 로 나타내라고 한다. 8F(p.78)는 s_u, s_v 가 일차독립인 것을 'equivalently s_u × s_v ≠ 0' 이라고 바꿔 말하고, 9F(pp.88–89)는 s_u, s_v 가 일차독립이므로 vector product 가 0 이 아니고 접평면에 수직이라고 하는데, 각각 (5)와 (3)에 해당한다. 9D(p.86)는 jac s = |s_v × s_u| = √(⟨s_u, s_u⟩⟨s_v, s_v⟩ − ⟨s_u, s_v⟩²) 를 적는데, 근호 안이 (4)의 오른쪽과 같은 식이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 증명의 첨자 오식과 메모의 위치 셋을 고치고 Petrunin 겹침을 보완"
updated: 2026-12-16
---

:::statement
[[real-function-space|실숫값 함수의 공간]]의 $\mathbb{R}^3$에 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. $x \in \mathbb{R}^3$의 $k$에서의 값을 $x_k$로 쓰고, $x = (x_1, x_2, x_3)$로도 쓴다. $e_1$, $e_2$, $e_3$은 [[standard-basis|표준기저]]이다. 행렬, 그 열, $M_{3 \times 3}$, $I_3$은 [[matrix|행렬]]의 것이고, 행렬과 벡터의 곱 $Qx$는 [[matrix-vector-product|행렬과 벡터의 곱]], 행렬의 곱은 [[matrix-product|행렬의 곱]], 전치행렬 $Q^T$는 [[transpose|전치행렬]], 행렬식 $\det$는 [[determinant|행렬식]], 직교행렬은 [[orthogonal-matrix|직교행렬]]의 것이다.

**외적.** $x$, $y \in \mathbb{R}^3$의 **외적**(cross product) $x \times y$를
$$
\begin{aligned}
x \times y = (&x_2 y_3 - x_3 y_2, \\
&x_3 y_1 - x_1 y_3, \\
&x_1 y_2 - x_2 y_1)
\end{aligned}
$$
로 정한다. 곧 $x \times y$는 $1$, $2$, $3$에서의 값이 차례로 위의 세 실수인 $\mathbb{R}^3$의 원소이다([[real-function-space|(G)]]). $(j, p, q)$가 $(1, 2, 3)$, $(2, 3, 1)$, $(3, 1, 2)$ 가운데 하나이면 $x \times y$의 $j$에서의 값은 $x_p y_q - x_q y_p$이다. **기호 $\times$는 $\mathbb{R}^3$의 두 원소 사이와, 아래 (7)처럼 같은 구간 위의 두 곡선 $I \to \mathbb{R}^3$ 사이에만 쓴다.** 집합의 곱집합 $A \times B$와는 다른 기호이다.

**열로 정한 행렬.** $u$, $v$, $w \in \mathbb{R}^3$이면 [[matrix|행렬]]의 (4)에 의해 첫째, 둘째, 셋째 열이 차례로 $u$, $v$, $w$인 $3 \times 3$ 행렬이 정확히 하나 있다. 이 행렬을 $[u \; v \; w]$로 쓴다.

다음이 성립한다. 아래에서 $x$, $y$, $z$, $x'$, $y' \in \mathbb{R}^3$이고 $\alpha$, $\beta$는 실수이다.

1. (쌍선형과 교대성)
   - (i) $(\alpha x + \beta x') \times y = \alpha(x \times y) + \beta(x' \times y)$이고 $x \times (\alpha y + \beta y') = \alpha(x \times y) + \beta(x \times y')$이다.
   - (ii) $y \times x = -(x \times y)$이고 $x \times x = 0$이다.
   - (iii) $x \times 0 = 0$이고 $0 \times y = 0$이다.
2. (행렬식) $\langle x \times y, z \rangle = \det [x \; y \; z]$이다. 또 $\langle x \times y, z \rangle = \langle y \times z, x \rangle = \langle z \times x, y \rangle$이다.
3. (직교) $\langle x \times y, x \rangle = 0$이고 $\langle x \times y, y \rangle = 0$이다.
4. (라그랑주 항등식)
   $$
   \lVert x \times y \rVert^2 = \lVert x \rVert^2 \lVert y \rVert^2 - \langle x, y \rangle^2
   $$
   이다.
5. (일차종속) $x \times y = 0$인 것은 정확히 길이 $2$인 열 $x, y$가 [[linear-independence|일차종속]]일 때이다. 길이 $2$인 열 $x, y$가 일차독립이면 $\det [x \; y \; (x \times y)] = \lVert x \times y \rVert^2 > 0$이다.
6. (직교행렬) $Q$가 $3 \times 3$ 직교행렬이면 $Qx \times Qy = (\det Q)\, Q(x \times y)$이고 $Q(x \times y) = (\det Q)(Qx \times Qy)$이다. 특히 $\det Q = 1$이면 $Q(x \times y) = Qx \times Qy$이다.
7. (곡선의 외적) $I$는 [[interval|구간]]이고, 곡선, 성분 함수, 곡선의 미분가능, 미분계수, 연속미분가능은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이며, 곡선의 연속은 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]에서 $X = I$로 둔 것이다. 실함수의 연속은 [[continuous-function]], 미분가능은 [[derivative]], "$k$번 미분가능"과 $k$계 도함수 $u^{(k)}$는 [[higher-derivative|고계 도함수]]의 것이다. 곡선 $x$, $y : I \to \mathbb{R}^3$에 대하여 $t$에서의 값이 $x(t) \times y(t)$인 곡선을 $x \times y : I \to \mathbb{R}^3$로 쓰고, $t \in I$라 하자.
   - (i) $(j, p, q)$가 $(1, 2, 3)$, $(2, 3, 1)$, $(3, 1, 2)$ 가운데 하나이면 $x \times y$의 $j$번째 성분 함수는 실함수 $x_p y_q - x_q y_p$이다.
   - (ii) $x$와 $y$가 $t$에서 연속이면 $x \times y$도 $t$에서 연속이다. 따라서 $x$와 $y$가 연속이면 $x \times y$도 연속이다.
   - (iii) $x$와 $y$가 $t$에서 미분가능하면 $x \times y$도 $t$에서 미분가능하고
     $$
     \begin{aligned}
     &(x \times y)'(t) \\
     &= x'(t) \times y(t) \\
     &\quad + x(t) \times y'(t)
     \end{aligned}
     $$
     이다.
   - (iv) $x$와 $y$가 연속미분가능하면 $x \times y$도 연속미분가능하다.
   - (v) $k$가 $0$ 이상인 정수이고 $x$, $y$의 모든 성분 함수가 $k$번 미분가능하면 $x \times y$의 모든 성분 함수도 $k$번 미분가능하다. 이에 더해 $x$, $y$의 모든 성분 함수의 $k$계 도함수가 연속함수이면 $x \times y$의 모든 성분 함수의 $k$계 도함수도 연속함수이다.
8. (표준기저) $e_1 \times e_2 = e_3$, $e_2 \times e_3 = e_1$, $e_3 \times e_1 = e_2$이고, $[e_1 \; e_2 \; e_3] = I_3$이며 $\det [e_1 \; e_2 \; e_3] = 1$이다.
:::

:::english
Give $\mathbb{R}^3$ the standard inner product $\langle \cdot, \cdot \rangle$ and its norm $\lVert \cdot \rVert$. Write $x_k$ for the value of $x \in \mathbb{R}^3$ at $k$, and also write $x = (x_1, x_2, x_3)$. $e_1$, $e_2$, $e_3$ is the standard basis. Matrices, their columns, $M_{3 \times 3}$, $I_3$, the product $Qx$, matrix products, the transpose $Q^T$, the determinant $\det$, and orthogonal matrices are as in the linear algebra course.

**Cross product.** The **cross product** $x \times y$ of $x$, $y \in \mathbb{R}^3$ is
$$
\begin{aligned}
x \times y = (&x_2 y_3 - x_3 y_2, \\
&x_3 y_1 - x_1 y_3, \\
&x_1 y_2 - x_2 y_1),
\end{aligned}
$$
that is, the element of $\mathbb{R}^3$ whose values at $1$, $2$, $3$ are the three real numbers above. If $(j, p, q)$ is one of $(1, 2, 3)$, $(2, 3, 1)$, $(3, 1, 2)$, then the value of $x \times y$ at $j$ is $x_p y_q - x_q y_p$. **The symbol $\times$ is used only between two elements of $\mathbb{R}^3$ and, as in (7) below, between two curves $I \to \mathbb{R}^3$ on the same interval.** It is a different symbol from the Cartesian product $A \times B$ of sets.

**Matrix given by columns.** For $u$, $v$, $w \in \mathbb{R}^3$ there is exactly one $3 \times 3$ matrix whose first, second, and third columns are $u$, $v$, $w$; we write it $[u \; v \; w]$.

The following hold, where $x$, $y$, $z$, $x'$, $y' \in \mathbb{R}^3$ and $\alpha$, $\beta$ are real numbers.

1. (Bilinearity and alternation)
   - (i) $(\alpha x + \beta x') \times y = \alpha(x \times y) + \beta(x' \times y)$ and $x \times (\alpha y + \beta y') = \alpha(x \times y) + \beta(x \times y')$.
   - (ii) $y \times x = -(x \times y)$ and $x \times x = 0$.
   - (iii) $x \times 0 = 0$ and $0 \times y = 0$.
2. (Determinant) $\langle x \times y, z \rangle = \det [x \; y \; z]$. Moreover $\langle x \times y, z \rangle = \langle y \times z, x \rangle = \langle z \times x, y \rangle$.
3. (Orthogonality) $\langle x \times y, x \rangle = 0$ and $\langle x \times y, y \rangle = 0$.
4. (Lagrange identity)
   $$
   \lVert x \times y \rVert^2 = \lVert x \rVert^2 \lVert y \rVert^2 - \langle x, y \rangle^2.
   $$
5. (Linear dependence) $x \times y = 0$ exactly when the list $x, y$ of length $2$ is linearly dependent. If the list $x, y$ is linearly independent, then $\det [x \; y \; (x \times y)] = \lVert x \times y \rVert^2 > 0$.
6. (Orthogonal matrices) If $Q$ is a $3 \times 3$ orthogonal matrix, then $Qx \times Qy = (\det Q)\, Q(x \times y)$ and $Q(x \times y) = (\det Q)(Qx \times Qy)$. In particular, if $\det Q = 1$ then $Q(x \times y) = Qx \times Qy$.
7. (Cross product of curves) Let $I$ be an interval; curves, component functions, differentiability and derivatives of curves, and continuous differentiability are as in the multivariable analysis course, and continuity of a curve is continuity of a map $I \to \mathbb{R}^3$. Continuity of real functions, differentiability, "$k$ times differentiable" and the $k$th derivative $u^{(k)}$ are as in the analysis course. For curves $x$, $y : I \to \mathbb{R}^3$, write $x \times y : I \to \mathbb{R}^3$ for the curve whose value at $t$ is $x(t) \times y(t)$, and let $t \in I$.
   - (i) If $(j, p, q)$ is one of $(1, 2, 3)$, $(2, 3, 1)$, $(3, 1, 2)$, then the $j$th component function of $x \times y$ is the real function $x_p y_q - x_q y_p$.
   - (ii) If $x$ and $y$ are continuous at $t$, so is $x \times y$. Hence if $x$ and $y$ are continuous, so is $x \times y$.
   - (iii) If $x$ and $y$ are differentiable at $t$, then $x \times y$ is differentiable at $t$ and
     $$
     \begin{aligned}
     &(x \times y)'(t) \\
     &= x'(t) \times y(t) \\
     &\quad + x(t) \times y'(t).
     \end{aligned}
     $$
   - (iv) If $x$ and $y$ are continuously differentiable, so is $x \times y$.
   - (v) If $k$ is an integer with $k \ge 0$ and all component functions of $x$ and $y$ are $k$ times differentiable, then all component functions of $x \times y$ are $k$ times differentiable. If moreover the $k$th derivatives of all component functions of $x$ and $y$ are continuous functions, then so are the $k$th derivatives of all component functions of $x \times y$.
8. (Standard basis) $e_1 \times e_2 = e_3$, $e_2 \times e_3 = e_1$, $e_3 \times e_1 = e_2$; moreover $[e_1 \; e_2 \; e_3] = I_3$ and $\det [e_1 \; e_2 \; e_3] = 1$.
:::

## 직관

오른손의 엄지, 검지, 중지를 서로 직각으로 펴 봅시다. 검지를 $x$, 중지를 $y$ 쪽으로 두면 엄지가 $x \times y$ 쪽을 가리킵니다. 이 비유가 수학의 정의와 맞아떨어지는 곳은 두 군데입니다. 엄지가 검지와 중지에 모두 직각이라는 것이 (3)이고, 검지·중지·엄지의 순서가 표준기저 $e_1, e_2, e_3$과 같은 "방향"이라는 것이 (5)의 $\det [x \; y \; (x \times y)] > 0$입니다. 표준기저 자신에서는 (8)의 $e_1 \times e_2 = e_3$이 됩니다. 손가락은 늘 길이를 갖지만, 외적은 $x$와 $y$가 한 직선 위에 있으면(한쪽이 영벡터인 경우도 포함해) $0$이 되어 가리키는 쪽이 없습니다((5)). 이 점에서는 비유가 맞지 않습니다.

라그랑주 항등식 (4)의 오른쪽은 $\lVert x \rVert^2 \lVert y \rVert^2$에서 $\langle x, y \rangle^2$을 뺀 것이므로, 코시–슈바르츠 부등식이 등식에서 얼마나 떨어져 있는지를 잽니다. 그래서 $x \times y$의 길이는 $x$와 $y$가 한 직선에서 얼마나 벗어나 있는지를 재고, $x$와 $y$가 만드는 평행사변형의 넓이로 읽을 수 있습니다(이 사이트는 공간 안의 평행사변형의 넓이를 따로 정의하지 않으므로 여기서는 비유입니다).

(6)은 외적이 좌표를 돌려도 함께 돌아간다는 것입니다. 행렬식이 $1$인 직교행렬로 $x$와 $y$를 옮기면 외적도 같은 행렬로 옮겨집니다. 행렬식이 $-1$인 직교행렬, 곧 거울에 비춘 것으로 옮기면 외적은 거울상에서 부호가 한 번 더 바뀝니다. 오른손을 거울에 비추면 왼손이 되는 것과 같습니다.

## 성질의 증명

:::proof
"행렬식의 전치 (n)"은 [[determinant-of-transpose|전치행렬의 행렬식]]의 번호이고, (K1)–(K12)는 [[real-number-arithmetic|실수의 계산 법칙]]의 것이다. $\mathbb{R}^3$의 덧셈과 스칼라배는 $k$에서의 값마다 하는 연산이고([[real-function-space|실숫값 함수의 공간]]), $\mathbb{R}^3$의 두 원소가 같은 것은 $1$, $2$, $3$에서의 값이 모두 같을 때이다(함수의 같음). 아래에서 "$(j, p, q)$"은 늘 $(1, 2, 3)$, $(2, 3, 1)$, $(3, 1, 2)$ 가운데 하나이고, 이런 $(j, p, q)$은 $j \in \{1, 2, 3\}$마다 정확히 하나 있다. 정의에 의해 $x \times y$의 $j$에서의 값은 $x_p y_q - x_q y_p$이다.

**(1).** (i) $(\alpha x + \beta x') \times y$의 $j$에서의 값은
$$
\begin{aligned}
&(\alpha x_p + \beta x'_p) y_q - (\alpha x_q + \beta x'_q) y_p \\
&= \alpha(x_p y_q - x_q y_p) + \beta(x'_p y_q - x'_q y_p)
\end{aligned}
$$
이고((K1)–(K9)), 이것은 $\alpha(x \times y) + \beta(x' \times y)$의 $j$에서의 값이다. $j$는 아무것이나 잡았으므로 두 원소는 같다. 둘째 식도 $j$에서의 값이 $x_p(\alpha y_q + \beta y'_q) - x_q(\alpha y_p + \beta y'_p) = \alpha(x_p y_q - x_q y_p) + \beta(x_p y'_q - x_q y'_p)$이므로 같다.

(ii) $y \times x$의 $j$에서의 값은 $y_p x_q - y_q x_p = -(x_p y_q - x_q y_p)$이므로 $y \times x = -(x \times y)$이다. $y = x$로 두면 $x \times x = -(x \times x)$이므로 $2(x \times x) = 0$이고, 양변에 $2^{-1}$을 곱하면 $x \times x = 0$이다.

(iii) (i)의 둘째 식에서 $\alpha = \beta = 0$으로 두면 $x \times 0 = x \times (0y + 0y) = 0(x \times y) + 0(x \times y) = 0$이다. 첫째 식에서 같은 대입을 하면 $0 \times y = 0$이다.

**(2).** $A = [x \; y \; z]$의 $(m, 1)$, $(m, 2)$, $(m, 3)$ 성분은 [[matrix|행렬]]의 (4)에 의해 차례로 $x_m$, $y_m$, $z_m$이다($m \in \{1, 2, 3\}$). [[determinant|행렬식]]의 (4)의 $3 \times 3$ 식에 넣으면
$$
\begin{aligned}
\det A ={}& x_1(y_2 z_3 - y_3 z_2) \\
&- x_2(y_1 z_3 - y_3 z_1) \\
&+ x_3(y_1 z_2 - y_2 z_1) \\
={}& x_1 y_2 z_3 - x_1 y_3 z_2 - x_2 y_1 z_3 \\
&+ x_2 y_3 z_1 + x_3 y_1 z_2 - x_3 y_2 z_1
\end{aligned}
$$
이다. 한편 [[standard-inner-product|표준내적]]의 정의에 의해
$$
\begin{aligned}
&\langle x \times y, z \rangle \\
&= (x_2 y_3 - x_3 y_2) z_1 \\
&\quad + (x_3 y_1 - x_1 y_3) z_2 \\
&\quad + (x_1 y_2 - x_2 y_1) z_3 \\
&= x_2 y_3 z_1 - x_3 y_2 z_1 + x_3 y_1 z_2 \\
&\quad - x_1 y_3 z_2 + x_1 y_2 z_3 - x_2 y_1 z_3
\end{aligned}
$$
이고, 두 식의 여섯 항은 같은 항들이다. 따라서 $\langle x \times y, z \rangle = \det [x \; y \; z]$이다.

뒤 문장: 행렬식의 전치 (6)으로 $[x \; y \; z]$의 첫째와 둘째 열을 맞바꾸면 $\det [y \; x \; z] = -\det [x \; y \; z]$이고, 다시 둘째와 셋째 열을 맞바꾸면 $\det [y \; z \; x] = -\det [y \; x \; z] = \det [x \; y \; z]$이다. 앞 문장에 의해 $\langle y \times z, x \rangle = \det [y \; z \; x] = \langle x \times y, z \rangle$이다. 같은 식으로 첫째와 셋째 열을 맞바꾸고 다시 둘째와 셋째 열을 맞바꾸면 $\det [z \; x \; y] = \det [x \; y \; z]$이므로 $\langle z \times x, y \rangle = \langle x \times y, z \rangle$이다.

**(3).** (2)에 의해 $\langle x \times y, x \rangle = \det [x \; y \; x]$이고 이 행렬의 첫째 열과 셋째 열이 같으므로 행렬식의 전치 (4)에 의해 $0$이다. 같은 까닭으로 $\langle x \times y, y \rangle = \det [x \; y \; y] = 0$이다.

**(4).** [[norm-in-inner-product-space|노름]]의 (2)와 표준내적의 정의에 의해 왼쪽은
$$
\begin{aligned}
&\langle x \times y, x \times y \rangle \\
&= (x_2 y_3 - x_3 y_2)^2 + (x_3 y_1 - x_1 y_3)^2 \\
&\quad + (x_1 y_2 - x_2 y_1)^2
\end{aligned}
$$
이다. 세 제곱을 펼치면
$$
\begin{aligned}
&x_2^2 y_3^2 + x_3^2 y_2^2 + x_3^2 y_1^2 \\
&+ x_1^2 y_3^2 + x_1^2 y_2^2 + x_2^2 y_1^2 \\
&- 2(x_2 x_3 y_2 y_3 + x_1 x_3 y_1 y_3 \\
&\qquad + x_1 x_2 y_1 y_2)
\end{aligned}
$$
이다. 오른쪽은 노름의 (2)에 의해 $\langle x, x \rangle \langle y, y \rangle - \langle x, y \rangle^2$이다. $\langle x, x \rangle \langle y, y \rangle = (x_1^2 + x_2^2 + x_3^2)(y_1^2 + y_2^2 + y_3^2)$을 펼치면 $j$, $k \in \{1, 2, 3\}$마다 $x_j^2 y_k^2$인 아홉 항의 합이고, $j = k$인 세 항은 $x_1^2 y_1^2 + x_2^2 y_2^2 + x_3^2 y_3^2$, $j \ne k$인 여섯 항은 위의 첫 두 줄의 여섯 항이다. $\langle x, y \rangle^2 = (x_1 y_1 + x_2 y_2 + x_3 y_3)^2$을 펼치면 $x_1^2 y_1^2 + x_2^2 y_2^2 + x_3^2 y_3^2 + 2(x_1 y_1 x_2 y_2 + x_1 y_1 x_3 y_3 + x_2 y_2 x_3 y_3)$이다. 빼면 $j = k$인 세 항이 없어지고 남은 것은 위의 펼친 식과 같다.

**(5).** 노름의 (1)에 의해 $x \times y = 0$인 것은 정확히 $\lVert x \times y \rVert = 0$일 때이고, $0 \le \lVert x \times y \rVert$이므로 이것은 정확히 $\lVert x \times y \rVert^2 = 0$일 때이다. (4)와 노름의 (2)에 의해 이것은 정확히 $\langle x, x \rangle \langle y, y \rangle - \langle x, y \rangle^2 = 0$, 곧 $\langle x, y \rangle^2 = \langle x, x \rangle \langle y, y \rangle$일 때이고, [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (3)의 (i)과 (iii)이 같으므로 이것은 정확히 길이 $2$인 열 $x, y$가 일차종속일 때이다.

열 $x, y$가 일차독립이면 방금 보인 것에 의해 $x \times y \ne 0$이고 노름의 (1)에 의해 $0 < \lVert x \times y \rVert$이므로 $0 < \lVert x \times y \rVert^2$이다. (2)를 $z = x \times y$로 쓰고 노름의 (2)를 쓰면 $\det [x \; y \; (x \times y)] = \langle x \times y, x \times y \rangle = \lVert x \times y \rVert^2$이다.

**(6).** $w \in \mathbb{R}^3$이라 하자. [[matrix-product|행렬의 곱]]의 정의에 의해 $Q[x \; y \; w]$의 열은 차례로 $Qx$, $Qy$, $Qw$이므로 행렬의 (4)에 의해 $Q[x \; y \; w] = [Qx \; Qy \; Qw]$이다. (2)와 [[determinant-of-product|곱의 행렬식]]의 (1)에 의해
$$
\begin{aligned}
\langle Qx \times Qy, Qw \rangle &= \det [Qx \; Qy \; Qw] \\
&= \det Q \cdot \det [x \; y \; w] \\
&= \det Q \cdot \langle x \times y, w \rangle
\end{aligned}
$$
이다. 표준내적의 (4)에 의해 $\langle Q(x \times y), Qw \rangle = \langle x \times y, Q^T(Qw) \rangle$이고, [[matrix-product|행렬의 곱]]의 (1)과 [[orthogonal-matrix|직교행렬]]의 정의 $Q^T Q = I_3$, [[matrix-vector-product|행렬과 벡터의 곱]]의 (3)에 의해 $Q^T(Qw) = (Q^T Q)w = I_3 w = w$이다. 따라서 $d = Qx \times Qy - (\det Q)\, Q(x \times y)$로 두면 [[inner-product-space|내적과 내적공간]]의 (2)와 정의의 (ii)에 의해 $\langle d, Qw \rangle = \langle Qx \times Qy, Qw \rangle - \det Q \cdot \langle Q(x \times y), Qw \rangle$이고, 위의 두 식에 의해 모든 $w$에서 이 값은 $0$이다. $w = Q^T d$로 두면 직교행렬의 (2)의 (나)에 의해 $Qw = (QQ^T)d = I_3 d = d$이므로 $\langle d, d \rangle = 0$이고, 표준내적의 (1)에 의해 $d = 0$이다. 곧 $Qx \times Qy = (\det Q)\, Q(x \times y)$이다. 양변에 $\det Q$를 곱하면 직교행렬의 (5)에 의해 $\det Q \cdot \det Q = 1$이므로 $(\det Q)(Qx \times Qy) = Q(x \times y)$이다. $\det Q = 1$이면 이것은 $Qx \times Qy = Q(x \times y)$이다.

**(7).** (i) [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 성분 함수의 정의에 의해 $x \times y$의 $j$번째 성분 함수의 $s \in I$에서의 값은 $x(s) \times y(s)$의 $j$에서의 값 $x_p(s) y_q(s) - x_q(s) y_p(s)$이고, 이것은 실함수 $x_p y_q - x_q y_p$의 $s$에서의 값이다([[real-valued-function]]의 연산).

(ii) $x$, $y$가 $t$에서 연속이면 ℝᵐ 값 함수의 연속의 (1)에 의해 $x_p$, $x_q$, $y_p$, $y_q$은 $t$에서 연속이다. 같은 항목의 (2)에 의해 $x_p y_q$, $x_q y_p$와 값이 $-1$인 상수함수는 $t$에서 연속이고, 그 곱 $-x_q y_p$와 합 $x_p y_q - x_q y_p$도 $t$에서 연속이다. $j$는 아무것이나 잡았으므로 (i)과 같은 항목의 (1)에 의해 $x \times y$는 $t$에서 연속이다. 모든 $t$에서 그러면 연속이다.

(iii) 곡선의 미분가능의 정의에 의해 $x_p$, $x_q$, $y_p$, $y_q$은 $t$에서 미분가능하고 $x'(t)$, $y'(t)$의 $m$에서의 값은 $x_m'(t)$, $y_m'(t)$이다. [[derivative-rules|미분법]]의 (4)와 (3)에 의해 $x_p y_q - x_q y_p$는 $t$에서 미분가능하고 그 미분계수는
$$
\begin{aligned}
&x_p'(t) y_q(t) + x_p(t) y_q'(t) \\
&\quad - x_q'(t) y_p(t) - x_q(t) y_p'(t) \\
&= \bigl(x_p'(t) y_q(t) - x_q'(t) y_p(t)\bigr) \\
&\quad + \bigl(x_p(t) y_q'(t) - x_q(t) y_p'(t)\bigr)
\end{aligned}
$$
이다. 셋째 줄은 $x'(t) \times y(t)$의 $j$에서의 값이고 넷째 줄은 $x(t) \times y'(t)$의 $j$에서의 값이다. (i)에 의해 $x \times y$의 모든 성분 함수가 $t$에서 미분가능하므로 $x \times y$는 $t$에서 미분가능하고, $(x \times y)'(t)$의 $j$에서의 값은 위의 합이다. 따라서 $(x \times y)'(t) = x'(t) \times y(t) + x(t) \times y'(t)$이다.

(iv) 정의에 의해 $x$, $y$의 모든 성분 함수가 연속미분가능하다. [[continuously-differentiable|연속미분가능한 함수]]의 (3)에 의해 $x_p y_q$, $x_q y_p$와 그 차는 연속미분가능하므로, (i)에 의해 $x \times y$의 모든 성분 함수가 연속미분가능하고, 정의에 의해 $x \times y$는 연속미분가능하다.

(v) "고계 (n)"은 [[higher-derivative|고계 도함수]]의 번호이다. 먼저 $0$ 이상인 정수 $m$에 대한 다음 명제 $P(m)$을 $m$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다.

> $P(m)$: 실함수 $u$, $w : I \to \mathbb{R}$가 $m$번 미분가능하면 $uw$도 $m$번 미분가능하다. 이에 더해 $u^{(m)}$과 $w^{(m)}$이 연속함수이면 $(uw)^{(m)}$도 연속함수이다.

$m = 0$: 모든 실함수는 $0$번 미분가능하다(고계 도함수의 정의). 고계 (1)에 의해 $u^{(0)} = u$, $w^{(0)} = w$, $(uw)^{(0)} = uw$이고, $u$와 $w$가 연속함수이면 [[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (3)에 의해 $uw$는 연속함수이다.

$P(m)$을 가정하고 $u$, $w$가 $m + 1$번 미분가능하다고 하자. $m + 1 \ge 1$이므로 고계 (2)에 의해 $u$, $w$는 $1$번 미분가능하고, 고계 (1)에 의해 미분가능한 함수이다. 고계 (4)에 의해 $u'$, $w'$은 $m$번 미분가능하고, 고계 (2)에 의해 $u$, $w$도 $m$번 미분가능하다. 미분법의 (6)에 의해 $uw$는 미분가능한 함수이고 $(uw)' = u'w + uw'$이다. $P(m)$에 의해 $u'w$와 $uw'$은 $m$번 미분가능하고, 고계 (6)에 의해 그 합 $(uw)'$도 $m$번 미분가능하며 $((uw)')^{(m)} = (u'w)^{(m)} + (uw')^{(m)}$이다. 고계 (4)에 의해 $uw$는 $m + 1$번 미분가능하고 $(uw)^{(m+1)} = ((uw)')^{(m)}$이다. 이제 $u^{(m+1)}$과 $w^{(m+1)}$이 연속함수라 하자. 고계 (4)에 의해 $(u')^{(m)} = u^{(m+1)}$, $(w')^{(m)} = w^{(m+1)}$은 연속함수이고, 고계 (7)을 $n = m + 1$, $k = m$에 쓰면 $u^{(m)}$, $w^{(m)}$도 연속함수이다. $P(m)$을 쌍 $(u', w)$와 $(u, w')$에 쓰면 $(u'w)^{(m)}$과 $(uw')^{(m)}$은 연속함수이고, 연속함수의 합과 곱의 (3)에 의해 그 합 $(uw)^{(m+1)}$도 연속함수이다. 따라서 $P(m + 1)$이 성립한다.

이제 $x$, $y$의 모든 성분 함수가 $k$번 미분가능하다고 하자. $P(k)$에 의해 $x_p y_q$와 $x_q y_p$는 $k$번 미분가능하고, 고계 (6)에 의해 $(-1)(x_q y_p)$와 그 합 $x_p y_q - x_q y_p$도 $k$번 미분가능하며 $(x_p y_q - x_q y_p)^{(k)} = (x_p y_q)^{(k)} + (-1)(x_q y_p)^{(k)}$이다. 이에 더해 $x$, $y$의 모든 성분 함수의 $k$계 도함수가 연속함수이면 $P(k)$에 의해 $(x_p y_q)^{(k)}$와 $(x_q y_p)^{(k)}$가 연속함수이고, 연속함수의 합과 곱의 (3)에 의해 위의 $k$계 도함수도 연속함수이다. (i)에 의해 $x_p y_q - x_q y_p$는 $x \times y$의 $j$번째 성분 함수이고, $j$는 아무것이나 잡았다.

**(8).** $e_1 = (1, 0, 0)$, $e_2 = (0, 1, 0)$이므로 $e_1 \times e_2 = (0 \cdot 0 - 0 \cdot 1, 0 \cdot 0 - 1 \cdot 0, 1 \cdot 1 - 0 \cdot 0) = (0, 0, 1) = e_3$이다. $e_2 \times e_3 = (1 \cdot 1 - 0 \cdot 0, 0 \cdot 0 - 0 \cdot 1, 0 \cdot 0 - 1 \cdot 0) = (1, 0, 0) = e_1$이고, $e_3 \times e_1 = (0 \cdot 0 - 1 \cdot 0, 1 \cdot 1 - 0 \cdot 0, 0 \cdot 0 - 0 \cdot 1) = (0, 1, 0) = e_2$이다. 행렬의 (6)에 의해 $I_3$의 $(m, k)$ 성분은 $m = k$일 때 $1$이고 아닐 때 $0$이므로 $I_3$의 $k$번째 열은 $e_k$이고, 행렬의 (4)에 의해 $[e_1 \; e_2 \; e_3] = I_3$이다. 행렬식의 (1)의 (iii)에 의해 $\det I_3 = 1$이다. $\blacksquare$
:::

## 예시와 반례

:::example[성분으로 계산한 외적]
$x = (1, 2, 0)$, $y = (0, 1, 3)$이면
$$
\begin{aligned}
x \times y &= (2 \cdot 3 - 0 \cdot 1,\ 0 \cdot 0 - 1 \cdot 3, \\
&\qquad 1 \cdot 1 - 2 \cdot 0) \\
&= (6, -3, 1)
\end{aligned}
$$
입니다. $\langle x \times y, x \rangle = 6 - 6 + 0 = 0$, $\langle x \times y, y \rangle = 0 - 3 + 3 = 0$이므로 (3)과 맞습니다. 또 $\lVert x \times y \rVert^2 = 36 + 9 + 1 = 46$이고 $\lVert x \rVert^2 \lVert y \rVert^2 - \langle x, y \rangle^2 = 5 \cdot 10 - 2^2 = 46$이므로 (4)와 맞습니다.
:::

:::example[행렬식이 1 인 직교행렬로 옮긴 외적]
열이 차례로 $e_2$, $e_3$, $e_1$인 행렬 $Q = [e_2 \; e_3 \; e_1]$을 봅시다. [[standard-inner-product|표준내적]]의 (2)에 의해 서로 다른 두 열의 내적은 $0$이고 각 열과 자기 자신의 내적은 $1$이므로 열 $e_2, e_3, e_1$은 정규직교 열이고, [[orthogonal-matrix|직교행렬]]의 (2)의 (라)에 의해 $Q$는 직교행렬입니다. 또 (8)과 (2)에 의해 $\det Q = \langle e_2 \times e_3, e_1 \rangle = \langle e_1, e_1 \rangle = 1$입니다. [[matrix-vector-product|행렬과 벡터의 곱]]의 (3)에 의해 $Qe_1 = e_2$, $Qe_2 = e_3$, $Qe_3 = e_1$이므로 $Qe_1 \times Qe_2 = e_2 \times e_3 = e_1 = Qe_3 = Q(e_1 \times e_2)$입니다. (6)의 마지막 문장과 맞습니다.
:::

:::counterexample[괄호를 바꾼 두 외적]
외적은 결합법칙을 따르지 않습니다. (1)의 (ii)에 의해 $(e_1 \times e_1) \times e_2 = 0 \times e_2 = 0$입니다. 한편 (8)과 (1)의 (ii)에 의해 $e_1 \times (e_1 \times e_2) = e_1 \times e_3 = -(e_3 \times e_1) = -e_2$입니다. 두 값이 다릅니다.
:::

:::counterexample[행렬식이 −1 인 직교행렬에서 어긋나는 등식]
$Q$를 대각성분이 차례로 $1$, $1$, $-1$이고 나머지 성분이 $0$인 $3 \times 3$ 행렬이라 합시다. $Q$의 열은 차례로 $e_1$, $e_2$, $-e_3$이고, 표준내적의 정의대로 성분으로 계산하면 서로 다른 두 열의 내적은 $0$, 각 열과 자기 자신의 내적은 $1$이므로 직교행렬의 (2)의 (라)에 의해 $Q$는 직교행렬입니다. 또 (2)와 (8)에 의해 $\det Q = \langle e_1 \times e_2, -e_3 \rangle = -1$입니다. $Qe_1 = e_1$, $Qe_2 = e_2$이므로 $Qe_1 \times Qe_2 = e_1 \times e_2 = e_3$이지만 $Q(e_1 \times e_2) = Qe_3 = -e_3$입니다. 그래서 (6)의 마지막 문장에서 $\det Q = 1$이라는 가정을 뺄 수 없습니다. 이때도 (6)의 등식 $Q(x \times y) = (\det Q)(Qx \times Qy) = -e_3$은 맞습니다.
:::

## 확인 질문

:::check[$(1, 0, 1) \times (0, 1, 1)$은 무엇인가?]
정의에 넣으면 $(0 \cdot 1 - 1 \cdot 1,\ 1 \cdot 0 - 1 \cdot 1,\ 1 \cdot 1 - 0 \cdot 0) = (-1, -1, 1)$입니다. 두 벡터와의 내적이 $-1 + 0 + 1 = 0$, $0 - 1 + 1 = 0$이므로 (3)과 맞고, 길이의 제곱 $3$은 $2 \cdot 2 - 1^2$과 같으므로 (4)와 맞습니다.
:::

:::check[$x \ne 0$이고 $x \times y = 0$이면 $y$는 $x$의 실수배인가?]
그렇습니다. (5)에 의해 열 $x, y$는 일차종속이므로 둘 다 $0$은 아닌 실수 $a$, $b$가 있어 $ax + by = 0$입니다. $b = 0$이면 $a \ne 0$이고 $ax = 0$이므로 $x = 0$이 되어 가정과 어긋납니다. 따라서 $b \ne 0$이고 $y = (-b^{-1}a)x$입니다.
:::
