---
title: 단체 사상의 실현
title_en: Realization of a Simplicial Map
aliases: [실현 사상, 단체 사상이 유도하는 연속 사상, 부분 복합체의 실현의 매장, realization of a simplicial map, induced map on realizations, geometric realization of a simplicial map]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 단체 사상 f 는 꼭짓점 e_v 를 e_{f(v)} 로 보내고 무게중심 좌표를 같은 상끼리 더하는 연속 사상 X_f 로 실현 사이를 잇는다. X_f 는 단체의 기하적 단체를 상의 기하적 단체 위로 보내고, 운반 단체를 f 로 옮기며, 항등과 합성을 지킨다. 단체 동형사상의 실현은 위상동형사상이고, 부분 복합체 L 의 실현 X_L 은 큰 실현 안의 X_K(L) 과 위상동형이다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, inverse-function, function-composition, image-and-preimage, finite-set, maximum-of-finite-set, real-number-arithmetic, order-properties-of-reals, real-function-space, standard-basis, linear-map, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, free-module-on-a-finite-set, euclidean-metric-on-rn, metric-space-examples, topology-examples, subspace-topology, open-ball, open-ball-is-open, continuous-map, subspace-and-continuity, continuity-of-maps-into-rn, homeomorphism, continuous-image-of-compact, connected-space, convex-set, abstract-simplicial-complex, subcomplex-and-skeleton, simplicial-complex-examples, simplicial-map, geometric-simplex, geometric-realization, realization-is-compact-hausdorff]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1절, Theorem 4.1.2 와 그 뒤 문단, p.54; 4.1.5 소절 첫 문단, p.63; 6.4 절 첫 문단, p.135"
    checked: original
    note: "출처 Theorem 4.1.2 는 꼭짓점 사이의 함수 f 가 한 단체를 이루는 꼭짓점을 L 의 단체를 이루는 꼭짓점으로 보내면, x = Σ t_i v_i 일 때 g(x) = Σ t_i f(v_i) 인 연속 사상 g : |K| → |L| 로 넓혀진다고 진술하고, 그 g 를 f 가 유도하는 단체 사상이라 부른다. 증명은 싣지 않는다. 그 뒤 문단은 f(v_i) 가 서로 다르기를 요구하지 않는다는 것, f(v_i) 가 서로 다르고 f 가 전단사이면 g 가 위상동형사상이 된다는 것, 두 단체 사상의 합성이 단체 사상이라는 것을 적는다. 이 항목의 (2)의 (iii)이 그 식이고, (3)이 연속, (4)가 합성, (5)가 위상동형이다. 출처의 '전단사' 조건을 이 항목은 단체 동형사상(역함수도 단체 사상)으로 둔다. 이 항목은 X_f 를 좌표의 식으로 정의하고, 그 식이 ℝ^{n_K} 위의 선형사상이라는 것(1)으로 연속을 얻는다. 4.1.5 소절 첫 문단(p.63)은 단체 사상을 각 단체를 같거나 낮은 차원의 단체 안으로 보내는 연속 사상 |K| → |L| 로 다시 말하고 그것이 Theorem 4.1.2 의 사상과 같다고 적는다(L3210–3213). (2)의 (iv)가 단체의 상에 관한 그 성질이다. 6.4 절 첫 문단(p.135)은 단체 사상이 꼭짓점에서의 값으로 정해지고 f(v_i) 가 서로 다를 필요가 없다는 것을, 2-단체 [v₀, v₁, v₂] 를 f(v₀) = v₀, f(v₁) = f(v₂) = v₁ 로 변 [v₀, v₁] 위에 접는 예로 보인다(L6803–6810). 예시 '삼각형을 변 위로 접기'가 같은 사상이다."
  - ref: robins-algebraic-topology
    loc: "Simplicial complexes 소절, arxiv_version.tex:348–349"
    checked: original
    note: "출처는 추상 단체 복합체를 유클리드 공간에 넣은 것(embedded complex)을 그 복합체의 geometric realization 이라 부른다. 이 항목의 (6)은 부분 복합체 L′ 의 실현 X_{L′} 과, K 의 실현 안에 놓인 X_K(L′) 이 위상동형이라는 것이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 직선 호모토피의 연속 증명을 통독하고 출처 Example 4.1.7 이 연속을 보이지 않는다는 것을 확인"
updated: 2026-12-17
---

:::statement
단체 복합체, 꼭짓점 집합 $V(K)$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이며, 단체 사상, 단체 동형사상, 집합의 상 $f(\sigma)$는 [[simplicial-map|단체 사상]]의 것이다. $m_K$, $n_K$, $e_{K,v}$, $\operatorname{conv}_K \sigma$, 실현 $X_K$, 운반 집합 $\operatorname{car}_K$, 부분 복합체의 실현 $X_K(L)$은 [[geometric-realization|기하적 실현]]의 것이고, 실현에는 그 항목의 위상을 준다. $\mathbb{R}^n$, $x_k$, $e_k$, 볼록 계수와 무게중심 좌표는 [[geometric-simplex|기하적 단체]]의 것이고, 선형사상은 [[linear-map|선형사상]]의 것이며, 실수의 합 $\sum$은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것, $\mathbb{R}^n$의 원소의 합 $\sum$은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. 위상동형사상과 $\simeq$는 [[homeomorphism|위상동형사상]]의 것이다.

