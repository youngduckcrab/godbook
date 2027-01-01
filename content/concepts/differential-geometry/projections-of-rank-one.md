---
title: 계수 1 인 사영의 다양체와 구면의 피복
title_en: "The Manifold of Rank One Projections and Its Covering by the Sphere"
aliases: ["계수 1인 사영", "직선으로의 직교사영의 다양체", "대척점을 잇는 피복", "rank one projections", "sphere as a double cover", "constant curvature one"]
kind: proposition
field: differential-geometry
msc: ["53C20", "53C22"]
level: undergrad
summary: "대칭이고 제곱해도 그대로이며 대각합이 1인 행렬 전체가 구면과 같은 차원의 콤팩트 다양체임을 보인다. 단위벡터에 그 방향의 직선으로의 직교사영을 대응시키면 구면에서 이 다양체로 가는 국소 등거리 피복이 되고 장수는 둘이다. 그래서 이 다양체는 곡률이 1로 일정하지만, 차원이 2 이상이면 기본군의 원소가 둘이어서 구면과 다르다."
requires: [riemannian-metric-examples, matrix-space-metric, trace, isometry-of-riemannian-manifolds, covering-map, number-of-sheets, sectional-curvature, rank-and-nullity, orthogonal-projection, path-connected-space, smooth-manifold-in-rn, hopf-rinow-theorem, simply-connected-space, local-isometry-is-a-covering, smooth-map-on-a-subset, local-parametrization-of-a-manifold, smooth-manifold-examples, spectral-theorem, determinant-and-trace-of-linear-map, sphere-is-simply-connected, continuous-image-of-path-connected, continuous-image-of-compact, complete-riemannian-manifolds, curvature-of-spheres-and-hypersurfaces]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "3.4.9 Real projective spaces, p.96"
    checked: original
    note: "출처는 구면을 대척 사상이 만드는 원소 둘인 군으로 나눈 몫으로 이 공간을 소개하고, 구면이 피복한다는 것에서 콤팩트와 기본군의 유한을 얻는다. 이 항목은 몫을 쓰지 않고 행렬의 공간 안에 다양체로 놓으며, 계량과 상수 1/2, 국소 역함수의 식, n = 1 인 경우를 직접 계산했다."
  - ref: chua-riemannian-geometry
    loc: "Synge's theorem 소소절의 예 (원고 1653–1655행)"
    checked: original
    note: "출처는 구면을 x와 −x를 같게 보아 나눈 2차원 사영공간이 콤팩트이고 단면곡률이 양수이지만 방향을 줄 수 없고 단일연결이 아니라는 것을 싱의 정리의 가정이 필요하다는 예로 들고, 차원이 홀수인 예로 3차원 사영공간을 든다. (4)는 그 곡률과 기본군을 모든 차원에서 증명한 것이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고 $\mathbb{S}^n = \{x \in \mathbb{R}^{n+1} : \lVert x \rVert = 1\}$에 [[riemannian-metric-examples|유도 계량]]을 준다. $\langle \cdot, \cdot \rangle$과 $\lVert \cdot \rVert$는 표준내적과 그 노름이다. $(n + 1) \times (n + 1)$ 실행렬 $A$의 성분을 늘어놓은 벡터 $\operatorname{vec} A \in \mathbb{R}^{(n+1)^2}$은 [[matrix-space-metric|행렬 공간의 노름과 거리]], 대각합 $\operatorname{tr}$은 [[trace|대각합]]의 것이고, $x \in \mathbb{R}^{n+1}$을 열벡터로 보아 $(j, k)$ 성분이 $x_jx_k$인 행렬을 $xx^T$로 쓴다. [[isometry-of-riemannian-manifolds|국소 등거리사상]], [[covering-map|피복 사상]], [[number-of-sheets|장수]], [[sectional-curvature|상수곡률]]의 말을 쓴다.

**계수 1 인 사영의 다양체.**
$$
\begin{aligned}
&\mathcal{P}^n = \{\operatorname{vec} A : A^T = A, \\
&\quad A^2 = A,\ \operatorname{tr} A = 1\}
\end{aligned}
$$
로 정한다. 여기서 $A$는 $(n + 1) \times (n + 1)$ 실행렬이다. 아래 (1)에 의해 이 행렬들은 [[rank-and-nullity|계수]]가 $1$인 직교사영의 행렬이다. $x \in \mathbb{S}^n$에서의 값을 $q(x) = \operatorname{vec}(xx^T)$로 둔다.

