---
title: 다이어그램의 군
title_en: The Group of a Link Diagram
aliases: [매듭군, 연환의 군, 다이어그램의 매듭군, 비르팅거 표시, 다이어그램의 호, knot group, link group, Wirtinger presentation, group of a Gauss diagram, arc of a diagram]
kind: theorem
field: low-dimensional-topology
msc: ["57K10", "20F05"]
level: undergrad
summary: 다이어그램의 변마다 생성원을 하나 두고 교차점마다 관계를 둘 두어 군을 정한다. 이 군에서 다른 군으로 가는 준동형은 다이어그램을 그 군의 원소로 칠하는 색칠과 하나씩 대응한다. 변을 호로 묶으면 교차점마다 관계 하나인 표시를 얻는다.
requires: [set, function, function-composition, injective-surjective-bijective, inverse-function, group, group-homomorphism, group-isomorphism, homomorphism-kernel-and-image, subgroup-generated-by-a-subset, number-groups, conjugacy-class, free-group, rank-of-a-free-group, group-presentation, free-product-of-groups, normal-form-in-free-products, orbits-of-a-permutation, number-of-elements-is-unique, disjoint-union-count, link-diagram, link-diagram-examples, components-and-moves, disjoint-union-of-diagrams, quandle, quandle-coloring]
proof: full
sources:
  - ref: goussarov-polyak-viro-virtual-knots
    loc: "1.4, p. 5"
    checked: original
    note: "출처는 가우스 다이어그램의 원을 화살의 머리에서만 끊은 호마다 생성원을 하나씩 두고, 부호가 ε 이고 꼬리가 호 a 에 놓이며 머리가 b 의 끝이자 c 의 처음인 화살마다 관계 c = a^{-ε}ba^{ε} 를 주어 'the group of the Gauss diagram' 을 정한다. (3)의 (iii)이 이 표시이다. 이 항목은 변마다 생성원을 두는 표시로 정의하고, 호마다 두는 표시가 같은 군을 준다는 것을 증명한다. 출처는 고전적인 매듭의 군이 여공간의 기본군으로 정의되며 이 구성은 그것을 형식적으로 넓힌 것이라고 말한다."
  - ref: przytycki-3-coloring
    loc: "Definition 3.7과 Fig. 3.1, Lemma 3.8, Theorem 3.9, pp. 17–18"
    checked: original
    note: "출처는 다이어그램의 호마다 생성원을 두고, 위 가닥이 x_i 이고 아래 가닥이 x_j, x_k 인 교차점마다 양이면 x_i^{-1}x_j^{-1}x_ix_k, 음이면 x_ix_jx_i^{-1}x_k^{-1} 을 관계로 하는 군 Π_D 를 정한다. 뒤의 식은 x_k = x_ix_jx_i^{-1} 이고, 그림에서 x_j 가 들어오는 가닥, x_k 가 나가는 가닥이므로 이 항목의 음의 교차점의 관계와 같다. 앞의 식은 적힌 그대로는 x_k = x_i^{-1}x_jx_i 이고 양의 교차점의 관계와 같다. Theorem 3.9 는 이 군이 연환의 여공간의 기본군이라는 것으로, 출처는 증명을 다른 문헌에 맡긴다. 이 항목은 그 정리를 쓰지 않는다."
  - ref: mustapha-torus-knot-group
    loc: "Theorem 3.3.2, p. 27과 그 증명, pp. 27–30"
    checked: original
    note: "출처는 비르팅거 표시, 곧 매듭의 여공간의 기본군이 호마다 생성원 하나, 교차점마다 a_ia_j = a_ka_i 꼴의 관계 하나로 된 표시를 갖는다는 것을 공간에서 증명한다. 이 항목은 여공간과 기본군을 정의하지 않고, 표시를 군의 정의로 삼는다."
  - ref: boden-virtual-knot-groups
    loc: "2절의 첫 문단들과 Figure 5, pp. 5–6"
    checked: original
    note: "출처는 가상 매듭의 군을 관계 a_{i+1} = a_j^{ε_i}a_ia_j^{-ε_i} 로 정한다. 이 항목의 식과 켤레의 방향이 반대이다. 모든 생성원을 그 역원으로 바꾸면 이 항목의 식이 된다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$D = (C, \varepsilon, \nu, k)$가 [[link-diagram|연환 다이어그램]]이라 하자. 통과 $c_o$, $c_u$, 교차점의 부호 $\varepsilon_c$, 변의 집합 $E_D$, 성분은 그 항목의 것이고, 통과 $q$로 들어오는 변은 $\nu^{-1}(q)$, 나가는 변은 $q$이다. $\operatorname{Comp}(D)$는 [[components-and-moves|성분은 움직임으로 옮겨진다]]의 것이다. 표시 $\langle S \mid R \rangle$과 류 $\overline{g}$, 관계 "$u = v$"는 [[group-presentation|생성원과 관계로 정한 군]]의 것이다. $\operatorname{Conj}(G)$는 [[quandle|퀀들]], $\operatorname{QC}_Q(D)$는 [[quandle-coloring|퀀들 색칠]]의 것이다. 이 강의에서는 [[free-group|자유군]]의 항등원을 $\varepsilon$ 대신 $e$로 쓰고, $\varepsilon_c$는 언제나 교차점의 부호이다.

