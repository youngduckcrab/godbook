---
title: 가산 그래프와 그 색칠
title_en: Countable Graphs and Their Colorings
aliases: [가산 그래프, 무한 그래프의 색칠, 가산 그래프의 색칠, k-색칠 가능, countable graph, coloring of a countable graph, k-colorable]
kind: definition
field: logic-foundations
msc: ["05C63", "05C15"]
level: undergrad
summary: 꼭짓점 집합이 공집합이 아닌 가산집합이고 변이 꼭짓점 두 개짜리 부분집합인 순서쌍 (V, E) 를 가산 그래프라 한다. 유도 부분그래프 G[S], k-색칠과 올바른 k-색칠, k-색칠 가능을 조합론의 그래프와 같은 식으로 정의하고, 꼭짓점이 유한 개이면 이것들이 조합론 강의의 그래프, 유도 부분그래프, 올바른 k-색칠과 같다는 것과 올바른 색칠의 제한이 유도 부분그래프의 올바른 색칠이라는 것을 보인다.
requires: [graph, subgraph, graph-coloring, countably-infinite-set, operations-on-countable-sets, finite-set, set, subset, power-set, function, adding-or-removing-an-element, pigeonhole-principle, even-and-odd]
sources:
  - ref: kikyo-nakaura-tsuboi-chromatic-countable-graphs
    loc: "2절 Preliminaries and Basic Results 의 첫 문단과 Definition 1, p.3"
    checked: original
    note: "출처는 그래프를 대칭이고 반사적이지 않은 관계 R ⊂ G² 을 가진 구조 G = (G, R) 로 보고, 부분그래프를 유도 부분그래프의 뜻으로 쓰며('We refer to induced subgraphs simply as subgraphs'), 그래프 G 는 보통 가산 무한이라고 적는다(p.3). 이 항목은 변을 조합론 강의의 그래프처럼 원소를 2개 갖는 꼭짓점의 부분집합으로 둔다. 두 꼴은 변 {a, b} 와 순서쌍 (a, b), (b, a) 의 대응으로 같은 정보를 담는다. 출처의 Definition 1 은 채색수를 색칠 f : G → κ 가 있는 가장 작은 기수 κ 로 정의하고, 이 항목은 색의 집합을 {1, …, k} 로 두고 가산 그래프의 채색수는 정의하지 않으며, 꼭짓점이 유한 개일 때만 (3)에서 k-색칠 가능과 조합론 강의의 채색수 χ(G) ≤ k 를 잇는다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처의 재귀 정의·Kikyo 원문 대조, 색칠 정리 증명의 통독과 선택을 쓰지 않음, 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
그래프, 꼭짓점, 변, 인접, 유도 부분그래프 $G[S]$는 [[graph|그래프]]와 [[subgraph|부분그래프]]의 것이고, $k$-색칠, 올바른 $k$-색칠, 채색수 $\chi(G)$는 [[graph-coloring|꼭짓점 색칠과 채색수]]의 것이다. 가산집합은 [[countably-infinite-set|가산 무한집합]]의 뜻(유한집합이거나 가산 무한인 집합)이고, $\mathscr{P}(V)$는 [[power-set]], $\{1, \dots, k\}$와 유한집합은 [[finite-set]], 제한 $c|_S$는 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 것이다.

**가산 그래프.** 순서쌍 $G = (V, E)$가 **가산 그래프**(countable graph)인 것은 정확히 다음 세 조건이 성립할 때이다.

- (i) $V$는 공집합이 아닌 가산집합이다.
- (ii) $E \subseteq \mathscr{P}(V)$이다.
- (iii) $E$의 모든 원소는 원소를 $2$개 갖는다.

[[graph|그래프]]와 같이 $V$의 원소를 **꼭짓점**, $E$의 원소를 **변**이라 하고, $\{u, v\} \in E$일 때 $u$와 $v$가 **인접한다**고 한다.

**유도 부분그래프.** $S$가 $V$의 공집합이 아닌 부분집합일 때
$$
G[S] = \bigl(S,\ \{e \in E : e \subseteq S\}\bigr)
$$
를 $S$가 **유도하는 부분그래프**라 한다. $S$가 유한집합이면 $G[S]$를 $G$의 **유한 유도 부분그래프**라 한다.

**색칠.** $k$가 자연수일 때 함수 $c : V \to \{1, \dots, k\}$를 $G$의 **$k$-색칠**이라 하고, 모든 $\{u, v\} \in E$에서 $c(u) \ne c(v)$이면 $c$가 **올바르다**고 한다. $G$의 올바른 $k$-색칠이 있을 때 $G$가 **$k$-색칠 가능하다**($k$-colorable)고 한다.

다음이 성립한다. 아래에서 $G = (V, E)$는 가산 그래프이고 $k$는 자연수이다.

