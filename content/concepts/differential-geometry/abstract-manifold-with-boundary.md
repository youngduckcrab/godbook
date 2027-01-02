---
title: 차트로 정의한 경계가 있는 다양체
title_en: "Smooth Manifold with Boundary, Defined by Charts"
aliases: ["경계가 있는 추상 다양체", "경계가 있는 매끄러운 다양체", "형식의 받침", "콤팩트 받침 형식", "반공간 차트", "smooth manifold with boundary", "support of a differential form", "compactly supported form"]
kind: theorem
field: differential-geometry
msc: ["58A05", "58A10", "57R99"]
level: grad
summary: "차트의 상으로 반공간의 열린집합도 허락하여 경계가 있는 다양체를 정의한다. 경계가 차트에 따르지 않고 차원이 하나 낮은 다양체임을 보이고, 매끄러운 사상과 단위분할, 접공간, 미분형식의 사실 가운데 적분에 쓸 것이 그대로 성립함을 걸음마다 확인한다. 형식의 받침과 바깥쪽 벡터도 여기서 정의한다."
requires: [abstract-smooth-manifold, smooth-map-between-abstract-manifolds, compact-exhaustion-of-a-manifold, smooth-partition-of-unity-on-a-manifold, tangent-space-as-derivations, differential-and-curves, submanifold-of-an-abstract-manifold, vector-field-as-derivation, differential-form-on-a-manifold, exterior-derivative-on-a-manifold, interior-product-and-lie-derivative-of-forms, smooth-map-on-a-subset, smooth-division-lemma, smooth-bump-functions, manifold-with-boundary, euclidean-metric-on-rn, hausdorff-space, homeomorphism, interior-and-closure, closed-subset-of-compact, boundary, partial-derivative]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Manifolds with boundary, 1-manifolds.tex:942–1163; Orientation on manifolds, 10-integration.tex:289–311"
    checked: original
    note: "반공간의 열린집합을 상으로 갖는 차트로 정의하고(956–1003행), 경계가 차트에 따르지 않음을 역함수 정리로 보이는 것(1005–1044행)이 같다. 출처의 반공간은 마지막 좌표가 0 이상인 쪽이고 여기서는 첫째 좌표가 0 이상인 쪽이다. 미분동형이 경계를 경계로 보내는 것은 1047–1063행, 경계와 그 나머지가 다양체라는 것은 1085–1116행이다. 바깥쪽 벡터장을 단위분할로 만드는 것은 10-integration.tex:303–311행과 같은 방법이며, 출처는 경계 위에서만 만들고 여기서는 다양체 전체 위에 만든다. 예시 '닫힌구간'은 1069–1079행의 예와, 예시 '닫힌 공과 원기둥'의 닫힌 공은 1155–1163행의 연습문제와 같은 대상이다."
  - ref: chua-differential-geometry
    loc: "Stokes Theorem, dg.tex:2989–3073"
    checked: original
    note: "경계가 있는 다양체, 경계점에서의 접공간의 기저, 바깥쪽 벡터를 정의하는 곳이다. 반공간은 마지막 좌표로 정한다. 경계와 그 나머지가 다양체라는 것은 3013–3018행, 닫힌 공의 예는 3020–3022행에 있다. 3024행의 정사각형은 반례 '꼭짓점이 있는 사분면'과 같은 발상의 예이다."
  - ref: benedetti-differential-topology
    loc: "2.10, Lemma 2.22, Lemma 2.23, p. 61"
    checked: original
    note: "유클리드 공간에 놓인 다양체에서 경계가 있는 다양체의 경계와 그 나머지, 함수가 0 이상인 쪽이 경계가 있는 다양체라는 것을 다룬다. 뒤의 것이 (6)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
차트, 아틀라스, $0$차원의 약속은 [[abstract-smooth-manifold|매끄러운 다양체]]의 것이고, 부분집합 위의 매끄러운 사상은 [[smooth-map-on-a-subset|그 항목]]의 것이다. $m$은 $0$ 이상인 정수이고 $\mathbb{R}^m$에는 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $m \ge 1$이면
$$
\mathbb{H}^m = \{u \in \mathbb{R}^m : u_1 \ge 0\}
$$
으로 쓰고 **반공간**이라 한다. $W \subseteq \mathbb{R}^m$이 $\mathbb{R}^m$의 열린집합이거나, $m \ge 1$이고 $\mathbb{H}^m$의 열린집합일 때 $W$를 **모형 열린집합**이라 하자.

**경계가 있는 다양체.** $M$이 [[hausdorff-space|하우스도르프 공간]]이라 하자. 열린집합 $U \subseteq M$과 모형 열린집합 위로 가는 [[homeomorphism|위상동형사상]] $x : U \to x(U) \subseteq \mathbb{R}^m$의 쌍 $(U, x)$를 $m$차원 **경계가 있는 차트**라 한다. 두 차트가 매끄럽게 맞는다는 것, 아틀라스, 가산 아틀라스, 극대, 매끄러운 구조를 매끄러운 다양체에서와 같은 말로 정의한다. 이런 매끄러운 구조를 준 $M$을 **경계가 있는 $m$차원 다양체**(smooth manifold with boundary)라 하고, 구조의 원소를 $M$의 차트라 한다. 차트의 상이 모두 $\mathbb{R}^m$의 열린집합인 경우도 여기에 든다.

