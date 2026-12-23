---
title: 로바스 수와 섀넌 용량
title_en: The Lovász Number and the Shannon Capacity
aliases: [로바스 수, 로바스 세타 함수, Lovász number, Lovász theta function, 로바스 샌드위치 부등식, 섀넌 용량의 상한]
kind: theorem
field: combinatorics
msc: ["05C69", "94A24", "05C50"]
level: undergrad
summary: 그래프 G 의 정규직교 표현과 손잡이의 값의 하한을 로바스 수 ϑ(G) 라 한다. 강한 곱의 로바스 수는 두 로바스 수의 곱 이하이고, 그래서 섀넌 용량 Θ(G) 는 ϑ(G) 이하이다. 로바스 수는 안정집합의 최대 크기와 여그래프의 채색수 사이에 있고, G 와 여그래프의 로바스 수의 곱은 꼭짓점의 개수 이상이다.
requires: [set, subset, function, injective-surjective-bijective, prime-number, well-ordering-principle, mathematical-induction, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, upper-bound-and-supremum, infimum-exists, power-of-a-real-number, square-root-exists, sum-over-a-finite-set, matrix, inner-product-space, standard-inner-product, norm-in-inner-product-space, orthonormal-list, orthogonal-projection, inner-product-examples, graph, graph-isomorphism, subgraph, graph-coloring, graph-homogeneous-set, strong-product-of-graphs, shannon-capacity-of-a-graph, orthonormal-representation-of-a-graph]
proof: full
sources:
  - ref: lavi-sason-shannon-capacity
    loc: "2.3 The Lovász ϑ-function of graphs, Definition 2.26, p. 13; Theorem 2.16, p. 14; Theorem 2.18, 2.19, p. 15; 2.4 Concluding preliminaries, Theorem 2.22, p. 15, Theorem 2.24, p. 16; 2.1.1 Terminology, Example 2.1, p. 5"
    checked: original
    note: "Definition 2.26 은 ϑ(G) 를 모든 정규직교 표현과 단위벡터 c 에 걸친 최솟값으로 정한다. 이 항목은 하한으로 정하고 최솟값이 있는지는 말하지 않는다. Theorem 2.22 의 α(G) ≤ Θ(G) ≤ ϑ(G) ≤ α_f(G) ≤ χ(Ḡ) 에서 α_f 를 뺀 것이 (4)이다. Theorem 2.16 은 강한 곱에서 등식 ϑ(G ⊠ H) = ϑ(G)ϑ(H) 를 진술하고, 이 항목은 (3)의 부등식만 진술하고 증명한다. Theorem 2.18 은 유도 부분그래프와 생성 부분그래프의 ϑ 를 견주는 것으로 (5)의 두 경우이고, Theorem 2.19 의 부등식이 (7)이다. Example 2.1 은 P_4 와 C_5 가 여그래프와 동형이라고 적는다. 예시 '꼭짓점 네 개를 한 줄로 이은 그래프의 로바스 수'의 값 2 는 Theorem 2.24 의 ℓ = 4 인 경우이다."
  - ref: sason-strongly-regular-friendship
    loc: "Definition 2.4, 식 (1), 식 (4), p. 4"
    checked: original
    note: "식 (1)이 ϑ(G) 의 정의이다. 뒤의 문장은 코시–슈바르츠 부등식으로 ϑ(G) ≥ 1 을 보이고, 등호는 완전그래프일 때뿐이라고 적는다((6)의 (i)). 식 (4)는 α(G) ≤ ϑ(G) ≤ χ(Ḡ) 를 Sandwich theorem 이라는 이름으로 적는다."
  - ref: haemers-hoffman-ratio-bound
    loc: "3 History, p. 3"
    checked: original
    note: "로바스가 1979년 논문 'On the Shannon capacity of a graph' 에서 ϑ 를 도입하고 ϑ 가 Θ 의 상계임을 증명했다고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프, 인접, 완전그래프는 [[graph|그래프]]의 것이고, $\cong$은 [[graph-isomorphism|그래프의 동형]], 부분그래프는 [[subgraph|부분그래프]], 채색수 $\chi(G)$는 [[graph-coloring|꼭짓점 색칠과 채색수]], $\alpha(G)$와 여그래프 $\overline{G}$는 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 것이다. 강한 곱, 강한 거듭제곱, 비인접을 지키는 함수는 [[strong-product-of-graphs|그래프의 강한 곱]], 섀넌 용량 $\Theta(G)$는 [[shannon-capacity-of-a-graph|그래프의 섀넌 용량]], 정규직교 표현과 손잡이와 그 값은 [[orthonormal-representation-of-a-graph|그래프의 정규직교 표현]]의 것이다. 하한은 [[upper-bound-and-supremum|상계와 상한]]의 것이고 원소의 개수는 실수로 본다. 아래에서 $G = (V, E)$와 $G' = (V', E')$은 그래프이고 $k$는 자연수이다.