1. (그래프와의 관계) 모든 그래프는 가산 그래프이다. $V$가 유한집합이면 $G$는 그래프이다.
2. (유도 부분그래프) $S$가 $V$의 공집합이 아닌 부분집합이면 $G[S]$는 가산 그래프이다. $S$가 유한집합이면 $G[S]$는 그래프이다. $G$가 그래프이면 위의 $G[S]$는 [[subgraph|부분그래프]]의 $G[S]$와 같다. 또 $G[V] = G$이다.
3. (색칠의 일치) $G$가 그래프이면, 위의 $k$-색칠과 올바른 $k$-색칠은 [[graph-coloring|꼭짓점 색칠과 채색수]]의 것과 같고, $G$가 $k$-색칠 가능한 것은 정확히 $\chi(G) \le k$일 때이다.
4. (제한) $c$가 $G$의 올바른 $k$-색칠이고 $S$가 $V$의 공집합이 아닌 부분집합이면, 제한 $c|_S : S \to \{1, \dots, k\}$는 $G[S]$의 올바른 $k$-색칠이다. 따라서 $G$가 $k$-색칠 가능하면 $G$의 모든 유도 부분그래프, 특히 모든 유한 유도 부분그래프가 $k$-색칠 가능하다.
:::

:::english
A pair $G = (V, E)$ is a **countable graph** if (i) $V$ is a nonempty countable set, (ii) $E \subseteq \mathscr{P}(V)$, and (iii) every element of $E$ has exactly $2$ elements. Vertices, edges and adjacency are as for graphs. For a nonempty $S \subseteq V$, the **induced subgraph** is $G[S] = (S, \{e \in E : e \subseteq S\})$; if $S$ is finite, $G[S]$ is a **finite induced subgraph** of $G$. For a natural number $k$, a function $c : V \to \{1, \dots, k\}$ is a **$k$-coloring** of $G$; it is **proper** if $c(u) \ne c(v)$ for every $\{u, v\} \in E$. $G$ is **$k$-colorable** if it has a proper $k$-coloring.

1. Every graph is a countable graph. If $V$ is finite, then $G$ is a graph.
2. If $S \subseteq V$ is nonempty, then $G[S]$ is a countable graph; if $S$ is finite, it is a graph. If $G$ is a graph, this $G[S]$ coincides with the induced subgraph of the combinatorics course. Also $G[V] = G$.
3. If $G$ is a graph, then $k$-colorings and proper $k$-colorings coincide with those of the combinatorics course, and $G$ is $k$-colorable if and only if $\chi(G) \le k$.
4. If $c$ is a proper $k$-coloring of $G$ and $S \subseteq V$ is nonempty, then the restriction $c|_S$ is a proper $k$-coloring of $G[S]$. Hence if $G$ is $k$-colorable, so is every induced subgraph of $G$, in particular every finite induced subgraph.
:::

## 직관

조합론 강의의 그래프는 꼭짓점이 유한 개입니다. 이 항목은 그 조건만 "가산 개"로 넓힙니다. 변은 여전히 서로 다른 두 꼭짓점을 잇는 것이고, 색칠도 여전히 꼭짓점마다 $1$부터 $k$까지의 색 하나를 주는 함수입니다. 꼭짓점이 유한 개이면 가산 그래프, 유도 부분그래프, 올바른 $k$-색칠은 조합론 강의의 그래프, 유도 부분그래프, 올바른 $k$-색칠과 같습니다.

(4)는 쉬운 방향입니다. 그래프 전체를 $k$가지 색으로 올바르게 칠할 수 있으면 그 일부도 같은 색칠로 칠할 수 있습니다. 같은 단원 뒤의 정리는 거꾸로 방향, 곧 "유한한 부분마다 $k$가지 색으로 칠할 수 있으면 전체도 칠할 수 있다"를 명제 논리의 콤팩트성 정리로 보입니다. 거꾸로 방향이 어려운 까닭은, 유한한 부분마다 주어지는 색칠이 서로 맞지 않을 수 있어서 그것들을 그냥 이어 붙일 수 없기 때문입니다.

## 성질의 증명

:::proof
**(1)** $(V, E)$가 그래프이면 $V$는 공집합이 아닌 유한집합이고, [[operations-on-countable-sets|가산집합의 연산]]의 (6)에 의해 유한집합은 가산이므로 (i)이 성립한다. (ii), (iii)은 그래프의 조건과 같다. 거꾸로 가산 그래프 $G$의 $V$가 유한집합이면 그래프의 세 조건이 그대로 성립한다.

