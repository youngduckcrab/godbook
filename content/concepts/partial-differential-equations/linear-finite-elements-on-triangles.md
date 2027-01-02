---
title: 삼각형의 일차 유한요소
title_en: Linear Finite Elements on Triangles
aliases: [삼각형 분할, 강성행렬, 하중벡터, 평면의 유한요소법, 코탄젠트 공식, triangulation, stiffness matrix, load vector, piecewise linear finite elements in the plane, cotangent formula]
kind: method
field: partial-differential-equations
msc: ["65N30", "65N50", "35J20"]
level: grad
summary: "다각형을 삼각형으로 나누고 조각마다 일차인 연속함수 가운데에서 푸아송 방정식의 약한 해를 어림하는 방법이다. 연립방정식의 계수는 삼각형마다 세 각으로 적히고, 정사각형을 고르게 나누면 5점 차분법과 같은 행렬이 나온다."
requires: [five-point-scheme, linear-finite-elements-on-an-interval, interior-and-closure, boundary, open-set-in-metric-space, finite-sum-of-reals, maximum-of-finite-set, span-and-independence-over-a-field, l2-space-of-an-open-set, integral-on-an-open-set, restriction-and-zero-extension-in-l2, change-of-variables-on-open-sets, iterated-integrals-on-open-sets, weak-derivative, weak-derivatives-of-classical-functions, sobolev-space-h1-zero, vanishing-boundary-values-criterion, poincare-friedrichs-inequality, weak-solution-of-the-dirichlet-problem, inhomogeneous-boundary-values-in-h1, galerkin-method-and-cea-lemma, positive-definite-matrix, vector-fields-and-forms]
sources:
  - ref: clason-finite-element-methods
    loc: "4 Finite element spaces, Definition 4.1 (p.29), 4.2절의 삼각형 일차 라그랑주 요소 (p.32), Definition 4.9 (p.36), Theorem 4.11 (p.37); 1 Overview of the finite element method, 1.2 (p.5), 1.3 (p.7), 1.4 (pp.8–9); Theorem 2.4 (pp.16–17)"
    checked: original
    note: "출처는 조각의 모양과 함수 공간과 값을 읽는 방법의 셋을 묶어 유한요소를 정의하고, 삼각형 분할과 그 위의 공간이 소볼레프 공간에 드는 조건을 일반적으로 다룬다. 이 항목은 평면의 삼각형과 일차식만 다루고, 공간이 경계에서 0 인 소볼레프 공간에 든다는 것을 이 사이트의 판정으로 바로 보인다. 출처의 Theorem 2.4 는 조각마다 미분가능한 연속함수가 약한 도함수를 가진다는 것으로, (1)에서 쓰는 사실에 해당한다. 1장은 구간의 경우에 강성행렬이 양의 정부호라는 것(1.2), 꼭짓점 하나에서만 1 인 기저(1.3), 행렬을 조각마다 더해 만드는 것(1.4)을 설명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^2$의 공집합이 아닌 유계 [[open-set-in-metric-space|열린집합]]이고 $\overline{\Omega}$는 [[interior-and-closure|폐포]], $\partial\Omega$는 [[boundary|경계]]이다. $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], $\langle \mathsf{D}v, \mathsf{D}w \rangle$는 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (3)의 내적이다.

**삼각형.** 한 직선 위에 있지 않은 세 점 $p_1$, $p_2$, $p_3$의 삼각형은 $0$ 이상이고 합이 $1$인 수 $t_1$, $t_2$, $t_3$에 대한 점 $t_1p_1 + t_2p_2 + t_3p_3$ 전체의 집합 $K$이다. $t_i$를 그 점에 보내는 함수를 $\lambda_i : K \to \mathbb{R}$로 쓴다. $\lambda_i$는 일차식이고 $\lambda_i(p_i) = 1$이며 나머지 두 꼭짓점에서 $0$이다. $|K|$는 $K$의 넓이, $K^\circ$는 내부이다. 꼭짓점 $p$에서 나가는 두 변의 벡터를 $e$, $e'$이라 할 때, 그 꼭짓점의 각 $\alpha \in (0, \pi)$는 $\cos\alpha = \frac{\langle e, e' \rangle}{\lVert e \rVert\lVert e' \rVert}$인 수이고 $\cot\alpha = \frac{\cos\alpha}{\sin\alpha}$이다. 일차식에는 상수도 넣는다.

**삼각형 분할.** 유한 개의 삼각형의 집합 $\mathcal{T}$가 다음을 만족할 때 $\Omega$의 **삼각형 분할**(triangulation)이라 한다.

- (가) $\mathcal{T}$의 삼각형의 합집합은 $\overline{\Omega}$이다.
- (나) 서로 다른 두 삼각형의 교집합은 공집합이거나, 두 삼각형에 공통인 꼭짓점 하나이거나, 두 삼각형에 공통인 변 하나이다.
- (다) $\partial\Omega$는 $\mathcal{T}$의 삼각형의 변 몇 개의 합집합이다.

$\mathcal{T}$의 삼각형의 꼭짓점 가운데 $\Omega$에 드는 것을 안쪽 꼭짓점이라 한다. $\overline{\Omega}$에서 연속이고 $\mathcal{T}$의 모든 삼각형에서 일차식이며 $\partial\Omega$에서 $0$인 함수 $w$ 전체의 집합을 $W_{\mathcal{T}}$로, $w \in W_{\mathcal{T}}$가 주는 원소 $J_\Omega w$ 전체의 집합을 $V_{\mathcal{T}}$로 쓴다. 안쪽 꼭짓점 $p$마다 $\varphi_p \in W_{\mathcal{T}}$를 $p$에서 $1$이고 나머지 꼭짓점에서 모두 $0$인 함수로 정하고 **모자 함수**라 한다.

**쓸 수 있는 때.** 삼각형 분할이 있는 영역에서 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]] $u$를 어림할 때 쓴다. $f$는 $\mathbf{L}^2(\Omega)$의 원소이기만 하면 되고, 해가 두 번 미분가능하지 않아도 된다. 계수가 자리마다 다르거나 뛰는 방정식에는 아래의 적분에 그 계수를 곱해 넣으면 된다.