**경계.** $m \ge 1$이라 하자. $p \in M$에 대하여 $x(U)$가 $\mathbb{H}^m$의 열린집합이고 $x(p)_1 = 0$인 차트 $(U, x)$가 있을 때 $p$를 **경계점**이라 하고, 그 전체를 $M$의 **경계** $\operatorname{bdry} M$이라 한다. $m = 0$이면 $\operatorname{bdry} M = \emptyset$으로 둔다. 위상공간에서의 [[boundary|경계]]와 다른 것이다.

**미분.** $W$가 모형 열린집합이고 $f : W \to \mathbb{R}^P$가 매끄러우면, $u \in W$에서의 [[partial-derivative|편도함수]]와 전미분 $Df(u)$를 $u$의 근방에서 $f$의 매끄러운 연장의 것으로 정한다. 이 값은 연장에 따르지 않는다. 경계가 있는 다양체 사이의 매끄러운 사상과 미분동형, $C^\infty(M)$, 접공간 $T_pM$, 좌표 접벡터, 성분 $v^x$, 미분 $d_pF$, 미분형식과 $\Omega^k(M)$, 쐐기곱과 당김을 경계가 없는 다양체에서와 같은 말로 정의한다. $p \in M$마다 $X_p \in T_pM$을 주고 모든 차트에서 성분이 매끄러운 $X$를 $M$ 위의 벡터장이라 하고 그 전체를 $\mathfrak{X}(M)$으로 쓴다.

**안쪽과 바깥쪽.** $p \in \operatorname{bdry} M$이고 $v \in T_pM$이라 하자. $p$를 품는 차트 $(U, x)$에서 $v$의 첫째 성분 $v(x_1)$이 양수이면 $v$를 **안쪽** 벡터, 음수이면 **바깥쪽** 벡터라 한다.

**받침.** $\omega \in \Omega^k(M)$에 대하여 $\{p \in M : \omega_p \ne 0\}$의 [[interior-and-closure|폐포]]를 $\omega$의 **받침**(support)이라 하고 $\operatorname{supp} \omega$로 쓴다. 받침이 콤팩트한 $\omega \in \Omega^k(M)$ 전체의 벡터공간을 $\Omega^k_c(M)$으로 쓴다. $M$이 콤팩트하면 $\Omega^k_c(M) = \Omega^k(M)$이다.

다음이 성립한다. $M$은 경계가 있는 $m$차원 다양체이다.

1. (경계는 차트에 따르지 않는다)
   - (i) $p \in \operatorname{bdry} M$이면 $p$를 품는 모든 차트 $(V, y)$에서 $y(V)$는 $\mathbb{H}^m$의 열린집합이고 $y(p)_1 = 0$이다. $\operatorname{bdry} M = \emptyset$인 것은 정확히 $M$의 구조에서 상이 $\mathbb{R}^m$의 열린집합인 차트들이 매끄러운 다양체의 구조를 이룰 때이다.
   - (ii) $W \subseteq \mathbb{R}^m$이 열린집합이고 $c : W \to M$이 매끄러우며 $d_uc$가 동형사상이면 $c(u) \notin \operatorname{bdry} M$이다.
   - (iii) $F : M \to N$이 경계가 있는 다양체 사이의 미분동형이면 $F(\operatorname{bdry} M) = \operatorname{bdry} N$이다.
2. (경계와 그 나머지)
   - (i) $M - \operatorname{bdry} M$은 $M$의 조밀한 열린집합이고 경계가 없는 $m$차원 다양체이다. $O \subseteq M$이 열린집합이면 $O$는 경계가 있는 다양체이고 $\operatorname{bdry} O = O \cap \operatorname{bdry} M$이다.
   - (ii) $m \ge 1$이면 $\operatorname{bdry} M$은 $M$에서 닫혀 있고, 경계가 없는 $m - 1$차원 다양체이다. 차트는 $M$의 차트 $(U, x)$마다 $p \in U \cap \operatorname{bdry} M$을 $(x_2(p), \dots, x_m(p))$로 보내는 $x^\partial$이다. 포함사상 $j : \operatorname{bdry} M \to M$은 매끄럽고, $d_pj$는 단사이며 그 상은 첫째 성분이 $0$인 접벡터 전체이다. 이것으로 $T_p\operatorname{bdry} M \subseteq T_pM$으로 본다.
   - (iii) $K$가 경계가 없는 $k$차원 다양체이면 $M \times K$는 $x \times y$들을 차트로 갖는 경계가 있는 $m + k$차원 다양체이고 $\operatorname{bdry}(M \times K) = \operatorname{bdry} M \times K$이다.
