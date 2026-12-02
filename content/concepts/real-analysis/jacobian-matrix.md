---
title: 야코비 행렬
title_en: Jacobian Matrix
aliases: [야코비안 행렬, 전미분의 행렬과 편도함수, Jacobian matrix]
kind: theorem
field: real-analysis
msc: ["26B05"]
level: undergrad
summary: ℝⁿ 의 열린집합 위의 사상 f 가 점 p 에서 전미분가능하면 모든 편도함수가 있고, 전미분의 행렬 [Df(p)] 의 (k, j) 성분은 ∂ⱼfₖ(p) 이며 j번째 열은 ∂ⱼf(p) 이다. 이 행렬을 야코비 행렬이라 한다. 모든 방향의 미분계수도 있고 그 값은 Df(p)v 이며, 실숫값 함수의 벡터는 편도함수를 성분으로 갖는다. 미분가능성을 편도함수로 만든 행렬로 판정하는 꼴도 증명한다.
requires: [real-number-arithmetic, finite-sum-of-vectors, standard-basis, linear-map, matrix, matrix-vector-product, matrix-of-a-linear-map, standard-inner-product, norm-in-inner-product-space, open-ball, open-set-in-metric-space, euclidean-metric-on-rn, operator-norm, total-derivative, differentiation-rules-in-rn, chain-rule-along-a-curve, partial-derivative]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.3절 8.3.2소절 Partial derivatives, Proposition 8.3.9 와 그 뒤 문단 (p.39–40); 8.3.3소절 Gradients, curves, and directional derivatives, 방향 미분의 문단 (p.41–42); 8.3.4소절 The Jacobian, Definition 8.3.10 의 각주 (p.42); 8.3.5소절 연습문제 8.3.3 (p.43)"
    checked: original
    note: "(1), (2)는 출처 Proposition 8.3.9(p.39–40: U ⊂ ℝⁿ 이 열려 있고 f 가 p 에서 미분가능하면 모든 편도함수가 있고 f′(p) 는 (k, j) 성분이 ∂f_k/∂x_j(p) 인 행렬로 나타난다)와 같다. 출처는 차분몫과 f′(p)e_j 의 차를 미분가능성의 몫으로 누른 뒤 'Taking a limit in ℝᵐ is the same as taking the limit in each component separately' 라고 적어 성분의 극한으로 넘어간다. 이 항목은 극한을 쓰지 않고 곡선을 따른 연쇄법칙의 (3)과 편도함수 항목의 (3)으로 증명한다. 출처는 진술 안(p.40)에서 f′(p)v 를 이중 합으로 적고, p.40 의 뒤 문단에서 역이 성립하지 않는다고 적는다. (4)의 v 방향의 미분계수 ⟨a, v⟩ 는 출처 p.41–42 의 D_u f(x) = (∇f)(x)·u (‖u‖ = 1)와 같은 식이다. 이 항목은 기울기 ∇f 라는 이름과 기호를 두지 않는다. '야코비 행렬'이라는 이름은 출처 Definition 8.3.10(p.42)의 각주가 'The matrix from Proposition 8.3.9 representing f′(x) is called the Jacobian matrix' 라고 적는 것을 따랐다. 출처의 Definition 8.3.10 자체는 행렬식 J_f(x) = det f′(x) 를 정의한다. 이 항목은 기호 J_f 를 두지 않는다. 예시 '성분이 다항식 꼴인 사상의 야코비 행렬'은 출처 연습문제 8.3.3(p.43: (1 + x + xy, x) 처럼 성분이 다항식인 ℝ² → ℝ² 사상이 원점에서 미분가능함을 보이고 그 도함수를 구하라)과 같은 대상(성분이 다항식인 사상의 도함수)을 다룬다. 출처의 그 연습문제는 도함수의 정의만으로 구하라고 한다."
  - ref: trench-real-analysis
    loc: "5.3 Partial Derivatives and the Differential, Example 5.3.5, Example 5.3.6, Theorem 5.3.6, trench_real_analysis.tex:22967–23053, 23179–23202; 연습문제 5.3.18, 5.3.19, 5.3.25, tex:23891–23922, 24030–24040; 6.2 Continuity and Differentiability of Transformations, Theorem 6.2.2, Example 6.2.2, tex:27108–27217"
    checked: original
    note: "출처 Theorem 5.3.6(tex:23013)은 실숫값 함수에 대하여, 미분가능하면 편도함수가 있고 미분가능성의 정의에 나오는 상수 m_i 가 f_{x_i}(X_0) 라고 진술한다. 이 항목의 (4)가 그것이다. 출처 Theorem 6.2.2(tex:27108)는 사상에 대하여 미분가능한 것이 정확히 어떤 m × n 행렬 A 로 극한 조건이 성립할 때이고 그 A 는 편도함수의 행렬로 하나로 정해진다고 진술한다. 이 항목의 (2), (5)와 같은 내용이다. (3)의 방향 미분계수의 식은 출처 연습문제 5.3.19 (a)(tex:23907: 미분가능하면 단위벡터 Φ 방향의 미분계수가 f_{x_1}(X_0)φ_1 + ⋯ + f_{x_n}(X_0)φ_n 임을 보여라)의 것이고, (5)의 유일성은 출처 연습문제 5.3.25(tex:24030: f 가 (x₀, y₀) 에서 미분가능하고 f(x, y) − a − b(x − x₀) − c(y − y₀) 를 두 점의 거리로 나눈 것이 0 으로 가면 a = f(x₀, y₀), b = f_x(x₀, y₀), c = f_y(x₀, y₀) 임을 보여라)와 같은 발상이다. 예시 '성분이 다항식 꼴인 사상의 야코비 행렬'은 출처 Example 6.2.2(tex:27187: ℝ³ 에서 ℝ³ 으로 가는 다항식 꼴 성분의 사상의 편도함수 행렬을 한 점에서 계산한다)와 같은 발상이다. 확인 질문 '$g(x) = x_1 x_1 + x_1 x_2$로 정한 $g : \\mathbb{R}^2 \\to \\mathbb{R}$의 $p = (2, -1)$에서의 벡터와 $v = (1, -1)$ 방향의 미분계수는?'은 출처 Example 5.3.5, 5.3.6(tex:22967, 23179: x² + 2xy 가 미분가능하고 m_1 = f_x(x_0, y_0), m_2 = f_y(x_0, y_0) 이며 (1, 2) 에서 6 dx + 2 dy 이다)과 같은 종류의 계산이고, 출처 연습문제 5.3.18(tex:23891: 주어진 함수의 df 와 한 점에서의 d_{X_0}f 를 구하라)과도 같은 종류의 계산이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(출처 주장 대조, 경계 문장). 자기 검토에서 근거 없는 반례 문장·제목, ‖x‖ 의 원점에서 거짓이던 직관 문장 둘, 기호 겹침(J₁, ι)을 고쳤다."
