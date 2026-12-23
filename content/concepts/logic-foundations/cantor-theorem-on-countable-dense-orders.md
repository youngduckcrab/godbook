---
title: 가산인 끝점 없는 조밀 순서에 관한 칸토어의 정리
title_en: Cantor's theorem on countable dense orders
aliases: [칸토어의 동형 정리, 유리수의 순서의 특징짓기, Cantor's isomorphism theorem, characterization of the order of the rationals]
kind: theorem
field: logic-foundations
msc: ["06A05", "03C07"]
level: undergrad
summary: 끝점 없는 조밀 순서 가운데 가산인 것은 모두 유리수의 순서와 순서동형이다. 유한 개의 원소 사이에서 순서를 지키는 사상은 전체의 순서동형사상으로 넓어지고, 가산인 전순서집합은 모두 유리수의 순서 안에 순서를 지키며 들어간다. 가산이라는 가정을 빼면 거짓이다.
requires: [dense-linear-order-without-endpoints, back-and-forth-theorem, partial-isomorphism, orders-and-graphs-as-structures, partial-order, bounds-in-a-partially-ordered-set, order-preserving-map, lexicographic-and-ordered-sum, extension-order-on-partial-functions, operations-on-countable-sets, rationals-are-countable, countably-infinite-set, finite-set, algebraic-number, algebraic-numbers-are-countable, least-upper-bound-property, cantors-theorem, real-order-axioms]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Dense Linear Orders 절, Theorem thm:cantorQ 와 그 증명, 연습문제, content/model-theory/basics/dlo.tex:28–67"
    checked: original
    note: "출처의 정리는 'Any two enumerable dense linear orderings without endpoints are isomorphic.' 이고 (1)이다. 증명은 부분 동형사상 전체의 집합이 앞으로 조건을 만족하는 것을 보이고 뒤로 조건은 비슷하다고 하며, 뒤로 조건의 확인을 연습문제(64–67행)로 둔다. 이 사이트는 그 확인을 끝점 없는 조밀 순서 항목의 (5)에서 한다."
  - ref: zambella-creche-model-theory
    loc: "Some relational structures 장, Dense linear orders 절, Corollary coroll_ordinericco, Theorem thm_zigzagcantor, relational.tex:85–136; Theories and elementarity 장, Embeddings and isomorphisms 절, 연습문제, elementarity.tex:778–780"
    checked: original
    note: "Theorem thm_zigzagcantor 는 가산인 두 모형 사이의 유한 부분 동형사상이 모두 동형사상으로 넓어진다는 것으로 (2)이고, 출처는 빈 사상에서 시작하면 칸토어의 정리가 된다고 적는다(108–110행). Corollary coroll_ordinericco 는 가산인 전순서에서 끝점 없는 조밀 순서로의 유한 부분 동형사상이 매장으로 넓어진다는 것으로 (4)에 대응한다. 출처는 받는 쪽이 가산일 것을 요구하지 않고, 이 항목은 요구한다. elementarity.tex:778–780 의 연습문제는 0 을 뺀 실수의 순서가 실수의 순서의 초등 부분구조이지만 동형이 아님을 보이라고 한다. 뒤의 부분이 (6)이다."
  - ref: mathlib4-model-theory
    loc: "embedding_from_countable_to_dense, iso_of_countable_dense, Order_CountableDenseLinearOrder.lean:226–260"
    checked: original
    note: "iso_of_countable_dense 가 (1)이고, 출처는 이것을 Cantor's isomorphism theorem 이라고도 부른다고 적는다. embedding_from_countable_to_dense 는 가산인 전순서가 원소가 둘 이상인 조밀한 전순서에 모두 들어간다는 것으로, 받는 쪽에 가산도 끝점이 없다는 것도 요구하지 않는다. (4)에서 h = ∅ 인 경우보다 넓다."
  - ref: cameron-random-graph
    loc: "1.1 Introduction, Fact 2 의 증명, p. 2, 1.5 Homogeneity and categoricity, pp. 7–8"
    checked: original
    note: "p. 2 는 칸토어가 유리수를 끝점 없는 가산 조밀 순서집합으로 특징지었다고 적는다. (1)이다. 1.5절은 유한 부분구조 사이의 동형사상이 모두 자기동형사상으로 넓어지는 관계 구조를 homogeneous 라 하고, Fraïssé 가 유리수의 순서가 그러하다는 것을 보았다고 적는다. (3)이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
끝점 없는 조밀 순서는 [[dense-linear-order-without-endpoints|끝점 없는 조밀 순서]]의 것이고, 전순서집합, 엄격한 부분, 제한한 순서는 [[partial-order|부분순서와 전순서]]의 것이며, 엄격하게 순서를 지키는 함수, 순서동형사상, 순서동형은 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 것이다. $\operatorname{Par}(X, Y)$, $\operatorname{dom} h$와 확장은 [[extension-order-on-partial-functions|부분함수의 확장 순서]]의 것이고, 가산은 [[countably-infinite-set|가산 무한 집합]], 유한집합은 [[finite-set|유한집합과 원소의 개수]], 사전식 순서 $\preceq_{\mathrm{lex}}$는 [[lexicographic-and-ordered-sum|사전식 순서와 이어 붙인 순서]]의 것이다. 대수적 수는 [[algebraic-number|대수적 수와 초월수]]의 것이다. 이 정리는 집합의 크기에 관한 [[cantors-theorem|칸토어 정리]]와 다른 정리이다.

전순서집합 $(D, \preceq)$, $(D', \preceq')$과 $h \in \operatorname{Par}(D, D')$에 대하여, $x \prec y$인 모든 $x, y \in \operatorname{dom} h$에서 $h(x) \prec' h(y)$일 때 $h$가 **앞뒤를 지킨다**고 하자. 이것은 $h$가 제한한 순서 $(\operatorname{dom} h, \preceq)$에서 $(D', \preceq')$으로의 엄격하게 순서를 지키는 함수라는 것이다.

1. (하나뿐이다) $(D, \preceq)$와 $(D', \preceq')$이 가산인 끝점 없는 조밀 순서이면 둘은 순서동형이다. 특히 가산인 끝점 없는 조밀 순서는 모두 $(\mathbb{Q}, \le)$와 순서동형이다.
2. (유한한 사상을 넓히기) (1)의 가정 아래 $h \in \operatorname{Par}(D, D')$의 정의역이 유한집합이고 $h$가 앞뒤를 지키면, $(D, \preceq)$에서 $(D', \preceq')$으로의 순서동형사상 $H$로서 $h$의 확장인 것이 있다.
3. (같은 순서로 놓인 두 열) $(D, \preceq)$가 가산인 끝점 없는 조밀 순서이고 $n \ge 0$이 정수이며, $D$의 원소의 열 $\langle a_1, \dots, a_n \rangle$, $\langle b_1, \dots, b_n \rangle$이 $1 \le i, j \le n$인 모든 $i$, $j$에서 "$a_i \prec a_j$인 것은 정확히 $b_i \prec b_j$일 때"를 만족한다고 하자. 그러면 $(D, \preceq)$에서 자신으로의 순서동형사상 $H$로서 모든 $i$에서 $H(a_i) = b_i$인 것이 있다.
4. (가산인 전순서집합은 들어간다) $(E, \preceq_E)$가 가산인 전순서집합이고 $(D, \preceq)$가 가산인 끝점 없는 조밀 순서라 하자. $h \in \operatorname{Par}(E, D)$의 정의역이 유한집합이고 $h$가 앞뒤를 지키면, $h$의 확장인 엄격하게 순서를 지키는 함수 $H : E \to D$가 있다. 특히 가산인 모든 전순서집합에서 $(\mathbb{Q}, \le)$로의 엄격하게 순서를 지키는 함수가 있다.
5. (유리수의 순서와 순서동형인 것) 다음은 모두 $(\mathbb{Q}, \le)$와 순서동형이다. (i)–(iii)의 순서는 실수의 순서를 제한한 것이다.
   - (i) $\mathbb{Q} - \{0\}$
   - (ii) $\{q \in \mathbb{Q} : a < q < b\}$ (단, $a$, $b$는 $a < b$인 실수)
   - (iii) 대수적 수인 실수 전체의 집합
   - (iv) 공집합이 아닌 가산 전순서집합 $(A, \preceq_A)$에 대한 $(A \times \mathbb{Q}, \preceq_{\mathrm{lex}})$. 예컨대 $A$가 $\mathbb{Z}$나 $\mathbb{Q}$인 경우이다.
6. (가산이 아니면) $(\mathbb{R}, \le)$와 $(\mathbb{R} - \{0\}, \le)$는 끝점 없는 조밀 순서이고 $\mathbb{R}$에서 $\mathbb{R} - \{0\}$으로의 전단사가 있지만, 둘은 순서동형이 아니다.
:::

:::english
For totally ordered sets $(D, \preceq)$, $(D', \preceq')$ and $h \in \operatorname{Par}(D, D')$, say that $h$ **keeps the order** if $h(x) \prec' h(y)$ for all $x, y \in \operatorname{dom} h$ with $x \prec y$, that is, if $h$ is a strictly order-preserving map from $(\operatorname{dom} h, \preceq)$ to $(D', \preceq')$. This theorem is different from Cantor's theorem on the sizes of sets.

1. (Uniqueness) If $(D, \preceq)$ and $(D', \preceq')$ are countable dense linear orders without endpoints, they are order-isomorphic. In particular, every countable dense linear order without endpoints is order-isomorphic to $(\mathbb{Q}, \le)$.
2. (Extending finite maps) Under the hypotheses of (1), if $h \in \operatorname{Par}(D, D')$ has finite domain and keeps the order, then there is an order isomorphism $H$ from $(D, \preceq)$ to $(D', \preceq')$ extending $h$.
3. (Two sequences in the same order) Let $(D, \preceq)$ be a countable dense linear order without endpoints, let $n \ge 0$ be an integer, and let $\langle a_1, \dots, a_n \rangle$, $\langle b_1, \dots, b_n \rangle$ be sequences in $D$ such that for all $1 \le i, j \le n$, $a_i \prec a_j$ if and only if $b_i \prec b_j$. Then there is an order isomorphism $H$ from $(D, \preceq)$ to itself with $H(a_i) = b_i$ for all $i$.
4. (Countable total orders embed) Let $(E, \preceq_E)$ be a countable totally ordered set and $(D, \preceq)$ a countable dense linear order without endpoints. If $h \in \operatorname{Par}(E, D)$ has finite domain and keeps the order, then there is a strictly order-preserving map $H : E \to D$ extending $h$. In particular, every countable totally ordered set has a strictly order-preserving map into $(\mathbb{Q}, \le)$.
5. (Orders isomorphic to the rationals) The following are all order-isomorphic to $(\mathbb{Q}, \le)$; in (i)–(iii) the order is the restriction of the order of the reals.
   - (i) $\mathbb{Q} - \{0\}$
   - (ii) $\{q \in \mathbb{Q} : a < q < b\}$, where $a < b$ are real numbers
   - (iii) the set of all real numbers that are algebraic
   - (iv) $(A \times \mathbb{Q}, \preceq_{\mathrm{lex}})$ for a nonempty countable totally ordered set $(A, \preceq_A)$, for example $A = \mathbb{Z}$ or $A = \mathbb{Q}$.
6. (Without countability) $(\mathbb{R}, \le)$ and $(\mathbb{R} - \{0\}, \le)$ are dense linear orders without endpoints and there is a bijection from $\mathbb{R}$ to $\mathbb{R} - \{0\}$, but the two are not order-isomorphic.
:::

## 직관

유리수의 순서에서 덧셈과 곱셈을 지우고 "어느 쪽이 큰가"만 남기면 무엇이 남을까요? 이 정리는 남는 것이 세 가지뿐이라고 말합니다. 원소에 번호를 붙일 수 있고, 두 원소 사이에 늘 원소가 있고, 끝이 없습니다. 이 셋을 만족하는 순서는 이름만 바꾼 유리수의 순서입니다.

그래서 겉보기에 다른 순서들이 같은 것이 됩니다. 유리수에서 $0$을 빼면 그 자리에 틈이 생긴 것처럼 보입니다. 그런데 유리수의 순서에는 $\sqrt{2}$의 자리처럼 비어 있는 자리가 이미 있으므로, 순서만으로는 새로 생긴 틈을 알아볼 수 없습니다.

실수에서는 다릅니다. 실수의 순서에는 빈자리가 없으므로 $0$을 빼면 하나뿐인 빈자리가 생깁니다. (6)은 이 차이를 상한으로 잡아냅니다.

## 증명

:::idea
가산인 두 순서의 원소에 번호를 붙이고, 유한한 사상을 왔다 갔다 하며 넓힌다. 넓힐 수 있다는 것은 끝점 없는 조밀 순서의 (5)에서, 넓힌 것을 합치는 일은 왔다 갔다 하기 정리에서 이미 했다. (5)는 각각이 가산이고 끝점 없는 조밀 순서인지만 확인한다.
:::

:::hint
$\mathbb{Q}$에서 $\mathbb{Q} - \{0\}$으로의 순서동형사상을 식으로 적으려 하지 말고, 두 순서가 어떤 성질을 함께 갖는지 보라.
:::

:::hint
(4)에서는 $E$가 조밀하다는 가정이 없다. 앞으로와 뒤로 가운데 어느 쪽이 여전히 되는가?
:::

:::hint
$\mathbb{R} - \{0\}$에서 음수 전체의 집합은 위로 유계이다. 상한이 있는가?
:::

:::proof
전순서집합을 $L_<$-구조로 본다([[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]). [[partial-isomorphism|부분 동형사상]]의 (3)의 (ii)에 의해 정의역이 유한하고 앞뒤를 지키는 $h$는 정확히 유한 부분 동형사상이다.

**(2)** 두 순서가 주는 $L_<$-구조 $\mathfrak{M}$, $\mathfrak{M}'$에서 유한 부분 동형사상 전체의 집합 $\mathcal{I}$는 $h$를 원소로 갖고, 끝점 없는 조밀 순서의 (1)과 (5)의 (i)에 의해 왔다 갔다 하기 조건을 만족한다. $D$와 $D'$이 가산이므로 [[back-and-forth-theorem|왔다 갔다 하기 정리]]의 (3)에 의해 $h$의 확장인 동형사상 $H$가 있고, 순서와 그래프를 구조로 보기의 (3)에 의해 $H$는 순서동형사상이다.

**(1)** (2)를 $h = \emptyset$에 쓴다. $(\mathbb{Q}, \le)$는 끝점 없는 조밀 순서의 (6)의 (i)에 의해 끝점 없는 조밀 순서이고 $\mathbb{Q}$는 가산이다([[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]의 (5)).

**(3)** 두 순서가 전순서이므로 $a_i = a_j$인 것은 정확히 $b_i = b_j$일 때이고, $h = \{(a_1, b_1), \dots, (a_n, b_n)\}$은 앞뒤를 지키는 부분함수이다. (2)를 $D' = D$에 쓴다.

**(4)** $E = \emptyset$이면 $H = \emptyset$이다. $E \ne \emptyset$이면 두 순서를 $L_<$-구조로 보고 유한 부분 동형사상 전체의 집합 $\mathcal{I}$를 잡는다. $h \in \mathcal{I}$이고 끝점 없는 조밀 순서의 (5)의 (i)에 의해 $\mathcal{I}$는 앞으로 조건을 만족한다. $E$와 $D$가 가산이므로 왔다 갔다 하기 정리의 (4)에 의해 $h$의 확장인 매장 $H : E \to D$가 있다. 부분 동형사상의 (5)와 (3)의 (ii)에 의해 $H$는 엄격하게 순서를 지킨다. 특히 부분은 $h = \emptyset$, $D = \mathbb{Q}$인 경우이다.

**(5)** 각각이 가산이고 끝점 없는 조밀 순서임을 보이면 (1)에서 나온다. $\mathbb{Q}$의 부분집합은 가산이다([[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (1)). (i)은 끝점 없는 조밀 순서의 (6)의 (i)이다. (ii)의 집합을 $J$라 하자. $a < b$이므로 $J \ne \emptyset$이다. $q \in J$이면 $a < q' < q < q'' < b$인 유리수 $q'$, $q''$이 있고 둘 다 $J$에 들므로 끝점이 없다. $J$의 두 원소 사이의 유리수는 $J$에 들므로 조밀하다. (iii) 유리수는 대수적 수이므로(대수적 수와 초월수의 (3)의 (i)) 이 집합은 $\mathbb{Q}$를 포함하고, 어느 두 실수 사이에도 그 원소가 있어 끝점 없는 조밀 순서의 (6)의 (i)이 성립한다. 가산인 것은 [[algebraic-numbers-are-countable|대수적 수 전체는 가산 무한 집합이다]]의 (3)이다. (iv) 끝점 없는 조밀 순서의 (6)의 (iv)와, 가산집합의 곱집합이 가산이라는 것(가산집합의 부분집합·상·곱집합의 (3))에서 나온다.

**(6)** 앞의 것은 끝점 없는 조밀 순서의 (6)의 (i)이다. $x$가 $0$ 이상인 정수이면 $x + 1$, 그 밖의 실수이면 $x$를 값으로 하는 $\mathbb{R}$ 위의 함수 $g$를 보자. $0$ 이상인 정수 전체를 $\mathbb{N}$ 위로, 나머지 실수 전체를 자신 위로 하나씩 보내고, $\mathbb{N}$과 $0$ 이상인 정수가 아닌 실수 전체는 서로소이며 그 합집합은 $\mathbb{R} - \{0\}$이다. 그래서 $g$는 $\mathbb{R}$에서 $\mathbb{R} - \{0\}$으로의 전단사이다.

$H$가 $(\mathbb{R}, \le)$에서 $(\mathbb{R} - \{0\}, \le)$로의 순서동형사상이라 하자. $E' = \{x \in \mathbb{R} : x < 0\}$은 $\mathbb{R} - \{0\}$의 공집합이 아닌 부분집합이고 $1$이 상계이다. $E = \{x \in \mathbb{R} : H(x) \in E'\}$로 두면 $H(E) = E'$이고, 순서를 지키는 함수와 순서동형의 (6)의 (ii)에 의해 $E$는 공집합이 아니고 위로 유계이다. [[least-upper-bound-property|최소상계 성질]]에 의해 $E$의 상한 $m$이 있고, 같은 (6)의 (ii)에 의해 $H(m)$은 $(\mathbb{R} - \{0\}, \le)$에서 $E'$의 [[bounds-in-a-partially-ordered-set|상한]]이다. $H(m) < 0$이면 $H(m) < H(m)/2 < 0$이므로 $H(m)$은 $E'$의 상계가 아니다. $H(m) > 0$이면 $H(m)/2$가 $H(m)$보다 작은 $E'$의 상계이다. $H(m) \ne 0$이므로 모순이다.
:::

## 예시와 반례

:::example[0과 1 사이의 유리수로 옮긴 유리수의 순서]
(5)의 (ii)에서 $a = 0$, $b = 1$이면 순서동형사상을 식으로도 적을 수 있습니다. $q \ge 0$이면 $\dfrac{q + 1}{q + 2}$, $q < 0$이면 $\dfrac{1}{2 - q}$로 보냅니다. $q = 0$에서 $\tfrac12$, $q = 1$에서 $\tfrac23$, $q = -1$에서 $\tfrac13$입니다. $a = \sqrt{2}$, $b = \sqrt{3}$이면 유리수를 유리수로 보내는 이런 식이 바로 보이지 않습니다. 그래도 (1)에 의해 순서동형사상은 있습니다.
:::

:::example[정수 세 개를 정해진 유리수로 보내며 정수 전체를 넣기]
$E = \mathbb{Z}$, $D = \mathbb{Q}$이고 $h = \{(0, 0), (3, 1), (5, \tfrac{11}{10})\}$이라 합시다. (4)에 의해 $h$를 넓혀 $\mathbb{Z}$ 전체를 순서를 지키며 $\mathbb{Q}$에 넣을 수 있습니다. 예컨대 $1$, $2$를 $\tfrac13$, $\tfrac23$으로, $4$를 $\tfrac{21}{20}$으로 보내고, 음의 정수 $m$은 $m$으로, $m \ge 6$인 정수는 $m$으로 보냅니다.
:::

:::counterexample[끝점이 있는 가산 조밀 순서]
$\{q \in \mathbb{Q} : 0 \le q\}$는 가산이고 조밀하지만 최소 원소 $0$이 있습니다. 순서동형사상은 최소 원소를 최소 원소로 보내므로 이것은 $(\mathbb{Q}, \le)$와 순서동형이 아닙니다. (1)에서 끝점이 없다는 가정을 뺄 수 없습니다.
:::

:::counterexample[이웃한 두 원소가 있는 가산 순서]
$(\mathbb{Z}, \le)$는 가산이고 끝점이 없지만 $(\mathbb{Q}, \le)$와 순서동형이 아닙니다. $H$가 $(\mathbb{Z}, \le)$에서 $(\mathbb{Q}, \le)$로의 순서동형사상이면 $H(0)$과 $H(1)$ 사이의 유리수가 $0$과 $1$ 사이의 정수에서 와야 하는데 그런 정수는 없습니다. (1)에서 조밀하다는 가정을 뺄 수 없습니다. 그래도 (4)에 의해 $\mathbb{Z}$는 $\mathbb{Q}$ 안에 순서를 지키며 들어갑니다.
:::

## 확인 질문

:::check[(1)이 주는 순서동형사상은 하나뿐인가?]
아닙니다. (3)에서 $n = 1$로 두면 $a_1$과 $b_1$을 마음대로 잡아도 가정이 성립하므로, $D$의 어느 원소도 어느 원소로든 보낼 수 있습니다. 예컨대 $q$를 $q + 1$로 보내는 것과 $2q$로 보내는 것은 둘 다 $(\mathbb{Q}, \le)$에서 자신으로의 순서동형사상입니다.
:::

:::check[(6)의 증명을 $\mathbb{Q}$와 $\mathbb{Q} - \{0\}$에 그대로 쓰면 어디에서 막히는가?]
$E$의 상한을 잡는 단계입니다. $E$는 $\mathbb{Q}$의 공집합이 아니고 위로 유계인 부분집합이지만, $\mathbb{Q}$ 안에 상한이 있다는 보장이 없습니다. 실제로 (5)의 (i)에 의해 순서동형사상 $H$가 있고, 그 $H$에 대한 $E$는 $\mathbb{Q}$에서 상한을 갖지 않습니다.
:::