3. (그대로 쓰는 진술) 다음 진술은 거기 나오는 다양체가 경계가 있는 다양체여도 그대로 성립한다. 차트의 상은 모형 열린집합으로 읽는다.
   - (i) [[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]]의 (1), (2), (5), (6), (7).
   - (ii) [[compact-exhaustion-of-a-manifold|콤팩트 소진과 국소 유한 덮개]]의 (1)–(5)와 [[smooth-partition-of-unity-on-a-manifold|다양체의 매끄러운 단위분할]]의 (1)–(5). $x_k(U_k)$가 $\mathbb{H}^m$의 열린집합이면 공 $B(c, r)$와 $C(c, r)$를 그것과 $\mathbb{H}^m$의 교집합으로 읽는다.
   - (iii) [[tangent-space-as-derivations|도함수로 정의한 접공간]]의 (1)–(4)와 [[differential-and-curves|사상의 미분과 곡선의 속도]]의 (1), (2).
   - (iv) [[differential-form-on-a-manifold|다양체 위의 미분형식]]의 (2), (3), (4), (6).
   - (v) $d : \Omega^k(M) \to \Omega^{k+1}(M)$이 차트마다 $d\omega = \sum_I d\omega_I \wedge dx_I$로 잘 정해지고, [[exterior-derivative-on-a-manifold|다양체의 외미분]]의 (가)–(라)와 (2)–(4)를 만족한다. $X \in \mathfrak{X}(M)$에 대하여 점마다 정한 $X \lrcorner \omega$는 형식이고 [[interior-product-and-lie-derivative-of-forms|벡터장 끼워 넣기와 형식의 리 미분]]의 (1)을 만족한다.
   - (vi) $\omega, \omega' \in \Omega^k(M)$이 $M - \operatorname{bdry} M$에서 같으면 $\omega = \omega'$이다.
4. (안쪽과 바깥쪽) $p \in \operatorname{bdry} M$이라 하자. 안쪽 벡터와 바깥쪽 벡터라는 말은 차트에 따르지 않고, $v \in T_pM$은 안쪽 벡터이거나 바깥쪽 벡터이거나 $T_p\operatorname{bdry} M$의 원소이며 셋 가운데 하나만 성립한다. 모든 $p \in \operatorname{bdry} M$에서 $X_p$가 바깥쪽 벡터인 $X \in \mathfrak{X}(M)$이 있다.
5. (받침) $\omega \in \Omega^k(M)$이고 $\eta \in \Omega^l(M)$이라 하자.
   - (i) $\operatorname{supp}(\omega \wedge \eta) \subseteq \operatorname{supp} \omega \cap \operatorname{supp} \eta$이고 $\operatorname{supp} d\omega \subseteq \operatorname{supp} \omega$이다. 매끄러운 $F : N \to M$에 대하여 $\operatorname{supp} F^*\omega \subseteq F^{-1}(\operatorname{supp} \omega)$이다. 따라서 $F$가 고유 사상이고 $\omega \in \Omega^k_c(M)$이면 $F^*\omega \in \Omega^k_c(N)$이고, $j^*\omega \in \Omega^k_c(\operatorname{bdry} M)$이다.
   - (ii) $O \subseteq M$이 열린집합이고 $\omega \in \Omega^k_c(O)$이면, $M - O$에서 $0$으로 늘린 것은 받침이 같은 $\Omega^k_c(M)$의 원소이다.
6. ($0$ 이상인 쪽) $P$가 경계가 없는 $m$차원 다양체, $m \ge 1$, $g \in C^\infty(P)$이고 $g(p) = 0$인 모든 $p$에서 $d_pg \ne 0$이라 하자. $P_+ = \{p \in P : g(p) \ge 0\}$은 다음을 만족하는 경계가 있는 $m$차원 다양체이다. 부분공간위상을 주고, 차트는 $z(U \cap P_+)$가 모형 열린집합인 $P$의 차트 $(U, z)$의 제한 $z|_{U \cap P_+}$들이 정한다. $\operatorname{bdry} P_+ = \{g = 0\}$이고 그 구조는 부분다양체의 구조이다. 포함사상 $P_+ \to P$는 매끄럽고 미분은 동형사상이며, $p \in \operatorname{bdry} P_+$에서 $v$가 바깥쪽인 것은 정확히 $d_pg(v) < 0$일 때이다.
7. (ℝᴺ 안의 것과의 일치) $M \subseteq \mathbb{R}^N$이 [[manifold-with-boundary|경계가 있는 다양체]]의 뜻의 경계가 있는 $m$차원 다양체이고, 그 항목의 펴는 미분동형이나 반쪽으로 펴는 미분동형 $\Phi_n : W_n \to W_n'$, $n \in A \subseteq \mathbb{N}$이 있어 $W_n$들이 $M$을 덮는다고 하자. $M$이 콤팩트하면 이런 $\Phi_n$들이 늘 있다. $p \in W_n \cap M$을 $\Phi_n(p)$의 처음 $m$개 좌표로 보내는 사상들은 $M$의 아틀라스이다. 그 구조에서 매끄러운 함수와 $\operatorname{bdry} M$은 그 항목의 것과 같고, 포함사상의 미분은 $T_pM$을 그 항목의 접공간 위로 보내는 동형사상으로 안쪽 벡터를 안쪽 벡터로 보낸다.
:::

