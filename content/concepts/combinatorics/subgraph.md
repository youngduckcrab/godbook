---
title: 부분그래프
title_en: Subgraph
aliases: [생성 부분그래프, 유도 부분그래프, 변 지우기, 꼭짓점 지우기, subgraph, spanning subgraph, induced subgraph, edge deletion, vertex deletion]
kind: definition
field: combinatorics
msc: ["05C99"]
level: undergrad
summary: 그래프 H 의 꼭짓점과 변이 모두 그래프 G 의 꼭짓점과 변이면 H 를 G 의 부분그래프라 한다. 꼭짓점의 부분집합이 유도하는 부분그래프, 변을 지우거나 더한 그래프, 꼭짓점을 지운 그래프를 정의하고, 그때 변의 개수와 차수가 어떻게 바뀌는지와 동형사상이 부분그래프를 부분그래프로 옮긴다는 것을 보인다.
requires: [set, subset, set-operations, power-set, function, image-and-preimage, injective-surjective-bijective, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, number-of-functions, prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, sum-over-a-finite-set, graph, degree-and-handshake-lemma, graph-isomorphism]
sources:
  - ref: levin-discrete-mathematics
    loc: "2.1 Problems and Definitions, 소절 What is a Graph?, Definition 2.1.7 (Subgraphs), source/sec_gt-intro.ptx:909–927 과 앞 문단 841–907, 뒤 문단 929–936, Example 2.1.8 (938–1028), 용어집 Subgraph (1590–1607); 2.1 Additional Exercises 의 10번 (source/exercises/gt-intro.ptx:437–500); 2.1 Practice Problems 의 5번 (source/practice/gt-intro.ptx:196–248); 2.2 Trees, Proposition 2.2.6 의 증명 source/sec_gt-trees.ptx:390 과 생성나무 문단 427, 446"
    checked: original
    note: "출처의 Definition 2.1.7 은 V′ ⊆ V 이고 E′ ⊆ E 인 G′ = (V′, E′) 을 G 의 부분그래프라 하고 G′ ⊆ G 로 쓴다. 이 사이트는 ⊆ 를 집합의 포함에만 쓰므로 그래프에는 이 기호를 쓰지 않고 '부분그래프'라고만 쓴다. 이 사이트는 H 가 그래프라는 것을 정의에 넣고, 그 조건이 'E′ 의 변이 모두 V′ 의 부분집합'과 같다는 것을 (1)에 둔다. 출처의 같은 정의는 induced subgraph 를 'V′ ⊆ V 이고 두 꼭짓점이 V′ 에 남은 E 의 모든 변이 E′ 의 변'인 것으로 정의하고 E′ ⊆ E 는 적지 않으며, 929–931 은 '모든 유도 부분그래프는 보통의 부분그래프'라고 적는다. 용어집 1602–1606 은 유도 부분그래프를 'H 의 두 꼭짓점이 H 에서 인접하는 것은 정확히 G 에서 인접할 때'로 정의한다. 이 사이트는 S 가 유도하는 부분그래프 G[S] 를 변 집합 {e ∈ E : e ⊆ S} 로 정하고 유도 부분그래프를 H = G[V′] 인 부분그래프로 정의한다. 이 사이트의 G[S] 는 다항식환 F[X] 와 같은 꼴의 기호이지만 대괄호 앞이 그래프일 때만 쓴다. 932–936 은 부분그래프를 꼭짓점과 변을 지운 결과로, 유도 부분그래프를 지운 꼭짓점에 붙은 변만 지운 결과로 생각하라고 적는다. 2.2절 446 은 변 e 를 지운 그래프를 G − e 로 쓰고, Proposition 2.2.6 의 증명 390 은 나무에서 잎 v_0 을 그것에 붙은 변과 함께 지운 그래프를 쓴다(이 사이트의 G − v). 427 은 생성나무를 G 의 모든 꼭짓점을 포함하는 부분그래프인 나무로 정의한다. 예시 '유도 부분그래프와 그렇지 않은 부분그래프'는 Example 2.1.8 의 G_2(유도 부분그래프)와 G_3(유도 부분그래프가 아닌 부분그래프)과 같은 발상이다. 확인 질문 '$K_4$에서 꼭짓점 $4$를 지운 그래프는 무엇인가?'는 Additional Exercises 10번 둘째(완전그래프의 유도 부분그래프는 완전그래프)와 같은 발상이고, 2.1절 Practice Problems 5번의 넷째 물음(C_n 이 K_5 의 유도 부분그래프가 되는 가장 큰 n 은 3)과도 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(동형의 성질이 출처에 명제로 없다는 메모를 원본 검색으로 대조). 자기 검토에서 틀린 부정 주장 2건과 경계 경우에서 틀리거나 모호한 설명 문장 6건을 고쳤다."
