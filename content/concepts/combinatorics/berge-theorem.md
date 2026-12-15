---
title: 베르주의 정리
title_en: Berge's Theorem
aliases: [베르주 정리, 증가 경로 정리, 매칭에 관한 베르주의 정리, Berge's theorem, Berge's lemma, augmenting path theorem]
kind: theorem
field: combinatorics
msc: ["05C70"]
level: undergrad
summary: 그래프의 매칭 M 이 최대 매칭인 것은 정확히 M-증가 경로가 없을 때이다. M-증가 경로가 있으면 그 경로의 변과 M 의 대칭차가 크기가 하나 더 큰 매칭이고, 거꾸로 M 보다 큰 매칭 N 이 있으면 M △ N 의 변만 지나는 M-증가 경로가 있다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, mathematical-induction, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, subset-of-finite-set, sum-over-a-finite-set, counting-by-fibres, prime-number, well-ordering-principle, even-and-odd, order-properties-of-reals, graph, degree-and-handshake-lemma, subgraph, walk-and-path-in-a-graph, components-of-a-graph, bipartite-graph, matching-and-hall-theorem, pendant-path-lemma, maximum-matching-and-augmenting-path]
proof: full
sources:
  - ref: grinberg-introduction-to-graph-theory
    loc: "8.1 Introduction, Remark 8.1.3, p.338 (g.txt:16359–16361); 8.10 Further exercises on matchings, Exercise 8.8, p.367 (g.txt:17740–17754)"
    checked: original
    note: "Exercise 8.8 은 다중그래프의 매칭 M 이 크기가 가장 큰 것은 정확히 M 의 augmenting path 가 없을 때임을 증명하라는 연습문제이고(증명은 싣지 않는다), 힌트는 두 매칭 M, M′ 의 대칭차 (M ∪ M′)∖(M ∩ M′) 에 대해 무엇을 말할 수 있는지 묻는다. (2)와 같은 진술이고, (1)과 (3)의 증명이 대칭차를 쓰는 것은 힌트와 같은 길이다. Remark 8.1.3 은 루프 없는 다중그래프의 매칭을 생성 부분그래프 (V, M) 의 모든 꼭짓점의 차수가 1 이하인 변의 부분집합으로도 말할 수 있다고 적는다. (3)의 증명의 (나)는 이것을 N − M 과 M − N 에 각각 써서 H 의 차수가 2 이하임을 얻는다. 이 책의 Theorem 4.9.6 도 Berge's theorem 이라는 이름이지만, 그것은 단순 유향그래프의 해밀턴 경로의 개수에 관한 다른 정리이다(4.9절, p.136, g.txt:6302)."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "4.5 Matchings, Definition 4.5.1 다음 문단과 Figure 4.5.3, Theorem 4.5.2 (p.85, cgt.txt:4034–4053), Figure 4.5.4 와 Theorem 4.5.2 의 증명 (p.86, cgt.txt:4056–4083)"
    checked: original
    note: "Definition 4.5.1 다음 문단은 alternating chain 위의 M 의 변을 M 에서 빼고 chain 위의 M 밖의 변을 더한 M″ 이 매칭이고 M 보다 변이 하나 많다는 것을 '보이기 어렵지 않다'고만 적는다. (1)이 이것을 증명한다. Figure 4.5.3 의 alternating chain 으로 Figure 4.5.4 의 더 큰 매칭을 만드는 것은 예시 '증가 경로를 따라 완전 매칭을 얻기'와 같은 일이다. Theorem 4.5.2 는 이분 그래프의 매칭 M 에 alternating chain 이 없으면 M 이 maximum matching 이라는 한 방향을 진술하고, 증명은 더 큰 매칭 N 을 잡아 M, N 가운데 하나에만 있는 변의 그래프 G′ 을 만든다. 증명은 G′ 의 꼭짓점마다 붙은 변이 둘 이하이므로 'G′ 은 서로소인 경로와 사이클로 이루어진다'고 적고, N 의 변이 더 많으므로 경로 하나가 N 의 변으로 시작하고 끝난다고 적은 뒤, 그 경로의 첫 꼭짓점에 M 의 변이 붙어 있지 않음을 보인다. 이분성은 증명에 쓰이지 않는다. 이 항목의 (3)은 같은 그래프 H = (V, M △ N) 을 쓰되, 경로와 사이클로의 분해 대신 N − M 의 변이 M − N 의 변보다 많은 연결 성분을 악수 보조정리로 찾고 '매달린 경로 보조정리'의 (5), (6)으로 그 성분이 경로임을 보이며, 이분 그래프가 아닌 그래프에서도 진술한다. 첫 꼭짓점에 M 의 변이 붙어 있지 않다는 논법(붙어 있다면 그 변이 N 에도 있어 N 의 변 둘이 그 꼭짓점에 붙는다)은 (3)의 증명의 마지막 단계와 같다."
  - ref: levin-discrete-mathematics
    loc: "2.7 Matching in Bipartite Graphs, Additional Exercises 3번 (source/exercises/gt-matchings.ptx:165–236)"
    checked: original
    note: "3번은 alternating path 와 augmenting path 를 정의한 뒤, 친구의 partial matching 에서 가장 긴 alternating path 를 찾아 augmenting path 인지 보고 '이것이 더 큰 매칭을 찾는 데 어떻게 도움이 되는지' 묻고, 다른 그래프에서 augmenting path 가 있는지와 주어진 partial matching 이 가장 큰지 묻는다. (1)과 (2)가 이 물음에 답하는 사실이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(교대 경로 정의와 (3)(iv) 대조, E = ∅ 경계, 출처 대조). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변은 [[graph|그래프]]의 것이고, 생성 부분그래프는 [[subgraph|부분그래프]]의 것이며, 경로, 길이, 거꾸로 간 걸음은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이다. 매칭은 [[matching-and-hall-theorem|매칭과 홀의 정리]]의 것이고, 매칭의 크기, 최대 매칭, $V_M$, "$M$이 $v$를 덮는다", $M$-교대 경로, $M$-증가 경로, 대칭차 $X \mathbin{\triangle} Y$는 [[maximum-matching-and-augmenting-path|최대 매칭과 증가 경로]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이고 $M$은 $G$의 매칭이다.