:::english
Let $\mathbb{H}^m = \{u \in \mathbb{R}^m : u_1 \ge 0\}$ for $m \ge 1$. A **smooth manifold with boundary** is a Hausdorff space with a smooth structure containing a countable atlas, where chart images may be open in $\mathbb{R}^m$ or open in $\mathbb{H}^m$. A point sent to $u_1 = 0$ by a chart of the second kind is a **boundary point**; these points form $\operatorname{bdry} M$. Derivatives at boundary points are those of any smooth extension. Smooth maps, tangent spaces, vector fields and forms are defined by the same words as without boundary. A tangent vector at a boundary point is **inward** or **outward** according to the sign of its first component. The **support** of a form is the closure of the set where it is nonzero, and $\Omega^k_c(M)$ is the space of $k$-forms with compact support.

1. (Invariance) At a boundary point every chart has image open in $\mathbb{H}^m$ and first coordinate $0$. A smooth map from an open subset of $\mathbb{R}^m$ whose differential at $u$ is an isomorphism does not send $u$ to $\operatorname{bdry} M$. Diffeomorphisms preserve the boundary.
2. (Boundary and interior) $M - \operatorname{bdry} M$ is a dense open $m$-manifold. For $m \ge 1$ the boundary is a closed $(m-1)$-manifold without boundary, with charts obtained by dropping $x_1$. If $K$ has no boundary, then $\operatorname{bdry}(M \times K) = \operatorname{bdry} M \times K$.
3. (What carries over) The listed statements on smooth maps, exhaustions, partitions of unity, tangent spaces, differentials, forms, exterior derivative and interior product hold for manifolds with boundary. Forms that agree off the boundary are equal.
4. (Inward and outward) These notions do not depend on the chart, each tangent vector is exactly one of inward, outward or tangent to the boundary, and there is a vector field on $M$ that is outward at every boundary point.
5. (Supports) Supports behave well under wedge products, $d$ and pullback. A compactly supported form on an open subset extends by zero.
6. (Sublevel pictures) If $d_pg \ne 0$ wherever $g(p) = 0$, then $\{g \ge 0\}$ is a manifold with boundary $\{g = 0\}$, and $v$ is outward exactly when $d_pg(v) < 0$.
7. (Agreement) For a subset of $\mathbb{R}^N$ that is a manifold with boundary in the earlier sense and is covered by a numbered family of straightening diffeomorphisms, the two notions agree.
:::

## 직관

경계가 있는 다양체는 가까이에서 보면 공간이거나, 벽이 하나 있는 방입니다. 벽에 붙은 점과 떨어진 점은 차트를 바꾸어도 뒤바뀌지 않습니다. 벽이 없는 조각을 매끄럽게, 미분이 가역이게 옮기면 상은 사방으로 조금씩 퍼져 있어야 하는데, 벽에 붙은 점은 한쪽으로 퍼질 수 없기 때문입니다.

앞 단원들에서 증명한 것을 경계가 있을 때 다시 쓰려면 두 가지를 확인하면 됩니다. 하나는 차트로 읽은 사상을 다룰 때 상이 $\mathbb{R}^m$의 열린집합이라는 것을 썼는지입니다. 부분집합 위의 매끄러운 사상에 관한 사실은 정의역이 열린집합이 아니어도 성립하므로 대부분 손댈 것이 없습니다. 다른 하나는 경계에서의 미분입니다. 경계점은 안쪽 점들의 극한이므로, 안쪽에서 성립하는 두 형식의 등식은 양쪽이 연속이라는 것만으로 경계까지 이어집니다.

흐름과 역함수 정리는 목록에 없습니다. 경계를 뚫고 나가는 벡터장은 흐름이 경계에서 멈추므로 열린 구간에서 정의되지 않습니다.

## 증명

:::idea
경계점이 차트에 따르지 않는다는 것은 역함수 정리에서 나온다. 목록의 진술은 원래 증명에서 차트의 상이 열린집합임을 쓴 걸음만 고치고, 외미분의 규칙은 안쪽에서 성립하는 등식을 연속성으로 경계까지 잇는다.
:::

:::hint
$\mathbb{R}^m$의 열린집합에서 $\mathbb{H}^m$으로 가는 매끄러운 사상의 미분이 $u$에서 가역이라고 하자. $u$의 상의 첫째 좌표가 $0$일 수 있는가?
:::

:::hint
$\omega$를 두 차트로 계산한 $d\omega$가 같다는 것을 $M - \operatorname{bdry} M$에서는 이미 안다. 경계점에서는 무엇을 더 쓰면 되는가?
:::

:::proof
**(미분이 잘 정해진다는 것).** $W$가 $\mathbb{H}^m$의 열린집합이고 $u \in W$, $u_1 = 0$이라 하자. $F_1$, $F_2$가 $u$의 근방에서 $f$의 매끄러운 연장이면, $0$에 가까운 $t > 0$에서 $u + te_1$의 근방의 모든 점에서 $F_1 = f = F_2$이므로 $DF_1(u + te_1) = DF_2(u + te_1)$이다. $t \to 0$으로 보내면 $DF_1(u) = DF_2(u)$이다. $F_1$이 $f$를 늘리는 곳에서는 $\partial_if = \partial_iF_1$이므로 $\partial_if$도 매끄럽다. 연장을 합성하면 합성의 연장이므로 연쇄법칙과 곱의 미분법도 그대로이다.

