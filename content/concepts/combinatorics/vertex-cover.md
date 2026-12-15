---
title: 꼭짓점 덮개
title_en: Vertex Covers
aliases: [꼭짓점 덮개, 최소 꼭짓점 덮개, 꼭짓점 덮개와 매칭, vertex cover, minimum vertex cover]
kind: definition
field: combinatorics
msc: ["05C70"]
level: undergrad
summary: 그래프의 모든 변이 원소를 하나 이상 품는 꼭짓점의 집합을 꼭짓점 덮개라 하고, 원소의 개수가 가장 작은 것을 최소 꼭짓점 덮개라 한다. 최소 꼭짓점 덮개는 늘 있다. 매칭의 크기는 꼭짓점 덮개의 원소의 개수 이하이고, 둘이 같으면 그 매칭은 최대 매칭이고 그 덮개는 최소 꼭짓점 덮개이다.
requires: [set, subset, set-operations, function, image-and-preimage, finite-set, number-of-elements-is-unique, subset-of-finite-set, sum-over-a-finite-set, counting-by-fibres, prime-number, well-ordering-principle, order-properties-of-reals, graph, matching-and-hall-theorem, maximum-matching-and-augmenting-path]
proof: full
sources:
  - ref: grinberg-introduction-to-graph-theory
    loc: "8.4 König and Hall–König, Definition 8.4.1, Example 8.4.2, Example 8.4.3, p.348 (g.txt:16810–16826); 표 (g.txt:16828–16836, p.348); Proposition 8.4.5 와 그 증명, 그다음 문장, p.349 (g.txt:16846–16862)"
    checked: original
    note: "Definition 8.4.1 은 다중그래프의 꼭짓점의 부분집합 C 로서 각 변이 C 의 꼭짓점을 적어도 하나 품는 것을 vertex cover 라 한다. 이 사이트의 꼭짓점 덮개와 같은 뜻이다. Example 8.4.2 는 K_n 의 vertex cover 가 정확히 원소가 n − 1 개 이상인 부분집합이라고 적는다. 예시 '완전그래프 $K_4$의 꼭짓점 덮개'는 그 n = 4 경우이고, (1)의 (i)의 'V − {v} 는 꼭짓점 덮개'는 Example 8.4.2 의 앞 절반과 같은 논법(변의 두 꼭짓점은 서로 다르다)이다. Example 8.4.3 은 한 그래프의 vertex cover {2, 5} 를 들고 {2, 5} 를 품는 V 의 부분집합도 모두 vertex cover 라고 적는다. (1)의 (i)의 'C ⊆ D 이면 D 도 꼭짓점 덮개'와 같은 내용이다. 표는 matching, edge cover, independent set, vertex cover 를 나란히 놓아, vertex cover 를 '변마다 꼭짓점이 적어도 하나 들어 있는 꼭짓점의 집합'으로 적는다. Proposition 8.4.5 는 루프 없는 다중그래프에서 매칭의 최대 크기 m 이 vertex cover 의 최소 크기 c 이하라고 진술하고, 증명은 M 의 각 변을 그 변에 든 C 의 꼭짓점으로 보내는 함수 M → C 를 만들되 그런 꼭짓점이 둘이면 '아무것이나 하나 고른다'고 적는다. (2)와 같은 진술이다. 그다음 문장은 일반적으로 m < c 일 수 있다고 적는다. 반례 '삼각형에서는 크기가 같지 않다'는 그런 그래프 하나이고, 그 최소 꼭짓점 덮개의 크기 2 는 Example 8.4.2 의 n = 3 경우와 같다. 이 항목의 증명은 꼭짓점을 고르는 대신 거꾸로 C 의 덮인 꼭짓점을 그것을 품는 M 의 변으로 보내는 함수의 섬유를 센다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "4.5 Matchings, Definition 4.5.3, Theorem 4.5.4 와 그 증명, 그다음 문단, p.88 (cgt.txt:4141–4156); Exercises 4.5 의 1, p.89 (cgt.txt:4206–4217)"
    checked: original
    note: "Definition 4.5.3 은 모든 변이 끝점을 적어도 하나 갖는 꼭짓점의 집합 S 를 vertex cover 라 하고, 이어서 꼭짓점 전체의 집합이 늘 vertex cover 이며 관심 있는 것은 가장 작은 vertex cover 라고 적는다. (1)의 (i)의 첫 문장과 같다. Theorem 4.5.4 는 매칭 M 과 vertex cover S 에서 |M| ≤ |S| 라고 진술하고, 증명은 M 의 각 변이 S 에 끝점을 가지므로 |M| > |S| 이면 S 의 어떤 꼭짓점에 M 의 변이 둘 붙는다고 적는다. (2)와 같은 진술이다. 그다음 문단은 |M| = |S| 이면 M 은 maximum matching 이고 S 는 minimum vertex cover 라고 적는다. (3)과 같은 진술이다. Exercises 4.5 의 1번은 주어진 이분 그래프에서 최대 매칭과 최소 vertex cover 를 찾으라는 문제이고, 예시 '경로 모양의 그래프에서 크기가 같은 짝'은 작은 그래프에서 같은 일을 (3)으로 하는 것이다."
  - ref: levin-discrete-mathematics
    loc: "2.7 Matching in Bipartite Graphs, Additional Exercises 5번 (source/exercises/gt-matchings.ptx:302–336)"
    checked: original
    note: "Additional Exercises 5번은 그래프의 모든 변이 덮개의 꼭짓점에 닿는 꼭짓점의 집합 A ⊆ V 를 vertex cover 라 하고 '꼭짓점 덮개는 변을 덮는다'고 덧붙이며, V 자신이 vertex cover 이므로 모든 그래프에 vertex cover 가 있다고 적는다. 이어서 가장 적은 꼭짓점을 쓰는 것을 minimal vertex cover 라 부르고, 매칭과 minimal vertex cover 의 크기 사이의 관계를 묻는다. 이 사이트는 원소의 개수가 가장 작은 것을 최소 꼭짓점 덮개라 한다. (2)는 셋째 물음에 부등식으로 답한다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(교대 경로 정의와 (3)(iv) 대조, E = ∅ 경계, 출처 대조). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변은 [[graph|그래프]]의 것이고, 매칭은 [[matching-and-hall-theorem|매칭과 홀의 정리]]의 것이며, 매칭의 크기, 최대 매칭, "$M$이 $v$를 덮는다", $V_M$은 [[maximum-matching-and-augmenting-path|최대 매칭과 증가 경로]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다.