**다이어그램의 군.** 변 $p \in E_D$에 해당하는 자유군 $F(E_D)$의 원소 $\kappa_{E_D}(p)$를 $x_p$로 쓴다. $R_D$를 교차점 $c \in C$마다 다음 두 관계를 모은 집합이라 하자.

- (위 가닥) $x_{\nu^{-1}(c_o)} = x_{c_o}$
- (아래 가닥) $x_{c_u} = x_{c_o}^{-\varepsilon_c}\, x_{\nu^{-1}(c_u)}\, x_{c_o}^{\varepsilon_c}$

군
$$
\operatorname{KG}(D) = \langle E_D \mid R_D \rangle
$$
를 $D$의 **군**(group of $D$)이라 하고, $D$가 매듭 다이어그램이면 $D$의 **매듭군**(knot group)이라고도 한다. 변 $p$에 $\overline{x_p}$를 정하는 함수를 $\xi_D : E_D \to \operatorname{KG}(D)$로 쓴다.

**호.** $p \in E_D$라 하자. $p$가 통과이고 $p, \nu^{-1}(p), \nu^{-2}(p), \dots$ 가운데 아래 통과가 있으면 그 첫째 것을 $\operatorname{st}(p)$라 하고, 그렇지 않으면 $p$가 있는 성분을 $\operatorname{st}(p)$라 한다. $\operatorname{st}(p) = \operatorname{st}(q)$일 때 두 변 $p$, $q$가 같은 **호**(arc)에 있다고 한다. 곧 호는 $\operatorname{st}$의 값이 같은 변을 모두 모은 집합이다. 호 전체의 집합을 $\operatorname{Arc}(D)$로, 변 $p$가 든 호를 $\mathsf{a}(p)$로 쓴다.

다음이 성립한다. $G$는 [[group|군]]이다.

1. (보편 성질) $\xi_D$는 $D$의 $\operatorname{Conj}(\operatorname{KG}(D))$-색칠이다. 준동형 $f : \operatorname{KG}(D) \to G$에 $f \circ \xi_D$를 대응시키는 함수는 준동형 $\operatorname{KG}(D) \to G$ 전체의 집합에서 $\operatorname{QC}_{\operatorname{Conj}(G)}(D)$로의 [[injective-surjective-bijective|전단사]]이다.
2. (판정) $N$이 군이고 $v \in \operatorname{QC}_{\operatorname{Conj}(N)}(D)$라 하자. 모든 군 $G$와 모든 $\lambda \in \operatorname{QC}_{\operatorname{Conj}(G)}(D)$에 대하여 $g \circ v = \lambda$인 준동형 $g : N \to G$가 꼭 하나씩 있으면, $\psi \circ \xi_D = v$인 준동형 $\psi : \operatorname{KG}(D) \to N$은 하나뿐이고 [[group-isomorphism|동형사상]]이다.
3. (호마다 생성원 하나)
   - (i) $X$가 집합이고 $\lambda : E_D \to X$가 함수라 하자. 모든 $c \in C$에서 $\lambda(\nu^{-1}(c_o)) = \lambda(c_o)$인 것은 정확히 $\lambda$가 호마다 한 값을 가질 때이다.
   - (ii) 아래 통과를 하나도 갖지 않는 성분의 수를 $\ell_0$이라 하면(교차점 없는 원도 센다) $|\operatorname{Arc}(D)| = |C| + \ell_0$이다.
   - (iii) $a \in \operatorname{Arc}(D)$에 해당하는 $F(\operatorname{Arc}(D))$의 원소를 $x_a$로 쓰고, 교차점 $c$마다 관계
     $$
     x_{\mathsf{a}(c_u)} = x_{\mathsf{a}(c_o)}^{-\varepsilon_c}\, x_{\mathsf{a}(\nu^{-1}(c_u))}\, x_{\mathsf{a}(c_o)}^{\varepsilon_c}
     $$
     하나를 모은 집합을 $R'_D$라 하자. 모든 변 $p$에서 $\xi_D(p)$를 $\overline{x_{\mathsf{a}(p)}}$로 보내는 동형사상 $\operatorname{KG}(D) \to \langle \operatorname{Arc}(D) \mid R'_D \rangle$이 꼭 하나 있다.
