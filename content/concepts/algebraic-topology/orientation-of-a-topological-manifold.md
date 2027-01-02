---
title: 위상다양체의 방향과 기본류
title_en: Orientations and Fundamental Classes of Topological Manifolds
aliases: [위상다양체의 방향, 방향 가능한 위상다양체, 위상다양체의 기본류, 국소 생성원, 국소 호몰로지의 단면, 방향 이중 덮개, orientation, orientable manifold, fundamental class, orientation double cover]
kind: theorem
proof: full
field: algebraic-topology
msc: ["57N65", "55N10"]
level: grad
summary: 점마다 그 둘레의 n차 호몰로지의 생성원을 국소적으로 맞게 고른 것을 위상다양체의 방향이라 한다. 방향이 있으면 콤팩트 집합마다 점에서의 값을 모두 잇는 류가 정확히 하나 있고, 닫힌 다양체 전체에서는 그것이 기본류이다. 방향이 있는지를 이중 피복의 연결성으로 판정하고, 연결인 닫힌 다양체의 가장 높은 차수의 호몰로지를 계산한다. 계수가 두 원소의 체이면 방향은 언제나 정확히 하나이다.
requires: [module, topological-manifold, homology-near-compact-sets, relative-singular-homology, covering-map, number-of-sheets, simply-connected-space, orbit-space-examples, excision-theorem, singular-homology-of-balls-and-spheres, singular-mayer-vietoris-sequence, basis-for-a-topology, lifting-criterion, sphere-is-simply-connected, homotopy-invariance-of-singular-homology]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "32 Cap product and Čech cohomology, p. 94; 35절(Finish off the proof of Ȟ^p excision, topological manifolds, fundamental classes), Definitions 35.6, 35.8, Example 35.7, p. 105, Construction 35.9, pp. 105–106, Theorem 35.12, p. 106; 36 Fundamental class, Theorem 36.3, pp. 107–108, Definition 36.5, p. 108, p. 109 의 목록; 37 Covering spaces and Poincaré duality, Corollary 37.4, p. 110"
    checked: original
    note: "출처는 점마다의 국소 호몰로지를 모은 공간에 위상을 주고 그 단면으로 방향을 정한다. 이 항목은 같은 조건을 점마다 열린집합 하나와 류 하나가 있다는 말로 적는다. 출처는 (2)의 류가 있다는 것의 증명을 합집합의 단계까지만 적고, 방향이 없는 연결인 닫힌 다양체의 n차 호몰로지는 109쪽에서 미루어 두었다가 110쪽에서 기본군의 작용에 고정된 원소로 설명하며, 모든 계수의 답을 Corollary 37.4 에 적는다. 이 항목의 (6)은 같은 답을 이중 덮개의 연결성에서 얻는다. 이중 덮개가 늘 방향을 갖는다는 것은 108–109쪽에 있다. 출처는 방향 국소계를 기본군에서 ℤ/2 로 가는 준동형으로 적고(110쪽), 이 항목은 (5)의 (iii)을 이중 덮개에서 얻는다. Example 35.7 은 ℝP² 가 정수 계수의 기본류를 갖지 않고 법 2 계수의 기본류를 갖는다는 것을 표로 적으며, 예 '실사영평면과 계수'와 겹친다."
  - ref: chen-napkin
    loc: "Application of cohomology 장 끝의 문제, tex/homology/cup-product.tex:1015–1020"
    checked: original
    note: "차원이 짝수인 실사영공간이 방향 가능하지 않음을 보이라는 문제이다. (7)의 한쪽 방향이며, 힌트는 베티 수의 대칭을 쓰라는 것이다. 이 항목은 대척 사상이 가장 높은 차수에 유도하는 준동형으로 판정한다."
  - ref: benedetti-differential-topology
    loc: "2.9. Parallelizable, combable and orientable manifolds, Proposition 2.16, Example 2.17, p.59"
    checked: original
    note: "매끄러운 다양체에서 두 겹의 방향 덮개를 접다발의 행렬식 다발로 만든다. Proposition 2.16 은 연결인 다양체가 방향 가능한 것은 정확히 그 덮개가 연결이 아닐 때라는 것으로 (5)의 (ii)에 해당하고, Example 2.17 은 차원이 짝수인 실사영공간이 방향 가능하지 않다는 것으로 (7)의 한쪽이다."
  - ref: sadun-differential-forms
    loc: "6. Top cohomology, Poincare duality, and degree, 3절 Poincare duality, Exercise 6, p.55"
    checked: original
    note: "연습문제에 붙은 말에서 단일연결인 매끄러운 다양체가 모두 방향 가능하다고 적는다. 까닭은 적지 않는다. (5)의 (iii)과 같은 내용이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $n \ge 1$은 정수이며 $M$은 $n$차원 [[topological-manifold|위상다양체]]이다. 차트와 그 공, 닫힌 다양체도 그 항목의 것이고, 제한 $\xi|_L$은 [[homology-near-compact-sets|콤팩트 집합 둘레의 호몰로지]]의 것이다. 쌍의 호몰로지는 [[relative-singular-homology|상대 특이 호몰로지]]의 것이고 $H_n(M; R)$는 $H_n(M, \emptyset; R)$와 같은 것으로 본다. 피복 사상과 판은 [[covering-map|피복 사상]]의 것, 장수는 [[number-of-sheets|피복 사상의 장수]]의 것이다. 점 $x$에서 $M - \{x\}$를 $M - x$로 줄여 쓴다.

**국소 생성원.** $x \in M$이면 $H_n(M, M - x; R) \cong R$이다. $\nu \in H_n(M, M - x; R)$가 이 가군을 생성하면, 곧 $r$을 $r\nu$로 보내는 함수 $R \to H_n(M, M - x; R)$가 동형사상이면 $\nu$를 $x$에서의 ($R$ 계수) **국소 생성원**이라 한다.

**단면.** 점 $x \in M$마다 $s_x \in H_n(M, M - x; R)$가 정해져 있고, 모든 점 $x$에 대하여 $x \in U$인 열린집합 $U$와 $\alpha \in H_n(M, M - U; R)$로서 모든 $y \in U$에서 $\alpha|_y = s_y$인 것이 있으면, $s = (s_x)$를 $M$의 국소 호몰로지의 **단면**(section)이라 한다. 단면 전체를 $\Gamma(M; R)$로 쓴다. 점마다의 덧셈과 스칼라배로 $\Gamma(M; R)$는 $R$-가군이다.

