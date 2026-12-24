---
title: 라도 그래프의 유일성과 균질성
title_en: Uniqueness and homogeneity of the Rado graph
aliases: [라도 그래프의 특징짓기, 라도 그래프의 균질성, 라도 그래프의 보편성, uniqueness of the Rado graph, homogeneity of the Rado graph, universality of the Rado graph]
kind: theorem
field: logic-foundations
msc: ["05C63", "03C07"]
level: undergrad
summary: 확장 공리를 모두 만족하는 가산 그래프는 모두 라도 그래프와 동형이다. 유한 개의 꼭짓점 사이에서 인접을 지키는 전단사는 전체의 자기동형사상으로 넓어지고, 모든 가산 그래프는 라도 그래프의 유도 부분그래프와 동형이다. 인접과 비인접을 맞바꾸거나 꼭짓점을 유한 개 지워도 다시 라도 그래프와 동형이다.
requires: [structure-for-a-language, satisfaction-depends-on-free-variables, term-and-first-order-formula, formula-with-parameters, isomorphic-structures, substructure, partial-isomorphism, back-and-forth-theorem, tarski-vaught-test, extension-order-on-partial-functions, orders-and-graphs-as-structures, extension-axioms-for-graphs, rado-graph, countable-graph, countably-infinite-set, operations-on-countable-sets, finite-set, subset-of-finite-set, image-of-finite-set, image-and-preimage, injective-surjective-bijective, string-of-symbols]
proof: full
sources:
  - ref: cameron-random-graph
    loc: "1.1 Introduction 절, Fact 2 와 그 증명, p.1–2; 1.3 Indestructibility 절, Proposition 1, 2, 3 과 그 증명, p.4–5, Proposition 4 와 그 증명, p.5–6, Proposition 5, p.6; 1.4 Graph-theoretic properties 절, Proposition 6 과 그 증명, p.6; 1.5 Homogeneity and categoricity 절, homogeneous 의 정의와 Proposition 9, p.7, Theorem 4 다음 문단, p.9"
    checked: original
    note: "Fact 2 가 (3)의 첫 문장이고, 그 증명의 첫 문단이 (1)의 (i)이다. 출처는 라도 그래프 R 을 확률로 소개하고 조건 (∗)로 특징지으며, Fact 2 를 조건 (∗)를 만족하는 두 가산 그래프는 동형이라고 진술한다. Fact 2 의 증명은 선택 공리를 피하려고 번호가 가장 작은 꼭짓점을 고른다고 괄호 안에 적는다. 이 항목은 그 부분을 왔다 갔다 하기 정리의 인용으로 대신한다. Proposition 9 가 (4)의 첫 문장, Proposition 6 이 (5)이다. Proposition 5 가 (6)의 (i), Proposition 2 의 (a)가 (6)의 (ii), Proposition 1 이 (6)의 (iii), Proposition 3 이 (6)의 (iv)이다. Proposition 3 은 유한 개의 조각으로 나누고 이 항목은 둘로 나눈다. Proposition 4 는 둘로 나눌 때마다 한쪽이 자신과 동형인 가산 그래프가 완전그래프와 변이 없는 그래프와 R 뿐이라는 역방향이고, 이 항목은 싣지 않는다. p.9 는 R 의 두 n-열이 자기동형사상으로 옮겨지는 것이 정확히 유도 부분그래프의 동형일 때라고 적으며, (4)를 열로 말한 것이다. Proposition 2 는 유한 개의 변을 바꾸는 것과 유한집합에 대한 switching 도 다룬다. 예시 '유한 개의 쌍의 인접을 뒤집기'가 그 (b)이다. p.5 는 이웃 전체에 대해 switching 하면 고립된 꼭짓점이 생기고 그 꼭짓점을 지우면 다시 R 이 된다고 적는데, 반례 '꼭짓점 하나의 변을 모두 지우기'와 결론이 닮았다. p.6 은 R 이 서로 인접한 꼭짓점의 무한집합과 서로 인접하지 않은 꼭짓점의 무한집합을 갖는다고 적으며, 예시 '서로 인접한 꼭짓점의 무한집합'과 겹친다."
  - ref: zambella-creche-model-theory
    loc: "Some relational structures 장, Random graphs 절, Lemma lem_graforicco 와 그 증명, relational.tex:241–257; Corollary coroll_graforicco 와 Theorem gaomegacat, relational.tex:271–281; Corollary corol_RG_QE, relational.tex:289–291; 연습문제 ex_r(b,N), relational.tex:298–302, 그 다음 연습문제, 304–307; 연습문제 ex_CameronRG, relational.tex:359–375"
    checked: original
    note: "Lemma lem_graforicco 가 (1)의 (i)이고 한쪽만 확장 공리의 모형이면 된다는 가정까지 같다. Theorem gaomegacat 이 (3)이다. Corollary coroll_graforicco 는 (5)의 첫 문장에 대응하는데, 받는 쪽이 가산일 것을 요구하지 않는다. 이 항목은 요구한다. Corollary corol_RG_QE 는 가산인 두 모형 사이의 부분 동형사상이 모든 논리식을 지킨다는 것으로 (2)의 (ii)에 대응하고, (2)의 (ii)는 정의역이 가산일 것을 요구하지 않는다. 연습문제 ex_r(b,N)은 매개변수 집합 A 와 만나지 않는 정의가능한 공집합 아닌 집합이 다시 확장 공리의 모형이 됨을 보이라고 한다. (6)의 (iii)의 집합은 그런 집합의 한 가지이다. 그 다음 연습문제는 논리식 하나와 그 부정이 정의하는 두 집합이 모두 확장 공리의 모형이 될 수 있는지 묻는다. 확인 질문 '라도 그래프의 짝수인 꼭짓점 전체가 유도하는 부분그래프는 라도 그래프와 동형인가?'가 0 과 인접한지로 꼭짓점을 나누는 것과 닿아 있다. 연습문제 ex_CameronRG 는 가산 무한 그래프에 대해, 둘로 나눌 때마다 한쪽이 처음 그래프와 동형인 것이 확장 공리의 모형이거나 변이 모두 있거나 하나도 없는 것과 동치임을 보이라고 한다. (6)의 (iv)는 그 한 방향의 일부이다."
  - ref: pikhurko-verbitsky-logical-complexity
    loc: "6.1절, Lemma 6.6 과 그 증명, p.32"
    checked: original
    note: "출처는 두 유한 그래프가 모두 k-extension property 를 가지면 조약돌이 k + 1 쌍인 게임에서 Duplicator 가 얼마든지 버틴다는 것을, Spoiler 가 놓은 꼭짓점과 인접이 맞는 꼭짓점을 확장 성질에서 얻어 보인다. (1)의 (i)에서 꼭짓점 하나를 더 보내는 것과 같은 논법이고, 이 항목은 확장 공리가 모두 참인 무한한 구조에서 쓴다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-23