added: 2026-12-02
---

:::statement
그래프, 꼭짓점, 변, 붙은 변, 인접, 이웃 집합 $\Gamma_G(v)$, 완전그래프, $K_n$은 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, 동형사상과 $\cong$은 [[graph-isomorphism|그래프의 동형]]의 것이다. 상 $f(X)$, 제한 $f|_X$, 원소의 개수 $|A|$는 [[image-and-preimage|상과 역상]], [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]], [[number-of-elements-is-unique]]의 것이다.

**부분그래프.** $G = (V, E)$가 그래프라 하자. 그래프 $H = (V', E')$이 $G$의 **부분그래프**(subgraph)인 것은 정확히 $V' \subseteq V$이고 $E' \subseteq E$일 때이다. 부분그래프 $H$가 $V' = V$이기도 하면 $H$를 $G$의 **생성 부분그래프**(spanning subgraph)라 한다.

**유도 부분그래프.** $S$가 $V$의 공집합이 아닌 부분집합일 때
$$
G[S] = \bigl(S,\ \{e \in E : e \subseteq S\}\bigr)
$$
를 $S$가 **유도하는 부분그래프**라 한다. $G$의 부분그래프 $H = (V', E')$이 $H = G[V']$일 때 $H$를 $G$의 **유도 부분그래프**(induced subgraph)라 한다.

**변과 꼭짓점을 지우고 더하기.** $F \subseteq E$이면 $G - F = (V, E - F)$를 $G$에서 $F$의 변을 **지운 그래프**라 하고, $e \in E$이면 $G - e = G - \{e\}$로 쓴다. $e$가 원소를 $2$개 갖는 $V$의 부분집합이고 $e \notin E$이면 $G + e = (V, E \cup \{e\})$를 $G$에 $e$를 **더한 그래프**라 한다. $v \in V$이고 $V \ne \{v\}$이면 $G - v = G[V - \{v\}]$를 $G$에서 $v$를 **지운 그래프**라 한다. 그래프에 쓰는 $-$, $+$는 이 뜻이고 집합의 차와 다르다.

다음이 성립한다. 아래에서 $G = (V, E)$와 $G' = (V', E')$은 그래프이다.

1. (부분그래프가 되는 조건) $V_0$이 $V$의 공집합이 아닌 부분집합이고 $E_0 \subseteq E$라 하자. $(V_0, E_0)$이 그래프인 것은 정확히 $E_0$의 모든 원소가 $V_0$의 부분집합일 때이고, 그때 $(V_0, E_0)$은 $G$의 부분그래프이다.
2. (지우고 더한 그래프)
   - (i) $V$의 공집합이 아닌 부분집합 $S$, $F \subseteq E$, $V \ne \{v\}$인 $v \in V$에 대하여 $G[S]$, $G - F$, $G - v$는 $G$의 부분그래프이고, $G - F$는 생성 부분그래프이다.
   - (ii) $e$가 원소를 $2$개 갖는 $V$의 부분집합이고 $e \notin E$이면 $G + e$는 그래프이고 $G$는 $G + e$의 생성 부분그래프이며 $(G + e) - e = G$이다. $e \in E$이면 $(G - e) + e = G$이다.
   - (iii) $G$는 $G$ 자신의 생성 부분그래프이고, $V$ 위의 완전그래프의 생성 부분그래프이다.
   - (iv) $H$가 $G$의 부분그래프이고 $G$가 그래프 $L$의 부분그래프이면 $H$는 $L$의 부분그래프이다. $H$가 $G$의 부분그래프이고 $G$가 $H$의 부분그래프이면 $H = G$이다.
3. (유도 부분그래프) $H = (V', E')$이 $G$의 부분그래프이면 $E' \subseteq \{e \in E : e \subseteq V'\}$이고, $H$가 $G$의 유도 부분그래프인 것은 정확히 두 집합이 같을 때이다. $G[V] = G$이다. $S \subseteq T \subseteq V$이고 $S \ne \emptyset$이면 $G[T]$의 $S$가 유도하는 부분그래프는 $G[S]$이다.
4. (이웃과 차수)
   - (i) $H = (V', E')$이 $G$의 부분그래프이고 $v \in V'$이면 $\Gamma_H(v) \subseteq \Gamma_G(v)$, $\deg_H(v) \le \deg_G(v)$이고 $|E'| \le |E|$이다.
   - (ii) $S$가 $V$의 공집합이 아닌 부분집합이고 $v \in S$이면 $\Gamma_{G[S]}(v) = \Gamma_G(v) \cap S$이다. 특히 $\Gamma_G(v) \subseteq S$이면 $\deg_{G[S]}(v) = \deg_G(v)$이다.
