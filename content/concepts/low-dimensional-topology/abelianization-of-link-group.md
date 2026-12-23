---
title: 다이어그램의 군의 아벨화
title_en: Abelianization of the Group of a Link Diagram
aliases: [매듭군의 아벨화, 연환의 군의 아벨화, 변을 1로 보내는 준동형, abelianization of a knot group, abelianization of a link group, total degree homomorphism]
kind: theorem
field: low-dimensional-topology
msc: ["57K10", "20F05"]
level: undergrad
summary: 다이어그램의 군의 아벨화는 성분마다 하나씩 있는 정수의 덧셈군을 모은 자유 아벨군이다. 따라서 매듭 다이어그램의 군의 아벨화는 모두 정수의 덧셈군과 동형이고, 아벨화만으로는 두 매듭을 가르지 못한다.
requires: [set, function, function-composition, injective-surjective-bijective, group, power-in-a-group, order-of-an-element, group-homomorphism, group-isomorphism, homomorphism-kernel-and-image, subgroup-generated-by-a-subset, quotient-group, homomorphism-through-a-quotient, commutator-subgroup, conjugacy-class, number-groups, integers-modulo-n, modules-vector-spaces-and-abelian-groups, free-module, independence-and-basis-of-modules, group-presentation, link-diagram, link-diagram-examples, components-and-moves, invariant-of-diagrams, quandle, quandle-coloring, group-of-a-link-diagram, group-is-invariant]
proof: full
sources:
  - ref: przytycki-3-coloring
    loc: "Lemma 3.8 (b), p. 17"
    checked: original
    note: "출처는 증명을 적지 않고, 다이어그램 D 의 군의 아벨화가 생성원이 com(D) 개인 자유군이라고 진술한다. 'free group' 이라는 말은 아벨군으로서 자유롭다는 뜻으로 읽어야 한다. (2)가 이 내용이고, 아벨화의 생성원이 성분과 어떻게 대응하는지까지 적었다."
  - ref: boden-virtual-knot-groups
    loc: "2절, Figure 5와 그 앞의 표시, p. 6; 7절, p. 26 (Theorem 7.2 의 앞)"
    checked: original
    note: "출처의 표시에서 관계는 모두 이웃한 두 생성원이 켤레라는 꼴이다. (2)의 증명이 다이어그램의 군의 (4)를 거쳐 쓰는 것도 이 꼴이다. 26쪽은 곡면을 두껍게 한 공간에서 호몰로지로 자명한 연환의 군의 아벨화를 ℤⁿ 으로 적고, 좌표의 합을 내는 준동형 ε 과 이어서 연환군에서 ℤ 로 가는 준동형을 얻는다. (2)의 아벨화와 (3)의 h_D 에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$D = (C, \varepsilon, \nu, k)$가 [[link-diagram|연환 다이어그램]]이고 $\operatorname{KG}(D)$와 $\xi_D : E_D \to \operatorname{KG}(D)$는 [[group-of-a-link-diagram|다이어그램의 군]]의 것이라 하자. 성분의 집합 $\operatorname{Comp}(D)$는 [[components-and-moves|성분은 움직임으로 옮겨진다]]의 것이다. $D$의 성분의 수를 $\ell$이라 하고, 성분을 $X_1, \dots, X_\ell$로 늘어놓는다. $\mathbb{Z}^\ell$은 [[free-module|자유 가군]]의 $\mathbb{Z}$-가군이고 $e_1, \dots, e_\ell$은 그 [[independence-and-basis-of-modules|표준기저]]이다. 이것을 덧셈군으로 본다. 군 $G$의 아벨화는 [[commutator-subgroup|교환자 부분군]] $\langle \operatorname{Comm}(G) \rangle$로 나눈 몫군이다.

1. (성분마다 하나) 변 $p$가 성분 $X_k$에 있을 때마다 $\operatorname{ab}_D(\xi_D(p)) = e_k$인 준동형
   $$
   \operatorname{ab}_D : \operatorname{KG}(D) \to \mathbb{Z}^{\ell}
   $$
   가 꼭 하나 있고, 이 준동형은 전사이다.