**방향.** 모든 $\mu_x$가 국소 생성원인 단면 $\mu$를 $M$의 **$R$-방향**($R$-orientation)이라 한다. $R$-방향이 있으면 $M$은 **$R$-방향 가능**하다고 한다. $R = \mathbb{Z}$이면 $R$를 적지 않고 **방향**, **방향 가능**이라 한다.

**계수 바꾸기.** $X$가 위상공간이고 $A \subseteq X$일 때, 정수 계수의 사슬에서 특이 단체의 계수 $k$를 $k \cdot 1 \in R$로 바꾸는 것은 경계 사상과 맞바뀌므로 준동형 $\kappa : H_p(X, A; \mathbb{Z}) \to H_p(X, A; R)$를 준다. $\kappa$는 쌍의 사상이 유도하는 준동형과 맞바뀐다.

다음이 성립한다.

1. (차트의 공)
   - (i) $D$가 $M$의 차트의 공이면 모든 $y \in D$에서 제한 $H_n(M, M - D; R) \to H_n(M, M - y; R)$는 동형사상이다.
   - (ii) $\nu \in H_n(M, M - x; \mathbb{Z})$가 국소 생성원이면 $\kappa(\nu) \in H_n(M, M - x; R)$도 그렇다. 따라서 $\mu$가 $M$의 방향이면 $\kappa(\mu) = (\kappa(\mu_x))$는 $R$-방향이다.
2. (콤팩트 집합을 따르는 류) $s \in \Gamma(M; R)$이고 $K$가 $M$의 콤팩트 집합이면, 모든 $x \in K$에서 $s_K|_x = s_x$인 $s_K \in H_n(M, M - K; R)$가 정확히 하나 있다.
   - (i) $L \subseteq K$가 콤팩트이면 $s_K|_L = s_L$이다. $r \in R$이고 $s, s' \in \Gamma(M; R)$이면 $(rs + s')_K = rs_K + s'_K$이다.
   - (ii) $V$가 $M$의 열린집합이면, 포함함수가 유도하는 동형사상 $H_n(V, V - x; R) \to H_n(M, M - x; R)$로 $s_x$에 대응하는 원소를 점 $x \in V$마다 둔 것은 $V$의 단면이다. 이것을 $s|_V$로 쓴다. $K \subseteq V$이면 $H_n(V, V - K; R) \to H_n(M, M - K; R)$는 $(s|_V)_K$를 $s_K$로 보낸다.

   $\mu$가 $R$-방향이면 $\mu_K$를 **$K$를 따르는 기본류**라 한다. $M$이 콤팩트이면 $\mu_M \in H_n(M; R)$를 $\mu$의 **기본류**(fundamental class)라 하고 $[M]$으로 쓴다.
3. (닫힌 다양체와 연결인 다양체)
   - (i) $M$이 콤팩트이면 $s$를 $s_M$으로 보내는 $\Gamma(M; R) \to H_n(M; R)$는 $R$-가군의 동형사상이다. 그 역은 $\xi$를 $(\xi|_x)_{x \in M}$으로 보낸다.
   - (ii) $M$이 연결이고 두 단면이 한 점에서 같으면 모든 점에서 같다.
   - (iii) $M$이 연결이고 공집합이 아니며 $\mu$가 $R$-방향이면, 모든 단면은 정확히 한 $r \in R$로 $r\mu$의 꼴이고, 이것이 $R$-방향인 것은 정확히 $r$이 $R$의 가역원일 때이다. 특히 $R = \mathbb{Z}$이면 방향은 $\mu$와 $-\mu$ 둘뿐이다.
4. ($\mathbb{Z}_2$ 계수) 모든 위상다양체 $M$은 $\mathbb{Z}_2$-방향을 정확히 하나 갖는다.
5. (방향 이중 덮개) $x \in M$과 $x$에서의 $\mathbb{Z}$ 계수 국소 생성원 $\nu$의 순서쌍 $(x, \nu)$ 전체의 집합을 $\tilde{M}$이라 하고 $q(x, \nu) = x$라 하자. 열린집합 $O \subseteq M$과, 모든 $y \in O$에서 $\alpha|_y$가 국소 생성원인 $\alpha \in H_n(M, M - O; \mathbb{Z})$에 대하여
   $$
   [O, \alpha] = \{(y, \alpha|_y) : y \in O\}
   $$
   로 두면, 이런 집합 전체는 $\tilde{M}$의 어떤 위상의 기저이다. 이 위상에서 다음이 성립한다.
   - (i) $q : \tilde{M} \to M$은 $M$이 공집합이 아니면 장수가 $2$인 피복 사상이고, $\tilde{M}$은 방향 가능한 $n$차원 위상다양체이다. $M$이 콤팩트이면 $\tilde{M}$도 콤팩트이다.
   - (ii) $M$이 연결이고 공집합이 아니면, $M$이 방향 가능한 것은 정확히 $\tilde{M}$이 연결이 아닐 때이다.
   - (iii) $M$이 [[simply-connected-space|단일연결]]이면 $M$은 방향 가능하다.
6. (가장 높은 차수의 호몰로지) $M$이 연결인 닫힌 다양체이고 $x \in M$이라 하자.
   - (i) $\mu$가 $R$-방향이면 $r$을 $r[M]$으로 보내는 $R \to H_n(M; R)$와 제한 $H_n(M; R) \to H_n(M, M - x; R)$는 동형사상이다.
   - (ii) $M$이 방향 가능하지 않으면 제한 $H_n(M; R) \to H_n(M, M - x; R)$는 단사이고 그 상은 $2\eta = 0$인 $\eta$ 전체이다. 따라서
     $$
     \begin{aligned}
     &H_n(M; R) \\
     &\cong \{r \in R : 2r = 0\}
     \end{aligned}
     $$
     이다. 특히 $H_n(M; \mathbb{Z})$는 영가군이고 $H_n(M; \mathbb{Z}_2) \cong \mathbb{Z}_2$이다.
   - (iii) $M$이 방향 가능한 것은 정확히 $H_n(M; \mathbb{Z}) \cong \mathbb{Z}$일 때이다.
7. (예) $\mathbb{S}^n$은 방향 가능하다. $x$를 $-x$로 보내는 함수 $\mathsf{a} : \mathbb{S}^n \to \mathbb{S}^n$은 $H_n(\mathbb{S}^n; \mathbb{Z})$에서 $(-1)^{n+1}$을 곱하는 준동형을 유도한다. [[orbit-space-examples|실사영공간]] $\mathbb{R}\mathrm{P}^n$이 방향 가능한 것은 정확히 $n$이 홀수일 때이다.
:::

