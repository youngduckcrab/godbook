---
title: ℝⁿ 의 강체 운동
title_en: Rigid Motions of ℝⁿ
aliases: [강체 운동, 고유 강체 운동, rigid motion, proper rigid motion, orientation-preserving isometry]
kind: definition
field: differential-geometry
msc: ["53A04", "15A04"]
level: undergrad
summary: "n × n 직교행렬 Q 와 c ∈ ℝⁿ 으로 f(x) = Qx + c 꼴인 함수 f : ℝⁿ → ℝⁿ 을 강체 운동이라 하고, det Q = 1 이면 고유 강체 운동이라 한다. Q 와 c 는 f 로 정해지고, 강체 운동은 정확히 ℝⁿ 의 등거리 사상이다. 강체 운동의 합성과 역함수는 강체 운동이고, 행렬식이 1 인 직교행렬 전체는 곱과 역행렬에 닫혀 있다. 곡선 γ 를 강체 운동으로 옮긴 곡선의 j계 도함수는 Qγ^{(j)} 이고, 정칙 곡선은 정칙 곡선으로 옮겨지며 속력은 같고 단위 접벡터는 Q𝐭_γ 이다."
requires: [real-number-arithmetic, cosine-and-sine, function, function-composition, inverse-function, injective-surjective-bijective, interval, real-function-space, matrix, matrix-vector-product, matrix-product, matrix-product-properties, transpose, linear-map, matrix-of-a-linear-map, determinant, determinant-of-product, determinant-of-transpose, standard-inner-product, norm-in-inner-product-space, orthogonal-map, orthogonal-matrix, isometry-of-inner-product-space, curves-and-mean-value-inequality, k-times-continuously-differentiable-curve, regular-curve]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "5장 7절 Rigid motions in Rn, p.151–153; 6장 6절 Orientation, 6.1 Motivation, p.193–194; 5장 6절 Isometries and unitary operators. Unitary and orthogonal matrices, p.148; 1장 8절 Application to computer graphics, p.33"
    checked: original
    note: "출처 5장 7절(p.151)은 내적공간 V 에서 모든 x, y 에 대해 ‖f(x) − f(y)‖ = ‖x − y‖ 인 변환 f : V → V 를 rigid motion 이라 하고, f 가 선형이라고 가정하지 않는다고 적으며, 유니터리 변환과 평행이동을 예로 든다. Theorem 7.1(p.152)은 실내적공간에서 T(x) := f(x) − f(0) 이 직교변환이라고 진술하고, Lemma 7.2 와 함께 p.153 까지 증명한다. 출처의 rigid motion 은 이 사이트의 등거리 사상과 같은 정의이고, 이 항목은 ℝⁿ 에서 그것을 Qx + c 꼴로 정의한 뒤 (2)에서 두 말이 같음을 보인다. 출처 6장 6.1(p.193–194)은 정규직교 기저 v₁, v₂, v₃ 을 열로 하는 직교행렬 U 가 회전(rotation)인 것은 정확히 det U = 1 일 때라고 적는다. 이 항목의 '고유 강체 운동'은 det Q = 1 인 Q 로 정한 것이다. 예시 '평면의 회전과 대칭'의 R 은 출처 5장 6절(p.148)이 열이 정규직교여서 직교행렬이라고 보이는 회전행렬과 같고, S 는 출처 1장(p.33)이 x 축에 대한 대칭(reflection through x-axis)으로 드는 행렬과 같다. 반례 '거리를 지키지 않는 일차 함수'의 행렬 (2 0; 0 1/2) 은 출처 같은 쪽의 축마다 늘이는 행렬 (a 0; 0 b) 에서 a = 2, b = 1/2 인 것이고, 같은 반례의 f(x) = 2x 는 n = 2 일 때 출처가 같은 쪽에서 a = b 이면 균등한 늘이기(uniform scaling)라고 하는 경우의 a = b = 2 이다."
  - ref: petrunin-curves-and-surfaces
    loc: "5 Torsion, F Fundamental theorem of space curves, Theorem 5.14, p.51, torsion-new.tex:300; 6 Signed curvature, B Fundamental theorem of plane curves, Theorem 6.2, p.55, plane-curves.tex:106; Appendix, Metric spaces, Isometries, p.176, prelim.tex:99–110; Exercise A.3, p.176, prelim.tex:112–115"
    checked: original
    note: "출처 부록의 Isometries(p.176)는 거리를 지키는 사상을 distance-preserving 이라 하고, 전단사인 distance-preserving 사상을 isometry 라 한다. 출처 Theorem 5.14 와 Theorem 6.2 는 곡선이 곡률과 열률(또는 부호 곡률)로 'orientation-preserving isometry of the space(plane)' 를 빼면 하나로 정해진다고 진술한다. 출처에서 orientation-preserving isometry 라는 말은 이 두 정리의 진술에 나오고, 그 뜻을 정하는 정의는 출처에 따로 없다. 이 항목은 그 자리에 쓸 이름으로 고유 강체 운동을 det Q = 1 로 정한다. 출처 Exercise A.3(p.176)은 distance-preserving 사상이 단사임을 보이라는 연습문제이고, (3)에서 f 가 전단사라는 것 가운데 단사인 부분과 같은 발상이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 경계 경우(k = 2, b = 0)에서 거짓이던 설명 문장 8건과 근거 없던 미분가능성 문장 5곳을 고치고 requires 둘을 보완"
