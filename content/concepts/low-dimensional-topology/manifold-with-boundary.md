---
title: 경계가 있는 다양체
title_en: "Manifolds with Boundary"
aliases: ["다양체의 경계", "경계점", "늘린 매개화", "안쪽 벡터", "바깥쪽 벡터", "manifold with boundary", "outward vector"]
kind: definition
field: low-dimensional-topology
msc: ["57R40", "58A05"]
level: undergrad
summary: "점마다 둘레가 좌표 부분공간이나 그 반쪽으로 펴지는 ℝᴺ 의 부분집합을 경계가 있는 다양체라 한다. 경계점이 펴는 방법에 무관하다는 것, 경계가 한 차원 낮은 다양체라는 것, 접공간과 미분, 안쪽 벡터와 바깥쪽 벡터, 미분동형으로 옮기기, 함수가 0 이상인 부분, 닫힌 공과 반구와 구간의 곱의 예를 진술한다."
requires: [smooth-map-on-a-subset, smooth-manifold-in-rn, regular-value-of-a-smooth-map, rn-identifications-and-concatenation, boundary, curves-and-mean-value-inequality, tangent-space-of-a-manifold, compact-space, subspace, derivative-of-a-map-between-manifolds, unit-sphere-in-rn, interior-and-closure, chain-rule-along-a-curve, closed-subset-of-compact, local-parametrization-of-a-manifold, extension-to-a-basis, preimage-of-a-regular-value, smooth-manifold-examples]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "Definition 2.21, Lemma 2.22, Lemma 2.23, p. 61; 2.10, p. 62; Lemma 2.26, Example 2.27, p. 64–65"
    checked: original
    note: "출처는 반쪽 공간 {x_m ≥ 0} 의 열린집합과 미분동형인 근방으로 정하고, 경계가 근방에 무관하고 m − 1차원 다양체라는 것을 Lemma 2.23 에, 미분이 전사인 함수의 {f ≥ 0} 이 경계가 있는 다양체라는 것을 Lemma 2.22 에 둔다. 이 항목은 첫째 좌표를 쓰고 둘레의 공간까지 펴는 미분동형으로 정한다. 경계점이 펴기에 무관하다는 (1)의 증명은 출발 속도로 한다. 경계가 없는 다양체와의 곱((9)의 (iv))은 Lemma 2.26 이고, 두 구간의 곱인 정사각형이 꼭짓점에서 경계가 있는 다양체가 아니라는 Example 2.27 은 반례 '정사각형의 꼭짓점'과 같은 예이다. 바깥쪽 법벡터는 경계의 방향을 정하는 데 쓰인다(p. 62)."
  - ref: allcock-shivkumar-differential-topology
    loc: "2.3, p. 21–22 (Example 2.3.1, Example 2.3.2, Proposition 2.3.3)"
    checked: original
    note: "출처는 첫째 좌표가 0 이상인 반쪽 공간을 쓴다. 닫힌구간과 닫힌 공의 예, 경계가 경계 없는 다양체라는 것, 경계점에서도 접공간이 온전한 차원을 갖는다는 설명이 있다. 이 항목은 접공간을 출발 속도와 그 −1배 전체로 정하고 (4), (6)으로 안쪽과 바깥쪽을 나눈다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
매끄러운 사상과 매끄러운 미분동형은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이고, 다양체, $m$차원으로 펴는 미분동형, 부분공간 $E_m^N$은 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 것이다. 정칙값은 [[regular-value-of-a-smooth-map|정칙점과 정칙값]]의 것이고, $x \frown y$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 것이다. $N$, $N'$은 자연수, $m$은 $0$ 이상인 정수이다. $1 \le m \le N$일 때
$$
H_m^N = \{y \in E_m^N : y_1 \ge 0\}
$$
으로 쓴다. $W$, $W'$이 $\mathbb{R}^N$의 열린집합이고 $\Phi : W \to W'$이 매끄러운 미분동형이며 $\Phi(W \cap M) = W' \cap H_m^N$이면 $\Phi$를 $M \subseteq \mathbb{R}^N$을 **반쪽으로 펴는 미분동형**이라 하고, $p \in W \cap M$이면 $p$에서 반쪽으로 펴는 미분동형이라 한다.

**경계가 있는 다양체.** $M \subseteq \mathbb{R}^N$이 **경계가 있는 $m$차원 다양체**(manifold with boundary)라는 것은 정확히, 모든 $p \in M$에 대하여 $m \le N$이고, $p$에서 $M$을 $m$차원으로 펴는 미분동형이 있거나 $m \ge 1$이며 $p$에서 $M$을 반쪽으로 펴는 미분동형이 있을 때이다.

**경계점과 경계.** $M$이 경계가 있는 $m$차원 다양체라 하자. $p \in M$이 $M$의 **경계점**이라는 것은 정확히 $m \ge 1$이고, $p$에서 $M$을 반쪽으로 펴는 미분동형 $\Phi$ 가운데 $\Phi(p)_1 = 0$인 것이 있을 때이다. 경계점 전체의 집합을 $M$의 **경계**(boundary)라 하고 $\operatorname{bdry} M$으로 쓴다. 보통 $\partial M$으로 쓰지만 이 사이트의 $\partial A$는 [[boundary|위상공간에서의 경계]]라서 구별한다. "경계가 있는"은 $\operatorname{bdry} M = \emptyset$인 경우를 허락하는 말이다.

**출발 속도와 접공간.** $M$이 경계가 있는 $m$차원 다양체이고 $p \in M$이라 하자. $\varepsilon$이 양수이고 $\gamma : [0, \varepsilon) \to \mathbb{R}^N$이 매끄러우며 모든 $t$에서 $\gamma(t) \in M$이고 $\gamma(0) = p$이면, $\gamma$를 $p$에서 출발하는 $M$ 안의 매끄러운 곡선이라 하고 $\gamma'(0)$을 $p$에서의 $M$의 **출발 속도**라 한다. $\gamma'(0)$은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 끝점에서의 미분계수이다. $v$나 $-v$가 출발 속도인 $v \in \mathbb{R}^N$ 전체의 집합을 $M$의 $p$에서의 **접공간**이라 하고 $T_pM$으로 쓴다.

**안쪽과 바깥쪽.** $p \in \operatorname{bdry} M$이고 $v \in T_pM$이라 하자. $v$가 출발 속도이고 $v \notin T_p(\operatorname{bdry} M)$이면 $v$를 **안쪽** 벡터라 하고, $-v$가 안쪽 벡터이면 $v$를 **바깥쪽** 벡터라 한다. $T_p(\operatorname{bdry} M)$은 아래 (2)의 (i)의 다양체 $\operatorname{bdry} M$의 [[tangent-space-of-a-manifold|다양체의 접공간]]이다.