5. (변을 지우거나 더할 때)
   - (i) $F \subseteq E$이면 $(V, F)$는 $G$의 생성 부분그래프이고, $|E - F| = |E| - |F|$이며 모든 $v \in V$에서
     $$
     \begin{aligned}
     &\deg_{G - F}(v) \\
     &\quad = \deg_G(v) - \deg_{(V, F)}(v)
     \end{aligned}
     $$
     이다.
   - (ii) $e \in E$이면 $|E - \{e\}| = |E| - 1$이고, $x \in e$이면 $\deg_{G - e}(x) = \deg_G(x) - 1$, $w \in V - e$이면 $\deg_{G - e}(w) = \deg_G(w)$이다.
   - (iii) $e$가 원소를 $2$개 갖는 $V$의 부분집합이고 $e \notin E$이면 $|E \cup \{e\}| = |E| + 1$이고, $x \in e$이면 $\deg_{G + e}(x) = \deg_G(x) + 1$, $w \in V - e$이면 $\deg_{G + e}(w) = \deg_G(w)$이다.
6. (꼭짓점을 지울 때) $v \in V$이고 $V \ne \{v\}$라 하자. $G - v$의 꼭짓점 집합 $V - \{v\}$는 원소를 $|V| - 1$개 갖고, 변 집합은 $\{e \in E : v \notin e\}$이며 원소를 $|E| - \deg_G(v)$개 갖는다. $w \in V - \{v\}$이면 $w \in \Gamma_G(v)$일 때 $\deg_{G - v}(w) = \deg_G(w) - 1$이고, $w \notin \Gamma_G(v)$일 때 $\deg_{G - v}(w) = \deg_G(w)$이다.
7. (동형사상과 부분그래프) $f : V \to V'$이 $G$에서 $G'$으로의 동형사상이고 $H = (V_H, E_H)$가 $G$의 부분그래프라 하자. 그러면 $(f(V_H), \{f(e) : e \in E_H\})$는 $G'$의 부분그래프이고, 공역을 $f(V_H)$로 선언한 제한 $f|_{V_H} : V_H \to f(V_H)$는 $H$에서 이 그래프로의 동형사상이다. 특히 $S$가 $V$의 공집합이 아닌 부분집합이면 $G[S]$의 이 그래프는 $G'[f(S)]$이고, $G[S] \cong G'[f(S)]$이다.

증명에서 정수의 계산과 순서에 관하여 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z7), [[prime-number]]의 (Z1)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices, edges, incident edges, adjacency, the neighbourhood $\Gamma_G(v)$, complete graphs and $K_n$ are as in the entry on graphs; the degree $\deg_G(v)$ is as in the entry on degrees and the handshake lemma; and isomorphisms and $\cong$ are as in the entry on isomorphisms of graphs. Images $f(X)$, restrictions $f|_X$ and the number of elements $|A|$ are as in the entries on images and preimages, on adding or removing one element, and on the uniqueness of the number of elements.

**Subgraphs.** Let $G = (V, E)$ be a graph. A graph $H = (V', E')$ is a **subgraph** of $G$ exactly when $V' \subseteq V$ and $E' \subseteq E$. If moreover $V' = V$, then $H$ is called a **spanning subgraph** of $G$.