**로바스 수.** 자연수 $d$와, $G$의 $\mathbb{R}^d$ 안의 정규직교 표현과, 그 손잡이를 모두 바꾸어 가며 얻는 값 전체의 집합은 공집합이 아니고 $1$을 하계로 갖는다(아래 증명). 그 하한을 $\vartheta(G)$로 쓰고 $G$의 **로바스 수**(Lovász number)라 한다. 이 하한이 어떤 표현과 손잡이의 값이라고는 주장하지 않는다. 기호 $\vartheta$에는 늘 그래프를 괄호에 넣어 쓴다.

다음이 성립한다.

1. (위에서 어림하는 방법) $X$가 내적공간이고 $u$가 $G$의 $X$ 안의 정규직교 표현이며 $c \in X$가 단위벡터라 하자. $t$가 양의 실수이고 모든 $v \in V$에서 $t\,\langle c, u_v \rangle^2 \ge 1$이면 $\vartheta(G) \le t$이다. 거꾸로 $\vartheta(G) < t$이면 자연수 $d$와 $G$의 $\mathbb{R}^d$ 안의 정규직교 표현과 그 손잡이로 값이 $t$보다 작은 것이 있다.
2. (로바스의 정리) 모든 $k$에서 $\alpha(G^{\boxtimes k}) \le \vartheta(G)^k$이다. 따라서 $\Theta(G) \le \vartheta(G)$이다.
3. (강한 곱) $\vartheta(G \boxtimes G') \le \vartheta(G)\,\vartheta(G')$이고 $\vartheta(G^{\boxtimes k}) \le \vartheta(G)^k$이다.
4. (사이에 끼우기)
   $$
   \begin{aligned}
   1 \le \alpha(G) &\le \Theta(G) \le \vartheta(G) \\
   &\le \chi(\overline{G}) \le |V|
   \end{aligned}
   $$
   이다. 특히 $\alpha(G) = \chi(\overline{G})$이면 $\Theta(G) = \vartheta(G) = \alpha(G)$이다.