added: 2026-12-02
---

:::statement
$m$, $n$은 자연수이다. $\mathbb{R}^n$, $\mathbb{R}^m$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고, $e_1, \dots, e_n$은 $\mathbb{R}^n$의 [[standard-basis|표준기저]]이다. 미분 조건, 미분가능, 전미분 $Df(p)$, 실숫값 함수 $g$에 대한 $ge_1$과 그 벡터([[total-derivative|전미분]]의 (5)의 (ii))는 [[total-derivative|전미분]]의 것이고, 성분 함수 $f_k$, 방향으로 미분가능, 방향의 미분계수, 편도함수 $\partial_j f(p)$와 $\partial_j f_k(p)$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이다. 행렬과 그 열, $(k, j)$ 성분은 [[matrix|행렬]]의 것이고, 선형사상의 행렬 $[T]$와 행렬 $A$로 정한 선형사상 $T_A$는 [[matrix-of-a-linear-map|선형사상의 행렬]]의 것이다. 아래에서 $U$는 $\mathbb{R}^n$의 열린집합, $p$는 $U$의 점이고 $f : U \to \mathbb{R}^m$, $g : U \to \mathbb{R}$이다.

1. (편도함수와 전미분) $f$가 $p$에서 미분가능하면 모든 $j \in \{1, \dots, n\}$에서 $\partial_j f(p)$가 있고 $\partial_j f(p) = Df(p)e_j$이다. 곧 모든 $k \in \{1, \dots, m\}$와 $j$에서 $\partial_j f_k(p)$가 있고, 그것은 $Df(p)e_j$의 $k$에서의 값이다.
2. (야코비 행렬) $f$가 $p$에서 미분가능하면 $m \times n$ 행렬 $[Df(p)]$의 $j$번째 열은 $\partial_j f(p)$이고, $(k, j)$ 성분은 $\partial_j f_k(p)$이다. 이 행렬 $[Df(p)]$를 $f$의 $p$에서의 **야코비 행렬**(Jacobian matrix)이라 한다. $f$가 $p$에서 미분가능하지 않으면 모든 편도함수가 있어도 이 이름을 쓰지 않는다.
3. (방향의 미분계수) $f$가 $p$에서 미분가능하면, 모든 $v \in \mathbb{R}^n$에서 $f$는 $p$에서 $v$ 방향으로 미분가능하고 그 미분계수는
   $$
   \begin{aligned}
   Df(p)v &= v_1 \partial_1 f(p) + \cdots \\
   &\quad + v_n \partial_n f(p)
   \end{aligned}
   $$
   이다. 오른쪽은 $j$번째 항이 $v_j \partial_j f(p)$인 $\mathbb{R}^m$의 벡터의 열의 [[finite-sum-of-vectors|합]]이다. 따라서 어떤 $v \in \mathbb{R}^n$에서 $f$가 $p$에서 $v$ 방향으로 미분가능하지 않거나, 그 미분계수가 위 오른쪽과 다르면 $f$는 $p$에서 미분가능하지 않다.