아래에서 $M \subseteq \mathbb{R}^N$은 경계가 있는 $m$차원 다양체이다. 다음이 성립한다.

1. (경계점은 펴기에 따르지 않는다) $p \in \operatorname{bdry} M$이면 $p$에서 $M$을 $m$차원으로 펴는 미분동형은 없고, $p$에서 $M$을 반쪽으로 펴는 모든 미분동형 $\Phi$에서 $\Phi(p)_1 = 0$이다. $p \in M - \operatorname{bdry} M$이면 $p$에서 $M$을 $m$차원으로 펴는 미분동형이 있다. 따라서 $\operatorname{bdry} M = \emptyset$인 것은 정확히 $M$이 $m$차원 다양체일 때이다.
2. (경계와 그 나머지)
   - (i) $M - \operatorname{bdry} M$은 $M$에서 열린집합이고 $m$차원 다양체이다. $m \ge 1$이면 $\operatorname{bdry} M$은 $M$에서 닫힌집합이고 $m - 1$차원 다양체이다. $M$이 [[compact-space|콤팩트]]이면 $\operatorname{bdry} M$도 콤팩트이다.
   - (ii) $M'$이 $M$에서 열린집합이면 $M'$은 경계가 있는 $m$차원 다양체이고 $\operatorname{bdry} M' = M' \cap \operatorname{bdry} M$이다. 거꾸로 $X \subseteq \mathbb{R}^N$의 모든 점 $p$에 대하여 $p$를 품고 $X$에서 열려 있으며 경계가 있는 $m$차원 다양체인 $X_p \subseteq X$가 있으면 $X$는 경계가 있는 $m$차원 다양체이다.
3. (경계점 근방의 매개화) $p \in \operatorname{bdry} M$이고 $O \subseteq \mathbb{R}^N$이 $p$를 품는 열린집합이라 하자. $B = B(0_{\mathbb{R}^m}, 1)$로 쓰면, $m$차원 다양체 $L \subseteq O$와 매끄러운 미분동형 $\psi : B \to L$이 있어 $\psi(0_{\mathbb{R}^m}) = p$이고,
   $$
   \begin{aligned}
   &\psi(\{u \in B : u_1 \ge 0\}) \\
   &\quad = L \cap M, \\
   &\psi(\{u \in B : u_1 = 0\}) \\
   &\quad = L \cap \operatorname{bdry} M
   \end{aligned}
   $$
   이며 $L \cap M$은 $M$에서 열린집합이다. 이런 $\psi$를 $p$ 근방의 **늘린 매개화**라 한다.
4. (접공간) $T_pM$은 $\mathbb{R}^N$의 $m$차원 [[subspace|부분공간]]이다.
   - (i) $p \in M - \operatorname{bdry} M$이면 $T_pM$은 다양체 $M - \operatorname{bdry} M$의 접공간과 같고, 그 원소는 모두 출발 속도이다. 따라서 $\operatorname{bdry} M = \emptyset$이면 $T_pM$은 다양체의 접공간과 같은 것이다.
   - (ii) $p \in \operatorname{bdry} M$이고 $\Phi$가 $p$에서 $M$을 반쪽으로 펴는 미분동형이면, $v \in \mathbb{R}^N$에 대하여 $v$가 출발 속도인 것은 정확히 $D\Phi(p)v \in H_m^N$일 때이고, $v \in T_pM$인 것은 정확히 $D\Phi(p)v \in E_m^N$일 때이며, $v \in T_p(\operatorname{bdry} M)$인 것은 정확히 $D\Phi(p)v \in E_m^N$이고 $(D\Phi(p)v)_1 = 0$일 때이다. $\psi$가 $p$ 근방의 늘린 매개화이면 $T_pM = \operatorname{Ran} D\psi(0_{\mathbb{R}^m})$이다.