다음이 성립한다.

1. (직선으로의 직교사영) $x \in \mathbb{S}^n$이면 $q(x) \in \mathcal{P}^n$이고, $xx^T$는 모든 $z \in \mathbb{R}^{n+1}$을 $\operatorname{span}(x)$로의 [[orthogonal-projection|직교사영]] $\langle z, x \rangle x$로 보낸다. $q : \mathbb{S}^n \to \mathcal{P}^n$은 전사이고, $x, y \in \mathbb{S}^n$에서 $q(x) = q(y)$인 것은 정확히 $y = x$이거나 $y = -x$일 때이다.
2. (다양체) $\mathcal{P}^n$은 콤팩트하고 [[path-connected-space|경로연결]]인 $n$차원 [[smooth-manifold-in-rn|매끄러운 다양체]]이고, $q$는 매끄럽다. $a \in \mathbb{S}^n$이면 $q$는
   $$
   \begin{aligned}
   S_a &= \{x \in \mathbb{S}^n : \langle x, a \rangle > 0\}, \\
   V_a &= \{\operatorname{vec} A \in \mathcal{P}^n : \\
   &\qquad \langle Aa, a \rangle > 0\}
   \end{aligned}
   $$
   사이의 매끄러운 미분동형 $S_a \to V_a$를 준다. $S_a$는 $\mathbb{S}^n$에서, $V_a$는 $\mathcal{P}^n$에서 열린집합이고, $\operatorname{vec} A \in V_a$에서의 역함수의 값은 $\langle Aa, a \rangle^{-1/2}Aa$이다.
3. (계량과 피복) $x \in \mathbb{S}^n$이고 $v \in T_x\mathbb{S}^n$이면
   $$
   \begin{aligned}
   d_xq(v) &= \operatorname{vec}(xv^T + vx^T), \\
   \lVert d_xq(v) \rVert^2 &= 2\lVert v \rVert^2
   \end{aligned}
   $$
   이다. 여기서 $xv^T$는 $(j, k)$ 성분이 $x_jv_k$인 행렬이다. $\mathcal{P}^n$에 유도 계량의 $\frac{1}{2}$배인 계량
   $$
   h_p(\xi, \eta) = \tfrac{1}{2}\langle \xi, \eta \rangle
   $$
   를 주면 $q : \mathbb{S}^n \to (\mathcal{P}^n, h)$는 국소 등거리사상이고 장수가 $2$인 피복 사상이며, $(\mathcal{P}^n, h)$는 [[hopf-rinow-theorem|완비]]이다.
4. (곡률과 기본군) $(\mathcal{P}^n, h)$는 상수곡률 $1$을 갖는다. $n \ge 2$이면 모든 $p \in \mathcal{P}^n$에서 기본군 $\pi_1(\mathcal{P}^n, p)$의 원소는 정확히 둘이다. 따라서 $n \ge 2$이면 $\mathcal{P}^n$은 [[simply-connected-space|단일연결]]이 아니고 $\mathbb{S}^n$과 위상동형이 아니다.
5. ($n = 1$) 반지름이 $\frac{1}{2}$인 원 $\mathbb{S}^1(\tfrac{1}{2}) = \{y \in \mathbb{R}^2 : \lVert y \rVert = \tfrac{1}{2}\}$에 유도 계량을 주자. $y$에서의 값이
   $$
   \operatorname{vec}\begin{pmatrix} \frac{1}{2} + y_1 & y_2 \\ y_2 & \frac{1}{2} - y_1 \end{pmatrix}
   $$
   인 사상은 $\mathbb{S}^1(\tfrac{1}{2})$에서 $(\mathcal{P}^1, h)$로 가는 리만 등거리사상이다.
:::

:::english
Let $n$ be a positive integer and give $\mathbb{S}^n = \{x \in \mathbb{R}^{n+1} : \lVert x \rVert = 1\}$ the induced metric. Write $\operatorname{vec} A \in \mathbb{R}^{(n+1)^2}$ for the vector of entries of a real $(n + 1) \times (n + 1)$ matrix $A$, and $xx^T$ for the matrix with entries $x_jx_k$.

