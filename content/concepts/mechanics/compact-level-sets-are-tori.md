---
title: 콤팩트 준위집합은 원환면
title_en: Compact Level Sets Are Tori
aliases: [리우빌 원환면, 불변 원환면, 리우빌–아르놀트 정리의 첫 부분, Liouville tori, invariant tori, Liouville–Arnold theorem on tori]
kind: theorem
field: mechanics
msc: ["70H06", "37J35"]
level: undergrad
summary: 서로 푸아송 괄호가 0 인 함수 n개의 준위집합의 콤팩트 연결 성분에서 기울기가 모두 독립이면, 해밀턴 흐름들이 그 위에 ℝⁿ 의 추이적 작용을 만들고 한 점을 고정하는 시각의 집합은 격자이며, 그 성분은 n차원 원환면과 매끄럽게 미분동형이다.
requires: [completely-integrable-system, commuting-hamiltonian-flows, invariant-set-of-an-autonomous-system, orbit-of-an-autonomous-system, orbit-of-an-action, stabilizer-and-fixed-points, group-action, discrete-subgroup-has-basis, lattice-in-rn, connected-component, connected-space, continuous-image-of-connected, continuous-image-of-compact, components-of-a-manifold, smooth-manifold-in-rn, tangent-space-of-a-manifold, local-parametrization-of-a-manifold, derivative-of-a-map-between-manifolds, regular-value-of-a-smooth-map, smooth-map-on-a-subset, compact-space, heine-borel-in-rn, periodicity-of-trigonometric-functions, cosine-and-sine, basis, linear-independence, subspace-topology, torus, injective-surjective-bijective, homeomorphism, simply-connected-space, sphere-is-simply-connected, fundamental-group-of-torus]
proof: full
sources:
  - ref: dunajski-integrable-systems
    loc: "1.2절, Theorem 1.2.2, p.9; 부록 A, pp.86–87"
    checked: original
    note: "출처도 교환하는 흐름이 만드는 ℝⁿ 의 작용과 고정군으로 증명한다. 출처는 고정군을 격자라 부르면서 유한 부분군이라고도 적는데, 여기서는 이산 부분군임을 보인다. 준위집합이 콤팩트일 때 고정군의 기저의 길이가 n 인 까닭은 출처에 적혀 있지 않고, 여기서는 증명의 '셋째 단계'가 그 까닭이다. 출처는 준위집합 전체가 콤팩트이고 연결이라고 가정하고, 여기서는 콤팩트 연결 성분 하나를 다룬다."
  - ref: cannas-symplectic-geometry
    loc: "5.5절, Theorem 5.14 와 그 앞 문단, p.71; 그 뒤의 문단, p.72"
    checked: original
    note: "출처는 흐름이 완비이면 준위집합의 성분이 직선들과 원들의 곱이라는 더 넓은 진술을 증명의 개요와 함께 적는다. 반례 '콤팩트가 아닌 준위집합'의 두 경우는 출처의 진술에서 원의 개수가 0 과 1 인 경우이다."
  - ref: teschl-ode-dynamical-systems
    loc: "8.4절, p.245"
    checked: original
    note: "출처는 보존량의 공통 준위집합이 콤팩트이면 n차원 원환면과 미분동형이라고 증명 없이 적는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인(독립 검토 없음). 정칙점·콤팩트 조건이 빠진 설명 문장과 각운동량이 음수일 때 틀린 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$, $\mathcal{D}$, $X_F$, $\{F, G\}$, 정칙점, 준위집합 $M_c$는 [[completely-integrable-system|완전 적분가능계]]의 것이고, $g^a(x)$는 [[commuting-hamiltonian-flows|교환하는 해밀턴 흐름]]의 것이다. $f = (f_1, \dots, f_n) : \mathcal{D} \to \mathbb{R}^n$은 매끄럽고 모든 $i$, $j$에서 $\{f_i, f_j\} = 0$이라 하자. $c \in \mathbb{R}^n$이고 $K$는 $M_c$의 [[connected-component|연결 성분]]이며, $K$는 [[compact-space|콤팩트]]이고 $K$의 모든 점은 $f$의 정칙점이라 하자. $K$는 연결 성분이므로 공집합이 아니다. 격자와 $\mathbb{Z}$-기저는 [[lattice-in-rn|ℝⁿ 의 격자]]의 것이다.