updated: 2026-12-16
---

:::statement
$n$은 자연수이고, $\mathbb{R}^n$과 그 원소는 [[real-function-space|실숫값 함수의 공간]]의 것이며, $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 행렬은 [[matrix|행렬]], 행렬과 벡터의 곱 $Qx$와 선형사상 $T_Q$는 [[matrix-vector-product|행렬과 벡터의 곱]], 행렬의 곱은 [[matrix-product|행렬의 곱]], 전치행렬 $Q^T$는 [[transpose|전치행렬]], 단위행렬 $I_n$과 직교행렬은 [[orthogonal-matrix|직교행렬]], $\det$는 [[determinant|행렬식]]의 것이다. 등거리 사상은 [[isometry-of-inner-product-space|내적공간의 등거리 사상]]의 것이다.

**강체 운동.** 함수 $f : \mathbb{R}^n \to \mathbb{R}^n$에 대하여 $n \times n$ 직교행렬 $Q$와 $c \in \mathbb{R}^n$이 있어 모든 $x \in \mathbb{R}^n$에서
$$
f(x) = Qx + c
$$
일 때 $f$를 $\mathbb{R}^n$의 **강체 운동**(rigid motion)이라 한다. 아래 (1)에 의해 $Q$와 $c$는 $f$로 정해지고, 이 $Q$를 $f$의 **직교행렬 부분**이라 한다. [[orthogonal-matrix|직교행렬]]의 (5)에 의해 $\det Q$는 $1$이거나 $-1$이다. $\det Q = 1$인 강체 운동을 **고유 강체 운동**(proper rigid motion)이라 한다.

다음이 성립한다.