---

:::statement
구조와 정의역은 [[structure-for-a-language|L-구조]]의 것이고, 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. 원자 $L_{\mathrm{gr}}$-논리식은 [[term-and-first-order-formula|항과 1차 논리식]]의 것이며, $n$-논리식과 $\mathfrak{M} \models A[\vec{a}]$는 [[formula-with-parameters|원소를 넣은 논리식]]의 것이다. 동형사상과 동형 $\cong$는 [[isomorphic-structures|구조의 동형과 같은 문장을 만족함]]의 것이고, 매장과 부분구조 $\mathfrak{M}[B]$는 [[substructure|부분구조와 매장]]의 것이며, 자기동형사상은 [[tarski-vaught-test|타르스키–보트 판정]]의 것이다. 유한 부분 동형사상과 왔다 갔다 하기 조건은 [[partial-isomorphism|부분 동형사상]]의 것이고, 확장은 [[extension-order-on-partial-functions|부분함수의 확장 순서]]의 것이다. 그래프의 언어 $L_{\mathrm{gr}}$, 그래프의 이론 $T_{\mathrm{gr}}$, 인접은 [[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]의 것이고, $T_{\mathrm{rg}}$, $(U, W)$에 맞는 꼭짓점, $\overline{\mathfrak{M}}$은 [[extension-axioms-for-graphs|그래프의 확장 공리]]의 것이며, 라도 그래프와 $\mathfrak{G}_{\mathrm{Ra}}$는 [[rado-graph|라도 그래프]]의 것이다. 가산 그래프와 유도 부분그래프는 [[countable-graph|가산 그래프]]의 것이고, 가산은 [[countably-infinite-set|가산 무한 집합]]의 것이다. 아래에서 $\mathfrak{M}$과 $\mathfrak{M}'$은 정의역이 $D$, $D'$인 $L_{\mathrm{gr}}$-구조이고 $n$은 $0$ 이상인 정수이다. 이어 붙이기 $\frown$는 [[string-of-symbols|기호열]]의 것이고, $\vec{a} \frown \langle b \rangle$는 길이 $n$인 열 $\vec{a}$의 끝에 $b$를 붙인 길이 $n + 1$인 열이다.

다음이 성립한다.

1. (꼭짓점 하나 더 보내기) $\mathfrak{M} \models T_{\mathrm{gr}}$이고 $\mathfrak{M}' \models T_{\mathrm{rg}}$라 하자. $\mathfrak{M}$에서는 확장 공리가 참이 아니어도 된다.
   - (i) $h$가 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 유한 부분 동형사상이고 $a \in D$이면, $h \cup \{(a, a')\}$이 부분 동형사상인 $a' \in D'$이 있다.
   - (ii) $\vec{a}$와 $\vec{a}'$이 각각 $D$와 $D'$의 원소의 길이 $n$인 열이고 두 구조에서 같은 원자 $n$-논리식을 만족시킨다고 하자. $b \in D$이면, $\vec{a} \frown \langle b \rangle$와 $\vec{a}' \frown \langle b' \rangle$이 두 구조에서 같은 원자 $(n + 1)$-논리식을 만족시키는 $b' \in D'$이 있다.
2. (왔다 갔다 하기) $\mathfrak{M}$과 $\mathfrak{M}'$이 모두 $T_{\mathrm{rg}}$의 모형이라 하자. 정의역이 가산일 필요는 없다.
   - (i) $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 유한 부분 동형사상 전체의 집합은 $\emptyset$을 원소로 갖고 왔다 갔다 하기 조건을 만족한다.
   - (ii) $D$의 원소의 길이 $n$인 열 $\vec{a}$와 $D'$의 원소의 길이 $n$인 열 $\vec{a}'$이 같은 원자 $n$-논리식을 만족시키면, 모든 $n$-논리식 $A$에서 $\mathfrak{M} \models A[\vec{a}]$인 것은 정확히 $\mathfrak{M}' \models A[\vec{a}']$일 때이다.
3. (유일성) 정의역이 가산인 $T_{\mathrm{rg}}$의 두 모형은 동형이고, 둘 사이의 유한 부분 동형사상은 모두 동형사상으로 넓어진다. 특히 정의역이 가산인 $T_{\mathrm{rg}}$의 모형은 정확히 $\mathfrak{G}_{\mathrm{Ra}}$와 동형인 구조이다.
4. (균질성) $\mathfrak{M}$이 정의역이 가산인 $T_{\mathrm{rg}}$의 모형이고, $S$, $S'$이 $D$의 유한 부분집합이며, $g : S \to S'$이 전단사이고 모든 $u, v \in S$에서 "$u$와 $v$가 인접하는 것은 정확히 $g(u)$와 $g(v)$가 인접할 때"가 성립한다고 하자. 그러면 $g$의 확장인 $\mathfrak{M}$의 자기동형사상이 있다. 특히 $u, v \in D$이면 $H(u) = v$인 자기동형사상 $H$가 있다.
5. (모든 가산 그래프를 품는다) $\mathfrak{M} \models T_{\mathrm{gr}}$, $\mathfrak{M}' \models T_{\mathrm{rg}}$이고 $D$와 $D'$이 가산이면, $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 모든 유한 부분 동형사상은 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 매장으로 넓어진다. 특히 모든 가산 그래프는, 따라서 모든 그래프는, 라도 그래프의 어떤 유도 부분그래프와 동형이다(두 그래프를 $L_{\mathrm{gr}}$-구조로 보았을 때의 동형이다).
6. (조금 바꾸어도 그대로이다) $\mathfrak{M}$이 정의역이 가산인 $T_{\mathrm{rg}}$의 모형이라 하자.
   - (i) $\overline{\mathfrak{M}} \cong \mathfrak{M}$이다.
   - (ii) $F$가 $D$의 유한 부분집합이면 $D - F$는 공집합이 아니고 $\mathfrak{M}[D - F] \cong \mathfrak{M}$이다.
   - (iii) $U$, $W$가 $D$의 서로소인 유한 부분집합이고 $Z$가 $(U, W)$에 맞는 꼭짓점 전체의 집합이면, $Z$는 공집합이 아니고 $\mathfrak{M}[Z] \cong \mathfrak{M}$이다.
   - (iv) $D = D_1 \cup D_2$이고 $D_1 \cap D_2 = \emptyset$이면, $D_i \ne \emptyset$이고 $\mathfrak{M}[D_i] \cong \mathfrak{M}$인 $i \in \{1, 2\}$가 있다.
:::

:::english
Let $\mathfrak{M}$ and $\mathfrak{M}'$ be $L_{\mathrm{gr}}$-structures with domains $D$ and $D'$, and let $n \ge 0$ be an integer. We write $\vec{a} \frown \langle b \rangle$ for the sequence of length $n + 1$ obtained by appending $b$ to a sequence $\vec{a}$ of length $n$.

1. (One more vertex) Let $\mathfrak{M} \models T_{\mathrm{gr}}$ and $\mathfrak{M}' \models T_{\mathrm{rg}}$. The extension axioms need not hold in $\mathfrak{M}$.
   - (i) If $h$ is a finite partial isomorphism from $\mathfrak{M}$ to $\mathfrak{M}'$ and $a \in D$, then there is $a' \in D'$ such that $h \cup \{(a, a')\}$ is a partial isomorphism.
   - (ii) Let $\vec{a}$ and $\vec{a}'$ be sequences of length $n$ of elements of $D$ and $D'$ satisfying the same atomic $n$-formulas in the two structures. If $b \in D$, then there is $b' \in D'$ such that $\vec{a} \frown \langle b \rangle$ and $\vec{a}' \frown \langle b' \rangle$ satisfy the same atomic $(n + 1)$-formulas.
