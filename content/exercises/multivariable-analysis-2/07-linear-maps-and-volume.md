---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.6.1 Exercises, 연습문제 10.6.5 (p.133) — 문제 '아핀 사상으로 옮긴 삼각형'과 같은 물음(꼭짓점으로 정한 삼각형의 넓이)을 다룬다. 출처는 그린 정리로 구하게 한다"
  - ref: trench-real-analysis
    loc: "7.3 Change of Variables in Multiple Integrals, 연습문제 7.3.9, 7.3.10, 7.3.24 (a), trench_real_analysis.tex:36250–36262, 36414–36424 — 문제 '아핀 사상으로 옮긴 삼각형'과 '벡터로 정한 단체'와 같은 발상(선형사상의 상인 평행사변형·평행육면체의 부피를 행렬식으로 구한다). 출처의 집합은 일차 부등식으로 정한 평행육면체이다"
  - ref: lebl-basic-analysis-2
    loc: "10.4.3 Exercises, 연습문제 10.4.8 (b) (p.122) — 문제 '사영으로 보낸 유리수 좌표의 점'과 같은 사상(x, y) ↦ (x, 0) 을 반례로 쓴다. 출처는 합성 f ∘ g 의 적분가능성을 묻는다"
added: 2026-12-03
---

:::exercise[아핀 사상으로 옮긴 삼각형]
$$
G = \begin{pmatrix} 3 & 1 \\ 1 & 2 \end{pmatrix}, \quad b = (1, 1)
$$
로 두고 $\theta(x) = Gx + b$로 정한 $\theta : \mathbb{R}^2 \to \mathbb{R}^2$를 생각하자. $\Delta_2 = \{x \in \mathbb{R}^2 : 0 \le x_1,\ 0 \le x_2,\ x_1 + x_2 \le 1\}$일 때 $\theta(\Delta_2)$가 조르당 가측임을 보이고 그 넓이를 구하여라. 또 $Q$가 $(0, 0)$과 $(1, 1)$이 정하는 닫힌 상자일 때 $\operatorname{vol}(\theta(Q))$를 구하여라.
:::

:::solution
$T_G$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)의 선형사상이고, 같은 항목의 (2)에 의해 $T_G \in L(\mathbb{R}^2, \mathbb{R}^2)$이다. [[matrix-of-a-linear-map|선형사상의 행렬]]의 (2)에 의해 $[T_G] = G$이고, [[determinant|행렬식]]의 (4)에 의해
$$
\det G = 3 \cdot 2 - 1 \cdot 1 = 5
$$
이다. $\theta$는 $x$에서의 값이 $T_G x + b$인 사상이다.

$\Delta_2$는 [[volume-under-linear-map-examples|선형사상과 부피의 예]]의 (4)의 $\Delta_n$에서 $n = 2$로 둔 집합이고, 그 (4)의 (ii)에 의해 조르당 가측이며 $\operatorname{vol}(\Delta_2) = (2!)^{-1} = \tfrac{1}{2}$이다. [[volume-under-linear-map|선형사상과 부피]]의 (4)에 의해 $\theta(\Delta_2)$는 조르당 가측이고
$$
\operatorname{vol}(\theta(\Delta_2)) = |5| \cdot \frac{1}{2} = \frac{5}{2}
$$
이다. 꼭짓점 $0_{\mathbb{R}^2}$, $e_1$, $e_2$는 $\theta(0_{\mathbb{R}^2}) = (1, 1)$, $\theta(e_1) = (4, 2)$, $\theta(e_2) = (2, 3)$으로 간다.

$Q$는 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (4)에 의해 조르당 가측이고 부피가 $1 \cdot 1 = 1$이다. 선형사상과 부피의 (4)에 의해 $\operatorname{vol}(\theta(Q)) = 5 \cdot 1 = 5$이고, 이것은 $\operatorname{vol}(\theta(\Delta_2))$의 두 배이다. $\operatorname{vol}(Q) = 2\operatorname{vol}(\Delta_2)$이고 두 집합에 같은 배율 $5$가 곱해지기 때문이다.
:::

:::exercise[가역 선형사상과 역상의 부피]
$A \in L(\mathbb{R}^n, \mathbb{R}^n)$이 가역이고 $S \subseteq \mathbb{R}^n$이라 하자. $S$가 조르당 가측인 것은 정확히 $A(S)$가 조르당 가측일 때임을 보이고, 그때
$$
\operatorname{vol}(S) = |\det [A]|^{-1} \operatorname{vol}(A(S))
$$
임을 보여라.
:::

