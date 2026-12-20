---
title: 당김
title_en: Pullback
aliases: [당김, 당김 네모, pullback, pullback square, fibred product]
kind: definition
field: category-theory
msc: ["18A30"]
level: undergrad
summary: "공역이 같은 두 사상 s : X → Z, t : Y → Z 의 당김은 대상 P 와 두 사상 p₁ : P → X, p₂ : P → Y 로서 s ∘ p₁ = t ∘ p₂ 이고, s ∘ f₁ = t ∘ f₂ 인 사상의 쌍이 모두 P 를 거쳐 정확히 하나의 사상으로 나뉘는 것이다. 당김은 모양이 정해진 극한이고, Z 가 끝 대상이면 곱과 같다. 집합에서는 s(x) = t(y) 인 순서쌍 (x, y) 전체의 집합이 당김이고, 역상과 교집합도 당김이다."
requires: [recursion-theorem, function, cartesian-product, image-and-preimage, set-operations, category, isomorphism-in-a-category, preorder, small-categories-as-structures, functor, categories-of-structures, initial-and-terminal-objects, product-in-a-category, products-in-categories-of-structures, cone-and-limit]
sources:
  - ref: leinster-basic-category-theory
    loc: "5.1절 Limits: definition and examples, 소제목 Pullbacks, Definition 5.1.16, pp.114–115, 그 뒤 문단, p.115, Examples 5.1.17, pp.115–116, 그 뒤 문단, p.117. 소제목 The definition of limit, 식 (5.13), (5.14), p.117, Examples 5.1.21(c), p.120"
    checked: original
    note: "정의는 출처 Definition 5.1.16(pullback)의 것이고, 출처는 그 네모를 pullback square 라 부르며 'Remarks 5.1.2 apply' 라 적는다. 이 항목의 (2)(동형사상 하나로 하나뿐이다)가 그 가운데 유일성이다. 출처는 당김의 다른 이름으로 fibred product 를 들고, Z 가 끝 대상이면 당김이 X 와 Y 의 곱이라 적는다. 이 항목의 (4)가 그것을 증명한다. 출처 식 (5.14) 는 당김 모양의 범주 P 를 그림으로만 주고, 이 항목은 그것을 {1, 2, 3} 위의 준순서가 정하는 범주 𝖯 로 정의했다. 출처 Examples 5.1.21(c) 는 모양 P 의 도식 위의 뿔이 가환 네모와 같고 극한이 당김이라 적으며, 이 항목의 (3)이 그것을 증명한다. 출처 Examples 5.1.17 은 Set 에서 {(x, y) ∈ X × Y : s(x) = t(y)} 와 두 사영이 당김이라 하고(증명은 적지 않는다), (a) 역상 f⁻¹Y′ 이 당김이라는 것을 자세히 증명하며, (b) 두 부분집합의 교집합이 당김이고 그것이 (a)의 특별한 경우라 적는다. 이 항목의 (5)가 첫째를, (6)이 (a)를 𝔘 안의 범주에서 진술한 것이고, (6)의 증명은 출처 (a)의 증명과 같은 길이다. 예시 '두 부분집합의 교집합'이 출처 (b)이다. 출처 p.117 은 f⁻¹Y′ 을 'pulling Y′ back' 으로 얻는다고 하여 이름을 설명한다. 반례 '끝 대상 위의 당김이 없는 경우'는 이 항목의 (4)를 '집합·군·위상공간·가군의 범주에서의 곱' 항목의 (6)에 쓴 것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합은 [[category|범주]]의 것이고, 동형사상은 [[isomorphism-in-a-category|범주의 동형사상]]의 것이며, 끝 대상과 곱은 [[initial-and-terminal-objects|시작 대상과 끝 대상]]과 [[product-in-a-category|범주의 곱]]의 것이다. 도식, 뿔, 극한은 [[cone-and-limit|도식·뿔·극한]]의 것이고, 준순서의 범주 $\mathscr{C}_{\preceq}$는 [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 것이며, $\mathbf{Set}_{\mathfrak{U}}$와 세쌍 $(S, T, f)$는 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이다. 역상 $f^{-1}(Y')$은 [[image-and-preimage|상과 역상]]의 것이다. 아래에서 $\mathscr{A}$는 범주이고, $X, Y, Z \in \operatorname{Ob}\mathscr{A}$이며 $s \in \mathscr{A}(X, Z)$, $t \in \mathscr{A}(Y, Z)$이다.