2. (Back and forth) Let $\mathfrak{M}$ and $\mathfrak{M}'$ both be models of $T_{\mathrm{rg}}$. The domains need not be countable.
   - (i) The set of all finite partial isomorphisms from $\mathfrak{M}$ to $\mathfrak{M}'$ contains $\emptyset$ and has the back-and-forth property.
   - (ii) If a sequence $\vec{a}$ of length $n$ of elements of $D$ and a sequence $\vec{a}'$ of length $n$ of elements of $D'$ satisfy the same atomic $n$-formulas, then for every $n$-formula $A$ we have $\mathfrak{M} \models A[\vec{a}]$ if and only if $\mathfrak{M}' \models A[\vec{a}']$.
3. (Uniqueness) Any two models of $T_{\mathrm{rg}}$ with countable domain are isomorphic, and every finite partial isomorphism between them extends to an isomorphism. In particular, the models of $T_{\mathrm{rg}}$ with countable domain are exactly the structures isomorphic to $\mathfrak{G}_{\mathrm{Ra}}$.
4. (Homogeneity) Let $\mathfrak{M}$ be a model of $T_{\mathrm{rg}}$ with countable domain, let $S$, $S'$ be finite subsets of $D$, and let $g : S \to S'$ be a bijection such that for all $u, v \in S$, $u$ and $v$ are adjacent if and only if $g(u)$ and $g(v)$ are adjacent. Then $g$ extends to an automorphism of $\mathfrak{M}$. In particular, for $u, v \in D$ there is an automorphism $H$ with $H(u) = v$.
5. (All countable graphs embed) Let $\mathfrak{M} \models T_{\mathrm{gr}}$ and $\mathfrak{M}' \models T_{\mathrm{rg}}$ with $D$ and $D'$ countable. Then every finite partial isomorphism from $\mathfrak{M}$ to $\mathfrak{M}'$ extends to an embedding of $\mathfrak{M}$ into $\mathfrak{M}'$. In particular, every countable graph, hence every graph, is isomorphic to an induced subgraph of the Rado graph (as $L_{\mathrm{gr}}$-structures).
6. (Small changes make no difference) Let $\mathfrak{M}$ be a model of $T_{\mathrm{rg}}$ with countable domain.
   - (i) $\overline{\mathfrak{M}} \cong \mathfrak{M}$.
   - (ii) If $F$ is a finite subset of $D$, then $D - F$ is nonempty and $\mathfrak{M}[D - F] \cong \mathfrak{M}$.
   - (iii) If $U$, $W$ are disjoint finite subsets of $D$ and $Z$ is the set of all vertices correctly joined to $(U, W)$, then $Z$ is nonempty and $\mathfrak{M}[Z] \cong \mathfrak{M}$.
   - (iv) If $D = D_1 \cup D_2$ and $D_1 \cap D_2 = \emptyset$, then there is $i \in \{1, 2\}$ such that $D_i \ne \emptyset$ and $\mathfrak{M}[D_i] \cong \mathfrak{M}$.