4. (실숫값 함수) $g$가 $p$에서 미분가능하고 그 벡터가 $a \in \mathbb{R}^n$이라 하자. 그러면 모든 $j$에서 $\partial_j g(p)$가 있고 $a_j = \partial_j g(p)$이다. 곧 $a = (\partial_1 g(p), \dots, \partial_n g(p))$이다. $1 \times n$ 행렬 $[D(ge_1)(p)]$의 $(1, j)$ 성분도 $\partial_j g(p)$이다. 또 모든 $v \in \mathbb{R}^n$에서 $g$는 $p$에서 $v$ 방향으로 미분가능하고 그 미분계수는 $\langle a, v \rangle = \partial_1 g(p) v_1 + \cdots + \partial_n g(p) v_n$이다.
5. (편도함수로 만든 행렬로 판정하기) $f$가 $p$에서 미분가능한 것은 정확히 다음 둘이 모두 성립할 때이다.
   - (i) 모든 $j \in \{1, \dots, n\}$에서 $\partial_j f(p)$가 있다.
   - (ii) $j$번째 열이 $\partial_j f(p)$인 $m \times n$ 행렬을 $A$라 하면 $T_A$는 $p$에서 $f$의 미분 조건을 만족한다.

   이때 $Df(p) = T_A$이고 $[Df(p)] = A$이다. 실숫값 함수 $g$가 $p$에서 미분가능한 것은 정확히 모든 $j$에서 $\partial_j g(p)$가 있고 $a = (\partial_1 g(p), \dots, \partial_n g(p))$가 [[total-derivative|전미분]]의 (5)의 (ii)의 조건을 만족할 때이다.
:::

