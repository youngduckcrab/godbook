---
title: 도식·뿔·극한
title_en: Diagrams, Cones and Limits
aliases: [도식, 뿔, 극한, 극한 뿔, diagram, cone, limit, limit cone, finite limit, preserves limits]
kind: definition
field: category-theory
msc: ["18A30"]
level: undergrad
summary: 모양 범주 I 에서 범주 A 로의 함자를 모양 I 의 도식이라 한다. 도식 D 위의 뿔은 대상 A 와 대상 i 마다 사상 A → D(i) 를 하나씩 정한 족으로서 D 의 사상과 어울리는 것이고, 극한은 모든 뿔이 정확히 하나의 사상으로 그것을 거쳐 나뉘는 뿔이다. 극한은 동형사상 하나로 하나뿐이고, 이산 범주 모양의 극한은 족의 곱, 빈 범주 모양의 극한은 끝 대상이다. 함자가 극한을 지킨다는 말도 정의한다.
requires: [function, injective-surjective-bijective, number-of-functions, recursion-theorem, finite-set, image-of-finite-set, category, isomorphism-in-a-category, preorder, small-categories-as-structures, functor, functors-preserve-isomorphisms, initial-and-terminal-objects, product-in-a-category]
sources:
  - ref: leinster-basic-category-theory
    loc: "5.1절 Limits: definition and examples, 소제목 Products, Examples 5.1.6(a), p.110, Example 5.1.8, p.111. 소제목 The definition of limit, 식 (5.14), p.117, Definition 5.1.18, Definition 5.1.19, p.118, Remarks 5.1.20, p.119, Examples 5.1.21, pp.119–120, Definition 5.1.25 와 그 뒤 문단, p.121, Exercise 5.1.36, p.124. 5.3절 Interactions between functors and limits, Definition 5.3.1, p.136. 6.1절 Limits in terms of representables and adjoints, 식 (6.1), Proposition 6.1.1, p.142, 식 (6.2) 와 Corollary 6.1.2, pp.142–143"
    checked: original
    note: "도식, 뿔(cone, vertex), 극한(limit, projections)의 정의는 출처 Definition 5.1.18, 5.1.19 의 것이다. 출처는 모양 범주가 작은 범주라고 가정하며(Remarks 5.1.20(c)), 이 강의의 범주는 모두 대상과 사상이 집합이므로 그 가정이 따로 필요 없다. 출처는 뿔을 사상족 (f_I)_{I∈I} 로 쓰고, 이 항목은 그것을 함수 Ob I → Mor A 로 정의했다. 출처는 나누는 사상을 f̄ 로 쓰며, 이 항목은 그것에 기호를 두지 않았다. 출처 Remarks 5.1.20(a) 는 A 에서 L 로의 사상이 꼭짓점이 A 인 뿔과 일대일로 대응한다고 말로 적고, 극한의 유일성은 Corollary 6.1.2 로 얻거나 Lemma 2.1.8 처럼 직접 증명할 수 있다고 적는다. 이 항목의 (2)와 (4)가 그것이고, (4)는 직접 증명했다. 출처 6.1절은 꼭짓점이 A 인 뿔 전체를 Cone(A, D) 로 쓰고(식 (6.1)) 극한이 Cone(−, D) 의 표현이라 한다(Proposition 6.1.1, 식 (6.2)). 이 항목은 그 집합을 Cn(A, D) 로 쓰고, (2)의 등식 Φ_B(h ∘ g) = Φ_A(h) ∘ g 가 식 (6.2) 의 자연스러움과 같은 내용이다. 출처 Exercise 5.1.36(a)(사영과의 합성이 모두 같은 두 사상은 같다)가 이 항목의 (3)의 (i)이다. 출처 Examples 5.1.21(a) 는 이산 범주 모양의 극한이 족의 곱이고 빈 범주 모양의 극한이 끝 대상이라 적으며, 이 항목의 (7)이 그것을 증명한다. 출처 Definition 5.1.25 는 'has limits of shape I' 를 정의하고, 그 뒤 문단은 사상이 유한 개인 범주를 유한 범주라 하며 그때 대상도 유한 개라고 적는다. 이 항목의 (6)이 그것이다. 출처 Definition 5.3.1 은 함자가 모양 I 의 극한을 지킨다는 것을 정의하고, 이 항목의 (8)이 그 정의를 옮긴 것이다. (8)의 (ii)(극한 하나가 지켜지면 모든 극한이 지켜진다)는 그 정의에서 이 항목의 (4)와 함자가 동형사상을 지킨다는 것으로 얻은 것이다. 출처 Remarks 5.1.20(b) 는 꼭짓점 L 만을 극한이라 부르기도 한다고 적으며, 이 항목은 뿔 전체만 극한이라 부른다. 예시 '준순서의 범주에서의 극한'은 출처 Examples 5.1.6(a) 와 Example 5.1.8 (순서집합에서 족의 곱은 그 족의 최대하계이고, 실수에서는 최솟값·하한이다)을 이산이 아닌 모양까지 넓힌 것과 같은 발상이고, 그 안의 수치 예(정수 4, 7, 5 의 극한 4)는 출처 Examples 5.1.6(a) 의 min{x, y} 와 같은 내용이다. 예시 '대상도 사상도 하나인 범주 위의 극한'은 출처 소제목 The definition of limit 의 식 (5.14) 앞 문단(p.117)에서 대상 하나는 함자 1 → A 와 같다고 한 것을 극한에 쓴 것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합 $\mathscr{A}(A, B)$, 빈 범주는 [[category|범주]]의 것이고, 동형사상과 $\cong$은 [[isomorphism-in-a-category|범주의 동형사상]]의 것이며, 함자와 함자의 합성은 [[functor|함자]]의 것이다. 이산 범주와 준순서의 범주 $\mathscr{C}_{\preceq}$는 [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 것이고, 끝 대상과 족의 곱은 [[initial-and-terminal-objects|시작 대상과 끝 대상]]과 [[product-in-a-category|범주의 곱]]의 것이다. 함수의 집합 $B^A$는 [[number-of-functions|함수의 개수]]의 것이다. 아래에서 $\mathscr{I}$와 $\mathscr{A}$는 범주이다.