5. (견주기) $G$에서 $G'$으로 비인접을 지키는 함수가 있으면 $\vartheta(G) \le \vartheta(G')$이다. 특히 $G \cong G'$이면 $\vartheta(G) = \vartheta(G')$이고, $G$가 $G'$의 유도 부분그래프이거나 $G'$이 $G$의 생성 부분그래프이면 $\vartheta(G) \le \vartheta(G')$이다.
6. (두 끝의 경우)
   - (i) $\vartheta(G) = 1$인 것은 정확히 $G$가 완전그래프일 때이다.
   - (ii) $\vartheta(G) = |V|$인 것은 정확히 $E = \emptyset$일 때이다.
7. (여그래프) $\vartheta(G)\,\vartheta(\overline{G}) \ge |V|$이다. $G \cong \overline{G}$이면
   $$
   \sqrt{|V|} \le \Theta(G) \le \vartheta(G)
   $$
   이다.
:::

:::english
Graphs, adjacency and complete graphs are as in the entry on graphs; $\cong$ is as in the entry on isomorphisms of graphs, subgraphs as in the entry on subgraphs, the chromatic number $\chi(G)$ as in the entry on vertex colourings, and $\alpha(G)$ and the complement $\overline{G}$ as in the entry on homogeneous sets. Strong products, strong powers and functions preserving non-adjacency are as in the entry on strong products, the Shannon capacity $\Theta(G)$ as in the entry on it, and orthonormal representations, handles and their values as in the entry on orthonormal representations. Infima are as in the entry on upper bounds and suprema, and numbers of elements are regarded as real numbers. Below, $G = (V, E)$ and $G' = (V', E')$ are graphs and $k$ is a natural number.

**The Lovász number.** The set of all values obtained as we vary the natural number $d$, the orthonormal representation of $G$ in $\mathbb{R}^d$ and its handle is nonempty and has $1$ as a lower bound (see the proof below). We write its infimum as $\vartheta(G)$ and call it the **Lovász number** of $G$. We do not claim that this infimum is the value of some representation and handle. The symbol $\vartheta$ is always written with a graph in parentheses.

The following hold.

1. (How to bound it from above) Let $X$ be an inner product space, $u$ an orthonormal representation of $G$ in $X$ and $c \in X$ a unit vector. If $t$ is a positive real number and $t\,\langle c, u_v \rangle^2 \ge 1$ for every $v \in V$, then $\vartheta(G) \le t$. Conversely, if $\vartheta(G) < t$, then there are a natural number $d$, an orthonormal representation of $G$ in $\mathbb{R}^d$ and a handle of it whose value is less than $t$.
2. (Lovász's theorem) $\alpha(G^{\boxtimes k}) \le \vartheta(G)^k$ for every $k$. Hence $\Theta(G) \le \vartheta(G)$.
3. (Strong products) $\vartheta(G \boxtimes G') \le \vartheta(G)\,\vartheta(G')$ and $\vartheta(G^{\boxtimes k}) \le \vartheta(G)^k$.
4. (Sandwich)
   $$
   \begin{aligned}
   1 \le \alpha(G) &\le \Theta(G) \le \vartheta(G) \\
   &\le \chi(\overline{G}) \le |V|.
   \end{aligned}
   $$
   In particular, if $\alpha(G) = \chi(\overline{G})$, then $\Theta(G) = \vartheta(G) = \alpha(G)$.
5. (Comparison) If there is a function preserving non-adjacency from $G$ to $G'$, then $\vartheta(G) \le \vartheta(G')$. In particular, if $G \cong G'$, then $\vartheta(G) = \vartheta(G')$, and if $G$ is an induced subgraph of $G'$ or $G'$ is a spanning subgraph of $G$, then $\vartheta(G) \le \vartheta(G')$.
6. (The two extreme cases)
   - (i) $\vartheta(G) = 1$ if and only if $G$ is a complete graph.
   - (ii) $\vartheta(G) = |V|$ if and only if $E = \emptyset$.
7. (Complements) $\vartheta(G)\,\vartheta(\overline{G}) \ge |V|$. If $G \cong \overline{G}$, then
   $$
   \sqrt{|V|} \le \Theta(G) \le \vartheta(G).
   $$
:::

## 직관

섀넌 용량을 위에서 어림하려면 모든 강한 거듭제곱의 안정집합을 한꺼번에 눌러야 합니다. 거듭제곱의 꼭짓점은 $k$마다 $|V|$배로 늘어나므로 하나씩 살필 수는 없습니다. 필요한 것은 "$G$에서 $\alpha(G)$를 누르고, 그래프를 곱하면 함께 곱해지는" 수입니다.

정규직교 표현의 값이 그런 수입니다. 표현 하나는 안정집합을 누르고, 두 표현을 곱하면 강한 곱의 표현이 되며 값도 곱해집니다. 그래서 $G$에서 값이 $t$인 표현을 하나 찾으면 $G^{\boxtimes k}$에서 값이 $t^k$인 표현이 생기고, $\alpha(G^{\boxtimes k}) \le t^k$이 모든 $k$에서 한 번에 나옵니다. 가장 좋은 $t$의 하한이 로바스 수입니다.

$\chi(\overline{G})$도 모든 거듭제곱에 통하는 상계이지만 정수 값만 가집니다. 로바스 수를 정하는 값들은 실수이고, (4)에 의해 언제나 $\chi(\overline{G})$ 이하이므로 더 못하지 않습니다. 벡터를 실제로 하나 적기만 하면 (1)이 바로 상계를 준다는 점도 쓰기 좋습니다. 최선의 표현을 찾지 않아도 됩니다.

## 증명

:::idea
값의 집합의 하한이므로, 표현 하나하나에서 성립하는 부등식을 하한으로 옮긴다. (3)은 [[orthonormal-representation-of-a-graph|그래프의 정규직교 표현]]의 (4)로, (2)는 (3)과 $\alpha \le \vartheta$로, (7)은 $G$의 표현과 $\overline{G}$의 표현을 꼭짓점마다 곱해 만든 정규직교 열로 보인다.
:::

:::proof
$G$의 표현과 손잡이의 값 전체의 집합을 $T_G$라 하자. [[orthonormal-representation-of-a-graph|그래프의 정규직교 표현]]을 이 증명에서 (표현)이라 줄여 부른다. (표현)의 (1)에 의해 $|V| \in T_G$이고, (표현)의 (2)의 (ii)에 의해 $T_G$의 모든 원소는 $\alpha(G)$ 이상이며 $\alpha(G) \ge 1$이다. 따라서 [[infimum-exists|하한의 존재]]의 (4)에 의해 $\vartheta(G)$가 정해지고
$$
1 \le \alpha(G) \le \vartheta(G)
$$
이다. 이 부등식을 (가)라 하자.

**(1).** (표현)의 (2)의 (ii)에 의해 $c$는 $u$의 손잡이이고 그 값 $t_0$은 $t$ 이하이다. (표현)의 (3)에 의해 값이 $t_0$인 $\mathbb{R}^d$ 안의 표현과 손잡이가 있으므로 $t_0 \in T_G$이고 $\vartheta(G) \le t_0 \le t$이다. 뒤의 문장은 하한보다 큰 수는 하계가 아니라는 것이다([[upper-bound-and-supremum|상계와 상한]]의 (4)).

**(5).** $t' \in T_{G'}$이라 하자. (표현)의 (5)에 의해 같은 공간 안에 값이 $t'$ 이하인 $G$의 표현과 손잡이가 있으므로 $\vartheta(G) \le t'$이다. 곧 $\vartheta(G)$는 $T_{G'}$의 하계이고 $\vartheta(G) \le \vartheta(G')$이다. 나머지는 [[strong-product-of-graphs|그래프의 강한 곱]]의 (4)의 (iii)이고, $G \cong G'$이면 양쪽으로 쓴다.

