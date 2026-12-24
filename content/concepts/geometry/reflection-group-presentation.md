---
title: 반사군의 표시와 겹치지 않는 조각
title_en: Presentation of a Reflection Group and Non-overlapping Pieces
aliases: [쌍곡 반사군, 반사군의 표시, 거울 반평면 열의 반사군, hyperbolic reflection group, presentation of a reflection group, hyperbolic Coxeter group]
kind: theorem
field: geometry
msc: ["20F55", "51F15", "20F05"]
level: undergrad
summary: "거울 반평면 열의 경계 직선에 대한 쌍곡 반사로 생성된 군을 반사군이라 한다. 군의 원소로 옮긴 열린 방들이 서로 겹치지 않는다는 것과, 만나는 두 직선마다 관계를 하나씩 둔 생성원과 관계가 이 군의 표시라는 것을 증명한다. 방향을 보존하는 원소로 이루어진 지표 2인 부분군의 생성원도 구한다."
requires: [set-operations, mathematical-induction, group, normal-subgroup, group-homomorphism, group-isomorphism, order-of-an-element, lagrange-theorem, subgroup-generated-by-a-subset, group-action, group-presentation, word-length-and-half-planes, interior-and-closure, hyperbolic-line, sides-of-a-hyperbolic-line, isometries-of-the-half-plane, hyperbolic-reflection, products-of-hyperbolic-reflections, perpendicular-to-a-hyperbolic-line, two-hyperbolic-reflections, reflection-polygon]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "3.4.5 Triangle groups, Proposition 3.4.6, p.92; 3.4.6 Coxeter polyhedra, Theorem 3.4.7, p.93–94; 3.3.1 Triangles, p.84"
    checked: original
    note: "출처는 쌍곡 삼각형과 유한한 콕세터 다면체의 면에 대한 반사로 생성된 군이 여기의 (3)과 같은 표시를 갖는다는 것을 보인다. 증명은 군의 원소마다 다면체의 사본을 하나씩 두고 면을 따라 붙인 공간이 쌍곡공간의 피복이 된다는 것이고, 표시로 정한 군에도 같은 구성을 되풀이하여 두 군이 같음을 얻는다. 이 항목은 공간을 붙이지 않고, 표시로 정한 군이 상반평면에 작용하게 한 다음 낱말의 길이와 반쪽들의 (3)으로 그 작용이 단사임을 보인다. (2)의 겹치지 않는다는 결론도 같은 데서 나온다. 3.3.1 은 이상 꼭짓점이 있는 삼각형도 되풀이해 비추면 타일 깔기가 된다고 적고, 예시 '콤팩트가 아닌 방의 반사군'의 닫힌 방이 그런 삼각형이다."
  - ref: martelli-coxeter-polyhedra
    loc: "4.2 Coxeter polyhedron, Theorem 27, p.18–19"
    checked: original
    note: "출처는 이상 꼭짓점을 허락하는 콕세터 다면체에서 만나는 두 면마다 관계 하나를 두고 만나지 않는 두 면에는 두지 않는 표시를 적고 증명의 줄거리를 붙인다. (3)은 상반평면의 거울 반평면 열에 대한 진술이고, 닫힌 방은 콤팩트가 아니어도 된다."
  - ref: girondo-munoz-triangle-groups
    loc: "2 Preliminaries, p.3"
    checked: original
    note: "출처는 삼각형군에서 방향을 보존하는 원소가 반사의 짝수 개의 곱이고 지표가 2 인 부분군을 이루며, 두 반사의 곱 셋으로 생성된다는 것을 적는다. (4)는 거울 반평면 열 전체에서 s₁ 을 앞에 둔 곱만으로 생성된다는 꼴이다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-23
---