:::english
$m$ and $n$ are natural numbers. $\mathbb{R}^n$ and $\mathbb{R}^m$ carry the standard inner product, its norm $\lVert \cdot \rVert$ and the euclidean metric, and $e_1, \dots, e_n$ is the standard basis of $\mathbb{R}^n$. The differentiability condition, differentiability, the total derivative $Df(p)$, and for a real-valued function $g$ the map $ge_1$ and its vector ((5)(ii) of the total derivative entry) are as in the total derivative entry; the component functions $f_k$, differentiability in a direction, directional derivatives, and the partial derivatives $\partial_j f(p)$ and $\partial_j f_k(p)$ are as in the entry on partial and directional derivatives. Matrices, their columns and $(k, j)$ entries are as in the entry on matrices, and the matrix $[T]$ of a linear map and the linear map $T_A$ given by a matrix $A$ are as in the entry on the matrix of a linear map. Below, $U$ is an open subset of $\mathbb{R}^n$, $p$ is a point of $U$, and $f : U \to \mathbb{R}^m$, $g : U \to \mathbb{R}$.

1. (Partial derivatives and the total derivative) If $f$ is differentiable at $p$, then $\partial_j f(p)$ exists for every $j \in \{1, \dots, n\}$ and $\partial_j f(p) = Df(p)e_j$. That is, $\partial_j f_k(p)$ exists for every $k \in \{1, \dots, m\}$ and $j$, and it is the value of $Df(p)e_j$ at $k$.
2. (Jacobian matrix) If $f$ is differentiable at $p$, then the $j$th column of the $m \times n$ matrix $[Df(p)]$ is $\partial_j f(p)$, and its $(k, j)$ entry is $\partial_j f_k(p)$. This matrix $[Df(p)]$ is called the **Jacobian matrix** of $f$ at $p$. If $f$ is not differentiable at $p$, this name is not used even when all partial derivatives exist.
3. (Directional derivatives) If $f$ is differentiable at $p$, then for every $v \in \mathbb{R}^n$, $f$ is differentiable at $p$ in the direction $v$, with directional derivative
   $$
   \begin{aligned}
   Df(p)v &= v_1 \partial_1 f(p) + \cdots \\
   &\quad + v_n \partial_n f(p).
   \end{aligned}
   $$
   The right-hand side is the sum of the sequence of vectors in $\mathbb{R}^m$ whose $j$th term is $v_j \partial_j f(p)$. Consequently, if for some $v \in \mathbb{R}^n$ the map $f$ is not differentiable at $p$ in the direction $v$, or its directional derivative differs from the right-hand side above, then $f$ is not differentiable at $p$.
4. (Real-valued functions) Suppose $g$ is differentiable at $p$ with vector $a \in \mathbb{R}^n$. Then $\partial_j g(p)$ exists for every $j$ and $a_j = \partial_j g(p)$; that is, $a = (\partial_1 g(p), \dots, \partial_n g(p))$. The $(1, j)$ entry of the $1 \times n$ matrix $[D(ge_1)(p)]$ is also $\partial_j g(p)$. Moreover, for every $v \in \mathbb{R}^n$, $g$ is differentiable at $p$ in the direction $v$, with directional derivative $\langle a, v \rangle = \partial_1 g(p) v_1 + \cdots + \partial_n g(p) v_n$.
5. (A test using the matrix of partial derivatives) $f$ is differentiable at $p$ exactly when both of the following hold.
   - (i) $\partial_j f(p)$ exists for every $j \in \{1, \dots, n\}$.
   - (ii) If $A$ is the $m \times n$ matrix whose $j$th column is $\partial_j f(p)$, then $T_A$ satisfies the differentiability condition of $f$ at $p$.

   In that case $Df(p) = T_A$ and $[Df(p)] = A$. A real-valued function $g$ is differentiable at $p$ exactly when $\partial_j g(p)$ exists for every $j$ and $a = (\partial_1 g(p), \dots, \partial_n g(p))$ satisfies the condition in (5)(ii) of the total derivative entry.
:::

## 직관

