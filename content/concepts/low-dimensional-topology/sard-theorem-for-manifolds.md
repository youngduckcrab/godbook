---
title: 정칙값은 조밀하다
title_en: "Regular Values Are Dense"
aliases: ["다양체의 사드 정리", "브라운의 정리", "Sard's theorem for manifolds", "Brown's theorem"]
kind: theorem
field: low-dimensional-topology
msc: ["57R35", "58K05"]
level: undergrad
summary: "경계가 있는 다양체에서 다양체 P 로 가는 매끄러운 사상과 그 경계로의 제한에 공통인 정칙값은 P 에서 조밀하다. 정의역이 콤팩트이면 그 전체는 열린집합이기도 하고, 유한 개의 사상에 공통인 정칙값도 조밀하다. 정의역의 차원이 더 작으면 상의 여집합이 조밀하다."
requires: [manifold-with-boundary, smooth-manifold-in-rn, preimage-in-a-manifold-with-boundary, regular-value-of-a-smooth-map, sard-theorem-in-rn, local-parametrization-of-a-manifold, subspace-topology, null-set-in-rn, set-of-content-zero, null-sets-and-content-zero, dense-subset, compact-space, heine-borel-in-rn, distance-to-a-set, archimedean-property, interior-and-closure, derivative-of-a-map-between-manifolds, continuous-image-of-compact, closed-subset-of-compact, smooth-map-on-a-subset, open-ball, rationals-are-countable]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "5.10절, 임계점과 임계값의 정의, Theorem 5.27, Corollary 5.28, 'Easy special cases' (p.115–116)"
    checked: original
    note: "Corollary 5.28 (Brown's theorem) 은 경계가 없는 다양체 사이의 매끄러운 사상에서 정칙값의 집합이 조밀하고, 정의역이 콤팩트이면 열려 있기도 하다는 것이다. 출처는 다양체의 부분집합이 negligible 이라는 것을 좌표로 옮긴 집합이 모두 그렇다는 것으로 정하고(p.115 의 (vii)), 이 항목의 (2)가 그 꼴이다. 이 항목은 정의역에 경계를 허락하고, 경계로 제한한 사상과 유한 개의 사상에 공통인 정칙값까지 적는다. (6)은 'Easy special cases'의 경우이다."
  - ref: allcock-shivkumar-differential-topology
    loc: "2.3절, Theorem 2.3.5 와 그 옆의 메모 (p.22)"
    checked: original
    note: "출처의 정리는 경계가 있는 다양체에서 경계가 없는 다양체로 가는 매끄러운 사상에서 거의 모든 점의 역상이 경계가 있는 다양체라는 것이고, 증명은 사상과 경계로의 제한이 횡단하지 않는 점의 집합이 각각 measure zero 임을 합친다. 옆의 메모는 보통의 사드 정리를 다양체와 경계에 한 번씩 쓰라고 한다. 이 항목의 증명도 다양체에서 경계를 뺀 것과 경계에 한 번씩 쓴다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
경계가 있는 다양체와 $\operatorname{bdry} M$은 [[manifold-with-boundary|경계가 있는 다양체]]의 것이고, 다양체는 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]], 정칙점, 임계점, 정칙값, 임계값은 [[preimage-in-a-manifold-with-boundary|경계가 있을 때 정칙값의 역상]]의 것이다. $\mathbb{R}^n$의 영집합은 [[null-set-in-rn|ℝⁿ 의 영집합]], 조밀한 부분집합은 [[dense-subset]], 콤팩트 부분집합은 [[compact-space]], 국소 매개화는 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 것이다. $N$, $N'$은 자연수, $m$, $n$은 $0$ 이상인 정수이고, $M \subseteq \mathbb{R}^N$은 경계가 있는 $m$차원 다양체, $P \subseteq \mathbb{R}^{N'}$은 $n$차원 다양체이며, $f : M \to P$는 매끄럽다. $M$과 $P$에는 [[subspace-topology|부분공간위상]]을 주고 $B = \operatorname{bdry} M$으로 쓴다. $B = \emptyset$이어도 된다.