:::statement
거울 반평면 열과 그 경계 직선 $L_i$, 만나는 쌍과 정수 $m_{i,j}$, 떨어진 쌍, 열린 방 $C$와 닫힌 방 $\mathcal{P}$는 [[reflection-polygon|거울 반평면 열과 반사 다각형]], 쌍곡 반사 $\operatorname{Ref}_L$은 [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]], 군 $\operatorname{Isom}(\mathfrak{H})$와 $h_A$ 꼴은 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]]의 것이다. $\operatorname{Isom}(\mathfrak{H})$의 항등함수를 $1$로, 합성을 곱으로 쓰고, $\gamma S$는 $\gamma$에 의한 $S \subseteq \mathfrak{H}$의 상이다. 낱말의 길이와 가정 (가)–(라)는 [[word-length-and-half-planes|낱말의 길이와 반쪽들]], 표시와 "$\varphi$로 표시를 갖는다"는 [[group-presentation|생성원과 관계로 정한 군]]의 것이고, 지표는 [[lagrange-theorem|라그랑주 정리]]의 것이다.

**반사군.** $k$가 자연수이고 $A_1, \dots, A_k$가 거울 반평면 열이며 $s_i = \operatorname{Ref}_{L_i}$라 하자.
$$
\Gamma = \langle \{s_1, \dots, s_k\} \rangle \subseteq \operatorname{Isom}(\mathfrak{H})
$$
를 이 거울 반평면 열의 **반사군**(reflection group)이라 한다. 반사 다각형의 반사군은 거울 반평면 열과 반사 다각형의 (4)의 열의 반사군이다. $s_1, \dots, s_k$에 관한 $\Gamma$의 낱말의 길이를 $\operatorname{wl}$로 쓴다.

다음이 성립한다.

1. (**낱말의 길이와 거울**) 자연수 $k$, 군 $\Gamma$, 원소의 열 $s_1, \dots, s_k$, 작용 $\gamma \cdot z = \gamma(z)$, $\mathfrak{H}$의 부분집합 $A_1, \dots, A_k$에 대하여 낱말의 길이와 반쪽들의 가정 (가)–(라)가 성립한다. 따라서 모든 $\gamma \in \Gamma$와 모든 $i$에서 다음 둘 가운데 정확히 하나가 성립한다.
   - $\gamma C \subseteq A_i$이고 $\operatorname{wl}(s_i\gamma) = \operatorname{wl}(\gamma) + 1$이다.
   - $\gamma C \subseteq \mathfrak{H} - (A_i \cup L_i)$이고 $\operatorname{wl}(s_i\gamma) = \operatorname{wl}(\gamma) - 1$이다.
2. (**겹치지 않는다**) $\gamma$, $\gamma'$이 $\Gamma$의 서로 다른 원소이면 $\gamma C \cap \gamma'\mathcal{P} = \emptyset$이다. 특히 $\gamma C$와 $\gamma' C$는 서로소이다. $c \in C$이면 $c$를 고정하는 $\Gamma$의 원소는 $1$뿐이다.
3. (**표시**) $a_1, \dots, a_k$가 서로 다른 글자라 하자. $\Gamma$는 각 $a_i$에서 $s_i$를 값으로 하는 함수로, 생성원이 $a_1, \dots, a_k$이고 관계가 다음과 같은 표시를 갖는다.
   - 모든 $i$에서 $a_i^2 = 1$
   - $i < j$이고 $i$와 $j$가 만나는 쌍인 모든 $i$, $j$에서 $(a_ia_j)^{m_{i,j}} = 1$

   떨어진 쌍에는 관계를 두지 않는다. $k = 1$이면 관계는 $a_1^2 = 1$ 하나이다.
4. (**방향을 보존하는 부분군**) $\gamma \in \Gamma$가 $h_A$ 꼴인 것은 정확히 $\operatorname{wl}(\gamma)$가 짝수일 때이다. $h_A$ 꼴인 $\Gamma$의 원소 전체를 $\Gamma^{+}$로 쓰면, $\Gamma^{+}$는 $\Gamma$의 지표가 $2$인 정규부분군이고
   $$
   \Gamma^{+} = \langle \{s_1s_j : 2 \le j \le k\} \rangle
   $$
   이다. $k = 1$이면 $\Gamma^{+} = \{1\}$이다.