2. (아벨화) $\operatorname{Ker}(\operatorname{ab}_D) = \langle \operatorname{Comm}(\operatorname{KG}(D)) \rangle$이다. 따라서 $\operatorname{KG}(D)$의 아벨화는 $\mathbb{Z}^{\ell}$과 동형이다.
3. (모든 변을 $1$로) 모든 변 $p$에서 $h_D(\xi_D(p)) = 1$인 준동형 $h_D : \operatorname{KG}(D) \to \mathbb{Z}$가 꼭 하나 있고 전사이다. $D$가 매듭 다이어그램이면 $\operatorname{Ker}(h_D) = \langle \operatorname{Comm}(\operatorname{KG}(D)) \rangle$이고, $\operatorname{KG}(D)$의 아벨화는 $\mathbb{Z}$와 동형이다.
4. (위수와 켤레) 모든 변 $p$에서 $\xi_D(p)$의 위수는 무한하다. 따라서 $\operatorname{KG}(D)$는 무한군이다. 변 $p$와 $q$에 대하여 $\xi_D(p)$와 $\xi_D(q)$가 [[conjugacy-class|켤레]]인 것은 정확히 $p$와 $q$가 같은 성분에 있을 때이다.
5. (성분의 수) $\operatorname{KG}(D) \cong \operatorname{KG}(E)$인 두 다이어그램 $D$, $E$는 성분의 수가 같다.
6. (아벨군인 경우) $\operatorname{KG}(D)$가 아벨군인 것은 정확히 $\operatorname{ab}_D$가 동형사상일 때이다. $D$가 매듭 다이어그램이면, $\operatorname{KG}(D)$가 아벨군인 것은 정확히 $\operatorname{KG}(D) \cong \mathbb{Z}$일 때이다.
:::

:::english
Let $D = (C, \varepsilon, \nu, k)$ be a link diagram and let $\operatorname{KG}(D)$ and $\xi_D : E_D \to \operatorname{KG}(D)$ be as in the entry on the group of a link diagram. The set of components $\operatorname{Comp}(D)$ is as in the entry on components and moves. Let $\ell$ be the number of components of $D$ and list the components as $X_1, \dots, X_\ell$. $\mathbb{Z}^\ell$ is the $\mathbb{Z}$-module of the entry on free modules and $e_1, \dots, e_\ell$ is its standard basis. We regard it as an additive group. The abelianization of a group $G$ is its quotient by the commutator subgroup $\langle \operatorname{Comm}(G) \rangle$.

1. (One for each component) There is exactly one homomorphism
   $$
   \operatorname{ab}_D : \operatorname{KG}(D) \to \mathbb{Z}^{\ell}
   $$
   with $\operatorname{ab}_D(\xi_D(p)) = e_k$ whenever the edge $p$ lies in the component $X_k$, and it is surjective.
2. (Abelianization) $\operatorname{Ker}(\operatorname{ab}_D) = \langle \operatorname{Comm}(\operatorname{KG}(D)) \rangle$. Hence the abelianization of $\operatorname{KG}(D)$ is isomorphic to $\mathbb{Z}^{\ell}$.
3. (Every edge to $1$) There is exactly one homomorphism $h_D : \operatorname{KG}(D) \to \mathbb{Z}$ with $h_D(\xi_D(p)) = 1$ for every edge $p$, and it is surjective. If $D$ is a knot diagram, then $\operatorname{Ker}(h_D) = \langle \operatorname{Comm}(\operatorname{KG}(D)) \rangle$ and the abelianization of $\operatorname{KG}(D)$ is isomorphic to $\mathbb{Z}$.
4. (Orders and conjugacy) For every edge $p$ the order of $\xi_D(p)$ is infinite. Hence $\operatorname{KG}(D)$ is an infinite group. For edges $p$ and $q$, the elements $\xi_D(p)$ and $\xi_D(q)$ are conjugate if and only if $p$ and $q$ lie in the same component.
5. (Number of components) Two diagrams $D$, $E$ with $\operatorname{KG}(D) \cong \operatorname{KG}(E)$ have the same number of components.
6. (The abelian case) $\operatorname{KG}(D)$ is abelian if and only if $\operatorname{ab}_D$ is an isomorphism. If $D$ is a knot diagram, then $\operatorname{KG}(D)$ is abelian if and only if $\operatorname{KG}(D) \cong \mathbb{Z}$.
:::