**꼭짓점 덮개.** $G = (V, E)$가 그래프라 하자. $V$의 부분집합 $C$가 $G$의 **꼭짓점 덮개**(vertex cover)인 것은 정확히 모든 $e \in E$에서 $e \cap C \ne \emptyset$일 때, 곧 모든 변이 $C$의 꼭짓점을 하나 이상 품을 때이다. 여기서 덮이는 것은 변이다. 위상수학 입문의 열린 덮개(합집합이 공간 전체인 열린집합의 족)와 다른 뜻이고, 매칭이 꼭짓점을 덮는다는 말("$M$이 $v$를 덮는다")과도 다른 쓰임이다.

**최소 꼭짓점 덮개.** $G$의 꼭짓점 덮개 $C$가 $G$의 모든 꼭짓점 덮개 $C'$에서 $|C| \le |C'|$를 만족하면 $C$를 $G$의 **최소 꼭짓점 덮개**(minimum vertex cover)라 한다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이다.

1. (꼭짓점 덮개의 기본 성질)
   - (i) $V$는 꼭짓점 덮개이다. $C$가 꼭짓점 덮개이고 $C \subseteq D \subseteq V$이면 $D$도 꼭짓점 덮개이다. $v \in V$이면 $V - \{v\}$는 꼭짓점 덮개이다. $\emptyset$이 꼭짓점 덮개인 것은 정확히 $E = \emptyset$일 때이다.
   - (ii) $V$의 부분집합 $C$가 꼭짓점 덮개인 것은 정확히 $e \subseteq V - C$인 $e \in E$가 없을 때, 곧 두 꼭짓점이 모두 $C$ 밖에 있는 변이 없을 때이다.
   - (iii) $G$의 최소 꼭짓점 덮개가 있다. $C$와 $C'$이 최소 꼭짓점 덮개이면 $|C| = |C'|$이다.
2. (매칭은 꼭짓점 덮개보다 크지 않다) $M$이 $G$의 매칭이고 $C$가 $G$의 꼭짓점 덮개이면 $|M| \le |C \cap V_M| \le |C|$이다. 따라서 최대 매칭의 크기는 최소 꼭짓점 덮개의 원소의 개수 이하이다.
3. (크기가 같으면 둘 다 가장 좋다) $M$이 $G$의 매칭이고 $C$가 $G$의 꼭짓점 덮개이며 $|M| = |C|$이면, $M$은 최대 매칭이고 $C$는 최소 꼭짓점 덮개이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)과 그 항목의 3(아래로 유계인 정수의 집합의 최소 원소)을 쓴다. 정수의 순서와 실수의 순서가 같다는 것은 [[order-properties-of-reals]]의 (10)이다.
:::