**도식.** 함자 $D : \mathscr{I} \to \mathscr{A}$를 $\mathscr{A}$의 **모양 $\mathscr{I}$의 도식**(diagram of shape $\mathscr{I}$)이라 한다. $\mathscr{I}$의 대상은 $i$, $j$, $k$로, 사상은 $u$, $v$로 쓴다.

**뿔.** $D : \mathscr{I} \to \mathscr{A}$가 도식이라 하자. 대상 $A \in \operatorname{Ob}\mathscr{A}$와 함수 $f : \operatorname{Ob}\mathscr{I} \to \operatorname{Mor}\mathscr{A}$의 순서쌍 $(A, f)$가 $D$ 위의 **뿔**(cone)인 것은 정확히 $f$의 $i$에서의 값을 $f_i$로 쓸 때 다음 두 조건이 성립할 때이다.

- (K1) 모든 $i \in \operatorname{Ob}\mathscr{I}$에서 $f_i \in \mathscr{A}(A, D(i))$이다.
- (K2) 모든 $i, j \in \operatorname{Ob}\mathscr{I}$와 모든 $u \in \mathscr{I}(i, j)$에서 $D(u) \circ f_i = f_j$이다.

$A$를 뿔의 **꼭짓점**(vertex)이라 한다. 꼭짓점이 $A$인 $D$ 위의 뿔 $(A, f)$의 $f$ 전체의 집합, 곧 $(\operatorname{Mor}\mathscr{A})^{\operatorname{Ob}\mathscr{I}}$의 원소 가운데 (K1), (K2)를 만족하는 것 전체를 $\operatorname{Cn}(A, D)$로 쓴다. $f \in \operatorname{Cn}(A, D)$이고 $g \in \mathscr{A}(B, A)$이면 $i$에서의 값이 $f_i \circ g$인 함수 $\operatorname{Ob}\mathscr{I} \to \operatorname{Mor}\mathscr{A}$를 $f \circ g$로 쓴다.