1. (유일성) $Q$, $Q'$이 $n \times n$ 행렬이고 $c$, $c' \in \mathbb{R}^n$이며 모든 $x \in \mathbb{R}^n$에서 $Qx + c = Q'x + c'$이면 $c = c'$이고 $Q = Q'$이다. 특히 강체 운동 $f$에서 $c = f(0_{\mathbb{R}^n})$이다.
2. (등거리 사상) 함수 $f : \mathbb{R}^n \to \mathbb{R}^n$이 강체 운동인 것은 정확히 $f$가 등거리 사상일 때, 곧 모든 $x$, $y \in \mathbb{R}^n$에서 $\lVert f(x) - f(y) \rVert = \lVert x - y \rVert$일 때이다.
3. (거리, 내적, 전단사) $f$가 직교행렬 부분이 $Q$인 강체 운동이고 $f(x) = Qx + c$이면, 모든 $x$, $y \in \mathbb{R}^n$에서 $\lVert f(x) - f(y) \rVert = \lVert x - y \rVert$, $\langle Qx, Qy \rangle = \langle x, y \rangle$, $\lVert Qx \rVert = \lVert x \rVert$이다. $f$는 [[injective-surjective-bijective|전단사]]이고 역함수는 $f^{-1}(y) = Q^T y - Q^T c$이다.
4. (합성과 역함수) $f$, $g : \mathbb{R}^n \to \mathbb{R}^n$이 강체 운동이고 모든 $x$에서 $f(x) = Q_1 x + c_1$, $g(x) = Q_2 x + c_2$라 하자.
   - (i) 합성 $g \circ f$는 강체 운동이고 모든 $x$에서 $(g \circ f)(x) = (Q_2 Q_1)x + (Q_2 c_1 + c_2)$이며, $\det(Q_2 Q_1) = \det Q_2 \cdot \det Q_1$이다. $g \circ f$가 고유 강체 운동인 것은 정확히 $f$와 $g$가 둘 다 고유 강체 운동이거나 둘 다 고유 강체 운동이 아닐 때이다.
   - (ii) 역함수 $f^{-1}$는 직교행렬 부분이 $Q_1^T$인 강체 운동이고 $\det Q_1^T = \det Q_1$이다. $f^{-1}$이 고유 강체 운동인 것은 정확히 $f$가 고유 강체 운동일 때이다.
   - (iii) 항등함수 $\mathbb{R}^n \to \mathbb{R}^n$은 $Q = I_n$, $c = 0_{\mathbb{R}^n}$인 고유 강체 운동이다.
   - (iv) 행렬식이 $1$인 $n \times n$ 직교행렬 전체의 집합은 $I_n$을 원소로 갖고, $Q_1$, $Q_2$가 그 원소이면 $Q_2 Q_1$과 $Q_1^{-1} = Q_1^T$도 그 원소이다.
5. (예)
   - (i) $c \in \mathbb{R}^n$이면 평행이동, 곧 $x$에서의 값이 $x + c$인 함수는 고유 강체 운동이다. $Q$가 $n \times n$ 직교행렬이면 $x$에서의 값이 $Qx$인 함수는 강체 운동이다.
   - (ii) $x$에서의 값이 $-x$인 함수는 직교행렬 부분이 $-I_n$인 강체 운동이고 $\det(-I_n) = (-1)^n$이다. 곧 이 함수가 고유 강체 운동인 것은 정확히 $n$이 짝수일 때이다.
   - (iii) $n = 1$이면 $f : \mathbb{R}^1 \to \mathbb{R}^1$이 강체 운동인 것은 정확히 어떤 $c \in \mathbb{R}^1$에 대하여 모든 $x$에서 $f(x) = x + c$이거나 모든 $x$에서 $f(x) = -x + c$일 때이고, 고유 강체 운동인 것은 정확히 앞의 꼴일 때이다.
6. (곡선을 옮기기) $I$가 [[interval|구간]]이고 $k$가 $0$ 이상인 정수이며 $\gamma : I \to \mathbb{R}^n$이 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]이라 하자. $f$가 강체 운동이고 $f(x) = Qx + c$일 때, 곡선 $f \circ \gamma : I \to \mathbb{R}^n$, 곧 $t$에서의 값이 $Q\gamma(t) + c$인 곡선을 $Q\gamma + c$로도 쓴다.
   - (i) $f \circ \gamma$는 $k$번 연속미분가능하고, $1 \le j \le k$인 모든 정수 $j$와 모든 $t \in I$에서 $(f \circ \gamma)^{(j)}(t) = Q\gamma^{(j)}(t)$이다.
   - (ii) $1 \le k$이고 $\gamma$가 정칙 곡선이면 $f \circ \gamma$는 $k$번 연속미분가능한 [[regular-curve|정칙 곡선]]이고, 모든 $t \in I$에서 $\lVert (f \circ \gamma)'(t) \rVert = \lVert \gamma'(t) \rVert$, $\mathbf{t}_{f \circ \gamma}(t) = Q\,\mathbf{t}_\gamma(t)$이다.
   - (iii) $2 \le k$이고 $\gamma$가 정칙 곡선이면 모든 $t \in I$에서 $\mathbf{t}_{f \circ \gamma}'(t) = Q\,\mathbf{t}_\gamma'(t)$이다.
:::