**The manifold of rank one projections.** Let $\mathcal{P}^n = \{\operatorname{vec} A : A^T = A,\ A^2 = A,\ \operatorname{tr} A = 1\}$, where $A$ is a real $(n + 1) \times (n + 1)$ matrix, and let $q(x) = \operatorname{vec}(xx^T)$ for $x \in \mathbb{S}^n$.

1. (Orthogonal projections onto lines) For $x \in \mathbb{S}^n$ we have $q(x) \in \mathcal{P}^n$, and $xx^T$ sends every $z \in \mathbb{R}^{n+1}$ to its orthogonal projection $\langle z, x \rangle x$ onto $\operatorname{span}(x)$. The map $q : \mathbb{S}^n \to \mathcal{P}^n$ is surjective, and for $x, y \in \mathbb{S}^n$, $q(x) = q(y)$ if and only if $y = x$ or $y = -x$.
2. (Manifold) $\mathcal{P}^n$ is a compact path-connected smooth manifold of dimension $n$, and $q$ is smooth. For $a \in \mathbb{S}^n$, $q$ restricts to a smooth diffeomorphism from $S_a = \{x \in \mathbb{S}^n : \langle x, a \rangle > 0\}$ onto $V_a = \{\operatorname{vec} A \in \mathcal{P}^n : \langle Aa, a \rangle > 0\}$. These sets are open in $\mathbb{S}^n$ and in $\mathcal{P}^n$, and the inverse has the value $\langle Aa, a \rangle^{-1/2}Aa$ at $\operatorname{vec} A \in V_a$.
3. (Metric and covering) For $x \in \mathbb{S}^n$ and $v \in T_x\mathbb{S}^n$, $d_xq(v) = \operatorname{vec}(xv^T + vx^T)$ and $\lVert d_xq(v) \rVert^2 = 2\lVert v \rVert^2$. Give $\mathcal{P}^n$ one half of the induced metric, $h_p(\xi, \eta) = \frac{1}{2}\langle \xi, \eta \rangle$. Then $q : \mathbb{S}^n \to (\mathcal{P}^n, h)$ is a local isometry and a covering map with $2$ sheets, and $(\mathcal{P}^n, h)$ is complete.
4. (Curvature and fundamental group) $(\mathcal{P}^n, h)$ has constant curvature $1$. If $n \ge 2$, then $\pi_1(\mathcal{P}^n, p)$ has exactly two elements for every $p \in \mathcal{P}^n$. Hence for $n \ge 2$ the manifold $\mathcal{P}^n$ is not simply connected and is not homeomorphic to $\mathbb{S}^n$.
5. ($n = 1$) Give the circle $\mathbb{S}^1(\frac{1}{2}) = \{y \in \mathbb{R}^2 : \lVert y \rVert = \frac{1}{2}\}$ the induced metric. The map whose value at $y$ is $\operatorname{vec}$ of the matrix with rows $(\frac{1}{2} + y_1, y_2)$ and $(y_2, \frac{1}{2} - y_1)$ is a Riemannian isometry from $\mathbb{S}^1(\frac{1}{2})$ to $(\mathcal{P}^1, h)$.
:::

## 직관

구면에서 서로 마주 보는 두 점을 한 점으로 여기면 어떤 공간이 될까요? 작은 조각만 보면 아무 일도 일어나지 않습니다. 한 점과 그 반대쪽 점이 작은 조각 하나에 함께 들 수는 없기 때문입니다. 그러므로 새 공간은 구면과 똑같이 휘어 있습니다. 그러나 전체 모양은 다릅니다. 구면에서 한 점에서 반대쪽 점까지 가는 길이 새 공간에서는 닫힌 길이 됩니다. 이 공간을 흔히 실사영공간이라 부릅니다.

문제는 이 공간을 $\mathbb{R}^N$의 부분집합으로 놓는 방법입니다. $x$와 $-x$에서 값이 같은 함수들로 좌표를 만들면 됩니다. 성분의 곱 $x_jx_k$가 그렇습니다. 이 수들을 행렬 $xx^T$로 모으면 뜻도 생깁니다. $xx^T$는 $x$ 방향의 직선으로 내리는 직교사영이고, 직선은 $x$와 $-x$를 구별하지 않습니다. 그래서 점 대신 원점을 지나는 직선을, 직선 대신 그 직선으로의 사영을 다루는 셈입니다.