**임계점의 집합.** $f$의 임계점 전체의 집합을 $C_f$로 쓴다. $m \ge 1$이면 $m - 1$차원 다양체 $B$ 위의 사상 $f|_B : B \to P$에도 $C_{f|_B}$가 정해지고, $m = 0$이면 $B = \emptyset$이므로 $C_{f|_B} = \emptyset$으로 둔다.
$$
D_f = C_f \cup C_{f|_B}
$$
로 쓰면, $y \in P$가 $f$와 $f|_B$ 모두의 정칙값인 것은 정확히 $y \notin f(D_f)$일 때이다. $B = \emptyset$이면 $D_f = C_f$이다. $m, n \ge 1$이고 $M$이 $\mathbb{R}^m$의 열린집합이며 $P = \mathbb{R}^n$이면, $C_f$는 [[sard-theorem-in-rn|ℝⁿ 의 사드 정리]]의 $C_f$, 곧 $Df(x)$가 전사가 아닌 점 $x$ 전체의 집합과 같다.

다음이 성립한다.

1. (콤팩트 집합으로 덮기) $M$의 콤팩트 부분집합의 열 $(K_i)$가 있어, 모든 자연수 $i$에서 $K_i \subseteq K_{i+1}$이고 $M = \bigcup_{i=1}^{\infty} K_i$이다.
2. (매개화로 본 크기) $n \ge 1$이고 $\varphi : V \to \mathbb{R}^{N'}$이 $P$의 $n$차원 국소 매개화이면 $\{v \in V : \varphi(v) \in f(D_f)\}$는 $\mathbb{R}^n$의 영집합이다.
3. (정칙값은 조밀하다) $f$와 $f|_B$ 모두의 정칙값 전체의 집합 $P - f(D_f)$는 $P$에서 조밀하다. 곧 $P$에서 열린집합이고 공집합이 아닌 모든 $O$에 $f$와 $f|_B$ 모두의 정칙값이 있다. 특히 $P \ne \emptyset$이면 그런 정칙값이 있다. $M$이 콤팩트이면 $P - f(D_f)$는 $P$에서 열린집합이기도 하다.
4. (콤팩트 부분집합 위의 임계점) $L \subseteq M$이 콤팩트이면 $C_f \cap L$과 $D_f \cap L$은 콤팩트이고, $P - f(C_f \cap L)$과 $P - f(D_f \cap L)$은 $P$에서 조밀한 열린집합이다. $y \in P - f(C_f \cap L)$인 것은 정확히, $f(x) = y$인 모든 $x \in L$이 $f$의 정칙점일 때이다.
5. (공통인 정칙값) $q$가 자연수이고, $i = 1, \dots, q$에서 $M_i$가 어떤 $\mathbb{R}^{N_i}$ 안의 경계가 있는 $m_i$차원 다양체이며 $f_i : M_i \to P$가 매끄럽다고 하자. $N_i$와 $m_i$는 $i$마다 달라도 된다. 그러면 모든 $f_i$와 모든 $f_i|_{\operatorname{bdry} M_i}$의 정칙값인 점 전체의 집합은 $P$에서 조밀하다. $M_i$가 모두 콤팩트이면 이 집합은 $P$에서 열린집합이기도 하다. 또 $L_i \subseteq M_i$가 콤팩트이면
   $$
   P - \bigcup_{i=1}^{q} f_i(D_{f_i} \cap L_i)
   $$
   는 $P$에서 조밀한 열린집합이다.
6. (차원이 올라가는 경우) $m < n$이면 $C_f = M$이고 $P - f(M)$은 $P$에서 조밀하다. 따라서 $P \ne \emptyset$이면 $f$는 전사가 아니다. $L \subseteq M$이 콤팩트이면 $P - f(L)$은 $P$에서 조밀한 열린집합이다.
:::

:::english
Let $N$, $N'$ be natural numbers and $m$, $n$ non-negative integers. Let $M \subseteq \mathbb{R}^N$ be an $m$-dimensional manifold with boundary, $P \subseteq \mathbb{R}^{N'}$ an $n$-dimensional manifold, and $f : M \to P$ smooth. Give $M$ and $P$ the subspace topology and write $B = \operatorname{bdry} M$; the case $B = \emptyset$ is allowed.