**(아틀라스가 정하는 구조).** 매끄러운 다양체의 (1)의 증명은 차트를 합성한 사상을 겹치는 곳에서 비교하고 열린 부분집합들 위에서 매끄러우면 매끄럽다는 것을 쓴다. 이것은 부분집합 위의 매끄러운 사상의 (5)–(7)이고 모형 열린집합에서도 성립한다. 그래서 가산 아틀라스마다 그것을 포함하는 구조가 하나 정해진다.

**(1).** 먼저 다음을 보인다. (☆) $W \subseteq \mathbb{R}^m$이 열린집합이고 $h : W \to \mathbb{R}^m$이 매끄러우며 $h(W) \subseteq \mathbb{H}^m$이고 $Dh(u)$가 가역이면 $h(u)_1 > 0$이다. 부분집합 위의 매끄러운 사상의 (1)의 (iii)에 의해 $h(W)$는 $h(u)$를 품는 $\mathbb{R}^m$의 열린집합을 포함하는데, $h(u)_1 = 0$이면 $h(u) - te_1 \notin \mathbb{H}^m$, $t > 0$이므로 그럴 수 없다.

(i) $p$가 차트 $(U, x)$로 경계점이고 $(V, y)$가 $p$를 품는 차트라 하자. $y(V)$가 $\mathbb{H}^m$의 열린집합이고 $y(p)_1 = 0$인 경우가 아니면, $y(p)$를 품고 $y(U \cap V)$에 포함되는 $\mathbb{R}^m$의 열린 공 $B$가 있다. $h = x \circ y^{-1} : B \to \mathbb{H}^m$은 매끄럽고, 역사상 $y \circ x^{-1}$의 $x(p)$에서의 전미분을 $A$라 하면 연쇄법칙에 의해 $A\,Dh(y(p))$는 항등사상이다. (☆)에 의해 $x(p)_1 > 0$이 되어 모순이다. 둘째 문장을 보자. $\operatorname{bdry} M = \emptyset$이면 모든 차트의 상은 $u_1 = 0$인 점을 갖지 않거나 $\mathbb{R}^m$의 열린집합이므로 늘 $\mathbb{R}^m$의 열린집합이다. 거꾸로 상이 $\mathbb{R}^m$의 열린집합인 차트들이 $M$을 덮으면 첫 문장에 의해 경계점이 없다.

(ii) $c(u)$를 품는 차트 $(U, x)$의 상이 $\mathbb{H}^m$의 열린집합이면 $u$의 근방에서 정의된 $x \circ c$에 (☆)을 쓴다. 상이 $\mathbb{R}^m$의 열린집합이면 (i)이다. 여기서 쓰는 $D(x \circ c)(u)v = (d_uc(v))^x$는 아래 (3)의 (iii)이고 그 증명은 (ii)를 쓰지 않는다. (iii) $(V, y)$가 $N$의 차트이면 $(F^{-1}(V), y \circ F)$는 $M$의 모든 차트와 맞으므로 극대성에 의해 $M$의 차트이다. (i)에 의해 $p \in \operatorname{bdry} M$이면 $F(p) \in \operatorname{bdry} N$이고, $F^{-1}$에도 같은 말을 쓴다.

**(2).** (i) $(U, x)$가 차트이면 $x(U - \operatorname{bdry} M)$은 (i)에 의해 $x(U)$가 $\mathbb{H}^m$의 열린집합일 때 $x(U) \cap \{u_1 > 0\}$이고, 아니면 $x(U)$이다. 어느 쪽이나 $\mathbb{R}^m$의 열린집합이므로 $M - \operatorname{bdry} M$은 열려 있고 이 제한들이 가산 아틀라스를 이룬다. 경계점 $p$는 $0$에 가까운 $t > 0$에 대한 $x^{-1}(x(p) + te_1)$의 극한이므로 조밀하다. $O$의 차트는 정의역이 $O$에 드는 차트이고 나머지는 (1)의 (i)이다.

(ii) $(U, x)$의 상이 $\mathbb{H}^m$의 열린집합이면 $x^\partial(U \cap \operatorname{bdry} M) = \{w \in \mathbb{R}^{m-1} : (0, w) \in x(U)\}$는 $\mathbb{R}^{m-1}$의 열린집합이고($m = 1$이면 $\emptyset$이거나 $\mathbb{R}^0$이다), 아니면 $U \cap \operatorname{bdry} M = \emptyset$이다. $x^\partial$는 이 상 위로 가는 위상동형사상이다. 두 차트 $x$, $y$에서 $y^\partial \circ (x^\partial)^{-1}$은 $w$를 $(y \circ x^{-1})(0, w)$의 둘째부터 $m$번째 좌표로 보내므로 매끄럽다. $M$의 가산 아틀라스에서 가산 아틀라스를 얻는다. $x$와 $x^\partial$로 읽은 $j$는 $w$를 $(0, w)$로 보내므로 매끄럽고, 미분에 관한 말은 (3)의 (iii)에서 나온다.