:::english
A map $f : \mathbb{R}^n \to \mathbb{R}^n$ is a **rigid motion** if $f(x) = Qx + c$ for some $n \times n$ orthogonal matrix $Q$ and $c \in \mathbb{R}^n$; $Q$ and $c$ are determined by $f$, $Q$ is the **orthogonal part** of $f$, and $f$ is a **proper rigid motion** if $\det Q = 1$.

1. (Uniqueness) $Qx + c = Q'x + c'$ for all $x$ forces $Q = Q'$ and $c = c'$; in particular $c = f(0)$.
2. (Isometries) The rigid motions of $\mathbb{R}^n$ are exactly the distance-preserving maps $\mathbb{R}^n \to \mathbb{R}^n$.
3. Rigid motions preserve distances, $Q$ preserves inner products and norms, and $f$ is bijective with $f^{-1}(y) = Q^T y - Q^T c$.
4. (Composition and inverse) $(g \circ f)(x) = Q_2 Q_1 x + (Q_2 c_1 + c_2)$ with $\det(Q_2 Q_1) = \det Q_2 \det Q_1$; $f^{-1}$ has orthogonal part $Q_1^T$ with the same determinant; the identity is proper; orthogonal matrices of determinant $1$ are closed under products and inverses.
5. (Examples) Translations are proper; $-x$ is proper exactly for even $n$; for $n = 1$ the rigid motions are $x + c$ and $-x + c$.
6. (Moving curves) If $\gamma$ is $k$ times continuously differentiable, so is $f \circ \gamma = Q\gamma + c$, with $(f \circ \gamma)^{(j)} = Q\gamma^{(j)}$ for $1 \le j \le k$. Regular curves go to regular curves with the same speed, $\mathbf{t}_{f \circ \gamma} = Q\mathbf{t}_\gamma$ and, for $k \ge 2$, $\mathbf{t}_{f \circ \gamma}' = Q\mathbf{t}_\gamma'$.
:::

## 직관

강체 운동은 공간을 휘거나 늘이지 않고 통째로 옮기는 것입니다. 돌리거나 뒤집는 부분 $Q$와 밀어 옮기는 부분 $c$로 이루어지고, 두 점 사이의 거리는 바뀌지 않습니다((2)). 거꾸로 거리를 지키는 함수는 모두 이 꼴이라는 것이 선형대수의 등거리 사상의 분해입니다.

고유 강체 운동은 그 가운데 거울에 비추는 것이 섞이지 않은 것입니다. $\mathbb{R}^2$에서 $x$에서의 값이 $(x_1, -x_2)$인 대칭은 직교행렬 부분의 행렬식이 $-1$이어서 고유하지 않습니다. 곡선을 강체 운동으로 옮기면 곡선의 도함수는 모두 $Q$만큼 돌아가고 평행이동 $c$는 도함수에 나타나지 않습니다((6)). 그래서 속력과 곡률처럼 길이로 잰 양은 바뀌지 않습니다. 뒤집기를 허락하면 바뀌는 양(공간 곡선이 감기는 방향 따위)도 있어서, 곡선을 곡률과 같은 양으로 구별할 때는 고유한 것과 아닌 것을 나누어 둡니다.

## 증명

:::idea
(1)은 $x = 0_{\mathbb{R}^n}$을 넣어 $c$를 얻고 행렬과 벡터의 곱의 (5)로 $Q$를 얻는다. (2)는 [[isometry-of-inner-product-space|내적공간의 등거리 사상]]의 (3)과 [[orthogonal-matrix|직교행렬]]의 (2)의 (사)를 잇는다. (4)는 대입해 계산하고 행렬식의 곱셈성을 쓴다. (6)은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (2)의 "$T\gamma + w$" 꼴을 $T = T_Q$에 쓰고 $j$에 대한 귀납으로 고계 도함수를 얻는다.
:::

:::proof
"곡선 (n)"은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 번호이고, "직교 (n)"은 [[orthogonal-matrix|직교행렬]]의 번호이며, "등거리 (n)"은 [[isometry-of-inner-product-space|내적공간의 등거리 사상]]의 번호이다. [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)에 의해 $n \times n$ 행렬 $A$마다 $T_A : \mathbb{R}^n \to \mathbb{R}^n$, $T_A x = Ax$는 선형사상이다. 특히 $A(x + y) = Ax + Ay$, $A(\alpha x) = \alpha Ax$이고 $A0_{\mathbb{R}^n} = 0_{\mathbb{R}^n}$이다.