**절차.** $-\operatorname{lap} u = f$이고 경계에서 $0$인 문제이다.

- 첫째, $\Omega$의 삼각형 분할 $\mathcal{T}$를 정하고 꼭짓점과 안쪽 꼭짓점을 적는다.
- 둘째, 안쪽 꼭짓점 $p$마다 미지수 $z_p$를 하나 두고 $u_h = \sum_pz_pJ_\Omega\varphi_p$로 적는다.
- 셋째, **강성행렬**(stiffness matrix)의 성분 $a_{p,q} = \langle \mathsf{D}J_\Omega\varphi_p, \mathsf{D}J_\Omega\varphi_q \rangle$를 삼각형마다 아래 (3)의 값을 더해 구한다.
- 넷째, **하중벡터**(load vector)의 성분 $y_p = \langle J_\Omega\varphi_p, f \rangle$를 구한다. $f$가 상수 $\gamma$가 주는 원소이면 $y_p$는 $p$를 꼭짓점으로 가지는 삼각형의 넓이의 합의 $\frac{\gamma}{3}$배이다.
- 다섯째, 연립방정식 $\sum_qa_{p,q}z_q = y_p$를 푼다.
- 여섯째, 분할을 잘게 하여 다시 풀고 $\lVert \mathsf{D}u_h \rVert^2 = \sum_py_pz_p$가 얼마나 늘어나는지 본다.

**안 되는 때.** 꼭짓점의 각 가운데 $\pi$에 가까운 것이 섞이면 조각마다 일차인 함수가 해의 기울기를 잘 흉내 내지 못할 수 있다. 일차항이 이차항을 압도하는 방정식에서는 형식이 내적이 아니므로 아래의 (5)를 쓸 수 없고 답이 심하게 출렁일 수 있다. 굽은 경계는 먼저 다각형으로 바꾸어야 하고 그때의 오차는 따로 재야 한다.

다음이 성립한다. $\mathcal{T}$는 $\Omega$의 삼각형 분할이다.

1. (공간과 기저) $V_{\mathcal{T}}$는 $\mathbf{H}^1_0(\Omega)$의 유한차원 부분공간이고, $J_\Omega\varphi_p$들은 그 기저이다. $w \in W_{\mathcal{T}}$이면 $w = \sum_pw(p)\varphi_p$이고, $\mathsf{D}_j(J_\Omega w)$는 삼각형의 내부마다 상수 $\partial_jw$인 함수가 주는 원소이다.
2. (하나뿐인 답) $f \in \mathbf{L}^2(\Omega)$이면 모든 $v \in V_{\mathcal{T}}$에서 $\langle \mathsf{D}v, \mathsf{D}u_h \rangle = \langle v, f \rangle$인 $u_h \in V_{\mathcal{T}}$가 정확히 하나 있다. $u_h = \sum_pz_pJ_\Omega\varphi_p$인 것은 정확히 $(z_p)$가 위의 연립방정식의 해일 때이다. 안쪽 꼭짓점이 있으면 강성행렬은 대칭이고 [[positive-definite-matrix|양의 정부호]]이다.
3. (삼각형 하나의 몫) $K$의 꼭짓점 $p_1$, $p_2$, $p_3$의 각을 $\alpha_1$, $\alpha_2$, $\alpha_3$이라 하자. $i$, $j$, $k$가 서로 다르면
   $$
   \begin{aligned}
   &\int_{K^\circ}\langle \operatorname{grad}\lambda_i, \operatorname{grad}\lambda_j \rangle \\
   &\quad = -\frac{\cot\alpha_k}{2}, \\
   &\int_{K^\circ}\lVert \operatorname{grad}\lambda_i \rVert^2 \\
   &\quad = \frac{\cot\alpha_j + \cot\alpha_k}{2}
   \end{aligned}
   $$
   이고 $\int_{K^\circ}\lambda_i = \frac{|K|}{3}$이다.