**Induced subgraphs.** For a nonempty subset $S$ of $V$,
$$
G[S] = \bigl(S,\ \{e \in E : e \subseteq S\}\bigr)
$$
is called the subgraph **induced** by $S$. A subgraph $H = (V', E')$ of $G$ is called an **induced subgraph** of $G$ when $H = G[V']$.

**Deleting and adding edges and vertices.** If $F \subseteq E$, then $G - F = (V, E - F)$ is called the graph obtained from $G$ by **deleting** the edges of $F$, and for $e \in E$ we write $G - e = G - \{e\}$. If $e$ is a subset of $V$ with $2$ elements and $e \notin E$, then $G + e = (V, E \cup \{e\})$ is called the graph obtained from $G$ by **adding** $e$. If $v \in V$ and $V \ne \{v\}$, then $G - v = G[V - \{v\}]$ is called the graph obtained from $G$ by **deleting** $v$. The symbols $-$ and $+$ applied to graphs have these meanings and differ from the difference of sets.

The following hold. Below, $G = (V, E)$ and $G' = (V', E')$ are graphs.

1. (When a pair is a subgraph) Let $V_0$ be a nonempty subset of $V$ and $E_0 \subseteq E$. Then $(V_0, E_0)$ is a graph exactly when every element of $E_0$ is a subset of $V_0$, and in that case $(V_0, E_0)$ is a subgraph of $G$.
2. (Graphs obtained by deleting and adding)
   - (i) For a nonempty subset $S$ of $V$, for $F \subseteq E$, and for $v \in V$ with $V \ne \{v\}$, the graphs $G[S]$, $G - F$ and $G - v$ are subgraphs of $G$, and $G - F$ is a spanning subgraph.
   - (ii) If $e$ is a subset of $V$ with $2$ elements and $e \notin E$, then $G + e$ is a graph, $G$ is a spanning subgraph of $G + e$, and $(G + e) - e = G$. If $e \in E$, then $(G - e) + e = G$.
   - (iii) $G$ is a spanning subgraph of itself and of the complete graph on $V$.
   - (iv) If $H$ is a subgraph of $G$ and $G$ is a subgraph of a graph $L$, then $H$ is a subgraph of $L$. If $H$ is a subgraph of $G$ and $G$ is a subgraph of $H$, then $H = G$.
3. (Induced subgraphs) If $H = (V', E')$ is a subgraph of $G$, then $E' \subseteq \{e \in E : e \subseteq V'\}$, and $H$ is an induced subgraph of $G$ exactly when the two sets are equal. $G[V] = G$. If $S \subseteq T \subseteq V$ and $S \ne \emptyset$, then the subgraph of $G[T]$ induced by $S$ is $G[S]$.
4. (Neighbourhoods and degrees)
   - (i) If $H = (V', E')$ is a subgraph of $G$ and $v \in V'$, then $\Gamma_H(v) \subseteq \Gamma_G(v)$, $\deg_H(v) \le \deg_G(v)$ and $|E'| \le |E|$.
   - (ii) If $S$ is a nonempty subset of $V$ and $v \in S$, then $\Gamma_{G[S]}(v) = \Gamma_G(v) \cap S$. In particular, if $\Gamma_G(v) \subseteq S$, then $\deg_{G[S]}(v) = \deg_G(v)$.
5. (Deleting or adding edges)
   - (i) If $F \subseteq E$, then $(V, F)$ is a spanning subgraph of $G$, $|E - F| = |E| - |F|$, and for every $v \in V$
     $$
     \begin{aligned}
     &\deg_{G - F}(v) \\
     &\quad = \deg_G(v) - \deg_{(V, F)}(v).
     \end{aligned}
     $$
   - (ii) If $e \in E$, then $|E - \{e\}| = |E| - 1$; if $x \in e$ then $\deg_{G - e}(x) = \deg_G(x) - 1$, and if $w \in V - e$ then $\deg_{G - e}(w) = \deg_G(w)$.
   - (iii) If $e$ is a subset of $V$ with $2$ elements and $e \notin E$, then $|E \cup \{e\}| = |E| + 1$; if $x \in e$ then $\deg_{G + e}(x) = \deg_G(x) + 1$, and if $w \in V - e$ then $\deg_{G + e}(w) = \deg_G(w)$.