5. (**두 거울의 부분군**) $i \ne j$이고 $\Gamma_{i,j} = \langle \{s_i, s_j\} \rangle$라 하자. $i$와 $j$가 만나는 쌍이면 $s_is_j$의 위수는 $m_{i,j}$이고 $\Gamma_{i,j}$의 원소는 $2m_{i,j}$개이다. 떨어진 쌍이면 $s_is_j$의 위수는 무한하다. $\Gamma_{i,j}$의 원소의 $s_i$, $s_j$에 관한 낱말의 길이는 $\Gamma$에서의 낱말의 길이와 같다.
6. (**옮기기**) $f \in \operatorname{Isom}(\mathfrak{H})$이면 거울 반평면 열 $f(A_1), \dots, f(A_k)$의 반사군은 $f\Gamma f^{-1}$이다.

(1)–(6)은 $\mathcal{P}$가 콤팩트라고 가정하지 않는다. $\gamma\mathcal{P}$들이 $\mathfrak{H}$를 덮는지는 이 항목에서 말하지 않는다.
:::

:::english
Lists of mirror half-planes with their boundary lines $L_i$, meeting pairs with the integers $m_{i,j}$, separated pairs, the open chamber $C$ and the closed chamber $\mathcal{P}$ are those of the entry on mirror half-planes and reflection polygons; the hyperbolic reflection $\operatorname{Ref}_L$, the group $\operatorname{Isom}(\mathfrak{H})$ and the phrase "of the form $h_A$" are those of their entries. We write $1$ for the identity map in $\operatorname{Isom}(\mathfrak{H})$, write composition as a product, and write $\gamma S$ for the image of $S \subseteq \mathfrak{H}$ under $\gamma$. Word length and the assumptions (a)–(d) are those of the entry on word length and half-spaces, presentations and the phrase "has the presentation via $\varphi$" are those of the entry on groups given by generators and relations, and the index is that of Lagrange's theorem.

**Reflection groups.** Let $k$ be a natural number, let $A_1, \dots, A_k$ be a list of mirror half-planes, and put $s_i = \operatorname{Ref}_{L_i}$. The group
$$
\Gamma = \langle \{s_1, \dots, s_k\} \rangle \subseteq \operatorname{Isom}(\mathfrak{H})
$$
is called the **reflection group** of this list of mirror half-planes. The reflection group of a reflection polygon is the reflection group of the list in (4) of the entry on mirror half-planes and reflection polygons. We write $\operatorname{wl}$ for the word length in $\Gamma$ with respect to $s_1, \dots, s_k$.

The following hold.

1. (**Word length and mirrors**) The assumptions (a)–(d) of the entry on word length and half-spaces hold for the natural number $k$, the group $\Gamma$, the list of elements $s_1, \dots, s_k$, the action $\gamma \cdot z = \gamma(z)$, and the subsets $A_1, \dots, A_k$ of $\mathfrak{H}$. Hence, for every $\gamma \in \Gamma$ and every $i$, exactly one of the following two holds.
   - $\gamma C \subseteq A_i$ and $\operatorname{wl}(s_i\gamma) = \operatorname{wl}(\gamma) + 1$.
   - $\gamma C \subseteq \mathfrak{H} - (A_i \cup L_i)$ and $\operatorname{wl}(s_i\gamma) = \operatorname{wl}(\gamma) - 1$.
2. (**No overlap**) If $\gamma$, $\gamma'$ are distinct elements of $\Gamma$, then $\gamma C \cap \gamma'\mathcal{P} = \emptyset$. In particular $\gamma C$ and $\gamma' C$ are disjoint. If $c \in C$, the only element of $\Gamma$ fixing $c$ is $1$.
3. (**Presentation**) Let $a_1, \dots, a_k$ be distinct letters. Via the function with value $s_i$ at each $a_i$, the group $\Gamma$ has the presentation with generators $a_1, \dots, a_k$ and the following relations.
   - $a_i^2 = 1$ for every $i$
   - $(a_ia_j)^{m_{i,j}} = 1$ for all $i$, $j$ such that $i < j$ and $i$ and $j$ are a meeting pair

   No relation is imposed for a separated pair. If $k = 1$, the only relation is $a_1^2 = 1$.