4. (고른 격자와 5점 차분법) $h > 0$이라 하자. $\overline{\Omega}$가 꼭짓점이 격자점 $(ih, jh)$인 한 변 $h$의 정사각형 칸 유한 개의 합집합이고 $\partial\Omega$가 그 칸들의 변 몇 개의 합집합이라 하자. 모든 칸을 왼쪽 아래 꼭짓점과 오른쪽 위 꼭짓점을 잇는 대각선으로 둘로 나누면 $\Omega$의 삼각형 분할이다. 이것을 간격 $h$의 **격자 삼각형 분할**이라 한다. $\Omega$에 드는 격자점이 있다고 하고 그 첨수의 집합을 $G$라 하면, 강성행렬은 가장자리의 값을 $0$으로 둔 [[five-point-scheme|5점 차분법]]의 $\mathsf{L}_h$의 행렬의 $h^2$배이다. $f$가 상수 $\gamma$가 주는 원소이면 $y_p = \gamma h^2$이고, $z_p$는 오른쪽이 $\gamma$이고 경계값이 $0$인 5점 차분법의 답과 같다.
5. (최대 원리) $\mathcal{T}$의 모든 삼각형의 모든 각이 $\frac{\pi}{2}$ 이하라 하자. $w : \overline{\Omega} \to \mathbb{R}$가 연속이고 모든 삼각형에서 일차식이며 모든 안쪽 꼭짓점 $p$에서
   $$
   \sum_{K \in \mathcal{T}}\int_{K^\circ}\langle \operatorname{grad}\varphi_p, \operatorname{grad}w \rangle \le 0
   $$
   이면 $w$의 최댓값은 $\partial\Omega$의 점에서 나온다. 따라서 모든 $p$에서 $y_p \ge 0$이면 모든 $p$에서 $z_p \ge 0$이다.
:::

:::english
Let $\Omega$ be a nonempty bounded open set in $\mathbb{R}^2$ with closure $\overline{\Omega}$ and boundary $\partial\Omega$. The map $J_\Omega$, the space $\mathbf{H}^1_0(\Omega)$ and the inner product $\langle \mathsf{D}v, \mathsf{D}w \rangle$ are as in their entries.

