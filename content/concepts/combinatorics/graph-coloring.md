---
title: 꼭짓점 색칠과 채색수
title_en: Vertex Coloring and Chromatic Number
aliases: [그래프 색칠, 꼭짓점 색칠, 올바른 색칠, k-색칠, 채색수, graph coloring, vertex coloring, proper coloring, k-coloring, chromatic number]
kind: definition
field: combinatorics
msc: ["05C15"]
level: undergrad
summary: 그래프의 꼭짓점마다 1 부터 k 까지의 정수 하나를 색으로 주는 함수를 k-색칠이라 하고, 인접한 두 꼭짓점의 색이 늘 다르면 올바른 색칠이라 한다. 올바른 k-색칠이 있는 가장 작은 자연수 k 를 채색수 χ(G) 라 한다. 채색수는 1 이상 꼭짓점의 개수 이하이고, 올바른 k-색칠이 있는 것은 정확히 k 가 채색수 이상일 때이며, 동형인 그래프의 채색수는 같다.
requires: [set, subset, function, image-and-preimage, injective-surjective-bijective, inverse-function, function-composition, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, pigeonhole-principle, graph, graph-isomorphism]
sources:
  - ref: levin-discrete-mathematics
    loc: "2.5 Coloring, 소절 Section Preview 의 정의 문단 source/sec_gt-coloring.ptx:97–122, 소절 Coloring Vertices 의 Example 2.5.3 (204–287)과 문단 504–515; 2.8 Chapter Summary, Chapter Review 18번 (source/exercises/gt-conc.ptx:700–769); 2.1 Problems and Definitions, 용어집 Graph Theory Definitions 의 Vertex coloring (source/sec_gt-intro.ptx:1630–1642)"
    checked: original
    note: "출처 97–120 은 꼭짓점에 색을 주는 것을 vertex coloring, 인접한 꼭짓점의 색이 다른 것을 proper 라 하고, 올바른 색칠에 필요한 색의 가장 작은 개수를 chromatic number χ(G) 라 한다. 출처는 Example 2.5.3 의 풀이에서 색을 Red, Blue, Green 같은 이름으로 쓴다. 이 사이트는 색을 {1, …, k} 의 원소로 두어 색칠을 함수 V → {1, …, k} 로 쓰고, 채색수를 '올바른 k-색칠이 있는 가장 작은 자연수 k'로 정한다. 출처 109–111 은 '모든 꼭짓점에 다른 색을 주면 된다'며 모든 그래프에 올바른 색칠이 있다고 적고, 511–515 는 χ(G) 가 1 이상 꼭짓점의 개수 이하라고 적는다((1)). 예시 '다섯 변 그래프의 채색수'에서 서로 인접한 세 꼭짓점 때문에 두 색으로는 칠할 수 없다고 보이는 것은 Example 2.5.3 의 가운데 그래프의 풀이와 같은 발상이다. Chapter Review 18번은 세 문장의 참·거짓을 묻는다. 첫째 '채색수가 같은 두 그래프는 동형이다'의 풀이는 거짓이라 하며 K_{3,3} 과 K_{3,4} 를 들고(반례 '채색수가 같지만 동형이 아닌 두 그래프'와 같은 물음), 셋째 '동형인 두 그래프는 채색수가 같다'의 풀이는 참이라 하며 동형사상으로 올바른 색칠을 옮긴다((4)와 같은 논법)."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.8 Graph Coloring, Definition 5.8.1 (p.118), Definition 5.8.5 와 뒤 문단 (p.118), Definition 5.8.6 과 뒤 문단 (p.119), Theorem 5.8.9 앞 문단 (p.120)"
    checked: original
    note: "출처 Definition 5.8.1 은 인접한 두 꼭짓점의 색이 같지 않게 색을 주는 것을 proper coloring 이라 하고, 뒤 문단은 색이 정수 같은 아무 서로 다른 꼬리표여도 된다고 적으며 이 절의 그래프를 단순 그래프로 가정한다. Definition 5.8.6 은 올바른 색칠에 필요한 색의 가장 작은 개수를 χ(G) 로 쓰고, 뒤 문단은 꼭짓점이 n 개인 그래프에서 1 ≤ χ(G) ≤ n 이라 적는다. 5.8.5 뒤 문단은 모든 꼭짓점에 다른 색을 주면 올바른 색칠이 된다고 적고, 올바르게 칠한 그래프에서 한 색을 받은 꼭짓점들이 독립집합(어느 두 꼭짓점도 인접하지 않은 집합)을 이룬다고 적는다((3)의 한 방향). p.120 의 Theorem 5.8.9 앞 문단도 한 색의 꼭짓점 전체(color class)가 독립집합이라고 다시 적는다. Definition 5.8.6 뒤 문단은 변이 없는 그래프의 채색수가 1 이라고 적는다. 확인 질문 '꼭짓점이 1개인 그래프의 채색수는 얼마인가?'는 그 한 경우이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(고립점이 있는 그래프의 오일러 조건, 다중변을 피한 열린 트레일). 자기 검토에서 연결 조건 없던 직관 문장, 출처에 없는 별칭, 근거 빠진 문장 등 9건과 loc 4곳을 고쳤다."