4. (같은 성분의 변) 변 $p$와 $q$가 같은 성분에 있으면 $\xi_D(p)$와 $\xi_D(q)$는 $\operatorname{KG}(D)$에서 [[conjugacy-class|켤레]]이다.
5. (교차점이 없을 때) $C = \emptyset$이면 $\operatorname{KG}(D)$는 [[rank-of-a-free-group|랭크]]가 $k$인 자유군이다. $\bigcirc$의 하나뿐인 변을 $1$로 보내는 동형사상 $\operatorname{KG}(\bigcirc) \to \mathbb{Z}$가 있다.
6. (서로소인 합) $D'$이 $D$와 교차점의 집합이 서로소인 다이어그램이고, $D \sqcup D'$과 $\iota : E_{D'} \to E_{D \sqcup D'}$이 [[disjoint-union-of-diagrams|다이어그램의 서로소인 합]]의 것이라 하자. $A = \operatorname{KG}(D)$, $B = \operatorname{KG}(D')$으로 두면, $p \in E_D$에서 $\xi_{D \sqcup D'}(p)$를 $j_A(\xi_D(p))$로, $q \in E_{D'}$에서 $\xi_{D \sqcup D'}(\iota(q))$를 $j_B(\xi_{D'}(q))$로 보내는 동형사상
   $$
   \operatorname{KG}(D \sqcup D') \to A \amalg B
   $$
   가 꼭 하나 있다. 오른쪽은 [[free-product-of-groups|자유곱]]이고 $j_A$, $j_B$는 딸린 준동형이다.
7. (표시 읽기) $S$가 집합이고 $R \subseteq F(S)$이며 $u : S \to E_D$가 함수라 하자. 모든 군 $G$에서, $\lambda$에 $\lambda \circ u$를 대응시키는 함수가 $\operatorname{QC}_{\operatorname{Conj}(G)}(D)$에서 $R$의 관계를 지키는 함수 $S \to G$ 전체의 집합으로의 전단사라 하자. 그러면 모든 $s \in S$에서 $\overline{s}$를 $\xi_D(u(s))$로 보내는 동형사상 $\langle S \mid R \rangle \to \operatorname{KG}(D)$가 꼭 하나 있다.
:::

:::english
Let $D = (C, \varepsilon, \nu, k)$ be a link diagram. The passages $c_o$, $c_u$, the sign $\varepsilon_c$ of a crossing, the set of edges $E_D$ and the components are as in that entry; the edge entering a passage $q$ is $\nu^{-1}(q)$ and the edge leaving it is $q$. $\operatorname{Comp}(D)$ is as in the entry on components and moves. The presentation $\langle S \mid R \rangle$, the class $\overline{g}$ and a relation "$u = v$" are as in the entry on groups given by generators and relations. $\operatorname{Conj}(G)$ is as in the entry on quandles and $\operatorname{QC}_Q(D)$ as in the entry on quandle colorings. In this course the identity of a free group is written $e$ instead of $\varepsilon$, and $\varepsilon_c$ is always the sign of a crossing.

**The group of a diagram.** For an edge $p \in E_D$ write $x_p$ for the element $\kappa_{E_D}(p)$ of the free group $F(E_D)$. Let $R_D$ be the set collecting, for each crossing $c \in C$, the following two relations.

- (over strand) $x_{\nu^{-1}(c_o)} = x_{c_o}$
- (under strand) $x_{c_u} = x_{c_o}^{-\varepsilon_c}\, x_{\nu^{-1}(c_u)}\, x_{c_o}^{\varepsilon_c}$

The group
$$
\operatorname{KG}(D) = \langle E_D \mid R_D \rangle
$$
is called the **group of $D$**, and also the **knot group** of $D$ if $D$ is a knot diagram. We write $\xi_D : E_D \to \operatorname{KG}(D)$ for the function assigning $\overline{x_p}$ to the edge $p$.

**Arcs.** Let $p \in E_D$. If $p$ is a passage and there is an under passage among $p, \nu^{-1}(p), \nu^{-2}(p), \dots$, let $\operatorname{st}(p)$ be the first of them; otherwise let $\operatorname{st}(p)$ be the component containing $p$. Two edges $p$, $q$ are said to lie in the same **arc** when $\operatorname{st}(p) = \operatorname{st}(q)$. That is, an arc is the set of all edges with a common value of $\operatorname{st}$. We write $\operatorname{Arc}(D)$ for the set of all arcs and $\mathsf{a}(p)$ for the arc containing the edge $p$.

The following hold. $G$ is a group.

1. (Universal property) $\xi_D$ is a $\operatorname{Conj}(\operatorname{KG}(D))$-coloring of $D$. Assigning $f \circ \xi_D$ to a homomorphism $f : \operatorname{KG}(D) \to G$ is a bijection from the set of all homomorphisms $\operatorname{KG}(D) \to G$ to $\operatorname{QC}_{\operatorname{Conj}(G)}(D)$.
2. (Test) Let $N$ be a group and $v \in \operatorname{QC}_{\operatorname{Conj}(N)}(D)$. If for every group $G$ and every $\lambda \in \operatorname{QC}_{\operatorname{Conj}(G)}(D)$ there is exactly one homomorphism $g : N \to G$ with $g \circ v = \lambda$, then there is only one homomorphism $\psi : \operatorname{KG}(D) \to N$ with $\psi \circ \xi_D = v$, and it is an isomorphism.
3. (One generator for each arc)
   - (i) Let $X$ be a set and $\lambda : E_D \to X$ a function. Then $\lambda(\nu^{-1}(c_o)) = \lambda(c_o)$ for every $c \in C$ if and only if $\lambda$ has one value on each arc.
   - (ii) If $\ell_0$ is the number of components having no under passage (circles without crossings included), then $|\operatorname{Arc}(D)| = |C| + \ell_0$.
   - (iii) Write $x_a$ for the element of $F(\operatorname{Arc}(D))$ corresponding to $a \in \operatorname{Arc}(D)$, and let $R'_D$ be the set collecting, for each crossing $c$, the one relation
     $$
     x_{\mathsf{a}(c_u)} = x_{\mathsf{a}(c_o)}^{-\varepsilon_c}\, x_{\mathsf{a}(\nu^{-1}(c_u))}\, x_{\mathsf{a}(c_o)}^{\varepsilon_c}.
     $$
     There is exactly one isomorphism $\operatorname{KG}(D) \to \langle \operatorname{Arc}(D) \mid R'_D \rangle$ sending $\xi_D(p)$ to $\overline{x_{\mathsf{a}(p)}}$ for every edge $p$.
4. (Edges in one component) If the edges $p$ and $q$ lie in the same component, then $\xi_D(p)$ and $\xi_D(q)$ are conjugate in $\operatorname{KG}(D)$.
5. (No crossings) If $C = \emptyset$, then $\operatorname{KG}(D)$ is a free group of rank $k$. There is an isomorphism $\operatorname{KG}(\bigcirc) \to \mathbb{Z}$ sending the only edge of $\bigcirc$ to $1$.
6. (Disjoint union) Let $D'$ be a diagram whose set of crossings is disjoint from that of $D$, and let $D \sqcup D'$ and $\iota : E_{D'} \to E_{D \sqcup D'}$ be as in the entry on disjoint unions of diagrams. Put $A = \operatorname{KG}(D)$ and $B = \operatorname{KG}(D')$. There is exactly one isomorphism
   $$
   \operatorname{KG}(D \sqcup D') \to A \amalg B
   $$
   sending $\xi_{D \sqcup D'}(p)$ to $j_A(\xi_D(p))$ for $p \in E_D$ and $\xi_{D \sqcup D'}(\iota(q))$ to $j_B(\xi_{D'}(q))$ for $q \in E_{D'}$. The right-hand side is the free product, and $j_A$, $j_B$ are the homomorphisms that come with it.
7. (Reading off a presentation) Let $S$ be a set, $R \subseteq F(S)$ and $u : S \to E_D$ a function. Suppose that for every group $G$ the function assigning $\lambda \circ u$ to $\lambda$ is a bijection from $\operatorname{QC}_{\operatorname{Conj}(G)}(D)$ to the set of all functions $S \to G$ respecting the relations of $R$. Then there is exactly one isomorphism $\langle S \mid R \rangle \to \operatorname{KG}(D)$ sending $\overline{s}$ to $\xi_D(u(s))$ for every $s \in S$.
:::

## 직관

앞 단원에서는 군을 먼저 고르고 그 원소로 다이어그램을 칠했습니다. 위로 지날 때는 색이 그대로이고, 아래로 지날 때는 색이 위 가닥의 색으로 켤레를 취한 것으로 바뀝니다. 이제 순서를 뒤집어 봅시다. 어떤 군으로 칠할지 정하지 않고, 변마다 문자를 하나씩 붙인 다음 색칠의 규칙이 요구하는 등식만 관계로 적습니다. 이렇게 만든 군에서는 문자를 그대로 색으로 쓴 것이 색칠이 됩니다. 규칙에 맞는 다른 색칠은 모두 이 색칠의 문자에 원소를 대입해 얻습니다. (1)은 바로 그 말입니다. 그래서 유한한 군마다 따로 세던 색칠이 군 하나에 모두 담깁니다.

변마다 문자를 두면 문자가 많습니다. 위로만 지나는 동안에는 색이 바뀌지 않으므로 그런 변들을 한 묶음으로 보면 됩니다. 이 묶음이 호입니다. 그림에서는 끊긴 곳에서 끊긴 곳까지 이어진 한 획입니다. 호는 아래 통과에서 시작하므로 그 시작점으로 이름을 붙일 수 있고, 한 번도 아래로 지나지 않는 성분은 통째로 호 하나가 됩니다. 손으로 셈할 때는 (3)의 (iii)을 쓰거나, 호의 색 몇 개로 나머지 색을 모두 적은 다음 (7)로 표시를 읽어 냅니다.

출처들은 이 표시를 비르팅거 표시라 부르고, 평면에 그린 매듭에서는 이 군이 공간에서 매듭을 뺀 나머지의 기본군이라는 정리를 말합니다. 이 강의는 공간의 매듭을 정의하지 않으므로 그 정리를 증명하지도, 쓰지도 않습니다. 여기서 군은 다이어그램이라는 자료에서 바로 정한 것입니다.

## 증명

:::idea
표시에서 나가는 준동형은 관계를 지키는 함수와 같다. 그 관계를 색칠의 조건으로 적었으므로 (1)이 나온다. 나머지 동형은 모두 (1)의 성질을 갖는 군이 동형을 빼고 하나라는 (2)로 얻는다.
:::

:::hint
(2)에서는 $\operatorname{KG}(D)$에서 $N$으로, $N$에서 $\operatorname{KG}(D)$로 가는 준동형을 하나씩 얻은 다음, 이어서 한 것이 항등함수와 같은 등식을 만족하는지 보세요.
:::

:::hint
(3)의 (i)에서는 변 $p$에서 $\operatorname{st}(p)$까지 거꾸로 걸어가 보세요. 가는 길에 있는 통과는 모두 위 통과입니다.
:::

:::proof
**(1)** 퀀들 색칠의 6에 의해, 함수 $\lambda : E_D \to G$가 $\operatorname{Conj}(G)$-색칠인 것은 정확히 모든 $c \in C$에서
$$
\begin{aligned}
&\lambda(\nu^{-1}(c_o)) = \lambda(c_o), \\
&\lambda(c_u) \\
&\ = \lambda(c_o)^{-\varepsilon_c}\, \lambda(\nu^{-1}(c_u))\, \lambda(c_o)^{\varepsilon_c}
\end{aligned}
$$
일 때이다. 이것은 $\lambda$가 $R_D$의 관계를 지킨다는 말이다. 생성원과 관계로 정한 군의 4에 의해, 준동형 $f : \operatorname{KG}(D) \to G$에 $p$에서의 값이 $f(\overline{x_p}) = f(\xi_D(p))$인 함수를 대응시키는 것은 준동형 전체의 집합에서 $R_D$의 관계를 지키는 함수 전체의 집합으로의 전단사이다. 따라서 둘째 문장이 성립한다. $G = \operatorname{KG}(D)$이고 $f$가 항등함수이면 $f \circ \xi_D = \xi_D$이므로 첫째 문장이 성립한다.

**(2)** (1)에 의해 $\psi \circ \xi_D = v$인 준동형 $\psi$가 꼭 하나 있다. $v$의 가정에 $G = \operatorname{KG}(D)$, $\lambda = \xi_D$를 쓰면 $g \circ v = \xi_D$인 준동형 $g : N \to \operatorname{KG}(D)$가 있다. $g \circ \psi \circ \xi_D = g \circ v = \xi_D$이고 항등함수도 같은 등식을 만족하므로, (1)의 단사성에 의해 $g \circ \psi$는 항등함수이다. $\psi \circ g \circ v = \psi \circ \xi_D = v$이고 $N$의 항등함수도 같은 등식을 만족하므로, $v$의 가정의 유일성에 의해 $\psi \circ g$도 항등함수이다. 따라서 $\psi$는 전단사인 준동형, 곧 동형사상이다.

**(3)** (i) $\operatorname{st}(c_o) = \operatorname{st}(\nu^{-1}(c_o))$임을 먼저 보자. $c_o$는 아래 통과가 아니다. 따라서 $c_o, \nu^{-1}(c_o), \dots$ 에 아래 통과가 있으면 그 첫째 것은 $\nu^{-1}(c_o), \nu^{-2}(c_o), \dots$ 의 첫째 것이다. 없으면 두 값은 모두 두 통과가 있는 하나의 성분이다. 그러므로 $\lambda$가 호마다 한 값을 가지면 $\lambda(\nu^{-1}(c_o)) = \lambda(c_o)$이다.

거꾸로 모든 $c$에서 $\lambda(\nu^{-1}(c_o)) = \lambda(c_o)$라 하자. 통과 $p$에 대하여 $\operatorname{st}(p)$가 아래 통과 $\nu^{-m}(p)$이면($m \ge 0$), $0 \le i < m$에서 $\nu^{-i}(p)$는 위 통과이므로 $\lambda(\nu^{-i-1}(p)) = \lambda(\nu^{-i}(p))$이고, 따라서 $\lambda(p) = \lambda(\operatorname{st}(p))$이다. $\operatorname{st}(p)$가 $\nu$의 [[orbits-of-a-permutation|궤도]]이면 그 궤도의 통과는 모두 위 통과이므로 $\lambda$는 그 궤도에서 한 값을 갖는다. $p = (i, w)$이면 $\operatorname{st}(p) = \{(i, w)\}$이고 이 호의 변은 $p$ 하나이다. 어느 경우에나 $\operatorname{st}$의 값이 같은 변에서 $\lambda$의 값이 같다.

(ii) 호는 $\operatorname{st}$의 값과 하나씩 대응하므로 $\operatorname{st}$의 값을 센다. 아래 통과 $c_u$에서는 $\operatorname{st}(c_u) = c_u$이므로 $|C|$개의 아래 통과가 모두 값으로 나온다. 값으로 나오는 성분은 아래 통과를 갖지 않는 성분이다. 거꾸로 성분이 아래 통과를 갖지 않으면 그 성분의 모든 변에서 $\operatorname{st}$의 값이 그 성분이다. 성분은 통과가 아니므로 두 종류의 값은 겹치지 않고, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]에 의해 모두 $|C| + \ell_0$개이다.

(iii) $N = \langle \operatorname{Arc}(D) \mid R'_D \rangle$, $v(p) = \overline{x_{\mathsf{a}(p)}}$로 두자. $v$는 호마다 한 값을 가지므로 (i)에 의해 (위 가닥)의 조건을 만족하고, $R'_D$의 관계에 의해 (아래 가닥)의 조건을 만족한다. 곧 $v$는 $\operatorname{Conj}(N)$-색칠이다. $\lambda$가 $\operatorname{Conj}(G)$-색칠이면 (i)에 의해 모든 변 $p$에서 $\lambda(p) = \varphi(\mathsf{a}(p))$인 함수 $\varphi : \operatorname{Arc}(D) \to G$가 꼭 하나 있고, (아래 가닥)의 조건에 의해 $\varphi$는 $R'_D$의 관계를 지킨다. 준동형 $g : N \to G$가 $g \circ v = \lambda$를 만족한다는 것은 모든 호 $a$에서 $g(\overline{x_a}) = \varphi(a)$라는 말이다. 생성원과 관계로 정한 군의 3에 의해 그런 $g$가 꼭 하나 있다. 따라서 (2)를 쓸 수 있다.

**(4)** 성분이 교차점 없는 원이면 변이 하나뿐이다. 성분이 $\nu$의 궤도라 하자. 통과 $p$에 대하여 $q = \nu(p)$로 두면, $q$로 들어오는 변은 $p$이고 나가는 변은 $q$이다. $q$가 위 통과이면 $\xi_D(q) = \xi_D(p)$이고, $q = c_u$이면 $\xi_D(q)$는 $\xi_D(p)$에 $\xi_D(c_o)^{\varepsilon_c}$로 켤레를 취한 것이다. 켤레류의 1에 의해 켤레라는 관계는 동치관계이고, 궤도의 한 통과에서 $\nu$를 되풀이하면 그 궤도의 모든 통과에 이르므로 결론이 성립한다.

**(5)** $C = \emptyset$이면 $R_D = \emptyset$이고 $|E_D| = k$이다. 생성원과 관계로 정한 군의 7에 의해 $\operatorname{KG}(D) \cong F(E_D)$이고, [[rank-of-a-free-group|자유군의 랭크]]의 2에 의해 랭크는 $k$이다. $D = \bigcirc$이면, 관계가 없으므로 생성원과 관계로 정한 군의 3에 의해 하나뿐인 변 $p$에 대하여 $\overline{x_p}$를 $1$로 보내는 준동형 $\operatorname{KG}(\bigcirc) \to \mathbb{Z}$가 있다. 정수 $m$을 $\overline{x_p}^{\,m}$으로 보내는 준동형은 생성원에서 보면 이것의 역이다.

**(6)** $N = A \amalg B$라 하고 $v : E_{D \sqcup D'} \to N$을 $v(p) = j_A(\xi_D(p))$, $v(\iota(q)) = j_B(\xi_{D'}(q))$로 정하자. $E_{D \sqcup D'}$은 서로소인 두 집합 $E_D$와 $\iota(E_{D'})$의 합집합이므로 $v$가 정해진다. $D \sqcup D'$의 교차점은 $D$의 것이거나 $D'$의 것이고, 그 교차점에서 만나는 변과 부호는 $D$에서 또는 $D'$에서와 같다($\iota$는 통과를 그대로 둔다). 그러므로 함수 $\lambda : E_{D \sqcup D'} \to G$가 색칠인 것은 정확히 $\lambda$를 $E_D$로 제한한 $\lambda_1$이 $D$의 색칠이고 $\lambda_2 = \lambda \circ \iota$가 $D'$의 색칠일 때이다. $j_A$와 $j_B$가 준동형이므로 퀀들의 7의 (iii)과 퀀들 색칠의 2에 의해 $v$는 색칠이다. $\lambda$가 $\operatorname{Conj}(G)$-색칠이면, (1)에 의해 $f \circ \xi_D = \lambda_1$, $f' \circ \xi_{D'} = \lambda_2$인 준동형 $f : A \to G$, $f' : B \to G$가 하나씩 있다. 준동형 $g : N \to G$에서 $g \circ v = \lambda$인 것은 $g \circ j_A \circ \xi_D = \lambda_1$이고 $g \circ j_B \circ \xi_{D'} = \lambda_2$인 것과 같고, (1)에 의해 $g \circ j_A = f$이고 $g \circ j_B = f'$인 것과 같다. 자유곱의 2에 의해 그런 $g$가 꼭 하나 있다. 따라서 (2)를 쓸 수 있다.

**(7)** $N = \langle S \mid R \rangle$라 하자. 표준 함수 $S \to N$은 $R$의 관계를 지키므로, 가정에 $G = N$을 쓰면 $v \circ u$가 표준 함수인 $v \in \operatorname{QC}_{\operatorname{Conj}(N)}(D)$가 있다. $\lambda$가 $\operatorname{Conj}(G)$-색칠이라 하자. 준동형 $g : N \to G$에서 $g \circ v$는 퀀들의 7의 (iii)과 퀀들 색칠의 2에 의해 색칠이므로, 가정의 단사성에 의해 $g \circ v = \lambda$인 것은 모든 $s \in S$에서 $g(\overline{s}) = \lambda(u(s))$인 것과 같다. $\lambda \circ u$는 $R$의 관계를 지키므로 생성원과 관계로 정한 군의 3에 의해 그런 $g$가 꼭 하나 있다. 따라서 (2)를 쓸 수 있고, $\psi \circ \xi_D = v$인 동형사상 $\psi : \operatorname{KG}(D) \to N$의 역이 구하는 것이다. $\overline{s}$들이 $N$을 생성하므로 하나뿐이다.
:::

## 예시와 반례

:::example[고리 하나짜리 다이어그램]
코드 O1+ U1+의 다이어그램에서 변은 $1_o$와 $1_u$입니다. 통과 $1_o$로 들어오는 변은 $1_u$이고, $1_u$로 들어오는 변은 $1_o$입니다. (위 가닥)의 관계는 $x_{1_u} = x_{1_o}$이고, (아래 가닥)의 관계는 $x_{1_u} = x_{1_o}^{-1}x_{1_o}x_{1_o}$, 곧 $x_{1_u} = x_{1_o}$입니다. 두 관계가 같은 말이므로 군은 생성원 하나로 된 자유군이고 $\mathbb{Z}$와 동형입니다. 호로 셈하면 더 짧습니다. 아래 통과가 하나이고 성분도 그것을 가지므로 호는 하나뿐이고, 관계는 $x = x^{-1}xx$입니다.
:::

:::example[호프 연환의 군]
[[link-diagram-examples|호프 연환]] (O1+ U2+)(O2+ U1+)에서 호는 $\{2_u, 1_o\}$와 $\{1_u, 2_o\}$ 둘입니다. 앞의 생성원을 $x$, 뒤의 것을 $y$라 하면 교차점 1의 관계는 $y = x^{-1}yx$이고 교차점 2의 관계는 $x = y^{-1}xy$입니다. 둘 다 $xy = yx$라는 말입니다. 군은 $\langle x, y \mid xy = yx \rangle$이고 아벨군입니다.
:::

:::example[아래로 한 번도 지나지 않는 성분]
가상 호프 연환 (O1+)(U1+)에서는 성분 $\{1_o\}$에 아래 통과가 없습니다. 교차점은 하나이고 $\ell_0 = 1$이므로 (3)의 (ii)에 의해 호는 $1 + 1 = 2$개입니다. 성분 $\{1_o\}$가 통째로 호 하나이고 $\{1_u\}$가 다른 호입니다. 관계는 $x_{1_u} = x_{1_o}^{-1}x_{1_u}x_{1_o}$ 하나입니다.
:::

:::counterexample[부호를 빼고 관계를 적으면]
교차점의 부호를 보지 않고 늘 $x_{c_u} = x_{c_o}^{-1}x_{\nu^{-1}(c_u)}x_{c_o}$로 적는다고 합시다. 코드 (O1+ O2−)(U1+ U2−)의 다이어그램은 겹친 두 가닥을 떼는 움직임 R2로 $\bigcirc\bigcirc$가 됩니다. $\bigcirc\bigcirc$의 군은 랭크가 $2$인 자유군입니다. 그런데 부호를 뺀 관계로는 위 성분의 생성원을 $x$, 변 $2_u$의 생성원을 $y$라 할 때 $x_{1_u} = x^{-1}yx$이고 $y = x^{-1}x_{1_u}x = x^{-2}yx^2$이 되어, $x^2$과 $y$가 교환되는 군이 나옵니다. $x^2$은 이 군의 모든 원소와 교환되고, $x$를 $1$로, $y$를 $0$으로 보내는 $\mathbb{Z}$로의 준동형에서 값이 $2$이므로 항등원이 아닙니다. 그런데 랭크가 $2$인 자유군은 두 $\mathbb{Z}$의 자유곱과 동형이고, [[normal-form-in-free-products|자유곱의 정규형]]의 (4)에 의해 모든 원소와 교환되는 원소가 항등원뿐입니다. 그러므로 움직임 앞뒤의 군이 동형이 아니게 됩니다. 부호를 넣으면 $y = x(x^{-1}yx)x^{-1}$이 되어 관계가 저절로 성립하고 두 생성원 사이에 아무 조건도 남지 않습니다.
:::

## 확인 질문

:::check[S₃의 원소로 칠하는 일을 군의 말로]
다이어그램 $D$를 $\operatorname{Conj}(S_3)$으로 칠하는 방법이 $12$가지라고 합니다. $\operatorname{KG}(D)$에 관하여 무엇을 알 수 있나요?

**답.** (1)에 의해 $\operatorname{KG}(D)$에서 $S_3$으로 가는 준동형이 정확히 $12$개입니다. 상수 색칠 $6$개는 모든 변의 생성원을 한 원소로 보내는 준동형에 대응합니다.
:::

:::check[생성원과 관계의 개수]
매듭 다이어그램에 교차점이 $n \ge 1$개 있습니다. 변으로 적은 표시와 호로 적은 표시에서 생성원과 교차점마다 적은 관계는 각각 몇 개인가요?

**답.** 변은 $2n$개이고 관계도 교차점마다 둘씩 $2n$번 적습니다. 매듭 다이어그램의 하나뿐인 성분에는 아래 통과가 있으므로 $\ell_0 = 0$이고, 호는 $n$개, 관계는 교차점마다 하나씩 $n$번 적습니다. 적은 관계 가운데 같은 것이 있을 수는 있습니다.
:::

:::check[같은 성분이라는 가정]
(4)에서 두 변이 다른 성분에 있으면 결론이 어떻게 되나요? $\bigcirc\bigcirc$에서 살펴보세요.

**답.** 켤레가 아닐 수 있습니다. $\bigcirc\bigcirc$의 군은 두 변의 생성원 $x$, $y$를 자유 기저로 하는 자유군입니다. $x$를 $1$로, $y$를 $0$으로 보내는 준동형을 $\mathbb{Z}$로 만들면, 켤레인 두 원소는 아벨군에서 같은 값을 가져야 하므로 $x$와 $y$는 켤레가 아닙니다.
:::
