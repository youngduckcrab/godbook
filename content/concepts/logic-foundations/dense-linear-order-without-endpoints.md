---
title: 끝점 없는 조밀 순서
title_en: Dense linear orders without endpoints
aliases: [조밀한 전순서집합, 끝점 없는 조밀한 전순서, 조밀 순서의 이론, dense linear order without endpoints, dense linear ordering, DLO]
kind: definition
field: logic-foundations
msc: ["03C07", "06A05"]
level: undergrad
summary: 서로 다른 두 원소 사이에 늘 다른 원소가 있는 전순서를 조밀하다고 하고, 최소 원소도 최대 원소도 없는 조밀한 전순서의 이론을 문장 여섯 개로 적는다. 유한 개의 원소 사이의 어느 자리에나 원소가 있다는 것, 순서를 지키는 유한한 사상을 원소 하나씩 넓힐 수 있다는 것, 유리수와 실수의 순서 같은 모형을 증명한다.
requires: [orders-and-graphs-as-structures, partial-isomorphism, back-and-forth-theorem, formula-with-parameters, theory-and-elementary-equivalence, satisfaction-depends-on-free-variables, isomorphic-structures, partial-order, bounds-in-a-partially-ordered-set, well-ordered-set, prime-number, order-preserving-map, lexicographic-and-ordered-sum, rationals-are-dense, real-order-axioms, extension-order-on-partial-functions, finite-set, subset-of-finite-set, adding-or-removing-an-element, dense-subset, rationals-are-countable, reals-are-not-countably-infinite]
sources:
  - ref: open-logic-project-text
    loc: "Dense Linear Orders 절, Definition 과 Theorem thm:cantorQ 의 증명, content/model-theory/basics/dlo.tex:12–26, 42–59, 정리 뒤의 Remark, dlo.tex:69–84"
    checked: original
    note: "출처의 정의(12–26행)는 문장 여섯 개로, 비반사, 추이, 비교 가능, 더 큰 원소가 있음, 더 작은 원소가 있음, 조밀의 차례이다. 이 항목의 이론은 앞의 셋을 전순서의 이론으로 묶은 것이다. 42–59행은 정의역이 a_1 < … < a_n 인 부분 동형사상을 원소 하나 더 넓히는 것을 빈 사상, a_1 앞, a_n 뒤, 두 원소 사이의 네 경우로 나누어 보인다. (4)와 (5)의 (i)이다. 69–84행은 유리수의 순서와 실수의 순서가 초등 동치라고 적는다. 확인 질문 '(5)의 (ii)에서 $n = 0$이면 어떤 문장이 되는가?'의 예와 같은 대상이다."
  - ref: zambella-creche-model-theory
    loc: "Some relational structures 장, Dense linear orders 절, relational.tex:21–81, 172–175; Preservation theorems 장, Quantifier elimination by back-and-forth 절, 이산 순서의 연습문제, elimination.tex:281–294"
    checked: original
    note: "출처는 조밀한 순서의 정의에 비교 가능한 두 원소가 있다는 조건 nt 를 넣고(35–40행), 그래서 조밀한 순서가 무한하다고 적는다. 이 항목의 '조밀하다'에는 그 조건이 없고 (2)에서 따로 말한다. 47행은 유리수의 순서가 그 이론의 모형이라고 적는다((6)의 (i)). 50–55행의 유한집합 A < B 사이에 c 가 있다는 판정이 (3)이고, Lemma lem_ordinericco(64–81행)가 (4)이다. 출처의 증명은 b 보다 작은 원소와 큰 원소의 집합을 보내 그 사이의 c 를 찾으며, 이 항목도 그 길을 따른다. Exercise ex_ricco->dlo 는 거꾸로 이 보조정리의 결론이 끝점 없는 조밀 순서를 특징짓는다는 것을 묻는다. 예시 '유리수를 정수 개 이어 놓은 순서'의 끝에 나오는 사전식 순서를 준 ℚ × ℤ 는 elimination.tex 의 연습문제에서 이산 순서의 모형으로 나온다."
  - ref: mathlib4-model-theory
    loc: "noTopOrderSentence, noBotOrderSentence, denselyOrderedSentence, dlo, Order.lean:170–187, exists_between_finsets, exists_orderEmbedding_insert, Order_CountableDenseLinearOrder.lean:41–100"
    checked: original
    note: "출처의 이론 dlo 는 순서의 언어가 ≤ 를 관계 기호로 쓰는 꼴이다. exists_between_finsets 가 (3)의 한 방향, exists_orderEmbedding_insert 가 (4)의 (i)에 대응한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