4. (**The orientation-preserving subgroup**) An element $\gamma \in \Gamma$ is of the form $h_A$ if and only if $\operatorname{wl}(\gamma)$ is even. If $\Gamma^{+}$ denotes the set of all elements of $\Gamma$ of the form $h_A$, then $\Gamma^{+}$ is a normal subgroup of $\Gamma$ of index $2$ and
   $$
   \Gamma^{+} = \langle \{s_1s_j : 2 \le j \le k\} \rangle.
   $$
   If $k = 1$, then $\Gamma^{+} = \{1\}$.
5. (**The subgroup of two mirrors**) Let $i \ne j$ and $\Gamma_{i,j} = \langle \{s_i, s_j\} \rangle$. If $i$ and $j$ are a meeting pair, the order of $s_is_j$ is $m_{i,j}$ and $\Gamma_{i,j}$ has $2m_{i,j}$ elements. If they are a separated pair, $s_is_j$ has infinite order. The word length of an element of $\Gamma_{i,j}$ with respect to $s_i$, $s_j$ equals its word length in $\Gamma$.
6. (**Moving**) If $f \in \operatorname{Isom}(\mathfrak{H})$, then the reflection group of the list of mirror half-planes $f(A_1), \dots, f(A_k)$ is $f\Gamma f^{-1}$.

(1)–(6) do not assume that $\mathcal{P}$ is compact. This entry does not say whether the sets $\gamma\mathcal{P}$ cover $\mathfrak{H}$.
:::

## 직관

거울로 둘러싸인 방에서 거울상을 되풀이해 만드는 일이 반사군입니다. $\gamma C$는 방의 사본 하나이고, 벽 $i$의 바깥쪽에 있는 사본은 벽 $i$에 비추면 방에 한 걸음 가까워집니다. (1)이 이 말입니다. 어떤 사본이 방 $C$와 겹친다면 그 사본은 어느 벽의 바깥쪽에도 있지 않으므로 더 가까워질 수 없고, 처음부터 방 자신입니다. 그래서 (2)가 나옵니다.

(3)은 반사들이 만족하는 관계가 모두 모서리에서 온다는 말입니다. 모서리에서 두 벽을 번갈아 $2m$번 비추면 제자리로 돌아옵니다. 이 관계들과 $s_i^2 = 1$만으로 정한 추상적인 군을 만들면, 그 군은 반사군보다 클 수도 있어 보입니다. 하지만 그 군에서도 낱말의 길이를 셀 수 있고, 두 벽씩의 관계는 똑같으므로 (2)의 논법이 그대로 통합니다. 항등원이 아닌 원소는 방을 반드시 다른 곳으로 옮기고, 따라서 반사군에서도 항등원이 아닙니다.

여기서 아는 것은 사본들이 겹치지 않는다는 것까지입니다. 빈 곳이 없다는 것은 따로 보여야 합니다.

## 증명

:::idea
낱말의 길이와 반쪽들의 가정은 거울 두 개씩만 보면 되고, 그것은 두 쌍곡 반사가 생성하는 군의 (5)이다. 표시는 추상군에 같은 정리를 써서 얻는다. 추상군의 두 생성원의 부분군이 두 반사의 군과 낱말의 길이까지 같다는 것을 먼저 보인다.
:::

:::hint
표시로 정한 군 $G$에서 $\Gamma$로 가는 전사 준동형이 있다. $G$가 이 준동형을 거쳐 $\mathfrak{H}$에 작용하게 하라.
:::

:::hint
$G$에서 두 생성원이 만드는 부분군은 표시 $\langle c, d \mid c^2 = 1, d^2 = 1, (cd)^m = 1 \rangle$의 상이고, 다시 $\Gamma_{i,j}$로 간다. 두 사상의 합성은 무엇인가?
:::

