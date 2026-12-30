---
title: 주기 격자의 매끄러운 의존
title_en: Smooth Dependence of the Period Lattice
aliases: [이웃한 불변 원환면, 원환면의 매끄러운 족, 주기 격자, smooth dependence of the period lattice, neighbouring Liouville tori]
kind: theorem
field: mechanics
msc: ["70H06", "37J35"]
level: undergrad
summary: 콤팩트 원환면의 둘레에서는 보존량의 값을 조금 바꾸어도 콤팩트 원환면이 하나씩 이어지고, 그 주기 격자의 기저를 보존량의 값의 매끄러운 함수로 고를 수 있다. 이것으로 원환면 둘레의 열린집합 전체를 각 n개와 보존량의 값 n개로 나타낸다.
requires: [compact-level-sets-are-tori, commuting-hamiltonian-flows, completely-integrable-system, invariant-set-of-an-autonomous-system, connected-component, connected-space, continuous-image-of-connected, continuous-image-of-compact, smooth-map-on-a-subset, open-ball, open-set-in-metric-space, lattice-in-rn, linear-independence, heine-borel-in-rn, continuous-on-compact-is-uniformly-continuous, standard-inner-product, transpose, invertible-linear-maps, determinant, rules-for-k-times-continuously-differentiable-maps, total-derivative, chain-rule-along-a-curve, first-integrals-and-hamiltonian-symmetry, compact-space, subspace-topology]
proof: full
sources:
  - ref: dunajski-integrable-systems
    loc: "1.2절, Theorem 1.2.2 의 증명, p.11 의 각주 2"
    checked: original
    note: "출처는 원환면 위의 좌표와 순환 곡선을 고르는 일을 쉽지 않은 단계라고 각주에 적고 증명하지 않는다. 여기서는 역함수 정리로 고정군의 기저를 이어 가며 증명한다."
  - ref: cannas-symplectic-geometry
    loc: "5.5절, p.72"
    checked: original
    note: "출처는 정칙값의 근방에서 보존량의 조가 국소적으로 자명한 올뭉치라고 증명 없이 적는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인(독립 검토 없음). 정칙점·콤팩트 조건이 빠진 설명 문장과 각운동량이 음수일 때 틀린 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$f = (f_1, \dots, f_n) : \mathcal{D} \to \mathbb{R}^n$, $c \in \mathbb{R}^n$, $M_c$의 연결 성분 $K$, 주기 격자는 [[compact-level-sets-are-tori|콤팩트 준위집합은 원환면]]의 것이다. 곧 $f$는 매끄럽고 모든 괄호 $\{f_i, f_j\}$가 $0$이며, $K$는 [[compact-space|콤팩트]]이고 $K$의 모든 점은 $f$의 정칙점이다. $g^a(x)$는 [[commuting-hamiltonian-flows|교환하는 해밀턴 흐름]]의 것이다. $x_0 \in K$이고 $v_1, \dots, v_n$은 $K$의 주기 격자의 [[lattice-in-rn|ℤ-기저]]라 하자.

그러면 $c$를 중심으로 하는 [[open-ball|열린 공]] $B \subseteq \mathbb{R}^n$과 [[smooth-map-on-a-subset|매끄러운]] 사상 $\sigma : B \to \mathcal{D}$, $\hat v_1, \dots, \hat v_n : B \to \mathbb{R}^n$이 있어 $\sigma(c) = x_0$이고 모든 $i$에서 $\hat v_i(c) = v_i$이며, 모든 $y \in B$에서 $f(\sigma(y)) = y$이고 다음이 성립한다.