**(3).** $t \in T_G$, $t' \in T_{G'}$이라 하자. (표현)의 (4)에 의해 $M_{d \times d'}$ 안에 값이 $tt'$인 $G \boxtimes G'$의 표현과 손잡이가 있고, 이 값에 대하여 (표현)의 (2)의 (ii)와 위의 (1)을 쓰면 $\vartheta(G \boxtimes G') \le tt'$이다. $t'$을 고정하면 $\vartheta(G \boxtimes G')\,t'^{-1}$은 $T_G$의 하계이므로 $\vartheta(G)$ 이하이다. 곧 모든 $t' \in T_{G'}$에서 $\vartheta(G \boxtimes G')\,\vartheta(G)^{-1} \le t'$이고($\vartheta(G) \ge 1$), 왼쪽은 $T_{G'}$의 하계이므로 $\vartheta(G')$ 이하이다.

둘째 부등식은 $k$에 대한 귀납법으로 보인다. [[strong-product-of-graphs|그래프의 강한 곱]]의 (2)의 (i)과 (5)에 의해 $\vartheta(G^{\boxtimes 1}) = \vartheta(G)$이다. $k$에서 성립하면 같은 항목의 (2)의 (ii), (i)과 (5), 앞의 부등식에 의해
$$
\begin{aligned}
\vartheta(G^{\boxtimes (k + 1)}) &= \vartheta(G^{\boxtimes k} \boxtimes G^{\boxtimes 1}) \\
&\le \vartheta(G^{\boxtimes k})\,\vartheta(G) \\
&\le \vartheta(G)^{k + 1}
\end{aligned}
$$
이다.

**(2).** (가)를 $G^{\boxtimes k}$에 쓰고 (3)을 쓰면 $\alpha(G^{\boxtimes k}) \le \vartheta(G^{\boxtimes k}) \le \vartheta(G)^k$이다. [[shannon-capacity-of-a-graph|그래프의 섀넌 용량]]의 (2)에 의해 $\Theta(G) \le \vartheta(G)$이다.

**(4).** 앞의 세 부등식은 (가)와 [[shannon-capacity-of-a-graph|그래프의 섀넌 용량]]의 (1)과 (2)이다. (표현)의 (6)에 의해 $\chi(\overline{G}) \in T_G$이므로 $\vartheta(G) \le \chi(\overline{G})$이다. 마지막은 [[graph-coloring|꼭짓점 색칠과 채색수]]의 (1)이다. $\alpha(G) = \chi(\overline{G})$이면 사이의 수가 모두 같다.

**(6).** (i) $G$가 완전그래프이면 $\overline{G}$에는 변이 없어 $\chi(\overline{G}) = 1$이고 (4)에 의해 $\vartheta(G) = 1$이다. 완전그래프가 아니면 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 (1)의 (iv)에 의해 $\alpha(G) \ge 2$이고 (4)에 의해 $\vartheta(G) \ge 2$이다.

(ii) $E = \emptyset$이면 $\alpha(G) = |V|$이므로 (4)에 의해 $\vartheta(G) = |V|$이다. $E \ne \emptyset$이면 [[shannon-capacity-of-a-graph|그래프의 섀넌 용량]]의 (6)의 (ii)에 의해 $\chi(\overline{G}) \le |V| - 1$이고 (4)에 의해 $\vartheta(G) < |V|$이다.

**(7).** $t \in T_G$를 $\mathbb{R}^d$ 안의 표현 $u$와 손잡이 $c$의 값, $t' \in T_{\overline{G}}$을 $\mathbb{R}^{d'}$ 안의 $\overline{G}$의 표현 $u'$과 손잡이 $c'$의 값이라 하자. (표현)의 (4)의 행렬 $\mathsf{m}(u_v, u'_v)$를 $v \in V$마다 생각한다. 그 등식에 의해 이 행렬들과 $\mathsf{m}(c, c')$은 단위벡터이다. $v \ne w$이면 $v$와 $w$는 $G$에서 인접하지 않거나 $\overline{G}$에서 인접하지 않으므로 $\langle u_v, u_w \rangle$와 $\langle u'_v, u'_w \rangle$ 가운데 하나가 $0$이고, 두 행렬은 직교한다. 그러므로 $V$에 번호를 매기면 이 행렬들은 정규직교 열이고, [[orthogonal-projection|직교사영]]의 (5)의 베셀 부등식에 의해
$$
\sum_{v \in V} \langle c, u_v \rangle^2\,\langle c', u'_v \rangle^2 \le 1
$$
이다. (표현)의 (2)의 (ii)에 의해 왼쪽의 각 항은 $t^{-1}t'^{-1}$ 이상이므로 $|V| \le tt'$이다. (3)에서처럼 $t'$과 $t$에 대하여 차례로 하한을 잡으면 $|V| \le \vartheta(G)\,\vartheta(\overline{G})$이다. $G \cong \overline{G}$이면 [[shannon-capacity-of-a-graph|그래프의 섀넌 용량]]의 (6)의 (iii)에 의해 $\Theta(G) \ge \sqrt{|V|}$이고, 나머지 부등식은 (2)이다.
:::