:::english
Graphs, vertices and edges are as in the entry on graphs; matchings are as in the entry on matchings and Hall's theorem; the size of a matching, maximum matchings, "$M$ covers $v$" and $V_M$ are as in the entry on maximum matchings and augmenting paths. The number of elements $|A|$ is as in the entry on the uniqueness of the number of elements.

**Vertex cover.** Let $G = (V, E)$ be a graph. A subset $C$ of $V$ is a **vertex cover** of $G$ exactly when $e \cap C \ne \emptyset$ for every $e \in E$, that is, when every edge contains at least one vertex of $C$. What is covered here are the edges. This is a different notion from the open covers of introductory topology (families of open sets whose union is the whole space), and a different use of the word from a matching covering a vertex ("$M$ covers $v$").

**Minimum vertex cover.** A vertex cover $C$ of $G$ with $|C| \le |C'|$ for every vertex cover $C'$ of $G$ is called a **minimum vertex cover** of $G$.

The following hold. Below, $G = (V, E)$ is a graph.

1. (Basic properties of vertex covers)
   - (i) $V$ is a vertex cover. If $C$ is a vertex cover and $C \subseteq D \subseteq V$, then $D$ is a vertex cover. If $v \in V$, then $V - \{v\}$ is a vertex cover. $\emptyset$ is a vertex cover exactly when $E = \emptyset$.
   - (ii) A subset $C$ of $V$ is a vertex cover exactly when there is no $e \in E$ with $e \subseteq V - C$, that is, when no edge has both vertices outside $C$.
   - (iii) $G$ has a minimum vertex cover. If $C$ and $C'$ are minimum vertex covers, then $|C| = |C'|$.
2. (A matching is no larger than a vertex cover) If $M$ is a matching of $G$ and $C$ a vertex cover of $G$, then $|M| \le |C \cap V_M| \le |C|$. Hence the size of a maximum matching is at most the number of elements of a minimum vertex cover.
3. (Equal sizes make both optimal) If $M$ is a matching of $G$, $C$ a vertex cover of $G$, and $|M| = |C|$, then $M$ is a maximum matching and $C$ is a minimum vertex cover.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic, (Z5)–(Z7), (L1)–(L3) and statement 3 (least elements of sets of integers bounded below) of the entry on the well-ordering principle. That the order of the integers agrees with the order of the reals is (10) of the entry on order properties of the reals.
:::

## 직관

꼭짓점 덮개는 "모든 변을 지키는 감시 지점"입니다. 변마다 두 끝 가운데 하나 이상에 감시원이 서 있으면 됩니다. 꼭짓점 전체에 감시원을 세우면 늘 되고, 문제는 감시원을 가장 적게 쓰는 것입니다.

매칭의 변들은 꼭짓점을 공유하지 않으므로, 감시원 한 명이 매칭의 변을 둘 지킬 수 없습니다. 그래서 매칭의 변마다 다른 감시원이 필요하고, 매칭의 크기는 꼭짓점 덮개의 원소의 개수를 넘지 못합니다((2)). 이 부등식이 쓰는 것은 "매칭의 변이 서로 만나지 않는다"는 것과 "덮개가 모든 변을 지킨다"는 것 둘뿐입니다. 크기가 같은 매칭과 덮개를 하나씩 찾으면, 매칭을 더 키울 수도 덮개를 더 줄일 수도 없다는 것이 한꺼번에 증명됩니다((3)). 그런 짝이 늘 있지는 않습니다(반례 '삼각형에서는 크기가 같지 않다').

## 증명

:::idea
최소 꼭짓점 덮개는 "꼭짓점 덮개의 원소의 개수" 전체가 공집합이 아닌 $0$ 이상인 정수의 집합이라는 것으로 정렬 원리의 최소 원소로 얻는다. 부등식은 덮개 안의 덮인 꼭짓점을 그것을 품는 매칭의 변으로 보내는 함수를 만들고, 매칭의 변마다 그 위의 섬유가 공집합이 아님을 써서 섬유를 센다. 변마다 꼭짓점을 하나씩 고르지 않는다.
:::