:::proof
"길이 (2)"는 [[word-length-and-half-planes|낱말의 길이와 반쪽들]], "두 반사 (3)"은 [[two-hyperbolic-reflections|두 쌍곡 반사가 생성하는 군]]의 번호이다. $\Gamma_{i,j}$에서 $s_i$, $s_j$에 관한 낱말의 길이를 $\operatorname{wl}_{i,j}$로 쓴다. [[perpendicular-to-a-hyperbolic-line|쌍곡 직선에 그은 수선]]의 (3)에 의해 $s_iA_i = \mathfrak{H} - (A_i \cup L_i)$이다.

**1의 증명.** (가)는 $\Gamma$의 정의와 $s_i^2 = 1$이고, (나)는 $s_iA_i$가 $A_i$와 서로소라는 것이며, (다)는 거울 반평면 열의 정의이다. $i \ne j$이면 거울 반평면 열의 정의에 의해 $A_i$와 $A_j$는 두 반사 (3)의 경우이거나(만나는 쌍, $m = m_{i,j}$) 두 반사 (4)의 경우이다(떨어진 쌍. 이때 $L_i \ne L_j$이다). 따라서 두 반사 (5)를 $A_i$, $A_j$에 쓰면 모든 $u \in \Gamma_{i,j}$에서 $u(A_i \cap A_j) \subseteq A_i$이거나, $u(A_i \cap A_j) \subseteq s_iA_i$이고 $\operatorname{wl}_{i,j}(s_iu) = \operatorname{wl}_{i,j}(u) - 1$이다. 이것이 (라)이다. 나머지는 길이 (2)이다.

**2의 증명.** 길이 (3)에 의해 $\gamma C \cap \gamma' C = \emptyset$이다. $\gamma'$은 위상동형사상이므로([[isometries-of-the-half-plane|쌍곡 등거리사상 전체]]의 (6)) $\gamma'\mathcal{P}$는 $\gamma' C$의 폐포이다([[reflection-polygon|거울 반평면 열과 반사 다각형]]의 (1)). $\gamma C$는 열린집합이므로 $\mathfrak{H} - \gamma C$는 $\gamma' C$를 포함하는 닫힌집합이고, 따라서 $\gamma'\mathcal{P}$를 포함한다. 곧 $\gamma C \cap \gamma'\mathcal{P} = \emptyset$이다. $\gamma(c) = c$이면 $\gamma C$와 $C$가 $c$에서 만나므로 $\gamma = 1$이다.

**3의 증명.** 진술의 표시로 정한 군을 $G$라 하고 $a_i$의 류를 $\sigma_i$로 쓴다. $s_i^2 = 1$이고, 만나는 쌍에서는 두 반사 (3)의 (iii)에 의해 $(s_is_j)^{m_{i,j}} = 1$이므로 $f(\sigma_i) = s_i$인 준동형 $f : G \to \Gamma$가 있다([[group-presentation|생성원과 관계로 정한 군]]의 (3)). $s_1, \dots, s_k$가 $\Gamma$를 생성하므로 $f$는 전사이다. $f$가 단사임을 보이면 된다.

$G$는 $g \cdot z = f(g)(z)$로 $\mathfrak{H}$에 작용한다. 자연수 $k$, 군 $G$, 원소의 열 $\sigma_1, \dots, \sigma_k$, 부분집합 $A_1, \dots, A_k$에 대하여 가정 (가)–(라)를 확인하자. $\{\sigma_1, \dots, \sigma_k\}$는 $G$를 생성하고 $\sigma_i^2 = 1$이므로 (가)가 성립한다. $\sigma_i \cdot A_i = s_iA_i$이므로 (나)와 (다)는 (1)에서와 같다.