added: 2026-12-02
---

:::statement
그래프, 꼭짓점, 변, 인접은 [[graph|그래프]]의 것이고, 동형사상과 $\cong$은 [[graph-isomorphism|그래프의 동형]]의 것이다. 함수, 역상, 단사, 전단사, 역함수, 합성은 [[function]], [[image-and-preimage|상과 역상]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[inverse-function|역관계와 역함수]], [[function-composition|함수의 합성]]의 것이고, $\{1, \dots, n\}$과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique]]의 것이다.

**색칠.** $G = (V, E)$가 그래프이고 $k$가 자연수라 하자. 함수 $c : V \to \{1, \dots, k\}$를 $G$의 **$k$-색칠**($k$-coloring)이라 하고, $c(v)$를 꼭짓점 $v$의 **색**이라 한다. $k$-색칠 $c$가 **올바르다**(proper)는 것은 정확히 모든 $\{u, v\} \in E$에서 $c(u) \ne c(v)$일 때, 곧 인접한 두 꼭짓점의 색이 늘 다를 때이다.

**채색수.** 아래 (1)에 의해 $G$의 올바른 $k$-색칠이 있는 자연수 $k$가 있다. 그런 자연수 $k$ 전체의 집합의 최소 원소를 $G$의 **채색수**(chromatic number)라 하고 $\chi(G)$로 쓴다. 괄호 안에 그래프를 쓰는 이 기호는 르베그 적분 강의의 지시함수 $\chi_A$와 다른 것이다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이다.

1. (채색수의 범위) $n = |V|$라 하면 전단사 $h : V \to \{1, \dots, n\}$이 있고, 그런 $h$는 모두 $G$의 올바른 $n$-색칠이다. 따라서 $\chi(G)$가 정해지고 $1 \le \chi(G) \le |V|$이다.
2. (색의 개수를 늘리기) $c$가 $G$의 올바른 $k$-색칠이고 $k'$이 $k \le k'$인 자연수이면, 공역을 $\{1, \dots, k'\}$으로 선언한 $c$는 $G$의 올바른 $k'$-색칠이다. 따라서 자연수 $k$에 대하여 $G$의 올바른 $k$-색칠이 있는 것은 정확히 $k \ge \chi(G)$일 때이다.
3. (같은 색의 꼭짓점) $k$-색칠 $c$가 올바른 것은 정확히 모든 $j \in \{1, \dots, k\}$에서 역상 $c^{-1}(\{j\})$의 어느 두 꼭짓점도 인접하지 않을 때, 곧 $e \subseteq c^{-1}(\{j\})$인 $e \in E$가 없을 때이다.
4. (동형사상) $G' = (V', E')$이 그래프이고 $f : V \to V'$이 $G$에서 $G'$으로의 동형사상이며 $c'$이 $G'$의 올바른 $k$-색칠이면, $c' \circ f$는 $G$의 올바른 $k$-색칠이다. 따라서 $G \cong G'$이면 $\chi(G) = \chi(G')$이다.