**당김.** 대상 $P$와 사상 $p_1 \in \mathscr{A}(P, X)$, $p_2 \in \mathscr{A}(P, Y)$의 세쌍 $(P, p_1, p_2)$가 $s$와 $t$의 **당김**(pullback)인 것은 정확히 다음 두 조건이 성립할 때이다.

- $s \circ p_1 = t \circ p_2$이다.
- 모든 대상 $A$와 $s \circ f_1 = t \circ f_2$인 모든 $f_1 \in \mathscr{A}(A, X)$, $f_2 \in \mathscr{A}(A, Y)$에 대하여 $p_1 \circ h = f_1$이고 $p_2 \circ h = f_2$인 $h \in \mathscr{A}(A, P)$가 정확히 하나 있다.

이 $h$를 $(f_1, f_2)$가 $(P, p_1, p_2)$를 **거쳐 나뉘는 사상**이라 한다. $(P, p_1, p_2)$가 $s$와 $t$의 당김일 때 네 사상 $s$, $t$, $p_1$, $p_2$를 **당김 네모**(pullback square)라 부른다.

**당김 모양.** $\{1, 2, 3\}$ 위의 관계 $\{(1, 1), (2, 2), (3, 3), (1, 3), (2, 3)\}$을 $\preceq$로 쓰고, 이것이 정하는 범주 $\mathscr{C}_{\preceq}$를 $\mathsf{P}$로 쓴다.

다음이 성립한다.

1. (나뉘는 사상의 계산) $(P, p_1, p_2)$가 $s$와 $t$의 당김이고 $h, h' \in \mathscr{A}(A, P)$가 $p_1 \circ h = p_1 \circ h'$, $p_2 \circ h = p_2 \circ h'$을 만족하면 $h = h'$이다.
2. (유일성과 옮기기) $(P, p_1, p_2)$와 $(Q, q_1, q_2)$가 둘 다 $s$와 $t$의 당김이면 $p_1 \circ u = q_1$, $p_2 \circ u = q_2$인 $u \in \mathscr{A}(Q, P)$는 하나뿐이고 동형사상이다. $(P, p_1, p_2)$가 $s$와 $t$의 당김이고 $u \in \mathscr{A}(Q, P)$가 동형사상이면 $(Q, p_1 \circ u, p_2 \circ u)$도 $s$와 $t$의 당김이다.
3. (당김 모양의 극한) $\preceq$는 준순서이고 $\mathsf{P}$는 범주이다. $D^{\mathsf{P}}_{s, t}(1) = X$, $D^{\mathsf{P}}_{s, t}(2) = Y$, $D^{\mathsf{P}}_{s, t}(3) = Z$, $D^{\mathsf{P}}_{s, t}(1, 3) = s$, $D^{\mathsf{P}}_{s, t}(2, 3) = t$이고 $k = 1, 2, 3$에서 $D^{\mathsf{P}}_{s, t}(k, k) = 1_{D^{\mathsf{P}}_{s, t}(k)}$로 정한 $D^{\mathsf{P}}_{s, t}$는 함자 $\mathsf{P} \to \mathscr{A}$이고, 모든 함자 $D : \mathsf{P} \to \mathscr{A}$는 $D = D^{\mathsf{P}}_{D(1, 3), D(2, 3)}$이다.
   - (i) $(A, f)$가 $D^{\mathsf{P}}_{s, t}$ 위의 뿔인 것은 정확히 $s \circ f_1 = t \circ f_2$이고 $f_3 = s \circ f_1$일 때이다.
   - (ii) $(P, p)$가 $D^{\mathsf{P}}_{s, t}$의 극한인 것은 정확히 $(P, p_1, p_2)$가 $s$와 $t$의 당김이고 $p_3 = s \circ p_1$일 때이다. 따라서 $s$와 $t$의 당김이 있는 것은 정확히 $D^{\mathsf{P}}_{s, t}$의 극한이 있을 때이다.