5. (미분) $Q \subseteq \mathbb{R}^{N'}$이 경계가 있는 다양체이고 $f : M \to Q$가 매끄러우며 $p \in M$이라 하자. $p$에서 출발하는 $M$ 안의 모든 매끄러운 곡선 $\gamma$에서 $d_pf(\gamma'(0)) = (f \circ \gamma)'(0)$인 선형사상 $d_pf : T_pM \to T_{f(p)}Q$가 정확히 하나 있다. 이것을 $f$의 $p$에서의 **미분**이라 한다.
   - (i) $F$가 $f$의 $p$ 근방에서의 매끄러운 연장이면 모든 $v \in T_pM$에서 $d_pf(v) = DF(p)v$이다. $\operatorname{bdry} M = \operatorname{bdry} Q = \emptyset$이면 $d_pf$는 [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 것과 같다.
   - (ii) $g : Q \to R$가 경계가 있는 다양체 $R$로의 매끄러운 사상이면 $d_p(g \circ f) = d_{f(p)}g \circ d_pf$이다. $f$가 매끄러운 미분동형이면 $d_pf$는 동형사상이다.
   - (iii) $M_1 \subseteq M$이 경계가 있는 다양체이고 $p \in M_1$이면 $T_pM_1 \subseteq T_pM$이고 $d_p(f|_{M_1})$은 $d_pf$를 $T_pM_1$로 제한한 것이다. $M_1$이 $M$에서 열린집합이면 $T_pM_1 = T_pM$이다.
   - (iv) 매끄러운 $g : M \to \mathbb{R}$의 미분 $d_pg : T_pM \to \mathbb{R}$는 $x$에서의 값이 $g(x)e_1$인 사상 $M \to \mathbb{R}^1$의 미분의 첫째 성분으로 정한다.
6. (안쪽과 바깥쪽) $p \in \operatorname{bdry} M$이고 $v \in T_pM$이면, $v$는 안쪽 벡터이거나 바깥쪽 벡터이거나 $T_p(\operatorname{bdry} M)$의 원소이고 셋 가운데 정확히 하나만 성립한다. $\Phi$가 $p$에서 $M$을 반쪽으로 펴는 미분동형이면 이 셋은 차례로 $(D\Phi(p)v)_1$이 양수, 음수, $0$인 경우이고, $\psi$가 $p$ 근방의 늘린 매개화이고 $v = D\psi(0_{\mathbb{R}^m})h$이면 차례로 $h_1$이 양수, 음수, $0$인 경우이다. 안쪽 벡터는 있고, 안쪽 벡터 둘의 합과 안쪽 벡터의 양수배와 안쪽 벡터에 $T_p(\operatorname{bdry} M)$의 원소를 더한 것은 안쪽 벡터이다.
7. (미분동형으로 옮기기) $X \subseteq \mathbb{R}^{N'}$이고 $h : M \to X$가 매끄러운 미분동형이면, $X$는 경계가 있는 $m$차원 다양체이고 $h(\operatorname{bdry} M) = \operatorname{bdry} X$이다. $p \in \operatorname{bdry} M$이고 $v \in T_pM$이면, $v$가 안쪽 벡터인 것은 정확히 $d_ph(v)$가 $h(p)$에서의 $X$의 안쪽 벡터일 때이다. 바깥쪽 벡터도 같다.
8. ($0$ 이상인 쪽) $P \subseteq \mathbb{R}^N$이 $m$차원 다양체이고 $m \ge 1$이며 $g : P \to \mathbb{R}$가 매끄럽고 $0$이 $g$의 정칙값이라 하자. 그러면 $P_+ = \{x \in P : g(x) \ge 0\}$은 경계가 있는 $m$차원 다양체이고 $\operatorname{bdry} P_+ = \{x \in P : g(x) = 0\}$이다. $x \in P_+$이면 $T_xP_+ = T_xP$이다. $x \in \operatorname{bdry} P_+$이고 $v \in T_xP$이면, $v$가 안쪽 벡터인 것은 정확히 $d_xg(v) > 0$일 때이고, 바깥쪽 벡터인 것은 정확히 $d_xg(v) < 0$일 때이며, $T_x(\operatorname{bdry} P_+) = \operatorname{Ker} d_xg$이다.
9. (예)
   - (i) (닫힌구간) $a < b$인 실수 $a$, $b$에 대하여 $I = \{te_1 : a \le t \le b\}$는 $\mathbb{R}^1$ 안의 경계가 있는 $1$차원 다양체이고 $\operatorname{bdry} I = \{ae_1, be_1\}$이다. $se_1$이 $be_1$에서 바깥쪽인 것은 정확히 $s > 0$일 때이고, $ae_1$에서 바깥쪽인 것은 정확히 $s < 0$일 때이다.
   - (ii) (닫힌 공) $c \in \mathbb{R}^N$이고 $r > 0$이면 닫힌 공 $C(c, r) = \{x \in \mathbb{R}^N : \lVert x - c \rVert \le r\}$은 경계가 있는 $N$차원 다양체이고 $\operatorname{bdry} C(c, r) = \{x \in \mathbb{R}^N : \lVert x - c \rVert = r\}$이다. 이 경계의 점 $x$에서 $v \in \mathbb{R}^N$이 바깥쪽인 것은 정확히 $\langle x - c, v \rangle > 0$일 때이다.
   - (iii) (닫힌 반구) $n$이 자연수이면 $D = \{x \in \mathbb{S}^n : x_{n+1} \ge 0\}$은 경계가 있는 $n$차원 다양체이고 $\operatorname{bdry} D = \{x \in \mathbb{S}^n : x_{n+1} = 0\}$이다. $\mathbb{S}^n$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]이다.
   - (iv) (구간과의 곱) $K \subseteq \mathbb{R}^N$이 $k$차원 다양체이면 $Z = \{te_1 \frown x : 0 \le t \le 1,\ x \in K\} \subseteq \mathbb{R}^{1+N}$은 경계가 있는 $k + 1$차원 다양체이고 $\operatorname{bdry} Z = \{te_1 \frown x : t \in \{0, 1\},\ x \in K\}$이다. $x \in K$, $w \in T_xK$이고 $s$가 실수일 때 $se_1 \frown w$가 $e_1 \frown x$에서 바깥쪽인 것은 정확히 $s > 0$일 때이고, $0_{\mathbb{R}^1} \frown x$에서 바깥쪽인 것은 정확히 $s < 0$일 때이다.
10. (가장 큰 차원) $m = N$이면 $M - \operatorname{bdry} M$은 $\mathbb{R}^N$에서의 $M$의 [[interior-and-closure|내부]]이다. 여기에 더해 $M$이 $\mathbb{R}^N$에서 닫힌집합이면 $\operatorname{bdry} M = \partial M$이다.
:::

:::english
Write $H_m^N = \{y \in E_m^N : y_1 \ge 0\}$ for $1 \le m \le N$. A smooth diffeomorphism $\Phi : W \to W'$ of open subsets of $\mathbb{R}^N$ with $\Phi(W \cap M) = W' \cap H_m^N$ is a **half-flattening** of $M \subseteq \mathbb{R}^N$, at every $p \in W \cap M$. $M$ is an **$m$-dimensional manifold with boundary** if for every $p \in M$ we have $m \le N$ and there is at $p$ either a flattening of $M$ in dimension $m$ or, with $m \ge 1$, a half-flattening. A point $p \in M$ is a **boundary point** if $m \ge 1$ and some half-flattening $\Phi$ at $p$ has $\Phi(p)_1 = 0$. The set of boundary points is the **boundary** $\operatorname{bdry} M$, usually written $\partial M$. On this site $\partial A$ is the topological boundary, hence the different notation. The boundary may be empty.

A **departure velocity** of $M$ at $p$ is $\gamma'(0)$ for a smooth $\gamma : [0, \varepsilon) \to \mathbb{R}^N$ with values in $M$ and $\gamma(0) = p$. The **tangent space** $T_pM$ is the set of $v$ such that $v$ or $-v$ is a departure velocity. For $p \in \operatorname{bdry} M$, a departure velocity $v \notin T_p(\operatorname{bdry} M)$ is an **inward** vector, and $v$ is **outward** if $-v$ is inward.

Let $M \subseteq \mathbb{R}^N$ be an $m$-dimensional manifold with boundary.

1. (Boundary points do not depend on the flattening) If $p \in \operatorname{bdry} M$, there is no flattening of $M$ at $p$ in dimension $m$, and $\Phi(p)_1 = 0$ for every half-flattening $\Phi$ at $p$. If $p \in M - \operatorname{bdry} M$, there is a flattening at $p$. So $\operatorname{bdry} M = \emptyset$ exactly when $M$ is an $m$-dimensional manifold.
2. (The boundary and the rest) (i) $M - \operatorname{bdry} M$ is open in $M$ and is an $m$-dimensional manifold. If $m \ge 1$, $\operatorname{bdry} M$ is closed in $M$ and is an $(m - 1)$-dimensional manifold. If $M$ is compact, so is $\operatorname{bdry} M$. (ii) A relatively open $M' \subseteq M$ is an $m$-dimensional manifold with boundary and $\operatorname{bdry} M' = M' \cap \operatorname{bdry} M$. Conversely, if every point $p$ of $X \subseteq \mathbb{R}^N$ lies in a relatively open $X_p \subseteq X$ that is an $m$-dimensional manifold with boundary, then so is $X$.
3. (Parametrization near a boundary point) Let $p \in \operatorname{bdry} M$, let $O$ be an open set containing $p$ and $B = B(0_{\mathbb{R}^m}, 1)$. There are an $m$-dimensional manifold $L \subseteq O$ and a smooth diffeomorphism $\psi : B \to L$ with $\psi(0_{\mathbb{R}^m}) = p$, $\psi(\{u \in B : u_1 \ge 0\}) = L \cap M$ and $\psi(\{u \in B : u_1 = 0\}) = L \cap \operatorname{bdry} M$, and $L \cap M$ is open in $M$. Such a $\psi$ is an **extended parametrization** near $p$.
4. (Tangent space) $T_pM$ is an $m$-dimensional subspace of $\mathbb{R}^N$. (i) For $p \in M - \operatorname{bdry} M$ it is the tangent space of the manifold $M - \operatorname{bdry} M$ and all its elements are departure velocities. So the new notion agrees with the old one if $\operatorname{bdry} M = \emptyset$. (ii) For $p \in \operatorname{bdry} M$, a half-flattening $\Phi$ at $p$ and $v \in \mathbb{R}^N$: $v$ is a departure velocity exactly when $D\Phi(p)v \in H_m^N$, $v \in T_pM$ exactly when $D\Phi(p)v \in E_m^N$, and $v \in T_p(\operatorname{bdry} M)$ exactly when $D\Phi(p)v \in E_m^N$ and $(D\Phi(p)v)_1 = 0$. For an extended parametrization $\psi$ near $p$, $T_pM = \operatorname{Ran} D\psi(0_{\mathbb{R}^m})$.
5. (Derivative) Let $f : M \to Q$ be a smooth map to a manifold with boundary and $p \in M$. There is exactly one linear map $d_pf : T_pM \to T_{f(p)}Q$ with $d_pf(\gamma'(0)) = (f \circ \gamma)'(0)$ for all smooth curves $\gamma$ in $M$ departing from $p$. (i) $d_pf(v) = DF(p)v$ for every smooth local extension $F$ of $f$ at $p$, and $d_pf$ is the earlier derivative if both boundaries are empty. (ii) The chain rule holds, and $d_pf$ is an isomorphism if $f$ is a smooth diffeomorphism. (iii) For a manifold with boundary $M_1 \subseteq M$ and $p \in M_1$, $T_pM_1 \subseteq T_pM$ and $d_p(f|_{M_1})$ is the restriction of $d_pf$. If $M_1$ is open in $M$, the tangent spaces agree. (iv) The derivative $d_pg : T_pM \to \mathbb{R}$ of a smooth $g : M \to \mathbb{R}$ is the first component of the derivative of the map with value $g(x)e_1$.
6. (Inward and outward) For $p \in \operatorname{bdry} M$ and $v \in T_pM$ exactly one of these holds: $v$ is inward, $v$ is outward, $v \in T_p(\operatorname{bdry} M)$. These are the cases where $(D\Phi(p)v)_1$ is positive, negative, zero for a half-flattening $\Phi$ at $p$, and where $h_1$ is positive, negative, zero if $v = D\psi(0_{\mathbb{R}^m})h$ for an extended parametrization $\psi$ near $p$. Inward vectors exist. Sums and positive multiples of inward vectors, and an inward vector plus an element of $T_p(\operatorname{bdry} M)$, are inward.
7. (Transport by diffeomorphisms) If $h : M \to X \subseteq \mathbb{R}^{N'}$ is a smooth diffeomorphism, $X$ is an $m$-dimensional manifold with boundary and $h(\operatorname{bdry} M) = \operatorname{bdry} X$. For $p \in \operatorname{bdry} M$, $v \in T_pM$ is inward exactly when $d_ph(v)$ is inward for $X$ at $h(p)$, and the same holds for outward vectors.
8. (The nonnegative side) Let $P \subseteq \mathbb{R}^N$ be an $m$-dimensional manifold, $m \ge 1$, and let $0$ be a regular value of a smooth $g : P \to \mathbb{R}$. Then $P_+ = \{x \in P : g(x) \ge 0\}$ is an $m$-dimensional manifold with boundary, $\operatorname{bdry} P_+ = \{x \in P : g(x) = 0\}$ and $T_xP_+ = T_xP$ for $x \in P_+$. For $x \in \operatorname{bdry} P_+$ and $v \in T_xP$, $v$ is inward exactly when $d_xg(v) > 0$, outward exactly when $d_xg(v) < 0$, and $T_x(\operatorname{bdry} P_+) = \operatorname{Ker} d_xg$.
9. (Examples) (i) For $a < b$, $I = \{te_1 : a \le t \le b\}$ is a $1$-dimensional manifold with boundary $\{ae_1, be_1\}$. The vector $se_1$ is outward at $be_1$ exactly when $s > 0$ and at $ae_1$ exactly when $s < 0$. (ii) The closed ball $C(c, r)$ in $\mathbb{R}^N$, $r > 0$, is an $N$-dimensional manifold with boundary $\{x : \lVert x - c \rVert = r\}$, and $v$ is outward at $x$ exactly when $\langle x - c, v \rangle > 0$. (iii) For a natural number $n$ the closed hemisphere $D = \{x \in \mathbb{S}^n : x_{n+1} \ge 0\}$ is an $n$-dimensional manifold with boundary $\{x \in \mathbb{S}^n : x_{n+1} = 0\}$. (iv) For a $k$-dimensional manifold $K \subseteq \mathbb{R}^N$, $Z = \{te_1 \frown x : 0 \le t \le 1, x \in K\}$ is a $(k + 1)$-dimensional manifold with boundary $\{te_1 \frown x : t \in \{0, 1\}, x \in K\}$. For $w \in T_xK$, $se_1 \frown w$ is outward at $e_1 \frown x$ exactly when $s > 0$ and at $0_{\mathbb{R}^1} \frown x$ exactly when $s < 0$.
10. (Top dimension) If $m = N$, then $M - \operatorname{bdry} M$ is the interior of $M$ in $\mathbb{R}^N$. If moreover $M$ is closed in $\mathbb{R}^N$, then $\operatorname{bdry} M = \partial M$.
:::

## 직관

닫힌 공이나 닫힌구간은 다양체가 아닙니다. 가장자리의 점 둘레는 공간 전체처럼 생기지 않고 반쪽 공간처럼 생겼습니다. 그래서 둘레가 반쪽 공간 $\{y_1 \ge 0\}$처럼 펴지는 점까지 허락한 것이 경계가 있는 다양체입니다. 경계점은 펴는 방법 하나로 정했지만, 다른 방법으로 펴도 경계점은 경계점입니다. 그 까닭을 속도로 볼 수 있습니다. 경계점에서는 어떤 방향으로는 떠날 수 있어도 그 반대 방향으로는 떠날 수 없습니다. 안쪽 점에서는 이런 일이 없습니다.

접공간에는 떠날 수 없는 방향도 넣습니다. 그래야 경계점에서도 접공간이 $m$차원 벡터공간이 되고 미분을 선형사상으로 다룰 수 있습니다. 접공간은 경계의 접공간에 의해 두 쪽으로 나뉘고, 떠날 수 있는 쪽이 안쪽, 반대쪽이 바깥쪽입니다.

"경계"라는 말에 주의해야 합니다. $\operatorname{bdry} M$은 $M$ 자신의 모양으로 정해지고 언제나 $M$의 부분집합입니다. 위상 경계 $\partial M$은 $M$이 $\mathbb{R}^N$ 안에 어떻게 놓였는지로 정해집니다. 반구면은 $\mathbb{R}^3$에서 위상 경계가 자신 전체이지만 $\operatorname{bdry}$는 적도뿐입니다.

## 증명

:::idea
펴는 미분동형은 $M$ 안에서 떠나는 곡선을 좌표 공간이나 반쪽 공간 안에서 떠나는 곡선으로 옮긴다. 반쪽 공간의 가장자리에서 떠나는 곡선은 첫째 좌표의 미분계수가 $0$ 이상이다. 이것으로 (1), (4), (6)을 얻는다. (7)은 경계점 근방에서 $h$를 늘린 매개화 너머까지 연장해 역함수 정리를 쓰는 것이고, (8)은 $g$를 첫째 좌표로 갖는 매개화를 잡아 (7)로 옮기는 것이다.
:::

:::hint
$\eta : [0, \varepsilon) \to \mathbb{R}$가 $\eta(0) = 0$이고 $\eta \ge 0$이면 $\eta'(0)$의 부호는 무엇인가? 이 사실은 경계점에서 떠날 수 없는 방향이 있음을 어떻게 보여 주는가?
:::

:::hint
(7)에서 $h \circ \psi$는 $\{u_1 \ge 0\}$에서만 정해진다. 매끄러움의 정의는 $u = 0$의 근방에서 무엇을 주는가? 연장한 사상의 $0$에서의 전미분이 단사임은 $h^{-1}$의 연장으로 보인다.
:::

:::proof
**준비.** $p \in M$이라 하자.

(가) $\Phi : W \to W'$이 $p$에서 $M$을 $m$차원으로 펴는 미분동형이면, $v \in \mathbb{R}^N$이 출발 속도인 것은 정확히 $D\Phi(p)v \in E_m^N$일 때이다.

(나) $\Phi : W \to W'$이 $p$에서 $M$을 반쪽으로 펴는 미분동형이고 $\Phi(p)_1 = 0$이면, $v$가 출발 속도인 것은 정확히 $D\Phi(p)v \in H_m^N$일 때이다.

(다) $\Phi : W \to W'$이 $p$에서 $M$을 반쪽으로 펴는 미분동형이고 $\Phi(p)_1 > 0$이면, $W'_0 = \{y \in W' : y_1 > 0\}$과 $W_0 = \Phi^{-1}(W'_0)$에 대하여 $\Phi : W_0 \to W'_0$은 $p$에서 $M$을 $m$차원으로 편다.

(다)는 $W'_0 \cap H_m^N = W'_0 \cap E_m^N$에서 나온다. (가)와 (나)를 함께 보인다. $\gamma$가 $p$에서 출발하는 $M$ 안의 매끄러운 곡선이면 $0$에 가까운 $t \ge 0$에서 $\eta = \Phi \circ \gamma$가 정해지고, 그 값은 (가)에서는 $E_m^N$에, (나)에서는 $H_m^N$에 든다. 연쇄법칙([[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (1))에 의해 $\eta'(0) = D\Phi(p)\gamma'(0)$이다. $j > m$이면 $\eta_j$는 $0$이므로 $\eta'(0) \in E_m^N$이다. (나)에서는 $\eta_1(0) = 0$이고 $\eta_1 \ge 0$이므로 차분몫의 극한 $\eta_1'(0)$은 $0$ 이상이다. 거꾸로 $w = D\Phi(p)v$가 (가)에서는 $E_m^N$에, (나)에서는 $H_m^N$에 들면, $0$에 가까운 $t \ge 0$에서 $\gamma(t) = \Phi^{-1}(\Phi(p) + tw)$로 정한 $\gamma$는 매끄럽고 값이 $M$에 들며 $\gamma(0) = p$이고 $\gamma'(0) = D\Phi(p)^{-1}w = v$이다.

**(1).** $p \in \operatorname{bdry} M$이라 하고, $\Phi(p)_1 = 0$인 반쪽으로 펴는 미분동형 $\Phi$를 잡아 $v = D\Phi(p)^{-1}e_1$로 두자. (나)에 의해 $v$는 출발 속도이고 $-v$는 아니다. $p$에서 $M$을 $m$차원으로 펴는 미분동형이 있으면 (가)에 의해 출발 속도의 집합은 $-1$배에 닫혀 있으므로 어긋난다. 따라서 그런 미분동형은 없고, (다)에 의해 $\Phi(p)_1 > 0$인 반쪽으로 펴는 미분동형도 없다. $p \in M - \operatorname{bdry} M$이면 $p$에서 $m$차원으로 펴는 미분동형이 있거나, $\Phi(p)_1 > 0$인 반쪽으로 펴는 미분동형이 있어 (다)를 쓴다. 마지막 주장은 앞의 둘과 정의에서 나온다.

**(2)의 (i).** $p \in M - \operatorname{bdry} M$이고 $\Phi : W \to W'$이 $p$에서 $M$을 $m$차원으로 펴는 미분동형이면, $\Phi$는 $W \cap M$의 모든 점에서 그렇다. (1)에 의해 $W \cap M \subseteq M - \operatorname{bdry} M$이다. 따라서 $M - \operatorname{bdry} M$은 $M$에서 열려 있고 $\Phi$가 이것을 편다. $m = 0$이면 $\operatorname{bdry} M = \emptyset$이다. $m \ge 1$이고 $p \in \operatorname{bdry} M$이며 $\Phi : W \to W'$이 $p$에서 $M$을 반쪽으로 펴는 미분동형이라 하자. $x \in W \cap M$이면 $\Phi$는 $x$에서도 반쪽으로 펴므로, (1)과 정의에 의해 $x \in \operatorname{bdry} M$인 것은 정확히 $\Phi(x)_1 = 0$일 때이다. 곧
$$
\begin{aligned}
&\Phi(W \cap \operatorname{bdry} M) \\
&\quad = W' \cap \{y \in E_m^N : y_1 = 0\}
\end{aligned}
$$
이다. 좌표의 순서를 바꾸는 선형사상 $R(y) = (y_2, \dots, y_m, y_1, y_{m+1}, \dots, y_N)$은 $\{y \in E_m^N : y_1 = 0\}$을 $E_{m-1}^N$으로 옮기므로 $R \circ \Phi$는 $\operatorname{bdry} M$을 $m - 1$차원으로 편다. $\operatorname{bdry} M$은 열린 부분집합의 여집합이므로 $M$에서 닫혀 있고, $M$이 콤팩트이면 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (1)에 의해 콤팩트이다.

**(2)의 (ii).** $M' = O \cap M$이고 $O$가 열린집합이라 하자. $p \in M'$에서 $M$을 펴거나 반쪽으로 펴는 $\Phi$를 $W \cap O$로 제한하면 $M'$을 같은 방식으로 펴고 $\Phi(p)_1$은 그대로이다. 이것과 (1)에서 앞부분이 나온다. 거꾸로 $X_p = O \cap X$이고 $O$가 열린집합이면, $p$에서 $X_p$를 펴거나 반쪽으로 펴는 미분동형을 $W \cap O$로 제한한 것은 $X$를 같은 방식으로 편다.

**(3).** $p$에서 $M$을 반쪽으로 펴는 $\Phi : W \to W'$을 잡자. (1)에 의해 $\Phi(p)_1 = 0$이다. $q = \Phi(p)$로 쓰고 $B(q, r) \subseteq W'$이며 $W_1 = \Phi^{-1}(B(q, r)) \subseteq O$인 $r > 0$을 잡는다. $J : \mathbb{R}^m \to E_m^N$을 $u$의 뒤에 $0$을 $N - m$개 붙이는 선형사상이라 하고 $\psi(u) = \Phi^{-1}(q + rJu)$, $L = \psi(B)$로 두자. $q \in E_m^N$이므로 $L = \{x \in W_1 : \Phi(x) \in E_m^N\}$이고, $\Phi : W_1 \to B(q, r)$은 $L$을 $m$차원으로 편다. $\psi$는 매끄러운 전단사 $B \to L$이고 그 역함수는 $x$에 $r^{-1}(\Phi(x) - q)$의 앞의 $m$개 성분을 주므로 매끄럽다. $x = \psi(u)$이면 $\Phi(x)_1 = ru_1$이므로, $x \in M$인 것은 정확히 $u_1 \ge 0$일 때이고 $x \in \operatorname{bdry} M$인 것은 정확히 $u_1 = 0$일 때이다. $W_1 \cap M \subseteq L$이므로 $L \cap M = W_1 \cap M$은 $M$에서 열려 있다.

**(4).** $p \in M - \operatorname{bdry} M$이면 $p$에서 $M$을 $m$차원으로 펴는 $\Phi$가 있고 $M - \operatorname{bdry} M$도 편다. (가)와 [[tangent-space-of-a-manifold|다양체의 접공간]]의 (1)에 의해 (i)이 나온다. $p \in \operatorname{bdry} M$이라 하자. 출발 속도에 대한 주장은 (나)이다. $w \in E_m^N$이면 $w$나 $-w$가 $H_m^N$에 들므로 $T_pM$에 대한 주장이 나온다. $R \circ \Phi$에 다양체의 접공간의 (1)을 쓰면 $T_p(\operatorname{bdry} M)$에 대한 주장이 나온다. $D\Phi(p)$는 가역이므로 $T_pM$은 $m$차원 부분공간이다. $\psi$가 늘린 매개화이면, $h_1 \ge 0$인 $h \in \mathbb{R}^m$에 대하여 $t$에서의 값이 $\psi(th)$인 곡선이 $p$에서 출발하는 $M$ 안의 곡선이므로 $D\psi(0_{\mathbb{R}^m})h$는 출발 속도이다. 따라서 $\operatorname{Ran} D\psi(0_{\mathbb{R}^m}) \subseteq T_pM$이다. [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (3)에 의해 $\psi$는 $L$의 국소 매개화이므로 $D\psi(0_{\mathbb{R}^m})$은 단사이고, 두 공간의 차원이 모두 $m$이므로 같다.

**(5).** $F$를 $f$의 $p$ 근방에서의 매끄러운 연장이라 하자. $\gamma$가 $p$에서 출발하는 $M$ 안의 매끄러운 곡선이면 $0$에 가까운 $t$에서 $f \circ \gamma = F \circ \gamma$이므로 $(f \circ \gamma)'(0) = DF(p)\gamma'(0)$이고, 이것은 $Q$의 출발 속도이다. 따라서 $DF(p)$를 $T_pM$으로 제한한 것은 $T_{f(p)}Q$로 가고 조건을 만족한다. $T_pM$의 원소는 출발 속도이거나 그 $-1$배이므로 조건을 만족하는 선형사상은 하나뿐이다. 이것으로 (i)의 앞부분도 나왔고, 뒷부분은 다양체 사이의 사상의 미분의 (1)에서 나온다. (ii)에서 $f \circ \gamma$는 $f(p)$에서 출발하는 $Q$ 안의 매끄러운 곡선이므로 출발 속도 $v = \gamma'(0)$에서 두 선형사상의 값은 모두 $(g \circ f \circ \gamma)'(0)$이다. 항등사상의 미분은 항등사상이므로, $f$가 매끄러운 미분동형이면 $d_{f(p)}(f^{-1})$이 $d_pf$의 역이다. (iii)에서 $M_1$ 안의 곡선은 $M$ 안의 곡선이다. $M_1$이 $M$에서 열려 있으면 $M$ 안의 곡선은 정의역을 줄이면 $M_1$ 안의 곡선이다. (iv)는 정의이다.

**(6).** $w = D\Phi(p)v$로 두면 $w \in E_m^N$이다. (4)의 (ii)에 의해 $v$가 안쪽인 것은 정확히 $w_1 > 0$일 때, 바깥쪽인 것은 정확히 $w_1 < 0$일 때, $v \in T_p(\operatorname{bdry} M)$인 것은 정확히 $w_1 = 0$일 때이다. 안쪽 벡터가 있다는 것은 $w = e_1$로 두면 되고, 합과 배수에 대한 주장은 첫째 성분의 부호이다. 늘린 매개화 $\psi$에 대하여, $h_1 = 0$이면 $t$에서의 값이 $\psi(th)$인 곡선은 $\operatorname{bdry} M$ 안에 있으므로 $D\psi(0_{\mathbb{R}^m})h \in T_p(\operatorname{bdry} M)$이다. $\{h : h_1 = 0\}$과 $T_p(\operatorname{bdry} M)$의 차원은 모두 $m - 1$이므로 $D\psi(0_{\mathbb{R}^m})h \in T_p(\operatorname{bdry} M)$인 것은 정확히 $h_1 = 0$일 때이다. $h_1 > 0$이면 $D\psi(0_{\mathbb{R}^m})h$는 출발 속도이므로 안쪽 벡터이고, $h_1 < 0$이면 $-h$에 이것을 써서 바깥쪽 벡터이다.

**(7).** $p \in M - \operatorname{bdry} M$이고 $q = h(p)$라 하자. $m = 0$이면 $\{p\}$가 $M$에서 열려 있고 $h$가 위상동형사상이므로 $\{q\}$는 $X$에서 열려 있다. $m \ge 1$이고 $\psi : U \to \mathbb{R}^N$이 $p$ 근방의 $M - \operatorname{bdry} M$의 국소 매개화이면, $\psi(U)$는 $M$에서 열려 있으므로 $h(\psi(U))$는 $X$에서 열려 있고, $h \circ \psi$는 $U$에서 $h(\psi(U))$로의 매끄러운 미분동형이므로 국소 매개화, 그래프, 방정식의 (3)에 의해 $X$의 국소 매개화이다. 어느 경우에나 $q$에서 $X$를 $m$차원으로 펴는 미분동형이 있다.

$p \in \operatorname{bdry} M$이라 하자. $h$의 $p$ 근방에서의 매끄러운 연장 $H$, $h^{-1}$의 $q$ 근방에서의 매끄러운 연장 $K$, $p$ 근방의 늘린 매개화 $\psi : B \to L$을 잡는다. $0 < r \le 1$인 $r$를 작게 잡으면 $B_r = B(0_{\mathbb{R}^m}, r)$에서 $\theta = H \circ \psi$가 정해지고 매끄러우며, $u \in B_r$이고 $u_1 \ge 0$이면 $\theta(u) = h(\psi(u))$이고 $K(\theta(u)) = \psi(u)$이다. $\xi_1 \ge 0$인 $\xi \in \mathbb{R}^m$에 대하여 $u = t\xi$로 두고 $t = 0$에서 미분하면 $DK(q)D\theta(0_{\mathbb{R}^m})\xi = D\psi(0_{\mathbb{R}^m})\xi$이고, 양쪽이 $\xi$에 대하여 선형이므로 이 등식은 모든 $\xi$에서 성립한다. $D\psi(0_{\mathbb{R}^m})$이 단사이므로 $D\theta(0_{\mathbb{R}^m})$도 단사이고 $m \le N'$이다. $D\theta(0_{\mathbb{R}^m})e_1, \dots, D\theta(0_{\mathbb{R}^m})e_m$에 $b_{m+1}, \dots, b_{N'}$을 이어 붙여 $\mathbb{R}^{N'}$의 기저를 만들고([[extension-to-a-basis|일차독립인 열을 기저로 늘리기]]의 (2))
$$
\begin{aligned}
G(y) &= \theta((y_1, \dots, y_m)) \\
&\quad + y_{m+1}b_{m+1} + \cdots + y_{N'}b_{N'}
\end{aligned}
$$
으로 정한다. $G$는 $\{y \in \mathbb{R}^{N'} : (y_1, \dots, y_m) \in B_r\}$에서 매끄럽고 $DG(0_{\mathbb{R}^{N'}})$은 가역이므로, [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (1)의 (iii)에 의해 $0_{\mathbb{R}^{N'}}$을 품는 열린집합 $V$가 있어 $G : V \to G(V)$는 열린집합 사이의 매끄러운 미분동형이다. $J' : \mathbb{R}^m \to \mathbb{R}^{N'}$을 뒤에 $0$을 붙이는 선형사상이라 하자.

$L \cap M$은 $M$에서 열려 있고 $h^{-1}$과 $\psi^{-1}$은 연속이므로, $q$를 품는 열린집합 $W_1 \subseteq G(V)$이 있어 $x \in W_1 \cap X$이면 $h^{-1}(x) \in L \cap M$이고 $u = \psi^{-1}(h^{-1}(x))$는 $u \in B_r$, $J'u \in V$를 만족한다. $\Psi = (G|_V)^{-1}$을 $W_1$로 제한하고 $W_1' = \Psi(W_1)$로 두자. $x \in W_1 \cap X$이고 $u$가 위와 같으면 $u_1 \ge 0$이고 $x = h(\psi(u)) = \theta(u) = G(J'u)$이므로 $\Psi(x) = J'u \in H_m^{N'}$이다. 거꾸로 $y \in W_1' \cap H_m^{N'}$이면 $y = J'u$이고 $u_1 \ge 0$인 $u \in B_r$가 있어 $G(y) = \theta(u) = h(\psi(u)) \in X$이다. 따라서 $\Psi : W_1 \to W_1'$은 $q$에서 $X$를 반쪽으로 펴고 $\Psi(q) = 0_{\mathbb{R}^{N'}}$이다.

이상으로 $X$는 경계가 있는 $m$차원 다양체이고 $h(\operatorname{bdry} M) \subseteq \operatorname{bdry} X$이다. $h^{-1}$에 같은 것을 쓰면 등호를 얻는다. 벡터에 대해서는, (5)에 의해 $d_ph$와 그 역이 출발 속도를 출발 속도로 옮기고, $h$를 $\operatorname{bdry} M$에서 $\operatorname{bdry} X$로의 매끄러운 미분동형으로 제한하면 $d_ph(T_p(\operatorname{bdry} M)) = T_q(\operatorname{bdry} X)$이다.

**(8).** $x \in P_+$라 하자. $g(x) > 0$이면 $\{z \in P : g(z) > 0\}$은 $P$에서 열려 있으므로 $m$차원 다양체이고, $P_+$에서도 열려 있다. $g(x) = 0$이면 $x$는 $g$의 정칙점이다. $\mathbb{R}^1$의 국소 매개화로 항등사상을 잡고 정칙점과 정칙값의 (5)를 쓰면, $x$ 근방의 $P$의 국소 매개화 $\psi : U \to \mathbb{R}^N$이 있어 모든 $u \in U$에서 $g(\psi(u)) = u_1$이다. $U_+ = \{u \in U : u_1 \ge 0\}$은 항등사상이 반쪽으로 펴므로 $\mathbb{R}^m$ 안의 경계가 있는 $m$차원 다양체이고 $\operatorname{bdry} U_+ = \{u \in U : u_1 = 0\}$이다. $\psi$는 $U_+$에서 $\psi(U) \cap P_+$로의 매끄러운 미분동형이므로, (7)에 의해 $\psi(U) \cap P_+$는 경계가 있는 $m$차원 다양체이고 그 경계는 $\{z \in \psi(U) : g(z) = 0\}$이다. $\{z \in P : g(z) > 0\}$과 $\psi(U) \cap P_+$는 $P_+$에서 열려 있으므로 (2)의 (ii)에 의해 처음 두 주장이 나온다.

(5)의 (iii)에 의해 $T_xP_+ \subseteq T_xP$이고 차원이 같으므로 둘은 같다. $x \in \operatorname{bdry} P_+$라 하자. [[preimage-of-a-regular-value|정칙값의 역상]]의 (1)에 의해 $T_x(\operatorname{bdry} P_+) = \operatorname{Ker} d_xg$이다. $v = \gamma'(0)$이 출발 속도이면 $g(\gamma(t)) \ge 0 = g(\gamma(0))$이므로 $d_xg(v) \ge 0$이다. 따라서 $v$가 안쪽 벡터이면 $d_xg(v) > 0$이고, $-v$에 이것을 쓰면 $v$가 바깥쪽 벡터일 때 $d_xg(v) < 0$이다. (6)에 의해 세 경우 가운데 하나만 성립하므로 거꾸로도 성립한다.

**(9).** 모두 (8)을 쓴다. $g$가 $P$의 점 $x$에서 $g(x) = 0$이고 $d_xg \ne 0$인지 확인한다.
- (i) $P = \mathbb{R}^1$이고 $g(te_1) = (t - a)(b - t)$이다. $d_{te_1}g(se_1) = (a + b - 2t)s$이고, $t = a$이면 $(b - a)s$, $t = b$이면 $(a - b)s$이다.
- (ii) $P = \mathbb{R}^N$이고 $g(x) = r^2 - \lVert x - c \rVert^2$이다. $d_xg(v) = -2\langle x - c, v \rangle$이고, $g(x) = 0$이면 $x - c$에서의 값은 $-2r^2 \ne 0$이다.
- (iii) $P = \mathbb{S}^n$이고 $g(x) = x_{n+1}$이다. $d_xg(v) = v_{n+1}$이고, $x_{n+1} = 0$이면 $\langle x, e_{n+1} \rangle = 0$이므로 $e_{n+1} \in T_x\mathbb{S}^n$이며([[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (1)) 여기서의 값은 $1$이다.
- (iv) $P = \{te_1 \frown x : t \in \mathbb{R},\ x \in K\}$이다. 이것은 $k + 1$차원 다양체이고 $te_1 \frown x$에서의 접공간은 $\{se_1 \frown w : w \in T_xK\}$이다(ℝᴺ 안의 매끄러운 다양체의 (3)과 다양체의 접공간의 (6)). $g(te_1 \frown x) = t(1 - t)$로 두면 $se_1 \frown w$에서의 미분의 값은 $(1 - 2t)s$이고, $t = 0$이면 $s$, $t = 1$이면 $-s$이다.

**(10).** $M - \operatorname{bdry} M$은 $N$차원 다양체이므로 $\mathbb{R}^N$의 열린집합이고, 따라서 $\operatorname{Int} M$에 포함된다. $\operatorname{Int} M$은 $\mathbb{R}^N$의 열린집합이므로 $N$차원 다양체이고 (1)에 의해 경계가 공집합이다. $\operatorname{Int} M$은 $M$에서도 열려 있으므로 (2)의 (ii)에 의해 $\operatorname{Int} M \cap \operatorname{bdry} M = \emptyset$이다. 따라서 둘은 같다. $M$이 $\mathbb{R}^N$에서 닫혀 있으면 $M$에 들지 않는 점은 $M$과 만나지 않는 근방을 가지므로, 위상 경계의 점은 정확히 $M$의 점 가운데 $\operatorname{Int} M$에 들지 않는 점이다. 곧 $\partial M = M - \operatorname{Int} M = \operatorname{bdry} M$이다.
:::

## 예시와 반례

:::example[반쪽 열린 구간]
$M = \{te_1 : 0 \le t < 1\}$은 $\{te_1 : t < 1\}$에서 $g(te_1) = t$로 (8)을 쓰면 경계가 있는 $1$차원 다양체이고 $\operatorname{bdry} M = \{0_{\mathbb{R}^1}\}$입니다. $\mathbb{R}^1$에서의 위상 경계는 $\{0_{\mathbb{R}^1}, e_1\}$입니다. $M$이 닫혀 있지 않으면 (10)의 뒷부분은 성립하지 않을 수 있습니다.
:::

:::example[반구의 접공간]
$D = \{x \in \mathbb{S}^2 : x_3 \ge 0\}$의 적도의 점 $e_1$에서 $T_{e_1}D = \{v \in \mathbb{R}^3 : v_1 = 0\}$은 $2$차원이고, $T_{e_1}(\operatorname{bdry} D)$는 $e_2$의 실수배 전체입니다. $g(x) = x_3$이므로 $v_3 > 0$인 접벡터가 안쪽, $v_3 < 0$인 접벡터가 바깥쪽입니다. 둘레의 공간 $\mathbb{R}^3$에서 구의 바깥을 가리키는 $e_1$은 $D$의 접벡터가 아니므로 어느 쪽도 아닙니다.
:::

:::counterexample[정사각형의 꼭짓점]
$M = \{x \in \mathbb{R}^2 : 0 \le x_1 \le 1,\ 0 \le x_2 \le 1\}$은 경계가 있는 다양체가 아닙니다. 원점에서의 출발 속도는 두 성분이 모두 $0$ 이상인 벡터 전체입니다. $v$나 $-v$가 이런 벡터인 $v$의 집합은 $e_1$과 $-e_2$를 품지만 $e_1 - e_2$를 품지 않으므로 부분공간이 아니고, (4)에 어긋납니다. 두 닫힌구간의 곱에서 이런 꼭짓점이 생깁니다. (9)의 (iv)에서 $K$를 경계가 없는 다양체로 둔 까닭입니다.
:::

## 확인 질문

:::check[$\operatorname{bdry} M$의 경계 $\operatorname{bdry}(\operatorname{bdry} M)$은 무엇인가?]
공집합입니다. $m \ge 1$이면 (2)의 (i)에 의해 $\operatorname{bdry} M$은 $m - 1$차원 다양체이고, 다양체의 경계는 (1)에 의해 공집합입니다. $m = 0$이면 $\operatorname{bdry} M$ 자신이 공집합입니다.
:::

:::check[경계점 $p$에서 바깥쪽 벡터 $v$는 $M$ 안의 곡선의 속도일 수 있는가?]
$p$에서 출발하는 곡선의 $0$에서의 속도일 수는 없습니다. $D\Phi(p)v$의 첫째 성분이 음수여서 $H_m^N$에 들지 않기 때문입니다. 그러나 $p$에서 끝나는 곡선의 마지막 속도일 수는 있습니다. $-v$를 속도로 출발하는 곡선을 거꾸로 따라가면 됩니다.
:::