**단체 사상의 실현.** $K$, $L$이 단체 복합체이고 $f : K \to L$이 단체 사상이라 하자. $K \ne \emptyset$이면 [[simplicial-map|단체 사상]]의 (7)에 의해 $L \ne \emptyset$이다. 이때 $x \in X_K$마다 $\mathbb{R}^{n_L}$의 원소 $X_f(x)$를 다음 좌표로 정한다. $j \in \{1, \dots, n_L\}$이고 $w = j + m_L - 1$이라 할 때, $w \in V(L)$이면
$$
X_f(x)_j = \sum_{v \in V_w} x_{v - m_K + 1},
$$
여기서 $V_w = \{v \in V(K) : f(v) = w\}$이고, $w \notin V(L)$이면 $X_f(x)_j = 0$이다. 곧 $X_f(x)$의 $w$의 자리 좌표는 $f$로 $w$에 가는 꼭짓점들의 자리 좌표의 합이다. 아래 (2)의 (i)에 의해 $X_f(x) \in X_L$이고, 이렇게 정한 함수 $X_f : X_K \to X_L$을 $f$의 **실현**이라 한다. $K = \emptyset$이면 $X_f$는 빈 함수 $X_\emptyset \to X_L$이다.

다음이 성립한다. 아래에서 $K$, $L$, $M$은 단체 복합체이고 $f : K \to L$, $g : L \to M$은 단체 사상이다.

1. (선형사상의 제한) $K \ne \emptyset$이라 하자. 위의 좌표의 식으로 $x \in \mathbb{R}^{n_K}$마다 $\mathbb{R}^{n_L}$의 원소를 대응시키는 함수 $T : \mathbb{R}^{n_K} \to \mathbb{R}^{n_L}$은 선형사상이고, 모든 $v \in V(K)$에서 $T(e_{K,v}) = e_{L,f(v)}$이며, $k - 1 + m_K \notin V(K)$인 $k \in \{1, \dots, n_K\}$에서 $T(e_k) = 0_{\mathbb{R}^{n_L}}$이다. $X_f$는 $T$를 $X_K$로 제한한 것이다.
2. (값과 운반 단체) $K \ne \emptyset$이라 하자.
   - (i) $x \in X_K$이면 $X_f(x) \in X_L$이고 $\operatorname{car}_L(X_f(x)) = f(\operatorname{car}_K(x))$이다.
   - (ii) $\sigma \in K$이고 $x \in \operatorname{conv}_K \sigma$이면 $X_f(x) \in \operatorname{conv}_L f(\sigma)$이고, $w \in f(\sigma)$에서 $X_f(x)$의 $e_{L,w}$에서의 무게중심 좌표는 $f(v) = w$인 $v \in \sigma$에 걸친 $x$의 $e_{K,v}$에서의 무게중심 좌표의 합이다. 특히 $v \in V(K)$이면 $X_f(e_{K,v}) = e_{L,f(v)}$이다.
   - (iii) $\sigma \in K$이고 $t : \sigma \to \mathbb{R}$가 함수이면 $\sum_{v \in \sigma} t(v)\,e_{K,v} \in \mathbb{R}^{n_K}$이고 $T$는 이것을 $\sum_{v \in \sigma} t(v)\,e_{L,f(v)}$로 보낸다. $t$가 볼록 계수이면 앞의 점은 $\operatorname{conv}_K \sigma$에 들고
     $$
     \begin{aligned}
     &X_f\Bigl(\sum_{v \in \sigma} t(v)\,e_{K,v}\Bigr) \\
     &\quad = \sum_{v \in \sigma} t(v)\,e_{L,f(v)}
     \end{aligned}
     $$
     이다.
   - (iv) $\sigma \in K$이면 $X_f(\operatorname{conv}_K \sigma) = \operatorname{conv}_L f(\sigma)$이다.
   - (v) $X_f$가 단사인 것은 정확히 $f : V(K) \to V(L)$이 단사일 때이다.