:::

## 직관

두 그래프의 꼭짓점을 하나씩 짝지어 나간다고 합시다. 지금까지 짝지은 꼭짓점이 유한 개이면, 왼쪽에서 새 꼭짓점을 하나 고를 때 그것이 짝지은 꼭짓점들과 인접한지 아닌지만 적으면 됩니다. 오른쪽에서 똑같이 인접하는 꼭짓점을 찾는 일은 확장 공리가 언제나 해 줍니다. 부품을 주문서대로 내어 주는 창고가 있는 셈입니다.

양쪽에 그런 창고가 있으면 번갈아 짝을 지어 두 그래프를 모두 쓰게 되고, 그래서 둘은 동형입니다. 한쪽에만 있으면 창고가 없는 쪽을 있는 쪽 안에 넣을 수 있습니다. 확장 공리는 유한 개의 꼭짓점에 관한 말이므로, 꼭짓점을 유한 개 지워도 남은 것에서 조건에 맞는 꼭짓점을 찾을 수 있습니다.

## 증명

:::idea
새 꼭짓점 $a$가 지금까지의 정의역 안에서 누구와 인접하는지를 보고, 그 이웃들의 상을 $U$, 이웃이 아닌 것들의 상을 $W$로 둔다. $\mathfrak{M}'$에서 $(U, W)$에 맞는 꼭짓점이 $a$의 상이다. 나머지는 [[back-and-forth-theorem|왔다 갔다 하기 정리]]를 인용하고, (6)은 바꾼 그래프가 다시 확장 공리를 만족하는지만 확인한다.
:::