$x$가 움직이면 $xx^T$에서는 $x$가 두 번 나오므로 변화도 두 군데에서 생깁니다. 두 변화 $xv^T$와 $vx^T$가 서로 직교하고 크기가 같아서 길이의 제곱이 꼭 두 배가 됩니다. 계량에 $\frac{1}{2}$을 곱하는 것은 이것을 되돌리려는 것입니다.

## 증명

:::idea
대칭행렬을 정규직교 기저로 대각화하면 조건 $A^2 = A$와 $\operatorname{tr} A = 1$이 고윳값 하나만 $1$이고 나머지는 $0$임을 말한다. 역함수는 $Aa$가 $x$의 배수라는 것에서 식으로 얻는다. 미분의 크기를 한 번 계산하면 피복과 곡률과 기본군은 앞의 정리들이 준다.
:::

:::hint
$A = xx^T$이면 $Aa = \langle a, x \rangle x$이고 $\langle Aa, a \rangle = \langle a, x \rangle^2$이다.
:::

:::hint
$\lVert xv^T + vx^T \rVert^2$은 성분 $x_jv_k + v_jx_k$의 제곱을 모두 더한 것이다. 곱의 항은 $\langle x, v \rangle^2$이 된다.
:::

:::proof
"피복 (n)"은 [[local-isometry-is-a-covering|완비 다양체에서 나가는 국소 등거리사상은 피복 사상이다]], "장수 (n)"은 [[number-of-sheets|피복 사상의 장수]], "매끄러운 사상 (n)"은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], "매개화 (n)"은 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 번호이다. $\operatorname{vec}$는 선형인 전단사이고 $\lVert \operatorname{vec} A \rVert^2$은 $A$의 성분의 제곱의 합이다(행렬 공간의 노름과 거리의 (5)의 (i)). $\mathbb{S}^n$은 콤팩트인 $n$차원 다양체이고 $T_x\mathbb{S}^n = \{v : \langle x, v \rangle = 0\}$이다([[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (1)).

**(1).** $x \in \mathbb{S}^n$이고 $A = xx^T$라 하자. $A$는 대칭이고 $Az$의 $j$번째 성분은 $\sum_k x_jx_kz_k = \langle z, x \rangle x_j$이므로 $Az = \langle z, x \rangle x$이다. 길이가 $1$인 열 $x$에 직교사영의 (3)을 쓰면 이것은 $\operatorname{span}(x)$로의 직교사영이다. $A(Az) = \langle z, x \rangle Ax = \langle z, x \rangle x = Az$이므로 $A^2 = A$이고, $\operatorname{tr} A = \sum_j x_j^2 = 1$이다. 따라서 $q(x) \in \mathcal{P}^n$이다.

(전사) $\operatorname{vec} A \in \mathcal{P}^n$이라 하자. $A$는 대칭이므로 [[spectral-theorem|실스펙트럼 정리]]의 (3)에 의해 $\mathbb{R}^{n+1}$의 정규직교 기저 $b_1, \dots, b_{n+1}$과 실수 $\lambda_1, \dots, \lambda_{n+1}$이 있어 $Ab_k = \lambda_kb_k$이다. $A^2 = A$에서 $\lambda_k^2b_k = \lambda_kb_k$이므로 $\lambda_k$는 $0$이거나 $1$이다. 이 기저에 관한 행렬은 대각선이 $\lambda_1, \dots, \lambda_{n+1}$인 대각행렬이므로 [[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]]의 (1)과 (2)에 의해 $\sum_k \lambda_k = \operatorname{tr} A = 1$이다. 그러므로 $\lambda_i = 1$인 $i$가 정확히 하나 있고 나머지는 $0$이다. $x = b_i$라 하면 모든 $k$에서 $Ab_k = \langle b_k, x \rangle x = xx^Tb_k$이므로 $A = xx^T$이고 $q(x) = \operatorname{vec} A$이다.

(같은 값) $(-x)(-x)^T = xx^T$이므로 $q(-x) = q(x)$이다. 거꾸로 $q(x) = q(y)$이면 $x = (xx^T)x = (yy^T)x = \langle x, y \rangle y$이고, 노름을 견주면 $|\langle x, y \rangle| = 1$이므로 $x$는 $y$이거나 $-y$이다.

**(2).** $q$의 성분은 $x$의 성분의 곱이므로 $q$는 매끄럽다(매끄러운 사상 (4)). $a \in \mathbb{S}^n$이라 하자. $\langle x, a \rangle$와 $\langle Aa, a \rangle$는 $x$와 $\operatorname{vec} A$의 연속함수이므로 $S_a$와 $V_a$는 열린집합이다. $A = xx^T$이면 $Aa = \langle a, x \rangle x$이고 $\langle Aa, a \rangle = \langle a, x \rangle^2$이다.

$x \in S_a$이면 $\langle Aa, a \rangle = \langle a, x \rangle^2 > 0$이므로 $q(x) \in V_a$이고
$$
\begin{aligned}
&\langle Aa, a \rangle^{-1/2}Aa \\
&\quad = \langle a, x \rangle^{-1}\langle a, x \rangle x = x
\end{aligned}
$$
이다. 거꾸로 $\operatorname{vec} A \in V_a$이면 (1)에 의해 $A = xx^T$인 $x \in \mathbb{S}^n$이 있고 $\langle a, x \rangle^2 > 0$이다. $-x$도 같은 $A$를 주므로 $\langle a, x \rangle > 0$인 쪽을 $x$로 두면 $x \in S_a$이다. 따라서 $q$는 $S_a$에서 $V_a$로 가는 전단사이고 역함수는 진술의 식이다. $Aa$의 성분은 $\operatorname{vec} A$의 선형식이고 $\langle Aa, a \rangle$는 $V_a$에서 양수이므로 역함수는 매끄럽다(매끄러운 사상 (4)와 (8)).

(다양체) $p \in \mathcal{P}^n$이라 하고 (1)에 의해 $p = q(a)$인 $a \in \mathbb{S}^n$을 잡는다. $a \in S_a$이므로 매개화 (6)에 의해 $a$ 근방의 $\mathbb{S}^n$의 $n$차원 국소 매개화 $\psi : B(0, 1) \to \mathbb{R}^{n+1}$로서 상이 $S_a$에 드는 것이 있다. $\psi(B(0, 1))$은 $S_a$에서 열린집합이고 $q : S_a \to V_a$는 위상동형사상이므로(매끄러운 사상 (2)) $V = q(\psi(B(0, 1)))$은 $V_a$에서, 따라서 $\mathcal{P}^n$에서 열린집합이다. 매개화 (3)에 의해 $\psi$는 $B(0, 1)$에서 그 상으로 가는 매끄러운 미분동형이므로 $q \circ \psi : B(0, 1) \to V$도 매끄러운 미분동형이다. 다시 매개화 (3)에 의해 $q \circ \psi$는 $p$ 근방의 $\mathcal{P}^n$의 국소 매개화이다. 매개화 (1)의 (i)에 의해 $\mathcal{P}^n$은 $n$차원 다양체이다.

$n \ge 1$이므로 $\mathbb{S}^n$은 경로연결이고([[sphere-is-simply-connected|구면 𝕊ⁿ (n ≥ 2) 은 단일연결이다]]의 (1)) 콤팩트하다. $\mathcal{P}^n = q(\mathbb{S}^n)$은 그 연속인 상이므로 경로연결이고([[continuous-image-of-path-connected|경로연결 집합의 연속 상]]의 (1)) 콤팩트하다([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)).

**(3).** $\gamma$가 $\mathbb{S}^n$ 안의 매끄러운 곡선이고 $\gamma(0) = x$, $\gamma'(0) = v$이면, $\gamma(t)\gamma(t)^T$의 $(j, k)$ 성분 $\gamma_j(t)\gamma_k(t)$의 $0$에서의 미분계수는 $v_jx_k + x_jv_k$이다. 따라서 $d_xq(v) = \operatorname{vec}(xv^T + vx^T)$이고, $\langle x, v \rangle = 0$이므로
$$
\begin{aligned}
&\lVert d_xq(v) \rVert^2 \\
&\ = \sum_{j=1}^{n+1}\sum_{k=1}^{n+1}(x_jv_k + v_jx_k)^2 \\
&\ = 2\lVert x \rVert^2\lVert v \rVert^2 + 2\langle x, v \rangle^2 \\
&\ = 2\lVert v \rVert^2
\end{aligned}
$$
이다.

유도 계량에 양의 상수를 곱한 $h$는 리만 계량이고([[riemannian-metric-examples|리만 계량의 예]]의 (5)) $|d_xq(v)|_h^2 = \frac{1}{2} \cdot 2\lVert v \rVert^2 = \lVert v \rVert^2$이다. 두 다양체의 차원이 $n$으로 같으므로 $q$는 국소 등거리사상이다(리만 등거리사상과 끌어온 계량의 (1)의 (i)). $\mathbb{S}^n$은 공집합이 아니고 연결이며 콤팩트하므로 [[complete-riemannian-manifolds|완비인 계량의 판정과 예]]의 (1)에 의해 완비이고, $\mathcal{P}^n$도 공집합이 아니고 연결이다. 피복 (1)의 (i)과 (iii)에 의해 $(\mathcal{P}^n, h)$는 완비이고 $q$는 피복 사상이다. (1)에 의해 모든 섬유는 $\{x, -x\}$ 꼴이고 $x \ne -x$이므로 장수는 $2$이다.

**(4).** $n = 1$이면 접공간에 평면이 없으므로 상수곡률 $1$은 단면곡률의 약속에 의해 성립한다. $n \ge 2$라 하자. [[curvature-of-spheres-and-hypersurfaces|구면과 초곡면의 곡률]]의 (1)에 $r = 1$을 넣으면 $\mathbb{S}^n$은 상수곡률 $1$을 갖는다. $p \in \mathcal{P}^n$이고 $\sigma$가 $T_p\mathcal{P}^n$의 평면이라 하자. $q(x) = p$인 $x$를 잡으면 $d_xq$는 단사이고 두 접공간의 차원이 같으므로 동형사상이며, $\sigma$는 $T_x\mathbb{S}^n$의 한 평면의 상이다. 국소 등거리사상은 단면곡률을 보존하므로([[sectional-curvature|단면곡률]]의 (4)의 (i)) $K_h(\sigma) = 1$이다.

또 $\mathbb{S}^n$은 단일연결이므로(구면 𝕊ⁿ (n ≥ 2) 은 단일연결이다의 (4)) 장수 (2)의 (ii)에 의해 $\pi_1(\mathcal{P}^n, p)$의 원소의 개수는 $q$의 장수 $2$이다. 그러므로 $\mathcal{P}^n$은 단일연결이 아니고, 단일연결인 $\mathbb{S}^n$과 위상동형일 수 없다([[simply-connected-space|단일연결 공간]]의 (3)).

**(5).** 대칭이고 대각합이 $1$인 $2 \times 2$ 행렬은 $y \in \mathbb{R}^2$ 정확히 하나로 진술의 꼴로 쓰인다. 그것을 $A_y$라 하면
$$
\begin{aligned}
&A_y^2 - A_y \\
&\quad = \bigl(y_1^2 + y_2^2 - \tfrac{1}{4}\bigr)I_2
\end{aligned}
$$
이다. 따라서 $\operatorname{vec} A_y \in \mathcal{P}^1$인 것은 정확히 $\lVert y \rVert = \frac{1}{2}$일 때이고, $y$를 $\operatorname{vec} A_y$로 보내는 사상 $F : \mathbb{S}^1(\frac{1}{2}) \to \mathcal{P}^1$은 전단사이다. $F$의 성분은 $y$의 일차식이고, 역함수의 성분은 $A_y$의 성분의 일차식이므로 둘 다 매끄럽다. $w \in T_y\mathbb{S}^1(\frac{1}{2})$이면 $d_yF(w)$는 대각선이 $w_1$, $-w_1$이고 나머지 두 성분이 $w_2$인 행렬을 늘어놓은 것이므로 $|d_yF(w)|_h^2 = \frac{1}{2}(2w_1^2 + 2w_2^2) = \lVert w \rVert^2$이다. 따라서 $F$는 리만 등거리사상이다.
:::

## 예시와 반례

:::example[평면의 직선과 사영의 행렬]
$n = 1$이고 $x = (\cos\theta, \sin\theta)$이면
$$
\begin{aligned}
&xx^T = \begin{pmatrix} \frac{1}{2} & 0 \\ 0 & \frac{1}{2} \end{pmatrix} \\
&\ + \frac{1}{2}\begin{pmatrix} \cos 2\theta & \sin 2\theta \\ \sin 2\theta & -\cos 2\theta \end{pmatrix}
\end{aligned}
$$
입니다. (5)의 $y$는 $\frac{1}{2}(\cos 2\theta, \sin 2\theta)$입니다. $\theta$가 $0$에서 $\pi$까지만 가도 행렬은 제자리로 돌아옵니다. 원 $\mathbb{S}^1$의 둘레는 $2\pi$이고 $\mathcal{P}^1$의 둘레는 그 반인 $\pi$입니다.
:::

:::example[반 바퀴가 닫힌 측지선이 됩니다]
$x, v \in \mathbb{S}^n$이 서로 직교하면 $\gamma(t) = (\cos t)x + (\sin t)v$ ($0 \le t \le \pi$)는 구면의 측지선이고 $x$에서 $-x$로 갑니다. 국소 등거리사상은 측지선을 측지선으로 보내므로 $q \circ \gamma$는 $(\mathcal{P}^n, h)$의 측지선이고, $q(x) = q(-x)$이므로 길이가 $\pi$인 닫힌 길입니다. 이 길을 $x$에서 시작해 구면으로 들어올리면 $\gamma$ 자신이고 $-x$에서 끝납니다. $n \ge 2$일 때 기본군의 둘째 원소가 바로 이 길의 경로류입니다.
:::

:::counterexample[$\frac{1}{2}$을 곱하지 않으면 곡률이 1 이 아닙니다]
$n \ge 2$이고 $\mathcal{P}^n$에 유도 계량 $2h$를 그대로 주면 $q$는 모든 접벡터를 $\sqrt{2}$배로 늘입니다. 단면곡률은 계량을 $2$배 하면 $\frac{1}{2}$배가 되므로 상수 $\frac{1}{2}$입니다. 반지름이 $\sqrt{2}$인 구면과 같은 값입니다.
:::

:::counterexample[세 조건은 하나도 뺄 수 없습니다]
다음 행렬은 조건을 하나씩만 어기고, 어느 $x \in \mathbb{S}^1$에 대해서도 $xx^T$가 아닙니다.

- $\begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$은 제곱해도 그대로이고 대각합이 $1$이지만 대칭이 아닙니다. 직선으로 내리는 사영이지만 비스듬히 내립니다.
- $\begin{pmatrix} 2 & 0 \\ 0 & -1 \end{pmatrix}$은 대칭이고 대각합이 $1$이지만 제곱하면 달라집니다.
- $I_2$는 대칭이고 제곱해도 그대로이지만 대각합이 $2$입니다. 평면 전체로의 사영입니다.
:::

## 확인 질문

:::check[$\mathcal{P}^n$과 $\mathbb{S}^n$은 곡률이 같습니다. 그런데도 둘이 리만 등거리가 아닌 것은 무엇으로 알 수 있나요?]
$n \ge 2$이면 (4)에 의해 위상동형도 아닙니다. 리만 등거리사상은 위상동형사상이므로 있을 수 없습니다. $n = 1$이면 (5)에 의해 둘 다 원이지만, $\mathcal{P}^1$의 둘레는 $\pi$이고 $\mathbb{S}^1$의 둘레는 $2\pi$입니다. 곡률은 작은 조각의 모양만 정합니다.
:::

:::check[$S_a$가 아니라 구면 전체에서 $q$의 역함수를 만들 수 없는 까닭은 무엇인가요?]
$q(x) = q(-x)$이므로 $q$는 단사가 아닙니다. $S_a$는 $a$ 쪽의 열린 반구여서 $x$와 $-x$ 가운데 많아야 하나만 듭니다. 식 $\langle Aa, a \rangle^{-1/2}Aa$는 두 점 가운데 $a$ 쪽의 것을 고릅니다. $a$와 직교하는 $x$에서는 $Aa = 0$이 되어 고를 근거가 사라집니다.
:::