**극한.** $D$ 위의 뿔 $(L, p)$가 $D$의 **극한**(limit)인 것은 정확히 $D$ 위의 모든 뿔 $(A, f)$에 대하여
$$
\text{모든 } i \in \operatorname{Ob}\mathscr{I} \text{에서 } p_i \circ h = f_i
$$
인 $h \in \mathscr{A}(A, L)$가 정확히 하나 있을 때이다. 이 $h$를 $f$가 $(L, p)$를 **거쳐 나뉘는 사상**이라 하고, $p_i$를 극한의 **사영**(projection)이라 한다. 극한은 꼭짓점 $L$ 하나가 아니라 뿔 $(L, p)$ 전체를 말한다.

다음이 성립한다. 아래에서 $D : \mathscr{I} \to \mathscr{A}$는 도식이다.

1. (뿔을 당기기) $f \in \operatorname{Cn}(A, D)$이고 $g \in \mathscr{A}(B, A)$이면 $f \circ g \in \operatorname{Cn}(B, D)$이다. 또 $k \in \mathscr{A}(C, B)$이면 $(f \circ g) \circ k = f \circ (g \circ k)$이고, $f \circ 1_A = f$이다.
2. (사상 집합의 전단사) $(L, p)$가 $D$ 위의 뿔이라 하자. 대상 $A$마다
   $$
   \begin{gathered}
   \Phi_A : \mathscr{A}(A, L) \to \operatorname{Cn}(A, D), \\
   \Phi_A(h) = p \circ h
   \end{gathered}
   $$
   로 정한다. $(L, p)$가 $D$의 극한인 것은 정확히 모든 대상 $A$에서 $\Phi_A$가 전단사일 때이고, 이때 $\Phi_A^{-1}(f)$는 $f$가 $(L, p)$를 거쳐 나뉘는 사상이다. 또 $h \in \mathscr{A}(A, L)$, $g \in \mathscr{A}(B, A)$이면 $\Phi_B(h \circ g) = \Phi_A(h) \circ g$이다.
3. (나뉘는 사상의 계산) $(L, p)$가 $D$의 극한이라 하자.
   - (i) $h, h' \in \mathscr{A}(A, L)$이고 모든 $i \in \operatorname{Ob}\mathscr{I}$에서 $p_i \circ h = p_i \circ h'$이면 $h = h'$이다.
   - (ii) 뿔 $(L, p)$ 자신이 $(L, p)$를 거쳐 나뉘는 사상은 $1_L$이다.
   - (iii) $h$가 $f \in \operatorname{Cn}(A, D)$가 $(L, p)$를 거쳐 나뉘는 사상이고 $g \in \mathscr{A}(B, A)$이면, $f \circ g$가 $(L, p)$를 거쳐 나뉘는 사상은 $h \circ g$이다.
4. (극한의 유일성) $(L, p)$와 $(M, q)$가 둘 다 $D$의 극한이라 하자. 모든 $i \in \operatorname{Ob}\mathscr{I}$에서 $p_i \circ u = q_i$인 $u \in \mathscr{A}(M, L)$은 하나뿐이고, $u$는 동형사상이며, 그 역사상은 모든 $i$에서 $q_i \circ v = p_i$인 하나뿐인 $v \in \mathscr{A}(L, M)$이다. 따라서 $L \cong M$이다.
5. (동형사상으로 옮기기) $(L, p)$가 $D$의 극한이고 $u \in \mathscr{A}(M, L)$이 동형사상이면 $(M, p \circ u)$도 $D$의 극한이다. (4)와 함께, $D$의 극한은 정확히 동형사상 $u \in \mathscr{A}(M, L)$에 대한 $(M, p \circ u)$들이다.
6. (극한을 갖는 범주, 유한 범주) $\mathscr{A}$가 **모양 $\mathscr{I}$의 극한을 갖는다**는 것은 모든 도식 $D : \mathscr{I} \to \mathscr{A}$가 극한을 갖는다는 뜻이다. $\operatorname{Mor}\mathscr{I}$가 유한집합인 범주 $\mathscr{I}$를 **유한 범주**(finite category)라 한다. $\mathscr{I}$가 유한 범주이면 $\operatorname{Ob}\mathscr{I}$도 유한집합이다. $\mathscr{A}$가 모든 유한 범주 $\mathscr{I}$에 대해 모양 $\mathscr{I}$의 극한을 가지면 $\mathscr{A}$가 **유한 극한을 갖는다**고 한다.
7. (이산 모양과 빈 모양)
   - (i) $\mathscr{I}$가 집합 $S$ 위의 이산 범주라 하자. 대상의 족 $X : S \to \operatorname{Ob}\mathscr{A}$마다 대상에서의 값이 $X$인 함자 $\mathscr{I} \to \mathscr{A}$가 정확히 하나 있고, 그 함자는 사상 $(s, s)$를 $1_{X_s}$로 보낸다. 모든 도식 $D : \mathscr{I} \to \mathscr{A}$는 이렇게 족 $D_{\mathrm{Ob}}$에서 온다. 꼭짓점이 $A$인 $D$ 위의 뿔의 $f$는 정확히 $A$에서 족 $D_{\mathrm{Ob}}$로의 사상족이고, $(L, p)$가 $D$의 극한인 것은 정확히 $(L, p)$가 족 $D_{\mathrm{Ob}}$의 곱일 때이다.
   - (ii) $\mathscr{I}$가 빈 범주이면 도식 $\mathscr{I} \to \mathscr{A}$는 $(\emptyset, \emptyset)$ 하나뿐이고, 모든 대상 $A$에서 $\operatorname{Cn}(A, D) = \{\emptyset\}$이다. $(L, \emptyset)$가 이 도식의 극한인 것은 정확히 $L$이 $\mathscr{A}$의 끝 대상일 때이다.