:::english
Let $R$ be a commutative ring with identity, $n \ge 1$ an integer and $M$ an $n$-dimensional topological manifold. Charts, their balls and closed manifolds are as in the definition of topological manifolds, and $\xi|_L$ is the restriction of a class to $L$. Homology of pairs is singular, and $H_n(M; R)$ is identified with $H_n(M, \emptyset; R)$. Covering maps, sheets and the number of sheets are as usual. For a point $x$ we abbreviate $M - \{x\}$ to $M - x$.

**Local generators.** If $x \in M$, then $H_n(M, M - x; R) \cong R$. If $\nu \in H_n(M, M - x; R)$ generates this module, that is, if $r \to r\nu$ is an isomorphism $R \to H_n(M, M - x; R)$, we call $\nu$ a **local generator** at $x$ (with coefficients in $R$).

**Sections.** Suppose that $s_x \in H_n(M, M - x; R)$ is given for every $x \in M$, and that for every point $x$ there are an open set $U$ with $x \in U$ and $\alpha \in H_n(M, M - U; R)$ such that $\alpha|_y = s_y$ for all $y \in U$. Then $s = (s_x)$ is called a **section** of the local homology of $M$. The set of sections is denoted by $\Gamma(M; R)$. With pointwise addition and scalar multiplication $\Gamma(M; R)$ is an $R$-module.

**Orientations.** A section $\mu$ for which every $\mu_x$ is a local generator is an **$R$-orientation** of $M$. If there is an $R$-orientation, $M$ is **$R$-orientable**. For $R = \mathbb{Z}$ we omit $R$ and speak of an **orientation** and of **orientable** manifolds.

**Change of coefficients.** Let $X$ be a topological space and $A \subseteq X$. Replacing each coefficient $k$ of a singular simplex in an integral chain by $k \cdot 1 \in R$ commutes with the boundary maps and so gives a homomorphism $\kappa : H_p(X, A; \mathbb{Z}) \to H_p(X, A; R)$. The map $\kappa$ commutes with the homomorphisms induced by maps of pairs.

The following hold.

1. (Chart balls)
   - (i) If $D$ is the ball of a chart of $M$, then the restriction $H_n(M, M - D; R) \to H_n(M, M - y; R)$ is an isomorphism for every $y \in D$.
   - (ii) If $\nu \in H_n(M, M - x; \mathbb{Z})$ is a local generator, so is $\kappa(\nu) \in H_n(M, M - x; R)$. Hence if $\mu$ is an orientation of $M$, then $\kappa(\mu) = (\kappa(\mu_x))$ is an $R$-orientation.
2. (Classes along compact sets) If $s \in \Gamma(M; R)$ and $K$ is a compact subset of $M$, there is exactly one $s_K \in H_n(M, M - K; R)$ with $s_K|_x = s_x$ for all $x \in K$.
   - (i) If $L \subseteq K$ is compact, then $s_K|_L = s_L$. If $r \in R$ and $s, s' \in \Gamma(M; R)$, then $(rs + s')_K = rs_K + s'_K$.
   - (ii) Let $V$ be open in $M$. Assigning to each $x \in V$ the element corresponding to $s_x$ under the isomorphism $H_n(V, V - x; R) \to H_n(M, M - x; R)$ induced by inclusion gives a section of $V$. We denote it by $s|_V$. If $K \subseteq V$, then $H_n(V, V - K; R) \to H_n(M, M - K; R)$ sends $(s|_V)_K$ to $s_K$.

   If $\mu$ is an $R$-orientation, $\mu_K$ is the **fundamental class along $K$**. If $M$ is compact, $\mu_M \in H_n(M; R)$ is the **fundamental class** of $\mu$ and is denoted by $[M]$.
3. (Closed manifolds and connected manifolds)
   - (i) If $M$ is compact, then $\Gamma(M; R) \to H_n(M; R)$, sending $s$ to $s_M$, is an isomorphism of $R$-modules. Its inverse sends $\xi$ to $(\xi|_x)_{x \in M}$.
   - (ii) If $M$ is connected and two sections agree at one point, they agree at every point.
   - (iii) If $M$ is connected and nonempty and $\mu$ is an $R$-orientation, then every section is $r\mu$ for exactly one $r \in R$, and it is an $R$-orientation exactly when $r$ is a unit of $R$. In particular, for $R = \mathbb{Z}$ the only orientations are $\mu$ and $-\mu$.
4. (Coefficients $\mathbb{Z}_2$) Every topological manifold $M$ has exactly one $\mathbb{Z}_2$-orientation.
5. (Orientation double cover) Let $\tilde{M}$ be the set of pairs $(x, \nu)$ of a point $x \in M$ and a local generator $\nu$ at $x$ with coefficients in $\mathbb{Z}$, and put $q(x, \nu) = x$. For an open set $O \subseteq M$ and $\alpha \in H_n(M, M - O; \mathbb{Z})$ such that $\alpha|_y$ is a local generator for all $y \in O$, put
   $$
   [O, \alpha] = \{(y, \alpha|_y) : y \in O\}.
   $$
   These sets form a basis of a topology on $\tilde{M}$. With this topology the following hold.
   - (i) If $M$ is nonempty, $q : \tilde{M} \to M$ is a covering map with two sheets, and $\tilde{M}$ is an orientable $n$-dimensional topological manifold. If $M$ is compact, so is $\tilde{M}$.
   - (ii) If $M$ is connected and nonempty, then $M$ is orientable exactly when $\tilde{M}$ is not connected.
   - (iii) If $M$ is simply connected, then $M$ is orientable.
6. (Top homology) Let $M$ be a connected closed manifold and $x \in M$.
   - (i) If $\mu$ is an $R$-orientation, then the map $R \to H_n(M; R)$ sending $r$ to $r[M]$ and the restriction $H_n(M; R) \to H_n(M, M - x; R)$ are isomorphisms.
   - (ii) If $M$ is not orientable, then the restriction $H_n(M; R) \to H_n(M, M - x; R)$ is injective with image the set of all $\eta$ with $2\eta = 0$. Hence
     $$
     \begin{aligned}
     &H_n(M; R) \\
     &\cong \{r \in R : 2r = 0\}.
     \end{aligned}
     $$
     In particular, $H_n(M; \mathbb{Z})$ is zero and $H_n(M; \mathbb{Z}_2) \cong \mathbb{Z}_2$.
   - (iii) $M$ is orientable exactly when $H_n(M; \mathbb{Z}) \cong \mathbb{Z}$.