6. (Deleting a vertex) Let $v \in V$ and $V \ne \{v\}$. The vertex set $V - \{v\}$ of $G - v$ has $|V| - 1$ elements, and its edge set is $\{e \in E : v \notin e\}$, which has $|E| - \deg_G(v)$ elements. For $w \in V - \{v\}$, $\deg_{G - v}(w) = \deg_G(w) - 1$ if $w \in \Gamma_G(v)$, and $\deg_{G - v}(w) = \deg_G(w)$ if $w \notin \Gamma_G(v)$.
7. (Isomorphisms and subgraphs) Let $f : V \to V'$ be an isomorphism from $G$ to $G'$ and let $H = (V_H, E_H)$ be a subgraph of $G$. Then $(f(V_H), \{f(e) : e \in E_H\})$ is a subgraph of $G'$, and the restriction $f|_{V_H} : V_H \to f(V_H)$, with codomain declared to be $f(V_H)$, is an isomorphism from $H$ to this graph. In particular, if $S$ is a nonempty subset of $V$, then this graph for $G[S]$ is $G'[f(S)]$, and $G[S] \cong G'[f(S)]$.

In the proofs we use the accepted laws of integer arithmetic and (Z7) from the entry on the well-ordering principle, (Z1) of the entry on prime numbers, and the accepted fact that sums and differences of integers are integers.
:::

## 직관

부분그래프는 그래프의 그림에서 꼭짓점 몇 개와 변 몇 개를 지우고 남은 그림입니다. 다만 남은 것도 그래프여야 하므로, 꼭짓점을 지우면 그 꼭짓점에 붙은 변도 함께 지워야 합니다. 변의 한 끝이 사라진 변은 남은 꼭짓점들의 부분집합이 아니기 때문입니다((1)).

남긴 꼭짓점 $S$ 사이의 변을 하나도 지우지 않고 모두 남긴 것이 $S$가 유도하는 부분그래프 $G[S]$입니다. 꼭짓점 집합이 같은 부분그래프 가운데 변이 가장 많은 것이라고 생각해도 됩니다((3)). 꼭짓점을 그대로 두고 변만 지운 것은 생성 부분그래프입니다.

지우면 차수는 늘어나지 않습니다((4)). 변 $e$ 하나를 지우면 $e$의 두 끝의 차수가 하나씩 줄고 나머지는 그대로이며, 꼭짓점 $v$ 하나를 지우면 $v$의 이웃들의 차수가 하나씩 줄고 변은 $\deg_G(v)$개 줄어듭니다((5), (6)). 이 셈은 꼭짓점이나 변의 개수에 대한 귀납법에서 쓰입니다.

## 증명

:::idea
모두 정의를 풀어 쓴 것이다. 차수의 셈은 "붙은 변"의 집합을 서로소인 두 조각으로 나누거나([[sum-over-a-finite-set|유한집합 위의 합]]의 (5)), 이웃 집합에서 한 원소를 빼서 얻는다.
:::

:::hint
(5)의 (i)에서 $v$에 붙은 $G$의 변은 $F$에 속하는 것과 $E - F$에 속하는 것으로 나뉘고, 두 조각은 서로소입니다.
:::

:::hint
(6)에서 $e \in E$는 $e \subseteq V$이므로 $e \subseteq V - \{v\}$인 것은 정확히 $v \notin e$일 때입니다.
:::

:::proof
**(1)의 증명.** [[graph|그래프]]의 조건 (i): $V_0$은 공집합이 아니고, 유한집합 $V$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 유한집합이다. 조건 (iii): $E_0 \subseteq E$의 원소는 $G$의 변이므로 원소를 $2$개 갖는다. 따라서 $(V_0, E_0)$이 그래프인 것은 정확히 조건 (ii), 곧 $E_0$의 모든 원소가 $V_0$의 부분집합일 때이다. 그때 $V_0 \subseteq V$, $E_0 \subseteq E$이므로 정의에 의해 $G$의 부분그래프이다.

**(2)의 증명.** (i) $G[S]$의 변 집합은 $E$의 부분집합이고 그 원소는 정의에 의해 $S$의 부분집합이므로 (1)에 의해 $G[S]$는 $G$의 부분그래프이다. $E - F \subseteq E$이고 $E$의 원소는 $V$의 부분집합이므로 (1)에 의해 $G - F$는 $G$의 부분그래프이고, 꼭짓점 집합이 $V$이므로 생성 부분그래프이다. $V \ne \{v\}$이고 $\{v\} \subseteq V$이므로 $V \not\subseteq \{v\}$이고, 따라서 $w \notin \{v\}$인 $w \in V$가 있어 $V - \{v\} \ne \emptyset$이다. 그러므로 $G - v = G[V - \{v\}]$는 방금 것에 의해 $G$의 부분그래프이다.