전미분 $Df(p)$는 $p$ 둘레에서 $f$를 어림하는 선형사상이고, 선형사상은 표준기저의 벡터를 어디로 보내는지만 알면 정해집니다. 한편 $p$에서 $e_j$ 쪽으로만 움직이면 $f$의 변화는 그 직선 위의 한 변수 함수의 변화이고, 그 빠르기가 편도함수 $\partial_j f(p)$입니다. 전미분이 있다면 이 직선 위에서도 어림이 맞아야 하므로 $Df(p)e_j = \partial_j f(p)$이고, 그래서 행렬 $[Df(p)]$의 열이 편도함수입니다((1), (2)).

비유로 말하면, 지도 위 한 점에서 동쪽으로 걸을 때와 북쪽으로 걸을 때 높이가 바뀌는 빠르기를 재 두면, 땅이 그 점 둘레에서 평평한 경사면처럼 생겼다는 것(미분가능)을 아는 한 다른 어느 방향의 빠르기도 두 값의 결합으로 계산됩니다((3)). 평평한 경사면이라는 가정이 전미분가능에 해당하고, 두 방향의 빠르기가 편도함수에 해당합니다.

거꾸로 편도함수가 모두 있다고 해서 경사면처럼 생겼다는 보장은 없습니다. 그래서 (5)는 편도함수로 행렬을 만든 다음, 그 행렬로 정한 선형사상이 미분 조건을 만족하는지를 따로 확인하게 합니다. (3)의 끝 문장은 그 확인이 실패하는 한 가지 모습입니다. 어느 방향의 미분계수가 편도함수의 결합과 다르면 미분가능하지 않습니다.

## 증명

:::idea
$s$에서의 값이 $p + sv$인 직선을 따라가면 곡선을 따른 연쇄법칙에 의해 그 곡선의 미분계수가 $Df(p)v$이고, 편도함수 항목에 의해 그 미분계수가 곧 $v$ 방향의 미분계수이다. $v = e_j$로 두면 편도함수가 행렬의 열임을 얻는다.
:::

