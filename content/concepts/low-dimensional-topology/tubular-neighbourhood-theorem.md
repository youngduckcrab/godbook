---
title: 콤팩트 다양체의 관 근방
title_en: "Tubular Neighbourhoods of Compact Manifolds"
aliases: ["관 근방", "관 근방 정리", "관 반지름", "법벡터의 집합", "tubular neighbourhood", "tubular neighborhood theorem", "normal bundle"]
kind: theorem
field: low-dimensional-topology
msc: ["57R40", "58A05"]
level: undergrad
summary: "콤팩트 다양체에 충분히 가까운 점은 다양체의 점과 그 점에서의 짧은 법벡터의 합으로 꼭 한 가지로, 매끄럽게 적힌다. 가까운 점을 가장 가까운 다양체의 점으로 보내는 매끄러운 사상을 얻고, 거리가 일정한 값 이하인 점의 집합이 경계가 있는 다양체임을 보이며, 연속 사상과 연속 변형을 매끄러운 것으로 바꾼다."
requires: [smooth-map-on-a-subset, smooth-manifold-in-rn, local-parametrization-of-a-manifold, tangent-space-of-a-manifold, derivative-of-a-map-between-manifolds, regular-value-of-a-smooth-map, manifold-with-boundary, smooth-manifold-examples, preimage-examples, smooth-approximation-on-compact-sets, distance-to-a-set, orthogonal-complement, orthogonal-projection, heine-borel-in-rn, compact-space, closed-subset-of-compact, rn-identifications-and-concatenation, rules-for-k-times-continuously-differentiable-maps, jacobian-matrix, transpose, rank-nullity-theorem, linear-map, subspace-topology, path-connected-space, homotopy-of-maps, projection-onto-a-closed-convex-set]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "Section 5.3, p. 101–102, 105; Section 5.6, Proposition 5.15 와 Lemma 5.16, p. 108"
    checked: original
    note: "출처는 콤팩트이고 경계 없는 다양체의 점과 법벡터의 쌍에 합을 대응시키는 사상을 두고, 영벡터가 있는 곳에서 미분이 동형임과 콤팩트성으로 길이가 작은 법벡터에서 그 사상이 매장임을 보인다. 단사인 까닭은 앞에서 매장의 집합이 열려 있음을 보인 논증과 같다고 적는다. 이 항목의 (1), (3), (4)가 이것이고, 단사는 콤팩트 집합을 덮는 공 유한 개에서 직접 얻는다. p. 105 는 콤팩트 다양체에서 나가는 매끄러운 사상을 관 근방의 사영과 합성해 관 근방까지 늘린다. Proposition 5.15 는 다양체 사이의 연속 사상을 다항식으로 근사한 뒤 과녁의 관 근방의 사영과 합성해 매끄럽게 만들고, Lemma 5.16 은 가까운 두 사상을 잇는 선분을 사영해 호모토피를 얻는다. (7)의 (i)과 (ii)가 이것이고, 이 항목은 정의역을 콤팩트 집합으로 둔다."
  - ref: allcock-shivkumar-differential-topology
    loc: "Theorem 2.4.1, p. 26–27"
    checked: original
    note: "같은 정리를 부분다양체에 대해 진술하고, 법벡터의 집합이 다양체라는 것을 p. 26 에서 설명한다. p. 27 의 증명에는 'This is mostly a sketch.' 라는 여백의 말이 있다. 출처는 콤팩트를 가정하지 않고, 영벡터가 있는 곳의 어떤 근방에서 합이 미분동형이라고 말한다. 이 항목은 콤팩트를 가정하고 모든 점에서 같은 반지름을 얻는다."
  - ref: martelli-geometric-topology
    loc: "1.1.10 Tubular neighbourhood, Theorem 1.1.11, p.12"
    checked: original
    note: "법다발에서 부분다양체의 열린 근방으로 가며 영벡터의 자리를 그대로 두는 미분동형으로 관 근방을 정하고, 닫힌 부분다양체에는 관 근방이 있으며 움직임을 허락하면 하나뿐이라고 증명 없이 적는다. (4)는 유클리드 공간 안의 콤팩트 다양체에서 이 존재를 말한 것이고, 근방을 거리로 정한다. 하나뿐이라는 것은 이 항목에서 다루지 않는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
매끄러운 사상과 매끄러운 미분동형은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이고, 다양체는 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]], 국소 매개화는 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]], 접공간은 [[tangent-space-of-a-manifold|다양체의 접공간]], 경계가 있는 다양체와 $\operatorname{bdry}$, 바깥쪽 벡터는 [[manifold-with-boundary|경계가 있는 다양체]]의 것이다. $\operatorname{dist}(x, M)$은 [[distance-to-a-set|점과 집합 사이의 거리]], 직교 여공간 $E^\perp$는 [[orthogonal-complement|직교 여공간]], $\operatorname{proj}_E$는 [[orthogonal-projection|직교사영]]의 것이고, $x \frown y$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 것이다. $N$은 자연수, $m$은 $0$ 이상인 정수, $M \subseteq \mathbb{R}^N$은 $m$차원 다양체이다.

**법벡터의 집합.** $p \in M$에서 $(T_pM)^\perp$의 원소를 $p$에서의 $M$의 **법벡터**(normal vector)라 하고
$$
\begin{aligned}
&E(M) = \{p \frown w : \\
&\quad p \in M,\ w \in (T_pM)^\perp\} \subseteq \mathbb{R}^{2N}
\end{aligned}
$$
으로 쓴다. 보통 법다발(normal bundle)이라 부르는 것이다. $\theta : E(M) \to \mathbb{R}^N$을 $\theta(p \frown w) = p + w$로 정한다. $\delta > 0$이고 $M \ne \emptyset$일 때
$$
\begin{aligned}
&E_\delta(M) = \{p \frown w \in E(M) : \\
&\quad \lVert w \rVert < \delta\}, \\
&U_\delta(M) = \{x \in \mathbb{R}^N : \\
&\quad \operatorname{dist}(x, M) < \delta\}
\end{aligned}
$$
로 쓴다. $U_\delta(M)$은 $\mathbb{R}^N$의 열린집합이다.

