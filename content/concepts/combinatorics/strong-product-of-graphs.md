---
title: 그래프의 강한 곱
title_en: Strong Products of Graphs
aliases: [그래프의 강한 거듭제곱, 비인접을 지키는 함수, strong product of graphs, strong power of a graph, 강한 곱의 안정집합]
kind: definition
field: combinatorics
msc: ["05C76", "05C69"]
level: undergrad
summary: 두 그래프 G, G′ 의 강한 곱 G ⊠ G′ 은 꼭짓점의 순서쌍을 꼭짓점으로 하고, 서로 다른 두 쌍을 좌표마다 같거나 인접할 때 잇는 그래프이다. 안정집합끼리의 곱은 안정집합이라 α(G ⊠ G′) 은 α(G)α(G′) 이상이고, 더 클 수도 있다. 서로 다르고 인접하지 않는 쌍을 그런 쌍으로 보내는 함수가 있으면 모든 강한 거듭제곱에서 α 가 비교된다.
requires: [set, subset, set-operations, cartesian-product, function, function-composition, injective-surjective-bijective, image-and-preimage, prime-number, well-ordering-principle, mathematical-induction, finite-set, number-of-elements-is-unique, image-of-finite-set, power-of-a-real-number, order-properties-of-reals, sum-over-a-finite-set, number-of-functions, graph, graph-isomorphism, subgraph, graph-coloring, graph-homogeneous-set]
sources:
  - ref: lavi-sason-shannon-capacity
    loc: "2.1.2 Graph operations, Definition 2.4와 식 (1), p. 5; 2.1.3 Basic graph invariants under isomorphism, Definition 2.6–2.8, Theorem 2.1, 2.2, Definition 2.11, p. 6; 2.1.1 Terminology, Example 2.1, p. 5; 5절의 첫머리, p. 28; Appendix E, Remark E.1, p. 51"
    checked: original
    note: "Definition 2.4 는 두 꼭짓점이 인접할 조건을 좌표마다 'either equal or adjacent' 라고 적고 세 경우로 나눈다. 식 (1)은 k 번 곱한 것을 G^k 로 쓴다. 이 항목은 길이 k 인 열을 꼭짓점으로 하는 그래프로 정하고 G^{⊠k} 로 쓰며, 곱을 되풀이한 것과 동형임을 (2)에서 증명한다. Theorem 2.1 이 (3)의 (i)이고, Theorem 2.2 는 유도 부분그래프와 생성 부분그래프에서 α 와 그 거듭제곱의 α 를 견주는 것으로 (4)의 (iii)의 두 경우에 해당한다. Definition 2.11 은 꼭짓점 집합을 덮는 clique 의 최소 개수를 정하고 그것이 여그래프의 채색수와 같다고 적는다. Remark E.1 은 서로소인 합 G + Ḡ 의 제곱에서 (a_i, b_i) 꼴의 쌍을 모아 안정집합을 얻는다. (6)과 같은 발상이다. 예시 '5-사이클의 제곱에 있는 원소 5개인 안정집합'과 확인 질문 '5-사이클의 제곱의 안정집합은 원소가 5개를 넘을 수 있을까요?'의 두 값 α(C_5) = 2 와 둘째 거듭제곱의 5 는 5절의 첫머리에 있고, C_5 가 여그래프와 동형이라는 것은 Example 2.1 이다."
  - ref: lavi-sason-shannon-capacity
    loc: "Appendix C, Definition C.1 과 그 뒤의 증명, p. 48"
    checked: original
    note: "f 가 꼭짓점 집합에서 그 부분집합으로 가고 인접하지 않는 두 꼭짓점을 인접하지 않는 두 꼭짓점으로 보낼 때 'adjacency-reducing' 이라 한다. 이 항목의 '비인접을 지키는 함수'는 두 그래프 사이의 함수이고, 두 값이 서로 다르다는 것도 조건에 넣는다. 뒤의 증명은 꼭짓점 집합을 clique 로 나누고 clique 마다 정해 둔 꼭짓점 하나로 보내는 함수를 쓴다. (5)는 여그래프의 색칠로 같은 일을 하되 변이 없는 그래프로 보낸다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프, 인접, 변이 없는 그래프, 완전그래프는 [[graph|그래프]]의 것이고, 동형사상과 $\cong$은 [[graph-isomorphism|그래프의 동형]], 유도 부분그래프와 생성 부분그래프는 [[subgraph|부분그래프]], 올바른 색칠과 채색수 $\chi(G)$는 [[graph-coloring|꼭짓점 색칠과 채색수]], 안정집합과 $\alpha(G)$, 여그래프 $\overline{G}$는 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이고 실수로 본다. 거듭제곱 $a^k$은 [[power-of-a-real-number]]의 것이다. 아래에서 $G = (V, E)$와 $G' = (V', E')$은 그래프이고 $k$, $l$, $m$은 자연수이다.