8. (함자와 극한) $\mathscr{B}$가 범주이고 $G : \mathscr{A} \to \mathscr{B}$가 함자라 하자. $(A, f)$가 $D$ 위의 뿔이면, $i$에서의 값이 $G(f_i)$인 함수를 $Gf$로 쓸 때 $(G(A), Gf)$는 도식 $G \circ D : \mathscr{I} \to \mathscr{B}$ 위의 뿔이다. $D$의 모든 극한 $(L, p)$에 대하여 $(G(L), Gp)$가 $G \circ D$의 극한일 때 $G$가 **$D$의 극한을 지킨다**(preserves)고 하고, 모든 도식 $D : \mathscr{I} \to \mathscr{A}$의 극한을 지킬 때 $G$가 **모양 $\mathscr{I}$의 극한을 지킨다**고 한다.
   - (i) $D$에 극한이 없으면 $G$는 $D$의 극한을 지킨다.
   - (ii) $D$의 극한 $(L, p)$ 하나에 대하여 $(G(L), Gp)$가 $G \circ D$의 극한이면, $G$는 $D$의 극한을 지킨다.
:::

:::english
Categories, hom-sets and the empty category are those of the item on categories; isomorphisms and $\cong$ those of the item on isomorphisms; functors and their composites those of the item on functors; discrete categories and $\mathscr{C}_{\preceq}$ those of the item on small categories; terminal objects and products of families those of the items on terminal objects and products. Let $\mathscr{I}$ and $\mathscr{A}$ be categories.

**Diagrams.** A functor $D : \mathscr{I} \to \mathscr{A}$ is a **diagram of shape $\mathscr{I}$** in $\mathscr{A}$.

**Cones.** A pair $(A, f)$ of an object $A$ and a function $f : \operatorname{Ob}\mathscr{I} \to \operatorname{Mor}\mathscr{A}$ is a **cone** on $D$ if (K1) $f_i \in \mathscr{A}(A, D(i))$ for all $i$ and (K2) $D(u) \circ f_i = f_j$ for all $u \in \mathscr{I}(i, j)$. $A$ is the **vertex**. The set of all such $f$ with vertex $A$ is written $\operatorname{Cn}(A, D)$. For $g \in \mathscr{A}(B, A)$, $f \circ g$ denotes the function whose value at $i$ is $f_i \circ g$.

**Limits.** A cone $(L, p)$ on $D$ is a **limit** of $D$ if for every cone $(A, f)$ on $D$ there is exactly one $h \in \mathscr{A}(A, L)$ with $p_i \circ h = f_i$ for all $i$. The $p_i$ are the **projections**. A limit is the whole cone, not just its vertex.

The following hold.