:::proof
**(1)의 증명.** (i): [[graph|그래프]]의 정의에 의해 모든 $e \in E$는 원소를 $2$개 갖는 $V$의 부분집합이므로 $e \cap V = e \ne \emptyset$이고, $V$는 꼭짓점 덮개이다. $C \subseteq D$이면 $e \cap C \subseteq e \cap D$이므로 $e \cap C \ne \emptyset$에서 $e \cap D \ne \emptyset$이 나온다. $v \in V$이고 $e = \{u, w\} \in E$이면 $u \ne w$이므로 $u$와 $w$ 가운데 $v$와 다른 것이 있고, 그것은 $e \cap (V - \{v\})$에 속한다. 마지막으로 모든 $e$에서 $e \cap \emptyset = \emptyset$이므로, $\emptyset$이 꼭짓점 덮개인 것은 정확히 $E$의 원소가 없을 때이다.

(ii): $e \subseteq V$이므로 $e \cap C = \emptyset$인 것은 정확히 $e$의 모든 원소가 $C$에 없을 때, 곧 $e \subseteq V - C$일 때이다. 따라서 "$e \cap C = \emptyset$인 $e \in E$가 없다"와 "$e \subseteq V - C$인 $e \in E$가 없다"는 같은 조건이다.

(iii): $L$을 $|C| = n$인 $G$의 꼭짓점 덮개 $C$가 있는 정수 $n$ 전체의 집합이라 하자. 꼭짓점 덮개는 유한집합 $V$의 부분집합이므로([[graph|그래프]]의 (2)의 (iv)와 [[subset-of-finite-set|유한집합의 부분집합]]의 1) 유한집합이고, 그 원소의 개수는 $0$ 이상인 정수이다. (i)에 의해 $|V| \in L$이므로 $L$은 공집합이 아니고, $L$의 원소는 모두 $0$ 이상이다. 따라서 [[well-ordering-principle|정렬 원리]]의 3에 의해 $L$에는 최소 원소 $n_0$이 있고, $|C| = n_0$인 꼭짓점 덮개 $C$가 있다. 모든 꼭짓점 덮개 $C'$에서 $|C'| \in L$이므로 $n_0 \le |C'|$이고, $C$는 최소 꼭짓점 덮개이다. $C$, $C'$이 최소 꼭짓점 덮개이면 $|C| \le |C'|$이고 $|C'| \le |C|$이므로 (L2)에 의해 $|C| = |C'|$이다.

**(2)의 증명.** $W = C \cap V_M$이라 하자. $v \in W$이면 $v$는 $M$의 어떤 변에 속하고, [[matching-and-hall-theorem|매칭과 홀의 정리]]의 (1)의 (iii)에 의해 그런 변은 하나뿐이다. $v$에 그 변을 대응시키는 함수를 $\pi : W \to M$이라 하자. $e \in M$이라 하자. $v \in W$이고 $\pi(v) = e$이면 $v \in e$이고 $v \in C$이다. 거꾸로 $v \in e \cap C$이면 $v$는 $M$의 변 $e$에 속하므로 $v \in V_M$이고 $v \in W$이며, $v$를 품는 $M$의 변은 $e$뿐이므로 $\pi(v) = e$이다. 따라서 $e$ 위의 섬유는 $\pi^{-1}(\{e\}) = e \cap C$이고, $C$가 꼭짓점 덮개이므로 이 섬유는 공집합이 아니어서 원소를 $1$개 이상 갖는다.