증명에서 정수의 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 (Z6), (L2)와 그 항목의 2(자연수의 공집합이 아닌 부분집합의 최소 원소)를 쓴다.
:::

:::english
Graphs, vertices, edges and adjacency are as in the entry on graphs, and isomorphisms and $\cong$ are as in the entry on isomorphism of graphs. Functions, preimages, injections, bijections, inverse functions and composition are as in the entries on functions, images and preimages, injections, surjections and bijections, inverse relations and inverse functions, and composition of functions; $\{1, \dots, n\}$ and the number of elements $|A|$ are as in the entries on finite sets and on the uniqueness of the number of elements.

**Colorings.** Let $G = (V, E)$ be a graph and $k$ a natural number. A function $c : V \to \{1, \dots, k\}$ is called a **$k$-coloring** of $G$, and $c(v)$ is called the **color** of the vertex $v$. A $k$-coloring $c$ is **proper** exactly when $c(u) \ne c(v)$ for every $\{u, v\} \in E$, that is, exactly when any two adjacent vertices always have different colors.

**Chromatic number.** By (1) below there is a natural number $k$ for which $G$ has a proper $k$-coloring. The least element of the set of all such natural numbers $k$ is called the **chromatic number** of $G$ and is denoted $\chi(G)$. This symbol, with a graph in the parentheses, is different from the indicator function $\chi_A$ of the course on Lebesgue integration.

The following hold. Below, $G = (V, E)$ is a graph.

1. (Range of the chromatic number) If $n = |V|$, then there is a bijection $h : V \to \{1, \dots, n\}$, and every such $h$ is a proper $n$-coloring of $G$. Hence $\chi(G)$ is defined and $1 \le \chi(G) \le |V|$.
2. (Enlarging the number of colors) If $c$ is a proper $k$-coloring of $G$ and $k'$ is a natural number with $k \le k'$, then $c$, with codomain declared to be $\{1, \dots, k'\}$, is a proper $k'$-coloring of $G$. Hence, for a natural number $k$, $G$ has a proper $k$-coloring exactly when $k \ge \chi(G)$.
3. (Vertices of one color) A $k$-coloring $c$ is proper exactly when for every $j \in \{1, \dots, k\}$ no two vertices of the preimage $c^{-1}(\{j\})$ are adjacent, that is, exactly when there is no $e \in E$ with $e \subseteq c^{-1}(\{j\})$.
4. (Isomorphisms) If $G' = (V', E')$ is a graph, $f : V \to V'$ is an isomorphism from $G$ to $G'$ and $c'$ is a proper $k$-coloring of $G'$, then $c' \circ f$ is a proper $k$-coloring of $G$. Hence $G \cong G'$ implies $\chi(G) = \chi(G')$.

In the proofs we use, for the order of integers, (Z1) of the entry on prime numbers and (Z6), (L2) and item 2 (a least element of a nonempty set of natural numbers) of the statement of the well-ordering principle.
:::

## 직관

지도에서 이웃한 나라를 다른 색으로 칠하듯, 변으로 이어진 두 꼭짓점에 다른 색을 주는 일이 올바른 색칠입니다. 나라가 꼭짓점, 국경을 맞댄다는 것이 인접, 색이 함숫값입니다. 색의 이름은 중요하지 않으므로 $1$부터 $k$까지의 정수를 색으로 씁니다. 꼭짓점이 하나라도 있으므로 색은 적어도 하나 필요하고, 그래서 $k$는 자연수로 둡니다.

꼭짓점마다 다른 색을 주면 언제나 올바르므로 색이 모자랄 일은 없고, 물음은 가장 적게 몇 가지로 되느냐입니다. 그 가장 작은 수가 채색수입니다. 색이 $k$가지로 되면 그보다 많은 색으로도 되므로(쓰지 않는 색이 있어도 된다), 올바른 $k$-색칠이 있느냐는 $k$가 채색수에 이르렀느냐와 같은 물음입니다((2)).

