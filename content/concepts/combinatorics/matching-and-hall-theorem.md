---
title: 매칭과 홀의 정리
title_en: Matchings and Hall's Theorem
aliases: [매칭, 홀의 결혼 정리, 홀 조건, 완전 매칭, 꼭짓점 집합의 이웃, matching, Hall's theorem, Hall's marriage theorem, Hall's condition, perfect matching]
kind: theorem
field: combinatorics
msc: ["05C70"]
level: undergrad
summary: 서로 공통인 꼭짓점이 없는 변들의 집합을 매칭이라 한다. 이분할 (A, B) 를 갖는 그래프에 A 의 모든 꼭짓점을 덮는 매칭이 있는 것은 정확히 A 의 모든 부분집합 S 에서 S 의 이웃의 개수가 S 의 원소의 개수 이상일 때이다(홀의 정리). 모든 꼭짓점의 차수가 같은 양수인 이분 그래프는 두 쪽의 크기가 같고 A 를 덮는 매칭을 갖는다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, adding-or-removing-an-element, recursion-theorem, strong-induction, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, sum-over-a-finite-set, counting-by-fibres, prime-number, well-ordering-principle, graph, degree-and-handshake-lemma, subgraph, bipartite-graph]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "4 Systems of Distinct Representatives, Definition 4.0.1 (p.71); 4.1 Existence of SDRs, Hall's Condition 의 문단 (p.72), Theorem 4.1.1 (Hall's Theorem) 과 그 증명 (pp.72–73), Exercises 4.1 (p.73); 4.4 Introduction to Graph Theory, 첫 문단 (p.83); 4.5 Matchings, 첫 문단 (p.84); 5.4 Bipartite Graphs, Exercises 5.4 의 3, 4번 (p.105)"
    checked: original
    note: "출처 Theorem 4.1.1 은 집합들 A₁, …, A_n 이 서로 다른 대표의 열(sdr, Definition 4.0.1)을 갖는 것이 정확히 모든 k ≥ 1 과 {i₁, …, i_k} ⊆ [n] 에서 |A_{i₁} ∪ … ∪ A_{i_k}| ≥ k 일 때라고 진술하고, 충분성을 n 에 대한 강한 귀납법으로 증명한다. 경우 1(모든 진부분 모임의 합집합이 k + 1 개 이상)에서는 x_n ∈ A_n 을 잡고 나머지 집합에서 x_n 을 뺀다. 경우 2(어떤 k < n 개의 합집합이 정확히 k 개)에서는 '일반성을 잃지 않고' 그 집합들이 A₁, …, A_k 라 두고 나머지 집합에서 그 합집합을 뺀다. 이 사이트는 집합들 대신 이분할 (A, B) 를 갖는 그래프로 진술하고(4.4절 첫 문단과 4.5절 첫 문단이 sdr 을 이분 그래프의 매칭으로 읽는 것과 같은 대응), 증명의 두 경우를 그래프로 옮겼다. 번호를 다시 매기는 대신 부분집합 S₀ ⊆ A 를 쓰고, 경우 1 에서 꼭짓점 둘을 지운 그래프는 꼭짓점이 없을 수 있으므로 A = {a} 인 경우를 따로 다룬다. 출처의 경우 2 의 합집합의 셈은 (3)의 증명의 둘째 경우에서 Γ_G(S ∪ S₀) = Γ_G(S) ∪ T₀ 의 셈이 되었다. 4.5절 첫 문단은 끝점을 공유하지 않는 변들의 모임을 matching 이라 한다(이 사이트의 매칭의 정의와 같은 뜻이다). Exercises 5.4 의 3번(정칙 이분 그래프의 두 쪽의 크기가 같다)과 4번(완전 매칭이 있다)은 (4)와 같은 내용이다. 4.1절 첫머리(p.72)의 A₁ = A₂ = A₃ = {a, b} 는 반례 '주제 둘을 원하는 학생 셋'과 같은 발상(셋의 합집합이 둘)이고, 그 뒤의 둘째 예(A₄ = {b, c, d, e} 를 더해 대표의 후보가 다섯이어도 sdr 이 없다)는 반례의 마지막 문장과 같은 발상이다."
  - ref: levin-discrete-mathematics
    loc: "2.7 Matching in Bipartite Graphs, source/sec_gt-matchings.ptx:62–157 (각주 78–84 포함), 묶음 글 'Matching Condition' (159–172), Theorem 2.7.2 (Hall's Marriage Theorem, 190–207)와 뒤 문단 209–211, 각주 185–188; 2.7 Additional Exercises 1번 (source/exercises/gt-matchings.ptx:4–119), 2번 (121–163), 6번 (338–371)"
    checked: original
    note: "출처 69–75 는 이분 그래프의 두 쪽 A, B 에 대하여 A 의 꼭짓점이 모두 정확히 하나씩 속하고 B 의 꼭짓점은 많아야 하나씩 속하는 변의 부분집합을 matching of A 라 하고, 76–78 은 실제로는 |A| = |B| 를 가정한다고 적는다. 이 사이트는 매칭을 공통인 꼭짓점이 없는 변들의 집합으로 정의하고 'A 를 덮는 매칭'을 출처의 matching of A 로 둔다((1)에 의해 같은 뜻). 142–156 은 S ⊆ A 의 이웃 집합 N(S) 를 정의한다. 이 사이트는 6단원의 꼭짓점의 이웃 집합 Γ_G(v) 의 기호를 써서 Γ_G(S) 로 쓴다. 묶음 글 'Matching Condition'(번호 없음)은 A 의 matching 이 있으면 모든 S ⊆ A 에서 |N(S)| ≥ |S| 라고 적고((2)), 그 앞 문단 118–136 은 학생과 주제의 비유로 이 조건이 필요한 까닭을 설명한다. 각주 78–84 는 이 matching 을 perfect matching 이나 complete matching 이라고도 부르고, 꼭짓점을 다 덮지 않는 것은 partial matching 이라 부르겠다고 적는다. Additional Exercises 2번은 partial matching 을 어느 꼭짓점도 두 변 이상에 속하지 않는 변들의 집합으로 정의한다. 이 사이트의 매칭이 이것이고, 출처의 matching 은 이 사이트의 'A 를 덮는 매칭'이며 |A| = |B| 일 때 완전 매칭이다. 6번은 이분 그래프가 아닌 그래프(K_n 등)의 매칭을 묻는다. Theorem 2.7.2 는 그 거꾸로까지 진술하고((3)) 증명을 싣지 않으며, 뒤 문단 210 은 '이 정리의 증명은 꽤 여러 가지'라고 적는다. 묶음 글은 이분 그래프를 G = {A, B} 로 적는다. 185 는 이 정리를 Philip Hall 이 1935년에 처음 증명했다고 적는다. 반례 '주제 둘을 원하는 학생 셋'은 124–127 의 '학생 셋이 주제 둘만 좋아하는' 경우와 2.7절 Additional Exercises 1번의 둘째 그래프(꼭짓점 셋의 이웃이 둘)와 같은 발상이고, 확인 질문 '이분할 (A, B) 에서 A 의 모든 꼭짓점의 차수가 1 이상이면 A 를 덮는 매칭이 있는가?'의 그래프는 121–124 의 '두 학생이 같은 주제 하나만 좋아하는' 경우와 같다. 예시 '학생 넷과 주제 넷'은 Additional Exercises 1번(그림의 이분 그래프에서 매칭을 찾는 물음)과 같은 종류의 물음이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(브룩스 정리의 출처 진술 대조, 경계 경우 변 없는 그래프). 독립 검토 없음."