## 직관

군이 불변량이라는 것을 알았으니 두 매듭의 군을 견주고 싶습니다. 군을 견주는 가장 쉬운 방법은 아벨화를 보는 것입니다. 아벨화는 원소들이 모두 교환된다고 치고 셈한 군이어서, 두 군의 아벨화가 다르면 두 군도 다릅니다.

그런데 매듭군에서는 이 방법이 통하지 않습니다. 교환이 되면 켤레는 자기 자신이므로, 아래로 지날 때의 관계 $x_{c_u} = x_{c_o}^{-1}x_{\nu^{-1}(c_u)}x_{c_o}$는 $x_{c_u} = x_{\nu^{-1}(c_u)}$가 됩니다. 끈을 따라 걸으면 생성원이 한 번도 바뀌지 않는다는 말입니다. 그래서 성분마다 문자 하나만 남고, 다른 성분의 문자 사이에는 아무 관계도 없습니다. 끈이 어떻게 엉켜 있든 아벨화는 끈의 개수만 압니다.

대신 얻는 것도 있습니다. 매듭군에는 언제나 모든 변을 $1$로 보내는 준동형 $h_D$가 있습니다. 생성원 몇 개를 곱한 원소에 그 지수의 합을 정해 주는 함수입니다. 이 함수 덕분에 매듭군은 결코 유한군이 되지 않습니다. 매듭의 엉킨 모습에 관한 정보는 아벨화에서 사라지는 부분, 곧 $h_D$의 핵 안에 있습니다. 그 정보를 꺼내려면 아벨군이 아닌 군으로 가는 준동형을 살펴야 합니다.

## 증명

:::idea
아벨군으로 칠하는 색칠은 자명한 퀀들의 색칠이고, 성분마다 한 색이다. 이것을 보편 성질로 옮기면 (1)이 나온다. (2)에서는 거꾸로 가는 준동형을 성분마다 하나씩 정해 만든다.
:::

:::hint
$A = \operatorname{KG}(D)/\langle \operatorname{Comm}(\operatorname{KG}(D)) \rangle$에서 같은 성분에 있는 두 변의 잉여류가 같은 까닭은 무엇인가요?
:::

:::hint
(5)에서는 원소가 둘인 군 $\mathbb{Z}_2$로 가는 준동형의 개수를 세어 보세요.
:::

:::proof
**(1)** $B = \mathbb{Z}^{\ell}$은 아벨군이므로 퀀들의 4에 의해 $\operatorname{Conj}(B)$는 자명한 퀀들이다. 성분은 움직임으로 옮겨진다의 1에 의해 모든 변은 꼭 한 성분에 있으므로, $X_k$에 있는 변의 값을 $e_k$로 정한 함수 $\lambda : E_D \to B$가 있고 이것은 성분마다 한 색이다. 퀀들 색칠의 5에 의해 $\lambda$는 $\operatorname{Conj}(B)$-색칠이다. 다이어그램의 군의 1에 의해 $\operatorname{ab}_D \circ \xi_D = \lambda$인 준동형 $\operatorname{ab}_D$가 꼭 하나 있다. 성분은 모두 공집합이 아니므로 모든 $e_k$가 상에 든다. $e_1, \dots, e_\ell$은 $B$의 기저이므로 $\operatorname{ab}_D$는 전사이다.