**Sets of critical points.** Write $C_f$ for the set of all critical points of $f$. If $m \ge 1$, the map $f|_B : B \to P$ on the $(m-1)$-dimensional manifold $B$ has its own $C_{f|_B}$; if $m = 0$, then $B = \emptyset$ and we put $C_{f|_B} = \emptyset$. With
$$
D_f = C_f \cup C_{f|_B},
$$
a point $y \in P$ is a regular value of both $f$ and $f|_B$ exactly when $y \notin f(D_f)$. If $B = \emptyset$, then $D_f = C_f$. If $m, n \ge 1$, $M$ is an open subset of $\mathbb{R}^m$ and $P = \mathbb{R}^n$, then $C_f$ is the set $C_f$ of Sard's theorem in Euclidean space, that is, the set of all $x$ at which $Df(x)$ is not surjective.

The following hold.

1. (Covering by compact sets) There is a sequence $(K_i)$ of compact subsets of $M$ with $K_i \subseteq K_{i+1}$ for every natural number $i$ and $M = \bigcup_{i=1}^{\infty} K_i$.
2. (Size in a parametrization) If $n \ge 1$ and $\varphi : V \to \mathbb{R}^{N'}$ is an $n$-dimensional local parametrization of $P$, then $\{v \in V : \varphi(v) \in f(D_f)\}$ is a null set in $\mathbb{R}^n$.
3. (**Regular values are dense**) The set $P - f(D_f)$ of all regular values of both $f$ and $f|_B$ is dense in $P$. That is, every nonempty open subset $O$ of $P$ contains a regular value of both $f$ and $f|_B$. In particular such a regular value exists if $P \ne \emptyset$. If $M$ is compact, then $P - f(D_f)$ is also open in $P$.
4. (Critical points in a compact subset) If $L \subseteq M$ is compact, then $C_f \cap L$ and $D_f \cap L$ are compact, and $P - f(C_f \cap L)$ and $P - f(D_f \cap L)$ are dense open subsets of $P$. We have $y \in P - f(C_f \cap L)$ exactly when every $x \in L$ with $f(x) = y$ is a regular point of $f$.
5. (Common regular values) Let $q$ be a natural number and, for $i = 1, \dots, q$, let $M_i$ be an $m_i$-dimensional manifold with boundary in some $\mathbb{R}^{N_i}$ and $f_i : M_i \to P$ smooth; $N_i$ and $m_i$ may depend on $i$. Then the set of all points that are regular values of every $f_i$ and every $f_i|_{\operatorname{bdry} M_i}$ is dense in $P$. If all $M_i$ are compact, this set is also open in $P$. Moreover, if $L_i \subseteq M_i$ are compact, then
   $$
   P - \bigcup_{i=1}^{q} f_i(D_{f_i} \cap L_i)
   $$
   is a dense open subset of $P$.
6. (Raising the dimension) If $m < n$, then $C_f = M$ and $P - f(M)$ is dense in $P$. Hence $f$ is not surjective if $P \ne \emptyset$. If $L \subseteq M$ is compact, then $P - f(L)$ is a dense open subset of $P$.
:::

## 직관

정칙값의 역상은 다양체입니다. 이 사실을 쓰려면 먼저 정칙값이 있어야 합니다. 이 정리는 정칙값이 있을 뿐 아니라 어디에나 있다고 말합니다. 쓰고 싶은 점 $y$가 하필 임계값이더라도 $y$에 얼마든지 가까운 정칙값으로 바꿀 수 있습니다.

벽에 그려진 무늬에 비유할 수 있습니다. 임계값은 벽에 그은 선과 찍은 점처럼 넓이가 없는 무늬입니다. 다트를 아무 데나 겨누어도 겨눈 곳 바로 옆에 무늬가 없는 자리가 있습니다. "넓이가 없다"는 말이 (2)이고, "바로 옆에 빈 자리가 있다"는 말이 (3)입니다. 무늬를 유한 장 겹쳐도 넓이는 여전히 없습니다. 그래서 여러 사상에 공통인 정칙값을 한꺼번에 고를 수 있습니다.

다양체 $P$ 위에는 부피를 정하지 않았으므로 크기는 매개화로 $\mathbb{R}^n$에 옮겨서 잽니다. 정의역도 매개화로 옮기면 [[sard-theorem-in-rn|ℝⁿ 의 사드 정리]]를 바로 쓸 수 있습니다. 매개화의 상 하나가 $M$을 다 덮지 못할 수 있으므로, $M$을 콤팩트 집합의 열로 나누고 콤팩트 집합마다 유한 개의 조각으로 덮습니다.

경계가 있어도 새로운 일은 없습니다. $f$의 임계점이 경계 위에 있으면 그 점은 $f|_B$의 임계점이기도 합니다. 그래서 경계를 뺀 부분과 경계에 정리를 한 번씩 쓰면 됩니다.

$P - f(C_f)$가 열린집합이라는 결론에는 콤팩트성이 필요합니다. 정의역이 콤팩트가 아니면 임계값이 끝없이 쌓여 조밀해질 수도 있습니다. 이때는 (4)처럼 콤팩트한 부분 $L$에 든 임계점만 봅니다.

## 증명

:::idea
$P$의 매개화 $\varphi$로 과녁을 $\mathbb{R}^n$으로 옮기고, 정의역의 점마다 매개화를 써서 그 근방의 임계점의 상이 부피 $0$임을 본다. 정의역을 콤팩트 집합의 열로 덮으면 부피 $0$인 집합의 열이 나오고, 그 합집합은 영집합이다. 영집합은 내부가 없으므로 정칙값이 조밀하다.
:::

:::hint
$\mathbb{R}^N$의 부분집합 $M$이 어떤 열린집합 $O$ 안에서 닫혀 있다고 하자. $O$의 바깥에서 $1/i$ 이상 떨어져 있고 노름이 $i$ 이하인 $M$의 점들은 어떤 집합을 이루는가?
:::

:::hint
$p \in B$가 $f$의 임계점이면 $p$는 $f|_B$의 임계점이기도 하다. 이것을 쓰면 경계가 없는 다양체 둘의 경우로 나뉜다.
:::

:::proof
$M$이 $\mathbb{R}^m$의 열린집합이고 $P = \mathbb{R}^n$일 때 두 $C_f$가 같다는 것은, $T_xM = \mathbb{R}^m$, $T_{f(x)}P = \mathbb{R}^n$이고 $d_xf$가 $Df(x)$와 값이 같다는 것([[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (2))에서 나온다.

아래에서 "경계 있는 역상"은 [[preimage-in-a-manifold-with-boundary|경계가 있을 때 정칙값의 역상]], "부피 $0$"은 [[set-of-content-zero|부피가 0 인 집합]], "영집합"은 [[null-set-in-rn|ℝⁿ 의 영집합]], "하이네–보렐"은 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]를 가리킨다.

**(1).** $\mathbb{R}^N$의 열린집합 $W$ 가운데 $W - M$이 $\mathbb{R}^N$의 열린집합인 것 전체의 합집합을 $O$라 하자. $O$는 열린집합이다.

$M \subseteq O$이다. $p \in M$이라 하자. $p$에서 $M$을 $m$차원으로 펴거나 반쪽으로 펴는 미분동형 $\Phi : W \to W'$이 있고, $\Phi(W \cap M) = W' \cap H$이다. 여기서 $H$는 $E_m^N$이거나 $H_m^N$이고, 두 집합은 "$y_j = 0$"과 "$y_1 \ge 0$" 꼴의 조건 유한 개로 정해지므로 $\mathbb{R}^N$에서 닫혀 있다. $\Phi$는 연속이므로 $W - M = \{x \in W : \Phi(x) \notin H\}$는 열린집합이다. 따라서 $p \in W \subseteq O$이다.

또 $O - M$은 이런 $W$들의 $W - M$ 전체의 합집합이므로 열린집합이다.

$A = \mathbb{R}^N - O$라 하자. $A$는 닫힌집합이다. 자연수 $i$에 대하여 $A \ne \emptyset$이면
$$
\begin{aligned}
&F_i = \{x \in \mathbb{R}^N : \lVert x \rVert \le i, \\
&\quad \operatorname{dist}(x, A) \ge 1/i\}
\end{aligned}
$$
로, $A = \emptyset$이면 $F_i = \{x \in \mathbb{R}^N : \lVert x \rVert \le i\}$로 두고 $K_i = F_i \cap M$이라 하자. [[distance-to-a-set|점과 집합 사이의 거리]]의 (3)에 의해 $F_i$는 닫혀 있고, (1)에 의해 $F_i$는 $A$와 만나지 않으므로 $F_i \subseteq O$이다. 따라서 $K_i = F_i - (O - M)$은 $\mathbb{R}^N$의 닫힌집합이고 유계이므로 콤팩트이다(하이네–보렐의 (3)). $K_i \subseteq K_{i+1}$은 정의에서 나온다. $x \in M$이면 $x \notin A$이므로 $A \ne \emptyset$일 때 $\operatorname{dist}(x, A) > 0$이고(같은 항목의 (5)), [[archimedean-property|아르키메데스 성질]]의 (1), (3)에 의해 $\lVert x \rVert \le i$이고 $1/i \le \operatorname{dist}(x, A)$인 자연수 $i$가 있다. 이 $i$에서 $x \in K_i$이다.

**(2), $B = \emptyset$인 경우.** 이때 $D_f = C_f$이다. $M' = \{x \in M : f(x) \in \varphi(V)\}$라 하자. $\varphi(V)$는 $P$에서 열려 있고 $f$는 연속이므로 $M'$은 $M$에서 열려 있고, ℝᴺ 안의 매끄러운 다양체의 (2)에 의해 $m$차원 다양체이다. $X \subseteq M'$에 대하여
$$
\begin{aligned}
&E(X) = \{v \in V : \\
&\quad \varphi(v) \in f(C_f \cap X)\}
\end{aligned}
$$
로 쓴다. $\varphi(v) = f(x)$이면 $x \in M'$이므로, $E(M')$이 영집합임을 보이면 된다. $X \subseteq \bigcup_j X_j$이면 $E(X) \subseteq \bigcup_j E(X_j)$이다.

(가) *점마다.* 모든 $x \in M'$에 대하여, $x \in G$이고 $E(G \cap M')$이 부피 $0$인 열린집합 $G \subseteq \mathbb{R}^N$이 있다.