1. (Pulling back cones) If $f \in \operatorname{Cn}(A, D)$ and $g \in \mathscr{A}(B, A)$, then $f \circ g \in \operatorname{Cn}(B, D)$; moreover $(f \circ g) \circ k = f \circ (g \circ k)$ and $f \circ 1_A = f$.
2. (Bijection of hom-sets) For a cone $(L, p)$, let $\Phi_A : \mathscr{A}(A, L) \to \operatorname{Cn}(A, D)$, $\Phi_A(h) = p \circ h$. Then $(L, p)$ is a limit if and only if every $\Phi_A$ is bijective, and then $\Phi_A^{-1}(f)$ is the map through which $f$ factors. Also $\Phi_B(h \circ g) = \Phi_A(h) \circ g$.
3. (Computing factorizations) Let $(L, p)$ be a limit. (i) If $p_i \circ h = p_i \circ h'$ for all $i$, then $h = h'$. (ii) The cone $(L, p)$ itself factors through $1_L$. (iii) If $f$ factors through $h$, then $f \circ g$ factors through $h \circ g$.
4. (Uniqueness of limits) If $(L, p)$ and $(M, q)$ are limits of $D$, there is exactly one $u \in \mathscr{A}(M, L)$ with $p_i \circ u = q_i$ for all $i$; it is an isomorphism whose inverse is the unique $v$ with $q_i \circ v = p_i$. Hence $L \cong M$.
5. (Transport) If $(L, p)$ is a limit and $u \in \mathscr{A}(M, L)$ is an isomorphism, then $(M, p \circ u)$ is a limit, and every limit of $D$ has this form.
6. (Having limits; finite categories) $\mathscr{A}$ **has limits of shape $\mathscr{I}$** if every diagram of shape $\mathscr{I}$ has a limit. A category whose set of morphisms is finite is **finite**; then its set of objects is finite. $\mathscr{A}$ **has finite limits** if it has limits of every finite shape.
7. (Discrete and empty shapes) (i) If $\mathscr{I}$ is the discrete category on $S$, each family $X : S \to \operatorname{Ob}\mathscr{A}$ is the object part of exactly one functor $\mathscr{I} \to \mathscr{A}$, which sends $(s, s)$ to $1_{X_s}$; every diagram arises this way; cones with vertex $A$ are families of morphisms from $A$ to $D_{\mathrm{Ob}}$, and limits of $D$ are exactly products of the family $D_{\mathrm{Ob}}$. (ii) If $\mathscr{I}$ is empty, the only diagram is $(\emptyset, \emptyset)$, $\operatorname{Cn}(A, D) = \{\emptyset\}$, and $(L, \emptyset)$ is a limit if and only if $L$ is terminal.
8. (Functors and limits) For a functor $G : \mathscr{A} \to \mathscr{B}$ and a cone $(A, f)$ on $D$, $(G(A), Gf)$ with $(Gf)_i = G(f_i)$ is a cone on $G \circ D$. $G$ **preserves limits of $D$** if $(G(L), Gp)$ is a limit of $G \circ D$ for every limit $(L, p)$ of $D$, and **preserves limits of shape $\mathscr{I}$** if it preserves limits of every $D : \mathscr{I} \to \mathscr{A}$. (i) If $D$ has no limit, $G$ preserves limits of $D$. (ii) If $(G(L), Gp)$ is a limit of $G \circ D$ for one limit $(L, p)$ of $D$, then $G$ preserves limits of $D$.
:::

## 직관

[[product-in-a-category|범주의 곱]]은 두 대상 $X$, $Y$로 가는 사상의 쌍을 모두 "한 사상으로 받아 주는" 대상이었습니다. 극한은 이것을 여러 대상과 그 사이의 사상으로 넓힌 것입니다. 도식 $D$는 $\mathscr{A}$ 안에 그린 그림이고, 모양 $\mathscr{I}$는 그 그림의 틀입니다. 뿔은 한 대상 $A$에서 그림의 모든 대상으로 사상을 하나씩 내리되, 그림의 사상을 따라가도 결과가 어긋나지 않는 것입니다((K2)). 극한 $(L, p)$는 그런 뿔 가운데 "가장 좋은" 것으로, 다른 모든 뿔이 $L$로 가는 사상 하나로 정확히 정해지는 것입니다.

(2)는 이것을 사상 집합의 말로 적습니다. 극한 $L$로 가는 사상은 꼭짓점이 같은 뿔과 정확히 짝지어집니다. 곱에서 "$P$로 가는 사상은 $X$, $Y$로 가는 사상의 쌍과 같다"고 한 것과 같은 꼴입니다. (2)의 마지막 등식은 이 짝짓기가 꼭짓점을 바꾸는 사상 $g$와 어울린다는 것입니다.