**$n$차원 원환면.** $\theta \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
\mathrm{e}(\theta) = (&\cos\theta_1, \sin\theta_1, \dots, \\
&\cos\theta_n, \sin\theta_n)
\end{aligned}
$$
이라 하고, $\mathbb{T}^n = \{\mathrm{e}(\theta) : \theta \in \mathbb{R}^n\} \subseteq \mathbb{R}^{2n}$을 **$n$차원 원환면**($n$-dimensional torus)이라 한다. 원 $n$개의 [[smooth-manifold-in-rn|곱]]이고, $\mathbb{T}^1$은 원이다. $\mathbb{T}^2$는 원 두 개의 곱공간인 [[torus|원환면]]과 [[homeomorphism|위상동형]]이다. $\mathbb{T}^n$은 콤팩트이고 연결인 $n$차원 다양체이다. 다음이 성립한다.

1. (흐름의 작용) $K$는 $M_c$에서 열린집합이고 $n$차원 다양체이며, 모든 $x' = X_{f_i}(x)$에 대하여 불변이다. 따라서 $K$의 점에서 출발한 이 방정식들의 최대 해는 모든 시각에서 있고, $a \cdot x = g^a(x)$는 $\mathbb{R}^n$의 $K$ 위의 [[group-action|작용]]이다.
2. (추이적이고 고정군은 격자이다) 이 작용은 [[orbit-of-an-action|추이적]]이다. 집합
   $$
   \Gamma = \{a \in \mathbb{R}^n : g^a(x) = x\}
   $$
   는 $x \in K$를 고르는 방법에 의존하지 않고 $\mathbb{R}^n$의 격자이다. $\Gamma$를 $K$의 **주기 격자**(period lattice)라 한다.