:::hint
[[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (3)이 주는 $r$가 [[partial-derivative|편도함수와 방향 미분계수]]의 정의가 요구하는 조건을 만족하는지 봅니다.
:::

:::hint
행렬 $[T]$의 $j$번째 열은 $Te_j$입니다.
:::

:::proof
"전미분 (n)"은 [[total-derivative|전미분]]의 번호, "편도함수 (n)"은 [[partial-derivative|편도함수와 방향 미분계수]]의 번호, "곡선 연쇄 (n)"은 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 번호, "행렬 (n)"은 [[matrix|행렬]]의 번호, "선형사상의 행렬 (n)"은 [[matrix-of-a-linear-map|선형사상의 행렬]]의 번호이다.

**(3)의 앞 문장과 (1).** $v \in \mathbb{R}^n$이라 하자. $U$가 열린집합이므로 $B(p, \rho) \subseteq U$인 양수 $\rho$가 있고, 곡선 연쇄 (3)에 의해 $r = \rho(\lVert v \rVert + 1)^{-1}$은 양수이며 $-r < s < r$인 모든 $s$에서 $p + sv \in U$이다. 곧 이 $r$는 편도함수 항목의 정의가 요구하는 조건 "$-r < t < r$인 모든 $t$에서 $p + tv \in U$"를 만족한다. 곡선 연쇄 (3)의 (i)에 의해, $s$에서의 값이 $f(p + sv)$인 곡선 $\gamma_r : (-r, r) \to \mathbb{R}^m$은 $0$에서 미분가능하고 $\gamma_r'(0) = Df(p)v$이다. 편도함수 (3)에 의해 $f$는 $p$에서 $v$ 방향으로 미분가능하고 그 미분계수는 $\gamma_r'(0) = Df(p)v$이다.

$v = e_j$로 두면 편도함수 항목의 정의에 의해 $\partial_j f(p)$가 있고 $\partial_j f(p) = Df(p)e_j$이다. 같은 정의에 의해 $\partial_j f(p)$의 $k$에서의 값은 $\partial_j f_k(p)$이고, 이것이 있다는 것도 정의의 일부이다. 이것이 (1)이다.

**(2).** 선형사상의 행렬의 정의에 의해 $[Df(p)]$의 $j$번째 열은 $Df(p)e_j$이고, (1)에 의해 그것은 $\partial_j f(p)$이다. 행렬의 열의 정의에 의해 $(k, j)$ 성분은 $j$번째 열의 $k$에서의 값이므로 $\partial_j f_k(p)$이다.

**(3)의 식과 끝 문장.** 선형사상의 행렬 (1)에 의해 $Df(p)v = [Df(p)]v$이고, [[matrix-vector-product|행렬과 벡터의 곱]]의 정의에 의해 이것은 $j$번째 항이 $v_j$와 $[Df(p)]$의 $j$번째 열의 곱인 벡터의 열의 합이다. (2)에 의해 그 열은 $\partial_j f(p)$이므로 식이 나온다. 끝 문장은 앞 문장의 대우이다.

**(4).** $g$가 $p$에서 미분가능하다는 것은 $ge_1$이 $p$에서 미분가능하다는 뜻이고(전미분의 정의), $a$는 전미분 (5)의 (ii)의 벡터이다. $v \in \mathbb{R}^n$이라 하고 위와 같은 $\rho$와 $r = \rho(\lVert v \rVert + 1)^{-1}$를 잡는다. 곡선 연쇄 (3)의 (ii)에 의해, $s$에서의 값이 $g(p + sv)$인 실함수 $(-r, r) \to \mathbb{R}$는 $0$에서 미분가능하고 그 미분계수는 $\langle a, v \rangle$이다. 이 실함수는 편도함수 항목의 정의의 $\alpha_r$이고 $r$는 그 조건을 만족하므로, 정의에 의해 $g$는 $p$에서 $v$ 방향으로 미분가능하고 그 미분계수는 $\langle a, v \rangle$이다. 표준내적의 정의와 [[real-number-arithmetic]]의 (K1)(곱셈의 교환)에 의해 $\langle a, v \rangle = a_1 v_1 + \cdots + a_n v_n$이다.

$v = e_j$로 두면 $\partial_j g(p)$가 있고, [[standard-inner-product|표준내적]]의 (2)에 의해 $\partial_j g(p) = \langle a, e_j \rangle = a_j$이다. 전미분 (5)의 (i)에 의해 $a$는 $[D(ge_1)(p)]$의 첫째 행([[operator-norm|선형사상의 연산자 노름]]의 머리말의 $r_1$, 곧 $k$에서의 값이 $(1, k)$ 성분인 $\mathbb{R}^n$의 원소)이므로, $(1, j)$ 성분은 $a_j = \partial_j g(p)$이다. $a_j = \partial_j g(p)$를 위의 합에 넣으면 끝의 식이다.

**(5).** $f$가 $p$에서 미분가능하다고 하자. (1)에 의해 (i)이 성립한다. (2)에 의해 $[Df(p)]$와 $A$는 모든 $j$에서 $j$번째 열이 같으므로 행렬 (3)에 의해 $[Df(p)] = A$이고, 선형사상의 행렬 (1)에 의해 $Df(p) = T_{[Df(p)]} = T_A$이다. $Df(p)$는 미분 조건을 만족하므로(전미분의 정의) (ii)가 성립한다.

거꾸로 (i), (ii)가 성립하면, (i)에 의해 $j$번째 항이 $\partial_j f(p)$인 $\mathbb{R}^m$의 벡터의 열이 있고 행렬 (4)에 의해 $A$가 하나로 정해진다. [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)에 의해 $T_A \in L(\mathbb{R}^n, \mathbb{R}^m)$이므로, (ii)와 전미분의 정의에 의해 $f$는 $p$에서 미분가능하고 전미분 (1)에 의해 $Df(p) = T_A$이다. 앞 문단에 의해 $[Df(p)] = A$이다.

실숫값 함수: $g$가 $p$에서 미분가능하면 (4)에 의해 모든 $\partial_j g(p)$가 있고 그 벡터는 $(\partial_1 g(p), \dots, \partial_n g(p))$이며, 전미분 (5)의 (ii)에 의해 이 벡터가 그 조건을 만족한다. 거꾸로 모든 $\partial_j g(p)$가 있고 이 벡터가 그 조건을 만족하면 전미분 (5)의 (ii)에 의해 $g$는 $p$에서 미분가능하다.
:::

## 예시와 반례

:::example[성분이 다항식 꼴인 사상의 야코비 행렬]
$f(x) = (x_1 x_2 x_3,\ x_1 + 2x_3 - x_2 x_2)$로 정한 $f : \mathbb{R}^3 \to \mathbb{R}^2$를 생각합니다. 좌표 함수 $\pi_j(x) = x_j$에 대하여 [[total-derivative|전미분]]의 (3)과 (5)에 의해 $\pi_j$는 미분가능하고, [[differentiation-rules-in-rn|전미분의 규칙]]의 (4), (6)에 의해 두 성분 함수 $f_1 = (\pi_1 \pi_2)\pi_3$, $f_2 = \pi_1 + 2\pi_3 + (-1)\pi_2\pi_2$는 미분가능하며, 그 항목의 (2)에 의해 $f$는 모든 점에서 미분가능합니다.

[[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)으로 편도함수를 계산하면 $\partial_1 f_1(x) = x_2 x_3$, $\partial_2 f_1(x) = x_1 x_3$, $\partial_3 f_1(x) = x_1 x_2$이고 $\partial_1 f_2(x) = 1$, $\partial_2 f_2(x) = -2x_2$, $\partial_3 f_2(x) = 2$입니다. $p = (1, -1, 2)$에서 (2)에 의해 야코비 행렬은

$$
[Df(p)] = \begin{pmatrix} -2 & 2 & -1 \\ 1 & 2 & 2 \end{pmatrix}
$$

입니다. (3)에 의해 $v = (1, 1, 1)$ 방향의 미분계수는 세 열의 합 $(-1, 5)$입니다. 직선 위에서 직접 계산해도 같습니다. $f(p + tv)$의 두 성분은 $(1 + t)(-1 + t)(2 + t) = t^3 + 2t^2 - t - 2$와 $(1 + t) + 2(2 + t) - (-1 + t)^2 = 4 + 5t - t^2$이고([[real-number-arithmetic]]의 (K1)–(K4), (K7), (K9), (K12)), 두 다항식의 $0$에서의 미분계수는 $-1$과 $5$입니다.
:::

## 확인 질문

:::check[$g(x) = x_1 x_1 + x_1 x_2$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$의 $p = (2, -1)$에서의 벡터와 $v = (1, -1)$ 방향의 미분계수는?]
[[differentiation-rules-in-rn|전미분의 규칙]]의 (4), (6)과 좌표 함수의 미분가능성에 의해 $g$는 $p$에서 미분가능합니다. [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)에 의해 $\partial_1 g(x) = 2x_1 + x_2$, $\partial_2 g(x) = x_1$이므로, (4)에 의해 벡터는 $(\partial_1 g(p), \partial_2 g(p)) = (3, 2)$이고 $v$ 방향의 미분계수는 $\langle (3, 2), (1, -1) \rangle = 1$입니다.
:::

:::check[$f : U \to \mathbb{R}^m$이 $p$에서 미분가능하고 모든 $j$에서 $\partial_j f(p) = 0_{\mathbb{R}^m}$이면 $Df(p)$는?]
영사상 $o$입니다. (2)에 의해 $[Df(p)]$의 모든 성분이 $0$이므로 $[Df(p)]$는 영행렬입니다. [[matrix-of-a-linear-map|선형사상의 행렬]]의 (4)에 의해 $T$에서 $[T]$로 가는 함수 $\Phi$는 동형사상이므로 [[linear-map|선형사상]]의 (T1)에 의해 $[o]$도 영행렬이고, 그 항목의 (3)에 의해 $\Phi$는 단사이므로 $Df(p) = o$입니다.
:::