:::hint[1]
$h$의 정의역이 유한집합일 때 새 꼭짓점 $a$의 상 $a'$이 만족해야 할 조건을 모두 적어 보십시오. $a'$은 $h$의 값들과 달라야 합니다.
:::

:::hint[2]
가산인 두 모형을 동형으로 만드는 일과 한 모형의 자기동형사상을 만드는 일은 같은 정리에서 나옵니다. 처음에 어떤 유한 부분 동형사상에서 출발합니까?
:::

:::hint[3]
(6)의 (iv)는 귀류법으로 합니다. $D_1$에서 확장 공리를 깨뜨리는 $(U_1, W_1)$과 $D_2$에서 깨뜨리는 $(U_2, W_2)$를 합치면 어떻게 됩니까?
:::

:::proof
$L_{\mathrm{gr}}$에는 항 기호가 없다. $\mathfrak{M}$과 $\mathfrak{M}'$이 $T_{\mathrm{gr}}$의 모형일 때, [[partial-isomorphism|부분 동형사상]]의 (3)의 (iii)에 의해 유한 부분 동형사상은 정확히 $D$의 유한 부분집합에서 정의되고 $D'$의 값을 갖는 단사로서 인접한 두 꼭짓점과 인접하지 않은 두 꼭짓점을 각각 그런 것으로 보내는 함수이다.