$m = 0$이면 ℝᴺ 안의 매끄러운 다양체의 (1)의 (ii)에 의해 $G \cap M' = \{x\}$인 열린집합 $G$가 있다. $\varphi$가 단사이므로 $E(\{x\})$의 원소는 많아야 하나이고, 부피 $0$의 (1)의 (ii), (iii)에 의해 부피 $0$이다.

$m \ge 1$이라 하자. 국소 매개화의 (6)에 의해 $\psi(0_{\mathbb{R}^m}) = x$인 $M'$의 $m$차원 국소 매개화 $\psi : B(0_{\mathbb{R}^m}, 1) \to \mathbb{R}^N$이 있다. $f(\psi(u))$는 늘 $\varphi(V)$의 원소이므로, 다양체 사이의 사상의 미분의 (7)에 의해 $\hat{f} = \varphi^{-1} \circ f \circ \psi : B(0_{\mathbb{R}^m}, 1) \to \mathbb{R}^n$은 매끄럽고 $d_{\psi(u)}(f|_{M'})$과 $D\hat{f}(u)$의 계수는 같다. $M'$은 $M$에서 열려 있으므로 $d_{\psi(u)}(f|_{M'}) = d_{\psi(u)}f$이다. 따라서 $\psi(u) \in C_f$인 것은 정확히 $u \in C_{\hat{f}}$일 때이다.