**(1).** $x = 0_{\mathbb{R}^n}$을 넣으면 $Q0_{\mathbb{R}^n} = Q'0_{\mathbb{R}^n} = 0_{\mathbb{R}^n}$이므로 $c = c'$이다. 그러면 모든 $x$에서 $Qx = Q'x$이고, [[matrix-vector-product|행렬과 벡터의 곱]]의 (5)에 의해 $Q = Q'$이다. 강체 운동 $f(x) = Qx + c$에 $x = 0_{\mathbb{R}^n}$을 넣으면 $f(0_{\mathbb{R}^n}) = c$이다.

**(2).** $f(x) = Qx + c$가 강체 운동이면 직교 (2)의 (가)와 (사)에 의해 $T_Q$는 [[orthogonal-map|직교사상]]이고, 등거리 (3)의 뒷부분(직교사상 $S = T_Q$와 $a = c$)에 의해 $f$는 등거리 사상이다. 거꾸로 $f$가 등거리 사상이면 등거리 (3)에 의해 직교사상 $T : \mathbb{R}^n \to \mathbb{R}^n$이 있어 모든 $x$에서 $f(x) = Tx + f(0_{\mathbb{R}^n})$이다. $Q = [T]$를 [[matrix-of-a-linear-map|선형사상의 행렬]]로 두면 그 항목의 (1)에 의해 $T = T_Q$이므로 $Tx = Qx$이고, $T_Q$가 직교사상이므로 직교 (2)의 (사)에서 (가)로 $Q$는 직교행렬이다. $c = f(0_{\mathbb{R}^n})$으로 두면 $f(x) = Qx + c$이다.

**(3).** 거리는 (2)이다. $T_Q$가 직교사상이라는 것(직교 (2)의 (사))이 $\langle Qx, Qy \rangle = \langle x, y \rangle$이고, 직교 (2)의 (아)가 $\lVert Qx \rVert = \lVert x \rVert$이다. $h(y) = Q^T y - Q^T c$로 정한 $h : \mathbb{R}^n \to \mathbb{R}^n$을 생각하자. 직교 (2)의 (가), (나)에 의해 $Q^T Q = QQ^T = I_n$이고, [[matrix-product|행렬의 곱]]의 (1)과 [[matrix-vector-product|행렬과 벡터의 곱]]의 (3)에 의해 $Q^T(Qx) = (Q^T Q)x = I_n x = x$, $Q(Q^T y) = y$이다. 따라서
$$
\begin{aligned}
h(f(x)) &= Q^T(Qx + c) - Q^T c = x, \\
f(h(y)) &= Q(Q^T y - Q^T c) + c = y
\end{aligned}
$$
이고, [[inverse-function|역함수]]의 성질에 의해 $f$는 전단사이며 $f^{-1} = h$이다.

**(4).** (i) $(g \circ f)(x) = Q_2(Q_1 x + c_1) + c_2 = Q_2(Q_1 x) + Q_2 c_1 + c_2$이고, [[matrix-product|행렬의 곱]]의 (1)에 의해 $Q_2(Q_1 x) = (Q_2 Q_1)x$이다. 직교 (4)에 의해 $Q_2 Q_1$은 직교행렬이므로 $g \circ f$는 강체 운동이다. [[determinant-of-product|곱의 행렬식]]의 (1)에 의해 $\det(Q_2 Q_1) = \det Q_2 \cdot \det Q_1$이다. 두 행렬식은 $1$이거나 $-1$이므로 그 곱이 $1$인 것은 정확히 둘이 같을 때이다($1 \cdot 1 = (-1)(-1) = 1$, $1 \cdot (-1) = (-1) \cdot 1 = -1$).

(ii) (3)에 의해 $f^{-1}(y) = Q_1^T y + (-Q_1^T c_1)$이고, 직교 (4)에 의해 $Q_1^T$는 직교행렬이므로 $f^{-1}$은 직교행렬 부분이 $Q_1^T$인 강체 운동이다. [[determinant-of-transpose|전치행렬의 행렬식]]의 (1)에 의해 $\det Q_1^T = \det Q_1$이다.