## 예시와 반례

:::example[꼭짓점 네 개를 한 줄로 이은 그래프의 로바스 수]
$V = \{1, 2, 3, 4\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$인 그래프를 $G$라 합시다. $\{1, 3\}$이 안정집합이고, $\{1, 2\}$와 $\{3, 4\}$에 색을 하나씩 주면 여그래프의 올바른 색칠이므로 $\alpha(G) = \chi(\overline{G}) = 2$입니다. (4)에 의해 $\Theta(G) = \vartheta(G) = 2$입니다.

$1, 2, 3, 4$를 차례로 $2, 4, 1, 3$으로 보내면 세 변은 $\{2, 4\}$, $\{4, 1\}$, $\{1, 3\}$으로 가고, 이 셋이 정확히 $\overline{G}$의 변입니다. 그래서 $G \cong \overline{G}$이고, (7)의 두 부등식 $\sqrt{4} \le \Theta(G)$와 $\vartheta(G)\,\vartheta(\overline{G}) \ge 4$가 모두 등호로 성립하는 경우입니다.
:::

:::example[5-사이클에서 알 수 있는 범위]
$V = \{0, 1, 2, 3, 4\}$이고 변이 $\{0, 1\}$, $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{0, 4\}$인 그래프를 $G$라 합시다. $0, 1, 2, 3, 4$를 차례로 $0, 2, 4, 1, 3$으로 보내면 다섯 변이 $\overline{G}$의 다섯 변으로 가므로 $G \cong \overline{G}$입니다. $\{0, 1\}$, $\{2, 3\}$, $\{4\}$에 색을 하나씩 주면 $\overline{G}$의 올바른 $3$-색칠입니다. (4)와 (7)에 의해
$$
\sqrt{5} \le \Theta(G) \le \vartheta(G) \le 3
$$
입니다. $\alpha(G) = 2$이므로 $\Theta(G)$와 $\vartheta(G)$는 모두 $\alpha(G)$보다 큽니다. 이 범위를 좁히려면 값이 $3$보다 작은 표현을 실제로 적어야 합니다.
:::

:::counterexample[인접한 두 꼭짓점을 직교하게 한 벡터]
어느 쌍을 직교하게 하는지를 바꾸면 (2)가 성립하지 않습니다. $G$가 $\{1, 2, 3\}$ 위의 변이 없는 그래프라 합시다. "인접한 두 꼭짓점의 벡터가 직교한다"를 조건으로 하면 이 그래프에는 아무 조건이 없어서, 세 벡터와 $c$를 모두 같은 단위벡터로 둘 수 있습니다. 이때 내적의 제곱의 역수는 모두 $1$이지만 $\alpha(G) = 3$입니다. 그 조건으로 얻는 것은 $\overline{G}$의 정규직교 표현이고, $\overline{G}$는 완전그래프여서 $\vartheta(\overline{G}) = 1$입니다.
:::

## 확인 질문

:::check[로바스 수가 작으면 여그래프의 로바스 수는 클까요?]
$\vartheta(\overline{G}) \ge |V| / \vartheta(G) \ge |V| / \chi(\overline{G})$임을 보이고, $G$가 $\{1, \dots, n\}$ 위의 완전그래프일 때 세 수를 구하세요.

풀이: 첫 부등식은 (7)을 $\vartheta(G)$로 나눈 것이고($\vartheta(G) \ge 1$), 둘째 부등식은 (4)의 $\vartheta(G) \le \chi(\overline{G})$에서 나온다. $G$가 완전그래프이면 $\overline{G}$에는 변이 없으므로 (6)의 (ii)에 의해 $\vartheta(\overline{G}) = n$이고, $\vartheta(G) = \chi(\overline{G}) = 1$이므로 나머지 두 수도 $n$이다.
:::

:::check[값이 5/2인 표현 하나는 세제곱의 안정집합을 얼마나 누를까요?]
$G$의 어떤 정규직교 표현과 손잡이의 값이 $5/2$라고 합시다. $\alpha(G^{\boxtimes 3})$은 많아야 얼마일까요? $\alpha(G)$에 대해서는 무엇을 말할 수 있을까요?

풀이: (1)에 의해 $\vartheta(G) \le 5/2$이고 (2)에 의해 $\alpha(G^{\boxtimes 3}) \le (5/2)^3 = 125/8 = 15.625$이다. $\alpha$는 정수이므로 많아야 $15$이다. 같은 까닭으로 $\alpha(G) \le 5/2$이고 $\alpha(G) \le 2$이다.
:::