1. (이웃한 원환면) $y \in B$이면 $\sigma(y)$를 포함하는 $M_y$의 [[connected-component|연결 성분]] $K_y$는 콤팩트이고 그 모든 점은 $f$의 정칙점이다. $K_c = K$이다. 따라서 $K_y$는 $n$차원 원환면과 매끄럽게 미분동형이다.
2. (주기 격자의 기저) $y \in B$이면 $\hat v_1(y), \dots, \hat v_n(y)$는 $K_y$의 주기 격자의 $\mathbb{Z}$-기저이다.
3. (좌표) $\theta \in \mathbb{R}^n$, $y \in B$에서
   $$
   \begin{aligned}
   \Phi(\theta, y) &= g^{a}(\sigma(y)), \\
   a &= \frac{1}{2\pi}\sum_{i=1}^{n} \theta_i\hat v_i(y)
   \end{aligned}
   $$
   라 하면 $\Phi : \mathbb{R}^n \times B \to \mathcal{D}$는 매끄럽고, 모든 점에서 전미분이 [[invertible-linear-maps|가역]]이며, $f(\Phi(\theta, y)) = y$이고
   $$
   \Phi(\mathbb{R}^n \times \{y\}) = K_y
   $$
   이다. $\Phi(\theta, y) = \Phi(\theta', y')$인 것은 정확히 $y = y'$이고 $\theta - \theta' \in 2\pi\mathbb{Z}^n$일 때이다.
4. (둘레의 열린집합) $\mathcal{U} = \Phi(\mathbb{R}^n \times B)$는 $K$를 품는 열린집합이고, 모든 $y \in B$에서 $\mathcal{U} \cap M_y = K_y$이다. $\mathcal{U}$는 모든 $x' = X_{f_i}(x)$에 대하여 [[invariant-set-of-an-autonomous-system|불변]]이고, $H : \mathcal{D} \to \mathbb{R}$가 매끄럽고 모든 $i$에서 $\{H, f_i\} = 0$이면 $x' = X_H(x)$에 대해서도 불변이다.
5. (줄이기) $B$를 $c$를 중심으로 하는 더 작은 열린 공으로 바꾸고 $\sigma$와 $\hat v_i$를 제한해도 (1)–(4)가 성립한다.

$M_y$에는 $\mathcal{U}$ 밖에 다른 연결 성분이 있을 수 있고, 이 정리는 그것에 대해 아무것도 말하지 않는다.
:::

:::english
Let $f = (f_1, \dots, f_n) : \mathcal{D} \to \mathbb{R}^n$, $c \in \mathbb{R}^n$, the connected component $K$ of $M_c$ and period lattices be as in the theorem that compact level sets are tori. That is, $f$ is smooth, all brackets $\{f_i, f_j\}$ vanish, $K$ is compact and every point of $K$ is a regular point of $f$. Let $g^a(x)$ be as in the item on commuting Hamiltonian flows. Let $x_0 \in K$ and let $v_1, \dots, v_n$ be a $\mathbb{Z}$-basis of the period lattice of $K$.

Then there are an open ball $B \subseteq \mathbb{R}^n$ centred at $c$ and smooth maps $\sigma : B \to \mathcal{D}$ and $\hat v_1, \dots, \hat v_n : B \to \mathbb{R}^n$ with $\sigma(c) = x_0$, $\hat v_i(c) = v_i$ for every $i$, and $f(\sigma(y)) = y$ for every $y \in B$, such that the following hold.

1. (Neighbouring tori) If $y \in B$, then the connected component $K_y$ of $M_y$ containing $\sigma(y)$ is compact and all its points are regular points of $f$. We have $K_c = K$. Hence $K_y$ is smoothly diffeomorphic to the $n$-dimensional torus.
2. (A basis of the period lattice) If $y \in B$, then $\hat v_1(y), \dots, \hat v_n(y)$ is a $\mathbb{Z}$-basis of the period lattice of $K_y$.
3. (Coordinates) For $\theta \in \mathbb{R}^n$ and $y \in B$ put
   $$
   \begin{aligned}
   \Phi(\theta, y) &= g^{a}(\sigma(y)), \\
   a &= \frac{1}{2\pi}\sum_{i=1}^{n} \theta_i\hat v_i(y).
   \end{aligned}
   $$
   Then $\Phi : \mathbb{R}^n \times B \to \mathcal{D}$ is smooth, its total derivative is invertible at every point, $f(\Phi(\theta, y)) = y$, and
   $$
   \Phi(\mathbb{R}^n \times \{y\}) = K_y.
   $$
   We have $\Phi(\theta, y) = \Phi(\theta', y')$ exactly when $y = y'$ and $\theta - \theta' \in 2\pi\mathbb{Z}^n$.