$i \ne j$이고 $G_{i,j} = \langle \{\sigma_i, \sigma_j\} \rangle$라 하자. $f$를 $G_{i,j}$로 제한하면 전사 준동형 $f_{i,j} : G_{i,j} \to \Gamma_{i,j}$를 얻는다. $D$를, 만나는 쌍이면 두 반사 (3)의 (iii)의 표시($m = m_{i,j}$)로, 떨어진 쌍이면 두 반사 (4)의 (iii)의 표시로 정한 군이라 하자. $\sigma_i^2 = \sigma_j^2 = 1$이고 만나는 쌍이면 $(\sigma_i\sigma_j)^{m_{i,j}} = 1$이다($i > j$이면 관계 $(\sigma_j\sigma_i)^{m_{i,j}} = 1$의 역원을 취한다). 그러므로 $c$, $d$의 류를 $\sigma_i$, $\sigma_j$로 보내는 준동형 $g : D \to G_{i,j}$가 있고 전사이다. $f_{i,j} \circ g$는 $c$, $d$의 류를 $s_i$, $s_j$로 보내는 준동형이고, 두 반사 (3), (4)의 (iii)에 의해 동형사상이다. 따라서 $g$는 단사이고, $g$가 동형사상이므로 $f_{i,j}$도 동형사상이다. $f_{i,j}$는 $\sigma_i$, $\sigma_j$를 $s_i$, $s_j$로 보내므로 두 생성원에 관한 낱말의 길이를 보존한다. $u \in G_{i,j}$이면 $u \cdot (A_i \cap A_j) = f_{i,j}(u)(A_i \cap A_j)$이고 $f_{i,j}(\sigma_iu) = s_if_{i,j}(u)$이므로, $\Gamma$에서 확인한 (라)가 $G$에서의 (라)를 준다.

길이 (3)을 $G$에 쓰면, $\mathfrak{H}$의 모든 점에서 $g \cdot z = z$인 $g \in G$는 항등원뿐이다. $f(g) = 1$이면 $g$가 그런 원소이므로 $f$는 단사이다.

**4의 증명.** $\operatorname{wl}(\gamma) = n$이면 $\gamma$는 쌍곡 반사 $n$개의 합성이므로 [[products-of-hyperbolic-reflections|등거리사상은 반사 셋 이하의 합성이다]]의 (2)에 의해 첫 문장이 성립한다. $h_A$ 꼴 전체는 $\operatorname{Isom}(\mathfrak{H})$의 정규부분군이므로(쌍곡 등거리사상 전체의 (3)) $\Gamma^{+}$는 $\Gamma$의 정규부분군이다. $s_1 \notin \Gamma^{+}$이고, $\gamma \in \Gamma$가 $\Gamma^{+}$에 들지 않으면 $s_1\gamma$는 $h_A$ 꼴이므로 $\gamma \in s_1\Gamma^{+}$이다. 따라서 지표는 $2$이다.

$s_1s_j$는 모두 $\Gamma^{+}$에 든다. 거꾸로 $\Gamma^{+}$의 원소는 짝수 개의 $s_i$의 곱이므로 $s_is_j$ 꼴의 유한 곱이고($1$은 빈 곱이다), $s_1s_1 = 1$이므로
$$
s_is_j = (s_1s_i)^{-1}(s_1s_j)
$$
는 $\langle \{s_1s_j : 2 \le j \le k\} \rangle$의 원소이다. $k = 1$이면 이 집합은 공집합이고 그것이 생성하는 부분군은 $\{1\}$이다.

**5의 증명.** 앞의 두 문장은 두 반사 (3)의 (ii), (iii)과 두 반사 (4)의 (iii)이다. 마지막 문장은 (1)과 길이 (5)의 (ii)이다.

**6의 증명.** 거울 반평면 열과 반사 다각형의 (7)에 의해 $f(A_1), \dots, f(A_k)$는 거울 반평면 열이고 그 쌍곡 반사는 $fs_if^{-1}$이다. $\gamma$에 $f\gamma f^{-1}$을 대응시키는 것은 $\operatorname{Isom}(\mathfrak{H})$의 자신으로의 동형사상이므로 $\{fs_1f^{-1}, \dots, fs_kf^{-1}\}$이 생성하는 부분군은 $f\Gamma f^{-1}$이다.
:::