(iii) $W \subseteq \mathbb{H}^m$과 $W' \subseteq \mathbb{R}^k$가 열린집합이면 $\{u \frown u' : u \in W,\ u' \in W'\}$은 $\mathbb{H}^{m+k}$의 열린집합이다. 나머지는 매끄러운 다양체의 (2)의 (ii)와 같고, 첫째 좌표는 $x_1$이므로 경계는 진술의 것이다. $m = 0$이면 경계가 없다.

**(3).** (i) 그 항목의 (1), (2), (5), (7)의 증명은 차트로 읽은 사상에 부분집합 위의 매끄러운 사상의 (2)–(8)과 범프 함수를 쓸 뿐이다. 고칠 것은 (6)이다. $p \in U \subseteq O$인 차트에서 $x(U)$가 $\mathbb{H}^m$의 열린집합이면 $a = x(p)$에 대하여 $C(a, 2r) \cap \mathbb{H}^m \subseteq x(U)$인 $r > 0$을 잡는다. $D = x^{-1}(C(a, 2r) \cap \mathbb{H}^m)$은 콤팩트 집합의 연속인 상이므로 콤팩트하고 하우스도르프 공간 $M$에서 닫혀 있다. 나머지는 그대로이다.

(ii) 소진의 (1)에서 $(n, c, r)$을, $x_n(U_n)$이 $\mathbb{H}^m$의 열린집합이면 $c \in \mathbb{Q}^m \cap \mathbb{H}^m$이고 $C(c, 3r) \cap \mathbb{H}^m \subseteq x_n(U_n)$인 것으로 바꾼다. $\mathbb{Q}^m \cap \mathbb{H}^m$은 $\mathbb{H}^m$에서 조밀하므로 $p \in O$마다 같은 방법으로 $r$과 $c$를 잡을 수 있고, $x_n^{-1}(B(c, 2r) \cap \mathbb{H}^m)$의 폐포는 콤팩트한 닫힌집합 $x_n^{-1}(C(c, 2r) \cap \mathbb{H}^m)$에 포함된다. 소진의 (2)–(5)와 단위분할의 (1)–(5)의 증명은 이 공의 열과 위상, 그리고 위의 (i)만 쓴다. 범프 함수 $\beta$는 $\mathbb{H}^m$으로 제한해서 쓴다.

(iii) 접공간의 (1)과 (2)는 (i)의 (6), (7)에서 그대로 나온다. (3)에서는 $x(U)$가 $\mathbb{H}^m$의 열린집합일 때 $a = x(p)$의 공 $B = B(a, r)$에서 $f \circ x^{-1}$의 매끄러운 연장 $F$를 잡고 $B \cap \mathbb{H}^m \subseteq x(U)$이게 한다. [[smooth-division-lemma|매끄러운 함수의 나눗셈]]의 (2)에 의해 $B$에서 $F(u) = F(a) + \sum_i (u_i - a_i)g_i(u)$이고 $g_i(a) = \partial_iF(a) = \frac{\partial}{\partial x_i}\big|_p(f)$이다. 이 등식을 $B \cap \mathbb{H}^m$으로 제한하고 열린집합 $x^{-1}(B \cap \mathbb{H}^m)$ 위의 매끄러운 함수 $g_i \circ x$로 옮기면 나머지는 원래의 증명이다. (4)와 미분의 (1), (2)는 연쇄법칙과 정의만 쓴다.

(iv) 그 항목의 (2), (3), (4), (6)의 증명은 좌표 바꾸기, 연쇄법칙, (i)의 (2)의 (iii)과 (6), (7)만 쓴다.

(vi) 경계점 $p$의 차트 $(U, x)$에서 두 형식의 계수는 연속이고 $p$는 $U - \operatorname{bdry} M$의 점들의 극한이므로 $p$에서도 계수가 같다.

(v) 차트 $(U, x)$와 $\omega \in \Omega^k(U)$에 대하여 $d_x\omega = \sum_I d\omega_I \wedge dx_I$는 형식이다. $(V, y)$도 차트이면 $d_x\omega$와 $d_y\omega$는 다양체의 외미분의 (1)에 의해 $(U \cap V) - \operatorname{bdry} M$에서 같고, (vi)에 의해 $U \cap V$에서 같다. 그래서 (iv)의 붙이기로 $d\omega$가 정해진다. (가)–(라)와 (4)는 양변이 형식이고 $M - \operatorname{bdry} M$에서 성립하므로 (vi)에서 나온다. (2)는 정의에서 나오고, (3)은 $F(p)$의 근방에서 (iv)의 (6)의 (iii)의 꼴로 쓰고 (4)를 쓰는 원래의 증명이다. $F$가 안쪽 점을 경계로 보내도 된다. $X$의 성분이 $\xi_i$이면 $X \lrcorner \omega$의 계수는 $\sum_i \xi_i\,\omega\bigl(\frac{\partial}{\partial x_i}, \frac{\partial}{\partial x_{i_2}}, \dots, \frac{\partial}{\partial x_{i_k}}\bigr)$이므로 매끄럽고, 나머지 식은 점마다 성립하는 식이다.