4. (An open neighbourhood) $\mathcal{U} = \Phi(\mathbb{R}^n \times B)$ is an open set containing $K$, and $\mathcal{U} \cap M_y = K_y$ for every $y \in B$. The set $\mathcal{U}$ is invariant for every $x' = X_{f_i}(x)$, and if $H : \mathcal{D} \to \mathbb{R}$ is smooth with $\{H, f_i\} = 0$ for every $i$, it is also invariant for $x' = X_H(x)$.
5. (Shrinking) (1)–(4) remain true if $B$ is replaced by a smaller open ball centred at $c$ and $\sigma$ and $\hat v_i$ are restricted.

$M_y$ may have other connected components outside $\mathcal{U}$, and the theorem says nothing about them.
:::

## 직관

원환면 하나를 이해했으니 그 이웃을 봅니다. 보존량의 값 $c$를 조금 바꾸면 원환면이 조금 부풀거나 줄어들 것 같습니다. 양파의 껍질처럼 원환면이 차곡차곡 쌓인 그림입니다. 이것을 증명하려면 두 가지를 걱정해야 합니다.

첫째, $K$ 위에서는 $v_i$만큼 가면 제자리로 돌아왔지만 이웃한 준위집합에서는 조금 어긋날 수 있습니다. 어긋난 만큼 시각을 조금 고치면 다시 제자리로 돌아온다는 것이 역함수 정리의 내용입니다. 고친 시각이 $\hat v_i(y)$이고, $y$에 매끄럽게 의존합니다. $n = 1$이면 $\hat v_1(y)$는 에너지가 $y$인 해의 주기입니다.

둘째, 고친 시각들이 제자리로 돌아오는 시각을 모두 만들어 내는지 확인해야 합니다. $\hat v_i(y)$들의 정수 결합은 분명히 제자리로 돌아오는 시각이지만, $y \ne c$일 때 더 짧은 시각이 갑자기 나타날 수도 있지 않을까요? 콤팩트성이 이것을 막습니다. $K$에서 기본 칸 안의 출발점이 아닌 점은 출발점과 떨어져 있고, 출발점의 아주 가까이를 빼면 그 거리에 양수인 최솟값이 있습니다. $y$를 조금 바꾸어서는 이 거리가 $0$이 되지 않습니다.

그러면 $\mathcal{U}$의 점은 어느 껍질에 있는지를 말하는 $y$와 그 껍질 위의 자리를 말하는 $\theta$로 정해집니다. 이 좌표는 아직 정준좌표가 아닙니다. 정준좌표로 고치는 일은 따로 해야 합니다.

## 증명

:::idea
$(a, y)$를 $g^a(\sigma(y))$로 보내는 사상은 국소적으로 미분동형이다. $(v_i, c)$의 근방에서 이 사상을 거꾸로 풀어 $\sigma(y)$로 돌아오는 시각 $\hat v_i(y)$를 얻는다. 닫힌 평행체의 상이 불변인 콤팩트 집합이라는 것으로 이웃한 원환면을 얻고, 콤팩트 집합 위의 최솟값으로 더 짧은 주기가 없음을 보인다.
:::

:::hint
$\sigma$는 $x_0$에서 그래디언트들이 생성하는 방향으로 움직이며 $f = y$를 풀어서 얻는다.
:::

:::hint
$\mathcal{D}$ 전체에서 흐름이 완비라고 가정하지 않았다. 교환하는 해밀턴 흐름의 (6)으로 유계인 시각까지만 먼저 쓴다.
:::

:::hint
$\Phi(\theta, c) = \Phi(0, c)$이고 모든 $i$에서 $|\theta_i| \le \pi$이면 $\theta = 0$이다.
:::

:::proof
**준비.** $R = 1 + 3(\lVert v_1 \rVert + \cdots + \lVert v_n \rVert)$이라 하자. $f$의 정칙점 전체의 집합 $W$는 그래디언트들의 그람 행렬의 [[determinant|행렬식]]이 $0$이 아닌 점의 집합이므로 열린집합이고 $K \subseteq W$이다. 교환하는 해밀턴 흐름의 (6)을 이 $R$과 $W$에 써서 열린집합 $\mathcal{O} \supseteq K$를 얻는다. $x \in \mathcal{O}$이고 $a$, $b$, $a + b$의 성분의 절댓값이 $R$ 이하이면
$$
g^a(g^b(x)) = g^{a + b}(x) \in W \qquad (1)
$$
이다. 또 $f$는 흐름을 따라 일정하므로 $f(g^a(x)) = f(x)$이다.