곱과 마찬가지로 극한도 하나의 대상으로 정해지지 않고 동형사상 하나를 빼고 정해집니다((4)). 증명은 곱의 경우와 같습니다. 극한 사이를 갔다 오는 사상은 사영과의 합성이 $1_L$과 같으므로 $1_L$이고, (3)의 (i)이 그 열쇠입니다. 이 강의는 극한을 하나 골라 기호로 정해 두지 않고, "$(L, p)$가 $D$의 극한이다"라는 성질로만 말합니다.

모양을 바꾸면 여러 구성이 나옵니다. 사상이 항등사상뿐인 모양(이산 범주)에서는 (K2)가 아무것도 요구하지 않으므로 극한은 족의 곱이고, 대상이 없는 모양에서는 뿔이 꼭짓점 하나뿐이므로 극한은 끝 대상입니다((7)).

:::remark[(1)–(5)의 증명]
(1) [[recursion-theorem|재귀 정리]]의 (1)에 의해 $f \circ g$는 함수 $\operatorname{Ob}\mathscr{I} \to \operatorname{Mor}\mathscr{A}$이다. $f_i \in \mathscr{A}(A, D(i))$, $g \in \mathscr{A}(B, A)$이므로 [[category|범주]]의 (2)에 의해 $f_i \circ g \in \mathscr{A}(B, D(i))$이고, $u \in \mathscr{I}(i, j)$이면 결합법칙에 의해 $D(u) \circ (f_i \circ g) = (D(u) \circ f_i) \circ g = f_j \circ g$이다. 둘째 문장은 성분마다 결합법칙과 항등법칙이고, 두 함수의 같음은 [[function|함수]]의 같음에 의한다.

(2) $(L, p)$가 뿔이므로 (1)에 의해 $\Phi_A$는 $\operatorname{Cn}(A, D)$로 가는 함수이다. $\Phi_A$가 전사인 것은 모든 $f \in \operatorname{Cn}(A, D)$에서 모든 $i$에서 $p_i \circ h = f_i$인 $h$가 있다는 것이고, 단사인 것은 그런 $h$가 많아야 하나라는 것이다. 따라서 모든 $A$에서 $\Phi_A$가 전단사인 것은 극한의 정의와 같은 말이다. 마지막 등식은 (1)의 $(p \circ h) \circ g = p \circ (h \circ g)$이다.

(3) (i) $f = p \circ h$는 (1)에 의해 뿔이고 $h$와 $h'$은 둘 다 $f$가 거쳐 나뉘는 사상이므로 같다. (ii) 모든 $i$에서 $p_i \circ 1_L = p_i$이다. (iii) $p_i \circ (h \circ g) = (p_i \circ h) \circ g = f_i \circ g$이다.

(4) $(L, p)$가 극한이고 $(M, q)$가 뿔이므로 $p_i \circ u = q_i$인 $u$가 하나뿐이고, $(M, q)$가 극한이고 $(L, p)$가 뿔이므로 $q_i \circ v = p_i$인 $v$가 하나뿐이다. 모든 $i$에서 $p_i \circ (u \circ v) = q_i \circ v = p_i = p_i \circ 1_L$이므로 (3)의 (i)에 의해 $u \circ v = 1_L$이고, 같은 길로 $q_i \circ (v \circ u) = q_i = q_i \circ 1_M$이므로 $v \circ u = 1_M$이다.