$\psi$는 $M'$에서 열린집합 위로의 위상동형사상이므로 $\psi(B(0_{\mathbb{R}^m}, \tfrac{1}{2}))$은 $M'$에서 열려 있고, 이것이 $G \cap M'$과 같은 열린집합 $G \subseteq \mathbb{R}^N$이 있다. $v \in E(G \cap M')$이면 $\varphi(v) = f(\psi(u))$이고 $\psi(u) \in C_f$인 $u \in B(0_{\mathbb{R}^m}, \tfrac{1}{2})$이 있고, 이때 $v = \hat{f}(u)$이다. 그러므로 [[open-ball|닫힌 공]] $K = C(0_{\mathbb{R}^m}, \tfrac{1}{2})$에 대하여 $E(G \cap M') \subseteq \hat{f}(C_{\hat{f}} \cap K)$이다. $K$는 $B(0_{\mathbb{R}^m}, 1)$의 콤팩트 부분집합이므로 ℝⁿ 의 사드 정리의 (1)에 의해 오른쪽은 부피 $0$이고, 부피 $0$의 (1)의 (i)에 의해 왼쪽도 그렇다.

(나) *콤팩트 집합.* $K \subseteq M'$이 콤팩트이면 $E(K)$는 부피 $0$이다. $E(G \cap M')$이 부피 $0$인 열린집합 $G$ 전체의 집합족은 (가)에 의해 $K$를 덮으므로 [[compact-space|콤팩트 공간]]의 (3)에 의해 유한 개 $G_1, \dots, G_r$이 $K$를 덮는다. $E(K) \subseteq \bigcup_{j=1}^{r} E(G_j \cap M')$이고 오른쪽은 부피 $0$의 (2)의 (ii)에 의해 부피 $0$이다. $r = 0$이면 $K = \emptyset$이고 $E(K) = \emptyset$이다.

(다) *전체.* $M'$에 (1)을 써서 얻은 콤팩트 집합의 열을 $(K_i)$라 하면 $E(M') = \bigcup_{i=1}^{\infty} E(K_i)$이다. (나)에 의해 $E(K_i)$는 모두 부피 $0$이므로, [[null-sets-and-content-zero|영집합과 부피가 0 인 집합]]의 (1)이 $E(K_i)$만으로 정해지는 $E(K_i)$의 상자 덮개열을 준다. 그 $k$번째 항을 $B(i, k)$로 두고 영집합의 (4)를 쓰면 $E(M')$은 $\mathbb{R}^n$의 영집합이다.

**(2), 일반의 경우.** $m = 0$이면 $B = \emptyset$이다. $m \ge 1$이라 하자. 경계가 있는 다양체의 (2)의 (i)에 의해 $M - B$는 $M$에서 열린 $m$차원 다양체이고 $B$는 $m - 1$차원 다양체이다. $f_0 = f|_{M - B}$, $f_1 = f|_B$로 쓰자. $p \in M - B$이면 경계가 있는 다양체의 (5)의 (iii)에 의해 $d_pf_0 = d_pf$이므로 $C_f - B = C_{f_0}$이다. $p \in C_f \cap B$이면 경계 있는 역상의 (1)의 (ii)에 의해 $p$는 $f_1$의 정칙점이 아니므로 $p \in C_{f_1}$이다. 따라서
$$
D_f = C_{f_0} \cup C_{f_1}
$$
이다. 앞의 경우에 의해 $\{v \in V : \varphi(v) \in f(C_{f_0})\}$과 $\{v \in V : \varphi(v) \in f(C_{f_1})\}$은 $\mathbb{R}^n$의 영집합이고, 그 합집합은 영집합의 (5)에 의해 영집합이다.

**(5).** $Q = P - \bigcup_{i=1}^{q} f_i(D_{f_i})$라 하자. $Q$는 모든 $f_i$와 모든 $f_i|_{\operatorname{bdry} M_i}$의 정칙값인 점 전체의 집합이다.

*조밀하다.* $O$가 $P$에서 열린집합이고 $O \ne \emptyset$이라 하자. $O \cap Q \ne \emptyset$임을 보인다. $n = 0$이면 $P$의 모든 접공간의 원소가 영벡터 하나이므로 임계점이 없고 $Q = P$이다. $n \ge 1$이라 하고, $O$의 한 점 근방의 $P$의 $n$차원 국소 매개화 $\varphi : V \to \mathbb{R}^{N'}$을 잡자. $\varphi$는 연속이므로 $V_O = \{v \in V : \varphi(v) \in O\}$는 공집합이 아닌 $\mathbb{R}^n$의 열린집합이다. (2)와 영집합의 (5)에 의해
$$
\begin{aligned}
&Z = \{v \in V : \text{어떤 } i \text{에서 } \\
&\quad \varphi(v) \in f_i(D_{f_i})\}
\end{aligned}
$$
는 $\mathbb{R}^n$의 영집합이고, 영집합과 부피가 0 인 집합의 (3)의 (ii)에 의해 $\operatorname{Int} Z = \emptyset$이다. 그러므로 $V_O \not\subseteq Z$이고, $v \in V_O - Z$에서 $\varphi(v) \in O \cap Q$이다.

따라서 $P - Q$에 포함되는 $P$의 열린집합은 $\emptyset$뿐이고, [[interior-and-closure|내부와 폐포]]의 (6)에 의해 $P$에서의 $Q$의 폐포는 $P$이다. 거꾸로 $Q$가 조밀하면 $P$에서 열린집합이고 공집합이 아닌 $O$는 모두 $Q$와 만난다는 것도 같은 식에서 나온다.

*열린집합이다.* 먼저 $L \subseteq M$이 콤팩트이면 $C_f \cap L$과 $D_f \cap L$이 콤팩트임을 보인다. 경계 있는 역상의 (1)의 (i)에 의해 $C_f$는 $M$에서 닫혀 있다. $m \ge 1$이면 [[regular-value-of-a-smooth-map|정칙점과 정칙값]]의 (1)에 의해 $C_{f|_B}$는 $B$에서 닫혀 있고, $B$는 $M$에서 닫혀 있으므로 $C_{f|_B}$는 $M$에서 닫혀 있다([[subspace-topology|부분공간 위상]]의 (3)의 (iii)). 그러므로 $C_f$와 $D_f$는 $M$에서 닫혀 있고, [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 두 집합은 콤팩트이다.

이제 $L_i \subseteq M_i$가 콤팩트이면 $f_i(D_{f_i} \cap L_i)$는 콤팩트이고([[continuous-image-of-compact|콤팩트 공간의 연속 상]]의 (1)), 하이네–보렐의 (3)에 의해 $\mathbb{R}^{N'}$에서 닫혀 있으므로 $P$에서 닫혀 있다. 유한 개의 합집합도 닫혀 있으므로 $P - \bigcup_{i=1}^{q} f_i(D_{f_i} \cap L_i)$는 $P$에서 열려 있다. 이 집합은 $Q$를 포함하므로 조밀하다. $M_i$가 모두 콤팩트이면 $L_i = M_i$로 두어 $Q$가 열린집합임을 얻는다.

**(3), (4).** (3)은 (5)에서 $q = 1$로 둔 것이다. $P \ne \emptyset$이면 $O = P$로 둔다. (4)의 콤팩트에 관한 말은 (5)의 증명에서 보였고, $P - f(D_f \cap L)$은 (5)에서 $q = 1$로 둔 것이다. $f(C_f \cap L)$도 $P$에서 닫혀 있고 $f(D_f)$에 포함되므로, $P - f(C_f \cap L)$은 열린집합이고 $P - f(D_f)$를 포함하여 조밀하다. 마지막 문장은 $C_f$의 정의를 다시 쓴 것이다.

**(6).** $m < n$이면 $m$차원 공간 $T_xM$에서 $n$차원 공간 $T_{f(x)}P$로의 전사인 선형사상이 없으므로 $C_f = M$이다. 그러면 $D_f = M$이고, 나머지는 (3)과 (4)에서 나온다.
:::

## 예시와 반례

:::example[원판에서 두 사상의 임계값을 함께 보기]
$M = \{x \in \mathbb{R}^2 : \lVert x \rVert \le 1\}$과 $f(x) = x_1^2$을 봅시다. $d_xf(v) = 2x_1v_1$이므로 $C_f = \{x \in M : x_1 = 0\}$은 선분이고, 임계값은 $0$ 하나입니다. 경계인 원의 점 $x$에서 접벡터는 $(-x_2, x_1)$의 실수배이고 $d_xf(-x_2, x_1) = -2x_1x_2$이므로, $f|_B$의 임계점은 $\pm e_1$, $\pm e_2$이고 임계값은 $0$과 $1$입니다. 그래서 $f$와 $f|_B$ 모두의 정칙값은 $0$과 $1$을 뺀 모든 실수입니다.

$0 < c < 1$이면 $c$의 역상은 양 끝이 원 위에 있는 선분 두 개입니다. $c = 1$이면 역상은 두 점 $\pm e_1$입니다. $1$은 $f$의 정칙값이지만 $f|_B$의 임계값이고, 역상은 $2 - 1$차원이 아닙니다.
:::

:::counterexample[콤팩트가 아닌 정의역에서 열린집합이 아닌 정칙값의 집합]
$M = \{je_1 : j \in \mathbb{N}\} \subseteq \mathbb{R}^1$은 $0$차원 다양체입니다. [[rationals-are-countable|유리수 전체에 관한 정리]]의 (4)의 전사 $q : \mathbb{N} \to \mathbb{Q}$로 $f(je_1) = q(j)e_1$이라 정하면 $f : M \to \mathbb{R}^1$은 매끄럽습니다. $0 < 1$이므로 (6)에 의해 $M$의 모든 점이 임계점이고, 임계값의 집합은 $\{te_1 : t \in \mathbb{Q}\}$입니다.

정칙값의 집합은 $t$가 무리수인 $te_1$ 전체입니다. (3)이 말하듯 조밀하지만, 모든 열린구간에 유리수가 있으므로 $\mathbb{R}^1$에서 열린집합이 아닙니다. 콤팩트 집합 $L \subseteq M$은 유한집합이므로 $\mathbb{R}^1 - f(C_f \cap L)$은 (4)가 말하는 대로 열린집합입니다.
:::

:::counterexample[공통인 정칙값이 없는 무한히 많은 사상]
(5)는 사상이 유한 개일 때의 정리입니다. 한 점으로 된 $0$차원 다양체 $M = \{e_1\} \subseteq \mathbb{R}^1$에서, 실수 $c$마다 $f_c : M \to \mathbb{R}^1$을 $f_c(e_1) = ce_1$로 정합시다. $f_c$의 임계값은 $ce_1$ 하나입니다. $\mathbb{R}^1$의 모든 점이 어떤 $f_c$의 임계값이므로, 모든 $f_c$에 공통인 정칙값은 없습니다.
:::

## 확인 질문

:::check[$B = \emptyset$이고 $f$의 정칙점이 하나 있으면, $f^{-1}(y) \ne \emptyset$인 정칙값 $y$가 있는가?]
있습니다. $f$의 정칙점 전체의 집합 $M_0$은 [[regular-value-of-a-smooth-map|정칙점과 정칙값]]의 (1)에 의해 $M$에서 열려 있고 공집합이 아닙니다. 같은 항목의 (6)을 $f|_{M_0}$에 쓰면 $f(M_0)$은 $P$에서 열린집합입니다. (3)에 의해 $f(M_0)$에 $f$의 정칙값이 있습니다. 정칙점이 없으면 $f$의 값은 모두 임계값이므로 그런 $y$는 없습니다.
:::

:::check[$L \subseteq M$이 콤팩트이고 $y \in P - f(C_f \cap L)$이면 $y$는 $f$의 정칙값인가?]
아닐 수 있습니다. $L$ 밖에 $f(x) = y$인 임계점 $x$가 있을 수 있기 때문입니다. $L = \emptyset$이면 $P - f(C_f \cap L) = P$이므로 임계값도 이 집합에 듭니다. $f^{-1}(y) \subseteq L$이라는 것을 따로 알면 $y$는 정칙값입니다.
:::