3. (원환면) $x_0 \in K$이고 $v_1, \dots, v_n$이 $\Gamma$의 $\mathbb{Z}$-기저라 하자. $\theta \in \mathbb{R}^n$에서
   $$
   \Theta(\theta) = g^{(\theta_1v_1 + \cdots + \theta_nv_n)/2\pi}(x_0)
   $$
   라 하면 $\Theta : \mathbb{R}^n \to K$는 매끄러운 전사이고, 모든 $\theta$에서 $D\Theta(\theta)$는 단사이며, $\Theta(\theta) = \Theta(\theta')$인 것은 정확히 $\theta - \theta' \in 2\pi\mathbb{Z}^n$일 때이다. $\mathrm{e}(\theta)$를 $\Theta(\theta)$로 보내는 사상 $\mathbb{T}^n \to K$는 [[smooth-map-on-a-subset|매끄러운 미분동형]]이다.
4. ($n = 1$) $n = 1$이면 $K$는 $x' = X_{f_1}(x)$의 [[orbit-of-an-autonomous-system|주기해]] 하나의 궤도이고, $T$가 그 가장 작은 주기이면 $\Gamma = T\mathbb{Z}$이다.
:::

:::english
Let $n$, $\mathcal{D}$, $X_F$, $\{F, G\}$, regular points and the level sets $M_c$ be as in the item on completely integrable systems, and $g^a(x)$ as in the item on commuting Hamiltonian flows. Let $f = (f_1, \dots, f_n) : \mathcal{D} \to \mathbb{R}^n$ be smooth with $\{f_i, f_j\} = 0$ for all $i$, $j$. Let $c \in \mathbb{R}^n$ and let $K$ be a connected component of $M_c$ such that $K$ is compact and every point of $K$ is a regular point of $f$. Being a connected component, $K$ is nonempty. Lattices and $\mathbb{Z}$-bases are as defined earlier.

**The $n$-dimensional torus.** For $\theta \in \mathbb{R}^n$ put
$$
\begin{aligned}
\mathrm{e}(\theta) = (&\cos\theta_1, \sin\theta_1, \dots, \\
&\cos\theta_n, \sin\theta_n),
\end{aligned}
$$
and call $\mathbb{T}^n = \{\mathrm{e}(\theta) : \theta \in \mathbb{R}^n\} \subseteq \mathbb{R}^{2n}$ the **$n$-dimensional torus**. It is a product of $n$ circles, and $\mathbb{T}^1$ is the circle. $\mathbb{T}^2$ is homeomorphic to the torus, the product space of two circles. $\mathbb{T}^n$ is a compact connected $n$-dimensional manifold. The following hold.

1. (The action of the flows) $K$ is open in $M_c$, is an $n$-dimensional manifold, and is invariant for every $x' = X_{f_i}(x)$. Hence the maximal solutions of these equations starting in $K$ exist for all times, and $a \cdot x = g^a(x)$ is an action of $\mathbb{R}^n$ on $K$.
2. (Transitivity, and the stabilizer is a lattice) This action is transitive. The set
   $$
   \Gamma = \{a \in \mathbb{R}^n : g^a(x) = x\}
   $$
   does not depend on the choice of $x \in K$ and is a lattice in $\mathbb{R}^n$. We call $\Gamma$ the **period lattice** of $K$.
3. (The torus) Let $x_0 \in K$ and let $v_1, \dots, v_n$ be a $\mathbb{Z}$-basis of $\Gamma$. For $\theta \in \mathbb{R}^n$ put
   $$
   \Theta(\theta) = g^{(\theta_1v_1 + \cdots + \theta_nv_n)/2\pi}(x_0).
   $$
   Then $\Theta : \mathbb{R}^n \to K$ is smooth and surjective, $D\Theta(\theta)$ is injective for every $\theta$, and $\Theta(\theta) = \Theta(\theta')$ exactly when $\theta - \theta' \in 2\pi\mathbb{Z}^n$. The map $\mathbb{T}^n \to K$ sending $\mathrm{e}(\theta)$ to $\Theta(\theta)$ is a smooth diffeomorphism.
4. (The case $n = 1$) If $n = 1$, then $K$ is the orbit of a single periodic solution of $x' = X_{f_1}(x)$, and $\Gamma = T\mathbb{Z}$ if $T$ is its minimal period.
:::

## 직관

$K$ 위에 서 있는 사람에게 단추가 $n$개 있다고 합시다. $i$번째 단추를 누르고 있으면 $f_i$의 흐름을 따라 움직입니다. 괄호가 $0$이므로 누르는 차례는 결과에 영향을 주지 않고, 단추마다 얼마 동안 눌렀는지 $(a_1, \dots, a_n)$만이 도착점을 정합니다. $K$는 $n$차원이고 단추 $n$개가 서로 독립인 방향으로 움직이므로, 가까운 점은 모두 갈 수 있습니다. $K$는 이어져 있으므로 먼 점까지도 갈 수 있습니다.

그러면 $\mathbb{R}^n$ 전체가 $K$ 위에 펼쳐집니다. $\mathbb{R}^n$은 끝이 없고 $K$는 콤팩트이므로 어딘가에서 제자리로 돌아와야 합니다. 제자리로 돌아오게 하는 $a$들의 집합이 $\Gamma$입니다. 돌아오는 방향이 $n$개보다 적으면 남은 방향으로는 끝없이 멀어지게 되어 콤팩트라는 것에 어긋납니다. 그래서 $\Gamma$는 $n$개의 방향을 모두 갖는 격자입니다.

격자의 기본 칸 하나를 잘라 마주 보는 면을 붙인 것이 $K$입니다. $n = 2$이면 평행사변형의 마주 보는 변을 붙여 도넛의 겉면을 얻습니다. 곡면의 종류가 많은데도 도넛만 나오는 까닭은, 모든 점에서 서로 독립인 방향으로 움직이고 서로 교환하는 두 흐름이 있는 콤팩트 연결 곡면이 그것뿐이기 때문입니다.

## 증명

:::idea
작용의 궤도는 $K$에서 열려 있으므로 연결인 $K$에는 궤도가 하나뿐이다. 고정군은 이산이므로 $\mathbb{Z}$-기저를 갖고, 기저의 길이가 $n$보다 작으면 $K$ 위에 유계가 아닌 연속함수가 생긴다.
:::

:::hint
$a$를 $g^a(x)$로 보내는 사상의 $a$에서의 미분은 $X_{f_1}, \dots, X_{f_n}$을 열로 갖는다. 이것은 접공간으로 가는 동형사상이다.
:::

:::hint
$\Gamma$를 품는 $n$차원보다 작은 부분공간이 있으면, 그 부분공간에서 $0$인 일차함수를 $K$로 내려보낼 수 있다.
:::

:::hint
$\Theta$가 국소적으로 미분동형이고 $\Theta(\theta)$와 $\mathrm{e}(\theta)$가 같은 점들을 겹치게 한다는 것을 확인한다.
:::

:::proof
**원환면.** 원은 $1$차원 다양체이므로 ℝᴺ 안의 매끄러운 다양체의 (3)에 의해 $\mathbb{T}^n$은 $n$차원 다양체이다. $\mathbb{T}^n$은 연결인 $\mathbb{R}^n$의 연속 상이므로 연결이고, 콤팩트 집합 $[0, 2\pi]^n$의 연속 상이므로 콤팩트이다([[continuous-image-of-connected|연결공간의 연속 상]], [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]). $D\mathrm{e}(\theta)$의 열들은 $0$이 아니고 서로 다른 자리에만 성분을 가지므로 $D\mathrm{e}(\theta)$는 단사이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3′)에 의해 $\mathrm{e}(\theta) = \mathrm{e}(\theta')$인 것은 정확히 $\theta - \theta' \in 2\pi\mathbb{Z}^n$일 때이다. $\mathbb{T}^2$의 점의 처음 두 성분과 나머지 두 성분을 짝짓는 사상은 $\mathbb{T}^2$에서 원 두 개의 곱공간으로의 연속인 전단사이고, 콤팩트 공간에서 하우스도르프 공간으로 가므로 위상동형사상이다.

**(1)** $M_c^{\circ}$가 $M_c$에 드는 정칙점의 집합이라 하자. 완전 적분가능계의 (2)에 의해 $n$차원 다양체이고 $M_c$에서 열린집합이다. $K \subseteq M_c^{\circ}$이고 $K$는 $M_c$의 가장 큰 연결 부분집합의 하나이므로 $M_c^{\circ}$의 연결 성분이기도 하다. [[components-of-a-manifold|다양체의 연결 성분]]의 (2)에 의해 $K$는 $M_c^{\circ}$에서, 따라서 $M_c$에서 열린집합이고 $n$차원 다양체이다.

$x \in K$이고 $\varphi : I \to \mathcal{D}$가 $x$에서 출발한 $x' = X_{f_i}(x)$의 최대 해라 하자. 완전 적분가능계의 (4)에 의해 $\varphi(I) \subseteq M_c$이고, $\varphi(I)$는 구간의 연속 상이므로 $x$를 품는 연결집합이다. 연결 성분의 (2)에 의해 $\varphi(I) \subseteq K$이다. 곧 $K$는 불변이고, 나머지는 교환하는 해밀턴 흐름의 (5)의 (i)이다.

**(2)** $x \in K$에 대하여 $\gamma_x(a) = g^a(x)$라 하자. 교환하는 해밀턴 흐름의 (5)의 (ii)에 의해 $\gamma_x : \mathbb{R}^n \to K$는 매끄럽고, $D\gamma_x(a)$의 열은 $X_{f_1}(g^a(x)), \dots, X_{f_n}(g^a(x))$이다. 이것은 완전 적분가능계의 (2)에 의해 $K$의 $g^a(x)$에서의 접공간의 기저이므로 $D\gamma_x(a)$는 $\mathbb{R}^n$에서 접공간으로의 동형사상이다. [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (5)에 의해 $\mathbb{R}^n$의 모든 점은 $\gamma_x$가 $K$에서 열린집합으로의 매끄러운 미분동형이 되는 열린 근방을 갖는다. 특히 $\gamma_x$는 열린집합을 $K$에서 열린집합으로 보낸다.

첫째 단계는 추이성이다. 궤도 $\gamma_x(\mathbb{R}^n)$은 모두 $K$에서 열린집합이고 $K$를 분할한다. 궤도 하나와 나머지 궤도들의 합집합은 만나지 않는 열린집합이고 합치면 $K$이다. $K$가 연결이므로 나머지는 공집합이고 궤도는 하나이다. $K \ne \emptyset$이므로 작용은 추이적이다.

둘째 단계는 고정군이다. $x, y \in K$이면 $y = g^b(x)$인 $b$가 있다. $g^a(x) = x$이면 $g^a(y) = g^{a + b}(x) = g^b(g^a(x)) = y$이고, 거꾸로도 같다. 따라서 $\Gamma$는 $x$에 의존하지 않는다. $\Gamma$는 [[stabilizer-and-fixed-points|안정자와 고정점]]의 (1)에 의해 덧셈군 $\mathbb{R}^n$의 부분군이다. $\gamma_x$는 $0$의 어떤 근방에서 단사이므로 $\varepsilon > 0$이 있어 $\lVert a \rVert < \varepsilon$인 $a \in \Gamma$는 $0$뿐이다. [[discrete-subgroup-has-basis|이산 부분군의 기저]]의 (1)과 (3)에 의해 $\Gamma$는 이산이고, $\mathbb{R}$ 위에서 일차독립인 $\mathbb{Z}$-기저 $v_1, \dots, v_r$($0 \le r \le n$)을 갖는다.

셋째 단계는 $r = n$이다. $r < n$이라 하자. $v_1, \dots, v_r$이 생성하는 부분공간은 $\mathbb{R}^n$이 아니므로 $0$이 아닌 $u \in \mathbb{R}^n$이 있어 모든 $k$에서 $\langle u, v_k \rangle = 0$이다. 따라서 모든 $a \in \Gamma$에서 $\langle u, a \rangle = 0$이다. $g^a(x) = g^{a'}(x)$이면 $a - a' \in \Gamma$이므로 $\langle u, a \rangle = \langle u, a' \rangle$이다. 그래서 $\lambda(g^a(x)) = \langle u, a \rangle$로 함수 $\lambda : K \to \mathbb{R}$가 정해진다. $\gamma_x$가 국소적으로 미분동형이므로 $\lambda$는 $K$의 모든 점의 근방에서 매끄러운 역과 일차함수의 합성이고, 연속이다. $K$는 콤팩트이고 공집합이 아니므로 $\lambda$는 유계이다. 그러나 $\lambda(g^{su}(x)) = s\lVert u \rVert^2$은 $s$가 커지면 얼마든지 커진다. 모순이므로 $r = n$이고 $v_1, \dots, v_n$은 $\mathbb{R}^n$의 기저이다. 곧 $\Gamma$는 격자이다.

**(3)** $B$가 $k$번째 열이 $v_k$인 행렬이면 $\Theta(\theta) = \gamma_{x_0}\bigl((2\pi)^{-1}B\theta\bigr)$이다. $B$는 가역이므로 $\Theta$는 $\gamma_{x_0}$처럼 매끄러운 전사이고 미분이 단사이며 국소적으로 미분동형이다. $\Theta(\theta) = \Theta(\theta')$인 것은 정확히 $(2\pi)^{-1}B(\theta - \theta') \in \Gamma = B\mathbb{Z}^n$, 곧 $\theta - \theta' \in 2\pi\mathbb{Z}^n$일 때이다. 이것은 $\mathrm{e}(\theta) = \mathrm{e}(\theta')$와 같은 조건이므로 $\mathrm{e}(\theta)$를 $\Theta(\theta)$로 보내는 사상 $h : \mathbb{T}^n \to K$가 잘 정해지고 전단사이다. $\mathrm{e} : \mathbb{R}^n \to \mathbb{T}^n$도 미분이 접공간으로의 동형사상이므로 국소적으로 미분동형이다. $h$는 $\mathbb{T}^n$의 점의 근방에서 $\mathrm{e}$의 매끄러운 국소 역과 $\Theta$의 합성이고, $h^{-1}$은 $K$의 점의 근방에서 $\Theta$의 매끄러운 국소 역과 $\mathrm{e}$의 합성이다. 부분집합 위의 매끄러운 사상의 (5)와 (7)에 의해 둘 다 매끄럽다.

**(4)** $n = 1$이면 (2)에 의해 $K = \{g^a(x) : a \in \mathbb{R}\}$은 $x$에서 출발한 해의 궤도이다. $\Gamma$는 $\mathbb{R}$의 격자이므로 $0$이 아닌 원소를 갖고, $x$가 정칙점이므로 $X_{f_1}(x) \ne 0$이고 $x$는 평형점이 아니다. 따라서 이 해는 주기해이고, 그 가장 작은 주기가 $T$이면 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 (3)의 (ii)에 의해 $\Gamma = T\mathbb{Z}$이다.
:::

## 예시와 반례

:::example[진동자 둘]
$n = 2$이고 $f_i = \tfrac{1}{2}(p_i^2 + \nu_i^2q_i^2)$, $c_1 > 0$, $c_2 > 0$이라 합시다. $M_c$는 $(q_1, p_1)$ 평면의 타원과 $(q_2, p_2)$ 평면의 타원의 곱이고, 콤팩트이고 연결이며 모든 점이 정칙점입니다. $i$번째 진동자는 시각 $2\pi/\nu_i$마다 제자리로 돌아오므로
$$
\begin{aligned}
\Gamma = \{&(2\pi m_1/\nu_1,\ 2\pi m_2/\nu_2) : \\
&m_1, m_2 \in \mathbb{Z}\}
\end{aligned}
$$
입니다. $c_2$를 $0$으로 보내면 둘째 타원이 한 점으로 줄어들고, $M_c$는 원환면이 아니라 타원 하나가 됩니다. 이때 $M_c$의 점은 정칙점이 아닙니다.
:::

:::counterexample[콤팩트가 아닌 준위집합]
$n = 2$이고 $f_1 = p_1$, $f_2 = p_2$이면 모든 점이 정칙점이지만 $M_c = \{(q, c) : q \in \mathbb{R}^2\}$은 평면입니다. 작용은 추이적이고 $\Gamma = \{0\}$입니다. $f_1$을 $\tfrac{1}{2}(p_1^2 + q_1^2)$으로 바꾸고 $c_1 > 0$으로 두면 $M_c$는 원과 직선의 곱이고 $\Gamma = \{(2\pi m, 0) : m \in \mathbb{Z}\}$입니다. 두 경우 모두 $\Gamma$의 기저의 길이가 $2$보다 작습니다. (2)에서 $\Gamma$가 격자라는 결론은 $K$가 콤팩트라는 가정에서 나옵니다.
:::

:::counterexample[정칙점이 아닌 점을 품은 준위집합]
$n = 1$이고 $f_1 = \tfrac{1}{2}p^2 - \tfrac{1}{2}q^2 + \tfrac{1}{4}q^4$이라 합시다. $M_0$은 $p^2 = q^2 - \tfrac{1}{2}q^4$인 점의 집합이고, 원점에서 두 고리가 만나는 $8$자 모양입니다. 콤팩트이고 연결이지만 원과 [[homeomorphism|위상동형]]이 아닙니다. 원에서는 한 점을 빼도 연결이고, $M_0$에서는 원점을 빼면 $q > 0$인 부분과 $q < 0$인 부분으로 나뉘기 때문입니다. 원점에서 $\operatorname{grad} f_1 = 0$이므로 정리의 가정이 성립하지 않습니다. 실제로 이 점은 평형점이고, 고리 위의 해는 원점에 다가가기만 하고 유한한 시각에는 닿지 않습니다.
:::

## 확인 질문

:::check[M_c 에 콤팩트인 성분과 콤팩트가 아닌 성분이 함께 있을 수 있는가?]
있습니다. $n = 1$이고 $H = \tfrac{1}{2}p^2 + q^2 - q^3$이라 하고 $0 < c < \tfrac{4}{27}$로 둡니다. $q^2 - q^3 \le c$인 $q$는 $0$을 품은 닫힌구간과 $\tfrac{2}{3}$보다 큰 곳에서 시작하는 끝없는 구간으로 나뉩니다. 앞의 것 위에 놓인 성분은 닫힌 곡선이고 뒤의 것 위에 놓인 성분은 유계가 아닙니다. 정리는 성분 하나하나에 대한 것이므로 앞의 성분에만 씁니다.
:::

:::check[구면과 미분동형인 콤팩트 연결 성분이 n = 2 일 때 나올 수 있는가?]
모든 점이 정칙점이면 나올 수 없습니다. 그런 성분은 (3)에 의해 $\mathbb{T}^2$와도 미분동형이므로, 구면과 $\mathbb{T}^2$가 위상동형이 됩니다. 그런데 구면은 [[sphere-is-simply-connected|구면의 단일연결성]]의 (4)에 의해 단일연결이고, $\mathbb{T}^2$와 위상동형인 원환면은 [[fundamental-group-of-torus|원환면의 기본군]]의 (6)의 (iii)에 의해 단일연결이 아닙니다. 단일연결은 위상동형으로 보존되므로([[simply-connected-space|단일연결 공간]]의 (3)) 모순입니다. 정칙점이라는 가정이 없으면 다른 모양이 나올 수 있습니다. 진동자 둘에서 $c_2 = 0$이면 원이 나옵니다.
:::