**(4).** $(U, x)$, $(V, y)$가 경계점 $p$를 품는 차트이고 $\varphi = y \circ x^{-1}$이라 하자. 가까운 $w$에서 $\varphi_1(0, w) = 0$이므로 $i \ge 2$이면 $\partial_i\varphi_1(x(p)) = 0$이고, $\varphi_1 \ge 0$이므로 $\partial_1\varphi_1(x(p)) \ge 0$이다. $D\varphi(x(p))$는 가역이어서 첫째 행이 $0$이 아니므로 $\partial_1\varphi_1(x(p)) > 0$이다. 그래서 $v(y_1) = \partial_1\varphi_1(x(p))\,v(x_1)$의 부호는 $v(x_1)$의 부호이다. 첫째 성분이 $0$인 것은 (2)의 (ii)에 의해 $T_p\operatorname{bdry} M$의 원소이다.

벡터장을 만들자. $m = 0$이거나 $M = \emptyset$이면 $X = 0$으로 둔다. 아니면 번호를 붙인 아틀라스 $(U_k, x_k)$, $k \in \kappa \subseteq \mathbb{N}$을 잡고, 단위분할의 (2)의 (ii)로 $\operatorname{supp} \rho_k \subseteq U_k$인 $(\rho_k)_{k \in \kappa}$를 잡는다. $U_k$에서 $-\rho_k\frac{\partial}{\partial (x_k)_1}$이고 밖에서 $0$인 벡터장들의 국소 유한한 합을 $X$라 하자. $p \in \operatorname{bdry} M$이면 $p$를 품는 $U_k$의 상은 (1)에 의해 모두 $\mathbb{H}^m$의 열린집합이므로 $-\frac{\partial}{\partial (x_k)_1}\big|_p$는 바깥쪽 벡터이다. 차트 하나로 재면 $X_p$의 첫째 성분은 음수들의 $\rho_k(p) \ge 0$을 계수로 한 합이고 $\sum_k \rho_k(p) = 1$이므로 음수이다.

**(5).** (i) $\omega_p = 0$이거나 $\eta_p = 0$이면 $(\omega \wedge \eta)_p = 0$이다. 열린집합 $M - \operatorname{supp} \omega$에서 $\omega = 0$이므로 $d\omega = 0$이다. $(F^*\omega)_q \ne 0$이면 $\omega_{F(q)} \ne 0$이고 $F^{-1}(\operatorname{supp} \omega)$는 닫혀 있다. 콤팩트 집합의 [[closed-subset-of-compact|닫힌 부분집합]]은 콤팩트하다. $j$에서는 $j^{-1}(\operatorname{supp} \omega) = \operatorname{supp} \omega \cap \operatorname{bdry} M$이 콤팩트 집합의 닫힌 부분집합이다. (ii) $\operatorname{supp} \omega$는 콤팩트하므로 $M$에서 닫혀 있고, 늘린 형식은 열린집합 $O$와 $M - \operatorname{supp} \omega$에서 형식이므로 (3)의 (iv)의 붙이기에 의해 형식이다.

**(6).** $g(p) = 0$이고 $(U, x)$가 $p$를 품는 $P$의 차트이면 $\frac{\partial g}{\partial x_i}(p) \ne 0$인 $i$가 있다. $z$를 첫째 성분이 $g$이고 나머지가 $x_i$를 뺀 $x$의 성분들인 사상이라 하면 $d_pz$는 동형사상이므로, 사상의 미분과 곡선의 속도의 (4)에 의해 $p$의 근방에서 $P$의 차트이고 $z(U' \cap P_+) = z(U') \cap \mathbb{H}^m$이다. $\{g > 0\}$은 열린집합이므로 그 안의 차트는 $P$의 차트이다. 이런 차트의 제한들은 서로 맞는다.

가산 아틀라스를 고른다. $(U_n, x_n)$이 $P$의 가산 아틀라스일 때, $x_n$과 $i$와 $c \in \mathbb{Q}^m$과 양의 유리수 $r$ 가운데 위의 식으로 정한 $z$가 $x_n^{-1}(B(c, r))$에서 $P$의 차트인 것들은 가산 개이고, 앞의 말에 의해 그 정의역이 $\{g = 0\}$을 덮는다. 여기에 $\{g > 0\}$의 가산 아틀라스를 더한다. 진술의 차트는 모두 $P$의 차트의 제한이므로 이 아틀라스의 차트와 맞는다.

경계는 $z_1 = g = 0$인 점들이고, $\operatorname{bdry} P_+$의 차트 $z^\partial$는 [[submanifold-of-an-abstract-manifold|부분다양체]] $\{g = 0\}$의 차트이다. 첫째 좌표를 맨 뒤로 옮기면 $z$가 조각 차트이기 때문이다. 포함사상은 $z$로 읽으면 항등사상이다. $v(z_1) = d_pg(v)$이므로 바깥쪽에 관한 말이 나온다.