added: 2026-12-02
---

:::statement
그래프, 꼭짓점, 변, 인접, 이웃 집합 $\Gamma_G(v)$는 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, 부분그래프와 $G[S]$는 [[subgraph|부분그래프]]의 것이고, 이분할과 이분 그래프는 [[bipartite-graph|이분 그래프]]의 것이다. 함수, 상, 단사, 전단사는 [[function]], [[image-and-preimage|상과 역상]], [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이고, 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다.

**꼭짓점 집합의 이웃.** $G = (V, E)$가 그래프이고 $S$가 $V$의 부분집합일 때
$$
\begin{aligned}
\Gamma_G(S) = \{u \in V :{} & \text{어떤 } s \in S\text{에서} \\
& \{s, u\} \in E\}
\end{aligned}
$$
를 $S$의 $G$에서의 **이웃 집합**이라 한다. $S$가 $V$의 부분집합임을 밝혀 쓰며, 꼭짓점 $v$의 $\Gamma_G(v)$와는 $\Gamma_G(\{v\}) = \Gamma_G(v)$로 이어진다.

**매칭.** $G = (V, E)$의 변들의 집합 $M \subseteq E$가 $G$의 **매칭**(matching)인 것은 정확히 $M$의 서로 다른 두 변이 공통인 꼭짓점을 갖지 않을 때, 곧 $e, e' \in M$이고 $e \ne e'$이면 $e \cap e' = \emptyset$일 때이다. $(A, B)$가 $G$의 이분할이고 $M$이 매칭일 때, $A$의 모든 꼭짓점이 $M$의 어떤 변에 속하면 $M$이 **$A$를 덮는다**(covers $A$)고 한다. $V$의 모든 꼭짓점이 $M$의 어떤 변에 속하는 매칭을 **완전 매칭**(perfect matching)이라 한다.

**홀 조건.** $(A, B)$가 $G$의 이분할일 때, $A$의 모든 부분집합 $S$에서 $|\Gamma_G(S)| \ge |S|$이면 $G$와 $(A, B)$가 **홀 조건**(Hall's condition)을 만족한다고 한다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이다.

1. (이웃 집합과 매칭의 기본 성질)
   - (i) $S$, $T$가 $V$의 부분집합이면 $\Gamma_G(\emptyset) = \emptyset$이고 $\Gamma_G(S \cup T) = \Gamma_G(S) \cup \Gamma_G(T)$이며, $S \subseteq T$이면 $\Gamma_G(S) \subseteq \Gamma_G(T)$이다. $\Gamma_G(S)$는 유한집합이다.
   - (ii) $(A, B)$가 $G$의 이분할이고 $S \subseteq A$이면 $\Gamma_G(S) \subseteq B$이다.
   - (iii) $M$이 매칭이면 모든 꼭짓점은 $M$의 변에 많아야 하나 속한다.
   - (iv) $(A, B)$가 $G$의 이분할이고 매칭 $M$이 $A$를 덮으면, $a \in A$마다 $a$를 포함하는 $M$의 변이 하나뿐이고, $a$에 그 변의 다른 끝을 대응시키는 함수 $\mu_M : A \to B$는 단사이며 모든 $a \in A$에서 $\{a, \mu_M(a)\} \in M$이다.
   - (v) 거꾸로 $(A, B)$가 $G$의 이분할이고 $\varphi : A \to V$가 단사이며 모든 $a \in A$에서 $\{a, \varphi(a)\} \in E$이면, $\{\{a, \varphi(a)\} : a \in A\}$는 $A$를 덮는 매칭이다.
2. (홀 조건은 필요하다) $(A, B)$가 $G$의 이분할이고 $A$를 덮는 매칭이 있으면 홀 조건이 성립한다.
3. (홀의 정리) $(A, B)$가 $G$의 이분할이고 홀 조건이 성립하면 $A$를 덮는 매칭이 있다. 따라서 (2)와 함께, $A$를 덮는 매칭이 있는 것은 정확히 홀 조건이 성립할 때이다.
4. (정칙 이분 그래프) $(A, B)$가 $G$의 이분할이고 $k \ge 1$이 정수이며 모든 꼭짓점의 차수가 $k$이면, $|A| = |B|$이고 $A$를 덮는 매칭이 있으며, 그것은 완전 매칭이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1), (Z3)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1), (L2)를 쓴다.
:::