**단면 $\sigma$.** $A = [Df(x_0)]$은 계수가 $n$인 $n \times 2n$ 행렬이다. $u \in \mathbb{R}^n$에서의 값이 $f(x_0 + A^Tu)$인 사상은 $0$의 근방에서 매끄럽고 $0$에서의 야코비 행렬은 $AA^T$이다. $AA^Tu = 0$이면 $\lVert A^Tu \rVert^2 = \langle AA^Tu, u \rangle = 0$이고 $A$의 행이 [[linear-independence|일차독립]]이므로 $u = 0$이다. 따라서 $AA^T$는 가역이고, 부분집합 위의 매끄러운 사상의 (1)의 (iii)에 의해 이 사상은 $0$의 근방에서 매끄러운 역을 갖는다. 그 역을 $u(y)$라 하고 $\sigma(y) = x_0 + A^Tu(y)$라 하면, $c$ 둘레의 어떤 열린 공 $B_0$에서 $\sigma$는 매끄럽고 $\sigma(y) \in \mathcal{O}$, $f(\sigma(y)) = y$, $\sigma(c) = x_0$이다.

**돌아오는 시각.** $a$의 모든 성분의 절댓값이 $R$보다 작고 $y \in B_0$일 때 $G(a, y) = g^a(\sigma(y))$라 하자. 매끄럽고 $f(G(a, y)) = y$, $\partial_{a_i}G = X_{f_i}(G)$이다. $DG(a, y)$는 가역이다. $\alpha, \beta \in \mathbb{R}^n$이고 $DG(a, y)(\alpha, \beta) = 0$이라 하자. $f \circ G$를 미분하면 $\beta = Df(G)DG(a, y)(\alpha, \beta) = 0$이고, 남은 식은 $\sum_{i=1}^{n} \alpha_iX_{f_i}(G) = 0$이다. $G(a, y) \in W$이므로 $\alpha = 0$이다.

$G(v_i, c) = g^{v_i}(x_0) = x_0$이다. $G$는 $(v_i, c)$의 어떤 근방 $N_i$에서 $x_0$의 열린 근방으로의 매끄러운 미분동형이므로, $c$에 가까운 $y$에서 $G(a, y') = \sigma(y)$인 $(a, y') \in N_i$가 정확히 하나 있고 $y$에 매끄럽게 의존한다. $f$의 값을 비교하면 $y' = y$이다. 이 $a$를 $\hat v_i(y)$라 하면 $\hat v_i$는 매끄럽고 $\hat v_i(c) = v_i$이며
$$
g^{\hat v_i(y)}(\sigma(y)) = \sigma(y) \qquad (2)
$$
이다. $c$를 중심으로 하는 열린 공 $B_1 \subseteq B_0$을 작게 잡아, 모든 $y \in B_1$에서 $\hat v_1(y), \dots, \hat v_n(y)$가 $\mathbb{R}^n$의 기저이고 $3\sum_{i=1}^{n} \lVert \hat v_i(y) \rVert < R$이게 한다. 열이 $\hat v_i(y)$인 행렬의 행렬식이 연속이므로 그렇게 할 수 있다.