1. (증가 경로로 매칭을 키운다) $p$가 길이 $k$인 $M$-증가 경로이고 $D = \{\{p(i - 1), p(i)\} : 1 \le i \le k\}$가 $p$가 지나는 변 전체의 집합이라 하자. 그러면 $M' = M \mathbin{\triangle} D$는 $G$의 매칭이고
   $$
   \begin{gathered}
   |M'| = |M| + 1, \\
   V_{M'} = V_M \cup \{p(0), p(k)\}
   \end{gathered}
   $$
   이다. $M'$은 $M - D$와 $D - M$의 합집합이고, $D - M$은 홀수인 $i$에 대한 변 $\{p(i - 1), p(i)\}$ 전체의 집합이다.
2. (베르주의 정리) $M$이 $G$의 최대 매칭인 것은 정확히 $M$-증가 경로가 없을 때이다.
3. (더 큰 매칭에서 증가 경로를 얻는다) $N$이 $G$의 매칭이고 $|N| > |M|$이면, 길이 $k$인 $M$-증가 경로 $p$로서 $1 \le i \le k$인 모든 정수 $i$에서 다음을 만족하는 것이 있다: $i$가 홀수이면 $\{p(i - 1), p(i)\} \in N - M$이고, $i$가 짝수이면 $\{p(i - 1), p(i)\} \in M - N$이다. 특히 $p$가 지나는 변은 모두 $M \mathbin{\triangle} N$에 있다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을, 정수끼리의 합과 차가 정수라는 것과 모든 정수가 짝수이거나 홀수이고 둘 다인 정수는 없다는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다. 정수의 순서와 실수의 순서가 같다는 것은 [[order-properties-of-reals]]의 (10)이다.
:::

:::english
Graphs, vertices and edges are as in the entry on graphs; spanning subgraphs are as in the entry on subgraphs; paths, lengths and reverses are as in the entry on walks and paths in a graph. Matchings are as in the entry on matchings and Hall's theorem, and the size of a matching, maximum matchings, $V_M$, "$M$ covers $v$", $M$-alternating paths, $M$-augmenting paths and the symmetric difference $X \mathbin{\triangle} Y$ are as in the entry on maximum matchings and augmenting paths. The number of elements $|A|$ is as in the entry on the uniqueness of the number of elements.

The following hold. Below, $G = (V, E)$ is a graph and $M$ is a matching of $G$.

1. (Augmenting paths enlarge matchings) Let $p$ be an $M$-augmenting path of length $k$ and let $D = \{\{p(i - 1), p(i)\} : 1 \le i \le k\}$ be the set of edges traversed by $p$. Then $M' = M \mathbin{\triangle} D$ is a matching of $G$, and
   $$
   \begin{gathered}
   |M'| = |M| + 1, \\
   V_{M'} = V_M \cup \{p(0), p(k)\}.
   \end{gathered}
   $$
   $M'$ is the union of $M - D$ and $D - M$, and $D - M$ is the set of the edges $\{p(i - 1), p(i)\}$ with $i$ odd.
2. (Berge's theorem) $M$ is a maximum matching of $G$ exactly when there is no $M$-augmenting path.
3. (A larger matching yields an augmenting path) If $N$ is a matching of $G$ and $|N| > |M|$, then there is an $M$-augmenting path $p$ of length $k$ such that for every integer $i$ with $1 \le i \le k$: if $i$ is odd, then $\{p(i - 1), p(i)\} \in N - M$, and if $i$ is even, then $\{p(i - 1), p(i)\} \in M - N$. In particular, every edge traversed by $p$ lies in $M \mathbin{\triangle} N$.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic, (Z5)–(Z7) and (L1)–(L3) of the entry on the well-ordering principle, and the accepted facts that sums and differences of integers are integers and that every integer is even or odd but not both. That the order of the integers agrees with the order of the reals is (10) of the entry on order properties of the reals.
:::

## 직관

(1)은 증가 경로를 따라 짝을 다시 짓는 일입니다. 경로 위의 짝(짝수 번째 변)을 모두 풀고 짝이 아니던 변(홀수 번째 변)으로 짝을 지으면, 경로의 안쪽 꼭짓점은 여전히 짝이 하나씩이고 두 끝은 새로 짝이 생깁니다. 경로 밖의 짝은 그대로입니다. 두 끝이 덮이지 않았다는 조건을 빼면, 끝이 경로 밖의 변으로 이미 짝지어져 있을 때 바꾼 뒤 그 꼭짓점에 짝이 둘이 될 수 있습니다(반례 '끝이 덮인 교대 경로로 바꾸면').

(3)은 그 거꾸로입니다. 더 큰 매칭 $N$이 있으면, $M$과 $N$ 가운데 하나에만 있는 변들을 모아 봅니다. 꼭짓점마다 그런 변은 $M$ 쪽 하나, $N$ 쪽 하나까지만 붙으므로, 모은 변들은 $M$의 변과 $N$의 변이 번갈아 나오는 길과 고리로 나뉩니다. $N$의 변이 더 많으므로 $N$의 변이 더 많은 조각이 있고, 그 조각은 $N$의 변으로 시작해 $N$의 변으로 끝나는 길이어서 $M$-증가 경로가 됩니다. 증명은 "길과 고리로 나뉜다"를 통째로 증명하는 대신, 차수가 $1$인 꼭짓점에서 시작하는 [[pendant-path-lemma|매달린 경로 보조정리]]로 필요한 조각 하나만 경로임을 보입니다.

## 증명

:::idea
(1)은 경로의 변의 번호의 짝홀과 매칭의 정의로 따진다. (3)은 $H = (V, M \mathbin{\triangle} N)$에서 $N - M$의 변이 $M - N$의 변보다 많은 연결 성분을 찾고, 악수 보조정리로 그 안에서 $N$ 쪽 변 하나만 붙은 꼭짓점을 찾은 뒤, 매달린 경로 보조정리로 그 성분이 변이 번갈아 나오는 경로임을 보인다. (2)는 (1)과 (3)을 합친 것이다.
:::

:::hint
(1)에서 $M'$의 두 변이 꼭짓점을 공유한다고 해 봅시다. 하나가 $M - D$에 있고 다른 하나가 $D - M$에 있는 경우, 공유한 꼭짓점이 경로의 끝인지 안쪽인지로 나누어 보십시오. 안쪽 꼭짓점은 경로 위의 $M$의 변에 이미 속합니다.
:::

:::hint
(3)에서 $H$의 연결 성분 $C$마다 $C$에 포함되는 $N - M$의 변의 개수 $a_C$와 $M - N$의 변의 개수 $b_C$를 셉니다. $a_C > b_C$인 $C$가 있습니다. 그런 $C$에서 꼭짓점마다 붙은 $N - M$의 변의 개수를 모두 더하면 $2a_C$입니다.
:::

:::proof
이 증명에서 "걸음의 (n)"은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (n)을, "성분의 (n)"은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (n)을, "앞 항목의 (n)"은 [[maximum-matching-and-augmenting-path|최대 매칭과 증가 경로]]의 (n)을, "합의 (n)"은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (n)을 뜻한다. [[matching-and-hall-theorem|매칭과 홀의 정리]]의 (1)의 (iii)에 의해, 매칭의 변 가운데 한 꼭짓점을 포함하는 것은 많아야 하나이다. 이것을 (가)라 하자.

**(1)의 증명.** 앞 항목의 (3)의 (ii)에 의해 $k$는 홀수이므로 $k = 2r + 1$인 정수 $r \ge 0$이 있다. $1 \le i \le k$에서 $d_i = \{p(i - 1), p(i)\}$로 두면, 걸음의 (4)에 의해 $i$에 $d_i$를 대응시키는 함수는 $\{1, \dots, k\}$에서 $D$로의 전단사이다. $p$가 $M$-교대 경로이므로 $d_i \in M$인 것은 정확히 $i$가 짝수일 때이다. 따라서 $M \cap D$는 짝수 $i$에 대한 $d_i$ 전체의 집합이고, $D - M$은 홀수 $i$에 대한 $d_i$ 전체의 집합이다. $1 \le i \le 2r + 1$인 짝수 $i$는 $1 \le j \le r$인 $j$에 대한 $2j$이고, 홀수 $i$는 $1 \le j \le r + 1$인 $j$에 대한 $2j - 1$이므로, $|M \cap D| = r$이고 $|D - M| = r + 1$이다. 앞 항목의 (4)의 (i)에 의해 $M' = (M - D) \cup (D - M)$이고, 앞 항목의 (4)의 (ii)와 합의 (5)의 (i)을 $M = (M - D) \cup (M \cap D)$에 써서
$$
\begin{aligned}
|M'| &= |M - D| + |D - M| \\
&= (|M| - r) + (r + 1) \\
&= |M| + 1
\end{aligned}
$$
이다.

$M'$이 매칭임을 보이자. $e, e' \in M'$이고 $e \ne e'$이며 $v \in e \cap e'$이라 하자.

- $e, e' \in M - D$이면 둘 다 $M$의 서로 다른 변이므로 $M$이 매칭이라는 것에 어긋난다.
- $e, e' \in D - M$이면 $e = d_i$, $e' = d_j$인 홀수 $i$, $j$가 있고, $i \ne j$이므로 필요하면 바꾸어 $i < j$라 해도 된다. $j - i$는 $0$이 아닌 짝수이므로 $j \ge i + 2$이다. 그러면 $i - 1 < i < j - 1 < j$이고 $p$는 단사이므로 $d_i$와 $d_j$는 공통인 꼭짓점이 없다. 어긋난다.
- 하나가 $M - D$에 있고 다른 하나가 $D - M$에 있으면, 바꾸어 $e \in M - D$, $e' = d_j$($j$는 홀수)라 해도 된다. $v \in d_j$이므로 $v = p(t)$인 $t \in \{j - 1, j\}$가 있다. $t = 0$이나 $t = k$이면 $M$이 $p(t)$를 덮지 않는데 $v \in e \in M$이므로 어긋난다. $1 \le t \le k - 1$이면, $t = j - 1$일 때 $t$는 짝수이고 $d_t \in M$이며, $t = j$일 때 $t + 1$은 짝수이고 $t + 1 \le k$이므로 $d_{t + 1} \in M$이다. 어느 쪽이든 $v$를 포함하는 $f \in M \cap D$가 있고, (가)에 의해 $e = f \in D$인데 이것은 $e \in M - D$에 어긋난다.

따라서 $M'$은 매칭이다.

$V_{M'} = V_M \cup \{p(0), p(k)\}$임을 보이자. $v \in V_{M'}$이고 $v \in e \in M'$이라 하자. $e \in M - D$이면 $v \in V_M$이다. $e = d_j \in D - M$이면 $v = p(t)$($t \in \{j - 1, j\}$)이고, $t = 0$이나 $t = k$이면 $v \in \{p(0), p(k)\}$이며, $1 \le t \le k - 1$이면 앞 항목의 (3)의 (ii)에 의해 $v \in V_M$이다. 거꾸로 $1$과 $k$는 홀수이므로 $p(0) \in d_1 \in M'$, $p(k) \in d_k \in M'$이다. $v \in V_M$이고 $v \in f \in M$이라 하자. $f \notin D$이면 $f \in M - D \subseteq M'$이다. $f \in D$이면 $f = d_i$인 짝수 $i$가 있고, $2 \le i \le k - 1$이다. $v = p(i - 1)$이면 $v \in d_{i - 1}$이고 $i - 1$은 홀수이며 $1 \le i - 1$이다. $v = p(i)$이면 $v \in d_{i + 1}$이고 $i + 1$은 홀수이며 $i + 1 \le k$이다. 어느 쪽이든 $v$는 $D - M \subseteq M'$의 변에 속한다. 따라서 $V_{M'} = V_M \cup \{p(0), p(k)\}$이다.

**(3)의 증명.** $F = M \mathbin{\triangle} N$으로 두자. $F \subseteq E$이므로 [[subgraph|부분그래프]]의 (5)의 (i)에 의해 $H = (V, F)$는 $G$의 생성 부분그래프이다. 앞 항목의 (4)의 (i)에 의해 $F$는 서로소인 두 집합 $N - M$과 $M - N$의 합집합이다.

(나) $H$의 모든 꼭짓점의 차수는 $2$ 이하이다. $u \in V$에 붙은 $H$의 변의 집합은 $\{e \in N - M : u \in e\}$와 $\{e \in M - N : u \in e\}$의 서로소인 합집합이고, (가)에 의해 두 집합은 원소를 많아야 $1$개 갖는다. 합의 (5)의 (i)에 의해 $\deg_H(u) \le 1 + 1 = 2$이다.

$C \in \mathcal{C}_H$마다
$$
\begin{aligned}
F_N^C &= \{e \in N - M : e \subseteq C\}, \\
F_M^C &= \{e \in M - N : e \subseteq C\}
\end{aligned}
$$
로 두고 $a_C = |F_N^C|$, $b_C = |F_M^C|$라 하자. 성분의 (3)의 (ii)에 의해 $e \in N - M \subseteq F$마다 $e \subseteq C$인 $C \in \mathcal{C}_H$가 하나뿐이다. $e$에 그 $C$를 대응시키는 함수 $N - M \to \mathcal{C}_H$의 $C$ 위의 섬유는 $F_N^C$이므로, [[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해 $|N - M| = \sum_{C \in \mathcal{C}_H} a_C$이다. 같은 까닭으로 $|M - N| = \sum_{C \in \mathcal{C}_H} b_C$이다. 한편 합의 (5)의 (i)에 의해 $|N| = |N \cap M| + |N - M|$, $|M| = |M \cap N| + |M - N|$이므로 $|N| > |M|$에서 $|N - M| > |M - N|$이다. 모든 $C$에서 $a_C \le b_C$라면 합의 (4)의 (ii)에 의해 $|N - M| \le |M - N|$이 되어 어긋나므로, $a_C > b_C$인 $C \in \mathcal{C}_H$가 있다. 이 $C$를 고정한다.

(다) $N$ 쪽 변 하나만 붙은 꼭짓점. $C$는 공집합이 아니고 $F_N^C$, $F_M^C$의 원소는 $C$의 부분집합이므로, 부분그래프의 (1)에 의해 $H_N = (C, F_N^C)$와 $H_M = (C, F_M^C)$는 그래프이다. [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (2)에 의해
$$
\begin{aligned}
\sum_{v \in C} \deg_{H_N}(v) &= 2a_C, \\
\sum_{v \in C} \deg_{H_M}(v) &= 2b_C
\end{aligned}
$$
이다. 모든 $v \in C$에서 $\deg_{H_N}(v) \le \deg_{H_M}(v)$라면 합의 (4)의 (ii)에 의해 $2a_C \le 2b_C$, 곧 $a_C \le b_C$가 되어 어긋나므로, $\deg_{H_N}(v) > \deg_{H_M}(v)$인 $v \in C$가 있다. $\deg_{H_N}(v)$는 $v$를 포함하는 $F_N^C \subseteq N$의 변의 개수이므로 (가)에 의해 $1$ 이하이고, $\deg_{H_M}(v) \ge 0$이다. 따라서 $\deg_{H_N}(v) = 1$, $\deg_{H_M}(v) = 0$이다.

$v$에 붙은 $H$의 변 $e$는 $C$에 포함된다. 실제로 $e = \{v, u\}$이면 $u \in \Gamma_H(v) \subseteq [v]_H = C$이다(성분의 (2), (3)의 (i)). 따라서 $v$에 붙은 $H$의 변은 $v$를 포함하는 $F_N^C$의 변과 $F_M^C$의 변이고, 각각 $1$개와 $0$개이므로 $\deg_H(v) = 1$이다. $v$에 붙은 $H$의 하나뿐인 변은 $N - M$에 있다.

(라) $C$는 경로이다. (나)에 의해 $[v]_H = C$의 모든 꼭짓점의 $H$에서의 차수는 $2$ 이하이다. [[pendant-path-lemma|매달린 경로 보조정리]]의 (1), (6)을 $H$와 $x = v$에 쓰면, $v$에서 시작하는 $H$의 매달린 경로 $p$가 있고, 그 길이를 $m$이라 하면 그 보조정리의 (5)가 성립한다. 매달린 경로의 정의에 의해 $m \ge 1$이고, $[v]_H = C$이므로 그 (5)에 의해 $C = \{p(0), \dots, p(m)\}$이며, $1 \le t \le m$에서 $d_t = \{p(t - 1), p(t)\}$로 두면 $C$에 포함되는 $H$의 변은 정확히 $d_1, \dots, d_m$이고, $\deg_H(p(m)) = 1$이다. 걸음의 (4)에 의해 $t$에 $d_t$를 대응시키는 함수는 단사이다.

(마) 변이 번갈아 나온다. $1 \le t \le m$인 정수 $t$에서 $d_t \in N - M$인 것은 정확히 $t$가 홀수일 때임을 $t$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보이자. $d_1$은 $v = p(0)$에 붙은 $H$의 변이므로 (다)에 의해 $d_1 \in N - M$이다. $1 \le t \le m - 1$이라 하자. $d_t$와 $d_{t + 1}$은 $p(t)$를 포함하는 서로 다른 $F$의 변이므로, (가)에 의해 둘 다 $N - M \subseteq N$에 있을 수도, 둘 다 $M - N \subseteq M$에 있을 수도 없다. 따라서 $d_t \in N - M$이면 $d_{t + 1} \in M - N$이고, $d_t \in M - N$이면 $d_{t + 1} \in N - M$이다. $t$와 $t + 1$의 짝홀은 다르므로 귀납이 끝난다. 그러므로 $F_N^C$는 홀수 $t$에 대한 $d_t$ 전체의 집합이고, $F_M^C$는 짝수 $t$에 대한 $d_t$ 전체의 집합이다.

(바) $m$은 홀수이다. $m$이 짝수라면 $m = 2r$인 정수 $r$이 있고, $1 \le t \le 2r$인 홀수 $t$는 $1 \le j \le r$인 $j$에 대한 $2j - 1$, 짝수 $t$는 $2j$이므로 $a_C = r = b_C$가 되어 $a_C > b_C$에 어긋난다.

(사) $p$는 $M$-증가 경로이다. $p$는 $H$의 경로이므로 걸음의 (5)의 (i)에 의해 $G$의 길이 $m$인 경로이다. $1 \le t \le m$에서 $d_t \in F$는 $M \cap N$에 있지 않으므로, $d_t \in M$인 것은 정확히 $d_t \in M - N$일 때, 곧 (마)에 의해 $t$가 짝수일 때이다. 따라서 $p$는 $M$-교대 경로이고 $m \ge 1$이다. 두 끝 $w \in \{p(0), p(m)\}$에서, $w$에 붙은 $H$의 변은 하나뿐이고 그것은 $d_1$이나 $d_m$이며, $1$과 $m$이 홀수이므로 (마)에 의해 $N - M$에 있다. $M$이 $w$를 덮는다고 하고 $w \in f \in M$이라 하자. $f \in M - N$이면 $f$는 $w$에 붙은 $H$의 변이므로 $N - M$에 있어야 하는데 어긋난다. $f \in M \cap N$이면 $f$와 $w$에 붙은 $H$의 변은 $w$를 포함하는 서로 다른 $N$의 변이므로 (가)에 어긋난다. 따라서 $M$은 $p(0)$도 $p(m)$도 덮지 않고, $p$는 $M$-증가 경로이다. (마)에 의해 $p$의 홀수 번째 변은 $N - M$에, 짝수 번째 변은 $M - N$에 있다.

**(2)의 증명.** $M$이 최대 매칭이고 $M$-증가 경로 $p$가 있다면, (1)의 $M'$은 $|M'| = |M| + 1 > |M|$인 매칭이므로 최대 매칭의 정의에 어긋난다. 거꾸로 $M$-증가 경로가 없다고 하자. $M$이 최대 매칭이 아니라면 $|N| \le |M|$이 아닌 매칭 $N$이 있고, (Z5)에 의해 $|N| > |M|$이다. 그러면 (3)에 의해 $M$-증가 경로가 있어 어긋난다. 따라서 $M$은 최대 매칭이다.
:::

## 예시와 반례

:::example[증가 경로를 따라 완전 매칭을 얻기]
$V = \{1, 2, 3, 4, 5, 6\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 5\}$, $\{5, 6\}$, $\{2, 5\}$인 그래프와 매칭 $M = \{\{2, 3\}, \{4, 5\}\}$를 봅시다. $V_M = \{2, 3, 4, 5\}$이고, 경로 $1, 2, 3, 4, 5, 6$은 둘째와 넷째 변만 $M$에 있고 두 끝 $1$, $6$이 덮이지 않으므로 $M$-증가 경로입니다. (1)의 $M'$은
$$
\begin{aligned}
M' &= M \mathbin{\triangle} D \\
&= \{\{1, 2\}, \{3, 4\}, \{5, 6\}\}
\end{aligned}
$$
이고, $|M'| = 3$이며 $V_{M'} = V$이므로 완전 매칭입니다. 이제 $M'$이 덮지 않는 꼭짓점이 없으므로 $M'$-증가 경로가 없고, (2)에 의해 $M'$은 최대 매칭입니다. 변 $\{2, 5\}$는 $M$에도 $M'$에도 쓰이지 않습니다.
:::

:::example[대칭차에서 증가 경로를 찾기]
$V = \{1, \dots, 8\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{1, 4\}$, $\{5, 6\}$, $\{6, 7\}$, $\{7, 8\}$인 그래프에서 $M = \{\{1, 2\}, \{3, 4\}, \{6, 7\}\}$, $N = \{\{2, 3\}, \{1, 4\}, \{5, 6\}, \{7, 8\}\}$이라 합시다. $M \cap N = \emptyset$이므로 $H = (V, M \mathbin{\triangle} N)$은 $G$ 자신이고, 연결 성분은 $\{1, 2, 3, 4\}$와 $\{5, 6, 7, 8\}$입니다. 첫째 성분에서는 $a_C = b_C = 2$이고, 둘째 성분에서는 $a_C = 2 > 1 = b_C$입니다. 둘째 성분에서 $N$의 변 하나만 붙은 꼭짓점은 $5$와 $8$이고, $5$에서 시작하는 매달린 경로 $5, 6, 7, 8$이 (3)이 주는 $M$-증가 경로입니다. 첫째 성분은 $M$의 변과 $N$의 변이 번갈아 나오는 고리이고 두 매칭의 변의 개수가 같으므로, 증명의 $a_C > b_C$인 성분으로 고르지 않습니다.
:::

:::counterexample[끝이 덮인 교대 경로로 바꾸면]
$V = \{1, 2, 3, 4, 5\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 5\}$인 그래프와 $M = \{\{2, 3\}, \{4, 5\}\}$에서 경로 $1, 2, 3, 4$는 길이가 홀수인 $M$-교대 경로이지만 끝 $4$를 $M$이 덮습니다. 이 경로의 변의 집합 $D$로 $M \mathbin{\triangle} D = \{\{1, 2\}, \{3, 4\}, \{4, 5\}\}$를 만들면 $\{3, 4\}$와 $\{4, 5\}$가 꼭짓점 $4$를 공유하므로 매칭이 아닙니다. (1)에서 두 끝이 덮이지 않는다는 조건은 빼면 결론이 깨질 수 있습니다.
:::

## 확인 질문

:::check[꼭짓점이 $5$개인 사이클 $1, 2, 3, 4, 5, 1$에서 $M = \{\{1, 2\}, \{3, 4\}\}$의 증가 경로가 있는가?]
$M$이 덮지 않는 꼭짓점은 $5$ 하나뿐입니다. $M$-증가 경로의 두 끝은 서로 다른 꼭짓점이고(길이가 $1$ 이상인 경로는 단사) 둘 다 덮이지 않아야 하므로 그런 경로는 없습니다. (2)에 의해 $M$은 최대 매칭이고, 이것은 [[maximum-matching-and-augmenting-path|최대 매칭과 증가 경로]]의 (2)에서 $2|N| \le 5$이므로 크기가 $3$인 매칭이 없다는 것과 맞습니다. 이 그래프는 이분 그래프가 아니지만 (2)는 그래프마다 성립합니다.
:::

:::check[(1)에서 $M$이 덮는 꼭짓점이 $M'$에서 덮이지 않게 되는 일이 있는가?]
없습니다. (1)에 의해 $V_{M'} = V_M \cup \{p(0), p(k)\}$이므로 $V_M \subseteq V_{M'}$입니다. 경로의 안쪽 꼭짓점은 짝이 바뀌지만 여전히 덮이고, 경로 밖의 꼭짓점의 짝은 그대로입니다. 그래서 증가 경로로 매칭을 키워 가면 한 번 덮인 꼭짓점은 계속 덮입니다.
:::