:::english
Graphs, vertices, edges, adjacency and neighbourhoods $\Gamma_G(v)$ are as in the entry on graphs; the degree $\deg_G(v)$ is as in the entry on degree and the handshake lemma; subgraphs and $G[S]$ are as in the entry on subgraphs; bipartitions and bipartite graphs are as in the entry on bipartite graphs. Functions, images, injections and bijections are as in the entries on functions, images and preimages, and injections, surjections and bijections, and the number of elements $|A|$ is as in the entry on the uniqueness of the number of elements.

**Neighbourhood of a set of vertices.** For a graph $G = (V, E)$ and a subset $S$ of $V$, the set
$$
\begin{aligned}
\Gamma_G(S) = \{u \in V :{} & \{s, u\} \in E \\
& \text{for some } s \in S\}
\end{aligned}
$$
is called the **neighbourhood** of $S$ in $G$. We state explicitly that $S$ is a subset of $V$; this is related to the neighbourhood $\Gamma_G(v)$ of a vertex $v$ by $\Gamma_G(\{v\}) = \Gamma_G(v)$.

**Matchings.** A set of edges $M \subseteq E$ of $G = (V, E)$ is a **matching** of $G$ exactly when no two different edges of $M$ have a common vertex, that is, exactly when $e, e' \in M$ and $e \ne e'$ imply $e \cap e' = \emptyset$. If $(A, B)$ is a bipartition of $G$ and $M$ is a matching such that every vertex of $A$ belongs to some edge of $M$, we say that $M$ **covers $A$**. A matching such that every vertex of $V$ belongs to some edge of it is called a **perfect matching**.

**Hall's condition.** If $(A, B)$ is a bipartition of $G$, we say that $G$ and $(A, B)$ satisfy **Hall's condition** when $|\Gamma_G(S)| \ge |S|$ for every subset $S$ of $A$.

The following hold. Below, $G = (V, E)$ is a graph.