**Triangles.** The triangle of three points $p_1$, $p_2$, $p_3$ not on one line is the set $K$ of all points $t_1p_1 + t_2p_2 + t_3p_3$ with $t_1$, $t_2$, $t_3$ nonnegative of sum $1$. Let $\lambda_i : K \to \mathbb{R}$ be the function that sends this point to $t_i$. It is of degree at most one, $\lambda_i(p_i) = 1$, and it vanishes at the other two vertices. Let $|K|$ be the area and $K^\circ$ the interior of $K$. If $e$, $e'$ are the vectors of the two sides leaving a vertex $p$, the angle $\alpha \in (0, \pi)$ at that vertex is the number with $\cos\alpha = \frac{\langle e, e' \rangle}{\lVert e \rVert\lVert e' \rVert}$, and $\cot\alpha = \frac{\cos\alpha}{\sin\alpha}$. Constants count as functions of degree at most one.

**Triangulations.** A finite set $\mathcal{T}$ of triangles is called a **triangulation** of $\Omega$ if the following hold.

- (a) The union of the triangles of $\mathcal{T}$ is $\overline{\Omega}$.
- (b) The intersection of two different triangles is empty, or one vertex common to both, or one side common to both.
- (c) $\partial\Omega$ is a union of some sides of triangles of $\mathcal{T}$.

Vertices of triangles of $\mathcal{T}$ that lie in $\Omega$ are called interior vertices. Let $W_{\mathcal{T}}$ be the set of all functions $w$ that are continuous on $\overline{\Omega}$, of degree at most one on every triangle of $\mathcal{T}$, and $0$ on $\partial\Omega$, and let $V_{\mathcal{T}}$ be the set of all elements $J_\Omega w$ with $w \in W_{\mathcal{T}}$. For each interior vertex $p$ let $\varphi_p \in W_{\mathcal{T}}$ be the function that is $1$ at $p$ and $0$ at all other vertices; it is called a **hat function**.

**When it applies.** It approximates the weak solution $u$ of the Dirichlet problem on a domain that has a triangulation. It is enough that $f$ is an element of $\mathbf{L}^2(\Omega)$, and the solution need not be twice differentiable. For equations whose coefficient varies or jumps, multiply by the coefficient inside the integrals below.

**Procedure.** The problem is $-\operatorname{lap} u = f$ with $u = 0$ on the boundary.

- First, choose a triangulation $\mathcal{T}$ of $\Omega$ and list the vertices and the interior vertices.
- Second, introduce one unknown $z_p$ for each interior vertex $p$ and write $u_h = \sum_pz_pJ_\Omega\varphi_p$.
- Third, compute the entries $a_{p,q} = \langle \mathsf{D}J_\Omega\varphi_p, \mathsf{D}J_\Omega\varphi_q \rangle$ of the **stiffness matrix** by adding the values in (3) below over the triangles.
- Fourth, compute the entries $y_p = \langle J_\Omega\varphi_p, f \rangle$ of the **load vector**. If $f$ is given by the constant $\gamma$, then $y_p$ is $\frac{\gamma}{3}$ times the sum of the areas of the triangles with vertex $p$.
- Fifth, solve the system $\sum_qa_{p,q}z_q = y_p$.
- Sixth, refine the triangulation, solve again, and see how much $\lVert \mathsf{D}u_h \rVert^2 = \sum_py_pz_p$ increases.

**When it fails.** If angles close to $\pi$ occur, piecewise linear functions may imitate the gradient of the solution poorly. For equations in which the first-order term dominates the second-order term, the form is not an inner product, so (5) below cannot be used and the answer may oscillate strongly. A curved boundary must first be replaced by a polygon, and the error made there must be estimated separately.

The following hold. Here $\mathcal{T}$ is a triangulation of $\Omega$.

1. (Space and basis) $V_{\mathcal{T}}$ is a finite-dimensional subspace of $\mathbf{H}^1_0(\Omega)$ and the $J_\Omega\varphi_p$ form a basis of it. If $w \in W_{\mathcal{T}}$, then $w = \sum_pw(p)\varphi_p$, and $\mathsf{D}_j(J_\Omega w)$ is the element given by the function equal to the constant $\partial_jw$ on the interior of each triangle.
2. (Unique answer) If $f \in \mathbf{L}^2(\Omega)$, there is exactly one $u_h \in V_{\mathcal{T}}$ with $\langle \mathsf{D}v, \mathsf{D}u_h \rangle = \langle v, f \rangle$ for all $v \in V_{\mathcal{T}}$. We have $u_h = \sum_pz_pJ_\Omega\varphi_p$ exactly when $(z_p)$ solves the system above. If there is an interior vertex, the stiffness matrix is symmetric and positive definite.
3. (Contribution of one triangle) Let $\alpha_1$, $\alpha_2$, $\alpha_3$ be the angles of $K$ at $p_1$, $p_2$, $p_3$. If $i$, $j$, $k$ are different, then
   $$
   \begin{aligned}
   &\int_{K^\circ}\langle \operatorname{grad}\lambda_i, \operatorname{grad}\lambda_j \rangle \\
   &\quad = -\frac{\cot\alpha_k}{2}, \\
   &\int_{K^\circ}\lVert \operatorname{grad}\lambda_i \rVert^2 \\
   &\quad = \frac{\cot\alpha_j + \cot\alpha_k}{2} ,
   \end{aligned}
   $$
   and $\int_{K^\circ}\lambda_i = \frac{|K|}{3}$.
4. (Uniform grids and the five-point scheme) Let $h > 0$. Suppose $\overline{\Omega}$ is a union of finitely many square cells of side $h$ with vertices at grid points $(ih, jh)$, and $\partial\Omega$ is a union of some sides of these cells. Cutting every cell by the diagonal from its lower left to its upper right vertex gives a triangulation of $\Omega$, called the **uniform triangulation** of spacing $h$. Suppose some grid point lies in $\Omega$ and let $G$ be the set of indices of such points. Then the stiffness matrix is $h^2$ times the matrix of the $\mathsf{L}_h$ of the five-point scheme with edge values $0$. If $f$ is given by the constant $\gamma$, then $y_p = \gamma h^2$, and $z_p$ equals the answer of the five-point scheme with right-hand side $\gamma$ and boundary value $0$.
5. (Maximum principle) Suppose all angles of all triangles of $\mathcal{T}$ are at most $\frac{\pi}{2}$. If $w : \overline{\Omega} \to \mathbb{R}$ is continuous, of degree at most one on every triangle, and
   $$
   \sum_{K \in \mathcal{T}}\int_{K^\circ}\langle \operatorname{grad}\varphi_p, \operatorname{grad}w \rangle \le 0
   $$
   for all interior vertices $p$, then the maximum of $w$ is attained at a point of $\partial\Omega$. Hence if $y_p \ge 0$ for all $p$, then $z_p \ge 0$ for all $p$.
:::

## 직관

[[linear-finite-elements-on-an-interval|구간의 일차 유한요소]]에서는 꺾은선으로 해를 어림했습니다. 평면에서는 삼각형 조각을 이어 붙인 지붕으로 어림합니다. 꼭짓점의 높이만 정하면 삼각형마다 평면이 하나로 정해지고, 이웃한 삼각형은 공통인 변의 두 끝에서 높이가 같으므로 저절로 이어집니다. 조건 (나)가 바로 이 이어짐을 위한 것입니다.

차분법은 격자점마다 미분방정식을 흉내 내고, 유한요소법은 에너지가 가장 작은 지붕을 고릅니다. 출발점이 다른데도 (4)에서 같은 행렬이 나옵니다. 차이는 영역과 오른쪽을 다루는 방식에 있습니다. 삼각형은 비스듬한 변에도 맞출 수 있고, $f$는 한 점의 값이 아니라 모자 함수를 곱한 적분으로 들어갑니다.

(3)은 행렬을 손으로 만들 때 쓰는 식입니다. 두 꼭짓점을 잇는 변 하나에 대하여, 그 변을 맞은편에서 바라보는 각의 코탄젠트를 더해 $-\frac{1}{2}$을 곱하면 행렬의 성분입니다. 각이 직각을 넘지 않으면 대각선 밖의 성분이 $0$ 이하이고, 이것이 (5)의 최대 원리를 줍니다.

## 왜 올바른가

:::idea
(1)은 꺾인 선이 직선 위에 있는 연속함수에 대한 판정을 쓴다. (3)에서는 $\operatorname{grad}\lambda_i$가 맞은편 변을 직각만큼 돌려 $2|K|$로 나눈 벡터라는 것을 쓴다. (5)는 최댓값을 가지는 안쪽 꼭짓점들의 모자 함수의 합을 보면 된다.
:::

:::hint
세 변의 벡터 $e_1 = p_3 - p_2$, $e_2 = p_1 - p_3$, $e_3 = p_2 - p_1$의 합은 $0$이다. $\langle e_1, e_2 \rangle$을 각 $\alpha_3$으로 적어 보라.
:::

:::proof
**(1).** *모자 함수가 있다.* 꼭짓점마다 수를 하나씩 주면 삼각형마다 그 수를 값으로 가지는 일차식이 하나 있다. 두 삼각형이 만나는 곳은 (나)에 의해 공통인 꼭짓점이나 변이고, 일차식은 변 위에서 두 끝의 값으로 정해지므로 둘은 거기서 같다. 닫힌집합 유한 개에서 연속인 함수들이 겹치는 곳에서 같으므로 이어 붙인 함수는 $\overline{\Omega}$에서 연속이다. $\partial\Omega$는 (다)에 의해 변들의 합집합이고 그 변의 끝점은 $\partial\Omega$의 점이므로, 안쪽 꼭짓점이 아닌 꼭짓점에서 모두 $0$인 함수는 $\partial\Omega$에서 $0$이다. 따라서 $\varphi_p \in W_{\mathcal{T}}$이다. $w \in W_{\mathcal{T}}$는 꼭짓점의 값으로 정해지고 $\partial\Omega$의 꼭짓점에서 $0$이므로 $w = \sum_pw(p)\varphi_p$이다.

*$\mathbf{H}^1_0(\Omega)$에 든다.* $\mathcal{T}$의 모든 변의 합집합을 $E$라 하고 $E_0 = E \cap \Omega$로 둔다. $\Omega$의 점은 어떤 삼각형에 들고 변 위에 있지 않으면 그 내부에 있다. 거꾸로 삼각형 $K$의 내부의 점은 다른 삼각형에 들지 않고(교집합은 $K$의 꼭짓점이나 변이다) $\overline{\Omega}$의 점이면서 어떤 변에도 들지 않으므로 $\partial\Omega$의 점이 아니다. 따라서 $\Omega - E_0$은 서로소인 내부 $K^\circ$들의 합집합이고 열린집합이다. $E_0$은 유한 개의 직선과 $\Omega$의 교집합들에 포함된다. [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (2)의 (iii), (iv)에 의해 그 교집합들의 합집합은 $\Omega$에서 뺄 수 있는 집합이고 모든 직선 조건을 만족하며, 거기에 포함되고 여집합이 열린집합인 $E_0$도 그렇다. $w \in W_{\mathcal{T}}$는 $\Omega - E_0$에서 연속미분가능하고 도함수는 조각마다 상수이므로 유계이다. [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (ii)에 의해 $J_\Omega w \in \mathbf{H}^1_0(\Omega)$이고 $\mathsf{D}_j(J_\Omega w) = J_\Omega(\partial_jw)$이다.

$\sum_pz_pJ_\Omega\varphi_p = 0$이면 연속함수 $\sum_pz_p\varphi_p$가 영함수이고([[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 (2)의 (iii)) $p$에서의 값을 보면 $z_p = 0$이다.

**(2).** 안쪽 꼭짓점이 없으면 $V_{\mathcal{T}} = \{0\}$이고 $u_h = 0$이다. 있으면 내적 $\langle \mathsf{D}v, \mathsf{D}w \rangle$를 준 힐베르트 공간 $\mathbf{H}^1_0(\Omega)$에 [[galerkin-method-and-cea-lemma|갤러킨 방법과 세아의 보조정리]]의 (1)과 (5)를 쓴다. 이 내적은 상수 $1$로 유계이고 강압적이며, $v$를 $\langle v, f \rangle$로 보내는 사상은 푸앵카레–프리드릭스 부등식의 (1)에 의해 유계이다.

**(3).** 벡터 $(a, b)$를 $(-b, a)$로 보내는 회전을 $R$라 하자. 꼭짓점의 이름을 바꾸어 $\det(p_2 - p_1, p_3 - p_1) > 0$이라 해도 된다. 두 식은 이름을 바꾸어도 같은 꼴이기 때문이다. $K^\circ$는 $s, t > 0$, $s + t < 1$인 점의 집합 $\widehat{K}$를 $(s, t) \to p_1 + s(p_2 - p_1) + t(p_3 - p_1)$로 옮긴 것이므로 [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]에 의해
$$
|K| = \frac{1}{2}\det(p_2 - p_1, p_3 - p_1)
$$
이고
$$
\begin{aligned}
\int_{K^\circ}\lambda_2 &= 2|K|\int_{\widehat{K}}s\,d(s, t) \\
&= 2|K|\int_0^1s(1 - s)\,ds = \frac{|K|}{3}
\end{aligned}
$$
이다. $\lambda_3$도 같고, $\lambda_1 = 1 - \lambda_2 - \lambda_3$이므로 $\lambda_1$도 같다.

힌트의 $e_1$, $e_2$, $e_3$을 쓴다. 두 벡터 $a$, $b$에서 $\langle Ra, b \rangle = \det(a, b)$이다. 벡터 $\frac{1}{2|K|}Re_i$와 맞은편 변의 벡터 $e_i$의 내적은 $0$이다. 또
$$
\begin{aligned}
&\langle Re_1, p_1 - p_2 \rangle \\
&\quad = \det(p_3 - p_2, p_1 - p_2) = 2|K|
\end{aligned}
$$
이고, 첨수를 차례로 돌려도 같다. 따라서 일차식 $\lambda_i$의 기울기는 $\frac{1}{2|K|}Re_i$이다. $R$는 내적을 보존하므로
$$
\begin{aligned}
&\int_{K^\circ}\langle \operatorname{grad}\lambda_1, \operatorname{grad}\lambda_2 \rangle = \frac{\langle e_1, e_2 \rangle}{4|K|} \\
&\quad = -\frac{\langle p_2 - p_3, p_1 - p_3 \rangle}{4|K|}
\end{aligned}
$$
이다. $a = p_2 - p_3$, $b = p_1 - p_3$라 하면 $\langle a, b \rangle = \lVert a \rVert\lVert b \rVert\cos\alpha_3$이고, $\langle a, b \rangle^2 + \det(a, b)^2 = \lVert a \rVert^2\lVert b \rVert^2$이므로 $2|K| = |\det(a, b)| = \lVert a \rVert\lVert b \rVert\sin\alpha_3$이다. 나누면 $-\frac{1}{2}\cot\alpha_3$이다. 다른 첨수도 같다. $\lambda_1 + \lambda_2 + \lambda_3 = 1$이므로 세 기울기의 합은 $0$이고
$$
\begin{aligned}
&\lVert \operatorname{grad}\lambda_i \rVert^2 \\
&\quad = -\langle \operatorname{grad}\lambda_i, \operatorname{grad}\lambda_j + \operatorname{grad}\lambda_k \rangle
\end{aligned}
$$
이다. 적분하면 둘째 식이다.

**(4).** 칸을 나눈 삼각형이 (가), (나), (다)를 만족한다는 것은 칸들이 꼭짓점이나 변에서만 만난다는 것에서 나온다. $p \in \Omega$가 격자점이면 $p$의 둘레가 $\overline{\Omega}$에 포함되므로 $p$를 꼭짓점으로 가지는 네 칸이 모두 $\overline{\Omega}$에 든다. 그래서 $p$를 꼭짓점으로 가지는 삼각형은 여섯이고, $p$의 네 이웃은 $\overline{\Omega}$의 점이다. 곧 $G$의 가장자리의 점은 모두 $\partial\Omega$에 놓인다.

모든 삼각형은 직각을 낀 두 변의 길이가 $h$이고 나머지 두 각이 $\frac{\pi}{4}$이다. $\cot\frac{\pi}{2} = 0$이고 $\cot\frac{\pi}{4} = 1$이다. $p$와 가로나 세로로 이웃한 꼭짓점 $q$를 잇는 변은 두 삼각형의 변이고, 맞은편 각은 모두 $\frac{\pi}{4}$이므로 (3)에 의해 $a_{p,q} = -1$이다. $p$와 대각선으로 이어진 꼭짓점 $q$에서는 맞은편 각이 모두 직각이므로 $a_{p,q} = 0$이다. $p$에서 직각을 가지는 삼각형이 둘, 각이 $\frac{\pi}{4}$인 삼각형이 넷이므로 (3)의 둘째 식에서
$$
\begin{aligned}
a_{p,p} &= 2 \cdot \tfrac{1}{2}(1 + 1) \\
&\quad + 4 \cdot \tfrac{1}{2}(1 + 0) = 4
\end{aligned}
$$
이다. 이것은 $h^2\mathsf{L}_h$의 행렬이다. $y_p$는 여섯 삼각형의 넓이의 합 $3h^2$의 $\frac{\gamma}{3}$배이다. 연립방정식을 $h^2$으로 나누면 5점 차분법의 것이다.

**(5).** 꼭짓점 $q$에서 $1$이고 나머지 꼭짓점에서 $0$인 조각마다 일차인 연속함수를 $q \in \partial\Omega$일 때도 $\varphi_q$로 쓰고, $a_{p,q}$를 삼각형마다의 $\int_{K^\circ}\langle \operatorname{grad}\varphi_p, \operatorname{grad}\varphi_q \rangle$의 합이라 하자. (3)과 각의 가정에 의해 $p \ne q$이면 $a_{p,q} \le 0$이다. 모든 꼭짓점에 대한 $\varphi_q$의 합은 $1$이므로 $\sum_qa_{p,q} = 0$이다.

$w$는 삼각형마다 일차식이므로 최댓값 $\mu$는 꼭짓점에서 나온다. $\partial\Omega$의 점에서 나오지 않는다고 하고, $w(p) = \mu$인 안쪽 꼭짓점 전체의 집합을 $P$라 하자. $P \ne \emptyset$이다. $p \in P$이면 가정에 의해
$$
\begin{aligned}
0 &\ge \sum_qa_{p,q}w(q) \\
&= \sum_{q \ne p}(-a_{p,q})(\mu - w(q)) \ge 0
\end{aligned}
$$
이므로, $q \notin P$이면 $\mu - w(q) > 0$이어서 $a_{p,q} = 0$이다. 따라서 $v = \sum_{p \in P}J_\Omega\varphi_p$에 대하여
$$
\begin{aligned}
\lVert \mathsf{D}v \rVert^2 &= \sum_{p \in P}\sum_{q \in P}a_{p,q} \\
&= \sum_{p \in P}\sum_qa_{p,q} = 0
\end{aligned}
$$
이고 $v = 0$이다. 이것은 $J_\Omega\varphi_p$들이 일차독립이라는 것과 모순이다.

뒤의 문장은 $w = -\sum_pz_p\varphi_p$에 앞의 결론을 쓴 것이다. 이 $w$는 $\partial\Omega$에서 $0$이므로 최댓값은 $0$이다.
:::

## 예시와 반례

:::example[처음부터 끝까지: 정육각형에서 $-\operatorname{lap} u = 1$]
한 변의 길이가 $1$인 정육각형의 안쪽에서 $-\operatorname{lap} u = 1$이고 경계에서 $0$인 문제입니다. 비스듬한 변이 있어 5점 차분법의 격자에는 맞지 않습니다.

첫째, 중심과 꼭짓점을 이어 정삼각형 여섯 개로 나눈 뒤, 모든 변의 가운데 점을 이어 정삼각형 하나를 넷으로 나눕니다. 한 변의 길이가 $\frac{1}{2}$인 정삼각형 $24$개입니다. 안쪽 꼭짓점은 중심과, 중심에서 거리가 $\frac{1}{2}$인 여섯 점입니다.

둘째, 대칭이므로 미지수는 중심의 값 $a$와 여섯 점의 공통인 값 $b$의 둘입니다.

셋째, 각이 모두 $\frac{\pi}{3}$이고 $\cot\frac{\pi}{3} = \frac{1}{\sqrt{3}}$입니다. 안쪽 꼭짓점 둘레에는 삼각형이 여섯이므로 대각성분은 $6 \cdot \frac{1}{2} \cdot \frac{2}{\sqrt{3}} = 2\sqrt{3}$이고, 변으로 이어진 두 꼭짓점의 성분은 $-\frac{1}{\sqrt{3}}$입니다.

넷째, 삼각형 하나의 넓이는 $\frac{\sqrt{3}}{16}$이므로 하중은 $\frac{1}{3} \cdot 6 \cdot \frac{\sqrt{3}}{16} = \frac{\sqrt{3}}{8}$입니다.

다섯째, 중심의 이웃은 여섯 점이고, 여섯 점 가운데 하나의 안쪽 이웃은 중심과 양옆의 두 점입니다. 식에 $\sqrt{3}$을 곱하면
$$
\begin{aligned}
6a - 6b &= \tfrac{3}{8}, \\
6b - a - 2b &= \tfrac{3}{8}
\end{aligned}
$$
입니다. 첫 식에서 $a = b + \frac{1}{16}$이고, 둘째 식에서 $3b = \frac{7}{16}$이므로
$$
\begin{aligned}
b &= \tfrac{7}{48} \approx 0.1458, \\
a &= \tfrac{5}{24} \approx 0.2083
\end{aligned}
$$
입니다.

여섯째, $\lVert \mathsf{D}u_h \rVert^2 = \frac{\sqrt{3}}{8}(a + 6b) \approx 0.2345$입니다. 삼각형이 여섯 개뿐인 처음 분할에서는 $0.2165$이고, 다시 넷으로 나누어 $96$개로 하면 $0.2509$, $384$개로 하면 $0.2566$입니다. 늘어나는 양이 $0.0180$, $0.0163$, $0.0057$로 줄어듭니다. 중심의 값은 차례로 $0.2500$, $0.2083$, $0.2031$, $0.2025$입니다.
:::

:::example[경계값이 $0$이 아닐 때 고칠 곳]
경계에서 $u = g$이고 $g$가 $\overline{\Omega}$를 포함하는 열린집합에서 연속미분가능하면, $\partial\Omega$의 꼭짓점 $q$에서 $z_q = g(q)$로 두고 안쪽 꼭짓점의 식만 적습니다. 아는 항 $a_{p,q}z_q$를 오른쪽으로 옮기면 행렬은 그대로이고 오른쪽만 $y_p - \sum_{q \in \partial\Omega}a_{p,q}g(q)$로 바뀝니다. 참된 해의 뜻은 [[inhomogeneous-boundary-values-in-h1|0 이 아닌 경계값]]에 있습니다. 경계의 변 위에서 $g$가 일차식이 아니면 이 계산은 $g$를 꺾은선으로 바꾼 것이므로 그만큼의 오차가 더 생깁니다.
:::

:::counterexample[둔각이 있어 대각선 밖의 성분이 양수인 예]
사각형의 꼭짓점이 $(-1, 0)$, $(1, 0)$, $(0, \frac{1}{2})$, $(0, -\frac{1}{2})$이고 이것을 가로 대각선으로 둘로 나누었다고 합시다. 가로 대각선의 맞은편 각은 두 삼각형에서 모두 둔각이고, 코사인은 $\frac{-1 + 1/4}{1 + 1/4} = -\frac{3}{5}$, 사인은 $\frac{4}{5}$이므로 코탄젠트는 $-\frac{3}{4}$입니다. 대각선의 두 끝에 해당하는 성분은 $-\frac{1}{2}\bigl(-\frac{3}{4} - \frac{3}{4}\bigr) = \frac{3}{4}$으로 양수입니다. 더 큰 분할 안에 이런 짝이 있으면 (5)의 증명이 막힙니다. 같은 사각형을 세로 대각선으로 나누면 맞은편 각의 코사인이 $\frac{3}{5}$이 되어 성분은 음수입니다.
:::

:::counterexample[변의 가운데에 다른 삼각형의 꼭짓점이 놓인 나누기]
정사각형을 대각선으로 둘로 나누고 그 가운데 한 삼각형만 넷으로 다시 나누면 대각선의 가운데 점은 작은 삼각형의 꼭짓점이지만 큰 삼각형의 꼭짓점은 아닙니다. 조건 (나)가 깨집니다. 이 점에 높이 $1$, 나머지 꼭짓점에 높이 $0$을 주면 작은 쪽에서는 대각선의 가운데 값이 $1$이고 큰 쪽에서는 $0$이어서 함수가 이어지지 않습니다. 한쪽만 잘게 나눌 때는 이웃한 삼각형도 그 점까지 선을 그어 나누어야 합니다.
:::

## 확인 질문

:::check[(4)에서 모든 칸의 대각선 방향이 같아야 하는가?]
강성행렬만 보면 그렇지 않습니다. 대각선의 맞은편 각은 어느 쪽으로 그어도 직각이므로 대각선의 성분은 $0$이고, 칸의 변의 성분은 두 칸에서 $-\frac{1}{2}$씩 얻어 $-1$입니다. 그러나 하중은 달라집니다. 방향이 섞이면 $p$에 모이는 삼각형의 수가 점마다 달라 $y_p$가 $h^2$과 다를 수 있습니다.
:::

:::check[$\lVert \mathsf{D}u_h \rVert^2$이 $\sum_py_pz_p$와 같은 까닭은 무엇인가?]
(2)의 등식에 $v = u_h$를 넣으면 $\lVert \mathsf{D}u_h \rVert^2 = \langle u_h, f \rangle$이고, $u_h = \sum_pz_pJ_\Omega\varphi_p$이므로 오른쪽은 $\sum_pz_py_p$입니다.
:::