:::solution
$S$가 조르당 가측이면 [[volume-under-linear-map|선형사상과 부피]]의 (3)에 의해 $A(S)$는 조르당 가측이고 $\operatorname{vol}(A(S)) = |\det [A]| \operatorname{vol}(S)$이다.

거꾸로 $A(S)$가 조르당 가측이라 하자. [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 가역의 정의 아래 문장에 의해 $A^{-1} \in L(\mathbb{R}^n, \mathbb{R}^n)$이고 $A^{-1} \circ A$는 항등함수이다. 따라서
$$
\begin{aligned}
A^{-1}(A(S)) &= \{A^{-1}(Ax) : x \in S\} \\
&= S
\end{aligned}
$$
이고, 선형사상과 부피의 (3)을 $A^{-1}$과 조르당 가측 집합 $A(S)$에 쓰면 $S$는 조르당 가측이다.

어느 쪽이든 $S$가 조르당 가측이므로 첫 문단의 등식이 성립한다. 선형사상과 부피의 (3)의 (ii)에 의해 $\det [A] \ne 0$이므로 양변을 $|\det [A]|$로 나누어 구하는 식을 얻는다.
:::

:::exercise[길이를 보존하는 선형사상과 부피]
$A \in L(\mathbb{R}^n, \mathbb{R}^n)$이 모든 $x \in \mathbb{R}^n$에서 $\lVert Ax \rVert = \lVert x \rVert$를 만족하면, 모든 조르당 가측 집합 $S$에서 $\operatorname{vol}(A(S)) = \operatorname{vol}(S)$임을 보여라. 또 $x \in \mathbb{R}^2$에서의 값이
$$
\Bigl(\tfrac{3x_1 - 4x_2}{5},\ \tfrac{4x_1 + 3x_2}{5}\Bigr)
$$
인 선형사상이 이 조건을 만족함을 보여라.
:::

:::solution
$\lVert \cdot \rVert$는 [[standard-inner-product|표준내적]]의 [[norm-in-inner-product-space|노름]]이다. $Q = [A]$로 두면 [[matrix-of-a-linear-map|선형사상의 행렬]]의 (1)에 의해 모든 $x$에서 $Qx = Ax$이므로 $\lVert Qx \rVert = \lVert x \rVert$이다. [[orthogonal-matrix|직교행렬]]의 (2)에서 (아)가 성립하므로 (가)가 성립하고, $Q$는 직교행렬이다. 같은 항목의 (5)에 의해 $\det Q$는 $1$이거나 $-1$이고 $|\det [A]| = 1$이다. [[volume-under-linear-map|선형사상과 부피]]의 (3)에 의해 조르당 가측인 $S$에서 $A(S)$는 조르당 가측이고 $\operatorname{vol}(A(S)) = 1 \cdot \operatorname{vol}(S)$이다.

주어진 사상을 $A$라 하자. 노름과 표준내적의 정의에 의해 $\lVert y \rVert = \sqrt{y_1^2 + y_2^2}$이고,
$$
\begin{aligned}
&(3x_1 - 4x_2)^2 + (4x_1 + 3x_2)^2 \\
&\quad = 25x_1^2 + 25x_2^2
\end{aligned}
$$
이므로 $(Ax)_1^2 + (Ax)_2^2 = x_1^2 + x_2^2$이고 $\lVert Ax \rVert = \lVert x \rVert$이다. 실제로 $[A]$의 열은 $(3/5, 4/5)$, $(-4/5, 3/5)$이고 [[determinant|행렬식]]의 (4)에 의해 $\det [A] = \tfrac{9}{25} + \tfrac{16}{25} = 1$이다.
:::

:::exercise[세제곱으로 민 정사각형]
$g(x) = (x_1,\ x_2 + x_1^3)$으로 정한 $g : \mathbb{R}^2 \to \mathbb{R}^2$와 $(0, 0)$, $(1, 1)$이 정하는 닫힌 상자 $Q$를 생각하자. [[image-of-jordan-measurable-set|전미분이 가역인 사상과 조르당 가측 집합]]의 (4)로 $g(Q)$가 조르당 가측임을 보이고, $g(Q)$를 두 그래프 사이의 영역으로 써서 $\operatorname{vol}(g(Q))$를 구하여라.
:::

:::solution
**연속미분가능.** $U = \mathbb{R}^2$는 [[open-set-in-metric-space]]의 (1)에 의해 열린집합이다. 첫째 성분 $x_1$은 [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1)의 좌표 함수이므로 연속미분가능하다. 같은 (1)과 (4)에 의해 $x_1^3 = x_1 \cdot x_1 \cdot x_1$이, (3)에 의해 둘째 성분 $x_2 + x_1^3$이 연속미분가능하다. [[continuously-differentiable-map|연속미분가능한 사상]]의 (2)에 의해 $g$는 연속미분가능하고, 따라서 모든 점에서 미분가능하다.

**야코비 행렬.** [[partial-derivative|편도함수와 방향 미분계수]]의 (6)의 (ii)에 의해 $\partial_1 x_1 = 1$, $\partial_2 x_1 = 0$이고, 같은 항목의 (5)의 곱의 규칙을 두 번 쓰면 $\partial_1 (x_1^3) = 3x_1^2$, $\partial_2 (x_1^3) = 0$이다. 다시 (5)와 (6)의 (ii)에 의해 둘째 성분의 편도함수는 $3x_1^2$과 $1$이다. [[jacobian-matrix|야코비 행렬]]의 (2)에 의해
$$
[Dg(x)] = \begin{pmatrix} 1 & 0 \\ 3x_1^2 & 1 \end{pmatrix}
$$
이고 [[determinant|행렬식]]의 (4)에 의해 $\det [Dg(x)] = 1 \cdot 1 - 3x_1^2 \cdot 0 = 1$이다. [[volume-under-linear-map|선형사상과 부피]]의 (3)의 (iii)에 의해 가역이 아닌 선형사상의 행렬식은 $0$이므로, 모든 $x$에서 $Dg(x)$는 가역이다.

**조르당 가측.** [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (3)에 의해 $Q$는 콤팩트이고, [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (4)에 의해 조르당 가측이다. 전미분이 가역인 사상과 조르당 가측 집합의 (4)에 의해 $g(Q)$는 조르당 가측이다.

**영역으로 쓰기.** $\varphi$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 것이다. $x \in Q$이면 $g(x) = \varphi(x_1, x_2 + x_1^3)$이고 $0 \le x_1 \le 1$, $x_1^3 \le x_2 + x_1^3 \le x_1^3 + 1$이다. 거꾸로 $0 \le s \le 1$, $s^3 \le t \le s^3 + 1$이면 $x = \varphi(s, t - s^3) \in Q$이고 $g(x) = \varphi(s, t)$이다. 따라서
$$
\begin{aligned}
g(Q) = \{&\varphi(s, t) : 0 \le s \le 1, \\
&s^3 \le t \le s^3 + 1\}
\end{aligned}
$$
이다. 이것은 [[region-between-two-graphs|두 그래프 사이의 영역]]의 (5)의 $W_0$에서 $g_0(s) = s^3$, $h_0(s) = s^3 + 1$로 둔 것이고, 두 함수는 [[power-function-is-continuous|거듭제곱 함수와 제곱근 함수의 연속]]의 (1)과 [[continuity-of-sum-and-product|합과 곱의 연속]]의 (3)에 의해 연속이다. 그 (5)에 의해
$$
\operatorname{vol}(g(Q)) = \int_0^1 1\,ds = 1
$$
이다. $g$는 선형사상이 아니지만, 모든 점에서 $|\det [Dg(x)]| = 1$이고 $g(Q)$의 부피는 $Q$의 부피와 같다.
:::

:::exercise[벡터로 정한 단체]
$n$이 자연수이고 $v_1, \dots, v_n \in \mathbb{R}^n$이라 하자. $M$을 $k$번째 열이 $v_k$인 $n \times n$ 행렬이라 하고
$$
\begin{aligned}
\Sigma = \{&x_1 v_1 + \cdots + x_n v_n : \\
&x \in \mathbb{R}^n,\ \text{모든 } k \text{에서 } 0 \le x_k, \\
&x_1 + \cdots + x_n \le 1\}
\end{aligned}
$$
로 두자. $\Sigma$가 조르당 가측이고 $\operatorname{vol}(\Sigma) = |\det M| \,(n!)^{-1}$임을 보여라. 이것으로 $v_1 = (1, 0, 1)$, $v_2 = (2, 1, 0)$, $v_3 = (0, 3, 1)$일 때 $\operatorname{vol}(\Sigma)$를 구하고, $v_3 = v_1 + v_2$로 바꾸면 어떻게 되는지 말하여라.
:::

:::solution
$\Delta_n$은 [[volume-under-linear-map-examples|선형사상과 부피의 예]]의 (4)의 것이고, $\Sigma$를 정하는 $x$의 조건은 정확히 $x \in \Delta_n$이다. [[matrix-vector-product|행렬과 벡터의 곱]]의 곱의 정의에 의해 $Mx = x_1 v_1 + \cdots + x_n v_n$이므로 $\Sigma = T_M(\Delta_n)$이다. 같은 항목의 (2)에 의해 $T_M \in L(\mathbb{R}^n, \mathbb{R}^n)$이고, [[matrix-of-a-linear-map|선형사상의 행렬]]의 (2)에 의해 $[T_M] = M$이다. 선형사상과 부피의 예의 (4)의 (ii)에 의해 $\Delta_n$은 조르당 가측이고 부피가 $(n!)^{-1}$이므로, [[volume-under-linear-map|선형사상과 부피]]의 (3)에 의해 $\Sigma$는 조르당 가측이고
$$
\operatorname{vol}(\Sigma) = |\det M| \,(n!)^{-1}
$$
이다.

주어진 세 벡터에서
$$
M = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \\ 1 & 0 & 1 \end{pmatrix}
$$
이고, [[determinant|행렬식]]의 (4)의 $3 \times 3$ 공식에 의해
$$
\begin{aligned}
\det M &= 1 \cdot (1 \cdot 1 - 0 \cdot 3) \\
&\quad - 0 \cdot (2 \cdot 1 - 0 \cdot 0) \\
&\quad + 1 \cdot (2 \cdot 3 - 1 \cdot 0) = 7
\end{aligned}
$$
이다. $3! = 6$이므로 $\operatorname{vol}(\Sigma) = \tfrac{7}{6}$이다.

$v_3 = v_1 + v_2 = (3, 1, 1)$이면 행렬과 벡터의 곱의 (3)과 (2)에 의해 $M e_3 = M e_1 + M e_2 = M(e_1 + e_2)$이고 $e_3 \ne e_1 + e_2$이므로 $T_M$은 단사가 아니고, [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)에 의해 가역이 아니다. 선형사상과 부피의 (3)의 (iii)에 의해 $\det M = 0$이고 $\Sigma$는 부피가 $0$이다. 위 공식으로도 $\operatorname{vol}(\Sigma) = 0$이다.
:::

:::exercise[사영으로 보낸 유리수 좌표의 점]
$P(x) = (x_1, 0)$으로 정한 선형사상 $P : \mathbb{R}^2 \to \mathbb{R}^2$와 [[jordan-measurable-set-examples|조르당 가측 집합의 예]]의 (5)의 집합
$$
\begin{aligned}
E = \{&x \in \mathbb{R}^2 : 0 \le x_1 \le 1, \\
&0 \le x_2 \le 1, \\
&x_1 \in \mathbb{Q},\ x_2 \in \mathbb{Q}\}
\end{aligned}
$$
를 생각하자. $P(E)$는 조르당 가측이지만 $E$는 그렇지 않음을 보여라. 이것으로 문제 2의 "$A(S)$가 조르당 가측이면 $S$도 그렇다"는 방향에서 $A$가 가역이라는 가정을 뺄 수 없음을 보여라.
:::

:::solution
$x \in E$이면 $P(x) = (x_1, 0)$이고 $0 \le x_1 \le 1$, $0 \le 0 \le 0$이므로, $P(E)$는 $(0, 0)$과 $(1, 0)$이 정하는 닫힌 상자 $L$에 포함된다. $L$은 둘째 변의 길이가 $0$이므로 퇴화 닫힌 상자이고([[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 퇴화의 정의), [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (iv)와 (i)에 의해 $P(E)$는 부피가 $0$이다. [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (3)에 의해 $P(E)$는 조르당 가측이고 $\operatorname{vol}(P(E)) = 0$이다.

한편 조르당 가측 집합의 예의 (5)에 의해 $E$는 조르당 가측이 아니다. $P$는 $P(e_2) = 0_{\mathbb{R}^2}$이므로 단사가 아니고, [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)에 의해 가역이 아니다. 따라서 가역이 아닌 선형사상 $A = P$와 $S = E$에서 $A(S)$는 조르당 가측이지만 $S$는 그렇지 않다. 문제 2의 증명에서 가역이라는 가정은 $A^{-1}$로 되돌아가는 곳에 쓰였다.
:::
