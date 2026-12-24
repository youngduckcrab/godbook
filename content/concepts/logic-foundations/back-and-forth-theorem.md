---
title: 왔다 갔다 하기 정리
title_en: Back-and-forth theorem
aliases: [왔다 갔다 하기 논법, back-and-forth, back-and-forth argument, back-and-forth method]
kind: theorem
field: logic-foundations
msc: ["03C07"]
level: undergrad
summary: 유한 부분 동형사상들의 집합이 왔다 갔다 하기 조건을 만족하면 그 원소들은 원자 논리식뿐 아니라 모든 논리식의 참을 지킨다. 두 정의역이 가산이면 그런 부분 동형사상 하나를 원소를 번갈아 넣으며 넓혀 전체의 동형사상을 만들 수 있다. 앞으로 조건만 있으면 매장을 얻는다.
requires: [partial-isomorphism, elementary-substructure, formula-with-parameters, theory-and-elementary-equivalence, tarski-vaught-test, substructure, isomorphic-structures, first-order-language, term-and-first-order-formula, free-variables-and-sentences, structure-for-a-language, satisfaction-in-a-structure, satisfaction-depends-on-free-variables, extension-order-on-partial-functions, chain-and-initial-segment, image-and-preimage, adding-or-removing-an-element, recursion-theorem, well-ordering-principle, even-and-odd, operations-on-countable-sets, rationals-are-countable, strings-over-countable-alphabet-are-countable, string-of-symbols, countably-infinite-set, finite-set, mathematical-induction, orders-and-graphs-as-structures, equal-cardinality, reals-are-not-countably-infinite]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Partial Isomorphisms 절, Theorem thm:p-isom1 과 그 증명, 연습문제, Theorem thm:p-isom2 와 그 증명, Remark, content/model-theory/basics/partial-iso.tex:52–107; Dense Linear Orders 절, 정리 뒤의 Remark, content/model-theory/basics/dlo.tex:69–84"
    checked: original
    note: "Theorem thm:p-isom1(52–78행)이 (3), Theorem thm:p-isom2(85–100행)가 (1)이다. 출처는 정의역을 {a_0, a_1, …}, {b_0, b_1, …} 로 늘어놓고 'find a p_{n+1} ∈ I' 라고만 적는다. 이 항목은 유한 부분 동형사상 전체를 번호로 늘어놓아 조건에 맞는 것 가운데 번호가 가장 작은 것을 쓰고 재귀 정리로 열을 정한다. 합집합이 동형사상임을 자세히 보이는 것은 출처의 연습문제(80–83행)이다. thm:p-isom2 는 함수 기호와 상수가 없는 언어에서 진술하고, 102–107행의 Remark 는 함수 기호가 있어도 생성하는 부분구조 사이의 동형사상을 생각하면 결과가 성립한다고 적는다. 이 항목의 (1)은 처음부터 원자 논리식으로 부분 동형사상을 정해 아무 어휘에서나 진술한다. 출처의 귀납은 부분 동형사상이 a_i 를 b_i 로 보내고 두 할당이 x_i 에서 a_i, b_i 를 값으로 가질 때를 말하고, 이 항목은 자유변수에서만 그럴 것을 요구한다. dlo.tex:81–83 은 실수의 순서와 유리수의 순서가 partially isomorphic 임을 같은 논법으로 보일 수 있다고 적는다. 두 순서는 크기가 달라 동형이 아니므로, 반례 '왔다 갔다 하기 조건을 만족하지만 동형이 아닌 두 구조'와 같은 발상이다."
  - ref: zambella-creche-model-theory
    loc: "Some relational structures 장, Dense linear orders 절, Corollary coroll_ordinericco 와 Theorem thm_zigzagcantor 의 증명, relational.tex:85–136"
    checked: original
    note: "출처는 조밀한 전순서에 관한 정리의 증명으로 이 논법을 적고, 그 증명이 순서를 전혀 언급하지 않으며 넓히는 보조정리가 있는 다른 곳에서도 쓸 수 있다고 한다(116–119행). 한 단계를 앞으로 반 단계와 뒤로 반 단계로 나누는 것(130–135행)은 이 항목의 홀수 번째와 짝수 번째 단계이다. Corollary coroll_ordinericco(85–102행)는 앞으로만 가서 매장을 얻는 (4)의 꼴이고, 거기서는 정의역 쪽만 가산이라고 가정한다. 이 항목의 (4)는 두 정의역의 번호를 모두 가정하고 단계마다 번호가 가장 작은 것을 쓴다."
  - ref: cameron-random-graph
    loc: "1.1 Introduction, Fact 2 의 증명, p. 2, 1.4 Graph-theoretic properties, Proposition 6 의 증명, p. 6, 1.5 Homogeneity and categoricity, Proposition 9 의 증명, p. 7"
    checked: original
    note: "출처는 무작위 그래프에 대해 두 그래프의 꼭짓점을 번호로 늘어놓고 번갈아 넓히며, 'To avoid the use of the Axiom of Choice' 라고 하고 조건에 맞는 꼭짓점 가운데 번호가 가장 작은 것을 고른다. 이 항목의 증명도 가장 작은 번호를 쓴다. 매장을 만들 때는 앞으로만 간다('go forth')고 적는다. (4)가 그것이다. p. 2 는 이 방법이 자주 칸토어의 것으로 여겨지지만, Plotkin 이 보였듯이 칸토어가 쓴 것이 아니라 Huntington 이 찾고 Hausdorff 가 널리 알렸다고 적는다. Proposition 9 의 증명은 이 방법을 유한 부분구조 사이의 아무 동형사상에서나 시작할 수 있다는 것으로 자기동형사상을 얻는다. (5)와 같은 발상이다."
  - ref: mathlib4-model-theory
    loc: "embedding_from_cg, equiv_between_cg, PartialEquiv.lean:476–534"
    checked: original
    note: "equiv_between_cg 가 (3), embedding_from_cg 가 (4)에 대응한다. 출처는 유한 생성인 부분 동형사상 전체를 원소 하나씩 넓힐 수 있을 때, 셀 수 있는 집합이 생성하는 구조에서 진술한다. 이 항목은 유한 부분 동형사상들의 아무 집합에서 진술한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