## 예시와 반례

:::example[콤팩트가 아닌 방의 반사군]
$A_1 = \{\operatorname{Re} z > 0\}$, $A_2 = \{\operatorname{Re} z < \tfrac{1}{2}\}$, $A_3 = \{|z| > 1\}$이면 $m_{1,3} = 2$, $m_{2,3} = 3$이고 $1$과 $2$는 떨어진 쌍입니다. $s_1(z) = -\overline{z}$, $s_2(z) = 1 - \overline{z}$, $s_3(z) = 1/\overline{z}$이고, 반사군의 표시는
$$
\begin{aligned}
\langle a_1, a_2, a_3 \mid{} &a_1^2 = 1,\ a_2^2 = 1, \\
&a_3^2 = 1,\ (a_1a_3)^2 = 1, \\
&(a_2a_3)^3 = 1 \rangle
\end{aligned}
$$
입니다. (4)에 의해 $\Gamma^{+}$는 $s_1s_2$와 $s_1s_3$으로 생성됩니다. $s_1s_2(z) = z - 1$이고 $s_1s_3(z) = -1/z$입니다.
:::

:::example[각이 모두 직각인 오각형의 반사군]
각이 모두 $\pi/2$인 쌍곡 볼록 오각형의 반사군은 생성원이 다섯 개이고, 관계는 $a_i^2 = 1$ 다섯 개와 이웃한 두 변마다 $(a_ia_{i+1})^2 = 1$ 다섯 개입니다(첨자는 법 $5$로 읽습니다). $a_i^2 = 1$이 있으므로 뒤의 관계는 이웃한 두 생성원이 교환된다는 말과 같습니다. 이웃하지 않은 두 변의 쌍곡 반사의 곱은 위수가 무한합니다.
:::

:::counterexample[각 하나가 2π/5 인 삼각형]
쌍곡 삼각형의 세 각이 $\tfrac{2\pi}{5}$, $\tfrac{\pi}{5}$, $\tfrac{\pi}{5}$라 합시다. 합이 $\tfrac{4\pi}{5}$이므로 이런 삼각형은 있습니다. 각이 $\tfrac{2\pi}{5}$인 꼭짓점 $P$에서 만나는 두 변의 쌍곡 반사를 $s_1$, $s_2$라 하면 $(s_1s_2)'(P)$는 $\exp(\pm\tfrac{4\pi i}{5})$이고 $s_1s_2$의 위수는 $5$입니다. $s_1$과 $s_2$가 생성하는 군은 원소가 $10$개인데, 그것으로 옮긴 삼각형 열 개를 $P$의 둘레에 모으면 각의 합이 $4\pi$입니다. 한 바퀴는 $2\pi$이므로 내부끼리 겹치는 두 조각이 있고, (2)의 결론이 깨집니다. 세 각이 모두 $\pi$를 정수로 나눈 값이라는 조건을 뺄 수 없습니다.
:::

## 확인 질문

:::check[떨어진 쌍에 관계를 두지 않는 까닭은 무엇인가?]
(5)에 의해 떨어진 쌍에서는 $s_is_j$의 위수가 무한하기 때문입니다. $n \ge 1$이면 $(s_is_j)^n \ne 1$이므로 $(a_ia_j)^n = 1$을 관계로 넣으면 $a_i$를 $s_i$로 보내는 함수가 그 관계를 지키지 않습니다.
:::

:::check[두 글자 $a_i$, $a_j$($i \ne j$)의 류가 표시로 정한 군에서 같을 수 있는가?]
없습니다. (3)에 의해 두 류가 같으면 $s_i = s_j$이고 $L_i = L_j$입니다. 그런데 만나는 쌍이든 떨어진 쌍이든 $L_i \ne L_j$입니다. 표시만 보고는 바로 알기 어려운 일이지만, 군이 상반평면에 작용한다는 것이 이를 보여 줍니다.
:::