**(7).** $M$이 콤팩트하면 펴는 미분동형들의 정의역 가운데 유한 개가 $M$을 덮는다. $\Phi_n(W_n \cap M)$은 $W_n'$과, 처음 $m$개를 뺀 좌표가 모두 $0$인 부분공간이나 그 반쪽의 교집합이므로 처음 $m$개 좌표로 이것을 모형 열린집합과 같은 것으로 볼 수 있다. 좌표 바꾸기는 $\Phi_{n'} \circ \Phi_n^{-1}$의 제한이므로 매끄럽다. $f : M \to \mathbb{R}$가 부분집합 위의 함수로 매끄러운 것과 $f \circ \Phi_n^{-1}$이 매끄러운 것은 부분집합 위의 매끄러운 사상의 (5)와 (7)에 의해 같다. 경계는 두 정의에서 모두 반쪽으로 펴서 첫째 좌표가 $0$인 점들이다. 좌표 접벡터 $\frac{\partial}{\partial x_i}\big|_p$의 상은 $D(\Phi_n^{-1})(\Phi_n(p))e_i$이므로 접공간과 안쪽에 관한 말은 경계가 있는 다양체의 (4)와 (6)이다.
:::

## 예시와 반례

:::example[닫힌구간]
$a < b$일 때 $[a, b]$는 (6)에서 $P = \mathbb{R}$, $g(t) = (t - a)(b - t)$로 잡은 $P_+$입니다. 경계는 $\{a, b\}$이고 $g'(a) = b - a > 0$, $g'(b) = a - b < 0$이므로 $a$에서는 음의 방향이, $b$에서는 양의 방향이 바깥쪽입니다.

차트를 직접 적으면 $[a, b)$에서 $t - a$, $(a, b]$에서 $b - t$입니다. $b$의 근방에서는 반드시 방향이 뒤집힌 좌표를 써야 합니다. 상이 $\mathbb{H}^1 = [0, \infty)$의 열린집합이고 $b$가 $0$으로 가야 하기 때문입니다.
:::

:::example[닫힌 공과 원기둥]
$m \ge 1$, $r > 0$일 때 닫힌 공 $C(0, r) \subseteq \mathbb{R}^m$은 $g(u) = r^2 - \lVert u \rVert^2$으로 얻습니다. $g(u) = 0$이면 $d_ug(v) = -2\langle u, v \rangle$이고 $u \ne 0$이므로 (6)을 쓸 수 있습니다. 경계는 반지름 $r$인 구면이고, $v$가 바깥쪽인 것은 $\langle u, v \rangle > 0$일 때입니다.

$K$가 경계가 없는 다양체이면 (2)의 (iii)에 의해 $[0, 1] \times K$의 경계는 $\{0, 1\} \times K$입니다. $K = \mathbb{S}^1$이면 양쪽 끝에 원이 하나씩 있는 원기둥입니다.
:::

:::counterexample[꼭짓점이 있는 사분면]
$Q = \{u \in \mathbb{R}^2 : u_1 \ge 0,\ u_2 \ge 0\}$에는 포함사상 $\iota : Q \to \mathbb{R}^2$이 매끄럽고 미분이 모든 점에서 단사인 경계가 있는 $2$차원 다양체의 구조가 없습니다. 그런 구조가 있다고 합시다. $0$을 품는 차트에서 $0$을 지나는 직선 조각을 잡습니다. $0$이 경계점이면 경계를 따라 잡습니다. 그러면 $\gamma(0) = 0$이고 $0$의 양쪽에서 정의된 매끄러운 곡선 $\gamma$로 속도가 $0$이 아닌 것을 얻습니다. $\iota \circ \gamma$의 두 성분은 모두 $0$ 이상이고 $t = 0$에서 최솟값 $0$을 가지므로 미분계수가 $0$입니다. 그러면 $d_0\iota(\gamma'(0)) = 0$이 되어 모순입니다.

그래서 이 단원에서는 평면의 직사각형을 경계가 있는 다양체라고 부르지 않습니다.
:::

## 확인 질문

:::check[$M = \{u \in \mathbb{R}^2 : 0 < \lVert u \rVert \le 1\}$의 경계는 무엇인가? 원점은 경계점인가?]
경계는 단위원입니다. $P = \mathbb{R}^2 - \{0\}$과 $g(u) = 1 - \lVert u \rVert^2$에 (6)을 쓰면 됩니다. 원점은 $M$의 점이 아니므로 경계점이 아닙니다. $\mathbb{R}^2$ 안에서의 위상적인 경계에는 원점이 듭니다.
:::

:::check[$j^*\omega = 0$이면 $\omega$는 모든 경계점에서 $0$인가?]
아닐 수 있습니다. $M = \mathbb{H}^2$이고 $\omega = dx_1$이면 $\omega$는 어느 점에서도 $0$이 아니지만 경계에서 $x_1 = 0$이므로 $j^*\omega = d(x_1 \circ j) = 0$입니다. $j^*$는 형식을 경계에 접하는 벡터에서만 재는 것입니다.
:::