1. (Basic properties of neighbourhoods and matchings)
   - (i) If $S$ and $T$ are subsets of $V$, then $\Gamma_G(\emptyset) = \emptyset$ and $\Gamma_G(S \cup T) = \Gamma_G(S) \cup \Gamma_G(T)$, and $S \subseteq T$ implies $\Gamma_G(S) \subseteq \Gamma_G(T)$. $\Gamma_G(S)$ is a finite set.
   - (ii) If $(A, B)$ is a bipartition of $G$ and $S \subseteq A$, then $\Gamma_G(S) \subseteq B$.
   - (iii) If $M$ is a matching, then every vertex belongs to at most one edge of $M$.
   - (iv) If $(A, B)$ is a bipartition of $G$ and a matching $M$ covers $A$, then for each $a \in A$ there is exactly one edge of $M$ containing $a$, the function $\mu_M : A \to B$ sending $a$ to the other end of that edge is injective, and $\{a, \mu_M(a)\} \in M$ for every $a \in A$.
   - (v) Conversely, if $(A, B)$ is a bipartition of $G$, $\varphi : A \to V$ is injective and $\{a, \varphi(a)\} \in E$ for every $a \in A$, then $\{\{a, \varphi(a)\} : a \in A\}$ is a matching covering $A$.
2. (Hall's condition is necessary) If $(A, B)$ is a bipartition of $G$ and there is a matching covering $A$, then Hall's condition holds.
3. (Hall's theorem) If $(A, B)$ is a bipartition of $G$ and Hall's condition holds, then there is a matching covering $A$. Hence, together with (2), there is a matching covering $A$ exactly when Hall's condition holds.
4. (Regular bipartite graphs) If $(A, B)$ is a bipartition of $G$, $k \ge 1$ is an integer and every vertex has degree $k$, then $|A| = |B|$ and there is a matching covering $A$; it is a perfect matching.

In the proofs we use, for the arithmetic and order of integers, (Z1) and (Z3) of the entry on prime numbers and the arithmetic rules, (Z5)–(Z7), (L1) and (L2) accepted in the statement of the well-ordering principle.
:::

## 직관

학생들을 $A$, 발표 주제를 $B$로 두고, 학생이 맡고 싶은 주제와 변으로 잇습니다. $A$를 덮는 매칭은 학생마다 맡고 싶은 주제를 하나씩, 두 학생이 같은 주제를 맡지 않게 정해 주는 일입니다. 매칭의 변이 공통인 꼭짓점을 갖지 않는다는 조건이 "한 학생에 주제 하나, 한 주제에 학생 하나"이고, $A$를 덮는다는 것이 "모든 학생이 주제를 받는다"입니다.

학생 몇 명이 모여서 원하는 주제가 그 인원보다 적으면 그 학생들 모두에게 주제를 줄 수는 없습니다. 그래서 홀 조건, 곧 학생들의 어떤 모임에서도 원하는 주제의 개수가 인원 이상이라는 조건은 반드시 필요합니다((2)). 홀의 정리는 이 조건만 있으면 실제로 다 나누어 줄 수 있다고 말합니다.

증명은 학생 수에 대한 귀납법입니다. 학생 전체가 아닌 어떤 모임도 조건을 빠듯하게 채우지 않으면(원하는 주제가 인원보다 많으면) 아무 학생에게나 원하는 주제 하나를 주고 나머지에 귀납 가정을 씁니다. 주제를 하나 써도 다른 모임의 조건이 깨지지 않기 때문입니다. 빠듯한 모임 $S_0$가 있으면 그 학생들에게 그들이 원하는 주제를 먼저 다 나누어 주고, 남은 학생들에게 남은 주제를 나누어 줍니다. 남은 쪽의 조건은 $S_0$를 합친 모임의 조건에서 나옵니다.

## 증명

:::idea
(2)는 매칭이 $S$에서 $\Gamma_G(S)$로의 단사를 준다는 것이다. (3)은 $|A|$에 대한 강한 귀납법이다. 공집합도 $A$도 아닌 모든 $S \subseteq A$에서 $|\Gamma_G(S)| \ge |S| + 1$이면 변 하나 $\{a, b\}$를 쓰고 두 꼭짓점을 지운 그래프에 귀납 가정을 쓰며, 그렇지 않으면 $|\Gamma_G(S_0)| = |S_0|$인 $S_0$에서 그래프를 $S_0 \cup \Gamma_G(S_0)$와 나머지 둘로 나누어 각각에 귀납 가정을 쓴다. (4)는 $S$에 붙은 변을 두 가지로 세어 홀 조건을 얻는다.
:::

:::hint
둘째 경우에서 $S \subseteq A - S_0$이면 홀 조건을 $S \cup S_0$에 쓰십시오. $\Gamma_G(S \cup S_0) = \Gamma_G(S) \cup \Gamma_G(S_0)$이고 $|\Gamma_G(S_0)| = |S_0|$입니다.
:::

:::hint
첫째 경우에서 $A = \{a\}$이면 꼭짓점 $a$, $b$를 지운 그래프에 꼭짓점이 없을 수 있습니다. 이 경우는 매칭 $\{\{a, b\}\}$로 바로 끝납니다.
:::

:::proof
이 증명에서 "이분의 (n)"은 [[bipartite-graph|이분 그래프]]의 (n)을, "부분그래프의 (n)"은 [[subgraph|부분그래프]]의 (n)을 뜻한다. 원소를 $2$개 갖는 집합 $e$와 $x \in e$에 대하여 $e - \{x\}$의 하나뿐인 원소를 $e$의 $x$가 아닌 끝이라 한다([[graph|그래프]]의 (1)의 (ii)).

**(1)의 증명.** (i) $\emptyset$에는 원소 $s$가 없으므로 $\Gamma_G(\emptyset) = \emptyset$이다. $u \in \Gamma_G(S \cup T)$인 것은 정확히 $\{s, u\} \in E$인 $s$가 $S \cup T$에 있을 때, 곧 그런 $s$가 $S$에 있거나 $T$에 있을 때이므로 $\Gamma_G(S \cup T) = \Gamma_G(S) \cup \Gamma_G(T)$이다. $S \subseteq T$이면 $S \cup T = T$이므로 $\Gamma_G(S) \subseteq \Gamma_G(S) \cup \Gamma_G(T) = \Gamma_G(T)$이다. $\Gamma_G(S) \subseteq V$이고 $V$는 유한집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 유한집합이다.

(ii) $u \in \Gamma_G(S)$이면 $\{s, u\} \in E$인 $s \in S \subseteq A$가 있고, 이분의 (1)에 의해 $u \in B$이다.

(iii) $v$가 $M$의 두 변 $e$, $e'$에 속하면 $v \in e \cap e'$이므로 매칭의 정의에 의해 $e = e'$이다.

(iv) $a \in A$를 포함하는 $M$의 변은 덮는다는 가정에 의해 있고 (iii)에 의해 하나뿐이다. 그 변을 $e_a$라 하면 $\mu_M(a)$는 $e_a$의 $a$가 아닌 끝이고, 이분할의 정의에 의해 $e_a \cap A = \{a\}$이므로 $\mu_M(a) \in B$이다. 이렇게 $a$마다 하나로 정해지는 값으로 [[recursion-theorem|재귀 정리]]의 (1)에 의해 함수 $\mu_M$이 있다. $\mu_M(a) = \mu_M(a')$이면 이 꼭짓점이 $e_a$와 $e_{a'}$에 속하므로 (iii)에 의해 $e_a = e_{a'}$이고, $e_a \cap A = \{a\}$, $e_{a'} \cap A = \{a'\}$이므로 $a = a'$이다.

(v) $M = \{\{a, \varphi(a)\} : a \in A\}$는 $E$의 부분집합이고 $A$를 덮는다. $a \ne a'$이고 $e = \{a, \varphi(a)\}$, $e' = \{a', \varphi(a')\}$이 다르다고 하자. (ii)에 의해 $\varphi(a), \varphi(a') \in B$이고 $A \cap B = \emptyset$이므로 $a \ne \varphi(a')$, $a' \ne \varphi(a)$이다. 또 $a \ne a'$이고 $\varphi$가 단사이므로 $\varphi(a) \ne \varphi(a')$이다. 따라서 $e \cap e' = \emptyset$이다. $a = a'$이면 $e = e'$이므로 서로 다른 두 변은 서로 다른 $a$, $a'$에서 온다.

**(2)의 증명.** $M$이 $A$를 덮는 매칭이고 $S \subseteq A$라 하자. (1)의 (iv)의 $\mu_M$의 $S$로의 제한은 단사이고, $\{s, \mu_M(s)\} \in E$이므로 그 값은 $\Gamma_G(S)$에 있다. [[image-of-finite-set|유한집합의 상]]의 2와 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $|S| = |\mu_M(S)| \le |\Gamma_G(S)|$이다.

**(3)의 증명.** $m \ge 0$인 정수 $m$에 대한 강한 귀납법([[strong-induction|강한 귀납법]], 시작점 $0$, $r = 0$)으로 다음 명제 $H_m$을 보인다: "그래프 $G$와 그 이분할 $(A, B)$가 홀 조건을 만족하고 $|A| = m$이면 $A$를 덮는 매칭이 있다."

$H_0$: $A = \emptyset$이면 빈 집합 $\emptyset$은 매칭이고 $A$를 덮는다.

$m \ge 0$이고 $H_0, \dots, H_m$이 참이라 하자. $G = (V, E)$와 이분할 $(A, B)$가 홀 조건을 만족하고 $|A| = m + 1$이라 하자. 두 경우로 나눈다.

*첫째 경우: 공집합도 $A$도 아닌 모든 $S \subseteq A$에서 $|\Gamma_G(S)| \ge |S| + 1$이다.* $A \ne \emptyset$이므로 $a \in A$를 잡자. 홀 조건에 의해 $|\Gamma_G(\{a\})| \ge 1$이므로 $b \in \Gamma_G(\{a\})$가 있고 (1)의 (ii)에 의해 $b \in B$, 따라서 $b \ne a$이다. $A = \{a\}$이면 $\{\{a, b\}\}$는 매칭이고 $A$를 덮는다.

$A \ne \{a\}$라 하자. $V' = V - \{a, b\}$는 $A - \{a\} \ne \emptyset$을 포함하므로 공집합이 아니다. $G' = G[V']$, $A' = A - \{a\}$, $B' = B - \{b\}$로 두자. $a \notin B$, $b \notin A$이므로 $A' = A \cap V'$, $B' = B \cap V'$이고, 이분의 (4)의 (i)에 의해 $(A', B')$은 $G'$의 이분할이다. [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $|A'| = m$이다. 홀 조건을 확인하자. $S \subseteq A'$이라 하자. $S = \emptyset$이면 $|\Gamma_{G'}(S)| \ge 0 = |S|$이다. $S \ne \emptyset$이면 $a \notin S$이므로 $S$는 공집합도 $A$도 아닌 $A$의 부분집합이고 $|\Gamma_G(S)| \ge |S| + 1$이다. $u \in \Gamma_G(S) - \{b\}$이면 $\{s, u\} \in E$인 $s \in S$가 있고, (1)의 (ii)에 의해 $u \in B$이므로 $u \ne a$, 곧 $u \in V'$이다. $s \in V'$이므로 $\{s, u\} \subseteq V'$은 $G'$의 변이고 $u \in \Gamma_{G'}(S)$이다. 따라서 $\Gamma_G(S) - \{b\} \subseteq \Gamma_{G'}(S)$이다. $\Gamma_G(S) - \{b\}$는 원소가 $|\Gamma_G(S)|$개이거나($b \notin \Gamma_G(S)$) 원소 하나를 빼서 $|\Gamma_G(S)| - 1$개이므로(원소 하나를 더하거나 빼기의 (b)) 어느 쪽이든 $|\Gamma_G(S)| - 1 \ge |S|$개 이상이고, 유한집합의 부분집합의 1에 의해 $|\Gamma_{G'}(S)| \ge |S|$이다. 귀납 가정 $H_m$에 의해 $A'$을 덮는 $G'$의 매칭 $M'$이 있다. $M'$의 변은 $V'$의 부분집합이므로 $a$도 $b$도 포함하지 않고, $M = M' \cup \{\{a, b\}\}$의 서로 다른 두 변은 서로소이다. $M \subseteq E$이므로 $M$은 $G$의 매칭이고 $A = A' \cup \{a\}$를 덮는다.

*둘째 경우: 공집합도 $A$도 아닌 $S_0 \subseteq A$로서 $|\Gamma_G(S_0)| \le |S_0|$인 것이 있다.* 홀 조건과 (L2)에 의해 $|\Gamma_G(S_0)| = |S_0|$이다. $T_0 = \Gamma_G(S_0)$라 하면 (1)의 (ii)에 의해 $T_0 \subseteq B$이다.

(가) $V_1 = S_0 \cup T_0$, $G_1 = G[V_1]$이라 하자. $V_1 \ne \emptyset$이고, $A \cap V_1 = S_0$, $B \cap V_1 = T_0$이므로 이분의 (4)의 (i)에 의해 $(S_0, T_0)$은 $G_1$의 이분할이다. $S \subseteq S_0$이면 $\Gamma_{G_1}(S) = \Gamma_G(S)$이다. $\Gamma_{G_1}(S) \subseteq \Gamma_G(S)$는 $G_1$의 변이 $G$의 변이기 때문이고, 거꾸로 $u \in \Gamma_G(S)$이면 (1)의 (i)에 의해 $u \in \Gamma_G(S_0) = T_0 \subseteq V_1$이고 $\{s, u\}$($s \in S$)는 $V_1$의 부분집합이어서 $G_1$의 변이기 때문이다. 따라서 $G_1$과 $(S_0, T_0)$은 홀 조건을 만족한다. 유한집합의 부분집합의 2에 의해 $|S_0| \le m$이므로 귀납 가정 $H_{|S_0|}$에 의해 $S_0$을 덮는 $G_1$의 매칭 $M_1$이 있다.

(나) $V_2 = (A - S_0) \cup (B - T_0)$, $G_2 = G[V_2]$라 하자. $A - S_0 \ne \emptyset$이므로 $V_2 \ne \emptyset$이고, $A \cap V_2 = A - S_0$, $B \cap V_2 = B - T_0$이므로 $(A - S_0, B - T_0)$은 $G_2$의 이분할이다. $S \subseteq A - S_0$이라 하자. 앞 문단과 같은 방법으로 $\Gamma_G(S) - T_0 \subseteq \Gamma_{G_2}(S)$이다($u \in \Gamma_G(S)$, $u \notin T_0$이면 $u \in B - T_0$이고 $\{s, u\} \subseteq V_2$). 한편 $S \cap S_0 = \emptyset$이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (i)에 의해 $|S \cup S_0| = |S| + |S_0|$이고, (1)의 (i)에 의해 $\Gamma_G(S \cup S_0) = \Gamma_G(S) \cup T_0 = (\Gamma_G(S) - T_0) \cup T_0$이며 이 두 집합은 서로소이다. 홀 조건을 $S \cup S_0$에 쓰면
$$
|\Gamma_G(S) - T_0| + |T_0| \ge |S| + |S_0|
$$
이고 $|T_0| = |S_0|$이므로 (Z7)에 의해 $|\Gamma_G(S) - T_0| \ge |S|$이다. 따라서 $|\Gamma_{G_2}(S)| \ge |S|$이고 $G_2$와 $(A - S_0, B - T_0)$은 홀 조건을 만족한다. $S_0 \ne \emptyset$이므로 $|A - S_0| = |A| - |S_0| \le m$이고, 귀납 가정 $H_{|A - S_0|}$에 의해 $A - S_0$을 덮는 $G_2$의 매칭 $M_2$가 있다.

(다) $M = M_1 \cup M_2$라 하자. $M_1$의 변은 $V_1$의, $M_2$의 변은 $V_2$의 부분집합이고 $V_1 \cap V_2 = \emptyset$이므로($S_0 \cap (A - S_0) = \emptyset$, $T_0 \cap (B - T_0) = \emptyset$, $A \cap B = \emptyset$), $M_1$의 변과 $M_2$의 변은 서로소이다. $M_1$, $M_2$가 각각 매칭이므로 $M$의 서로 다른 두 변은 서로소이고, $M \subseteq E$이므로 $M$은 $G$의 매칭이다. $M$은 $S_0 \cup (A - S_0) = A$를 덮는다.

두 경우 모두 $A$를 덮는 매칭이 있으므로 $H_{m + 1}$이 참이다. $|A|$는 $0$ 이상인 정수이므로 (3)이 성립한다.

**(4)의 증명.** $S \subseteq A$에 대하여 $E_S = \{e \in E : e \cap S \ne \emptyset\}$이라 하고, $e \in E_S$에 $e \cap A$의 하나뿐인 원소(이분할의 정의의 (ii))를 대응시키는 함수(재귀 정리의 (1))를 $p : E_S \to S$라 하자($e \cap S \ne \emptyset$이고 $e \cap A$가 원소 하나이므로 그 원소는 $S$에 있다). $s \in S$ 위의 $p$의 섬유는 $s$에 붙은 변 전체의 집합이다. 실제로 $s \in e \in E$이면 $e \in E_S$이고 $e \cap A = \{s\}$이며, 거꾸로 $p(e) = s$이면 $s \in e$이다. 그 섬유는 원소를 $k$개 가지므로 [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 $|E_S| = k|S|$이다. 같은 방법으로 $T \subseteq B$에 대하여 $E_T = \{e \in E : e \cap T \ne \emptyset\}$은 원소를 $k|T|$개 갖는다(이분할의 정의의 (iii)).

다음 사실 (라)를 쓴다: 정수 $x$, $y$에 대하여 $kx \le ky$이면 $x \le y$이다. 그렇지 않다면 (Z5)에 의해 $y < x$이고 (Z1)에 의해 $y + 1 \le x$이므로 (Z3)에 의해 $ky + k \le kx \le ky$가 되어, (Z7)에 의해 $k \le 0$이 되고 $k \ge 1$에 어긋난다((L1)).

$S = A$이면 모든 변이 $A$의 꼭짓점을 하나 가지므로 $E_A = E$이고, 같은 이유로 $E_B = E$이다. 따라서 $k|A| = |E| = k|B|$이고, (라)를 두 번 쓰면 $|A| \le |B|$, $|B| \le |A|$이므로 (L2)에 의해 $|A| = |B|$이다.

$S \subseteq A$, $T = \Gamma_G(S)$라 하자. $e \in E_S$이면 $e = \{s, u\}$, $s \in S$이므로 $u \in T$이고 $e \in E_T$이다. 곧 $E_S \subseteq E_T$이고 유한집합의 부분집합의 1에 의해 $k|S| \le k|T|$이며, (라)에 의해 $|S| \le |T|$이다. 따라서 홀 조건이 성립하고 (3)에 의해 $A$를 덮는 매칭 $M$이 있다. (1)의 (iv)의 $\mu_M : A \to B$는 단사이고 $|A| = |B|$이므로 [[image-of-finite-set|유한집합의 상]]의 2와 유한집합의 부분집합의 2에 의해 $\mu_M(A) = B$이다. 곧 $B$의 모든 꼭짓점도 $M$의 변에 속하고, $V = A \cup B$이므로 $M$은 완전 매칭이다.
:::

## 예시와 반례

:::example[학생 넷과 주제 넷]
$A = \{1, 2, 3, 4\}$를 학생, $B = \{5, 6, 7, 8\}$을 주제로 두고 변을 $\{1, 5\}$, $\{1, 6\}$, $\{2, 5\}$, $\{3, 6\}$, $\{3, 7\}$, $\{4, 7\}$, $\{4, 8\}$로 둡시다. $(A, B)$는 이분할입니다. $\varphi(1) = 6$, $\varphi(2) = 5$, $\varphi(3) = 7$, $\varphi(4) = 8$은 단사이고 $\{a, \varphi(a)\}$가 모두 변이므로 (1)의 (v)에 의해
$$
\{\{1, 6\}, \{2, 5\}, \{3, 7\}, \{4, 8\}\}
$$
은 $A$를 덮는 매칭이고, (2)에 의해 홀 조건이 성립합니다. 예를 들어 $S = \{1, 2\}$이면 $\Gamma_G(S) = \{5, 6\}$으로 원소의 개수가 같아, 이 $S$가 (3)의 증명의 둘째 경우의 $S_0$ 노릇을 합니다.
:::

:::counterexample[주제 둘을 원하는 학생 셋]
$A = \{1, 2, 3, 4\}$, $B = \{5, 6, 7, 8\}$이고 변이 $\{1, 5\}$, $\{1, 6\}$, $\{2, 5\}$, $\{2, 6\}$, $\{3, 5\}$, $\{3, 6\}$, $\{4, 7\}$, $\{4, 8\}$인 그래프에서는 $S = \{1, 2, 3\}$의 이웃 집합이 $\{5, 6\}$이어서 $|\Gamma_G(S)| = 2 < 3 = |S|$입니다. 홀 조건이 깨지므로 (2)에 의해 $A$를 덮는 매칭이 없습니다. $B$의 꼭짓점이 $A$만큼 있고 $A$의 꼭짓점마다 이웃이 둘씩 있어도 그렇습니다.
:::

## 역사와 맥락

Levin 은 이 정리를 Philip Hall 이 1935년에 처음 증명했다고 적고, 무한판은 성만 같은 다른 사람이 증명했다고 적습니다. Levin 은 이 정리를 Hall's Marriage Theorem 이라 부르고, Guichard 는 집합들의 서로 다른 대표에 관한 Hall's Theorem 으로 진술합니다.

## 확인 질문

:::check[이분할 (A, B) 에서 A 의 모든 꼭짓점의 차수가 1 이상이면 A 를 덮는 매칭이 있는가?]
그렇다고 할 수 없습니다. $A = \{1, 2\}$, $B = \{3\}$, 변이 $\{1, 3\}$, $\{2, 3\}$인 그래프에서 $A$의 두 꼭짓점의 차수는 $1$이지만 $|\Gamma_G(A)| = |\{3\}| = 1 < 2$이므로 (2)에 의해 $A$를 덮는 매칭이 없습니다. 두 변이 꼭짓점 $3$을 함께 가지므로 두 변을 다 쓸 수 없습니다.
:::

:::check[$K_{3,3}$에 완전 매칭이 있는가?]
있습니다. [[bipartite-graph|이분 그래프]]의 (5)의 (ii)에 의해 $K_{3,3}$의 모든 꼭짓점의 차수는 $3$이므로 (4)에 의해 완전 매칭이 있습니다. 예를 들어 $\{\{1, 4\}, \{2, 5\}, \{3, 6\}\}$입니다.
:::