$M \subseteq E$는 유한집합이고 섬유 $e \cap C \subseteq e$는 유한집합이므로, [[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해 $W$는 유한집합이고
$$
|W| = \sum_{e \in M} |e \cap C|
$$
이다. 모든 $e \in M$에서 $1 \le |e \cap C|$이므로(정수의 순서와 실수의 순서가 같다는 것은 [[order-properties-of-reals]]의 (10)), [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (ii)와 (iv)에 의해
$$
|M| = \sum_{e \in M} 1 \le \sum_{e \in M} |e \cap C| = |W|
$$
이다. $W \subseteq C$이므로 유한집합의 부분집합의 1에 의해 $|W| \le |C|$이다. 이로써 $|M| \le |C \cap V_M| \le |C|$이다.

최대 매칭 $M$과 최소 꼭짓점 덮개 $C$에 이것을 쓰면 $|M| \le |C|$이다. 최대 매칭의 크기와 최소 꼭짓점 덮개의 원소의 개수는 각각 [[maximum-matching-and-augmenting-path|최대 매칭과 증가 경로]]의 (1)의 (ii)와 이 항목의 (1)의 (iii)에 의해 하나로 정해진다.

**(3)의 증명.** $N$이 $G$의 매칭이면 (2)에 의해 $|N| \le |C| = |M|$이므로 $M$은 최대 매칭이다. $C'$이 $G$의 꼭짓점 덮개이면 (2)에 의해 $|C| = |M| \le |C'|$이므로 $C$는 최소 꼭짓점 덮개이다.
:::

## 예시와 반례

:::example[완전그래프 $K_4$의 꼭짓점 덮개]
$K_4$는 꼭짓점이 $\{1, 2, 3, 4\}$이고 서로 다른 두 꼭짓점이 모두 변으로 이어진 그래프입니다. 원소가 $3$개 이상인 부분집합은 $V$이거나 어떤 꼭짓점 $v$에 대한 $V - \{v\}$이므로 (1)의 (i)에 의해 꼭짓점 덮개입니다. 원소가 $2$개 이하인 부분집합 $C$에서는 $V - C$에 서로 다른 두 꼭짓점 $u$, $w$가 있고 변 $\{u, w\}$가 $V - C$ 안에 있으므로, (1)의 (ii)에 의해 $C$는 꼭짓점 덮개가 아닙니다. 따라서 최소 꼭짓점 덮개는 원소가 $3$개입니다. 한편 $\{\{1, 2\}, \{3, 4\}\}$는 크기가 $2$인 매칭이고, [[maximum-matching-and-augmenting-path|최대 매칭과 증가 경로]]의 (2)에 의해 $2|M| \le 4$이므로 이것이 최대 매칭입니다. 이 그래프에서 최대 매칭의 크기 $2$는 최소 꼭짓점 덮개의 원소의 개수 $3$보다 작습니다.
:::

:::example[경로 모양의 그래프에서 크기가 같은 짝]
$V = \{1, 2, 3, 4, 5, 6\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 5\}$, $\{5, 6\}$인 그래프에서 $C = \{2, 4, 5\}$는 꼭짓점 덮개입니다(변마다 $2$, $4$, $5$ 가운데 하나를 품는다). $M = \{\{1, 2\}, \{3, 4\}, \{5, 6\}\}$은 크기가 $3$인 매칭이므로 $|M| = |C|$이고, (3)에 의해 $M$은 최대 매칭이고 $C$는 최소 꼭짓점 덮개입니다. 원소가 $2$개인 꼭짓점 덮개가 없다는 것을 부분집합을 하나하나 따지지 않고 얻은 것입니다. 이때 $C \cap V_M = C$이고, $M$의 변마다 $C$의 원소를 정확히 하나씩 품습니다.
:::

:::counterexample[삼각형에서는 크기가 같지 않다]
$K_3$에서 매칭은 변이 많아야 하나이므로 최대 매칭의 크기는 $1$입니다. 원소가 $1$개인 부분집합 $\{v\}$에서는 나머지 두 꼭짓점을 잇는 변이 $\{v\}$의 원소를 품지 않으므로, 최소 꼭짓점 덮개는 원소가 $2$개입니다. 따라서 $|M| = |C|$인 매칭 $M$과 꼭짓점 덮개 $C$는 없고, (3)의 판정은 이 그래프에서 쓸 수 없습니다.
:::

## 확인 질문

:::check[변이 없는 그래프의 최소 꼭짓점 덮개는 무엇인가?]
$E = \emptyset$이면 (1)의 (i)에 의해 $\emptyset$이 꼭짓점 덮개이고, 원소의 개수가 $0$이므로 최소 꼭짓점 덮개입니다. 이 그래프의 매칭은 $\emptyset$뿐이어서 최대 매칭의 크기도 $0$이고, (3)의 판정이 성립합니다.
:::

:::check[$|M| \le |C|$에서 $M$이 매칭이라는 가정은 어디에 쓰이는가?]
(2)의 증명에서 $C$의 덮인 꼭짓점 $v$에 "$v$를 품는 $M$의 변"을 하나로 정해 함수 $\pi$를 만들 때 쓰입니다. 매칭이 아닌 변의 집합에서는 이것이 깨질 수 있습니다. 예를 들어 꼭짓점 하나 $v$에 변 $\{v, a\}$, $\{v, b\}$가 붙은 그래프에서 $C = \{v\}$는 꼭짓점 덮개이지만, 변의 집합 $\{\{v, a\}, \{v, b\}\}$는 원소가 $2$개입니다.
:::