올바른 색칠에서 한 색을 받은 꼭짓점들끼리는 변이 없습니다((3)). 그래서 올바른 $k$-색칠은 꼭짓점 집합을 "안에 변이 없는" 조각 $k$개로 나누는 일이기도 합니다. 조각 가운데 공집합이 있어도 됩니다.

## 증명

:::idea
(1)은 꼭짓점마다 다른 색을 주는 색칠이고, 채색수는 정렬 원리로 정한 최소 원소이다. (2)는 공역을 넓혀도 올바름이 바뀌지 않는다는 것과 최소 원소의 정의이고, (4)는 동형사상이 변을 변으로 보낸다는 것과 역함수도 동형사상이라는 것이다.
:::

:::hint
(1)에서 전단사 $h$가 올바른 까닭은 변의 두 끝이 서로 다른 꼭짓점이고 $h$가 단사이기 때문입니다.
:::

:::proof
**(1)의 증명.** $V$는 유한집합이고 원소를 $n$개 가지므로 [[finite-set]]의 정의에 의해 전단사 $g : \{1, \dots, n\} \to V$가 있고, [[finite-set]]의 (F3)에 의해 그 역 $h = g^{-1} : V \to \{1, \dots, n\}$은 전단사이다. $V \ne \emptyset$이므로 [[finite-set]]의 (F2)에 의해 $n \ne 0$이고 $n$은 자연수이다. $\{u, v\} \in E$이면 [[graph|그래프]]의 (2)의 (i)에 의해 $u \ne v$이고, $h$가 단사이므로 $h(u) \ne h(v)$이다. 따라서 $h$는 올바른 $n$-색칠이다. 그러므로 올바른 $k$-색칠이 있는 자연수 $k$ 전체의 집합 $K$는 $n$을 원소로 가져 공집합이 아니고, [[well-ordering-principle|정렬 원리]]의 2에 의해 최소 원소 $\chi(G)$가 있다. $\chi(G) \in K \subseteq \mathbb{N}$이므로 (Z1)에 의해 $\chi(G) \ge 1$이고, 최소 원소이므로 $\chi(G) \le n$이다.