(iii) 직교 (7)에 의해 $I_n$은 직교행렬이고 [[matrix-vector-product|행렬과 벡터의 곱]]의 (3)에 의해 $I_n x + 0_{\mathbb{R}^n} = x$이다. [[determinant|행렬식]]의 (1)의 (iii)에 의해 $\det I_n = 1$이다.

(iv) $I_n$은 (iii)에서 보았다. $\det Q_1 = \det Q_2 = 1$이면 (i)의 계산에서 $Q_2 Q_1$은 행렬식이 $1$인 직교행렬이고, (ii)의 계산에서 $Q_1^T$도 그렇다. 직교 (2)의 (다)에 의해 $Q_1^{-1} = Q_1^T$이다.

**(5).** (i) 앞의 것은 직교행렬 부분이 $I_n$이고([[matrix-vector-product|행렬과 벡터의 곱]]의 (3)에 의해 $I_n x = x$) $\det I_n = 1$이며, 뒤의 것은 $c = 0_{\mathbb{R}^n}$인 경우이다. (ii) $-I_n = (-1)I_n$이므로 [[matrix-vector-product|행렬과 벡터의 곱]]의 (4)와 (3)에 의해 $(-I_n)x = -(I_n x) = -x$이고, 직교 (7)에 의해 $-I_n$은 직교행렬이다. [[determinant-of-product|곱의 행렬식]]의 (4)에 의해 $\det(-I_n) = (-1)^n \det I_n = (-1)^n$이고, 이것이 $1$인 것은 정확히 $n$이 짝수일 때이다. (iii) 직교 (7)에 의해 $1 \times 1$ 직교행렬은 $(1)$과 $(-1)$뿐이다. $1 \times 1$ 행렬 $(q)$와 $x \in \mathbb{R}^1$의 곱은 행렬과 벡터의 곱의 정의에 의해 $x(1)$에 유일한 열 $(q)$를 곱한 것, 곧 $qx$이다. 따라서 강체 운동은 $x + c$ 꼴이거나 $-x + c$ 꼴이고, 행렬식은 차례로 $1$, $-1$이다.

**(6).** (i) $T_Q$는 선형사상이므로 곡선 (2)의 (i)을 $T = T_Q$, $w = c$에 쓰면 $f \circ \gamma$는 $k$번 연속미분가능하다. 고계 도함수의 식은 다음 주장 $P(j)$를 $1$ 이상인 정수 $j$에 대한 귀납으로 보여 얻는다.

> $P(j)$: $m \ge j$인 모든 정수 $m$과 $m$번 연속미분가능한 모든 곡선 $\eta : I \to \mathbb{R}^n$, 모든 $w \in \mathbb{R}^n$에 대하여, $t$에서의 값이 $Q\eta(t) + w$인 곡선 $\zeta$는 모든 $t$에서 $\zeta^{(j)}(t) = Q\eta^{(j)}(t)$를 만족한다.