4. (끝 대상 위의 당김) $Z$가 $\mathscr{A}$의 끝 대상이면, $(P, p_1, p_2)$가 $s$와 $t$의 당김인 것은 정확히 $(P, p_1, p_2)$가 $X$와 $Y$의 곱일 때이다.
5. (집합) $\mathfrak{U}$가 집합이고 $X, Y, Z \subseteq \mathfrak{U}$이며 $s : X \to Z$, $t : Y \to Z$가 함수라 하자.
   $$
   \begin{aligned}
   P = \{\, &(x, y) \in X \times Y : \\
   &s(x) = t(y) \,\}
   \end{aligned}
   $$
   로 두고, $q_1 : P \to X$, $q_2 : P \to Y$를 $q_1(x, y) = x$, $q_2(x, y) = y$로 정한다.
   - (i) $s \circ q_1 = t \circ q_2$이다. $A$가 집합이고 $g_1 : A \to X$, $g_2 : A \to Y$가 $s \circ g_1 = t \circ g_2$인 함수이면, $q_1 \circ k = g_1$이고 $q_2 \circ k = g_2$인 함수 $k : A \to P$가 정확히 하나 있고, 그것은 $k(a) = (g_1(a), g_2(a))$이다.
   - (ii) $P \subseteq \mathfrak{U}$이면 $(P, (P, X, q_1), (P, Y, q_2))$는 $\mathbf{Set}_{\mathfrak{U}}$에서 $(X, Z, s)$와 $(Y, Z, t)$의 당김이다.