7. (Examples) $\mathbb{S}^n$ is orientable. The map $\mathsf{a} : \mathbb{S}^n \to \mathbb{S}^n$ sending $x$ to $-x$ induces multiplication by $(-1)^{n+1}$ on $H_n(\mathbb{S}^n; \mathbb{Z})$. The real projective space $\mathbb{R}\mathrm{P}^n$ is orientable exactly when $n$ is odd.
:::

## 직관

평면에서 방향을 정한다는 것은 점마다 어느 쪽으로 도는 것이 양의 방향인지 정하는 일입니다. 도는 방향은 한 점 둘레의 호몰로지의 생성원으로 적을 수 있습니다. 생성원은 정수 계수에서 $\nu$와 $-\nu$ 둘이고, 그 가운데 하나를 고르는 것이 그 점에서의 방향입니다. 이 정의에는 미분도 행렬식도 쓰이지 않으므로 매끄러운 구조가 없는 위상다양체에서도 뜻이 있습니다.

점마다 아무렇게나 골라서는 안 됩니다. 가까운 두 점에서 고른 것이 서로 맞아야 합니다. 차트의 공 하나 안에서는 한 점의 값이 다른 점의 값을 정하므로((1)), "맞는다"는 말은 공의 류 하나에서 모두 나온다는 뜻입니다. 이것을 모든 점에서 요구한 것이 단면입니다.

(2)는 국소적으로 맞기만 하면 콤팩트 집합 하나를 통째로 덮는 류가 있다고 말합니다. 조각에서 얻은 류들이 겹치는 곳에서 같으므로 마이어–비토리스 완전열로 이어 붙일 수 있고, 겹치는 곳에서 같다는 것은 점마다 같다는 것에서 나옵니다. 콤팩트라는 가정은 유한 번만 이어 붙이면 된다는 데 쓰입니다.

연결인 위상다양체에서 갈림길은 하나입니다. 한 점에서 고른 방향을 경로를 따라 옮기다가 제자리에 왔을 때 부호가 뒤집히는 길이 있으면 방향이 없습니다. 뫼비우스 띠의 가운데 원이 그런 길입니다. 방향 이중 덮개는 이 현상을 공간으로 만든 것입니다. 점 위에 두 방향을 모두 올려놓으면 위층에서는 언제나 방향이 정해지고, 부호를 뒤집는 길이 있으면 두 층이 하나로 이어집니다.

$\mathbb{Z}_2$ 계수에서는 $\nu = -\nu$이므로 뒤집힐 것이 없습니다. 그래서 (4)는 방향에 관한 가정이 없습니다. 한 점 둘레의 $0$이 아닌 원소가 하나뿐이므로 고를 것도 없습니다.

매끄러운 다양체의 방향은 접공간의 기저나 좌표 변환의 야코비 행렬식의 부호로 정하는 것이 보통입니다. 여기의 방향은 그것과 따로 정의한 것이고, 둘을 견주는 일은 이 항목에서 하지 않습니다.

## 증명

:::idea
공 하나에서는 모든 점의 값이 함께 움직인다. 이 사실 하나로, 두 단면이 같은 점의 집합이 열려 있고 닫혀 있다는 것, 이중 덮개가 피복이라는 것, 방향이 없을 때 단면의 값이 $2$배로 $0$이 된다는 것이 모두 나온다. 콤팩트 집합을 따르는 류는 유한 번 이어 붙여 얻는다.
:::

:::hint
(6)의 (ii)에서는 한 점의 국소 생성원 $\nu_0$과 $r \in R$로 $s_x = r\kappa(\nu_0)$을 쓴 다음, 이중 덮개의 점 $(y, \nu)$ 가운데 $s_y = r\kappa(\nu)$인 것 전체를 보십시오. 이 집합은 열려 있고 닫혀 있습니다.
:::

:::proof
$\mathbb{B}^n$과 $\mathring{\mathbb{B}}^n$은 위상다양체의 항목의 것이다. 차트의 공 $D = \varphi^{-1}(\mathbb{B}^n)$에서 $O_D = \varphi^{-1}(\mathring{\mathbb{B}}^n)$으로 쓴다. 위상다양체의 (1)에 의해 $D$는 콤팩트이고 닫힌집합이며 $O_D$는 열린집합이고, 점 $x$와 $x$를 품는 열린집합 $W$마다 $x \in O_D \subseteq D \subseteq W$인 차트의 공 $D$가 있다.

**(1).** (i) $(U, \varphi)$가 그 차트이면 [[excision-theorem|절제 정리]]의 (4)와 $\varphi_*$에 의해 이 제한은 $H_n(\mathbb{R}^n, \mathbb{R}^n - \mathbb{B}^n; R) \to H_n(\mathbb{R}^n, \mathbb{R}^n - \varphi(y); R)$와 같은 것이 되고, $\mathbb{B}^n$은 콤팩트 볼록집합이므로 콤팩트 집합 둘레의 호몰로지의 (1)에 의해 동형사상이다.

(ii) $\varphi(x) = 0$인 차트 $(U, \varphi)$를 잡자. 절제 정리의 (4), $\varphi_*$, [[singular-homology-of-balls-and-spheres|공과 구면의 특이 호몰로지]]의 (3)과 (2)의 동형사상을 이으면
$$
\begin{aligned}
&H_n(M, M - x; R) \\
&\cong H_n(\mathbb{R}^n, \mathbb{R}^n - \{0\}; R) \\
&\cong H_n(\mathbb{B}^n, \mathbb{S}^{n-1}; R) \\
&\cong \tilde{H}_{n-1}(\mathbb{S}^{n-1}; R)
\end{aligned}
$$
이다. $m \ge 1$이면 $\mathbb{S}^m$에서 마지막 좌표의 두 극을 하나씩 뺀 열린집합 둘의 [[singular-mayer-vietoris-sequence|마이어–비토리스 완전열]]에서 $\tilde{H}_m(\mathbb{S}^m; R) \cong \tilde{H}_{m-1}(\mathbb{S}^{m-1}; R)$를 얻고((7)의 증명의 (나)에서 다시 적는다), 이것을 이어 $\tilde{H}_0(\mathbb{S}^0; R)$에 이른다. 이 동형은 모두 포함함수나 위상동형사상이 유도하는 것, 상대 순환 $c$를 $[\partial c]$로 보내는 것, $[a + b]$를 $[\partial a]$로 보내는 것, 그리고 이들의 역이므로 $\kappa$와 맞바뀐다. $\tilde{H}_0(\mathbb{S}^0; R)$에서 $r$을 $r([1] - [-1])$로 보내는 $R \to \tilde{H}_0(\mathbb{S}^0; R)$는 동형사상이고 $\kappa([1] - [-1]) = [1] - [-1]$이다. 그러므로 $[1] - [-1]$에 대응하는 정수 계수의 국소 생성원 $\nu_1$에서 $\kappa(\nu_1)$은 국소 생성원이고, $\nu = \nu_1$이거나 $\nu = -\nu_1$이므로 $\kappa(\nu)$도 그렇다. $\alpha|_y = \mu_y$이면 $\kappa(\alpha)|_y = \kappa(\mu_y)$이므로 $\kappa(\mu)$는 단면이다.