**(1)** (i) $S = \operatorname{dom} h$로 두자. $a \in S$이면 $a' = h(a)$로 둔다. $a \notin S$라 하고
$$
\begin{aligned}
U &= \{h(s) : s \in S, \\
&\qquad s\text{와 } a\text{는 인접한다}\}, \\
W &= h(S) - U
\end{aligned}
$$
로 두자. [[image-of-finite-set|유한집합의 상]]의 (1)과 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $U$, $W$는 유한집합이고, 서로소이며 $U \cup W = h(S)$이다. $h$가 단사이므로 $s \in S$에서 $h(s) \in U$인 것은 정확히 $s$와 $a$가 인접할 때이다. $\mathfrak{M}' \models T_{\mathrm{rg}}$이므로 [[extension-axioms-for-graphs|그래프의 확장 공리]]의 (1)에 의해 $\mathfrak{M}'$에서 $(U, W)$에 맞는 꼭짓점 $a'$이 있다. $a' \notin h(S)$이므로 $h \cup \{(a, a')\}$은 단사인 함수이다. $s \in S$이면 $s$와 $a$가 인접하는 것은 정확히 $h(s) \in U$일 때이고, 정확히 $h(s)$와 $a'$이 인접할 때이다. $a$와 $a$, $a'$과 $a'$은 인접하지 않고 인접은 대칭적이며, $S$의 두 원소에서는 $h$가 부분 동형사상이다. 따라서 $h \cup \{(a, a')\}$은 부분 동형사상이다.

(ii) $h = \{(a_1, a'_1), \dots, (a_n, a'_n)\}$으로 두면 부분 동형사상의 (1)의 (ii)에 의해 $h$는 유한 부분 동형사상이다($n = 0$이면 $h = \emptyset$이다). (i)에서 $a = b$로 두어 $h \cup \{(b, b')\}$이 부분 동형사상인 $b'$을 얻는다. 같은 (1)의 (ii)를 길이 $n + 1$인 두 열에 쓰면 결론을 얻는다.

**(2)** (i) $L_{\mathrm{gr}}$에 $0$자리 항 기호가 없으므로 부분 동형사상의 (6)의 (ii)에 의해 $\emptyset$은 부분 동형사상이다. 앞으로 조건은 (1)의 (i)이다. $h$가 유한 부분 동형사상이면 부분 동형사상의 (4)의 (ii)에 의해 $h^{-1}$은 $\mathfrak{M}'$에서 $\mathfrak{M}$으로의 유한 부분 동형사상이고, $\mathfrak{M} \models T_{\mathrm{rg}}$이므로 여기에 (1)의 (i)을 쓰고 다시 역을 잡으면 뒤로 조건을 얻는다.

(ii) $h = \{(a_1, a'_1), \dots, (a_n, a'_n)\}$은 부분 동형사상의 (1)의 (ii)에 의해 (i)의 집합의 원소이고 $h \circ \vec{a} = \vec{a}'$이다. [[back-and-forth-theorem|왔다 갔다 하기 정리]]의 (1)의 (ii)를 쓴다.

**(3)** $D$와 $D'$이 가산이면 (2)의 (i)과 왔다 갔다 하기 정리의 (3)에 의해 모든 유한 부분 동형사상은 동형사상으로 넓어진다. $\emptyset$에서 시작하면 $\mathfrak{M} \cong \mathfrak{M}'$이다. [[rado-graph|라도 그래프]]의 (5)에 의해 $\mathfrak{G}_{\mathrm{Ra}}$는 정의역이 가산인 $T_{\mathrm{rg}}$의 모형이므로, 정의역이 가산인 모든 모형이 이것과 동형이다. 거꾸로 $\mathfrak{G}_{\mathrm{Ra}}$와 동형인 구조는 [[isomorphic-structures|구조의 동형과 같은 문장을 만족함]]의 (4)에 의해 $T_{\mathrm{rg}}$의 모형이고, 정의역 사이에 전단사가 있으므로 정의역이 가산이다.

**(4)** 가정에 의해 $g$는 $\mathfrak{M}$에서 $\mathfrak{M}$으로의 유한 부분 동형사상이다. (3)을 $\mathfrak{M}' = \mathfrak{M}$에 쓰면 $g$의 확장인 $\mathfrak{M}$에서 $\mathfrak{M}$으로의 동형사상, 곧 자기동형사상을 얻는다. 마지막 문장은 $S = \{u\}$, $S' = \{v\}$인 경우이다. 어느 꼭짓점도 자신과 인접하지 않으므로 $g(u) = v$인 $g$는 조건을 만족한다.

**(5)** $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 유한 부분 동형사상 전체의 집합은 (1)의 (i)에 의해 앞으로 조건을 만족하므로, 왔다 갔다 하기 정리의 (4)에 의해 그 원소는 모두 매장으로 넓어진다. $G$가 가산 그래프이면 [[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]의 (2)에 의해 $G$가 주는 구조는 정의역이 가산인 $T_{\mathrm{gr}}$의 모형이고, $\emptyset$은 이것에서 $\mathfrak{G}_{\mathrm{Ra}}$로의 부분 동형사상이다. 따라서 매장이 있고, [[substructure|부분구조와 매장]]의 (2)의 (iii)에 의해 $G$가 주는 구조는 $\mathfrak{G}_{\mathrm{Ra}}$의 어떤 부분구조와 동형이다. 같은 항목의 (6)의 (ii)에 의해 그 부분구조는 라도 그래프의 유도 부분그래프가 주는 구조이다. [[countable-graph|가산 그래프]]의 (1)에 의해 모든 그래프는 가산 그래프이다.

**(6)** (3)에 의해 왼쪽의 구조가 정의역이 가산인 $T_{\mathrm{rg}}$의 모형임을 보이면 된다. (i) $\overline{\mathfrak{M}}$의 정의역은 $D$이고, 그래프의 확장 공리의 (5)에 의해 $\overline{\mathfrak{M}} \models T_{\mathrm{rg}}$이다.

(ii)–(iv)에서는 $D$의 공집합이 아닌 부분집합 $B$에 대하여 $\mathfrak{M}[B]$를 본다. [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (1)에 의해 $B$는 가산이다. $B$의 두 원소가 $\mathfrak{M}[B]$에서 인접하는 것은 정확히 $\mathfrak{M}$에서 인접할 때이므로 $\mathfrak{M}[B] \models T_{\mathrm{gr}}$이다. 따라서 그래프의 확장 공리의 (1)에 의해 다음만 보이면 된다.

(∗) $U'$, $W'$이 $B$의 서로소인 유한 부분집합이면, $\mathfrak{M}$에서 $(U', W')$에 맞는 꼭짓점 가운데 $B$의 원소가 있다.

(ii) $B = D - F$로 두자. 그래프의 확장 공리의 (3)에 의해 $D$와, $(U', W')$에 맞는 꼭짓점 전체의 집합은 무한집합이다. 유한집합의 부분집합은 유한집합이므로 둘 다 $F$의 부분집합이 아니다. 그래서 $B$는 공집합이 아니고 (∗)이 성립한다.

(iii) $B = Z$로 두자. $\mathfrak{M} \models T_{\mathrm{rg}}$이므로 $Z$는 공집합이 아니다. $U', W' \subseteq Z$이고 $Z \cap (U \cup W) = \emptyset$이므로 $U \cup U'$과 $W \cup W'$은 서로소인 유한집합이다. $\mathfrak{M}$에서 $(U \cup U', W \cup W')$에 맞는 꼭짓점 $z$를 잡으면, $z$는 $(U, W)$에 맞으므로 $z \in Z$이고, $(U', W')$에도 맞는다.

(iv) 결론이 거짓이라 하자. $i = 1, 2$에서 $D_i$의 서로소인 유한 부분집합 $U_i$, $W_i$로서 $\mathfrak{M}$에서 $(U_i, W_i)$에 맞는 꼭짓점이 $D_i$에 없는 것이 있다. $D_i = \emptyset$이면 $U_i = W_i = \emptyset$으로 두면 되고, $D_i \ne \emptyset$이면 $B = D_i$에서 (∗)이 거짓이기 때문이다. $D_1 \cap D_2 = \emptyset$이므로 $U_1 \cup U_2$와 $W_1 \cup W_2$는 서로소인 유한집합이다. 여기에 맞는 $z \in D$를 잡으면 $z \in D_i$인 $i$가 있고, $z$는 $(U_i, W_i)$에 맞는 $D_i$의 꼭짓점이다. 이것은 모순이다.
:::

## 예시와 반례

:::example[길이가 3인 경로를 라도 그래프에 넣기]
꼭짓점이 $a$, $b$, $c$, $d$이고 변이 $\{a, b\}$, $\{b, c\}$, $\{c, d\}$인 그래프를 한 꼭짓점씩 라도 그래프에 넣어 봅시다. $a$를 $0$으로 보냅니다. $b$는 $0$과 인접해야 하므로 홀수인 $1$로 보냅니다. $c$는 $1$과 인접하고 $0$과 인접하지 않아야 하므로 $2^1$의 자리가 $1$이고 짝수인 $2$로 보낼 수 있습니다. $d$는 $2$와 인접하고 $0$, $1$과 인접하지 않아야 하므로 $2^2 = 4$로 보냅니다. 집합 $\{0, 1, 2, 4\}$가 유도하는 부분그래프의 변은 $\{0, 1\}$, $\{1, 2\}$, $\{2, 4\}$뿐입니다.
:::

:::example[두 변의 자리를 바꾸는 자기동형사상]
라도 그래프에서 $0$과 $1$은 인접하고 $1$과 $2$도 인접합니다. $S = \{0, 1\}$, $S' = \{1, 2\}$, $g(0) = 1$, $g(1) = 2$로 두면 $g$는 (4)의 조건을 만족하므로 $0$을 $1$로, $1$을 $2$로 보내는 자기동형사상이 있습니다. 반면 $0$과 $2$는 인접하지 않으므로 $0$을 $0$으로, $1$을 $2$로 보내는 자기동형사상은 없습니다. 자기동형사상은 인접한 두 꼭짓점을 인접한 두 꼭짓점으로 보냅니다.
:::

:::example[서로 인접한 꼭짓점의 무한집합]
꼭짓점 집합이 $\mathbb{N}$이고 서로 다른 두 꼭짓점이 모두 인접하는 가산 그래프에 (5)를 쓰면, 라도 그래프에는 서로 다른 두 원소가 모두 인접하는 무한집합이 있습니다. 변이 하나도 없는 가산 그래프에 쓰면 어느 두 원소도 인접하지 않는 무한집합을 얻습니다. 뒤의 것은 $\{2^k : k \ge 2\}$의 부분집합에서 직접 찾을 수도 있습니다. $2^x$의 자리가 $1$인 $2$의 거듭제곱은 $2^x$뿐이므로, $\{4, 8, 32\}$에서는 어느 둘도 인접하지 않지만 $4$와 $16 = 2^4$은 인접합니다.
:::

:::example[유한 개의 쌍의 인접을 뒤집기]
$\mathfrak{M}$이 (6)의 것이고, 유한 개의 쌍 $\{u, v\}$에서만 인접과 비인접을 뒤집었다고 합시다. 그 쌍들에 나오는 꼭짓점 전체의 집합을 $F$라 하면 $F$는 유한집합입니다. $\mathfrak{M}$에서 $(U, W)$에 맞는 꼭짓점은 무한히 많으므로 그 가운데 $F$에 들지 않는 것이 있습니다. 그 꼭짓점이 나오는 쌍은 하나도 뒤집히지 않았으므로 바꾼 그래프에서도 $(U, W)$에 맞습니다. 따라서 바꾼 그래프도 라도 그래프와 동형입니다.
:::

:::counterexample[꼭짓점 하나의 변을 모두 지우기]
라도 그래프에서 꼭짓점 $0$이 나오는 변을 모두 지우면 무한히 많은 변이 사라집니다. 이 그래프에서는 $(\{0\}, \emptyset)$에 맞는 꼭짓점이 없으므로 $\mathrm{Ext}_{1,0}$이 거짓이고, 라도 그래프와 동형이 아닙니다. 한편 꼭짓점 $0$을 아예 지우면 (6)의 (ii)에 의해 다시 라도 그래프와 동형입니다.
:::

:::counterexample[무한집합 사이의 전단사]
(4)에서 $S$가 유한집합이라는 가정을 빼면 거짓이 됩니다. $D$가 가산이고 $\mathfrak{M} \models T_{\mathrm{rg}}$라 합시다. $u \in D$이면 (6)의 (ii)에 의해 $\mathfrak{M}$에서 $\mathfrak{M}[D - \{u\}]$로의 동형사상 $g$가 있고, $g$는 $D$에서 $D - \{u\}$로의 전단사로서 인접과 비인접을 지킵니다. 정의역이 이미 $D$ 전체이므로 $g$의 확장은 $g$뿐인데, $g$의 값에 $u$가 없으므로 $g$는 자기동형사상이 아닙니다.
:::

## 확인 질문

:::check[(1)의 (i)에서 확장 공리가 참이어야 하는 구조는 어느 쪽인가?]
받는 쪽인 $\mathfrak{M}'$입니다. $a$는 $\mathfrak{M}$에서 이미 주어진 꼭짓점이고, 찾아야 하는 것은 $\mathfrak{M}'$의 꼭짓점 $a'$입니다. $\mathfrak{M}$은 $T_{\mathrm{gr}}$의 모형이기만 하면 되고 유한해도 됩니다. (5)는 이 점을 써서 얻습니다.
:::

:::check[(2)의 (ii)에서 "같은 원자 $n$-논리식을 만족시킨다"를 인접과 같음의 말로 풀면 어떻게 되는가?]
$1 \le i, j \le n$인 모든 $i$, $j$에서 "$a_i = a_j$인 것은 정확히 $a'_i = a'_j$일 때"이고 "$a_i$와 $a_j$가 인접하는 것은 정확히 $a'_i$와 $a'_j$가 인접할 때"라는 뜻입니다. $L_{\mathrm{gr}}$에는 항 기호가 없으므로 원자 $n$-논리식은 $x_i \doteq x_j$와 $x_i \mathrel{\tilde{R}} x_j$ 꼴, 그리고 $\bot$뿐입니다. $\bot$은 어느 쪽에서도 거짓입니다.
:::

:::check[라도 그래프의 짝수인 꼭짓점 전체가 유도하는 부분그래프는 라도 그래프와 동형인가?]
아닙니다. $0$ 때문입니다. $x \ge 1$이면 $x$와 $0$이 인접하는 것은 정확히 $x$의 $2^0$ 자리가 $1$일 때, 곧 $x$가 홀수일 때입니다. 그래서 짝수 전체가 유도하는 부분그래프에서는 $0$이 어느 꼭짓점과도 인접하지 않아 $\mathrm{Ext}_{1,0}$이 거짓입니다. $0$을 빼면 답이 달라집니다. $0$이 아닌 짝수의 집합은 $(\emptyset, \{0\})$에 맞는 꼭짓점 전체의 집합이므로, (6)의 (iii)에 의해 이것이 유도하는 부분그래프는 라도 그래프와 동형입니다.
:::