6. (역상) $\mathfrak{U}$가 집합이고 $X, Y \subseteq \mathfrak{U}$이며 $f : X \to Y$가 함수이고 $Y' \subseteq Y$라 하자. $i : f^{-1}(Y') \to X$와 $j : Y' \to Y$를 포함함수로, $f' : f^{-1}(Y') \to Y'$을 $f'(x) = f(x)$로 정한다.
   - (i) $f \circ i = j \circ f'$이다. $A$가 집합이고 $g : A \to X$, $h : A \to Y'$이 $f \circ g = j \circ h$인 함수이면, $i \circ k = g$이고 $f' \circ k = h$인 함수 $k : A \to f^{-1}(Y')$이 정확히 하나 있고, 그것은 집합으로서 $g$와 같다.
   - (ii) 대상 $f^{-1}(Y')$과 두 사상 $(f^{-1}(Y'), X, i)$, $(f^{-1}(Y'), Y', f')$의 세쌍은 $\mathbf{Set}_{\mathfrak{U}}$에서 $(X, Y, f)$와 $(Y', Y, j)$의 당김이다.
:::

:::english
Hom-sets, isomorphisms, terminal objects and products are as in the items on categories, isomorphisms, terminal objects and products; diagrams, cones and limits as in the item on cones and limits; $\mathscr{C}_{\preceq}$ as in the item on small categories; $\mathbf{Set}_{\mathfrak{U}}$ and triples as in the item on categories of structures. Let $s \in \mathscr{A}(X, Z)$ and $t \in \mathscr{A}(Y, Z)$.

**Pullbacks.** A triple $(P, p_1, p_2)$ with $p_1 \in \mathscr{A}(P, X)$, $p_2 \in \mathscr{A}(P, Y)$ is a **pullback** of $s$ and $t$ if $s \circ p_1 = t \circ p_2$ and, for every object $A$ and all $f_1$, $f_2$ with $s \circ f_1 = t \circ f_2$, there is exactly one $h$ with $p_1 \circ h = f_1$ and $p_2 \circ h = f_2$. The four morphisms form a **pullback square**.

**The pullback shape.** $\mathsf{P}$ is the category $\mathscr{C}_{\preceq}$ of the relation $\preceq = \{(1, 1), (2, 2), (3, 3), (1, 3), (2, 3)\}$ on $\{1, 2, 3\}$.

1. (Computing factorizations) If $p_1 \circ h = p_1 \circ h'$ and $p_2 \circ h = p_2 \circ h'$, then $h = h'$.
2. (Uniqueness and transport) Two pullbacks are related by exactly one compatible morphism, which is an isomorphism; composing a pullback with an isomorphism gives a pullback.
3. (Limits of pullback shape) $\preceq$ is a preorder; $D^{\mathsf{P}}_{s, t}$ sending $1, 2, 3$ to $X, Y, Z$, $(1, 3)$ to $s$, $(2, 3)$ to $t$ and identities to identities is a functor $\mathsf{P} \to \mathscr{A}$, and every such functor has this form. (i) $(A, f)$ is a cone exactly when $s \circ f_1 = t \circ f_2$ and $f_3 = s \circ f_1$. (ii) $(P, p)$ is a limit exactly when $(P, p_1, p_2)$ is a pullback and $p_3 = s \circ p_1$.
4. (Pullbacks over a terminal object) If $Z$ is terminal, pullbacks of $s$ and $t$ are exactly products of $X$ and $Y$.
5. (Sets) For $X, Y, Z \subseteq \mathfrak{U}$ and functions $s$, $t$, let $P = \{(x, y) \in X \times Y : s(x) = t(y)\}$ with $q_1(x, y) = x$, $q_2(x, y) = y$. (i) $s \circ q_1 = t \circ q_2$, and for every set $A$ and functions $g_1$, $g_2$ with $s \circ g_1 = t \circ g_2$, $k(a) = (g_1(a), g_2(a))$ is the unique $k : A \to P$ with $q_1 \circ k = g_1$, $q_2 \circ k = g_2$. (ii) If $P \subseteq \mathfrak{U}$, then $(P, (P, X, q_1), (P, Y, q_2))$ is a pullback in $\mathbf{Set}_{\mathfrak{U}}$.
6. (Inverse images) For $X, Y \subseteq \mathfrak{U}$, a function $f : X \to Y$ and $Y' \subseteq Y$, with inclusions $i$, $j$ and $f'(x) = f(x)$: (i) $f \circ i = j \circ f'$, and for every set $A$ and functions $g : A \to X$, $h : A \to Y'$ with $f \circ g = j \circ h$, there is exactly one $k$ with $i \circ k = g$ and $f' \circ k = h$, namely $g$ itself. (ii) The object $f^{-1}(Y')$ with the morphisms $(f^{-1}(Y'), X, i)$ and $(f^{-1}(Y'), Y', f')$ is a pullback of $(X, Y, f)$ and $(Y', Y, j)$ in $\mathbf{Set}_{\mathfrak{U}}$.
:::

## 직관

곱 $X \times Y$는 $X$의 원소와 $Y$의 원소를 아무렇게나 짝지은 것이고, 당김은 "같은 곳에 떨어지는" 것끼리만 짝지은 것입니다. 집합에서 $s$와 $t$가 $X$와 $Y$의 원소에 $Z$의 꼬리표를 붙인다고 보면, 당김 $P$는 꼬리표가 같은 순서쌍 $(x, y)$를 모은 것입니다((5)). 꼬리표가 모두 같으면, 곧 $Z$의 원소가 하나뿐이면 조건이 없어져 곱이 됩니다((4)).

이름은 역상에서 왔습니다. 함수 $f : X \to Y$와 $Y$의 부분집합 $Y'$이 있으면, $Y'$을 $f$를 따라 $X$로 "당겨 온" 것이 역상 $f^{-1}(Y')$이고, 이것이 $f$와 포함함수 $Y' \to Y$의 당김입니다((6)). 같은 길로 두 부분집합의 교집합도 두 포함함수의 당김입니다.

당김도 극한의 한 경우입니다. 모양 $\mathsf{P}$의 도식은 $X \to Z \leftarrow Y$ 꼴의 그림이고, 그 위의 뿔은 $Z$로 가는 사상까지 셋이지만 그것은 $s \circ f_1$로 정해지므로 결국 $s \circ f_1 = t \circ f_2$인 쌍과 같습니다((3)). 그래서 유일성은 [[cone-and-limit|도식·뿔·극한]]에서 옮겨 옵니다.

:::remark[(1)–(4)의 증명]
(1) $f_1 = p_1 \circ h$, $f_2 = p_2 \circ h$로 두면 $s \circ f_1 = (s \circ p_1) \circ h = (t \circ p_2) \circ h = t \circ f_2$이고, $h$와 $h'$은 둘 다 $(f_1, f_2)$가 거쳐 나뉘는 사상이므로 같다.

(3) $\preceq$는 $(k, k)$를 모두 품으므로 반사적이고, $(a, b), (b, c) \in \preceq$이면 $a = b$이거나 $b = c$이므로 $(a, c)$는 $(b, c)$나 $(a, b)$와 같아 $\preceq$에 속한다. 따라서 [[preorder|준순서]]이고 [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (1)에 의해 $\mathsf{P}$는 범주이다. 그 사상은 다섯 순서쌍이고, 합성할 수 있는 쌍 $((b, c), (a, b))$에서 $a = b$이거나 $b = c$이므로 한쪽이 항등사상이다. $D^{\mathsf{P}}_{s, t}$의 (F1)은 $s \in \mathscr{A}(X, Z)$, $t \in \mathscr{A}(Y, Z)$에서, (F3)은 정의에서, (F2)는 한쪽이 항등사상으로 가므로 항등법칙에서 나온다. 함자 $D$는 (F3)에 의해 $(k, k)$를 $1_{D(k)}$로 보내고 (F1)에 의해 $D(1, 3) \in \mathscr{A}(D(1), D(3))$, $D(2, 3) \in \mathscr{A}(D(2), D(3))$이므로 [[functor|함자]]의 (2)에 의해 $D = D^{\mathsf{P}}_{D(1, 3), D(2, 3)}$이다.

(i) (K2)를 항등사상이 아닌 두 사상 $(1, 3)$, $(2, 3)$에 쓰면 $s \circ f_1 = f_3$, $t \circ f_2 = f_3$이고, 항등사상에서는 늘 성립한다. 이 둘은 "$s \circ f_1 = t \circ f_2$이고 $f_3 = s \circ f_1$"과 같다.

(ii) $(P, p)$가 뿔이라 하자. (i)에 의해 꼭짓점이 $A$인 뿔과 $s \circ f_1 = t \circ f_2$인 쌍 $(f_1, f_2)$는 서로를 정하고, $p_1 \circ h = f_1$이면 $p_3 \circ h = s \circ p_1 \circ h = s \circ f_1 = f_3$이다. 따라서 "모든 $k$에서 $p_k \circ h = f_k$"는 "$p_1 \circ h = f_1$이고 $p_2 \circ h = f_2$"와 같고, 극한의 조건은 당김의 조건과 같다.

(2) (3)의 (ii)에 의해 두 당김은 $p_3 = s \circ p_1$, $q_3 = s \circ q_1$로 둔 $D^{\mathsf{P}}_{s, t}$의 극한이다. [[cone-and-limit|도식·뿔·극한]]의 (4)와 (5)를 쓰고 (3)의 (ii)로 돌아온다. $p_1 \circ u = q_1$이면 $p_3 \circ u = s \circ q_1 = q_3$이므로 (4)의 조건은 $p_1 \circ u = q_1$, $p_2 \circ u = q_2$와 같다.

(4) $Z$가 끝 대상이면 $\mathscr{A}(A, Z)$의 원소는 하나뿐이므로 모든 $f_1 \in \mathscr{A}(A, X)$, $f_2 \in \mathscr{A}(A, Y)$에서 $s \circ f_1 = t \circ f_2$이다. 특히 $s \circ p_1 = t \circ p_2$도 늘 성립하므로, 당김의 두 조건은 곱의 조건과 글자 그대로 같다.
:::

:::remark[(5)와 (6)의 증명]
(5) (i) $(x, y) \in P$이면 $s(q_1(x, y)) = s(x) = t(y) = t(q_2(x, y))$이다. 모든 $a \in A$에서 $s(g_1(a)) = t(g_2(a))$이므로 $(g_1(a), g_2(a)) \in P$이고, $k$는 [[recursion-theorem|재귀 정리]]의 (1)에 의해 $A$에서 $P$로의 함수이며 $q_1 \circ k = g_1$, $q_2 \circ k = g_2$이다. $k' : A \to P$도 이 두 등식을 만족하면 $k'(a)$의 첫째 성분은 $q_1(k'(a)) = g_1(a)$, 둘째 성분은 $g_2(a)$이므로 [[cartesian-product|순서쌍과 곱집합]]에 의해 $k'(a) = k(a)$이다.

(ii) $P \subseteq \mathfrak{U}$이므로 $P$는 $\mathbf{Set}_{\mathfrak{U}}$의 대상이다. $\mathbf{Set}_{\mathfrak{U}}$의 사상의 합성은 함수의 합성에 정의역과 공역을 붙인 것이므로, $\mathbf{Set}_{\mathfrak{U}}$의 사상 $(A, X, g_1)$, $(A, Y, g_2)$에 대한 당김의 조건은 (i)의 조건이 되고 $(A, P, k)$가 거쳐 나뉘는 사상이다.

(6) (i) $x \in f^{-1}(Y')$이면 $f(i(x)) = f(x) = j(f'(x))$이다. $f \circ g = j \circ h$이면 모든 $a$에서 $f(g(a)) = h(a) \in Y'$이므로 $g(a) \in f^{-1}(Y')$이고, 집합 $g$는 $A$에서 $f^{-1}(Y')$로의 함수 $k$이기도 하다([[function|함수]]의 "공역은 선언하기 나름이다"). 그러면 $i \circ k = g$이고 $f'(k(a)) = f(g(a)) = h(a)$이다. $i \circ k' = g$이면 모든 $a$에서 $k'(a) = i(k'(a)) = g(a)$이므로 $k' = k$이다. (ii) $f^{-1}(Y') \subseteq X \subseteq \mathfrak{U}$, $Y' \subseteq Y \subseteq \mathfrak{U}$이므로 모두 $\mathbf{Set}_{\mathfrak{U}}$의 대상과 사상이고, (5)의 (ii)와 같은 길로 (i)에서 나온다.
:::

## 예시와 반례

:::example[두 부분집합의 교집합]
$Z \subseteq \mathfrak{U}$이고 $X, Y \subseteq Z$이며 $s : X \to Z$, $t : Y \to Z$가 포함함수라 합시다. $f = s$, $Y' = Y$로 (6)을 쓰면 $s^{-1}(Y) = \{x \in X : x \in Y\} = X \cap Y$이므로, $X \cap Y$와 두 포함함수 $X \cap Y \to X$, $X \cap Y \to Y$가 $\mathbf{Set}_{\mathfrak{U}}$에서 $s$와 $t$의 당김입니다. (6)의 $f'$은 $f'(x) = s(x) = x$이므로 포함함수입니다. 한편 (5)의 집합은 $\{(x, y) \in X \times Y : x = y\} = \{(x, x) : x \in X \cap Y\}$이고 $X \cap Y$와는 다른 집합입니다. 둘 다 $\mathbf{Set}_{\mathfrak{U}}$의 대상이면 (2)에 의해 $x$를 $(x, x)$로 보내는 함수가 둘 사이의 동형사상을 줍니다.
:::

:::counterexample[끝 대상 위의 당김이 없는 경우]
$\mathfrak{U} = \{0, 1\}$이라 합시다. [[initial-and-terminal-objects|시작 대상과 끝 대상]]의 (5)의 (ii)에 의해 $\{0\}$은 $\mathbf{Set}_{\mathfrak{U}}$의 끝 대상이고, $s = t$를 $\{0, 1\}$에서 $\{0\}$으로 가는 하나뿐인 사상이라 하면 (4)에 의해 $s$와 $t$의 당김은 정확히 $\{0, 1\}$과 $\{0, 1\}$의 곱입니다. [[products-in-categories-of-structures|집합·군·위상공간·가군의 범주에서의 곱]]의 (6)에 의해 그런 곱이 없으므로 $s$와 $t$의 당김도 없습니다. (5)의 집합 $P$는 원소가 넷인 $\{0, 1\} \times \{0, 1\}$이므로, 원소가 둘인 $\mathfrak{U}$의 부분집합일 수 없습니다. 반면 (6)의 역상은 늘 $X$의 부분집합이므로 이런 일이 생기지 않습니다.
:::

## 확인 질문

:::check[s 가 항등사상 1_Z 이면 s 와 t 의 당김은 무엇인가?]
$X = Z$, $s = 1_Z$라 하면 $(Y, t, 1_Y)$가 당김입니다. $1_Z \circ t = t \circ 1_Y$이고, $1_Z \circ f_1 = t \circ f_2$인 쌍이 주어지면 $f_1 = t \circ f_2$이므로 $t \circ h = f_1$, $1_Y \circ h = f_2$인 $h$는 $f_2$ 하나뿐입니다. 집합에서는 (5)의 집합이 $\{(z, y) \in Z \times Y : z = t(y)\}$이고, $y$를 $(t(y), y)$로 보내는 함수가 $Y$에서 이 집합으로의 전단사입니다.
:::

:::check[Set_𝔘 에서 X 가 공집합이면 당김은 무엇인가?]
(5)에서 $X = \emptyset$이면 $P = \emptyset \times Y$의 부분집합이므로 $P = \emptyset$이고, $\emptyset \subseteq \mathfrak{U}$이므로 (5)의 (ii)에 의해 $(\emptyset, (\emptyset, \emptyset, \emptyset), (\emptyset, Y, \emptyset))$가 당김입니다. 실제로 $A$에서 $\emptyset$으로 가는 함수가 있는 것은 $A = \emptyset$일 때뿐이고, 그때 $A$에서 $P$로의 함수도 $\emptyset$ 하나뿐입니다.
:::