**(2).** 하나뿐이라는 것은 콤팩트 집합 둘레의 호몰로지의 (5)이다. 있다는 것을 보이자. 모든 $x \in K$에서 $\xi|_x = s_x$인 $\xi \in H_n(M, M - K; R)$가 있는 콤팩트 집합 $K$를 좋은 집합이라 하자. 공집합은 좋고, 좋은 집합의 콤팩트 부분집합은 제한에 의해 좋다.

$A$와 $B$가 좋은 집합이고 $s_A$, $s_B$가 그 류라 하자. $s_A|_{A \cap B}$와 $s_B|_{A \cap B}$는 $A \cap B$의 모든 점에서 같은 값을 가지므로 같다. [[singular-mayer-vietoris-sequence|특이 호몰로지의 마이어–비토리스 완전열]]의 (3)을 열린집합 $M - A$, $M - B$에 쓰면
$$
\begin{aligned}
&H_n(M, M - (A \cup B); R) \\
&\to H_n(M, M - A; R) \\
&\qquad \oplus H_n(M, M - B; R) \\
&\to H_n(M, M - (A \cap B); R)
\end{aligned}
$$
가 완전하다. 첫 준동형은 $\xi$를 $(\xi|_A, -\xi|_B)$로 보내고, 둘째 준동형은 $(s_A, -s_B)$를 $s_A|_{A \cap B} - s_B|_{A \cap B} = 0$으로 보낸다. 따라서 $\xi|_A = s_A$, $\xi|_B = s_B$인 $\xi$가 있고 $A \cup B$는 좋다.

$x \in K$이면 단면의 정의의 $U$와 $\alpha$가 있고, $x \in O_D \subseteq D \subseteq U$인 차트의 공 $D$에서 $\alpha|_D$가 $s$의 값을 주므로 $D$는 좋다. 그러므로 좋은 차트의 공 $D$에서 얻은 $O_D$ 전체가 $K$를 덮고, 그 가운데 유한 개 $O_{D_1}, \dots, O_{D_r}$가 $K$를 덮는다. $D_1 \cup \cdots \cup D_r$는 좋고 $K$는 그 콤팩트 부분집합이므로 좋다.

(i) 두 식은 양변을 점마다 견주면 하나뿐이라는 것에서 나온다.

(ii) $x \in V$이면 단면의 정의의 $U$와 $\alpha$, 그리고 $x \in O_D \subseteq D \subseteq U \cap V$인 차트의 공 $D$를 잡는다. 절제 정리의 (4)에 의해 $H_n(V, V - D; R) \cong H_n(M, M - D; R)$이므로 $\alpha|_D$에 대응하는 $\beta \in H_n(V, V - D; R)$가 있고, $\beta|_{O_D}$의 $O_D$의 점에서의 값은 $s$의 값에 대응한다. 그러므로 $s|_V$는 단면이다. $(s|_V)_K$의 상은 $K$의 모든 점에서 $s$의 값을 가지므로 $s_K$이다.

**(3).** (i) (2)의 (i)에 의해 준동형이다. $s_M = 0$이면 모든 $s_x = s_M|_x = 0$이므로 단사이다. $\xi \in H_n(M; R)$이면 $s_x = \xi|_x$로 정한 $s$는 단면이고(정의에서 $U = M$으로 둔다) $s_M = \xi$이다.

(ii) $s$와 $s'$이 단면이고 $t = s - s'$이라 하자. 점 $x$마다 $x \in O_D$인 차트의 공 $D$를 잡으면, (2)의 $t_D$와 (1)의 (i)에 의해 한 점 $y \in D$에서 $t_y = 0$인 것과 $t_D = 0$인 것과 모든 $y \in D$에서 $t_y = 0$인 것은 같다. 그러므로 $\{y : t_y = 0\}$은 $O_D$를 모두 품거나 $O_D$와 만나지 않는다. 이 집합은 열려 있고 닫혀 있으며 공집합이 아니므로 $M$ 전체이다.

(iii) 점 $x$를 하나 잡자. 단면 $s$에서 $s_x = r\mu_x$인 $r$이 정확히 하나 있고 (ii)에 의해 $s = r\mu$이다. $r\mu_x$가 국소 생성원인 것은 $a$를 $ar$로 보내는 $R \to R$가 동형사상인 것이고, 이것은 $r$이 가역원이라는 것이다. $\mathbb{Z}$의 가역원은 $1$과 $-1$이다.

**(4).** $H_n(M, M - x; \mathbb{Z}_2)$는 원소가 둘이므로 국소 생성원은 $0$이 아닌 원소 $\mu_x$ 하나뿐이다. $D$가 차트의 공이면 $H_n(M, M - D; \mathbb{Z}_2)$의 $0$이 아닌 원소는 (1)의 (i)에 의해 모든 $y \in D$에서 $\mu_y$로 제한되므로 $\mu$는 단면이다.

**(5).** 먼저 다음을 적어 둔다. $D$가 차트의 공이면 $H_n(M, M - D; \mathbb{Z})$는 $\mathbb{Z}$와 동형이고, 그 생성원은 $\beta$와 $-\beta$ 둘이며, (1)의 (i)에 의해 $y \in D$에서의 국소 생성원은 $\beta|_y$와 $-\beta|_y$ 둘이고 서로 다르다. 이것을 (가)라 하자.