**콤팩트 불변집합.** $y \in B_1$이라 하고
$$
\begin{aligned}
P_y &= \Bigl\{\sum_{i=1}^{n} s_i\hat v_i(y) : 0 \le s_i \le 1\Bigr\}, \\
T_y &= \{g^a(\sigma(y)) : a \in P_y\}
\end{aligned}
$$
라 하자. $T_y$는 콤팩트 집합 $[0, 1]^n$의 연속 상이므로 콤팩트이고, $T_y \subseteq W \cap M_y$이다. $a \in P_y$이고 $|s|$가 충분히 작으면 $a + se_k = \sum_{i=1}^{n} s_i\hat v_i(y)$의 계수는 모두 $-1$과 $2$ 사이에 있다. 이 '충분히'는 $a$와 무관하게 정할 수 있다. 계수가 $[0, 1]$에 들도록 $\hat v_i(y)$를 많아야 한 번씩 더하거나 빼서 $a + se_k = a' + m$으로 쓰자. $a' \in P_y$이고 $m$은 $\pm\hat v_i(y)$ 몇 개의 합이다. $R$의 선택에 의해 도중에 나오는 벡터의 성분의 절댓값은 모두 $R$보다 작으므로, 식 (1)과 식 (2)를 거듭 써서
$$
\begin{aligned}
\varphi^k_s(g^a(\sigma(y))) &= g^{a + se_k}(\sigma(y)) \\
&= g^{a'}(g^m(\sigma(y))) \\
&= g^{a'}(\sigma(y)) \in T_y
\end{aligned}
$$
이다. 식 (2)에서 $g^{-\hat v_i(y)}(\sigma(y)) = \sigma(y)$도 나온다. $T_y$의 점에서 출발한 $x' = X_{f_k}(x)$의 해는 짧은 시간 동안 $T_y$에 남고, 그 시간의 길이는 출발점과 무관하므로 모든 시각에서 $T_y$에 남는다. 곧 $T_y$는 모든 $x' = X_{f_k}(x)$에 대하여 불변인 콤팩트 집합이다.

따라서 교환하는 해밀턴 흐름의 (5)에 의해 모든 $a \in \mathbb{R}^n$에서 $g^a(\sigma(y)) \in T_y$가 정의되고, $\mathbb{R}^n$이 $T_y$에 작용한다. 임의의 $a$는 $P_y$의 원소와 $\hat v_i(y)$의 정수 결합의 합이므로 $T_y = \{g^a(\sigma(y)) : a \in \mathbb{R}^n\}$이다.

**사상 $\Phi$.** $\Phi$를 (3)의 식으로 $\mathbb{R}^n \times B_1$에서 정의한다. 만드는 도중의 점이 모두 $T_y$에 있고 흐름은 열린 정의역에서 매끄러우므로 $\Phi$는 매끄럽다. $f(\Phi(\theta, y)) = y$이고, 식 (2)와 작용이라는 것에 의해
$$
\Phi(\theta + 2\pi m, y) = \Phi(\theta, y) \quad (m \in \mathbb{Z}^n)
$$
이다. $\partial_{\theta_i}\Phi = (2\pi)^{-1}\sum_{k} \hat v_i(y)_kX_{f_k}(\Phi)$이고 $\hat v_i(y)$들이 기저이며 $\Phi(\theta, y) \in W$이므로 $\partial_{\theta_1}\Phi, \dots, \partial_{\theta_n}\Phi$는 일차독립이다. $G$에서와 같은 계산으로 $D\Phi(\theta, y)$는 가역이다. 따라서 $\Phi$는 열린집합을 열린집합으로 보낸다.

$T_y = \Phi(\mathbb{R}^n \times \{y\})$는 연결이고 콤팩트이다. 또 $M_y$에서 열린집합이다. $\Phi(\theta, y) \in T_y$이고 $N$이 $\theta$의 열린 근방이면 $\Phi(N \times B_1)$은 $\mathbb{R}^{2n}$의 열린집합이고, $f \circ \Phi$의 값이 $y$이므로 $M_y$와의 교집합은 $\Phi(N \times \{y\}) \subseteq T_y$이다. $T_y$는 콤팩트이므로 $M_y$에서 닫힌집합이기도 하다. $T_y$를 품는 $M_y$의 연결 부분집합은 [[connected-space|연결공간]]의 (1)에 의해 $T_y$뿐이므로 [[connected-component|연결 성분]]의 (6)에 의해 $T_y$는 $M_y$의 연결 성분이고, $\sigma(y) \in T_y$이므로 $T_y = K_y$이다. 특히 $K_c$는 $x_0$을 포함하는 성분 $K$이다. $T_y \subseteq W$이므로 (1)이 성립하고, $K_y$에 콤팩트 준위집합은 원환면을 쓸 수 있다.

**더 짧은 주기는 없다.** $D\Phi(0, c)$가 가역이므로 $0 < \rho < \pi$인 $\rho$가 있어 $\Phi$는 $\lVert \theta \rVert < \rho$, $\lVert y - c \rVert < \rho$인 $(\theta, y)$에서 단사이고 이런 $y$는 $B_1$에 든다. 집합
$$
\begin{aligned}
C = \{\theta \in \mathbb{R}^n : {}&\lVert \theta \rVert \ge \rho, \\
&|\theta_i| \le \pi \ (1 \le i \le n)\}
\end{aligned}
$$
는 콤팩트이고 공집합이 아니다. $\theta \in C$이면 $\Phi(\theta, c) \ne \Phi(0, c)$이다. $v_1, \dots, v_n$이 $K$의 주기 격자의 $\mathbb{Z}$-기저이므로 두 값이 같으면 $\theta \in 2\pi\mathbb{Z}^n$이고, $|\theta_i| \le \pi$에서 $\theta = 0$이 되어 $\lVert \theta \rVert \ge \rho$에 어긋나기 때문이다. $\Delta(\theta, y) = \lVert \Phi(\theta, y) - \Phi(0, y) \rVert$라 하자. [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)에 의해 $\Delta(\cdot, c)$는 $C$에서 양수인 최솟값 $\delta$를 갖는다. $\Delta$는 콤팩트 집합 $C \times \{y : \lVert y - c \rVert \le \rho/2\}$에서 [[continuous-on-compact-is-uniformly-continuous|고르게 연속]]이므로, $c$를 중심으로 하고 반지름이 $\rho/2$ 이하인 열린 공 $B$를 잡아 모든 $\theta \in C$, $y \in B$에서 $\Delta(\theta, y) > 0$이게 할 수 있다.

$\theta \in \mathbb{R}^n$, $y \in B$이고 $\Phi(\theta, y) = \Phi(0, y)$라 하자. $2\pi\mathbb{Z}^n$의 원소를 빼서 모든 $i$에서 $|\theta_i| \le \pi$라 해도 된다. $\theta \notin C$이므로 $\lVert \theta \rVert < \rho$이고, 단사이므로 $\theta = 0$이다. 곧
$$
\begin{aligned}
&\Phi(\theta, y) = \Phi(0, y) \text{이면} \\
&\theta \in 2\pi\mathbb{Z}^n
\end{aligned}
\qquad (3)
$$
이다.

**(2)** $y \in B$이고 $a$가 $K_y$의 주기 격자의 원소이면 $a = (2\pi)^{-1}\sum \theta_i\hat v_i(y)$로 쓸 때 $\Phi(\theta, y) = \Phi(0, y)$이므로 식 (3)에 의해 $a$는 $\hat v_i(y)$의 정수 결합이다. 거꾸로 $\hat v_i(y)$는 식 (2)에 의해 주기 격자의 원소이다. $\hat v_i(y)$들은 일차독립이므로 $\mathbb{Z}$-기저이다.

**(3)** 남은 것은 마지막 문장이다. $\Phi(\theta, y) = \Phi(\theta', y')$이면 $f$의 값에서 $y = y'$이고, 작용이므로 $\Phi(\theta - \theta', y) = \Phi(0, y)$이다. 식 (3)에 의해 $\theta - \theta' \in 2\pi\mathbb{Z}^n$이다. 거꾸로는 이미 보았다.

**(4)** $\Phi$가 열린집합을 열린집합으로 보내므로 $\mathcal{U}$는 열린집합이고 $K = K_c \subseteq \mathcal{U}$이다. $f(\Phi(\theta, y)) = y$이므로 $\mathcal{U} \cap M_y = \Phi(\mathbb{R}^n \times \{y\}) = K_y$이다. $F$가 $f_i$이거나 $H$이면 완전 적분가능계의 (4)에 의해 해는 $M_y$에 남고, 해의 자취는 연결이므로 $K_y$에 남는다. 따라서 $\mathcal{U}$는 불변이다.

**(5)** 위의 증명은 $B$를 더 작은 공으로 바꾸어도 그대로 성립한다.
:::

## 예시와 반례

:::example[진동자의 원환면들]
$n = 1$이고 $f_1 = \tfrac{1}{2}(p^2 + \nu^2q^2)$, $c > 0$이라 합시다. $\sigma(y) = (0, \sqrt{2y})$로 둘 수 있고 $\hat v_1(y) = 2\pi/\nu$입니다. 주기가 에너지에 의존하지 않으므로 $\hat v_1$은 상수함수입니다.
$$
\begin{aligned}
\Phi(\theta, y) = \Bigl(&\frac{\sqrt{2y}}{\nu}\sin\theta, \\
&\sqrt{2y}\cos\theta\Bigr)
\end{aligned}
$$
이고, $B$는 양수로 이루어진 열린구간입니다. $y$가 $0$에 가까워지면 타원이 한 점으로 줄어들고 그 점은 정칙점이 아니므로 $B$는 $0$을 품을 수 없습니다.
:::

:::example[주기가 달라지는 경우]
$n = 1$이고 $f_1 = \tfrac{1}{2}p^2 + \tfrac{1}{4}q^4$, $c > 0$이라 합시다. $(q(t), p(t))$가 에너지 $1$인 해이면 $\lambda > 0$에 대하여 $(\lambda q(\lambda t), \lambda^2p(\lambda t))$는 에너지 $\lambda^4$인 해입니다. 따라서 $T(1)$이 에너지 $1$인 해의 가장 작은 주기이면 $\hat v_1(y) = y^{-1/4}\,T(1)$입니다. 에너지가 커지면 주기가 짧아집니다.
:::

:::counterexample[정칙점이라는 가정이 없으면 돌아오는 시각이 매끄럽지 않다]
$n = 1$이고 $f_1 = \tfrac{1}{2}p^2 - \tfrac{1}{2}q^2 + \tfrac{1}{4}q^4$이라 합시다. $c = 0$인 준위집합은 원점에서 만나는 두 고리입니다. $y$가 $0$보다 조금 작으면 $M_y$는 닫힌 곡선 두 개이고, 조금 크면 두 고리를 함께 감싸는 닫힌 곡선 하나입니다. $y$가 $0$에 가까워지면 해가 원점 근처에서 오래 머물러 주기가 얼마든지 커집니다. $c = 0$의 둘레에서는 성분의 수도 바뀌고 주기도 이어지지 않습니다.
:::

:::counterexample[다른 성분에 대해서는 말할 수 없다]
$n = 1$이고 $f_1 = \tfrac{1}{2}p^2 + W(q)$이며, $W$는 두 우물을 갖고 왼쪽 우물의 바닥 $q_0$에서 $W(q_0) = c$, $W''(q_0) > 0$이고, 오른쪽 우물의 바닥에서는 $W$의 값이 $c$보다 작다고 합시다. $W$의 임계점은 두 바닥과 그 사이의 언덕 꼭대기뿐이고, $|q|$가 커지면 $W$는 얼마든지 커진다고 합시다. $M_c$는 오른쪽 우물의 닫힌 곡선 $K$와 점 $(q_0, 0)$으로 이루어집니다. $y$가 $c$보다 조금 크면 $M_y$의 성분은 닫힌 곡선 둘이고, 조금 작으면 오른쪽의 하나뿐입니다. $K$의 이웃 $K_y$는 두 경우에 모두 하나씩 있지만 $M_y$의 성분의 수는 $y$에 따라 달라집니다. 정리가 $\mathcal{U}$ 안의 성분만 말하는 까닭입니다.
:::

## 확인 질문

:::check[더 짧은 주기가 없다는 부분이 빠지면 증명의 무엇이 무너지는가?]
$\hat v_i(y)$의 정수 결합 전체가 $K_y$의 주기 격자의 부분군이라는 것만 남습니다. 그러면 $\Phi(\theta, y) = \Phi(\theta', y)$이면서 $\theta - \theta'$이 $2\pi\mathbb{Z}^n$에 들지 않는 일이 있을 수 있고, $\theta$는 $K_y$를 여러 겹으로 덮게 됩니다. 정칙점의 가정이 있을 때에는 콤팩트 집합 $C$ 위의 최솟값이 양수라는 것으로 이 일을 막습니다.
:::

:::check[σ 를 다른 매끄러운 단면으로 바꾸면 무엇이 바뀌는가?]
$\tau : B \to \mathcal{D}$가 매끄럽고 $\tau(y) \in K_y$이면 $y$마다 $\tau(y) = g^{a}(\sigma(y))$인 $a$가 있습니다. 주기 격자는 $K_y$의 점을 고르는 방법에 의존하지 않으므로 $\hat v_i(y)$는 그대로이고, $\Phi$의 각 $\theta$가 $y$에 의존하는 양만큼 옮겨집니다. 이 자유는 정준좌표를 만들 때 각을 고치는 데 쓰입니다.
:::