전순서집합, 엄격한 부분 $\prec$, 제한한 순서는 [[partial-order|부분순서와 전순서]]의 것이고, 최소 원소와 최대 원소는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이다. 순서의 언어 $L_<$, 전순서의 이론 $T_{\mathrm{lin}}$, 전순서집합을 $L_<$-구조로 본다는 말은 [[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]의 것이고, 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. 유한 부분 동형사상과 앞으로 조건, 왔다 갔다 하기 조건은 [[partial-isomorphism|부분 동형사상]]의 것이고, $\operatorname{Par}(D, D')$과 $\operatorname{dom} h$는 [[extension-order-on-partial-functions|부분함수의 확장 순서]]의 것이다. $n$-논리식과 $\mathfrak{M} \models A[\vec{a}]$는 [[formula-with-parameters|원소를 넣은 논리식]]의 것이고, 초등 동치 $\equiv$는 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 것이다. 유한집합은 [[finite-set|유한집합과 원소의 개수]]의 것이고, 사전식 순서 $\preceq_{\mathrm{lex}}$는 [[lexicographic-and-ordered-sum|사전식 순서와 이어 붙인 순서]]의 것이다. 아래에서 $n$은 $0$ 이상인 정수이다.

**조밀한 전순서집합.** 전순서집합 $(D, \preceq)$가 **조밀하다**(dense)는 것은 $a \prec b$인 모든 $a, b \in D$에 대하여 $a \prec c \prec b$인 $c \in D$가 있다는 것이다. 이것은 순서 하나에 관한 성질이고, 위상공간이나 거리공간의 부분집합이 조밀하다는 말([[dense-subset]])과 다른 정의이다. 최소 원소와 최대 원소를 전순서집합의 **끝점**(endpoint)이라 한다.

**이론.** $L_<$-이론 $T_{\mathrm{dlo}}$를 $T_{\mathrm{lin}}$에 세 문장
$$
\begin{gathered}
\forall x_1 \exists x_2\, x_1 \mathrel{\dot{<}} x_2, \\
\forall x_1 \exists x_2\, x_2 \mathrel{\dot{<}} x_1, \\
\begin{aligned}
\forall x_1 \forall x_2 \bigl(&x_1 \mathrel{\dot{<}} x_2 \to \exists x_3 (x_1 \mathrel{\dot{<}} x_3 \\
&\land\ x_3 \mathrel{\dot{<}} x_2)\bigr)
\end{aligned}
\end{gathered}
$$
을 더한 것으로 정한다. 공집합이 아니고 끝점이 없는 조밀한 전순서집합을 **끝점 없는 조밀 순서**(dense linear order without endpoints)라 한다.

다음이 성립한다.

1. (문장의 뜻) $T_{\mathrm{dlo}}$의 모형은 정확히, 끝점 없는 조밀 순서를 $L_<$-구조로 본 것이다.
2. (무한) $(D, \preceq)$가 조밀한 전순서집합이라 하자.
   - (i) $a, b \in D$이고 $a \prec b$이면 $\{c \in D : a \prec c \prec b\}$는 무한집합이다.
   - (ii) $D$에 서로 다른 두 원소가 있으면 $D$는 무한집합이다. 특히 끝점 없는 조밀 순서, 곧 $T_{\mathrm{dlo}}$의 모형의 정의역은 무한집합이다.
3. (유한 집합 사이의 자리) 공집합이 아닌 전순서집합 $(D, \preceq)$에 대하여 다음은 동치이다.
   - (가) $(D, \preceq)$는 끝점 없는 조밀 순서이다.
   - (나) $U$, $V$가 $D$의 유한 부분집합이고 모든 $u \in U$와 $v \in V$에서 $u \prec v$이면, 모든 $u \in U$에서 $u \prec d$이고 모든 $v \in V$에서 $d \prec v$인 $d \in D$가 있다. $U$나 $V$는 공집합이어도 된다.
4. (원소 하나 더 보내기) $(D, \preceq)$가 전순서집합이고 $(D', \preceq')$이 끝점 없는 조밀 순서라 하자.
   - (i) $h \in \operatorname{Par}(D, D')$이고 $\operatorname{dom} h$가 유한집합이며 $x \prec y$인 모든 $x, y \in \operatorname{dom} h$에서 $h(x) \prec' h(y)$라 하자. 모든 $a \in D$에 대하여, $h \cup \{(a, b)\}$가 $\operatorname{Par}(D, D')$의 원소이고 $x \prec y$인 모든 $x, y \in \operatorname{dom} h \cup \{a\}$에서 같은 조건을 만족하는 $b \in D'$이 있다.
   - (ii) $\langle a_1, \dots, a_n \rangle$이 $D$의, $\langle b_1, \dots, b_n \rangle$이 $D'$의 원소의 열이고, $1 \le i, j \le n$인 모든 $i$, $j$에서 $a_i \prec a_j$인 것이 정확히 $b_i \prec' b_j$일 때라 하자. 그러면 모든 $a \in D$에 대하여, $1 \le i \le n$인 모든 $i$에서 "$a_i \prec a$인 것은 정확히 $b_i \prec' b$일 때"이고 "$a \prec a_i$인 것은 정확히 $b \prec' b_i$일 때"인 $b \in D'$이 있다. 이때 $a = a_i$인 것은 정확히 $b = b_i$일 때이다.
5. (왔다 갔다 하기) $\mathfrak{M} \models T_{\mathrm{lin}}$, $\mathfrak{M}' \models T_{\mathrm{dlo}}$이고 $\mathcal{I}$가 $\mathfrak{M}$에서 $\mathfrak{M}'$으로의 유한 부분 동형사상 전체의 집합이라 하자.
   - (i) $\emptyset \in \mathcal{I}$이고 $\mathcal{I}$는 앞으로 조건을 만족한다. $\mathfrak{M} \models T_{\mathrm{dlo}}$이면 $\mathcal{I}$는 왔다 갔다 하기 조건을 만족한다.
   - (ii) $\mathfrak{M} \models T_{\mathrm{dlo}}$라 하고, 두 순서의 엄격한 부분을 $\prec$, $\prec'$이라 하자. 길이 $n$인 두 열 $\vec{a}$, $\vec{b}$가 (4)의 (ii)의 가정을 만족하면, 모든 $n$-논리식인 $L_<$-논리식 $A$에서 $\mathfrak{M} \models A[\vec{a}]$인 것은 정확히 $\mathfrak{M}' \models A[\vec{b}]$일 때이다. 특히 $\mathfrak{M} \equiv \mathfrak{M}'$이다.
6. (모형의 예)
   - (i) $S \subseteq \mathbb{R}$이고 $x < y$인 모든 실수 $x$, $y$에 대하여 $x < s < y$인 $s \in S$가 있으면 $(S, \le)$는 끝점 없는 조밀 순서이다. 특히 $(\mathbb{Q}, \le)$, $(\mathbb{R}, \le)$, $(\mathbb{Q} - \{0\}, \le)$, $(\mathbb{R} - \{0\}, \le)$가 그러하다.
   - (ii) $(\mathbb{Z}, \le)$와 $(\mathbb{N}, \le)$는 조밀하지 않다.
   - (iii) $(D, \preceq)$가 끝점 없는 조밀 순서이고 $a, b \in D$, $a \prec b$이면, $\{c \in D : a \prec c \prec b\}$와 $\{c \in D : a \prec c\}$와 $\{c \in D : c \prec b\}$에 제한한 순서를 준 것은 끝점 없는 조밀 순서이다.
   - (iv) $(A, \preceq_A)$가 공집합이 아닌 전순서집합이고 $(B, \preceq_B)$가 끝점 없는 조밀 순서이면 $(A \times B, \preceq_{\mathrm{lex}})$는 끝점 없는 조밀 순서이다.
:::

:::english
**Dense totally ordered sets.** A totally ordered set $(D, \preceq)$ is **dense** if for all $a, b \in D$ with $a \prec b$ there is $c \in D$ with $a \prec c \prec b$. This is a property of a single order and a different definition from that of a dense subset of a topological or metric space. A least element and a greatest element are called **endpoints** of the totally ordered set.

**The theory.** $T_{\mathrm{dlo}}$ is the $L_<$-theory obtained from the theory $T_{\mathrm{lin}}$ of total orders by adding the three sentences displayed above: every element has a larger one, every element has a smaller one, and between any two comparable elements there is another. A nonempty dense totally ordered set without endpoints is called a **dense linear order without endpoints**.

Let $n \ge 0$ be an integer. The following hold.

1. (What the sentences say) The models of $T_{\mathrm{dlo}}$ are exactly the dense linear orders without endpoints, viewed as $L_<$-structures.
2. (Infinitude) Let $(D, \preceq)$ be a dense totally ordered set.
   - (i) If $a, b \in D$ and $a \prec b$, then $\{c \in D : a \prec c \prec b\}$ is infinite.
   - (ii) If $D$ has two distinct elements, then $D$ is infinite. In particular, a dense linear order without endpoints, that is, the domain of a model of $T_{\mathrm{dlo}}$, is infinite.
3. (Places between finite sets) For a nonempty totally ordered set $(D, \preceq)$ the following are equivalent.
   - (a) $(D, \preceq)$ is a dense linear order without endpoints.
   - (b) If $U$ and $V$ are finite subsets of $D$ with $u \prec v$ for all $u \in U$ and $v \in V$, then there is $d \in D$ with $u \prec d$ for all $u \in U$ and $d \prec v$ for all $v \in V$. Either of $U$, $V$ may be empty.
4. (Sending one more element) Let $(D, \preceq)$ be a totally ordered set and $(D', \preceq')$ a dense linear order without endpoints.
   - (i) Let $h \in \operatorname{Par}(D, D')$ have finite domain and satisfy $h(x) \prec' h(y)$ for all $x, y \in \operatorname{dom} h$ with $x \prec y$. Then for every $a \in D$ there is $b \in D'$ such that $h \cup \{(a, b)\}$ belongs to $\operatorname{Par}(D, D')$ and satisfies the same condition for all $x, y \in \operatorname{dom} h \cup \{a\}$ with $x \prec y$.
   - (ii) Let $\langle a_1, \dots, a_n \rangle$ and $\langle b_1, \dots, b_n \rangle$ be sequences in $D$ and $D'$ such that for all $1 \le i, j \le n$, $a_i \prec a_j$ if and only if $b_i \prec' b_j$. Then for every $a \in D$ there is $b \in D'$ such that for all $1 \le i \le n$, $a_i \prec a$ if and only if $b_i \prec' b$, and $a \prec a_i$ if and only if $b \prec' b_i$. In that case $a = a_i$ if and only if $b = b_i$.
5. (Back and forth) Let $\mathfrak{M} \models T_{\mathrm{lin}}$ and $\mathfrak{M}' \models T_{\mathrm{dlo}}$, and let $\mathcal{I}$ be the set of all finite partial isomorphisms from $\mathfrak{M}$ to $\mathfrak{M}'$.
   - (i) $\emptyset \in \mathcal{I}$, and $\mathcal{I}$ has the forth property. If $\mathfrak{M} \models T_{\mathrm{dlo}}$, then $\mathcal{I}$ has the back-and-forth property.
   - (ii) Let $\mathfrak{M} \models T_{\mathrm{dlo}}$, and let $\prec$, $\prec'$ be the strict parts of the two orders. If two sequences $\vec{a}$, $\vec{b}$ of length $n$ satisfy the hypothesis of (4)(ii), then for every $L_<$-formula $A$ that is an $n$-formula, $\mathfrak{M} \models A[\vec{a}]$ if and only if $\mathfrak{M}' \models A[\vec{b}]$. In particular, $\mathfrak{M} \equiv \mathfrak{M}'$.
6. (Examples of models)
   - (i) If $S \subseteq \mathbb{R}$ and for all real $x < y$ there is $s \in S$ with $x < s < y$, then $(S, \le)$ is a dense linear order without endpoints. In particular this holds for $(\mathbb{Q}, \le)$, $(\mathbb{R}, \le)$, $(\mathbb{Q} - \{0\}, \le)$ and $(\mathbb{R} - \{0\}, \le)$.
   - (ii) $(\mathbb{Z}, \le)$ and $(\mathbb{N}, \le)$ are not dense.
   - (iii) If $(D, \preceq)$ is a dense linear order without endpoints and $a, b \in D$, $a \prec b$, then $\{c \in D : a \prec c \prec b\}$, $\{c \in D : a \prec c\}$ and $\{c \in D : c \prec b\}$ with the restricted order are dense linear orders without endpoints.
   - (iv) If $(A, \preceq_A)$ is a nonempty totally ordered set and $(B, \preceq_B)$ is a dense linear order without endpoints, then $(A \times B, \preceq_{\mathrm{lex}})$ is a dense linear order without endpoints.
:::

## 직관

유리수를 직선 위에 늘어놓으면 어느 두 수 사이에도 다른 수가 있고, 왼쪽으로도 오른쪽으로도 끝이 없습니다. $T_{\mathrm{dlo}}$는 이 두 가지만 적은 이론입니다.

원소를 유한 개 골라 놓으면 나머지 원소가 들어갈 수 있는 자리는 맨 앞, 맨 뒤, 이웃한 두 원소 사이뿐입니다. (3)은 끝점 없는 조밀 순서에서는 이 자리가 하나도 비어 있지 않다는 말입니다. 맨 앞과 맨 뒤가 비지 않는 것은 끝점이 없기 때문이고, 사이가 비지 않는 것은 조밀하기 때문입니다. 두 조건이 $U$나 $V$를 공집합으로 두는 것으로 한 문장에 합쳐집니다.

그래서 이런 순서로 보낼 때는 막히는 일이 없습니다. 원소를 몇 개 보낸 뒤에 새 원소가 나오면, 그것이 놓인 자리와 같은 자리에서 아무 원소나 잡으면 됩니다.

## 성질의 증명

:::proof
**(1)** 순서와 그래프를 구조로 보기의 (1)에 의해 $T_{\mathrm{lin}}$의 모형은 정확히 공집합이 아닌 전순서집합 $(D, \preceq)$를 $L_<$-구조로 본 것이다. [[formula-with-parameters|원소를 넣은 논리식]]의 (2)와 (4)의 (ii)에 의해 더한 세 문장이 그 구조에서 참인 것은 차례로 정확히, 모든 $a \in D$에 $a \prec b$인 $b \in D$가 있을 때, 모든 $a$에 $b \prec a$인 $b$가 있을 때, $(D, \preceq)$가 조밀할 때이다. [[partial-order|부분순서와 전순서]]의 (3)의 (ii)에 의해 첫째는 $D$에 최대 원소가 없다는 것이고 둘째는 최소 원소가 없다는 것이다.

**(2)** (i) $J = \{c \in D : a \prec c \prec b\}$는 조밀하므로 공집합이 아니다. $J$가 유한집합이면 [[well-ordered-set|정렬집합]]의 (7)의 (iii)에 의해 최소 원소 $m$이 있다. $a \prec m$이므로 $a \prec c \prec m$인 $c$가 있고, $c \prec b$이므로 $c \in J$인데 $c \prec m$이어서 $m$이 최소라는 것에 어긋난다.

(ii) 서로 다른 두 원소 가운데 하나가 다른 것보다 작으므로 (i)에 의해 $D$는 무한집합을 부분집합으로 갖고, 유한집합의 부분집합은 유한집합이므로([[subset-of-finite-set|유한집합의 부분집합]]의 (1)) $D$는 무한집합이다. 끝점 없는 조밀 순서에는 원소 $a$가 있고 $a$가 최대 원소가 아니므로 $a \prec b$인 $b$도 있다.

**(3)** (가)라 하고 $U$, $V$가 (나)와 같다고 하자. $V$는 공집합이 아니면 최소 원소를 갖고(정렬집합의 (7)의 (iii)), $U$는 공집합이 아니면 같은 사실을 거꾸로 된 전순서에 써서 최대 원소를 갖는다. 둘 다 공집합이 아니면 $\max U \prec \min V$이므로 조밀성에 의해 $\max U \prec d \prec \min V$인 $d$가 있다. $U \ne \emptyset$이고 $V = \emptyset$이면 $\max U$가 $D$의 최대 원소가 아니므로 $\max U \prec d$인 $d$가 있고, $U = \emptyset$이고 $V \ne \emptyset$이면 $d \prec \min V$인 $d$가 있다. 둘 다 공집합이면 $D$의 아무 원소나 된다. 부분순서와 전순서의 (1)의 (iv)에 의해 이 $d$는 $U$와 $V$의 다른 원소에 대해서도 조건을 만족한다.

(나)라 하자. $a \prec b$이면 $U = \{a\}$, $V = \{b\}$에서 $a \prec d \prec b$인 $d$를 얻으므로 조밀하다. $U = \{a\}$, $V = \emptyset$에서 $a$가 최대 원소가 아님을, $U = \emptyset$, $V = \{a\}$에서 $a$가 최소 원소가 아님을 얻는다.

**(4)** (i) $a \in \operatorname{dom} h$이면 $b = h(a)$로 둔다. $a \notin \operatorname{dom} h$라 하자. $U = \{h(x) : x \in \operatorname{dom} h,\ x \prec a\}$와 $V = \{h(y) : y \in \operatorname{dom} h,\ a \prec y\}$는 $D'$의 유한 부분집합이다. $x \prec a \prec y$이면 $x \prec y$이므로 $h(x) \prec' h(y)$이다. (3)에 의해 $U$의 모든 원소보다 크고 $V$의 모든 원소보다 작은 $b \in D'$이 있다. $\operatorname{dom} h \cup \{a\}$의 원소 $x \prec y$를 보자. 둘 다 $\operatorname{dom} h$에 있으면 가정이고, $y = a$이면 $h(x) \in U$이므로 $h(x) \prec' b$이며, $x = a$이면 $h(y) \in V$이므로 $b \prec' h(y)$이다.

(ii) 두 순서가 전순서이므로 $a_i = a_j$인 것은 $a_i \prec a_j$도 $a_j \prec a_i$도 아닐 때이고, 가정에 의해 이것은 정확히 $b_i = b_j$일 때이다. 그래서 $h = \{(a_1, b_1), \dots, (a_n, b_n)\}$은 부분함수이고 (i)의 가정을 만족한다. (i)의 $b$를 잡으면 $h' = h \cup \{(a, b)\}$는 $\{a_1, \dots, a_n, a\}$에 제한한 전순서에서 $(D', \preceq')$으로의 엄격하게 순서를 지키는 함수이므로, [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (1)의 (iii)에 의해 $x \prec y$인 것은 정확히 $h'(x) \prec' h'(y)$일 때이다. $x$와 $y$에 $a_i$와 $a$를 넣으면 된다. 마지막 문장은 $h'$이 단사라는 것이다.

**(5)** (i) $L_<$에는 항 기호가 없으므로 부분 동형사상의 (6)의 (ii)에 의해 $\emptyset \in \mathcal{I}$이다. 부분 동형사상의 (3)의 (ii)에 의해 $\mathcal{I}$의 원소는 정확히 (4)의 (i)의 가정을 만족하는 $h$이므로, (4)의 (i)이 앞으로 조건이다. $\mathfrak{M} \models T_{\mathrm{dlo}}$이면 $\mathfrak{M}'$에서 $\mathfrak{M}$으로의 유한 부분 동형사상 전체의 집합도 앞으로 조건을 만족한다. 부분 동형사상의 (4)의 (ii)에 의해 이 집합은 $\{h^{-1} : h \in \mathcal{I}\}$이므로, 부분 동형사상의 (8)의 (i)에 의해 $\mathcal{I}$는 뒤로 조건을 만족한다.

(ii) (4)의 (ii)의 증명에서 본 것처럼 $h = \{(a_1, b_1), \dots, (a_n, b_n)\}$은 (4)의 (i)의 가정을 만족하므로 $h \in \mathcal{I}$이고 $h \circ \vec{a} = \vec{b}$이다. [[back-and-forth-theorem|왔다 갔다 하기 정리]]의 (1)의 (ii)와 (iii)에서 나온다.

**(6)** (i) $(S, \le)$는 부분순서와 전순서의 (6)의 (ii)와 (4)에 의해 전순서집합이다. 가정을 $x = 0$, $y = 1$에 쓰면 $S \ne \emptyset$이고, $x, y \in S$에 쓰면 조밀하다. $s \in S$이면 $s$와 $s + 1$ 사이, $s - 1$과 $s$ 사이에 $S$의 원소가 있으므로 끝점이 없다. [[rationals-are-dense|유리수의 조밀성]]의 (2)에 의해 $\mathbb{Q}$는 가정을 만족한다. $x < y$이고 $x < r < y$인 유리수 $r$이 $0$이면 $x < r' < 0$인 유리수 $r'$을 잡는다. $r' < y$이므로 $\mathbb{Q} - \{0\}$도 가정을 만족한다. $\mathbb{Q} \subseteq \mathbb{R}$이고 $\mathbb{Q} - \{0\} \subseteq \mathbb{R} - \{0\}$이므로 나머지 둘도 그러하다.

(ii) $1 < 2$인데 $1 < c < 2$인 정수 $c$는 없다([[prime-number]]의 (Z1)).

(iii) 세 집합을 차례로 $J_1$, $J_2$, $J_3$이라 하자. 조밀하므로 $J_1$은 공집합이 아니고 $J_1 \subseteq J_2 \cap J_3$이다. 셋 가운데 하나 $J$의 두 원소 사이에 있는 $D$의 원소는 $J$에 들므로 $J$는 조밀하다. $c \in J_1$이면 $a \prec c' \prec c \prec c'' \prec b$인 $c'$, $c''$이 있고 둘 다 $J_1$에 든다. $c \in J_2$이면 $a \prec c' \prec c$인 $c'$과, $D$에 최대 원소가 없으므로 $c \prec c''$인 $c''$이 있고 둘 다 $J_2$에 든다. $J_3$도 같은 식이다.

(iv) 사전식 순서와 이어 붙인 순서의 (2)의 (i)에 의해 $\preceq_{\mathrm{lex}}$는 전순서이고 $A \times B \ne \emptyset$이다. $(a, b) \in A \times B$이면 $b' \prec_B b \prec_B b''$인 $b'$, $b''$이 있고 $(a, b') \prec_{\mathrm{lex}} (a, b) \prec_{\mathrm{lex}} (a, b'')$이므로 끝점이 없다. $(a, b) \prec_{\mathrm{lex}} (a', b')$이라 하자. $a = a'$이고 $b \prec_B b'$이면 $b \prec_B c \prec_B b'$인 $c$로 $(a, c)$가 둘 사이에 있다. $a \prec_A a'$이면 $b \prec_B c$인 $c$를 잡으면 $(a, b) \prec_{\mathrm{lex}} (a, c) \prec_{\mathrm{lex}} (a', b')$이다.
:::

## 예시와 반례

:::example[정해진 세 원소 옆에 새 원소의 자리 찾기]
$(D, \preceq)$와 $(D', \preceq')$이 모두 $(\mathbb{Q}, \le)$이고 $\langle a_1, a_2, a_3 \rangle = \langle 5, 0, 2 \rangle$, $\langle b_1, b_2, b_3 \rangle = \langle 1, -1, \tfrac12 \rangle$이라 합시다. 크기순이 아니어도 (4)의 (ii)의 가정은 성립합니다. $a = 3$이면 $0$과 $2$보다 크고 $5$보다 작으므로 $U = \{-1, \tfrac12\}$, $V = \{1\}$이고 $b$로 $\tfrac34$를 잡을 수 있습니다. $a = 7$이면 $V = \emptyset$이고 $b$로 $2$를 잡을 수 있습니다.
:::

:::counterexample[조밀하지만 끝점이 있어 원소를 더 보낼 수 없는 순서]
$D' = \{x \in \mathbb{R} : 0 \le x \le 1\}$에 실수의 순서를 주면 조밀하지만 끝점 $0$과 $1$이 있습니다. $D = \mathbb{Q}$이고 $h = \{(0, 0)\}$이면, $a = -1$을 보낼 $0$보다 작은 원소가 $D'$에 없습니다. (4)의 (i)에서 끝점이 없다는 가정을 뺄 수 없습니다.
:::

:::counterexample[원소가 하나인 전순서집합]
원소가 하나인 전순서집합에는 $a \prec b$인 두 원소가 없으므로 이 항목의 뜻으로 조밀합니다. 그 원소는 최소 원소이자 최대 원소입니다. 그래서 (2)의 (ii)에서 "서로 다른 두 원소가 있으면"을 뺄 수 없습니다.
:::

:::example[유리수를 정수 개 이어 놓은 순서]
$(\mathbb{Z}, \le)$는 조밀하지 않지만 (6)의 (iv)에 의해 사전식 순서를 준 $\mathbb{Z} \times \mathbb{Q}$는 끝점 없는 조밀 순서입니다. $(0, 1)$과 $(1, 1)$ 사이에는 $(0, 2)$도 $(1, 0)$도 있습니다. 순서를 바꾸어 $\mathbb{Q} \times \mathbb{Z}$에 사전식 순서를 주면 $(0, 1)$과 $(0, 2)$ 사이에 아무 원소도 없으므로 조밀하지 않습니다.
:::

## 확인 질문

:::check[(3)의 (나)에서 $U = V = \emptyset$인 경우는 무엇을 말하는가?]
조건은 저절로 성립하고 결론은 "$d \in D$가 있다"입니다. $D$가 공집합이 아니라는 가정이 이것을 줍니다.
:::

:::check[(5)의 (ii)에서 $n = 0$이면 어떤 문장이 되는가?]
두 열이 빈 열이므로 가정은 저절로 성립하고, 결론은 "모든 $L_<$-문장이 $\mathfrak{M}$에서 참인 것은 정확히 $\mathfrak{M}'$에서 참일 때", 곧 $\mathfrak{M} \equiv \mathfrak{M}'$입니다. 예컨대 유리수의 순서와 실수의 순서는 초등 동치입니다.
:::

:::check[$(\mathbb{R}, \le)$에서 $(\mathbb{Q}, \le)$로 가는 유한 부분 동형사상은 늘 원소 하나를 더 품게 넓힐 수 있는가?]
그렇습니다. (4)는 두 순서의 크기를 묻지 않습니다. 예컨대 $\{(0, 0), (2, 1)\}$의 정의역에 $\sqrt{2}$를 더하려면 $0$과 $1$ 사이의 유리수를 하나 잡으면 됩니다. 다만 이 일을 되풀이해 $\mathbb{R}$ 전체를 보낼 수는 없습니다. [[rationals-are-countable|유리수 전체는 가산 무한 집합]]이고 실수 전체는 그렇지 않으므로([[reals-are-not-countably-infinite]]) $\mathbb{R}$에서 $\mathbb{Q}$로의 단사가 없기 때문입니다.
:::