3. (연속) $X_f : X_K \to X_L$은 연속이다($K = \emptyset$이어도 된다).
4. (항등과 합성) $V(K)$ 위의 항등함수를 $K$에서 $K$로의 단체 사상으로 본 것의 실현은 $X_K$ 위의 항등함수이다. $g \circ f : K \to M$의 실현은 $X_g \circ X_f$이다.
5. (단체 동형사상) $f$가 단체 동형사상이면 $X_f$는 위상동형사상이고 그 역함수는 $X_{f^{-1}}$이다. 따라서 동형인 두 단체 복합체의 실현은 위상동형이다. 특히 $h : V(K) \to \mathbb{Z}$가 단사이면 [[simplicial-map|단체 사상]]의 (8)의 복합체 $h(K)$에 대하여 $X_K \simeq X_{h(K)}$이다.
6. (부분 복합체의 실현) $K \ne \emptyset$이고 $L'$이 $K$의 공집합이 아닌 부분 복합체이며 $\iota : V(L') \to V(K)$가 포함 함수라 하자. [[simplicial-map|단체 사상]]의 (6)의 (i)에 의해 $\iota : L' \to K$는 단체 사상이다.
   - (i) $y \in X_{L'}$이면 $v \in V(L')$의 자리에서 $X_\iota(y)_{v - m_K + 1} = y_{v - m_{L'} + 1}$이고, $V(L')$의 자리가 아닌 좌표는 $0$이다.
   - (ii) $X_\iota$는 단사이고 $X_\iota(X_{L'}) = X_K(L')$이다.
   - (iii) $X_\iota$를 $X_{L'}$에서 $X_K(L')$로의 함수로 본 것은 위상동형사상이다. 여기서 $X_K(L')$에는 $X_K$의(곧 $\mathbb{R}^{n_K}$의) 부분공간 위상을 준다. 따라서 $X_{L'} \simeq X_K(L')$이다.
:::

:::english
Simplicial complexes and vertex sets $V(K)$ are as in the entry on simplicial complexes, subcomplexes as in the entry on subcomplexes and skeleta, and simplicial maps, simplicial isomorphisms and images $f(\sigma)$ as in the entry on simplicial maps. $m_K$, $n_K$, $e_{K,v}$, $\operatorname{conv}_K \sigma$, the realization $X_K$, the carrier $\operatorname{car}_K$ and the realization $X_K(L)$ of a subcomplex are as in the entry on geometric realizations, and realizations carry the topology of that entry. $\mathbb{R}^n$, $x_k$, $e_k$, convex coefficients and barycentric coordinates are as in the entry on geometric simplices, linear maps as in the entry on linear maps, sums $\sum$ of reals as in the entry on sums over finite sets, and sums $\sum$ of elements of $\mathbb{R}^n$ as in the entry on sums over finite sets in abelian groups. Homeomorphisms and $\simeq$ are as in the entry on homeomorphisms.

**Realization of a simplicial map.** Let $K$, $L$ be simplicial complexes and $f : K \to L$ a simplicial map. If $K \ne \emptyset$, then $L \ne \emptyset$ by (7) of the entry on simplicial maps. For $x \in X_K$ define the element $X_f(x)$ of $\mathbb{R}^{n_L}$ by its coordinates: for $j \in \{1, \dots, n_L\}$ and $w = j + m_L - 1$, if $w \in V(L)$ then
$$
X_f(x)_j = \sum_{v \in V_w} x_{v - m_K + 1},
$$
where $V_w = \{v \in V(K) : f(v) = w\}$, and if $w \notin V(L)$ then $X_f(x)_j = 0$. Thus the coordinate of $X_f(x)$ at the place of $w$ is the sum of the coordinates at the places of the vertices sent to $w$ by $f$. By (2)(i) below, $X_f(x) \in X_L$, and the function $X_f : X_K \to X_L$ so defined is called the **realization** of $f$. If $K = \emptyset$, $X_f$ is the empty function $X_\emptyset \to X_L$.

The following hold, where $K$, $L$, $M$ are simplicial complexes and $f : K \to L$, $g : L \to M$ are simplicial maps.

1. (Restriction of a linear map) Let $K \ne \emptyset$. The function $T : \mathbb{R}^{n_K} \to \mathbb{R}^{n_L}$ assigning to each $x \in \mathbb{R}^{n_K}$ the element of $\mathbb{R}^{n_L}$ given by the coordinate formula above is a linear map, $T(e_{K,v}) = e_{L,f(v)}$ for every $v \in V(K)$, and $T(e_k) = 0_{\mathbb{R}^{n_L}}$ for every $k \in \{1, \dots, n_K\}$ with $k - 1 + m_K \notin V(K)$. $X_f$ is the restriction of $T$ to $X_K$.
2. (Values and carriers) Let $K \ne \emptyset$.
   - (i) If $x \in X_K$, then $X_f(x) \in X_L$ and $\operatorname{car}_L(X_f(x)) = f(\operatorname{car}_K(x))$.
   - (ii) If $\sigma \in K$ and $x \in \operatorname{conv}_K \sigma$, then $X_f(x) \in \operatorname{conv}_L f(\sigma)$, and for $w \in f(\sigma)$ the barycentric coordinate of $X_f(x)$ at $e_{L,w}$ is the sum, over the $v \in \sigma$ with $f(v) = w$, of the barycentric coordinates of $x$ at $e_{K,v}$. In particular $X_f(e_{K,v}) = e_{L,f(v)}$ for $v \in V(K)$.
   - (iii) If $\sigma \in K$ and $t : \sigma \to \mathbb{R}$ is a function, then $\sum_{v \in \sigma} t(v)\,e_{K,v} \in \mathbb{R}^{n_K}$ and $T$ sends it to $\sum_{v \in \sigma} t(v)\,e_{L,f(v)}$. If $t$ is a convex coefficient function, the former point lies in $\operatorname{conv}_K \sigma$ and
     $$
     \begin{aligned}
     &X_f\Bigl(\sum_{v \in \sigma} t(v)\,e_{K,v}\Bigr) \\
     &\quad = \sum_{v \in \sigma} t(v)\,e_{L,f(v)}.
     \end{aligned}
     $$
   - (iv) If $\sigma \in K$, then $X_f(\operatorname{conv}_K \sigma) = \operatorname{conv}_L f(\sigma)$.
   - (v) $X_f$ is injective exactly when $f : V(K) \to V(L)$ is injective.
3. (Continuity) $X_f : X_K \to X_L$ is continuous (also when $K = \emptyset$).
4. (Identity and composition) The realization of the identity function of $V(K)$, regarded as a simplicial map from $K$ to $K$, is the identity function of $X_K$. The realization of $g \circ f : K \to M$ is $X_g \circ X_f$.
5. (Simplicial isomorphisms) If $f$ is a simplicial isomorphism, then $X_f$ is a homeomorphism with inverse $X_{f^{-1}}$. Hence isomorphic simplicial complexes have homeomorphic realizations. In particular, if $h : V(K) \to \mathbb{Z}$ is injective, then $X_K \simeq X_{h(K)}$ for the complex $h(K)$ of (8) of the entry on simplicial maps.
6. (Realization of a subcomplex) Let $K \ne \emptyset$, let $L'$ be a nonempty subcomplex of $K$, and let $\iota : V(L') \to V(K)$ be the inclusion function. By (6)(i) of the entry on simplicial maps, $\iota : L' \to K$ is a simplicial map.
   - (i) If $y \in X_{L'}$, then $X_\iota(y)_{v - m_K + 1} = y_{v - m_{L'} + 1}$ at the places of $v \in V(L')$, and the coordinates at places not belonging to $V(L')$ are $0$.
   - (ii) $X_\iota$ is injective and $X_\iota(X_{L'}) = X_K(L')$.
   - (iii) $X_\iota$, regarded as a function from $X_{L'}$ to $X_K(L')$, is a homeomorphism, where $X_K(L')$ carries the subspace topology of $X_K$ (equivalently of $\mathbb{R}^{n_K}$). Hence $X_{L'} \simeq X_K(L')$.
:::

## 직관

실현의 점은 꼭짓점들에 얹은 무게입니다. 단체 사상 $f$는 꼭짓점을 꼭짓점으로 보내므로, 점 $x$의 무게를 그대로 들고 가서 $f(v)$에 얹으면 됩니다. 두 꼭짓점이 같은 곳으로 가면 그 무게를 더합니다. 이것이 정의의 식이고, 무게의 합은 그대로 $1$이며 음수가 생기지 않습니다. 무게가 양수인 꼭짓점들, 곧 운반 단체 $\sigma$는 $f(\sigma)$로 옮겨지고, $f$가 단체 사상이므로 $f(\sigma)$는 $L$의 단체입니다. 그래서 상이 실현 $X_L$ 안에 떨어집니다((2)의 (i)). 단체 사상이라는 조건이 쓰이는 곳은 이 한 곳입니다.

무게를 옮기는 식은 좌표의 합뿐이어서 $\mathbb{R}^{n_K}$ 전체에서 정의된 선형사상의 제한이고, 선형사상은 연속입니다((1), (3)). 그래서 출처가 단체마다 연속인 사상을 이어 붙이는 대신, 이 사이트는 붙이기를 따로 증명하지 않고도 연속을 얻습니다.

$f$가 한 단체 위에서 단사가 아니면 그 단체의 기하적 단체는 더 낮은 차원의 기하적 단체로 눌립니다. 그래도 상은 $\operatorname{conv}_L f(\sigma)$ 전체를 덮습니다((2)의 (iv)). 무게를 옮기는 일은 합성과 잘 맞으므로 $X_{g \circ f} = X_g \circ X_f$이고, 단체 동형사상은 역함수의 실현을 역으로 갖는 위상동형사상이 됩니다((4), (5)). 마지막으로 포함 함수의 실현은 좌표를 큰 $\mathbb{R}^{n_K}$의 제자리로 옮겨 적을 뿐이어서, 부분 복합체 $L'$의 실현 $X_{L'}$과 $K$의 실현 안의 $X_K(L')$은 같은 모양입니다((6)).

## 증명

:::idea
$X_f$는 좌표의 합으로 정해지므로 선형사상의 제한이고, 그래서 연속이다. 운반 집합은 "좌표가 $0$이 아닌 자리"이고 $0$ 이상인 수의 합이 $0$이 아닌 것은 어느 항이 $0$이 아닐 때이므로, 운반 집합이 $f$로 옮겨진다. 좌표의 합이 $1$이라는 것은 같은 상끼리 묶어 더하는 셈이다.
:::

:::hint
$x \in X_K$의 좌표는 $V(K)$의 자리가 아닌 곳에서 $0$이므로 $\sum_{k=1}^{n_K} x_k = \sum_{v \in V(K)} x_{v - m_K + 1}$입니다. 오른쪽을 $f(v)$의 값으로 조각내어 더하면 $X_f(x)$의 좌표의 합이 됩니다.
:::

:::proof
이 증명에서 "실수의 합 (6)"처럼 쓴 것은 [[sum-over-a-finite-set|유한집합 위의 합]]의 번호이고, "군의 합 (5)의 (i)"처럼 쓴 것은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 번호이며, "실현 (2)의 (i)"처럼 쓴 것은 [[geometric-realization|기하적 실현]]의 번호이다. [[geometric-simplex|기하적 단체]]의 증명에서처럼 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (8)의 (ii)와 (9)에 의해, 유한집합 $Y$와 함수 $u : Y \to \mathbb{R}^n$, $j \in \{1, \dots, n\}$에 대하여 (가) $\bigl(\sum_{y \in Y} u(y)\bigr)_j = \sum_{y \in Y} u(y)_j$이다. $K \ne \emptyset$일 때 $v \in V(K)$의 자리를 $\bar v = v - m_K + 1$, $w \in V(L)$의 $L$에서의 자리를 $\hat w = w - m_L + 1$로 줄여 쓴다. [[standard-basis|표준기저]]에 의해 $e_k$의 좌표는 $k$에서 $1$, 다른 곳에서 $0$이다.

**준비 (다).** $K \ne \emptyset$이고 $E \subseteq V(K)$이며 $x \in \mathbb{R}^{n_K}$의 좌표가 $\{\bar v : v \in E\}$에 들지 않는 모든 자리에서 $0$이라 하자. 그러면 $\sum_{k=1}^{n_K} x_k = \sum_{v \in E} x_{\bar v}$이다. 실제로 $v$에 $\bar v$를 대응시키는 함수는 단사이므로 $E$에서 $Q = \{\bar v : v \in E\} \subseteq \{1, \dots, n_K\}$로의 전단사이고, 실수의 합 (3)에 의해 $\sum_{v \in E} x_{\bar v} = \sum_{k \in Q} x_k$이며, $Q$ 밖의 좌표가 $0$이므로 실수의 합 (5)의 (iii)과 (2)의 (i)에 의해 이것은 $\sum_{k=1}^{n_K} x_k$이다. $x \in X_K$이면 실현 (2)의 (i)에 의해 $\operatorname{car}_K(x) \in K$이고, $V(K)$의 자리가 아닌 자리 $k$에서 $x_k \ne 0$이었다면 $k - 1 + m_K$가 $\operatorname{car}_K(x) \subseteq V(K)$에 들어야 하므로([[abstract-simplicial-complex|단체 복합체]]의 (1)), $x_k = 0$이다. 따라서 $x \in X_K$와 $E = \operatorname{car}_K(x)$, 또 $E = V(K)$에 (다)를 쓸 수 있다.

**(1)의 증명.** $x, y \in \mathbb{R}^{n_K}$이고 $\alpha$가 실수이면 $(x + y)_k = x_k + y_k$, $(\alpha x)_k = \alpha x_k$이므로([[real-function-space|실숫값 함수의 공간]]), 실수의 합 (4)의 (i)에 의해 $T(x + y)$와 $Tx + Ty$의 좌표가 같고 $T(\alpha x)$와 $\alpha Tx$의 좌표가 같다. 따라서 $T$는 (T-합)과 (T-배)를 만족하는 선형사상이다. $u \in V(K)$이면 $e_{K,u} = e_{\bar u}$의 $\bar v$ 자리 좌표는 $v = u$일 때 $1$이고 아니면 $0$이다. 그래서 $w \in V(L)$에서 $T(e_{K,u})_{\hat w}$는 $w = f(u)$이면 실수의 합 (5)의 (iii)과 (1)의 (iii)에 의해 $1$이고, $w \ne f(u)$이면 모든 항이 $0$이어서 (4)의 (iv)에 의해 $0$이다. $V(L)$의 자리가 아닌 좌표는 정의에 의해 $0$이므로 $T(e_{K,u}) = e_{f(u) - m_L + 1} = e_{L,f(u)}$이다. $k$가 $V(K)$의 자리가 아니면 $e_k$의 $\bar v$ 자리 좌표가 모두 $0$이므로 같은 이유로 $T(e_k) = 0_{\mathbb{R}^{n_L}}$이다. $X_f$의 정의는 $T$의 식을 $X_K$의 점에 쓴 것이다.

**(2)의 증명.** $K \ne \emptyset$이다. (i) $x \in X_K$이고 $\sigma = \operatorname{car}_K(x)$라 하자. 실현 (2)의 (i)에 의해 $x$의 좌표는 $0$ 이상이고 $\sigma \in K$이다. $w \in V(L)$이면 $X_f(x)_{\hat w}$는 $0$ 이상인 수의 합이므로 실수의 합 (4)의 (ii)에 의해 $0$ 이상이고, $V(L)$의 자리가 아닌 좌표는 $0$이다. $X_f(x)_{\hat w} \ne 0$이면 (4)의 (iv)에 의해 모든 항이 $0$일 수는 없으므로 $f(v) = w$이고 $x_{\bar v} \ne 0$인 $v \in V(K)$, 곧 $v \in \sigma$가 있어 $w \in f(\sigma)$이다. 거꾸로 $v \in \sigma$이고 $f(v) = w$이면 $x_{\bar v} > 0$이므로, 실수의 합 (5)의 (iii)을 $E = \{v\}$에 쓰면 $X_f(x)_{\hat w} \ge x_{\bar v} > 0$이다. $f(\sigma) \subseteq V(L)$이므로 이로써 $\operatorname{car}_L(X_f(x)) = f(\sigma)$이다. 좌표의 합은, $p(v) = \widehat{f(v)}$로 정한 $p : V(K) \to \{1, \dots, n_L\}$에 실수의 합 (6)과 (2)의 (i)을 쓰고(조각 $\{v \in V(K) : p(v) = j\}$는 $j = \hat w$이면 $V_w$이고 $V(L)$의 자리가 아닌 $j$이면 공집합이다) (다)를 쓰면
$$
\begin{aligned}
\sum_{j=1}^{n_L} X_f(x)_j &= \sum_{v \in V(K)} x_{\bar v} \\
&= \sum_{k=1}^{n_K} x_k = 1
\end{aligned}
$$
이다. [[simplicial-map|단체 사상]]의 정의에 의해 $f(\sigma) \in L$이므로 실현 (2)의 (i)에 의해 $X_f(x) \in X_L$이다.

(ii) $x \in \operatorname{conv}_K \sigma$이면 실현 (2)의 (ii)에 의해 $\operatorname{car}_K(x) \subseteq \sigma$이고, (i)에 의해 $\operatorname{car}_L(X_f(x)) \subseteq f(\sigma) \in L$이므로 실현 (2)의 (ii)에 의해 $X_f(x) \in \operatorname{conv}_L f(\sigma)$이다. 실현 (1)의 (iii)에 의해 무게중심 좌표는 자리 좌표이다. $w \in f(\sigma)$이면 $V_w$의 $\sigma$ 밖의 꼭짓점에서 $x$의 좌표는 $0$이므로 실수의 합 (5)의 (iii)에 의해 $X_f(x)_{\hat w} = \sum_{v \in \sigma \cap V_w} x_{\bar v}$이다. $e_{K,v} \in \operatorname{conv}_K\{v\}$에 이것을 쓰고 (1)을 쓰면 $X_f(e_{K,v}) = e_{L,f(v)}$이다.

(iii) [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 합]]의 정의에 의해 앞의 합은 $\mathbb{R}^{n_K}$의 원소이다. $T$는 (T-합)에 의해 덧셈군 사이의 준동형이므로 군의 합 (5)의 (i)과 (T-배), (1)에 의해 $T\bigl(\sum_{v \in \sigma} t(v)\,e_{K,v}\bigr) = \sum_{v \in \sigma} t(v)\,e_{L,f(v)}$이다. $t$가 볼록 계수이면 $x = \sum_{v \in \sigma} t(v)\,e_{K,v}$의 좌표는 (가)와 실수의 합 (5)의 (iii), (1)의 (iii)에 의해 $v \in \sigma$의 자리에서 $t(v)$이고 다른 곳에서 $0$이므로, 좌표는 $0$ 이상이고 (다)에 의해 그 합은 $\sum_{v \in \sigma} t(v) = 1$이며 $\operatorname{car}_K(x) \subseteq \sigma$이다. 실현 (1)의 (iii)에 의해 $x \in \operatorname{conv}_K \sigma \subseteq X_K$이고, $X_f(x) = T(x)$이다.

(iv) $\subseteq$는 (ii)이다. $y \in \operatorname{conv}_L f(\sigma)$라 하자. $v \in \sigma$이고 $v$가 집합 $\sigma \cap V_{f(v)}$의 최솟값([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1))이면 $t(v) = y_{\widehat{f(v)}}$, 아니면 $t(v) = 0$으로 두고, $x \in \mathbb{R}^{n_K}$를 $v \in \sigma$의 자리에서 $t(v)$, 다른 곳에서 $0$인 점으로 두자. $w \in f(\sigma)$이면 $\sigma \cap V_w$에서 $t$가 $0$이 아닐 수 있는 곳은 그 최솟값 하나뿐이므로 실수의 합 (5)의 (iii)과 (1)의 (iii)에 의해 $\sum_{v \in \sigma \cap V_w} t(v) = y_{\hat w}$이다. 그래서 실수의 합 (6)을 $f$로 쓰면 $\sum_{v \in \sigma} t(v) = \sum_{w \in f(\sigma)} y_{\hat w}$이고, 실현 (1)의 (iii)에 의해 $y$의 좌표는 $0$ 이상이고 $f(\sigma)$의 자리 밖에서 $0$이므로 (다)를 $L$에 쓰면 이것은 $1$이다. 따라서 $x$의 좌표는 $0$ 이상이고 합이 $1$이며 $\operatorname{car}_K(x) \subseteq \sigma$이므로 실현 (1)의 (iii)에 의해 $x \in \operatorname{conv}_K \sigma$이다. 이제 $w \in V(L)$이면 $X_f(x)_{\hat w} = \sum_{v \in \sigma \cap V_w} t(v)$는 $w \in f(\sigma)$일 때 $y_{\hat w}$이고, $w \notin f(\sigma)$일 때 $\sigma \cap V_w = \emptyset$이어서 실수의 합 (1)의 (ii)에 의해 $0 = y_{\hat w}$이다. $V(L)$의 자리가 아닌 좌표는 둘 다 $0$이므로 $X_f(x) = y$이다.

(v) $f$가 단사가 아니면 $u \ne v$이고 $f(u) = f(v)$인 꼭짓점이 있고, (ii)에 의해 $X_f(e_{K,u}) = X_f(e_{K,v})$이며 실현 (1)의 (i)에 의해 $e_{K,u} \ne e_{K,v}$이다. $f$가 단사이면 $w \in f(V(K))$마다 $V_w$는 원소가 하나뿐이어서 실수의 합 (1)의 (iii)에 의해 $X_f(x)_{\widehat{f(v)}} = x_{\bar v}$이다. 그래서 $X_f(x) = X_f(x')$이면 $x$와 $x'$는 $V(K)$의 모든 자리에서 좌표가 같고, 다른 자리에서는 (다)의 앞에서 본 것처럼 둘 다 $0$이므로 $x = x'$이다.

**(3)의 증명.** $K = \emptyset$이면 $X_\emptyset = \emptyset$에서 가는 함수의 역상은 모두 $\emptyset$이고, 이것은 $X_\emptyset$의 위상 $\{\emptyset\}$의 원소이므로 [[continuous-map|연속]]의 정의에 의해 $X_f$는 연속이다. $K \ne \emptyset$이면 (1)의 $T$는 선형사상이므로 [[continuity-of-maps-into-rn|ℝⁿ 으로 가는 함수의 연속]]의 (4)의 (iii)에 의해 연속이고, [[subspace-and-continuity|부분공간과 연속]]의 (2)에 의해 $X_K$로의 제한이 연속이다. (2)의 (i)에 의해 그 값은 모두 $X_L$에 들고 $X_L$에는 $\mathbb{R}^{n_L}$의 부분공간 위상을 주므로, 같은 항목의 (3)의 (i)에 의해 $X_f : X_K \to X_L$은 연속이다.

**(4)의 증명.** $K = \emptyset$이면 세 함수가 모두 빈 함수이다. $K \ne \emptyset$이고 $f$가 항등함수이면 $v \in V(K)$에서 $V_v = \{v\}$이고 $m_L = m_K$, $n_L = n_K$이므로 $X_f(x)_{\bar v} = x_{\bar v}$이며, $V(K)$의 자리가 아닌 좌표는 둘 다 $0$이다. 따라서 $X_f(x) = x$이다. 합성: $x \in X_K$이고 $u \in V(M)$이라 하자. $V(L)$의 자리가 아닌 $X_f(x)$의 좌표는 $0$이므로 정의에 의해
$$
\begin{aligned}
&X_g(X_f(x))_{u - m_M + 1} \\
&\quad = \sum_{w \in V(L),\ g(w) = u} \ \sum_{v \in V_w} x_{\bar v}
\end{aligned}
$$
이다. 집합 $\{v \in V(K) : g(f(v)) = u\}$를 $f(v)$의 값으로 조각내면 조각은 $g(w) = u$인 $w \in V(L)$의 $V_w$이므로, 실수의 합 (6)에 의해 이것은 $X_{g \circ f}(x)$의 같은 자리 좌표와 같다. $V(M)$의 자리가 아닌 좌표는 둘 다 $0$이다.

**(5)의 증명.** [[simplicial-map|단체 사상]]의 정의와 (5)에 의해 $f^{-1} : L \to K$는 단체 사상이고 $f^{-1} \circ f$, $f \circ f^{-1}$은 $V(K)$, $V(L)$ 위의 항등함수이다. (4)에 의해 $X_{f^{-1}} \circ X_f$와 $X_f \circ X_{f^{-1}}$은 $X_K$, $X_L$ 위의 항등함수이고, (3)에 의해 둘 다 연속이므로 [[homeomorphism|위상동형사상]]의 (5)에 의해 $X_f$는 위상동형사상이고 그 역함수는 $X_{f^{-1}}$이다. 마지막 문장은 [[simplicial-map|단체 사상]]의 (8)이다.

**(6)의 증명.** (i) $\iota$의 $V_v$는 $v \in V(L')$이면 $\{v\}$이므로 실수의 합 (1)의 (iii)에 의해 그 자리 좌표는 $y_{v - m_{L'} + 1}$이다. (ii) $\iota$는 단사이므로 (2)의 (v)에 의해 $X_\iota$는 단사이다. $y \in X_{L'}$이면 (2)의 (i)에 의해 $\operatorname{car}_K(X_\iota(y)) = \operatorname{car}_{L'}(y) \in L'$이므로 실현 (4)의 (i)에 의해 $X_\iota(y) \in X_K(L')$이다. 거꾸로 $\sigma \in L'$이면 (2)의 (iv)에 의해 $\operatorname{conv}_K \sigma = X_\iota(\operatorname{conv}_{L'} \sigma) \subseteq X_\iota(X_{L'})$이므로 $X_K(L') \subseteq X_\iota(X_{L'})$이다. (iii) [[realization-is-compact-hausdorff|실현은 콤팩트 하우스도르프 공간이다]]의 (1)의 (iii)과 (2)에 의해 $X_{L'}$은 콤팩트이고 $X_K$는 하우스도르프이며, (3)에 의해 $X_\iota$는 연속인 단사이므로 [[continuous-image-of-compact|콤팩트 집합의 연속 상]]의 (3)의 (ii)에 의해 $X_\iota$를 상 $X_K(L')$으로의 함수로 본 것은 위상동형사상이다. 그 상에 주는 $X_K$의 부분공간 위상은 [[subspace-topology|부분공간 위상]]의 (4)에 의해 $\mathbb{R}^{n_K}$의 부분공간 위상과 같다.
:::

## 예시와 반례

:::example[삼각형을 변 위로 접기]
$K$를 $\{0, 1, 2\}$ 위의 꽉 찬 단체, $L$을 $\{0, 1\}$ 위의 꽉 찬 단체([[simplicial-complex-examples|단체 복합체의 예]]의 (1))로 두고 $f(0) = 0$, $f(1) = 1$, $f(2) = 1$로 두면, $K$의 모든 단체의 상은 $\{0, 1\}$의 공집합이 아닌 부분집합이므로 $f$는 단체 사상이고 $\{0, 1, 2\}$와 $\{1, 2\}$에서 퇴화합니다. $m_K = m_L = 0$, $n_K = 3$, $n_L = 2$이고 정의에 의해
$$
X_f(x_1, x_2, x_3) = (x_1, x_2 + x_3)
$$
입니다. 예컨대 무게중심 $(1/3, 1/3, 1/3)$은 $(1/3, 2/3)$으로 가고, 운반 단체 $\{0, 1, 2\}$는 $f(\{0, 1, 2\}) = \{0, 1\}$로 갑니다((2)의 (i)). 변 $\operatorname{conv}_K\{1, 2\}$는 점 $e_{L,1} = (0, 1)$ 하나로 눌리고, 삼각형 전체는 선분 $X_L$ 전체를 덮습니다((2)의 (iv)).
:::

:::example[변 하나를 삼각형 테두리 안에 놓기]
$K$를 $\{0, 1, 2\}$ 위의 단체의 둘레, $L' = \{\{1\}, \{2\}, \{1, 2\}\}$를 그 부분 복합체로 두면 $m_{L'} = 1$, $n_{L'} = 2$이므로 $X_{L'}$은 $\mathbb{R}^2$의 선분 $\operatorname{conv}\{e_1, e_2\}$이고, $X_K$는 $\mathbb{R}^3$ 안에 있습니다. (6)의 (i)에 의해 포함 함수의 실현은
$$
X_\iota(y_1, y_2) = (0, y_1, y_2)
$$
이고, 그 상은 $\mathbb{R}^3$ 안의 변 $\operatorname{conv}_K\{1, 2\} = X_K(L')$입니다. (6)의 (iii)에 의해 두 선분은 위상동형입니다. [[geometric-realization|기하적 실현]]의 확인 질문 '부분 복합체의 실현'에서 다른 공간에 놓였던 두 집합이 이 사상으로 이어집니다.
:::

:::counterexample[이어진 두 꼭짓점을 떨어진 두 점으로 보내는 꼭짓점 함수]
$K = \{\{0\}, \{1\}, \{0, 1\}\}$, $L = \{\{0\}, \{1\}\}$이고 $f$가 $\{0, 1\}$ 위의 항등함수이면, $f(\{0, 1\}) = \{0, 1\} \notin L$이므로 $f$는 단체 사상이 아닙니다. 이때 정의의 식을 그대로 쓰면 모든 점이 자기 자신으로 가고, $(1/2, 1/2) \in X_K$는 운반 집합이 $\{0, 1\}$인 점 그대로여서 $X_L$에 들지 않습니다. 사실 $e_{K,0}$을 $e_{L,0}$으로, $e_{K,1}$을 $e_{L,1}$로 보내는 연속함수 $X_K \to X_L$은 하나도 없습니다. $X_K = \operatorname{conv}\{e_1, e_2\}$는 볼록이므로 [[convex-set]]의 (5)에 의해 연결이고, $X_L = \{e_1, e_2\}$의 두 점은 거리가 $\sqrt{2}$여서 $\{e_1\} = B(e_1, 1) \cap X_L$이고 $\{e_2\} = B(e_2, 1) \cap X_L$이므로, [[open-ball-is-open|열린 공은 열린집합이다]]의 (1)과 [[subspace-topology|부분공간 위상]]의 정의에 의해 둘 다 $X_L$의 열린집합입니다. 그런 연속함수가 있다면 두 열린집합의 역상은 $X_K$의 열린집합이고, 서로 만나지 않으며 합집합이 $X_K$이고 각각 $e_{K,0}$, $e_{K,1}$을 품으므로 $X_K$의 분리가 되어 [[connected-space|연결공간]]의 정의와 어긋납니다.
:::

## 확인 질문

:::check[한 점으로 보내는 사상의 실현]
$K$가 공집합이 아니고 $L = \{\{5\}\}$이며 $f$가 모든 꼭짓점을 $5$로 보내는 함수이면 $X_f$는 무엇입니까?

---

[[simplicial-map|단체 사상]]의 (7)에 의해 $f$는 단체 사상입니다. $m_L = 5$, $n_L = 1$이므로 $X_L = \{e_1\} \subseteq \mathbb{R}^1$이고, $X_f(x)$의 유일한 좌표는 모든 꼭짓점의 자리 좌표의 합, 곧 $1$입니다. 따라서 $X_f$는 모든 점을 $e_1$로 보내는 상수함수입니다.
:::

:::check[접는 사상은 단사인가]
첫 예시의 $X_f$는 단사입니까?

---

아닙니다. $f(1) = f(2)$이므로 (2)의 (v)에 의해 단사가 아니고, 실제로 $e_{K,1} = (0, 1, 0)$과 $e_{K,2} = (0, 0, 1)$이 둘 다 $(0, 1)$로 갑니다.
:::

:::check[이름을 바꾼 복합체]
$K = \{\{0\}, \{1\}, \{0, 1\}\}$이고 $h(v) = v + 10$이면 $X_K$와 $X_{h(K)}$는 어떤 관계입니까?

---

$h(K) = \{\{10\}, \{11\}, \{10, 11\}\}$이고 $m_{h(K)} = 10$, $n_{h(K)} = 2$이므로 두 실현은 $\mathbb{R}^2$의 같은 선분 $\operatorname{conv}\{e_1, e_2\}$입니다. (5)의 위상동형사상 $X_h$는 정의의 식에서 그 선분 위의 항등함수입니다. 꼭짓점에 같은 수를 더하면 자리가 바뀌지 않기 때문입니다.
:::