*기저.* (가)에 의해 모든 $(x, \nu)$는 어떤 $[O_D, \pm\beta|_{O_D}]$에 든다. $(x, \nu) \in [O, \alpha] \cap [O', \alpha']$이라 하자. $x \in O_D \subseteq D \subseteq O \cap O'$인 차트의 공 $D$를 잡으면 $\alpha|_D$와 $\alpha'|_D$는 $x$에서 같은 값 $\nu$를 가지므로 (1)의 (i)에 의해 같고, $(x, \nu) \in [O_D, \alpha|_{O_D}] \subseteq [O, \alpha] \cap [O', \alpha']$이다. 그러므로 이 집합들은 [[basis-for-a-topology|위상의 기저]]이다.

(i) $W \subseteq M$이 열린집합이면 $q^{-1}(W) \cap [O, \alpha] = [O \cap W, \alpha|_{O \cap W}]$이므로 $q$는 연속이다. $q$는 $[O, \alpha]$에서 $O$로의 전단사이고, $[O, \alpha]$에 드는 기저의 원소 $[O', \alpha']$을 열린집합 $O'$으로 보내므로 위상동형사상이다. (가)에 의해
$$
\begin{aligned}
q^{-1}(O_D) = {}&[O_D, \beta|_{O_D}] \\
&\cup [O_D, -\beta|_{O_D}]
\end{aligned}
$$
이고 두 집합은 서로소이다. 따라서 $O_D$는 고르게 덮여 있고 $q$는 장수가 $2$인 피복 사상이다. 위상다양체의 (6)의 (i)에 의해 $\tilde{M}$은 $n$차원 위상다양체이다.

$M$이 콤팩트라 하자. 점 $x$마다 $x \in O_E$인 차트의 공 $E$와, $x \in O_D \subseteq D \subseteq O_E$인 차트의 공 $D$가 있다. 이런 $O_D$ 전체가 $M$을 덮으므로 유한 개 $O_{D_1}, \dots, O_{D_r}$가 $M$을 덮는다. $D_i$를 품는 $O_{E_i}$ 위의 두 판에서 $q$는 위상동형사상이므로 $q^{-1}(D_i)$는 콤팩트 집합 둘의 합집합이고, $\tilde{M} = q^{-1}(D_1) \cup \cdots \cup q^{-1}(D_r)$는 콤팩트이다.