**관 반지름.** $\theta(E_\delta(M)) = U_\delta(M)$이고 $z$에서의 값이 $\theta(z)$인 함수 $E_\delta(M) \to U_\delta(M)$이 매끄러운 미분동형이면 양수 $\delta$를 $M$의 **관 반지름**이라 하고 $U_\delta(M)$을 $M$의 **관 근방**(tubular neighbourhood)이라 한다.

다음이 성립한다. (1)–(3)에서는 $M$이 [[compact-space|콤팩트]]라고 가정하지 않는다.

1. (법벡터의 집합은 다양체이다) $E(M)$은 $N$차원 다양체이다. $M$이 콤팩트이고 $R \ge 0$이면 $\{p \frown w \in E(M) : \lVert w \rVert \le R\}$은 콤팩트이다.
2. (그 접공간)
   - (i) $p \in M$이면
     $$
     \begin{aligned}
     &T_{p \frown 0_{\mathbb{R}^N}}E(M) = \{v \frown w : \\
     &\quad v \in T_pM,\ w \in (T_pM)^\perp\}
     \end{aligned}
     $$
     이다.
   - (ii) $m \ge 1$이고 $\psi : U \to \mathbb{R}^N$이 $M$의 $m$차원 국소 매개화이며 $\psi(u) = p$이고 $p \frown w \in E(M)$이라 하자. $T_{p \frown w}E(M)$은, $\xi \in \mathbb{R}^m$과 $\eta \in \mathbb{R}^N$이 모든 $i \in \{1, \dots, m\}$에서
     $$
     \begin{aligned}
     &\langle \eta, \partial_i\psi(u) \rangle \\
     &\quad + \xi_1\langle w, \partial_1\partial_i\psi(u) \rangle + \cdots \\
     &\quad + \xi_m\langle w, \partial_m\partial_i\psi(u) \rangle = 0
     \end{aligned}
     $$
     을 만족하는 $D\psi(u)\xi \frown \eta$ 전체의 집합이다.
3. (합의 미분) $\theta$는 매끄럽고, $p \in M$, $v \in T_pM$, $w \in (T_pM)^\perp$이면 $d_{p \frown 0_{\mathbb{R}^N}}\theta(v \frown w) = v + w$이다. 따라서 $d_{p \frown 0_{\mathbb{R}^N}}\theta : T_{p \frown 0_{\mathbb{R}^N}}E(M) \to \mathbb{R}^N$은 동형사상이다.