어휘는 [[first-order-language|1차 언어]]의 것이고, $M$-논리식은 [[term-and-first-order-formula|항과 1차 논리식]]의 것이며, $\operatorname{FV}(A)$는 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. 구조와 정의역은 [[structure-for-a-language|L-구조]]의 것이고, 할당과 $\mathfrak{M} \models A[s]$는 [[satisfaction-in-a-structure|항의 값과 만족]]의 것이며, $n$-논리식과 $\mathfrak{M} \models A[\vec{a}]$는 [[formula-with-parameters|원소를 넣은 논리식]]의 것이다. 유한 부분 동형사상과 앞으로 조건, 뒤로 조건, 왔다 갔다 하기 조건은 [[partial-isomorphism|부분 동형사상]]의 것이고, $\operatorname{Par}(D, D')$, $\operatorname{dom} h$와 확장은 [[extension-order-on-partial-functions|부분함수의 확장 순서]]의 것이다. 초등 동치 $\equiv$는 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 것이고, 초등 부분구조는 [[elementary-substructure|초등 부분구조와 초등 매장]]의 것이며, 매장은 [[substructure|부분구조와 매장]], 동형사상은 [[isomorphic-structures|구조의 동형과 같은 문장을 만족함]], 자기동형사상은 [[tarski-vaught-test|타르스키–보트 판정]]의 것이다. 가산은 [[countably-infinite-set|가산 무한 집합]]의 것이다. 아래에서 $M$은 어휘이고, $\mathfrak{M}$과 $\mathfrak{M}'$은 정의역이 $D$, $D'$인 $M$-구조이며, $\mathcal{I}$는 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 유한 부분 동형사상들의 집합이다.

1. (모든 논리식을 지킨다) $\mathcal{I}$가 왔다 갔다 하기 조건을 만족한다고 하자. $D$, $D'$이 가산일 필요는 없다.
   - (i) $h \in \mathcal{I}$이고 $A$가 $M$-논리식이며, $s$가 $D$ 위의, $s'$이 $D'$ 위의 할당으로서 모든 $x \in \operatorname{FV}(A)$에서 $s(x) \in \operatorname{dom} h$이고 $s'(x) = h(s(x))$이면, $\mathfrak{M} \models A[s]$인 것은 정확히 $\mathfrak{M}' \models A[s']$일 때이다.
   - (ii) $h \in \mathcal{I}$이면, 모든 정수 $n \ge 0$과 $n$-논리식 $A$와 $\operatorname{dom} h$의 원소의 길이 $n$인 모든 열 $\vec{a}$에서 $\mathfrak{M} \models A[\vec{a}]$인 것은 정확히 $\mathfrak{M}' \models A[h \circ \vec{a}]$일 때이다.
   - (iii) $\mathcal{I} \ne \emptyset$이면 $\mathfrak{M} \equiv \mathfrak{M}'$이다.
2. (초등 부분구조) $\mathfrak{K}$가 정의역 $B$가 $D'$의 부분집합인 $M$-구조이고, $\mathfrak{K}$에서 $\mathfrak{M}'$으로의 유한 부분 동형사상들의 집합 $\mathcal{I}_0$이 왔다 갔다 하기 조건을 만족하며, $B$의 모든 유한 부분집합 $F$에 대하여 $\{(b, b) : b \in F\}$의 확장이 $\mathcal{I}_0$에 있다고 하자. 그러면 $\mathfrak{K}$는 $\mathfrak{M}'$의 초등 부분구조이다.
3. (가산이면 동형사상으로 넓어진다) $D$와 $D'$이 가산이고 $\mathcal{I}$가 왔다 갔다 하기 조건을 만족하며 $h_0 \in \mathcal{I}$라 하자. 그러면 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 동형사상 $H$로서 $h_0$의 확장인 것이 있다. 더욱이 $H$를, $D$의 모든 유한 부분집합 $F$에 대하여 $F \subseteq \operatorname{dom} h$이고 $h \subseteq H$인 $h \in \mathcal{I}$가 있게 잡을 수 있다.
4. (앞으로만) $D$와 $D'$이 가산이고 $\mathcal{I}$가 앞으로 조건을 만족하며 $h_0 \in \mathcal{I}$이면, $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 매장 $H$로서 $h_0$의 확장인 것이 있다. (3)의 끝 문장은 이 $H$에서도 성립한다.
5. (자기동형사상으로 넓히기) $\mathfrak{M} = \mathfrak{M}'$이고 $D$가 가산이며 $\mathcal{I}$가 왔다 갔다 하기 조건을 만족한다고 하자. $\vec{a}$, $\vec{b}$가 $D$의 원소의 길이 $n$인 열이고 $\{(a_1, b_1), \dots, (a_n, b_n)\} \in \mathcal{I}$이면, $1 \le i \le n$인 모든 $i$에서 $H(a_i) = b_i$인 $\mathfrak{M}$의 자기동형사상 $H$가 있다.
6. (동형이면) $H$가 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 동형사상이면, $D$의 유한 부분집합 $F$에 대한 $H|_F$ 전체의 집합은 공집합이 아니고 왔다 갔다 하기 조건을 만족하는 유한 부분 동형사상들의 집합이다. 따라서 $D$와 $D'$이 가산이면, $\mathfrak{M}$과 $\mathfrak{M}'$이 동형인 것은 정확히 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 유한 부분 동형사상들의 집합으로서 공집합이 아니고 왔다 갔다 하기 조건을 만족하는 것이 있을 때이다.
:::

:::english
Let $M$ be a vocabulary, let $\mathfrak{M}$ and $\mathfrak{M}'$ be $M$-structures with domains $D$ and $D'$, and let $\mathcal{I}$ be a set of finite partial isomorphisms from $\mathfrak{M}$ to $\mathfrak{M}'$.

1. (All formulas are preserved) Suppose that $\mathcal{I}$ has the back-and-forth property. $D$ and $D'$ need not be countable.
   - (i) Let $h \in \mathcal{I}$, let $A$ be an $M$-formula, and let $s$ and $s'$ be assignments on $D$ and $D'$ such that $s(x) \in \operatorname{dom} h$ and $s'(x) = h(s(x))$ for all $x \in \operatorname{FV}(A)$. Then $\mathfrak{M} \models A[s]$ if and only if $\mathfrak{M}' \models A[s']$.
   - (ii) If $h \in \mathcal{I}$, then for all integers $n \ge 0$, all $n$-formulas $A$ and all sequences $\vec{a}$ of length $n$ in $\operatorname{dom} h$, $\mathfrak{M} \models A[\vec{a}]$ if and only if $\mathfrak{M}' \models A[h \circ \vec{a}]$.
   - (iii) If $\mathcal{I} \ne \emptyset$, then $\mathfrak{M} \equiv \mathfrak{M}'$.
2. (Elementary substructures) Let $\mathfrak{K}$ be an $M$-structure whose domain $B$ is a subset of $D'$. Suppose that a set $\mathcal{I}_0$ of finite partial isomorphisms from $\mathfrak{K}$ to $\mathfrak{M}'$ has the back-and-forth property and that for every finite subset $F$ of $B$ some element of $\mathcal{I}_0$ extends $\{(b, b) : b \in F\}$. Then $\mathfrak{K}$ is an elementary substructure of $\mathfrak{M}'$.
3. (In the countable case they extend to isomorphisms) Suppose that $D$ and $D'$ are countable, $\mathcal{I}$ has the back-and-forth property and $h_0 \in \mathcal{I}$. Then there is an isomorphism $H$ from $\mathfrak{M}$ to $\mathfrak{M}'$ extending $h_0$. Moreover, $H$ can be chosen so that for every finite subset $F$ of $D$ there is $h \in \mathcal{I}$ with $F \subseteq \operatorname{dom} h$ and $h \subseteq H$.
4. (Going forth only) If $D$ and $D'$ are countable, $\mathcal{I}$ has the forth property and $h_0 \in \mathcal{I}$, then there is an embedding $H$ of $\mathfrak{M}$ into $\mathfrak{M}'$ extending $h_0$. The last sentence of (3) holds for this $H$ too.
5. (Extending to automorphisms) Suppose that $\mathfrak{M} = \mathfrak{M}'$, $D$ is countable and $\mathcal{I}$ has the back-and-forth property. If $\vec{a}$ and $\vec{b}$ are sequences of length $n$ in $D$ with $\{(a_1, b_1), \dots, (a_n, b_n)\} \in \mathcal{I}$, then there is an automorphism $H$ of $\mathfrak{M}$ with $H(a_i) = b_i$ for all $1 \le i \le n$.
6. (Isomorphic structures) If $H$ is an isomorphism from $\mathfrak{M}$ to $\mathfrak{M}'$, then the set of all $H|_F$ for finite subsets $F$ of $D$ is a nonempty set of finite partial isomorphisms with the back-and-forth property. Hence, if $D$ and $D'$ are countable, $\mathfrak{M}$ and $\mathfrak{M}'$ are isomorphic if and only if there is a nonempty set of finite partial isomorphisms from $\mathfrak{M}$ to $\mathfrak{M}'$ with the back-and-forth property.
:::

## 직관

두 사람이 원소를 하나씩 맞추어 나간다고 생각해 봅시다. 왼쪽 구조의 원소를 번호대로 하나 꺼내 오른쪽의 짝을 찾고, 다음에는 오른쪽 구조의 원소를 하나 꺼내 왼쪽의 짝을 찾습니다. 왔다 갔다 하기 조건은 이 일이 막히지 않는다는 보증입니다. 두 정의역의 원소에 모두 번호가 있으면 언젠가는 어느 원소나 차례가 오고, 만들어 온 사상들을 모두 합치면 동형사상이 됩니다.

앞으로만 가면 왼쪽의 모든 원소에 짝이 생기지만 오른쪽에 짝을 얻지 못한 원소가 남을 수 있습니다. 그래서 매장까지만 나옵니다.

번호가 없어도 남는 것이 (1)입니다. 논리식 하나에는 양화사가 유한 번 나오고, 양화사 하나를 처리할 때 원소 하나가 새로 들어옵니다. "어떤 원소가 있어"의 증거를 한쪽에서 찾으면 조건이 다른 쪽의 증거를 줍니다. 그래서 정의역이 아무리 커도 두 구조에서 같은 문장이 참입니다.

## 증명

:::idea
(1)은 논리식에 대한 귀납이다. 자유변수의 값이 사상 $h$로 짝지어져 있다는 것만 기억하고, 양화사를 만나면 $h$를 넓힌다. (3)은 $\mathcal{I}$의 원소에 번호를 붙여, 단계마다 조건에 맞는 것 가운데 번호가 가장 작은 것으로 넓히는 열을 재귀 정리로 정한 뒤 합집합을 잡는다. 홀수 번째 단계에서 $D$의 원소를, 짝수 번째 단계에서 $D'$의 원소를 넣는다.
:::

:::hint
$\exists x B$에서 $x$의 값으로 $a \in D$를 잡았다. $a$가 $h$의 정의역에 없으면 무엇을 써야 하는가?
:::

:::hint
$\mathcal{I}$의 원소는 $D \times D'$의 유한 부분집합이다. $D \times D'$이 가산이면 그 유한 부분집합 전체는 얼마나 많은가?
:::

:::hint
$h_1 \subseteq h_2 \subseteq \cdots$를 모두 합친 것이 부분 동형사상인지 확인하려면 유한 개의 원소만 보면 된다.
:::

:::proof
**(1)** (i) 논리식에 대한 귀납법([[term-and-first-order-formula|항과 1차 논리식]]의 (2))으로, 모든 $M$-논리식 $A$가 "모든 $h \in \mathcal{I}$와, 모든 $x \in \operatorname{FV}(A)$에서 $s(x) \in \operatorname{dom} h$, $s'(x) = h(s(x))$인 모든 할당 $s$, $s'$에서 $\mathfrak{M} \models A[s]$인 것은 정확히 $\mathfrak{M}' \models A[s']$일 때"라는 성질을 가짐을 보인다. 만족의 조건은 [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)이다.

- $A$가 원자 논리식이라 하자. $A$는 어떤 $n$에서 $n$-논리식이다([[formula-with-parameters|원소를 넣은 논리식]]의 (1)). $\operatorname{dom} h \ne \emptyset$이면 $d \in \operatorname{dom} h$를 하나 잡고, $\operatorname{FV}(A)$에 들지 않는 변수에서의 값을 $s$에서는 $d$로, $s'$에서는 $h(d)$로 바꾼 할당을 $s_1$, $s_1'$이라 하자. [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (2)에 의해 $A$의 만족은 바뀌지 않는다. 열 $\vec{a} = \langle s_1(x_1), \dots, s_1(x_n) \rangle$은 $\operatorname{dom} h$의 원소의 열이고 $h \circ \vec{a} = \langle s_1'(x_1), \dots, s_1'(x_n) \rangle$이므로 부분 동형사상의 정의에서 나온다. $\operatorname{dom} h = \emptyset$이면 $\operatorname{FV}(A) = \emptyset$이어서 $A$는 $0$-논리식이고, 부분 동형사상의 정의를 $n = 0$에 쓰면 된다.
- $A = \neg B$나 $(B \ast C)$이면 $\operatorname{FV}(B)$와 $\operatorname{FV}(C)$는 $\operatorname{FV}(A)$의 부분집합이므로 같은 $h$, $s$, $s'$에 귀납 가정을 쓰면 된다.
- $A = \exists x B$라 하자. $\operatorname{FV}(B) \subseteq \operatorname{FV}(A) \cup \{x\}$이다. $\mathfrak{M} \models A[s]$이면 $\mathfrak{M} \models B[s[a/x]]$인 $a \in D$가 있다. 앞으로 조건에 의해 $h \subseteq h'$이고 $a \in \operatorname{dom} h'$인 $h' \in \mathcal{I}$가 있다. $b = h'(a)$로 두면 $s[a/x](x) = a$, $s'[b/x](x) = h'(a)$이고, $x$가 아닌 $y \in \operatorname{FV}(B)$에서는 $s'(y) = h(s(y)) = h'(s(y))$이다. 그래서 $h'$, $s[a/x]$, $s'[b/x]$에 귀납 가정을 쓸 수 있고 $\mathfrak{M}' \models B[s'[b/x]]$이므로 $\mathfrak{M}' \models A[s']$이다. 거꾸로 $\mathfrak{M}' \models B[s'[b/x]]$인 $b \in D'$이 있으면, 뒤로 조건에 의해 $h \subseteq h'$이고 $h'(a) = b$인 $h' \in \mathcal{I}$와 $a \in \operatorname{dom} h'$이 있고, 같은 까닭으로 $\mathfrak{M} \models B[s[a/x]]$이다.
- $A = \forall x B$라 하자. $\mathfrak{M} \not\models A[s]$이면 $\mathfrak{M} \not\models B[s[a/x]]$인 $a \in D$가 있고, 위와 같이 앞으로 조건과 귀납 가정에 의해 $\mathfrak{M}' \not\models B[s'[b/x]]$인 $b \in D'$이 있다. 거꾸로는 뒤로 조건으로 같다.