**(2)** $M = \operatorname{KG}(D)$, $K = \langle \operatorname{Comm}(M) \rangle$, $A = M/K$로 두자. $B$가 아벨군이므로 교환자 부분군의 5에 의해 $K \subseteq \operatorname{Ker}(\operatorname{ab}_D)$이고, $gK$를 $\operatorname{ab}_D(g)$로 보내는 준동형 $\psi : A \to B$가 있다. 다이어그램의 군의 4에 의해 같은 성분에 있는 두 변 $p$, $q$에서 $\xi_D(p)$와 $\xi_D(q)$는 켤레이고, 교환자 부분군의 3에 의해 $A$는 아벨군이므로 $\xi_D(p)K = \xi_D(q)K$이다. 성분 $X_k$에 있는 변 $p$에 대한 $\xi_D(p)K$를 $a_k$로 쓰면 이것은 $k$만으로 정해진다. [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 2에 따라 $A$를 $\mathbb{Z}$-가군으로 보면, 자유 가군의 2에 의해 모든 $k$에서 $\chi(e_k) = a_k$인 준동형 $\chi : B \to A$가 있다. 모든 변 $p$에서 $\chi(\psi(\xi_D(p)K)) = \xi_D(p)K$이다. [[group-presentation|생성원과 관계로 정한 군]]의 2에 의해 $\xi_D$의 값들이 $M$을 생성하므로 그 잉여류들은 $A$를 생성하고, 따라서 $\chi \circ \psi$는 항등함수이다. 그러므로 $\psi$는 단사이다. $\operatorname{ab}_D(g) = 0$이면 $\psi(gK) = 0$이므로 $g \in K$이다. 곧 $\operatorname{Ker}(\operatorname{ab}_D) = K$이다. $\operatorname{ab}_D$가 전사이므로 $\psi$도 전사이고, $\psi$는 동형사상 $A \to B$이다.

**(3)** $e_k$를 모두 $1$로 보내는 준동형 $B \to \mathbb{Z}$를 $\operatorname{ab}_D$에 이어서 한 것이 $h_D$이다. $\xi_D$의 값들이 $\operatorname{KG}(D)$를 생성하므로 이런 준동형은 하나뿐이다. $E_D \ne \emptyset$이므로 $1$이 상에 들고, 따라서 전사이다. $D$가 매듭 다이어그램이면 성분이 하나이고 $B \to \mathbb{Z}$가 동형사상이므로 $\operatorname{Ker}(h_D) = \operatorname{Ker}(\operatorname{ab}_D)$이다. (2)를 쓴다.

**(4)** $n$이 자연수이면 $h_D(\xi_D(p)^n) = n \ne 0$이므로 $\xi_D(p)^n$은 항등원이 아니다. 따라서 위수가 무한하고, [[order-of-an-element|원소의 위수]]의 6에 의해 유한군에는 이런 원소가 없다. $p$와 $q$가 같은 성분에 있으면 다이어그램의 군의 4에 의해 켤레이다. $\xi_D(p)$와 $\xi_D(q)$가 켤레이면 아벨군 $B$에서 $\operatorname{ab}_D$의 값이 같다. $j \ne k$이면 $e_j \ne e_k$이므로 $p$와 $q$는 같은 성분에 있다.

**(5)** $\mathbb{Z}_2$는 아벨군이므로 $\operatorname{Conj}(\mathbb{Z}_2)$는 원소가 둘인 자명한 퀀들이다. 퀀들 색칠의 5와 다이어그램의 군의 1에 의해, 성분의 수가 $\ell$이면 준동형 $\operatorname{KG}(D) \to \mathbb{Z}_2$는 정확히 $2^{\ell}$개이다. 동형인 두 군에서 $\mathbb{Z}_2$로 가는 준동형의 개수는 같고, $2^{\ell} = 2^{\ell'}$이면 $\ell = \ell'$이다.

**(6)** 교환자 부분군의 4에 의해 $\operatorname{KG}(D)$가 아벨군인 것은 $\langle \operatorname{Comm}(\operatorname{KG}(D)) \rangle$가 항등원만으로 이루어진 것과 같고, (2)에 의해 $\operatorname{ab}_D$가 단사인 것과 같다. $\operatorname{ab}_D$는 전사이므로 이것은 $\operatorname{ab}_D$가 동형사상이라는 것과 같다. $D$가 매듭 다이어그램이고 $\operatorname{KG}(D)$가 아벨군이면 $\operatorname{KG}(D) \cong \mathbb{Z}^1 \cong \mathbb{Z}$이다. 거꾸로 $\mathbb{Z}$와 동형인 군은 아벨군이다.
:::

## 예시와 반례

:::example[호프 연환의 아벨화]
[[link-diagram-examples|호프 연환]]의 군은 $\langle x, y \mid xy = yx \rangle$입니다. 이미 아벨군이므로 (6)에 의해 $\operatorname{ab}_D$는 동형사상이고, 군은 $\mathbb{Z}^2$과 동형입니다. 성분이 둘인 $\bigcirc\bigcirc$의 군은 $x$, $y$를 자유 기저로 하는 자유군입니다. 아벨화는 똑같이 $\mathbb{Z}^2$이지만 군은 아벨군이 아닙니다.
:::

:::example[지수의 합]
오른손 세잎매듭의 다이어그램 $D$에서 $h_D$는 생성원의 곱에 지수의 합을 정합니다. 예를 들어 $h_D(\xi_D(1_o)\,\xi_D(2_o)^{-1}\,\xi_D(3_o)^2) = 1 - 1 + 2 = 2$입니다. 켤레 $\xi_D(3_o)^{-1}\xi_D(1_o)\xi_D(3_o)$의 값은 $\xi_D(1_o)$의 값과 같은 $1$입니다.
:::

:::counterexample[아벨화가 같아도 군은 다를 수 있다]
$\bigcirc$의 군은 $\mathbb{Z}$이고, 오른손 세잎매듭의 군의 아벨화도 (3)에 의해 $\mathbb{Z}$입니다. 그런데 오른손 세잎매듭의 다이어그램에는 상수 색칠이 아닌 $3$-색칠이 있고, 이 색을 반사로 바꾸면 이면체군 $D_3$의 켤레 퀀들로 칠하는 색칠이 됩니다. 이 색칠에 대응하는 준동형의 상에는 서로 교환되지 않는 두 반사가 있으므로 군은 아벨군이 아닙니다. 이 논법은 뒤의 항목에서 자세히 다룹니다.
:::

## 확인 질문

:::check[성분이 셋인 다이어그램]
성분이 셋인 어떤 다이어그램의 군이 아벨군이라고 합니다. 이 군은 무엇인가요?

**답.** (6)에 의해 $\operatorname{ab}_D$가 동형사상이므로 $\mathbb{Z}^3$과 동형입니다. 그런 다이어그램이 있는지는 이 질문이 묻지 않습니다.
:::

:::check[유한군이 될 수 없는 까닭]
매듭군이 원소가 $24$개인 군과 동형일 수 있나요?

**답.** 없습니다. (4)에 의해 다이어그램의 군은 모두 무한군입니다. 매듭군에서 원소가 $24$개인 군으로 가는 전사인 준동형은 있을 수 있지만, 그것이 동형사상일 수는 없습니다.
:::

:::check[한 성분의 생성원끼리 견주기]
(4)에 의해 매듭 다이어그램에서는 모든 변의 생성원이 서로 켤레입니다. 그러면 모든 변의 생성원이 같은 원소인가요?

**답.** 그럴 때도 있고 아닐 때도 있습니다. 군이 아벨군이면 켤레인 원소는 같으므로 모두 같습니다. 거꾸로 모든 변의 생성원이 같으면 그 원소 하나가 군을 생성하므로 군은 순환군이고 아벨군입니다. 따라서 매듭 다이어그램에서 모든 변의 생성원이 같은 것은 정확히 군이 $\mathbb{Z}$와 동형일 때입니다.
:::