**(2)** $S$는 공집합이 아니고, [[operations-on-countable-sets|가산집합의 연산]]의 (1)에 의해 가산집합 $V$의 부분집합이므로 가산이다. $\{e \in E : e \subseteq S\}$의 원소 $e$는 $S$의 부분집합이므로 $\mathscr{P}(S)$의 원소이고, $E$의 원소이므로 원소를 $2$개 갖는다. 따라서 $G[S]$는 가산 그래프이고, $S$가 유한집합이면 (1)에 의해 그래프이다. $G$가 그래프일 때 [[subgraph|부분그래프]]의 $G[S]$는 같은 식으로 정의되므로 같은 순서쌍이다. $e \in E$이면 $e \subseteq V$이므로 $\{e \in E : e \subseteq V\} = E$이고 $G[V] = (V, E) = G$이다.

**(3)** [[graph-coloring|꼭짓점 색칠과 채색수]]의 $k$-색칠과 올바름은 같은 조건으로 정의되어 있다. 같은 항목의 (2)에 의해 올바른 $k$-색칠이 있는 것은 정확히 $k \ge \chi(G)$일 때이다.

**(4)** $c|_S$는 $S$에서 $\{1, \dots, k\}$로의 함수이고 $u \in S$에서 $c|_S(u) = c(u)$이다([[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 함수의 제한). $\{u, v\}$가 $G[S]$의 변이면 $\{u, v\} \in E$이고 $u, v \in S$이므로 $c|_S(u) = c(u) \ne c(v) = c|_S(v)$이다. 뒤 문장은 $G$의 올바른 $k$-색칠 하나에 앞 문장을 쓰면 된다.
:::

## 예시와 반례

:::example[자연수를 차례로 잇는 가산 그래프]
$V = \mathbb{N}$, $E = \{e \in \mathscr{P}(\mathbb{N}) : e = \{n, n+1\}\text{인 자연수 } n\text{이 있다}\}$로 둡니다. $n \ne n + 1$이므로 [[graph|그래프]]의 (1)의 (i)에 의해 $\{n, n+1\}$은 원소를 $2$개 갖고, $\mathbb{N}$은 가산이므로 $(V, E)$는 가산 그래프입니다. $n$이 홀수이면 $c(n) = 1$, 짝수이면 $c(n) = 2$로 두면 $c$는 $2$-색칠입니다([[even-and-odd|짝수와 홀수]]에 의해 모든 자연수는 둘 가운데 정확히 하나입니다). $n = 2a$이면 $n + 1 = 2a + 1$이고 $n = 2a + 1$이면 $n + 1 = 2(a + 1)$이므로 $n$과 $n + 1$은 짝·홀이 다르고, 따라서 $c(n) \ne c(n+1)$입니다. 이 가산 그래프는 $2$-색칠 가능합니다.
:::

:::counterexample[자연수 위의 완전그래프]
$V = \mathbb{N}$이고 $E$가 원소를 $2$개 갖는 $\mathbb{N}$의 부분집합 전체이면 $(V, E)$는 가산 그래프이고, 어떤 자연수 $k$에서도 $k$-색칠 가능하지 않습니다. $k$-색칠 $c$가 있다면 $\{1, \dots, k+1\}$로의 제한은 원소를 $k+1$개 갖는 집합에서 원소를 $k$개 갖는 집합으로의 함수이므로, [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 $u \ne v$이고 $c(u) = c(v)$인 $u$, $v$가 있습니다. $\{u, v\} \in E$이므로 $c$는 올바르지 않습니다. 반면 원소를 $m$개 갖는 공집합이 아닌 유한집합 $S$마다 $G[S]$는 [[graph-coloring|꼭짓점 색칠과 채색수]]의 (1)에 의해 $m$-색칠 가능합니다. 유한 유도 부분그래프가 모두 색칠 가능해도, 하나의 $k$가 모든 유한 유도 부분그래프에 통하지 않으면 전체는 $k$-색칠 가능하지 않을 수 있습니다.
:::

## 확인 질문

:::check[가산 그래프에 서로 인접한 세 꼭짓점 $a$, $b$, $d$가 있으면 $2$-색칠 가능한가?]
아닙니다. $2$-색칠 $c$가 올바르다면 $c(a) \ne c(b)$이고 둘 다 $\{1, 2\}$의 원소이므로 $\{c(a), c(b)\} = \{1, 2\}$입니다. $c(d) \in \{1, 2\}$는 $c(a)$나 $c(b)$와 같은데, $d$는 $a$, $b$와 모두 인접하므로 $c$가 올바르다는 데 어긋납니다. (4)로 보면, $G[\{a, b, d\}]$가 $2$-색칠 가능하지 않으므로 $G$도 $2$-색칠 가능하지 않습니다.
:::

:::check[변이 하나도 없는 가산 그래프는 $1$-색칠 가능한가?]
그렇습니다. 모든 꼭짓점에 색 $1$을 주는 함수 $c : V \to \{1\}$은 $1$-색칠이고, 변이 없으므로 "모든 변 $\{u, v\}$에서 $c(u) \ne c(v)$"는 따질 변이 없어 성립합니다.
:::