이제 $\tilde{M}$의 방향을 정한다. $e = (x, \nu) \in \tilde{M}$이라 하자. $e$를 품는 열린집합 $S = [O, \alpha]$에서 $q$를 제한한 위상동형사상 $q_S : S \to O$로 동형사상
$$
\begin{aligned}
&H_n(\tilde{M}, \tilde{M} - e; \mathbb{Z}) \\
&\cong H_n(S, S - e; \mathbb{Z}) \\
&\cong H_n(O, O - x; \mathbb{Z}) \\
&\cong H_n(M, M - x; \mathbb{Z})
\end{aligned}
$$
를 얻는다. 첫째와 셋째는 절제 정리의 (4), 둘째는 $(q_S)_*$이다. $S$를 $e$를 품는 더 작은 것으로 바꾸어도 이 동형은 그대로이므로, $S$를 어떻게 잡아도 같다. 이것을 $q_e$로 쓰고 $\tilde{\mu}_e = q_e^{-1}(\nu)$로 둔다. $\tilde{\mu}_e$는 국소 생성원이다. $x \in O_D \subseteq D \subseteq O$인 차트의 공 $D$를 잡고 $D' = q_S^{-1}(D)$라 하자. $D'$은 콤팩트이므로 $\tilde{M}$의 닫힌집합이고, 같은 방법으로 $H_n(\tilde{M}, \tilde{M} - D'; \mathbb{Z}) \cong H_n(M, M - D; \mathbb{Z})$이다. $\alpha|_D$에 대응하는 류는 $e' = (y, \alpha|_y)$($y \in O_D$)에서 $q_{e'}^{-1}(\alpha|_y) = \tilde{\mu}_{e'}$으로 제한되므로 $\tilde{\mu}$는 단면이고, $\tilde{M}$의 방향이다.

(ii) $\mu$가 $M$의 방향이라 하자. $\tilde{M}$은 서로소인 $\{(x, \mu_x)\}$와 $\{(x, -\mu_x)\}$의 합집합이고 둘은 공집합이 아니다. 단면의 정의의 $U$와 $\alpha$에서 $[U, \alpha] \subseteq \{(x, \mu_x)\}$이므로 첫 집합은 열려 있고, 둘째도 그렇다. 그러므로 $\tilde{M}$은 연결이 아니다.

거꾸로 $\tilde{M}$이 공집합이 아닌 서로소인 열린집합 $A$와 $B$의 합집합이라 하자. 차트의 공 $D$에서 $O_D$는 $\mathring{\mathbb{B}}^n$과 위상동형이므로 연결이고, $O_D$ 위의 두 판은 저마다 $A$나 $B$에 든다. 그러므로 $A \cap q^{-1}(\{x\})$의 원소의 수는 $x \in O_D$에서 일정하다. $M$은 연결이므로 이 수는 $M$ 전체에서 일정하다. $A$가 공집합이 아니므로 $0$이 아니고, $B$가 공집합이 아니므로 $2$가 아니다. 따라서 $1$이고, $A$의 원소 가운데 $x$ 위의 것을 $(x, \mu_x)$로 쓸 수 있다. $O_D$ 위에서 $A$에 드는 판은 $[O_D, \beta|_{O_D}]$나 $[O_D, -\beta|_{O_D}]$이므로 $\mu$는 단면이고 방향이다.

(iii) $M = \emptyset$이면 분명하다. $M \ne \emptyset$이라 하자. 위상다양체의 (5)에 의해 $M$은 국소 경로연결이므로 [[lifting-criterion|들어올림의 판정]]의 (4)에 의해 $q \circ \sigma$가 항등함수인 연속함수 $\sigma : M \to \tilde{M}$이 있다. $\sigma(x) = (x, \mu_x)$로 쓰자. $\sigma(x) \in [O, \alpha]$이면 $U = \sigma^{-1}([O, \alpha])$는 $x$를 품고 $O$에 드는 열린집합이고 모든 $y \in U$에서 $\mu_y = \alpha|_y = (\alpha|_U)|_y$이다. 그러므로 $\mu$는 방향이다.

**(6).** (i) (3)의 (i)에 의해 $H_n(M; R) \cong \Gamma(M; R)$이고 (3)의 (iii)에 의해 $r$을 $r\mu$로 보내는 $R \to \Gamma(M; R)$는 동형사상이다. $r\mu$의 $x$에서의 값은 $r\mu_x$이므로 둘째 준동형도 동형사상이다.

(ii) (3)의 (i)과 (ii)에 의해 이 제한은 단사이고, 그 상은 단면의 $x$에서의 값 전체이다. $x$에서의 $\mathbb{Z}$ 계수 국소 생성원 $\nu_0$을 잡으면, (1)의 (ii)에 의해 $H_n(M, M - x; R)$의 원소는 정확히 한 $r \in R$로 $r\kappa(\nu_0)$이다.

$s$가 단면이고 $s_x = r\kappa(\nu_0)$이라 하자.
$$
\begin{aligned}
Z = \{(y, \nu) \in \tilde{M} :\ s_y = r\kappa(\nu)\}
\end{aligned}
$$
로 둔다. $D$가 차트의 공이고 $\beta$가 (가)의 생성원이면, $s_D$와 $r\kappa(\beta)$는 $D$의 한 점에서 같으면 모든 점에서 같다((1)의 (i)). $-\beta$에서도 그렇다. 그러므로 $Z$는 $O_D$ 위의 두 판을 저마다 모두 품거나 그것과 만나지 않고, 따라서 열려 있고 닫혀 있다. $M$이 방향 가능하지 않으므로 (5)의 (ii)에 의해 $\tilde{M}$은 연결이고, $(x, \nu_0) \in Z$이므로 $Z = \tilde{M}$이다. 특히 $(x, -\nu_0) \in Z$이므로 $r\kappa(\nu_0) = -r\kappa(\nu_0)$, 곧 $2s_x = 0$이다.

거꾸로 $\eta = r\kappa(\nu_0)$이고 $2\eta = 0$이면 $2r = 0$이다. 점 $y$의 두 국소 생성원 $\pm\nu$에서 $r\kappa(\nu) = r\kappa(-\nu)$이므로 이 값을 $s_y$로 두자. 차트의 공 $D$에서 $r\kappa(\beta)$가 모든 $y \in D$에서 $s_y$로 제한되므로 $s$는 단면이고 $s_x = \eta$이다. 나머지는 $R = \mathbb{Z}$와 $R = \mathbb{Z}_2$를 넣은 것이다.

(iii) $R = \mathbb{Z}$로 두면 (i)과 (ii)에서 나온다.

**(7).** $\mathbb{S}^n$은 연결인 닫힌 다양체이고(위상다양체의 (7)), $n \ge 1$이므로 공과 구면의 특이 호몰로지의 (1)에 의해 $H_n(\mathbb{S}^n; \mathbb{Z}) \cong \mathbb{Z}$이다. (6)의 (iii)에 의해 방향 가능하다.

*(나) 적도로 낮추기.* $n \ge 1$이라 하고 $N = e_{n+1}$, $U = \mathbb{S}^n - \{-N\}$, $V = \mathbb{S}^n - \{N\}$으로 두자. 둘은 $\mathbb{S}^n$을 덮는 열린집합이고, [[sphere-is-simply-connected|구면의 단일연결]]의 (2)와 [[homotopy-invariance-of-singular-homology|특이 호몰로지의 호모토피 불변성]]의 (3)에 의해 축약 호몰로지가 모두 영가군이다. $x \in U \cap V$이면 $x$의 처음 $n$개의 좌표 가운데 $0$이 아닌 것이 있으므로, $t \in [0, 1]$에서 $x - tx_{n+1}N$은 영벡터가 아니다. 이 벡터를 그 노름으로 나눈 것을 $(x, t)$에서의 값으로 하면 $U \cap V$에서 적도 $E = \{x \in \mathbb{S}^n : x_{n+1} = 0\}$으로의 변형 수축이 된다. 마지막 좌표를 지우는 함수는 $E \simeq \mathbb{S}^{n-1}$을 준다. 따라서 마이어–비토리스 완전열의 (2)에서
$$
\begin{aligned}
\delta_n : \tilde{H}_n(\mathbb{S}^n; R) &\to \tilde{H}_{n-1}(U \cap V; R) \\
&\cong \tilde{H}_{n-1}(\mathbb{S}^{n-1}; R)
\end{aligned}
$$
는 동형사상이다.

*(다) 반사.* 정수 $n \ge 0$과 $1 \le i \le n + 1$에 대하여 $i$번째 좌표의 부호만 바꾸는 $\mathsf{r}_i : \mathbb{S}^n \to \mathbb{S}^n$이 $\tilde{H}_n(\mathbb{S}^n; \mathbb{Z})$에서 $-1$을 곱하는 것과 같음을 $n$에 대한 귀납으로 보이자. 좌표 $1$과 $i$를 맞바꾸는 위상동형사상을 $\mathsf{t}$라 하면 $\mathsf{r}_i = \mathsf{t} \circ \mathsf{r}_1 \circ \mathsf{t}$이고 $\mathsf{t} \circ \mathsf{t}$는 항등함수이므로 $i = 1$이면 된다. $n = 0$이면 $\mathsf{r}_1$은 두 점을 맞바꾸고 $\tilde{H}_0(\mathbb{S}^0; \mathbb{Z})$는 $[1] - [-1]$의 정수배 전체이므로 맞다. $n \ge 1$이면 $\mathsf{r}_1$은 (나)의 $U$, $V$, $E$를 저마다 자신으로 보내고 $E$에서는 $\mathbb{S}^{n-1}$의 $\mathsf{r}_1$이다. 마이어–비토리스 완전열의 (4)에 의해 (나)의 동형사상은 $\mathsf{r}_1$이 유도하는 준동형과 맞바뀌므로 귀납 가정에서 결론이 나온다.

$\mathsf{a} = \mathsf{r}_1 \circ \cdots \circ \mathsf{r}_{n+1}$이므로 $\mathsf{a}_*$는 $(-1)^{n+1}$을 곱하는 것이다.

*실사영공간.* $q' : \mathbb{S}^n \to \mathbb{R}\mathrm{P}^n$을 표준 몫사상이라 하자. 장수가 $2$인 피복 사상이고, $q'(e) = q'(e')$인 것은 $e' = \pm e$인 것이며(실사영공간의 항목의 (3)), $\mathbb{R}\mathrm{P}^n$은 연결인 닫힌 다양체이다. (5)의 (i)의 $q_e$와 같은 방법으로 판을 써서 동형사상 $q'_e : H_n(\mathbb{S}^n, \mathbb{S}^n - e; \mathbb{Z}) \to H_n(\mathbb{R}\mathrm{P}^n, \mathbb{R}\mathrm{P}^n - q'(e); \mathbb{Z})$를 정한다. $q' \circ \mathsf{a} = q'$이고 $\mathsf{a}$는 $e$를 품는 판을 $-e$를 품는 판으로 보내므로 $q'_{-e} \circ \mathsf{a}_* = q'_e$이다.

$\mathbb{R}\mathrm{P}^n$이 방향 $\mu$를 가지면 $\mu'_e = (q'_e)^{-1}(\mu_{q'(e)})$는 $\mathbb{S}^n$의 방향이고($\tilde{\mu}$에서와 같다) $\mathsf{a}_*\mu'_e = \mu'_{-e}$이다. 그러므로 $\mu'$의 기본류 $[\mathbb{S}^n]$에서 $\mathsf{a}_*[\mathbb{S}^n]$은 모든 점에서 $\mu'$의 값을 갖고, $\mathsf{a}_*[\mathbb{S}^n] = [\mathbb{S}^n]$이다. $[\mathbb{S}^n]$은 $\mathbb{Z}$와 동형인 가군의 생성원이므로 $(-1)^{n+1} = 1$이고 $n$은 홀수이다.

$n$이 홀수라 하고 $\mu'$을 $\mathbb{S}^n$의 방향이라 하자. $\mathsf{a}_*[\mathbb{S}^n] = [\mathbb{S}^n]$을 $-e$로 제한하면 $\mathsf{a}_*\mu'_e = \mu'_{-e}$이다. 따라서 $q'_e(\mu'_e) = q'_{-e}(\mu'_{-e})$이고, 이 값을 $q'(e)$에서의 $\mu$의 값으로 정할 수 있다. 고르게 덮인 열린집합에 드는 차트의 공 $D$와 그 위의 판 $S$ 하나에서, $\mu'$이 $S$에 드는 콤팩트 집합 $(q'|_S)^{-1}(D)$를 따라 주는 류를 $H_n(\mathbb{R}\mathrm{P}^n, \mathbb{R}\mathrm{P}^n - D; \mathbb{Z})$로 옮기면 모든 $y \in D$에서 $\mu_y$로 제한된다. 그러므로 $\mu$는 $\mathbb{R}\mathrm{P}^n$의 방향이다.
:::

## 예시와 반례

:::example[원의 방향]
$M = \mathbb{S}^1$이라 합시다. 원을 시계 반대 방향으로 한 바퀴 도는 순환의 류 $\xi$는 $H_1(\mathbb{S}^1; \mathbb{Z})$를 생성하고, 점 $x$마다 $\mu_x = \xi|_x$로 두면 방향입니다. $\mu_x$는 $x$를 시계 반대 방향으로 지나가는 짧은 호의 류입니다. 이 방향의 기본류는 $\xi$이고, 다른 방향 $-\mu$의 기본류는 거꾸로 도는 순환의 류 $-\xi$입니다.
:::

:::example[실사영평면과 계수]
$n = 2$는 짝수이므로 $\mathbb{R}\mathrm{P}^2$는 방향 가능하지 않습니다. (6)의 (ii)에 의해 $H_2(\mathbb{R}\mathrm{P}^2; \mathbb{Z}) = 0$이고 $H_2(\mathbb{R}\mathrm{P}^2; \mathbb{Z}_2) \cong \mathbb{Z}_2$입니다. $\mathbb{Z}_2$-방향의 기본류가 이 가군의 $0$이 아닌 원소입니다. 계수가 $\mathbb{Z}_4$이면 $2r = 0$인 $r$은 $0$과 $2$이므로 $H_2(\mathbb{R}\mathrm{P}^2; \mathbb{Z}_4)$의 원소는 둘이고, $0$이 아닌 원소를 한 점으로 제한한 값은 국소 생성원의 $2$배입니다. 이것은 국소 생성원이 아니므로 기본류가 아닙니다.
:::

:::counterexample[콤팩트하지 않은 위상다양체에는 전체의 류가 없다]
(2)에서 $K$가 콤팩트라는 가정을 뺄 수 없습니다. $M = \mathbb{R}^n$은 단일연결이므로 방향 $\mu$가 있습니다. 그러나 $\mathbb{R}^n$은 축약가능하고 $n \ge 1$이므로 $H_n(\mathbb{R}^n; \mathbb{Z}) = 0$이고, 모든 점에서 $\mu_x$로 제한되는 $H_n(\mathbb{R}^n; \mathbb{Z})$의 원소는 없습니다. 콤팩트 집합 $K$마다 $\mu_K$가 있지만 그것을 $K$를 키워 가며 전체까지 모을 수는 없습니다.
:::

:::counterexample[연결이 아닐 때]
(3)의 (iii)에서 연결이라는 가정을 뺄 수 없습니다. $M$이 서로소인 두 원 $C_1$, $C_2$의 합집합이면 $M$의 방향은 넷입니다. 원마다 두 방향을 따로 고를 수 있기 때문입니다. $H_1(M; \mathbb{Z}) \cong \mathbb{Z} \oplus \mathbb{Z}$이므로 (6)의 (iii)의 모양도 달라집니다.
:::

## 확인 질문

:::check[방향 이중 덮개의 모양]
$M = \mathbb{S}^n$과 $M = \mathbb{R}\mathrm{P}^2$에서 방향 이중 덮개 $\tilde{M}$은 연결입니까?

---

$\mathbb{S}^n$은 방향 가능하므로 (5)의 (ii)에 의해 $\tilde{M}$은 연결이 아닙니다. 두 방향 $\mu$, $-\mu$가 $\mathbb{S}^n$의 사본을 하나씩 줍니다. $\mathbb{R}\mathrm{P}^2$는 방향 가능하지 않으므로 $\tilde{M}$은 연결이고, 장수가 $2$인 피복 공간이며 방향 가능합니다.
:::

:::check[계수에 따른 방향]
연결이고 공집합이 아니며 콤팩트하고 방향 가능하지 않은 $M$이 $R$-방향을 가지면 $R$에서 $2 = 0$입니까?

---

그렇습니다. $\mu$가 $R$-방향이면 (6)의 (ii)의 상에 국소 생성원 $\mu_x$가 들므로 $2\mu_x = 0$이고, $r$을 $r\mu_x$로 보내는 함수가 단사이므로 $R$에서 $2 = 0$입니다.
:::