(ii) $V$는 공집합이 아닌 유한집합이고, $E \cup \{e\}$의 원소는 $V$의 부분집합이며 원소를 $2$개 가지므로 $G + e$는 그래프이다. $E \subseteq E \cup \{e\}$이고 꼭짓점 집합이 같으므로 $G$는 $G + e$의 생성 부분그래프이다. $e \notin E$이므로 $(E \cup \{e\}) - \{e\} = E$이고 $(G + e) - e = G$이다. $e \in E$이면 $e \notin E - \{e\}$이어서 $(G - e) + e$가 정해지고 $(E - \{e\}) \cup \{e\} = E$이다.

(iii) $V \subseteq V$, $E \subseteq E$이다. 그래프의 (4)의 (ii)에 의해 $E$는 $V$ 위의 완전그래프의 변 집합의 부분집합이다.

(iv) 집합의 포함은 추이적이므로 첫째 문장이 성립한다. 둘째 문장에서는 두 꼭짓점 집합이 서로의 부분집합이어서 같고, 두 변 집합도 같으므로 순서쌍의 같음에 의해 $H = G$이다.

**(3)의 증명.** $e \in E'$이면 $E' \subseteq E$이므로 $e \in E$이고, $H$가 그래프이므로 $e \subseteq V'$이다. $H = G[V']$인 것은 순서쌍의 같음에 의해(첫째 성분은 둘 다 $V'$) 정확히 $E' = \{e \in E : e \subseteq V'\}$일 때이다. 그래프의 조건 (ii)에 의해 $E$의 모든 원소가 $V$의 부분집합이므로 $\{e \in E : e \subseteq V\} = E$이고 $G[V] = G$이다. $G[T]$에서 $S$가 유도하는 부분그래프의 변 집합은 $\{e \in E : e \subseteq T\}$의 원소 가운데 $e \subseteq S$인 것이고, $S \subseteq T$이므로 이것은 $\{e \in E : e \subseteq S\}$이다.

**(4)의 증명.** (i) $u \in \Gamma_H(v)$이면 $u \in V' \subseteq V$이고 $\{u, v\} \in E' \subseteq E$이므로 $u \in \Gamma_G(v)$이다. [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)과 유한집합의 부분집합의 1에 의해 $\deg_H(v) = |\Gamma_H(v)| \le |\Gamma_G(v)| = \deg_G(v)$이다. $E' \subseteq E$이므로 같은 1에 의해 $|E'| \le |E|$이다.

(ii) $u \in \Gamma_{G[S]}(v)$인 것은 정확히 $u \in S$이고 $\{u, v\} \in E$이며 $\{u, v\} \subseteq S$일 때이다. $v \in S$이므로 마지막 조건은 $u \in S$와 같다. 따라서 이것은 정확히 $u \in \Gamma_G(v)$이고 $u \in S$일 때이다. $\Gamma_G(v) \subseteq S$이면 $\Gamma_G(v) \cap S = \Gamma_G(v)$이므로 차수와 악수 보조정리의 (1)에 의해 두 차수가 같다.

**(5)의 증명.** (i) $F \subseteq E$의 원소는 $V$의 부분집합이므로 (1)에 의해 $(V, F)$는 그래프이고 $G$의 생성 부분그래프이다. $F \subseteq E$이므로 $E = (E - F) \cup F$이고 $(E - F) \cap F = \emptyset$이다. $E$는 유한집합이므로 $E - F$와 $F$도 유한집합이고, [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (i)에 의해 $|E| = |E - F| + |F|$이다. 양변에서 $|F|$를 빼면 (Z7)에 의해 $|E - F| = |E| - |F|$이다.

$v \in V$라 하자. $v$에 붙은 $G$의 변 전체의 집합 $\{e \in E : v \in e\}$는 서로소인 두 집합 $\{e \in E - F : v \in e\}$와 $\{e \in F : v \in e\}$의 합집합이고, 앞의 것은 $v$에 붙은 $G - F$의 변 전체, 뒤의 것은 $v$에 붙은 $(V, F)$의 변 전체이다. 같은 (5)의 (i)에 의해 $\deg_G(v) = \deg_{G - F}(v) + \deg_{(V, F)}(v)$이고, (Z7)에 의해 원하는 등식을 얻는다.

(ii) (i)을 $F = \{e\}$에 쓴다. $\{e\}$는 원소를 $1$개 가지므로 $|E - \{e\}| = |E| - 1$이다. $x \in e$이면 $\{e' \in \{e\} : x \in e'\} = \{e\}$이므로 $\deg_{(V, \{e\})}(x) = 1$이고, $w \notin e$이면 이 집합이 공집합이므로 $\deg_{(V, \{e\})}(w) = 0$이다.

(iii) (2)의 (ii)에 의해 $G + e$는 그래프이고 $(G + e) - e = G$이다. $e$는 $G + e$의 변이므로 (ii)를 $G + e$와 $e$에 쓰면 $|E| = |E \cup \{e\}| - 1$, $\deg_G(x) = \deg_{G + e}(x) - 1$($x \in e$), $\deg_G(w) = \deg_{G + e}(w)$($w \notin e$)이고, (Z7)에 의해 원하는 등식을 얻는다.

**(6)의 증명.** 그래프의 (2)의 (iv)에 의해 $V - \{v\}$는 원소를 $|V| - 1$개 갖는다. $e \in E$이면 $e \subseteq V$이므로, $e \subseteq V - \{v\}$인 것은 정확히 $v \notin e$일 때이다. 따라서 $G - v$의 변 집합은 $\{e \in E : v \notin e\} = E - I$이고, 여기서 $I = \{e \in E : v \in e\}$는 원소를 $\deg_G(v)$개 갖는 $E$의 부분집합이다. (5)의 (i)을 $F = I$에 쓰면 $|E - I| = |E| - \deg_G(v)$이다.

$w \in V - \{v\}$라 하자. (4)의 (ii)에 의해 $\Gamma_{G - v}(w) = \Gamma_G(w) \cap (V - \{v\}) = \Gamma_G(w) - \{v\}$이다(이웃은 $V$의 원소이다). $k = \deg_G(w) = |\Gamma_G(w)|$로 두자. $w \in \Gamma_G(v)$이면 그래프의 (2)의 (ii)에 의해 $v \in \Gamma_G(w)$이다. 그러면 $\Gamma_G(w) \ne \emptyset$이므로 (F2)에 의해 $k \ne 0$이고, $k \ge 0$이므로 $\ge$의 정의에 의해 $k > 0$, [[prime-number]]의 (Z1)에 의해 $k \ge 1$이어서 $k - 1 \ge 0$이고(Z7), [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)를 $(k - 1) + 1$에 쓰면 $\Gamma_G(w) - \{v\}$는 원소를 $k - 1$개 갖는다. $w \notin \Gamma_G(v)$이면 같은 (2)의 (ii)에 의해 $v \notin \Gamma_G(w)$이므로 $\Gamma_G(w) - \{v\} = \Gamma_G(w)$이다. 차수와 악수 보조정리의 (1)에 의해 원하는 등식을 얻는다.

**(7)의 증명.** $f$는 단사이므로 $V_H$ 위에서 단사이고, [[image-of-finite-set|유한집합의 상]]의 2에 의해 $f|_{V_H} : V_H \to f(V_H)$는 전단사이다. [[graph-isomorphism|그래프의 동형]]의 (5)를 그래프 $H$와 전단사 $f|_{V_H}$에 쓰면, $(f(V_H), \{f|_{V_H}(e) : e \in E_H\})$는 그래프이고 $f|_{V_H}$는 $H$에서 이 그래프로의 동형사상이다. $e \in E_H$이면 $e \subseteq V_H$이므로 상의 정의에 의해 $f|_{V_H}(e) = f(e)$이다. 이 그래프가 $G'$의 부분그래프라는 것: $f(V_H) \subseteq V'$이고, $e \in E_H \subseteq E$이면 그래프의 동형의 (1)에 의해 $f(e) \in E'$이다.

$H = G[S]$라 하자. $\{f(e) : e \in E, e \subseteq S\} = \{e' \in E' : e' \subseteq f(S)\}$를 보이면 된다. 왼쪽의 $f(e)$는 그래프의 동형의 (1)에 의해 $E'$의 원소이고 $f(e) \subseteq f(S)$이다. 거꾸로 $e' \in E'$이고 $e' \subseteq f(S)$이면, 그래프의 동형의 (1)의 전단사 $E \to E'$에 의해 $e' = f(e)$인 $e \in E$가 있다. $x \in e$이면 $f(x) \in e' \subseteq f(S)$이므로 $f(x) = f(s)$인 $s \in S$가 있고, $f$가 단사이므로 $x = s \in S$이다. 따라서 $e \subseteq S$이고 $e'$은 왼쪽 집합의 원소이다. 마지막의 $\cong$은 $f|_S$가 동형사상이라는 것이다.
:::

## 예시와 반례

:::example[유도 부분그래프와 그렇지 않은 부분그래프]
$V = \{1, 2, 3, 4, 5\}$,
$$
\begin{aligned}
E = \{&\{1, 2\}, \{2, 3\}, \{3, 4\}, \\
&\{4, 1\}, \{1, 3\}, \{4, 5\}\}
\end{aligned}
$$
인 그래프 $G$를 봅시다. $S = \{1, 2, 3\}$의 부분집합인 $E$의 원소는 $\{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$이므로
$$
\begin{aligned}
G[S] = \bigl(&\{1, 2, 3\}, \\
&\{\{1, 2\}, \{2, 3\}, \{1, 3\}\}\bigr)
\end{aligned}
$$
입니다. 한편 $H = (\{1, 2, 3\}, \{\{1, 2\}, \{2, 3\}\})$은 변이 모두 $\{1, 2, 3\}$의 부분집합이므로 (1)에 의해 $G$의 부분그래프이지만, 변 $\{1, 3\}$이 빠져 있어 (3)에 의해 유도 부분그래프가 아닙니다. 실제로 꼭짓점 $1$의 차수는 $G[S]$에서 $2$, $H$에서 $1$입니다.
:::

:::example[꼭짓점 하나와 변 하나를 지운 그래프의 차수]
같은 $G$에서 차수는 $\deg_G(1) = 3$, $\deg_G(2) = 2$, $\deg_G(3) = 3$, $\deg_G(4) = 3$, $\deg_G(5) = 1$이고 $\Gamma_G(1) = \{2, 3, 4\}$입니다. (6)에 의해 $G - 1$의 변은 $6 - 3 = 3$개이고 실제로 $\{2, 3\}$, $\{3, 4\}$, $\{4, 5\}$입니다. $2$, $3$, $4$는 $1$의 이웃이므로 차수가 하나씩 줄어 $1$, $2$, $2$가 되고, $5$는 $1$의 이웃이 아니므로 차수 $1$ 그대로입니다. 변 $\{1, 3\}$을 지운 $G - \{1, 3\}$에서는 (5)의 (ii)에 의해 $1$과 $3$의 차수만 $2$로 줄고 나머지는 그대로입니다.
:::

:::counterexample[꼭짓점만 줄이고 변은 그대로 둔 순서쌍]
같은 $G$에서 $V_0 = \{1, 2, 3\}$과 $E_0 = \{\{1, 2\}, \{4, 5\}\}$를 잡으면 $V_0 \subseteq V$이고 $E_0 \subseteq E$이지만 $(V_0, E_0)$은 $G$의 부분그래프가 아닙니다. 변 $\{4, 5\}$가 $V_0$의 부분집합이 아니어서 (1)에 의해 그래프가 아니기 때문입니다. 꼭짓점 $4$, $5$를 지우려면 $\{4, 5\}$도 함께 지워야 하고, 그렇게 한 $(\{1, 2, 3\}, \{\{1, 2\}\})$은 부분그래프입니다.
:::

## 확인 질문

:::check[$K_4$에서 꼭짓점 $4$를 지운 그래프는 무엇인가?]
$K_3$입니다. $K_4 - 4 = K_4[\{1, 2, 3\}]$이고, $v \in \{1, 2, 3\}$이면 (4)의 (ii)와 [[graph|그래프]]의 (4)의 (iii)에 의해 이웃 집합은 $(\{1, 2, 3, 4\} - \{v\}) \cap \{1, 2, 3\} = \{1, 2, 3\} - \{v\}$입니다. 같은 (4)의 (iii)에 의해 이것은 $\{1, 2, 3\}$ 위의 완전그래프, 곧 $K_3$입니다.
:::

:::check[변이 3개인 그래프 $G = (V, E)$의 생성 부분그래프는 몇 개인가?]
$8$개입니다. $E' \subseteq E$이면 (1)에 의해 $(V, E')$은 $G$의 생성 부분그래프이고, 생성 부분그래프는 모두 이 꼴입니다. 서로 다른 $E'$은 서로 다른 순서쌍을 주므로, 생성 부분그래프는 $E$의 부분집합과 하나씩 짝지어집니다. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)에 의해 $|\mathscr{P}(E)| = 2^3 = 8$입니다.
:::