(4)–(7)에서 $M$은 콤팩트이고 공집합이 아니다. 이때 [[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (6)에 의해 $m < N$이다.

4. (관 근방 정리) $M$의 관 반지름이 있다. $\delta$가 $M$의 관 반지름이고 $0 < \delta' \le \delta$이면 $\delta'$도 $M$의 관 반지름이다.
5. (가장 가까운 점) $\delta$가 $M$의 관 반지름이면, $x \in U_\delta(M)$마다 $x - r(x) \in (T_{r(x)}M)^\perp$이고 $\lVert x - r(x) \rVert < \delta$인 $r(x) \in M$이 정확히 하나 있다. 이렇게 정한 $r : U_\delta(M) \to M$에 대하여 다음이 성립한다.
   - (i) $r$은 매끄럽고, $p \in M$이면 $r(p) = p$이다. $p \frown w \in E_\delta(M)$이면 $r(p + w) = p$이다.
   - (ii) $x \in U_\delta(M)$이면 $\lVert x - r(x) \rVert = \operatorname{dist}(x, M)$이고, $q \in M$이고 $q \ne r(x)$이면 $\lVert x - r(x) \rVert < \lVert x - q \rVert$이다. 곧 $r(x)$는 $x$에 가장 가까운 $M$의 하나뿐인 점이다.
   - (iii) $p \in M$이면 $Dr(p) = \operatorname{proj}_{T_pM}$이다. $x \in U_\delta(M)$이고 $h \in \mathbb{R}^N$이면 $Dr(x)h \in T_{r(x)}M$이고 $\langle x - r(x), Dr(x)h \rangle = 0$이다.
6. (거리가 $\varepsilon$ 이하인 점) $\delta$가 $M$의 관 반지름이고 $0 < \varepsilon < \delta$이면
   $$
   \begin{aligned}
   &N_\varepsilon(M) = \{x \in \mathbb{R}^N : \\
   &\quad \operatorname{dist}(x, M) \le \varepsilon\}
   \end{aligned}
   $$
   은 경계가 있는 콤팩트 $N$차원 다양체이고, $\operatorname{bdry} N_\varepsilon(M) = \{x \in \mathbb{R}^N : \operatorname{dist}(x, M) = \varepsilon\}$이다. $x \in \operatorname{bdry} N_\varepsilon(M)$이고 $v \in \mathbb{R}^N$이면, $v$가 바깥쪽 벡터인 것은 정확히 $\langle x - r(x), v \rangle > 0$일 때이다. 특히 $x - r(x)$는 바깥쪽 벡터이다. 또 $x \in U_\delta(M)$에서의 값이 $\operatorname{dist}(x, M)^2$인 함수는 매끄럽고, 그 $x$에서의 미분은 $h \in \mathbb{R}^N$을 $2\langle x - r(x), h \rangle$로 보낸다.
7. ($M$으로 가는 사상을 매끄럽게 바꾸기) $\delta$가 $M$의 관 반지름, $L$이 자연수, $X \subseteq \mathbb{R}^L$이 콤팩트이고 $Z = \{te_1 \frown x : 0 \le t \le 1,\ x \in X\} \subseteq \mathbb{R}^{1+L}$이라 하자.
   - (i) $f : X \to M$이 연속이고 $\eta > 0$이면, 모든 $x \in X$에서 $\lVert g(x) - f(x) \rVert < \eta$인 매끄러운 $g : X \to M$이 있다. 여기에 더해, 모든 $x \in X$에서 $H(0_{\mathbb{R}^1} \frown x) = f(x)$이고 $H(e_1 \frown x) = g(x)$인 연속인 $H : Z \to M$이 있도록 $g$를 잡을 수 있다.
   - (ii) $f_0, f_1 : X \to M$이 매끄럽고 모든 $x \in X$에서 $\lVert f_0(x) - f_1(x) \rVert < \delta$이면, 모든 $x \in X$에서 $H(0_{\mathbb{R}^1} \frown x) = f_0(x)$이고 $H(e_1 \frown x) = f_1(x)$인 매끄러운 $H : Z \to M$이 있다.
   - (iii) $f_0, f_1 : X \to M$이 매끄럽고, 모든 $x \in X$에서 $G(0_{\mathbb{R}^1} \frown x) = f_0(x)$이고 $G(e_1 \frown x) = f_1(x)$인 연속인 $G : Z \to M$이 있으면, 같은 두 조건을 만족하는 매끄러운 $H : Z \to M$이 있다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be an $m$-dimensional manifold, $m \ge 0$. The elements of $(T_pM)^\perp$ are the **normal vectors** of $M$ at $p$, and $E(M) = \{p \frown w : p \in M,\ w \in (T_pM)^\perp\} \subseteq \mathbb{R}^{2N}$; this is usually called the normal bundle. Put $\theta(p \frown w) = p + w$. For $\delta > 0$ and $M \ne \emptyset$ let $E_\delta(M)$ be the set of $p \frown w \in E(M)$ with $\lVert w \rVert < \delta$ and let $U_\delta(M)$ be the open set of $x$ with $\operatorname{dist}(x, M) < \delta$. If $\theta$ restricts to a smooth diffeomorphism $E_\delta(M) \to U_\delta(M)$, we call $\delta$ a **tube radius** of $M$ and $U_\delta(M)$ a **tubular neighbourhood** of $M$. In (1)–(3) $M$ need not be compact.

1. (The set of normal vectors is a manifold) $E(M)$ is an $N$-dimensional manifold. If $M$ is compact and $R \ge 0$, the set of $p \frown w \in E(M)$ with $\lVert w \rVert \le R$ is compact.
2. (Its tangent spaces)
   - (i) For $p \in M$, $T_{p \frown 0}E(M) = \{v \frown w : v \in T_pM,\ w \in (T_pM)^\perp\}$.
   - (ii) Let $m \ge 1$, let $\psi$ be a local parametrization of $M$ with $\psi(u) = p$ and let $p \frown w \in E(M)$. Then $T_{p \frown w}E(M)$ is the set of all $D\psi(u)\xi \frown \eta$ with $\langle \eta, \partial_i\psi(u) \rangle + \xi_1\langle w, \partial_1\partial_i\psi(u) \rangle + \cdots + \xi_m\langle w, \partial_m\partial_i\psi(u) \rangle = 0$ for all $i$.
3. (Derivative of the sum) $\theta$ is smooth and $d_{p \frown 0}\theta(v \frown w) = v + w$ for $v \in T_pM$, $w \in (T_pM)^\perp$. So $d_{p \frown 0}\theta$ is an isomorphism onto $\mathbb{R}^N$.

In (4)–(7) $M$ is compact and nonempty. Then $m < N$.

4. (Tubular neighbourhood theorem) $M$ has a tube radius. If $\delta$ is a tube radius and $0 < \delta' \le \delta$, so is $\delta'$.
5. (Nearest point) Let $\delta$ be a tube radius. For each $x \in U_\delta(M)$ there is exactly one $r(x) \in M$ with $x - r(x) \in (T_{r(x)}M)^\perp$ and $\lVert x - r(x) \rVert < \delta$. The map $r : U_\delta(M) \to M$ satisfies the following.
   - (i) $r$ is smooth, $r(p) = p$ for $p \in M$, and $r(p + w) = p$ for $p \frown w \in E_\delta(M)$.
   - (ii) $\lVert x - r(x) \rVert = \operatorname{dist}(x, M)$, and $\lVert x - r(x) \rVert < \lVert x - q \rVert$ for $q \in M$ with $q \ne r(x)$. So $r(x)$ is the unique point of $M$ nearest to $x$.
   - (iii) $Dr(p) = \operatorname{proj}_{T_pM}$ for $p \in M$. For $x \in U_\delta(M)$ and $h \in \mathbb{R}^N$, $Dr(x)h \in T_{r(x)}M$ and $\langle x - r(x), Dr(x)h \rangle = 0$.
6. (Points at distance at most $\varepsilon$) Let $\delta$ be a tube radius and $0 < \varepsilon < \delta$. Then $N_\varepsilon(M) = \{x : \operatorname{dist}(x, M) \le \varepsilon\}$ is a compact $N$-dimensional manifold with boundary and $\operatorname{bdry} N_\varepsilon(M) = \{x : \operatorname{dist}(x, M) = \varepsilon\}$. For $x$ in this boundary, $v \in \mathbb{R}^N$ is outward exactly when $\langle x - r(x), v \rangle > 0$. In particular $x - r(x)$ is outward. The function $\operatorname{dist}(x, M)^2$ is smooth on $U_\delta(M)$, with derivative $2\langle x - r(x), h \rangle$ at $x$ in the direction $h$.
7. (Making maps into $M$ smooth) Let $\delta$ be a tube radius, let $X \subseteq \mathbb{R}^L$ be compact and $Z = \{te_1 \frown x : 0 \le t \le 1,\ x \in X\}$.
   - (i) If $f : X \to M$ is continuous and $\eta > 0$, there is a smooth $g : X \to M$ with $\lVert g(x) - f(x) \rVert < \eta$ for all $x$. Moreover $g$ can be chosen so that there is a continuous $H : Z \to M$ with $H(0 \frown x) = f(x)$ and $H(e_1 \frown x) = g(x)$.
   - (ii) If $f_0, f_1 : X \to M$ are smooth and $\lVert f_0(x) - f_1(x) \rVert < \delta$ for all $x$, there is a smooth $H : Z \to M$ with $H(0 \frown x) = f_0(x)$ and $H(e_1 \frown x) = f_1(x)$.
   - (iii) If $f_0, f_1 : X \to M$ are smooth and there is a continuous $G : Z \to M$ with $G(0 \frown x) = f_0(x)$ and $G(e_1 \frown x) = f_1(x)$, then there is a smooth $H : Z \to M$ with the same two properties.
:::

## 직관

공간에 놓인 고리를 일정한 굵기의 고무관으로 감쌉니다. 관이 충분히 가늘면 관 속의 점마다 그 점에서 가장 가까운 고리의 점이 하나로 정해지고, 그 점으로 가는 선분은 고리에 수직입니다. 관 속의 점은 "고리의 어느 점에서, 어느 수직 방향으로 얼마나 떨어졌는가"로 적힙니다. $E(M)$은 이 두 자료를 이어 붙인 것이고 $\theta$는 그 자료가 가리키는 점을 찾는 사상입니다.

관이 굵어지면 두 가지가 잘못될 수 있습니다. 하나는 굽은 곳의 안쪽에서 이웃한 수직선들이 만나는 것이고, 다른 하나는 고리를 따라서는 멀지만 공간에서는 가까운 두 가닥의 관이 서로 겹치는 것입니다. 앞의 것은 역함수 정리가 점마다 막아 줍니다. 뒤의 것을 막고 모든 점에서 굵기를 하나로 잡게 해 주는 것이 콤팩트성입니다.

가장 가까운 점으로 보내는 사상은 [[projection-onto-a-closed-convex-set|닫힌 볼록집합으로의 사영]]에서도 보았습니다. 닫힌 볼록집합이면 공간의 모든 점에서 가장 가까운 점이 하나입니다. 다양체는 볼록이 아닐 수 있으므로 가까운 점에서만 그렇고, 그 대신 사상이 매끄럽습니다.

이 사상 $r$의 쓰임은 되돌려 놓는 데 있습니다. $M$ 안의 점들을 더하거나 섞으면 $M$을 벗어나지만, 조금만 벗어났으면 $r$로 다시 $M$에 놓을 수 있습니다. (7)은 모두 이 한 가지 방법입니다.

## 증명

:::idea
$M$을 방정식 $g = 0$으로 적으면 법벡터는 $g$의 야코비 행렬의 행들의 일차결합이므로 $E(M)$은 다양체이다. 영벡터가 있는 곳에서 $\theta$의 미분은 접벡터와 법벡터를 더하는 것이라 동형이고, 역함수 정리로 점마다 작은 집합에서 $\theta$가 미분동형이다. 반지름을 절반으로 줄인 공들로 $M$을 덮고 유한 개만 남기면, 합이 같은 두 원소의 밑점이 서로 가깝다는 것에서 한 $\delta$로 단사를 얻는다. 상이 $U_\delta(M)$ 전체라는 것은 가장 가까운 점을 향한 벡터가 법벡터라는 사실이다.
:::

:::hint
$p + w = p' + w'$이고 $\lVert w \rVert < \delta$, $\lVert w' \rVert < \delta$이면 $\lVert p - p' \rVert$는 얼마보다 작은가?
:::

:::hint
(7)의 (iii)에서 $G$에 가까운 매끄러운 사상 $F$는 $t = 0$과 $t = 1$에서 $f_0$, $f_1$과 조금 다르다. $F$에 무엇을 더하면 양 끝이 맞고, 더한 것이 여전히 작은가?
:::

:::proof
$0$은 문맥에 맞는 공간의 영벡터를 뜻한다.

**(1).** $m = N$이면 다양체의 접공간의 (5)에 의해 $T_pM = \mathbb{R}^N$이므로 $E(M) = \{p \frown 0 : p \in M\}$이고, ℝᴺ 안의 매끄러운 다양체의 (3)에 의해 $N$차원 다양체이다. $m < N$이라 하고 $k = N - m$, $p_0 \in M$이라 하자. 국소 매개화, 그래프, 방정식의 (1)과 (2)에 의해 $p_0$을 품는 열린집합 $W$와 매끄러운 $g : W \to \mathbb{R}^k$이 있어 $W \cap M = \{x \in W : g(x) = 0\}$이고 모든 $x \in W$에서 $Dg(x)$는 전사이다. $B(x)$를 $g$의 $x$에서의 [[jacobian-matrix|야코비 행렬]]의 [[transpose|전치행렬]]이라 하면 모든 $z \in \mathbb{R}^k$, $h \in \mathbb{R}^N$에서 $\langle B(x)z, h \rangle = \langle z, Dg(x)h \rangle$이다.

$B(x)z = 0$이면 $Dg(x)h = z$인 $h$를 넣어 $\langle z, z \rangle = 0$, 곧 $z = 0$이다. 따라서 $z$를 $B(x)z$로 보내는 사상은 단사이고, $B(x)^TB(x)z = 0$이면 $\lVert B(x)z \rVert^2 = 0$이므로 $k \times k$ 행렬 $B(x)^TB(x)$는 가역이다. $p \in W \cap M$이면 $T_pM = \operatorname{Ker} Dg(p)$이므로(다양체의 접공간의 (3)) 모든 $B(p)z$는 $(T_pM)^\perp$에 든다. $\dim (T_pM)^\perp = N - m = k$이므로(직교 여공간의 (4)) $(T_pM)^\perp = \{B(p)z : z \in \mathbb{R}^k\}$이다.

$E(M)$에서 열린집합 $E_W = \{p \frown w \in E(M) : p \in W\}$를 보자. $p \frown z$를 $p \frown B(p)z$로 보내는 함수 $(W \cap M) \frown \mathbb{R}^k \to E_W$는 매끄러운 전단사이고, 그 역함수는 $p \frown w$를 $p \frown (B(p)^TB(p))^{-1}B(p)^Tw$로 보낸다. 역행렬의 성분은 $W$에서 매끄러우므로([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (8)) 역함수도 매끄럽다. $(W \cap M) \frown \mathbb{R}^k$은 $m + k = N$차원 다양체이고(ℝᴺ 안의 매끄러운 다양체의 (3)), 경계가 있는 다양체의 (7)과 (1)에 의해 그것과 매끄럽게 미분동형인 $E_W$도 $N$차원 다양체이다. 이런 $E_W$들이 $E(M)$을 덮으므로 ℝᴺ 안의 매끄러운 다양체의 (2)에 의해 $E(M)$은 $N$차원 다양체이다.

$M$이 콤팩트라 하자. $p \in W \cap M$이고 $w \in \mathbb{R}^N$일 때 $p \frown w \in E(M)$인 것은 정확히 $w = B(p)(B(p)^TB(p))^{-1}B(p)^Tw$일 때이다. 양변이 $p \frown w$에 대해 연속이므로 $E(M)$은 $(W \cap M) \frown \mathbb{R}^N$과의 교집합마다 거기서 닫혀 있고, 따라서 $M \frown \mathbb{R}^N$에서 닫혀 있다($m = N$이면 조건이 $w = 0$이므로 역시 닫혀 있다). $\{p \frown w : p \in M,\ \lVert w \rVert \le R\}$은 콤팩트이므로(ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기의 (4)의 (vii). $R = 0$이면 $w$ 쪽은 한 점 집합이다) $E(M)$과의 교집합도 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 콤팩트이다.

**(2).** (i) $\gamma$가 $p$를 지나는 $M$ 안의 매끄러운 곡선이면 $\gamma \frown 0$은 $E(M)$ 안의 곡선이고, $w \in (T_pM)^\perp$이면 $t$에서의 값이 $p \frown tw$인 곡선도 그렇다. 따라서 왼쪽의 부분공간은 모든 $v \frown 0$과 $0 \frown w$를, 그러므로 오른쪽을 포함한다. 오른쪽의 차원은 $m + (N - m) = N$이고 (1)에 의해 왼쪽의 차원도 $N$이므로 둘은 같다.

(ii) $\gamma$가 $p \frown w$를 지나는 $E(M)$ 안의 매끄러운 곡선이고 $\gamma(t) = a(t) \frown b(t)$라 하자. $0$에 가까운 $t$에서 $c(t) = \psi^{-1}(a(t))$는 매끄럽고 $a = \psi \circ c$이다. $\partial_i\psi(c(t)) \in T_{a(t)}M$이므로 $\langle b(t), \partial_i\psi(c(t)) \rangle = 0$이다. $\xi = c'(0)$, $\eta = b'(0)$으로 두고 $t = 0$에서 미분하면 진술의 등식이 나오고, $a'(0) = D\psi(u)\xi$이므로 $\gamma'(0) = D\psi(u)\xi \frown \eta$이다. 따라서 $T_{p \frown w}E(M)$은 진술의 집합 $T$에 포함된다. $\xi \frown \eta$에 진술의 $m$개 등식의 왼쪽을 늘어놓은 벡터를 대응시키는 선형사상 $\Lambda : \mathbb{R}^{m+N} \to \mathbb{R}^m$은 전사이다. $\partial_1\psi(u), \dots, \partial_m\psi(u)$가 $T_pM$의 기저이므로, $\eta \in T_pM$에 $m$개의 값 $\langle \eta, \partial_i\psi(u) \rangle$를 대응시키는 사상이 $m$차원 공간 사이의 단사인 선형사상이기 때문이다. [[rank-nullity-theorem|차원 정리]]에 의해 $\operatorname{Ker} \Lambda$의 차원은 $N$이고, $D\psi(u)$가 단사이므로 $T$도 $N$차원 부분공간이다. $\dim T_{p \frown w}E(M) = N$이므로 둘은 같다.

**(3).** $\theta$는 선형사상 $\mathbb{R}^{2N} \to \mathbb{R}^N$을 $E(M)$으로 제한한 것이므로 매끄럽고 미분은 같은 식이다. $v + w = 0$이면 $v = -w \in T_pM \cap (T_pM)^\perp = \{0\}$이므로 이 미분은 단사이고, 두 공간의 차원이 모두 $N$이므로 동형사상이다.

**(4).** *가장 가까운 점.* $x \in \mathbb{R}^N$이라 하자. $M$이 공집합이 아닌 콤팩트 집합이므로 $q$에서의 값이 $\lVert x - q \rVert$인 연속함수는 $M$에서 최솟값을 갖는다([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)). 그 최솟값은 $\operatorname{dist}(x, M)$이다. 최솟값을 갖는 $q$를 지나는 $M$ 안의 매끄러운 곡선 $\gamma$에 대하여 $\lVert x - \gamma(t) \rVert^2$은 $t = 0$에서 최소이므로 미분계수 $-2\langle x - q, \gamma'(0) \rangle$은 $0$이다. 따라서
$$
\begin{gathered}
q \frown (x - q) \in E(M), \\
\lVert x - q \rVert = \operatorname{dist}(x, M)
\end{gathered}
$$
이다. 이것을 (가)라 하자.

*단사.* $q \in M$과 $s > 0$에 대하여 $E(q, s) = \{p \frown w \in E(M) : \lVert p - q \rVert < s,\ \lVert w \rVert < s\}$로 쓴다. (3)과 다양체 사이의 사상의 미분의 (5)에 의해 $q \frown 0$을 품고 $E(M)$에서 열린집합 $E_0$이 있어 $\theta$는 $E_0$에서 $\mathbb{R}^N$의 열린집합 위로의 매끄러운 미분동형이다. $s$가 작으면 $E(q, s) \subseteq E_0$이므로(이어 붙이기의 (4)의 (vi)), 모든 $q \in M$에 다음을 만족하는 $s > 0$이 있다. $\theta$는 $E(q, s)$에서 단사이고, $E(q, s)$의 모든 점에서 $\theta$의 미분은 동형이다. 이런 $q$와 $s$로 만든 공 $B(q, s/2)$ 전체의 집합족은 $M$을 덮는다. $M$이 콤팩트이므로 유한 개 $B(q_1, s_1/2), \dots, B(q_l, s_l/2)$가 $M$을 덮고, $M \ne \emptyset$이므로 $l \ge 1$이다. $\delta$를 $s_1/4, \dots, s_l/4$의 최솟값으로 둔다.

$p \frown w, p' \frown w' \in E_\delta(M)$이고 $p + w = p' + w'$이라 하자. $p \in B(q_i, s_i/2)$인 $i$를 잡으면 $\lVert p' - p \rVert = \lVert w - w' \rVert < 2\delta \le s_i/2$이므로 $\lVert p' - q_i \rVert < s_i$이고, $\lVert w \rVert, \lVert w' \rVert < \delta < s_i$이다. 두 원소가 모두 $E(q_i, s_i)$에 들므로 같다. 따라서 $\theta$는 $E_\delta(M)$에서 단사이고, $E_\delta(M)$의 모든 점은 어느 $E(q_i, s_i)$에 들므로 그 점에서 $\theta$의 미분은 동형이다.

*상.* $p \frown w \in E_\delta(M)$이면 $\operatorname{dist}(p + w, M) \le \lVert w \rVert < \delta$이다. 거꾸로 $x \in U_\delta(M)$이면 (가)의 $q$에서 $q \frown (x - q) \in E_\delta(M)$이고 $\theta$의 값은 $x$이다. 따라서 $\theta(E_\delta(M)) = U_\delta(M)$이다. $\theta : E_\delta(M) \to U_\delta(M)$은 매끄러운 전단사이고, $E_\delta(M)$은 $E(M)$에서 열린집합이므로 다양체 사이의 사상의 미분의 (5)에 의해 역함수는 $U_\delta(M)$의 각 점의 근방에서 매끄럽다. 부분집합 위의 매끄러운 사상의 (7)에 의해 역함수는 매끄럽다. 그러므로 $\delta$는 관 반지름이다.

*더 작은 수.* $\delta$가 관 반지름이고 $0 < \delta' \le \delta$라 하자. 앞 문단과 같은 까닭으로 $\theta(E_{\delta'}(M)) = U_{\delta'}(M)$이고, 매끄러운 미분동형 $\theta : E_\delta(M) \to U_\delta(M)$을 $E_{\delta'}(M)$으로 제한한 것은 상 위로의 매끄러운 미분동형이다(부분집합 위의 매끄러운 사상의 (6)).

**(5).** $x \in U_\delta(M)$에서 진술의 조건을 만족하는 $q \in M$은 $q \frown (x - q) \in E_\delta(M)$인 $q$이고, $\theta : E_\delta(M) \to U_\delta(M)$이 전단사이므로 정확히 하나 있다. 곧 $\theta^{-1}(x) = r(x) \frown (x - r(x))$이다.

(i) $r$은 $\theta^{-1}$의 앞의 $N$개 성분이므로 매끄럽다. $p \frown w \in E_\delta(M)$이면 $\theta^{-1}(p + w) = p \frown w$이므로 $r(p + w) = p$이고, $w = 0$으로 두면 $r(p) = p$이다. (ii) $q \in M$이 $\lVert x - q \rVert = \operatorname{dist}(x, M)$을 만족하면 (가)에 의해 $q \frown (x - q) \in E_\delta(M)$이므로 $q = r(x)$이다. 그런 $q$가 있으므로 $\lVert x - r(x) \rVert = \operatorname{dist}(x, M)$이고, $q \ne r(x)$인 $q \in M$에서는 $\lVert x - q \rVert$가 $\operatorname{dist}(x, M)$보다 크다. (iii) $h \in \mathbb{R}^N$을 $h = v + w$, $v = \operatorname{proj}_{T_pM} h \in T_pM$, $w \in (T_pM)^\perp$로 쓰면(직교 여공간의 (3)) (3)에 의해 $\theta^{-1}$의 $p$에서의 미분은 $h$를 $v \frown w$로 보낸다. 앞의 $N$개 성분을 취하면 $Dr(p)h = v$이다. $r$은 $M$으로 가는 매끄러운 사상이므로 $Dr(x)h \in T_{r(x)}M$이고, $x - r(x)$는 이 공간과 직교한다.

**(6).** $x \in U_\delta(M)$에서 $\rho(x) = \lVert x - r(x) \rVert^2 = \operatorname{dist}(x, M)^2$으로 두면 $\rho$는 매끄럽고, (5)의 (iii)에 의해
$$
\begin{aligned}
&D\rho(x)h = 2\langle x - r(x), h - Dr(x)h \rangle \\
&\quad = 2\langle x - r(x), h \rangle
\end{aligned}
$$
이다. 열린집합 $U_\delta(M)$은 $N$차원 다양체이다. 그 위의 함수 $g(x) = \varepsilon^2 - \rho(x)$에서 $g(x) = 0$이면 $\lVert x - r(x) \rVert = \varepsilon > 0$이므로 $h = x - r(x)$에서 $D\rho(x)h = 2\varepsilon^2 \ne 0$이다. 따라서 $0$은 $g$의 [[regular-value-of-a-smooth-map|정칙값]]이다. $\varepsilon < \delta$이므로 $N_\varepsilon(M) = \{x \in U_\delta(M) : g(x) \ge 0\}$이고, 경계가 있는 다양체의 (8)에 의해 이것은 경계가 있는 $N$차원 다양체이며 경계는 $g(x) = 0$인 점, 곧 $\operatorname{dist}(x, M) = \varepsilon$인 점의 집합이고, $v$가 바깥쪽인 것은 정확히 $-D\rho(x)v < 0$, 곧 $\langle x - r(x), v \rangle > 0$일 때이다. $\operatorname{dist}(x, M)$이 $x$의 연속함수이므로(점과 집합 사이의 거리의 (3)) $N_\varepsilon(M)$은 $\mathbb{R}^N$에서 닫혀 있고, $M$이 유계이므로 유계이다. 하이네–보렐 정리의 (3)에 의해 콤팩트이다.

**(7).** $Z$는 콤팩트이다(ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기의 (4)의 (vii)). $y \in \mathbb{R}^N$, $q \in M$이고 $\lVert y - q \rVert < \delta$이면 $y \in U_\delta(M)$이라는 것을 되풀이해 쓴다.

(i) $\eta' > 0$을 $2\eta' \le \eta$이고 $\eta' \le \delta$이도록 잡는다. [[smooth-approximation-on-compact-sets|콤팩트 집합 위의 연속 사상의 매끄러운 근사]]의 (1)에 의해, 모든 $x \in X$에서 $\lVert F(x) - f(x) \rVert < \eta'$인 매끄러운 $F : X \to \mathbb{R}^N$이 있다. $F(x) \in U_\delta(M)$이므로 $g = r \circ F$는 $X$에서 $M$으로의 매끄러운 사상이고
$$
\begin{aligned}
&\lVert g(x) - f(x) \rVert \\
&\quad \le \lVert r(F(x)) - F(x) \rVert \\
&\qquad + \lVert F(x) - f(x) \rVert \\
&\quad < 2\eta' \le \eta
\end{aligned}
$$
이다. (5)의 (ii)에 의해 첫 항은 $\operatorname{dist}(F(x), M) \le \lVert F(x) - f(x) \rVert$이기 때문이다. $0 \le t \le 1$이면 $(1 - t)f(x) + tF(x)$는 $f(x)$에서 거리가 $\eta'$보다 작으므로 $U_\delta(M)$에 들고, $H(te_1 \frown x) = r((1 - t)f(x) + tF(x))$로 둔 $H : Z \to M$은 연속이며 $r(f(x)) = f(x)$이므로 두 끝의 조건을 만족한다.

(ii) $(1 - t)f_0(x) + tf_1(x)$와 $f_0(x)$의 거리는 $t\lVert f_1(x) - f_0(x) \rVert < \delta$이므로 $H(te_1 \frown x) = r((1 - t)f_0(x) + tf_1(x))$로 둘 수 있다. $te_1 \frown x$를 $r$ 안의 벡터로 보내는 사상은 $Z$에서 매끄러우므로(좌표를 읽는 사상과 $f_0$, $f_1$의 합성, 합, 곱이다) $H$는 매끄럽고, 두 끝의 조건은 $f_0(x), f_1(x) \in M$에서 나온다.

(iii) 근사 정리에 의해 모든 $z \in Z$에서 $\lVert F(z) - G(z) \rVert < \delta/2$인 매끄러운 $F : Z \to \mathbb{R}^N$이 있다. $z = te_1 \frown x \in Z$에 대하여
$$
\begin{aligned}
&\tilde{F}(z) = F(z) \\
&\quad + (1 - t)(f_0(x) - F(0 \frown x)) \\
&\quad + t(f_1(x) - F(e_1 \frown x))
\end{aligned}
$$
로 두면 $\tilde{F}$은 $Z$에서 매끄럽고 $\tilde{F}(0 \frown x) = f_0(x)$, $\tilde{F}(e_1 \frown x) = f_1(x)$이다. $f_0(x) = G(0 \frown x)$이고 $f_1(x) = G(e_1 \frown x)$이므로 더한 두 항의 합의 노름은 $(1 - t)\delta/2 + t\delta/2 = \delta/2$보다 작다. 따라서 $\lVert \tilde{F}(z) - G(z) \rVert < \delta$이고 $\tilde{F}(z) \in U_\delta(M)$이다. $H = r \circ \tilde{F}$이 바라는 사상이다.
:::

## 예시와 반례

:::example[구면]
$n$이 자연수이고 $M = \mathbb{S}^n \subseteq \mathbb{R}^{n+1}$이면 $T_p\mathbb{S}^n$은 $p$와 직교하는 벡터 전체이므로 $E(M)$의 원소는 $p \frown sp$ 꼴이고 $\theta(p \frown sp) = (1 + s)p$입니다. $\operatorname{dist}(x, \mathbb{S}^n) = \lvert \lVert x \rVert - 1 \rvert$이므로 $U_1(M)$은 $0 < \lVert x \rVert < 2$인 $x$ 전체입니다. $\lvert s \rvert < 1$이면 $1 + s > 0$이므로 $x = (1 + s)p$에서 $p = \lVert x \rVert^{-1}x$와 $s = \lVert x \rVert - 1$을 되찾을 수 있고, 따라서 $1$은 관 반지름이며 $r(x) = \lVert x \rVert^{-1}x$입니다. $\delta > 1$은 관 반지름이 아닙니다. $p \frown (-p)$가 모두 원점으로 가기 때문입니다.
:::

:::example[원을 감싸는 원환면]
$M = \{x \in \mathbb{R}^3 : x_1^2 + x_2^2 = 4,\ x_3 = 0\}$은 반지름이 $2$인 원입니다. $p$에서의 법벡터는 $p$와 $e_3$의 일차결합이고
$$
\begin{aligned}
&\operatorname{dist}(x, M)^2 \\
&\quad = \bigl(\sqrt{x_1^2 + x_2^2} - 2\bigr)^2 + x_3^2
\end{aligned}
$$
입니다. 길이가 $2$보다 작은 법벡터를 더해서는 $x_3$축에 닿지 않으므로, 앞의 예와 같은 계산으로 $2$가 관 반지름임을 알 수 있습니다. $\varepsilon = 1$이면 $N_1(M)$은 속이 찬 원환면이고, 그 경계는 [[preimage-examples|정칙값의 역상의 예]]의 (3)의 원환면 $T$입니다.
:::

:::counterexample[콤팩트가 아니면 관 반지름이 없을 수 있다]
$\mathbb{R}^1$에서 $n$과 $n + (n + 1)^{-1}$ 꼴의 수($n$은 자연수)를 $e_1$에 곱한 점 전체의 집합을 $M$이라 합시다. $M$의 점은 모두 고립되어 있으므로 $M$은 $0$차원 다양체이고, 모든 벡터가 법벡터입니다. 어떤 $\delta > 0$을 잡아도 $(n + 1)^{-1} < \delta$인 $n$에서 두 점 $ne_1$과 $(n + (n + 1)^{-1})e_1$의 한가운데 점은 두 점 각각에 길이가 $\delta$보다 작은 벡터를 더해 얻어집니다. $\theta$가 $E_\delta(M)$에서 단사가 아니므로 $\delta$는 관 반지름이 아닙니다.
:::

:::counterexample[모서리가 있으면 가까운 점에서도 가장 가까운 점이 둘일 수 있다]
$A = \{(t, \lvert t \rvert) : -1 \le t \le 1\} \subseteq \mathbb{R}^2$은 콤팩트이지만 원점에서 꺾여 있습니다. $0 < s \le 1$이면 $(0, s)$에서 $(t, \lvert t \rvert)$까지의 거리의 제곱은
$$
2\Bigl(\lvert t \rvert - \frac{s}{2}\Bigr)^2 + \frac{s^2}{2}
$$
이므로 가장 가까운 점은 $t = \frac{s}{2}$와 $t = -\frac{s}{2}$의 두 점입니다. $s$를 아무리 작게 해도 그렇습니다.
:::

## 확인 질문

:::check[$M$이 점 $q_1, \dots, q_l$ ($l \ge 2$)로 이루어진 집합이면 관 반지름은 얼마까지 잡을 수 있는가?]
서로 다른 두 점 사이의 거리의 최솟값을 $d$라 하면 정확히 $\delta \le d/2$일 때 관 반지름입니다. $U_\delta(M)$은 공 $B(q_i, \delta)$들의 합집합이고 $r$은 $B(q_i, \delta)$를 $q_i$로 보냅니다. $\delta > d/2$이면 거리가 $d$인 두 점의 한가운데 점에서 $r$의 값을 정할 수 없습니다.
:::

:::check[$r$을 $\mathbb{R}^N$ 전체에서 정의된 $M$으로의 연속 사상으로 늘 늘릴 수 있는가?]
그렇지 않습니다. $M$이 두 점이면 $\mathbb{R}^N$은 [[path-connected-space|경로연결 공간]]이므로 $\mathbb{R}^N$에서 $M$으로의 연속 사상은 상수이고, 두 점을 모두 제자리에 둘 수 없습니다. (5)가 가까운 점에서만 $r$을 정하는 것은 증명이 모자라서가 아닙니다.
:::

:::check[(7)의 (iii)의 $G$는 호모토피인가?]
시각을 앞에 쓴 것만 빼면 그렇습니다. $(x, t)$에서의 값이 $G(te_1 \frown x)$인 함수 $X \times [0, 1] \to M$은 $f_0$에서 $f_1$로의 [[homotopy-of-maps|호모토피]]입니다. (iii)은 매끄러운 두 사상 사이에 연속인 변형이 있으면 매끄러운 변형도 있다는 말입니다.
:::