**(2)의 증명.** $1 \le j \le k$이면 (Z6)에 의해 $j \le k'$이므로 $\{1, \dots, k\} \subseteq \{1, \dots, k'\}$이고, $c$의 모든 값이 $\{1, \dots, k'\}$에 있다. 올바르다는 조건은 값끼리의 같지 않음이므로 공역과 상관없다. 따라서 공역을 바꾼 $c$는 올바른 $k'$-색칠이다. (1)의 증명의 $K$에 대하여, $k \in K$이면 최소 원소의 정의에 의해 $\chi(G) \le k$이다. 거꾸로 $k \ge \chi(G)$이면 $\chi(G) \in K$이므로 $G$의 올바른 $\chi(G)$-색칠이 있고, 앞 문장에 의해 올바른 $k$-색칠이 있다.

**(3)의 증명.** $c$가 올바르다고 하자. $e \in E$이고 $e \subseteq c^{-1}(\{j\})$라면 [[graph|그래프]]의 (1)의 (ii)에 의해 $e = \{u, v\}$, $u \ne v$로 쓸 수 있고, 역상의 정의에 의해 $c(u) = j = c(v)$가 되어 어긋난다. 거꾸로 그런 $e$가 없다고 하자. $\{u, v\} \in E$이고 $c(u) = c(v) = j$라면 $u, v \in c^{-1}(\{j\})$이므로 $\{u, v\} \subseteq c^{-1}(\{j\})$가 되어 어긋난다. 따라서 $c(u) \ne c(v)$이다.

**(4)의 증명.** $c' \circ f$는 $V$에서 $\{1, \dots, k\}$로의 함수이다. $\{u, v\} \in E$이면 동형사상의 정의 (ii)에 의해 $\{f(u), f(v)\} \in E'$이고, $c'$이 올바르므로 $c'(f(u)) \ne c'(f(v))$이다. 따라서 $c' \circ f$는 올바른 $k$-색칠이다. $G \cong G'$이면 동형사상 $f : V \to V'$이 있고, $c'$을 $G'$의 올바른 $\chi(G')$-색칠로 잡으면 $G$의 올바른 $\chi(G')$-색칠이 생기므로 (2)에 의해 $\chi(G) \le \chi(G')$이다. [[graph-isomorphism|그래프의 동형]]의 (3)의 (ii)에 의해 $f^{-1}$은 $G'$에서 $G$로의 동형사상이므로 같은 방법으로 $\chi(G') \le \chi(G)$이고, (L2)에 의해 $\chi(G) = \chi(G')$이다.
:::

## 예시와 반례

:::example[다섯 변 그래프의 채색수]
$V = \{1, 2, 3, 4\}$, $E = \{\{1, 2\}, \{2, 3\}, \{3, 4\}, \{4, 1\}, \{1, 3\}\}$인 그래프를 $G$라 합시다. $c(1) = 1$, $c(2) = 2$, $c(3) = 3$, $c(4) = 2$로 정한 $c$는 올바른 $3$-색칠입니다. 다섯 변 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 1\}$, $\{1, 3\}$의 두 끝의 색이 차례로 $1 \ne 2$, $2 \ne 3$, $3 \ne 2$, $2 \ne 1$, $1 \ne 3$이기 때문입니다. 따라서 (2)에 의해 $\chi(G) \le 3$입니다.

올바른 $2$-색칠은 없습니다. $2$-색칠 $c$를 $\{1, 2, 3\}$으로 제한하면 원소가 $3$개인 집합에서 원소가 $2$개인 집합으로의 함수이므로 [[pigeonhole-principle|비둘기집 원리]]의 2에 의해 $\{1, 2, 3\}$의 서로 다른 두 꼭짓점의 색이 같습니다. 그런데 $1$, $2$, $3$은 서로 인접하므로 그 두 꼭짓점을 잇는 변에서 색이 같아 올바르지 않습니다. (2)에 의해 $2 < \chi(G)$이므로 (Z1)에 의해 $3 \le \chi(G)$이고, 따라서 $\chi(G) = 3$입니다.
:::

:::counterexample[채색수가 같지만 동형이 아닌 두 그래프]
(4)의 거꾸로는 성립하지 않습니다. $K_2$와, $V = \{1, 2, 3\}$, $E = \{\{1, 2\}, \{2, 3\}\}$인 그래프 $P$를 봅시다. 둘 다 변이 있으므로 올바른 $1$-색칠이 없고(변의 두 끝이 같은 색 $1$을 받는다), $K_2$에서는 $c(1) = 1$, $c(2) = 2$가, $P$에서는 $c(1) = 1$, $c(2) = 2$, $c(3) = 1$이 올바른 $2$-색칠입니다. 따라서 (2)에 의해 $\chi(K_2) = \chi(P) = 2$입니다. 그러나 꼭짓점이 각각 $2$개와 $3$개이므로 [[graph-isomorphism|그래프의 동형]]의 (1)에 의해 두 그래프는 동형이 아닙니다.
:::

## 확인 질문

:::check[꼭짓점이 1개인 그래프의 채색수는 얼마인가?]
$1$입니다. (1)에 의해 $1 \le \chi(G) \le 1$이고, [[well-ordering-principle|정렬 원리]]의 (L2)에 의해 $\chi(G) = 1$입니다. 실제로 꼭짓점 하나에 색 $1$을 주는 함수는 변이 없으므로([[graph|그래프]]의 (3)) 올바른 $1$-색칠입니다.
:::

:::check[올바른 2-색칠에서 두 색을 맞바꾼 함수는 올바른 2-색칠인가?]
그렇습니다. $c$가 올바른 $2$-색칠일 때 $c'(v) = 3 - c(v)$로 두면 $c(v) = 1$이면 $c'(v) = 2$, $c(v) = 2$이면 $c'(v) = 1$이므로 $c'$은 $2$-색칠입니다. $\{u, v\} \in E$이면 $c(u) \ne c(v)$이고, $3 - c(u) = 3 - c(v)$라면 $c(u) = c(v)$가 되므로 $c'(u) \ne c'(v)$입니다.
:::