(5) $(M, p \circ u)$는 (1)에 의해 뿔이다. 뿔 $(A, f)$에 대하여 $h$를 $f$가 $(L, p)$를 거쳐 나뉘는 사상이라 하면 $u^{-1} \circ h$는 $(p_i \circ u) \circ (u^{-1} \circ h) = p_i \circ h = f_i$를 만족한다. $h' \in \mathscr{A}(A, M)$도 모든 $i$에서 $(p_i \circ u) \circ h' = f_i$이면 $p_i \circ (u \circ h') = p_i \circ h$이므로 (3)의 (i)에 의해 $u \circ h' = h$이고, 왼쪽에 $u^{-1}$을 합성하면 $h' = u^{-1} \circ h$이다. 둘째 문장에서, $(M, q)$가 극한이면 (4)의 동형사상 $u$에 대해 $q = p \circ u$이다.
:::

:::remark[(6)–(8)의 증명]
(6) [[category|범주]]의 (C1)에 의해 모든 대상 $i$에서 $\operatorname{dom} 1_i = i$이므로 함수 $\operatorname{dom} : \operatorname{Mor}\mathscr{I} \to \operatorname{Ob}\mathscr{I}$는 전사이다. $\operatorname{Mor}\mathscr{I}$가 유한집합이면 [[image-of-finite-set|유한집합의 상]]의 (4)에 의해 $\operatorname{Ob}\mathscr{I}$는 유한집합이다.

(7) (i) [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (4)의 (ii)와 (1)에 의해 이산 범주 $\mathscr{I}$의 사상은 $(s, s)$($s \in S$)뿐이고 $(s, s) = 1_s$이며, 합성할 수 있는 쌍은 $((s, s), (s, s))$뿐이고 그 합성은 $(s, s)$이다. $D_{\mathrm{Ob}} = X$, $D_{\mathrm{Mor}}(s, s) = 1_{X_s}$로 두면 (F1)은 [[category|범주]]의 (C1)에서, (F2)는 $1_{X_s} \circ 1_{X_s} = 1_{X_s}$에서, (F3)은 정의에서 나온다. 함자 $D$의 대상에서의 값이 $X$이면 (F3)에 의해 $D(s, s) = D(1_s) = 1_{X_s}$이므로 그런 함자는 하나뿐이고, 아무 도식 $D$도 족 $D_{\mathrm{Ob}}$에서 이렇게 온다. $\mathscr{I}(s, s')$은 $s = s'$일 때 $\{(s, s)\}$이고 아닐 때 공집합이므로 (K2)는 $1_{D(s)} \circ f_s = f_s$뿐이고 늘 성립한다. 따라서 뿔의 $f$는 (K1)을 만족하는 함수, 곧 사상족이고, 극한의 조건은 족의 곱의 조건과 글자 그대로 같다.

(ii) 함자에 관한 것은 [[functor|함자]]의 (7)이다. [[number-of-functions|함수의 개수]]의 (1)에 의해 $\emptyset$에서 $\operatorname{Mor}\mathscr{A}$로의 함수는 $\emptyset$ 하나이고 (K1), (K2)는 조건이 없으므로 $\operatorname{Cn}(A, D) = \{\emptyset\}$이다. 그러면 $(L, \emptyset)$가 극한인 것은 모든 $A$에서 $\mathscr{A}(A, L)$의 원소가 정확히 하나인 것, 곧 $L$이 끝 대상인 것이다.

(8) 함자의 (F1)과 [[functor|함자]]의 (1)에 의해 $G(f_i) \in \mathscr{B}(G(A), G(D(i)))$이고, (F2)에 의해 $G(D(u)) \circ G(f_i) = G(D(u) \circ f_i) = G(f_j)$이다. 함자의 (3)에 의해 $(G \circ D)(u) = G(D(u))$이므로 이것이 (K2)이다. (i)은 "모든 극한에 대하여"의 대상이 없기 때문이다. (ii) $(M, q)$가 $D$의 다른 극한이면 (4)에 의해 $q = p \circ u$인 동형사상 $u \in \mathscr{A}(M, L)$이 있다. [[functors-preserve-isomorphisms|함자는 동형사상을 지킨다]]의 (1)에 의해 $G(u)$는 동형사상이고, (F2)에 의해 $Gq = (Gp) \circ G(u)$이다. 따라서 $G \circ D$에 (5)를 쓰면 $(G(M), Gq)$는 $G \circ D$의 극한이다.
:::

## 예시와 반례

:::example[대상도 사상도 하나인 범주 위의 극한]
$\mathscr{I}$를 대상도 사상도 $x$ 하나인 범주라 하고 $X \in \operatorname{Ob}\mathscr{A}$라 합시다. $D(x) = X$인 도식은 (F3)에 의해 사상 $x = 1_x$를 $1_X$로 보내고, 뿔의 조건 (K2)는 $1_X \circ f_x = f_x$뿐이므로 꼭짓점이 $A$인 뿔은 사상 $f_x \in \mathscr{A}(A, X)$ 하나와 같습니다.

$(L, p)$가 $D$의 극한인 것은 정확히 $p_x$가 동형사상일 때입니다. $p_x$가 동형사상이면 $p_x \circ h = f_x$인 $h$는 $p_x^{-1} \circ f_x$ 하나뿐입니다. 거꾸로 $(L, p)$가 극한이면 뿔 $1_X$가 거쳐 나뉘는 사상 $h$가 있어 $p_x \circ h = 1_X$이고, $p_x \circ (h \circ p_x) = p_x = p_x \circ 1_L$이므로 (3)의 (i)에 의해 $h \circ p_x = 1_L$입니다. 그래서 $(X, 1_X)$는 극한이고, 극한의 꼭짓점은 $X$와 동형인 대상뿐입니다.
:::

:::example[준순서의 범주에서의 극한]
$(S, \preceq)$가 준순서집합이고 $D : \mathscr{I} \to \mathscr{C}_{\preceq}$가 도식이라 합시다. [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (1)에 의해 $\mathscr{C}_{\preceq}$의 사상 집합은 원소가 많아야 하나이므로, 꼭짓점이 $a$인 뿔이 있는 것은 정확히 모든 $i$에서 $a \preceq D(i)$일 때이고 그때 뿔은 하나뿐입니다((K2)의 양쪽은 같은 사상 집합의 원소이므로 저절로 같습니다). 따라서 뿔 $(l, p)$가 극한인 것은 정확히 모든 $i$에서 $a \preceq D(i)$인 모든 $a$가 $a \preceq l$을 만족할 때입니다. 곧 극한의 꼭짓점은 $\{D(i) : i \in \operatorname{Ob}\mathscr{I}\}$의 아래쪽에 있는 원소 가운데 가장 위에 있는 것입니다.

예컨대 정수의 $\le$에서 $\mathscr{I}$가 $\{1, 2, 3\}$ 위의 이산 범주이고 $D(1) = 4$, $D(2) = 7$, $D(3) = 5$이면 꼭짓점이 $a$인 뿔은 $a \le 4$일 때 있고, 극한의 꼭짓점은 $4$입니다.
:::

:::counterexample[아래쪽에 원소가 없는 도식]
정수의 $\le$가 정하는 범주 $\mathscr{C}_{\le}$와 $\mathbb{Z}$ 위의 이산 범주 $\mathscr{I}$에서 $D(n) = n$인 도식을 생각합시다. 꼭짓점이 $a$인 뿔이 있으려면 모든 정수 $n$에서 $a \le n$이어야 하는데, $n = a - 1$에서 어긋납니다. 그래서 $D$ 위에는 뿔이 하나도 없고, 극한도 없습니다. 같은 범주에서는 빈 모양의 극한, 곧 끝 대상도 없으므로(정수 $x$마다 $x + 1 \le x$가 어긋납니다), 이 범주에서 극한이 없는 도식은 모양이 무한일 때에만 나오는 것이 아닙니다.
:::

## 확인 질문

:::check[정수의 ≤ 가 정하는 범주는 유한 극한을 갖는가?]
갖지 않습니다. 빈 범주는 사상이 없으므로 유한 범주이고, (7)의 (ii)에 의해 빈 모양의 극한은 끝 대상입니다. [[initial-and-terminal-objects|시작 대상과 끝 대상]]의 (4)의 (ii)에 의해 $\mathscr{C}_{\le}$의 끝 대상은 모든 정수 $y$에서 $y \le x$인 $x$인데 그런 정수는 없습니다.
:::

:::check[함자가 극한을 지키는지 보려면 극한을 몇 개나 확인해야 하는가?]
극한이 있으면 하나만 확인하면 됩니다. (8)의 (ii)에 의해 $D$의 극한 하나 $(L, p)$가 $(G(L), Gp)$로 $G \circ D$의 극한이 되면, $D$의 다른 극한은 모두 $(L, p)$에 동형사상을 합성한 것이고 $G$가 동형사상을 지키므로 그 상도 극한입니다. $D$에 극한이 없으면 (8)의 (i)에 의해 확인할 것이 없습니다.
:::