글자 $P$, $\eta$, $\zeta$, $m$, $w$는 이 증명 안에서만 쓴다. $P(1)$: 곡선 (2)의 (iv)에 의해 $\zeta'(t) = Q\eta'(t)$이고, 곡선 (1)의 (i)에 의해 $\zeta^{(1)} = \zeta'$, $\eta^{(1)} = \eta'$이다. $P(j)$를 가정하고 $m \ge j + 1$이라 하자. $\eta$는 $m$번 연속미분가능하므로 곡선 (1)의 (ii)에 의해 $\eta'$은 $m - 1$번 연속미분가능하고 $(\eta')^{(j)} = \eta^{(j+1)}$이다. 곡선 (2)의 (i)에 의해 $\zeta$도 $m$번 연속미분가능하므로 같은 번호에 의해 $\zeta^{(j+1)} = (\zeta')^{(j)}$이다. $P(1)$에 의해 $\zeta'$은 $t$에서의 값이 $Q\eta'(t) + 0_{\mathbb{R}^n}$인 곡선이고, $m - 1 \ge j$이므로 $P(j)$를 $\eta'$에 쓰면 $(\zeta')^{(j)}(t) = Q(\eta')^{(j)}(t) = Q\eta^{(j+1)}(t)$이다. 따라서 $P(j + 1)$이다. $P(j)$를 $m = k$, $\eta = \gamma$, $w = c$에 쓰면 (i)이다.

(ii) (i)에 의해 $(f \circ \gamma)'(t) = Q\gamma'(t)$이고 (3)에 의해 $\lVert Q\gamma'(t) \rVert = \lVert \gamma'(t) \rVert > 0$이므로 $f \circ \gamma$는 정칙 곡선이다. 단위 접벡터는 $T_Q$의 선형성에 의해
$$
\begin{aligned}
\mathbf{t}_{f \circ \gamma}(t) &= \frac{Q\gamma'(t)}{\lVert \gamma'(t) \rVert} \\
&= Q\Bigl(\frac{\gamma'(t)}{\lVert \gamma'(t) \rVert}\Bigr) = Q\,\mathbf{t}_\gamma(t)
\end{aligned}
$$
이다.

(iii) [[regular-curve|정칙 곡선과 단위 접벡터]]의 (2)의 (i)에 의해 $\mathbf{t}_\gamma$는 $1$번 이상 연속미분가능하고, (ii)에 의해 $\mathbf{t}_{f \circ \gamma}$는 $t$에서의 값이 $Q\,\mathbf{t}_\gamma(t) + 0_{\mathbb{R}^n}$인 곡선이다. 곡선 (2)의 (iv)에 의해 $\mathbf{t}_{f \circ \gamma}'(t) = Q\,\mathbf{t}_\gamma'(t)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[평면의 회전과 대칭]
$\theta$가 실수이고
$$
\begin{gathered}
R = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}, \\
S = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}
\end{gathered}
$$
이라 하자. $R^T R$의 성분은 $\cos^2\theta + \sin^2\theta = 1$과 $-\cos\theta\sin\theta + \sin\theta\cos\theta = 0$으로 계산되어 $R^T R = I_2$이고, $S^T S = I_2$이다. $\det R = \cos^2\theta + \sin^2\theta = 1$, $\det S = -1$이므로 $c \in \mathbb{R}^2$일 때 $x$에서의 값이 $Rx + c$인 함수는 고유 강체 운동이고 $Sx + c$인 함수는 고유 강체 운동이 아니다. (4)의 (i)에 의해 $S$를 두 번 하면 $S^2 = I_2$로 다시 고유해진다.
:::

:::counterexample[거리를 지키지 않는 일차 함수]
$f(x) = 2x$ ($x \in \mathbb{R}^n$)는 $\lVert f(x) - f(0_{\mathbb{R}^n}) \rVert = 2\lVert x \rVert$이므로 $x \ne 0_{\mathbb{R}^n}$에서 거리를 바꾼다. (2)에 의해 강체 운동이 아니다. 실제로 $2I_n$은 $(2I_n)^T(2I_n) = 4I_n \ne I_n$이어서 직교행렬이 아니다. 행렬식이 $1$이어도 직교행렬이 아니면 강체 운동이 아니다. 예를 들어 $\begin{pmatrix} 2 & 0 \\ 0 & 1/2 \end{pmatrix}$은 행렬식이 $1$이지만 $e_1$을 길이 $2$인 벡터로 보낸다.
:::

## 확인 질문

:::check[$n = 3$에서 값이 $-x$인 함수는 고유 강체 운동인가?]
아니다. (5)의 (ii)에 의해 $\det(-I_3) = (-1)^3 = -1$이다. $n = 2$이면 $\det(-I_2) = 1$이어서 고유 강체 운동이다.
:::

:::check[(6)의 (i)에서 $j = 0$이면 식은 어떻게 되는가?]
$(f \circ \gamma)^{(0)} = f \circ \gamma$이고 그 값은 $Q\gamma(t) + c$이다. $c \ne 0_{\mathbb{R}^n}$이면 $Q\gamma^{(0)}(t) = Q\gamma(t)$와 다르므로, 식 $(f \circ \gamma)^{(j)} = Q\gamma^{(j)}$는 $1 \le j$에서만 쓴다.
:::