**강한 곱.** 꼭짓점 집합이 [[cartesian-product|곱집합]] $V \times V'$이고, 서로 다른 두 꼭짓점 $(x, x')$, $(y, y')$을 다음 두 조건이 모두 성립할 때 정확히 잇는 그래프를 $G$와 $G'$의 **강한 곱**(strong product)이라 하고 $G \boxtimes G'$으로 쓴다.

- $x = y$이거나 $x$와 $y$가 $G$에서 인접한다.
- $x' = y'$이거나 $x'$과 $y'$이 $G'$에서 인접한다.

**강한 거듭제곱.** $\{1, \dots, k\}$에서 $V$로의 함수 전체의 집합([[number-of-functions|함수의 개수]])을 $V^k$으로 쓰고, $x \in V^k$의 $i$에서의 값을 $x_i$로 쓴다. 꼭짓점 집합이 $V^k$이고, 서로 다른 두 꼭짓점 $x$, $y$를 "모든 $i \in \{1, \dots, k\}$에서 $x_i = y_i$이거나 $x_i$와 $y_i$가 $G$에서 인접할 때" 정확히 잇는 그래프를 $G$의 **$k$번째 강한 거듭제곱**(strong power)이라 하고 $G^{\boxtimes k}$으로 쓴다.

**비인접을 지키는 함수.** 함수 $f : V \to V'$이 $G$에서 $G'$으로 **비인접을 지킨다**는 것은, 서로 다르고 $G$에서 인접하지 않는 모든 $u, v \in V$에 대하여 $f(u)$와 $f(v)$가 서로 다르고 $G'$에서 인접하지 않는다는 것이다.

기호 $\boxtimes$는 두 표현의 외부 텐서곱에도 쓰지만, 양쪽에 그래프가 오면 이 항목의 뜻이다.

다음이 성립한다.

1. (그래프라는 것과 좌표로 보는 인접)
   - (i) $G \boxtimes G'$과 $G^{\boxtimes k}$은 그래프이고 꼭짓점이 각각 $|V| \cdot |V'|$개, $|V|^k$개이다.
   - (ii) $x, y \in V^k$이 같거나 $G^{\boxtimes k}$에서 인접하는 것은 정확히 모든 $i$에서 $x_i$와 $y_i$가 같거나 $G$에서 인접할 때이다. 따라서 $x$와 $y$가 서로 다르고 인접하지 않는 것은 정확히 $x_i$와 $y_i$가 서로 다르고 $G$에서 인접하지 않는 $i$가 있을 때이다. $G \boxtimes G'$의 두 꼭짓점과 그 두 좌표에 대해서도 같은 말이 성립한다.
2. (곱을 묶는 방법)
   - (i) $G^{\boxtimes 1} \cong G$이다.
   - (ii) $G^{\boxtimes (k + l)} \cong G^{\boxtimes k} \boxtimes G^{\boxtimes l}$이다.
   - (iii) $(G^{\boxtimes k})^{\boxtimes l} \cong G^{\boxtimes kl}$이다.
   - (iv) $(G \boxtimes G')^{\boxtimes k} \cong G^{\boxtimes k} \boxtimes G'^{\boxtimes k}$이다.
3. (안정집합의 곱)
   - (i) $S$가 $G$의 안정집합이고 $S'$이 $G'$의 안정집합이면 $S \times S'$은 $G \boxtimes G'$의 안정집합이다. 따라서 $\alpha(G \boxtimes G') \ge \alpha(G)\,\alpha(G')$이다.
   - (ii) $\alpha(G^{\boxtimes (k + l)}) \ge \alpha(G^{\boxtimes k})\,\alpha(G^{\boxtimes l})$이고 $\alpha(G^{\boxtimes kl}) \ge \alpha(G^{\boxtimes k})^l$이다. 특히 $\alpha(G^{\boxtimes l}) \ge \alpha(G)^l$이다.
4. (비인접을 지키는 함수로 견주기) $f : V \to V'$이 $G$에서 $G'$으로 비인접을 지킨다고 하자.
   - (i) $S$가 $G$의 안정집합이면 $f$는 $S$ 위에서 단사이고 $f(S)$는 $G'$의 안정집합이다.
   - (ii) $x \in V^k$을 $(f(x_1), \dots, f(x_k))$로 보내는 함수 $V^k \to V'^k$은 $G^{\boxtimes k}$에서 $G'^{\boxtimes k}$으로 비인접을 지킨다. 따라서 $\alpha(G^{\boxtimes k}) \le \alpha(G'^{\boxtimes k})$이다.
   - (iii) $G$에서 $G'$으로의 동형사상은 비인접을 지킨다. $G$가 $G'$의 유도 부분그래프일 때 $v$를 $v$로 보내는 함수 $V \to V'$과, $G'$이 $G$의 생성 부분그래프일 때 $V$의 항등함수도 $G$에서 $G'$으로 비인접을 지킨다.
5. (여그래프의 색칠) $N_m$을 $\{1, \dots, m\}$ 위의 변이 없는 그래프라 하자. 함수 $c : V \to \{1, \dots, m\}$이 $G$에서 $N_m$으로 비인접을 지키는 것은 정확히 $c$가 $\overline{G}$의 올바른 $m$-색칠일 때이다. $\alpha(N_m^{\boxtimes k}) = m^k$이고, 따라서
   $$
   \alpha(G^{\boxtimes k}) \le \chi(\overline{G})^k \le |V|^k
   $$
   이다.
6. (한 좌표에서 인접하면 다른 좌표에서 떨어지는 쌍) $f : V \to V$가 단사이고, $G$에서 인접하는 모든 $u$, $v$에 대하여 $f(u)$와 $f(v)$가 $G$에서 인접하지 않는다고 하자. 그러면 $\{(v, f(v)) : v \in V\}$는 원소가 $|V|$개인 $G \boxtimes G$의 안정집합이고 $\alpha(G^{\boxtimes 2}) \ge |V|$이다. $G \cong \overline{G}$이면 그런 $f$가 있다.
:::

:::english
Graphs, adjacency, edgeless graphs and complete graphs are as in the entry on graphs; isomorphisms and $\cong$ are as in the entry on isomorphisms of graphs, induced and spanning subgraphs as in the entry on subgraphs, proper colourings and the chromatic number $\chi(G)$ as in the entry on vertex colourings, and stable sets, $\alpha(G)$ and the complement $\overline{G}$ as in the entry on homogeneous sets. The number of elements $|A|$ is as in the entry on its uniqueness and is regarded as a real number. Powers $a^k$ are those of the entry on powers of a real number. Below, $G = (V, E)$ and $G' = (V', E')$ are graphs and $k$, $l$, $m$ are natural numbers.

**Strong product.** The graph whose vertex set is the Cartesian product $V \times V'$ and which joins two distinct vertices $(x, x')$, $(y, y')$ exactly when both of the following conditions hold is called the **strong product** of $G$ and $G'$ and is written $G \boxtimes G'$.

- $x = y$, or $x$ and $y$ are adjacent in $G$.
- $x' = y'$, or $x'$ and $y'$ are adjacent in $G'$.

**Strong powers.** We write $V^k$ for the set of all functions from $\{1, \dots, k\}$ to $V$ (see the entry on the number of functions), and $x_i$ for the value of $x \in V^k$ at $i$. The graph whose vertex set is $V^k$ and which joins two distinct vertices $x$, $y$ exactly when, for every $i \in \{1, \dots, k\}$, $x_i = y_i$ or $x_i$ and $y_i$ are adjacent in $G$, is called the **$k$th strong power** of $G$ and is written $G^{\boxtimes k}$.

**Functions preserving non-adjacency.** We say that a function $f : V \to V'$ **preserves non-adjacency** from $G$ to $G'$ if, for all $u, v \in V$ that are distinct and not adjacent in $G$, the values $f(u)$ and $f(v)$ are distinct and not adjacent in $G'$.

The symbol $\boxtimes$ is also used for the external tensor product of two representations, but with graphs on both sides it has the meaning of this entry.

The following hold.

1. (These are graphs; adjacency read off coordinates)
   - (i) $G \boxtimes G'$ and $G^{\boxtimes k}$ are graphs, with $|V| \cdot |V'|$ and $|V|^k$ vertices respectively.
   - (ii) Elements $x, y \in V^k$ are equal or adjacent in $G^{\boxtimes k}$ if and only if, for every $i$, $x_i$ and $y_i$ are equal or adjacent in $G$. Hence $x$ and $y$ are distinct and not adjacent if and only if there is an $i$ for which $x_i$ and $y_i$ are distinct and not adjacent in $G$. The same holds for two vertices of $G \boxtimes G'$ and their two coordinates.
2. (Ways of grouping products)
   - (i) $G^{\boxtimes 1} \cong G$.
   - (ii) $G^{\boxtimes (k + l)} \cong G^{\boxtimes k} \boxtimes G^{\boxtimes l}$.
   - (iii) $(G^{\boxtimes k})^{\boxtimes l} \cong G^{\boxtimes kl}$.
   - (iv) $(G \boxtimes G')^{\boxtimes k} \cong G^{\boxtimes k} \boxtimes G'^{\boxtimes k}$.
3. (Products of stable sets)
   - (i) If $S$ is a stable set of $G$ and $S'$ is a stable set of $G'$, then $S \times S'$ is a stable set of $G \boxtimes G'$. Hence $\alpha(G \boxtimes G') \ge \alpha(G)\,\alpha(G')$.
   - (ii) $\alpha(G^{\boxtimes (k + l)}) \ge \alpha(G^{\boxtimes k})\,\alpha(G^{\boxtimes l})$ and $\alpha(G^{\boxtimes kl}) \ge \alpha(G^{\boxtimes k})^l$. In particular $\alpha(G^{\boxtimes l}) \ge \alpha(G)^l$.
4. (Comparison by functions preserving non-adjacency) Suppose that $f : V \to V'$ preserves non-adjacency from $G$ to $G'$.
   - (i) If $S$ is a stable set of $G$, then $f$ is injective on $S$ and $f(S)$ is a stable set of $G'$.
   - (ii) The function $V^k \to V'^k$ sending $x \in V^k$ to $(f(x_1), \dots, f(x_k))$ preserves non-adjacency from $G^{\boxtimes k}$ to $G'^{\boxtimes k}$. Hence $\alpha(G^{\boxtimes k}) \le \alpha(G'^{\boxtimes k})$.
   - (iii) An isomorphism from $G$ to $G'$ preserves non-adjacency. So do, from $G$ to $G'$, the function $V \to V'$ sending $v$ to $v$ when $G$ is an induced subgraph of $G'$, and the identity function of $V$ when $G'$ is a spanning subgraph of $G$.
5. (Colourings of the complement) Let $N_m$ be the edgeless graph on $\{1, \dots, m\}$. A function $c : V \to \{1, \dots, m\}$ preserves non-adjacency from $G$ to $N_m$ if and only if $c$ is a proper $m$-colouring of $\overline{G}$. We have $\alpha(N_m^{\boxtimes k}) = m^k$, and hence
   $$
   \alpha(G^{\boxtimes k}) \le \chi(\overline{G})^k \le |V|^k.
   $$
6. (Pairs that are apart in the second coordinate when adjacent in the first) Suppose that $f : V \to V$ is injective and that $f(u)$ and $f(v)$ are not adjacent in $G$ whenever $u$ and $v$ are adjacent in $G$. Then $\{(v, f(v)) : v \in V\}$ is a stable set of $G \boxtimes G$ with $|V|$ elements, and $\alpha(G^{\boxtimes 2}) \ge |V|$. If $G \cong \overline{G}$, then there is such an $f$.
:::

## 직관

꼭짓점을 글자로, 변을 "헷갈릴 수 있는 두 글자"로 읽어 봅시다. 글자 두 개를 잇달아 쓴 낱말 $(x, x')$과 $(y, y')$은 언제 헷갈릴까요? 첫째 자리도 헷갈리거나 같고, 둘째 자리도 헷갈리거나 같을 때입니다. 한 자리라도 분명히 구별되면 낱말 전체가 구별됩니다. 강한 곱은 이 규칙을 그대로 적은 그래프이고, $G^{\boxtimes k}$은 길이가 $k$인 낱말의 그래프입니다.

안정집합은 서로 헷갈리지 않는 글자의 모임입니다. 안전한 글자만으로 낱말을 만들면 안전한 낱말이 $\alpha(G)\,\alpha(G')$개 나옵니다. 이것이 (3)입니다. 그런데 낱말을 통째로 고르면 더 많이 고를 수 있는 그래프가 있습니다. 첫째 자리에서 헷갈리는 두 낱말을 둘째 자리에서 구별되게 짝지으면 되기 때문입니다. (6)이 그 방법을 적은 것이고, 아래 5-사이클의 예가 그 경우입니다.

(4)의 "비인접을 지키는 함수"는 구별되는 두 글자를 구별되는 두 글자로 옮기는 번역입니다. 그런 번역이 있으면 $G$에서 안전한 낱말의 모임을 $G'$의 안전한 낱말의 모임으로 개수를 잃지 않고 옮길 수 있습니다. 변의 쪽에는 아무 조건도 두지 않는다는 데 주의하세요. 인접한 두 꼭짓점은 한 점으로 가도 됩니다.

## 증명

:::idea
모든 진술을 (1)의 (ii), 곧 "서로 다르고 인접하지 않는 것은 그런 좌표가 하나 있다는 것"으로 옮긴다. (2)는 좌표의 번호를 다시 매기는 전단사이고, (5)는 변이 없는 그래프로 가는 (4)이다.
:::

:::hint
(2)의 (iii)에서는 $\{1, \dots, k\} \times \{1, \dots, l\}$과 $\{1, \dots, kl\}$ 사이의 전단사를 하나 정해 좌표를 옮긴다.
:::

:::proof
**(1).** (i) $V \times V'$은 [[sum-over-a-finite-set]]의 (7)에 의해 원소가 $|V| \cdot |V'|$개인 유한집합이고, $V^k$은 [[number-of-functions|함수의 개수]]의 (3)에 의해 원소가 $|V|^k$개인 유한집합이다. (그 항목의 정수의 거듭제곱은 [[power-of-a-real-number]]의 (1)의 마지막 문장에 의해 실수의 거듭제곱과 같은 수이다.) $V$와 $V'$이 공집합이 아니므로 둘 다 공집합이 아니다. 잇는 조건은 두 꼭짓점의 순서를 바꾸어도 같으므로, 조건을 만족하는 서로 다른 $x$, $y$의 $\{x, y\}$를 모두 모은 집합이 변 집합이고, 그 원소는 [[graph|그래프]]의 (1)의 (i)에 의해 모두 원소를 $2$개 갖는다. 따라서 그래프이다.

(ii) $x = y$이면 모든 $i$에서 $x_i = y_i$이므로 양쪽이 모두 참이다. $x \ne y$이면 정의이다. 둘째 문장은 첫째 문장의 양쪽을 부정한 것이다. $G \boxtimes G'$에서도 $(x, x') = (y, y')$인 경우와 아닌 경우로 나누면 같다.

**(2).** 네 경우 모두 꼭짓점 집합 사이의 전단사를 정하고, 두 꼭짓점이 "같거나 인접한다"는 조건이 양쪽에서 같다는 것을 (1)의 (ii)로 보인다. 전단사는 서로 다른 두 꼭짓점을 서로 다른 두 꼭짓점으로 보내고, $u = v$이면 $u$와 $v$도 두 상도 인접하지 않으므로, 이것이면 동형사상이다.

(i) $x \in V^1$을 $x_1$로 보낸다.

(ii) $z \in V^{k + l}$을 $x_i = z_i$ ($1 \le i \le k$), $y_j = z_{k + j}$ ($1 \le j \le l$)인 순서쌍 $(x, y) \in V^k \times V^l$로 보낸다. $1 \le r \le k + l$인 정수 $r$는 $1 \le r \le k$이거나 $1 \le j \le l$인 정수 $j$로 $r = k + j$라 쓸 수 있고 두 경우가 겹치지 않으므로 전단사이다. $z$와 $w$가 같거나 인접하는 것은 모든 좌표 $r$에서 $z_r$와 $w_r$가 같거나 인접하는 것이고, 이것은 앞의 $k$개 좌표와 뒤의 $l$개 좌표에서 각각 그렇다는 것이다. (1)의 (ii)에 의해 이것은 두 순서쌍이 $G^{\boxtimes k} \boxtimes G^{\boxtimes l}$에서 같거나 인접한다는 것이다.

(iii) $\{1, \dots, k\} \times \{1, \dots, l\}$은 [[sum-over-a-finite-set]]의 (7)에 의해 원소가 $kl$개이므로 전단사 $\beta : \{1, \dots, k\} \times \{1, \dots, l\} \to \{1, \dots, kl\}$이 있다. $z \in V^{kl}$을 $(Z_j)_i = z_{\beta(i, j)}$인 $Z \in (V^k)^l$로 보낸다. $\beta$가 전단사이므로 이 대응도 전단사이다. $Z$와 $W$가 $(G^{\boxtimes k})^{\boxtimes l}$에서 같거나 인접하는 것은 모든 $j$에서 $Z_j$와 $W_j$가 $G^{\boxtimes k}$에서 같거나 인접하는 것이고, 이것은 모든 $i$, $j$에서 $z_{\beta(i, j)}$와 $w_{\beta(i, j)}$가 같거나 인접하는 것, 곧 $z$와 $w$가 $G^{\boxtimes kl}$에서 같거나 인접하는 것이다.

(iv) $z \in (V \times V')^k$의 $i$에서의 값을 $z_i = (x_i, x'_i)$이라 하고 $z$를 $(x, x') \in V^k \times V'^k$으로 보낸다. $(x, x')$에서 $z$가 되찾아지므로 전단사이다. 두 꼭짓점이 어느 쪽에서든 같거나 인접하는 것은, 모든 $i$에서 첫째 좌표의 $i$번째 값이 같거나 $G$에서 인접하고 둘째 좌표의 $i$번째 값이 같거나 $G'$에서 인접하는 것이다.

**(3).** (i) $(x, x')$과 $(y, y')$이 $S \times S'$의 서로 다른 원소이면 $x \ne y$이거나 $x' \ne y'$이다. $x \ne y$이면 $S$가 안정집합이므로 $x$와 $y$는 인접하지 않고, $x' \ne y'$이면 $x'$과 $y'$이 인접하지 않는다. 어느 경우든 (1)의 (ii)에 의해 두 원소는 인접하지 않는다. $S$, $S'$을 원소가 각각 $\alpha(G)$개, $\alpha(G')$개인 안정집합으로 잡으면 $|S \times S'| = \alpha(G)\,\alpha(G')$이다.

(ii) 동형인 그래프의 $\alpha$는 같으므로([[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 (4)의 (i)) 첫 부등식은 (2)의 (ii)와 (i)에서 나온다. 둘째 부등식은 $l$에 대한 귀납법으로 보인다. $l = 1$이면 등식이다. $l$에서 성립하면
$$
\begin{aligned}
\alpha(G^{\boxtimes k(l + 1)}) &\ge \alpha(G^{\boxtimes kl})\,\alpha(G^{\boxtimes k}) \\
&\ge \alpha(G^{\boxtimes k})^{l}\,\alpha(G^{\boxtimes k})
\end{aligned}
$$
이고 오른쪽 끝은 $\alpha(G^{\boxtimes k})^{l + 1}$이다. 셋째 문장은 $k = 1$인 경우이고 $\alpha(G^{\boxtimes 1}) = \alpha(G)$를 쓴다.

**(4).** (i) $S$의 서로 다른 두 원소는 $G$에서 인접하지 않으므로 두 값은 서로 다르고 $G'$에서 인접하지 않는다. 앞의 것이 $S$ 위에서 단사라는 것이고, $f(S)$의 서로 다른 두 원소는 $S$의 서로 다른 두 원소의 값이므로 뒤의 것이 $f(S)$가 안정집합이라는 것이다.

(ii) $x, y \in V^k$이 서로 다르고 인접하지 않으면 (1)의 (ii)에 의해 $x_i$와 $y_i$가 서로 다르고 $G$에서 인접하지 않는 $i$가 있다. 그러면 $f(x_i)$와 $f(y_i)$가 서로 다르고 $G'$에서 인접하지 않으므로, 다시 (1)의 (ii)에 의해 두 열의 값은 서로 다르고 인접하지 않는다. 이 함수와 원소가 $\alpha(G^{\boxtimes k})$개인 안정집합에 (i)을 쓰면, [[image-of-finite-set|유한집합의 상]]의 2에 의해 원소의 개수가 같은 $G'^{\boxtimes k}$의 안정집합을 얻는다.

(iii) 동형사상은 단사이고 인접하지 않는 두 꼭짓점을 인접하지 않는 두 꼭짓점으로 보낸다. $G$가 $G'$의 유도 부분그래프이면 $V$의 두 꼭짓점이 $G$에서 인접하는 것은 정확히 $G'$에서 인접할 때이다. $G'$이 $G$의 생성 부분그래프이면 $V' = V$이고 $E' \subseteq E$이므로 $G$에서 인접하지 않는 두 꼭짓점은 $G'$에서도 인접하지 않는다.

**(5).** $N_m$에는 인접하는 두 꼭짓점이 없으므로, $c$가 비인접을 지킨다는 것은 서로 다르고 $G$에서 인접하지 않는 $u$, $v$에서 $c(u) \ne c(v)$라는 것이다. 그런 $u$, $v$는 정확히 $\overline{G}$에서 인접하는 두 꼭짓점이므로 이것은 $c$가 $\overline{G}$의 올바른 $m$-색칠이라는 것이다. $N_m^{\boxtimes k}$의 서로 다른 두 꼭짓점은 어떤 좌표에서 다르고, 그 좌표의 두 값은 인접하지 않으므로 (1)의 (ii)에 의해 인접하지 않는다. 곧 $N_m^{\boxtimes k}$은 꼭짓점이 $m^k$개인 변이 없는 그래프이고 $\alpha(N_m^{\boxtimes k}) = m^k$이다. $m = \chi(\overline{G})$이면 $\overline{G}$의 올바른 $m$-색칠이 있으므로 (4)의 (ii)에서 첫 부등식이 나온다. 둘째 부등식은 [[graph-coloring|꼭짓점 색칠과 채색수]]의 (1)의 $\chi(\overline{G}) \le |V|$와 [[power-of-a-real-number]]의 (6)의 (ii)이다.

**(6).** $u \ne v$라 하자. $u$와 $v$가 인접하지 않으면 첫째 좌표에서, 인접하면 $f(u) \ne f(v)$이고 둘이 인접하지 않으므로 둘째 좌표에서 (1)의 (ii)의 조건이 성립한다. 그래서 $(u, f(u))$와 $(v, f(v))$는 인접하지 않는다. $v$가 다르면 첫째 좌표가 다르므로 이 집합의 원소는 $|V|$개이다. (2)의 (i), (ii)에 의해 $G^{\boxtimes 2} \cong G^{\boxtimes 1} \boxtimes G^{\boxtimes 1}$이고, (2)의 (i)의 동형사상을 두 좌표에 쓰면 이것은 $G \boxtimes G$와 동형이다. 따라서 $\alpha(G^{\boxtimes 2}) = \alpha(G \boxtimes G) \ge |V|$이다. $f$가 $G$에서 $\overline{G}$로의 동형사상이면 $f$는 단사이고, $G$에서 인접하는 $u$, $v$의 값은 $\overline{G}$에서 인접하므로 $G$에서 인접하지 않는다.
:::

## 예시와 반례

:::example[5-사이클의 제곱에 있는 원소 5개인 안정집합]
$V = \{0, 1, 2, 3, 4\}$이고 변이 $\{0, 1\}$, $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{0, 4\}$인 그래프를 $G$라 합시다. $\{0, 2\}$는 안정집합입니다. 원소가 $3$개인 안정집합은 없습니다. 있다면 $\{0, 1\}$, $\{2, 3\}$, $\{4\}$에서 하나씩 들어야 하는데, $4$는 $0$, $3$과 인접하므로 남는 것은 $1$과 $2$이고 둘은 인접합니다. 그래서 $\alpha(G) = 2$이고, (3)이 주는 것은 $\alpha(G^{\boxtimes 2}) \ge 4$입니다.

$f$를 $0, 1, 2, 3, 4$를 차례로 $0, 2, 4, 1, 3$으로 보내는 함수라 합시다. 다섯 변은 차례로 $\{0, 2\}$, $\{2, 4\}$, $\{4, 1\}$, $\{1, 3\}$, $\{0, 3\}$으로 가고 이 가운데 $G$의 변은 없습니다. 그러므로 (6)에 의해
$$
(0, 0),\ (1, 2),\ (2, 4),\ (3, 1),\ (4, 3)
$$
은 $G \boxtimes G$의 안정집합입니다. 곧 $\alpha(G^{\boxtimes 2}) \ge 5 > 4 = \alpha(G)^2$입니다.
:::

:::example[완전그래프와 변이 없는 그래프의 거듭제곱]
$G$가 완전그래프이면 서로 다르고 인접하지 않는 두 꼭짓점이 없으므로 (1)의 (ii)에 의해 $G^{\boxtimes k}$에도 없고, $G^{\boxtimes k}$은 완전그래프입니다. $G$가 변이 없는 그래프이면 $G^{\boxtimes k}$도 변이 없는 그래프입니다. 꼭짓점이 하나인 그래프는 두 경우에 모두 들고, 그 거듭제곱도 꼭짓점이 하나입니다.
:::

:::counterexample[한 좌표만 움직여 이은 그래프]
$V = V' = \{1, 2\}$이고 $G$와 $G'$이 모두 $K_2$라 합시다. $G \boxtimes G'$은 꼭짓점이 $4$개인 완전그래프이고 $\alpha(G \boxtimes G') = 1$입니다. "한 좌표는 같고 다른 좌표는 인접할 때"만 이은 그래프는 다릅니다. $(1, 1)$과 $(2, 2)$를 잇지 않으므로 변이 $4$개뿐이고, $\{(1, 1), (2, 2)\}$가 안정집합입니다. 두 좌표가 함께 움직이는 변을 빠뜨리면 강한 곱이 아닙니다.
:::

:::counterexample[인접하지 않는 두 꼭짓점을 한 점으로 보내는 함수]
비인접을 지킨다는 정의에서 두 값이 서로 다르다는 조건을 빼면 (4)가 깨집니다. $G$가 $\{1, 2\}$ 위의 변이 없는 그래프이고 $G'$이 $\{1\}$ 위의 그래프이면, $V$ 전체를 $1$로 보내는 함수의 두 값은 $G'$에서 인접하지 않습니다. 그러나 $\alpha(G) = 2$이고 $\alpha(G') = 1$입니다.
:::

## 확인 질문

:::check[5-사이클의 제곱의 안정집합은 원소가 5개를 넘을 수 있을까요?]
앞의 예의 $G$에서 $\alpha(G^{\boxtimes 2}) = 5$임을 보이세요.

힌트: 변 $\{i, j\}$마다 첫째 좌표가 $i$나 $j$인 원소를 세어 보세요.

풀이: $S$가 $G \boxtimes G$의 안정집합이고 $\{i, j\}$가 $G$의 변이라 하자. $S$의 원소 가운데 첫째 좌표가 $i$나 $j$인 두 개를 잡으면 첫째 좌표는 같거나 인접한다. 두 원소는 인접하지 않으므로 (1)의 (ii)에 의해 둘째 좌표가 서로 다르고 인접하지 않는다. 따라서 이런 원소들의 둘째 좌표는 모두 다르고 $G$의 안정집합을 이루며, 이런 원소는 많아야 $\alpha(G) = 2$개이다. 이것을 다섯 변에 대하여 더하면 많아야 $10$이다. 꼭짓점마다 붙은 변이 $2$개이므로 $S$의 원소는 저마다 두 번 세어졌다. 그래서 $2|S| \le 10$이고 $|S| \le 5$이다. 앞의 예와 합치면 $5$이다.
:::

:::check[변을 하나 지우면 α 는 어느 쪽으로 움직일까요?]
$e$가 $G$의 변일 때 모든 $k$에서 $\alpha(G^{\boxtimes k}) \le \alpha((G - e)^{\boxtimes k})$임을 (4)로 설명하세요.

풀이: $G - e$는 $G$의 생성 부분그래프이므로 (4)의 (iii)에 의해 $V$의 항등함수는 $G$에서 $G - e$로 비인접을 지킨다. (4)의 (ii)가 원하는 부등식이다.
:::