(ii) $s(x_i) = a_i$, $s'(x_i) = h(a_i)$ ($1 \le i \le n$)인 할당 $s$, $s'$에 (i)을 쓰면 원소를 넣은 논리식의 (1)에서 나온다. (iii) $\mathcal{I}$의 원소 $h$ 하나에 (ii)를 $n = 0$으로 쓰면, 문장마다 $\mathfrak{M}$에서 참인 것은 정확히 $\mathfrak{M}'$에서 참일 때이다(원소를 넣은 논리식의 (4)의 (i)).

**(2)** $A$가 $n$-논리식이고 $\vec{a}$가 $B$의 원소의 길이 $n$인 열이라 하자. $F = \{a_1, \dots, a_n\}$에 대하여 $\{(b, b) : b \in F\} \subseteq h$인 $h \in \mathcal{I}_0$이 있고 $h \circ \vec{a} = \vec{a}$이다. (1)의 (ii)를 $\mathfrak{K}$, $\mathfrak{M}'$, $\mathcal{I}_0$에 쓰면 $\mathfrak{K} \models A[\vec{a}]$인 것은 정확히 $\mathfrak{M}' \models A[\vec{a}]$일 때이다. 이것이 초등 부분구조의 정의이다.

**(3)** *번호 붙이기.* 정의역은 공집합이 아니므로 [[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]의 (2)에 의해 전사 $e : \mathbb{N} \to D$와 $e' : \mathbb{N} \to D'$이 있다. $P = D \times D'$은 가산이다([[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (3)). $P$ 위의 [[string-of-symbols|기호열]] 전체의 집합 $P^*$는 가산이고([[strings-over-countable-alphabet-are-countable|가산 알파벳 위의 기호열 전체는 가산]]의 (2)), 기호열 $w$에 $\{w(i) : 1 \le i \le \operatorname{len}(w)\}$를 대응시키는 함수의 상은 $P$의 유한 부분집합 전체의 집합이다. 가산집합의 상은 가산이므로(가산집합의 부분집합·상·곱집합의 (2)의 (i)) $P$의 유한 부분집합 전체의 집합은 가산이다. $h \in \mathcal{I}$는 $\operatorname{dom} h$가 유한한 함수이고 $x$에 $(x, h(x))$를 대응시키는 함수가 $\operatorname{dom} h$에서 $h$로의 전단사이므로 $P$의 유한 부분집합이다. 따라서 $\mathcal{I}$는 가산이고(같은 항목의 (1)), $h_0 \in \mathcal{I}$이므로 전사 $c : \mathbb{N} \to \mathcal{I}$가 있다.

*열 만들기.* $n \in \mathbb{N}$과 $h \in \mathcal{I}$에 대하여 $g(n, h) \in \mathcal{I}$를 다음과 같이 정한다. $n = 2k - 1$ ($k \in \mathbb{N}$)이면 $h \subseteq c(m)$이고 $e(k) \in \operatorname{dom} c(m)$인 자연수 $m$이 앞으로 조건에 의해 있다. 그 가운데 가장 작은 $m$([[well-ordering-principle|정렬 원리]])의 $c(m)$을 $g(n, h)$로 둔다. $n = 2k$이면 $h \subseteq c(m)$이고 $e'(k) \in c(m)(\operatorname{dom} c(m))$인 자연수 $m$이 뒤로 조건에 의해 있고, 그 가운데 가장 작은 $m$의 $c(m)$을 $g(n, h)$로 둔다. 자연수 $n$은 이 두 꼴 가운데 정확히 하나이고 $k$는 하나뿐이다([[even-and-odd|짝수와 홀수]]). [[recursion-theorem|재귀 정리]]에 의해
$$
\begin{gathered}
h_1 = h_0, \\
h_{n+1} = g(n, h_n) \quad (n \in \mathbb{N})
\end{gathered}
$$
인 $\mathcal{I}$의 원소들이 정해진다. 모든 $n$에서 $h_n \subseteq h_{n+1}$이므로 $m \le n$이면 $h_m \subseteq h_n$이고($n$에 대한 [[mathematical-induction|귀납법]]), $\mathcal{C} = \{h_n : n \in \mathbb{N}\}$은 $(\operatorname{Par}(D, D'), \subseteq)$의 [[chain-and-initial-segment|사슬]]이다.

*합치기.* $H = \bigcup \mathcal{C}$로 두자. [[partial-isomorphism|부분 동형사상]]의 (4)의 (v)에 의해 $H$는 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 부분 동형사상이고 $h_0 \subseteq H$이다. $a \in D$이면 $a = e(k)$인 $k$가 있고 $a \in \operatorname{dom} h_{2k}$이므로 $\operatorname{dom} H = D$이다. $b \in D'$이면 $b = e'(k)$인 $k$가 있고 $b$는 $h_{2k+1}$의 값이므로 $H(D) = D'$이다. 부분 동형사상의 (5)에 의해 $H$는 동형사상이다. $F \subseteq D$가 유한집합이면 부분 동형사상의 (4)의 (v)에 의해 $F \subseteq \operatorname{dom} h_n$인 $n$이 있고 $h_n \in \mathcal{I}$, $h_n \subseteq H$이다.

**(4)** (3)과 같이 하되 모든 $n$에서 $h \subseteq c(m)$이고 $e(n) \in \operatorname{dom} c(m)$인 가장 작은 $m$의 $c(m)$을 $g(n, h)$로 둔다. 앞으로 조건만 쓴다. $H = \bigcup \{h_n : n \in \mathbb{N}\}$은 정의역이 $D$인 부분 동형사상이므로 부분 동형사상의 (5)에 의해 매장이다. 끝 문장은 (3)에서와 같다.

**(5)** $h_0 = \{(a_1, b_1), \dots, (a_n, b_n)\}$에 (3)을 쓴다.

**(6)** 부분 동형사상의 (5)와 (4)의 (i)에 의해 $H|_F$는 유한 부분 동형사상이고, $F = \emptyset$이 있으므로 그 집합은 공집합이 아니다. $a \in D$이면 $H|_{F \cup \{a\}}$가, $b \in D'$이면 $H(a) = b$인 $a$에 대한 $H|_{F \cup \{a\}}$가 $H|_F$의 요구되는 확장이다. 둘째 문장의 한 방향은 이것이고 다른 방향은 (3)이다.
:::

## 예시와 반례

:::example[비논리 기호가 없는 언어의 무한한 두 구조]
$L = \emptyset$이고 $\mathfrak{M}$, $\mathfrak{M}'$의 정의역이 $\mathbb{N}$과 $\mathbb{R}$이라 합시다. 부분 동형사상의 (3)의 (i)에 의해 유한 부분 동형사상은 정의역이 유한한 단사입니다. 그 전체의 집합 $\mathcal{I}$는 왔다 갔다 하기 조건을 만족합니다. 유한 개를 이미 쓴 뒤에도 $\mathbb{N}$과 $\mathbb{R}$에는 쓰지 않은 원소가 남아 있기 때문입니다. (1)의 (iii)에 의해 $\mathfrak{M} \equiv \mathfrak{M}'$입니다.
:::

:::counterexample[왔다 갔다 하기 조건을 만족하지만 동형이 아닌 두 구조]
위의 두 구조는 동형이 아닙니다. 동형사상은 전단사인데 $\mathbb{N}$에서 $\mathbb{R}$로의 전단사는 없습니다([[reals-are-not-countably-infinite]]). (3)에서 두 정의역이 가산이라는 가정을 뺄 수 없다는 것을 보여 줍니다. 증명에서는 $\mathbb{R}$의 원소에 번호를 붙이는 단계를 할 수 없습니다.
:::

:::counterexample[앞으로 조건만 만족하고 초등 동치가 아닌 두 구조]
$\mathfrak{M}$의 정의역이 $\{1\}$, $\mathfrak{M}'$의 정의역이 $\{1, 2\}$이고 $L = \emptyset$이라 합시다. $\mathcal{I} = \{\emptyset, \{(1, 1)\}\}$은 앞으로 조건을 만족하고, (4)가 말하는 매장은 $1$을 $1$로 보내는 것입니다. $b = 2$를 넣을 자리가 $\{(1, 1)\}$에는 없으므로 뒤로 조건은 만족하지 않습니다. 원소가 둘 이상 있다는 문장 $\exists x_1 \exists x_2\, \neg\, x_1 \doteq x_2$는 $\mathfrak{M}'$에서만 참입니다. (1)의 (iii)에서 뒤로 조건을 뺄 수 없습니다.
:::

## 역사

그래프 이론의 해설(출처 항목 `cameron-random-graph`, p. 2)은 번갈아 넓히는 이 방법이 유리수의 순서를 특징지은 칸토어의 것으로 자주 여겨지지만, 플롯킨(Plotkin)이 보였듯이 칸토어가 쓴 것은 아니라고 적습니다. 헌팅턴(Huntington)이 찾았고 하우스도르프(Hausdorff)가 널리 알렸다는 것입니다.

## 확인 질문

:::check[(3)의 증명에서 전사 $e : \mathbb{N} \to D$가 단사가 아니어도 되는 까닭은?]
같은 원소가 두 번 차례에 나오면 두 번째에는 이미 정의역에 들어 있습니다. 그때 조건 "$h \subseteq c(m)$이고 $e(k) \in \operatorname{dom} c(m)$"은 $c(m) = h$로도 만족되므로 막히지 않습니다. 그래서 $D$가 유한집합인 경우도 따로 다루지 않습니다.
:::

:::check[두 정의역이 유한집합이고 원소의 개수가 다르면 왔다 갔다 하기 조건을 만족하는 공집합이 아닌 $\mathcal{I}$가 있을 수 있는가?]
없습니다. 유한집합은 가산이므로 (3)에 의해 동형사상, 특히 전단사가 있어야 하고, 그러면 원소의 개수가 같습니다.
:::

:::check[(1)의 (i)에서 $s$와 $s'$이 모든 변수에서 $h$로 짝지어져 있을 것을 요구하지 않는 까닭은?]
$h$의 정의역은 유한집합이고 변수는 무한히 많습니다. 자유변수가 아닌 변수의 값은 만족에 쓰이지 않으므로 조건을 걸 필요가 없습니다. 특히 $\operatorname{dom} h = \emptyset$이면 모든 변수에서 짝지어진 할당은 하나도 없지만, 문장에 대한 결론은 그대로 나옵니다.
:::
