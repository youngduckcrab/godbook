---
title: 연결 그래프의 브룩스 정리
title_en: Brooks' Theorem for Connected Graphs
aliases: [연결 그래프의 브룩스 정리, 사이클로 이루어진 그래프, 차수가 작은 꼭짓점이 있는 연결 그래프의 채색수, Brooks' theorem for connected graphs, connected non-regular graph]
kind: theorem
field: combinatorics
msc: ["05C15"]
level: undergrad
summary: 연결 그래프가 최대 차수에 1을 더한 개수의 꼭짓점으로 된 완전그래프와 동형인 부분그래프를 가지면 그 그래프 자신이 완전그래프이고, 최대 차수가 2인 연결 그래프에 사이클이 있으면 그래프가 그 사이클로 이루어진다. 그래서 연결 그래프는 완전그래프도 길이가 홀수인 사이클로 이루어진 그래프도 아니면 최대 차수만큼의 색으로 칠할 수 있고, 차수가 최대 차수보다 작은 꼭짓점이 있는 연결 그래프도 그렇다. 연결 가정은 뺄 수 없다.
requires: [set, subset, set-operations, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, graph, degree-and-handshake-lemma, graph-isomorphism, subgraph, components-of-a-graph, cycle-in-a-graph, graph-coloring, bounds-for-chromatic-number, brooks-theorem]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "2.5 Coloring, 소절 Coloring Vertices 의 최대 차수 문단 source/sec_gt-coloring.ptx:592–602, Theorem 2.5.7 (Brooks' Theorem, 604–614)와 뒤 문단 616–621; 2.5 Additional Exercises 11, 12번 (source/exercises/gt-coloring.ptx:432–440, 442–465)"
    checked: original
    note: "Theorem 2.5.7 은 '모든 그래프 G 는 완전그래프나 홀수 사이클이 아니면 χ(G) ≤ Δ(G)' 라고 진술하고 연결 가정을 적지 않는다. 이 항목의 (3)은 연결 그래프에 대한 그 진술이다. 연결 가정이 없으면 반례 '삼각형에 떨어진 꼭짓점 하나를 더한 그래프'와 확인 질문 '꼭짓점이 둘이고 변이 없는 그래프에서 (3)의 결론은 성립하는가?'의 그래프에서 결론이 성립하지 않는다. 616–620 은 증명을 싣지 않고 특수한 경우를 연습문제로 묻는다고 적는데, Additional Exercises 11번이 연결 그래프에 차수가 Δ(G) 보다 작은 꼭짓점이 있으면 채색수가 Δ(G) 이하임을 증명하라는 문제이고 이 항목의 (4)이다(출처에 풀이는 없다). 12번의 풀이는 알파벳 26 글자를 이웃한 글자끼리 이은 그래프(차수가 1 인 꼭짓점 둘과 차수가 2 인 꼭짓점 24 개)에 Theorem 2.5.7 을 써서 채색수가 2 이하라고 한다. 그 그래프는 연결이고 차수가 1 인 꼭짓점이 있으므로 이 항목의 (4)가 같은 결론을 준다. 정리 앞 문단(592–602)은 K_n 의 채색수가 n 이고 Δ(K_n) = n − 1 이며, 홀수 사이클의 채색수가 3 이고 차수가 모두 2 라고 적는다. 확인 질문 '꼭짓점 다섯인 사이클 그래프와 꼭짓점 여섯인 사이클 그래프의 채색수를 (3)으로 구하면?'의 꼭짓점 다섯인 경우가 그 홀수 사이클의 한 예이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.8 Graph Coloring, 첫 문단 p.118 (cgt.txt:5426–5429), Theorem 5.8.10 의 증명과 뒤 문단 pp.120–121 (cgt.txt:5542–5564), Corollary 5.8.11 과 Theorem 5.8.12 (Brooks’s Theorem), p.121 (cgt.txt:5566–5573)"
    checked: original
    note: "5.8 절 첫 문단은 따로 말하지 않으면 그래프를 연결 그래프로 가정한다고 적는다(5428). Corollary 5.8.11 '정칙이 아니면 χ ≤ Δ' 는 Theorem 5.8.10 의 증명에서 꼭짓점을 v_n 에서의 거리 d(v_i, v_n) 순으로 늘어놓는 탐욕 색칠로 얻는다(5558–5564). 그 증명은 모든 꼭짓점에서 v_n 까지의 거리를 쓰므로 연결을 쓴다. 이 항목의 (4)가 연결 가정 아래의 Corollary 5.8.11 이다(모든 꼭짓점의 차수가 같지는 않다는 것과 차수가 Δ 보다 작은 꼭짓점이 있다는 것은 같은 말이다). 연결 가정을 빼고 읽으면 반례 '완전그래프 K4에 떨어진 꼭짓점 하나를 더한 그래프'에서 성립하지 않는다. Theorem 5.8.12 'G 가 K_n 이나 C_{2n+1} 이 아니면 χ ≤ Δ' 는 같은 연결 가정 아래에서 이 항목의 (3)과 같은 진술이고, 연결 가정을 빼면 반례 '삼각형에 떨어진 꼭짓점 하나를 더한 그래프'에서 성립하지 않는다. Corollary 5.8.11 뒤 문단(5567–5568)은 홀수 길이의 사이클이 Δ = 2, χ = 3 이라고 적는데, 확인 질문 '꼭짓점 다섯인 사이클 그래프와 꼭짓점 여섯인 사이클 그래프의 채색수를 (3)으로 구하면?'의 꼭짓점 다섯인 경우가 그 한 예이다. 출처는 Theorem 5.8.12 를 증명하지 않고 Exercises 5.8 의 5번(p.124)에서 증명의 길을 제시한다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "6.3 The Brooks theorems, Theorem 6.3.2 (Brooks theorem), p.306 (g.txt:14714–14725)"
    checked: original
    note: "Theorem 6.3.2 는 연결이고 고리가 없는 다중그래프가 완전그래프도 길이가 홀수인 사이클도 아니면 최대 차수만큼의 색으로 올바르게 칠할 수 있다고 진술하고 증명은 다른 문헌을 가리킨다. 그래프(다중변이 없다)에 대해 이것은 이 항목의 (3)의 앞 방향이다."
  - ref: cranston-rabern-brooks-theorem
    loc: "번호 없는 서론, Brooks’ Theorem, p.2 (cr.txt:55–56); 1. Greedy coloring, Proof 1 of Brooks’ Theorem 의 첫 경우, p.3 (cr.txt:123–127); 2. Kempe chains, Proof 2 of Brooks’ Theorem 의 Claim 4, p.5 (cr.txt:196–197)"
    checked: original
    note: "출처의 진술은 연결 가정이 없는 'K_{Δ+1} 을 품는다' 꼴이다. Claim 4 의 첫 문장은 v 의 이웃이 서로 모두 인접하면 G = K_{Δ+1} 이라고 적는다. 연결 그래프에서 K_{Δ+1} 과 동형인 부분그래프가 그래프 전체라는 것이 이 항목의 (1)이다. Proof 1 의 첫 경우(123–127)는 연결 그래프 G 에 d(v) < Δ 인 꼭짓점 v 가 있으면 v 까지의 거리가 줄어드는 순서로 탐욕 색칠을 하여 Δ 개의 색으로 칠한다고 적는다. 이 항목의 (4)와 같은 진술이고, Guichard 의 Corollary 5.8.11 의 증명과 같은 길이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(브룩스 보조정리 (2)의 (마)·(사) 통독, 출처 반례 확인). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변, 인접, 이웃 집합 $\Gamma_G(v)$, 완전그래프, $K_n$은 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, 동형사상과 $\cong$은 [[graph-isomorphism|그래프의 동형]]의 것이고, 부분그래프는 [[subgraph|부분그래프]]의 것이다. 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이고, 사이클, 그 길이, 사이클이 지나는 꼭짓점과 변은 [[cycle-in-a-graph|그래프의 사이클]]의 것이며, 채색수 $\chi(G)$는 [[graph-coloring|꼭짓점 색칠과 채색수]]의 것이고, 최대 차수 $\Delta(G)$는 [[bounds-for-chromatic-number|채색수의 어림]]의 것이다. 조건 (ㄱ), (ㄴ)은 [[brooks-theorem|브룩스 정리]]의 것이다.

**사이클로 이루어진 그래프.** $G = (V, E)$가 그래프이고 $w$가 $G$의 사이클일 때, $V$가 $w$가 지나는 꼭짓점 전체의 집합이고 $E$가 $w$가 지나는 변 전체의 집합이면 $G$가 **사이클 $w$로 이루어진다**고 한다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이고 $\Delta = \Delta(G)$이다.

1. (완전그래프를 품는 연결 그래프) $G$가 연결 그래프이고 $K_{\Delta + 1}$과 동형인 부분그래프를 가지면, $G$는 $V$ 위의 완전그래프이고 $|V| = \Delta + 1$이다. 거꾸로 $G$가 $V$ 위의 완전그래프이면 $\Delta = |V| - 1$이고 $G \cong K_{\Delta + 1}$이므로 $G$는 (ㄱ)을 만족한다.
2. (최대 차수가 $2$인 연결 그래프) $G$가 연결 그래프이고 $\Delta = 2$이며 $w$가 $G$의 사이클이면, $G$는 사이클 $w$로 이루어진다. 거꾸로 $G$가 사이클 $w$로 이루어지면 $G$의 모든 꼭짓점의 차수는 $2$이고 $\Delta = 2$이다.
3. (연결 그래프의 브룩스 정리) $G$가 연결 그래프이면, $\chi(G) \le \Delta$인 것은 정확히 $G$가 $V$ 위의 완전그래프가 아니고 길이가 홀수인 사이클로 이루어지지도 않을 때이다. $G$가 $V$ 위의 완전그래프이거나 길이가 홀수인 사이클로 이루어지면 $\chi(G) = \Delta + 1$이다.
4. (차수가 작은 꼭짓점) $G$가 연결 그래프이고 $\deg_G(u) < \Delta$인 꼭짓점 $u$가 있으면 $\chi(G) \le \Delta$이다.

증명에서 정수의 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 (Z6), (L1)–(L3)을 쓴다.
:::

:::english
Graphs, vertices, edges, adjacency, the neighbourhood $\Gamma_G(v)$, complete graphs and $K_n$ are as in the entry on graphs; the degree $\deg_G(v)$ is as in the entry on degree and the handshake lemma; isomorphisms and $\cong$ are as in the entry on graph isomorphism; subgraphs are as in the entry on subgraphs. Connected graphs are as in the entry on connected graphs and components of a graph; cycles, their lengths and the vertices and edges a cycle passes through are as in the entry on cycles in a graph; the chromatic number $\chi(G)$ is as in the entry on vertex coloring and the chromatic number; the maximum degree $\Delta(G)$ is as in the entry on bounds for the chromatic number. Conditions (A) and (B) are those of the entry on Brooks' theorem.

**Graphs consisting of a cycle.** Let $G = (V, E)$ be a graph and $w$ a cycle of $G$. If $V$ is the set of vertices $w$ passes through and $E$ is the set of edges $w$ passes through, we say that $G$ **consists of the cycle $w$**.

The following hold. Below, $G = (V, E)$ is a graph and $\Delta = \Delta(G)$.

1. (Connected graphs containing a complete graph) If $G$ is connected and has a subgraph isomorphic to $K_{\Delta + 1}$, then $G$ is the complete graph on $V$ and $|V| = \Delta + 1$. Conversely, if $G$ is the complete graph on $V$, then $\Delta = |V| - 1$ and $G \cong K_{\Delta + 1}$, so $G$ satisfies (A).
2. (Connected graphs of maximum degree $2$) If $G$ is connected, $\Delta = 2$ and $w$ is a cycle of $G$, then $G$ consists of the cycle $w$. Conversely, if $G$ consists of a cycle $w$, then every vertex of $G$ has degree $2$ and $\Delta = 2$.
3. (Brooks' theorem for connected graphs) If $G$ is connected, then $\chi(G) \le \Delta$ exactly when $G$ is not the complete graph on $V$ and does not consist of a cycle of odd length. If $G$ is the complete graph on $V$ or consists of a cycle of odd length, then $\chi(G) = \Delta + 1$.
4. (A vertex of small degree) If $G$ is connected and has a vertex $u$ with $\deg_G(u) < \Delta$, then $\chi(G) \le \Delta$.

In the proofs we use (Z1) of the entry on prime numbers and the accepted (Z6), (L1)–(L3) of the entry on the well-ordering principle.
:::

## 직관

[[brooks-theorem|브룩스 정리]]의 예외 (ㄱ)과 (ㄴ)은 "품는다"는 말로 되어 있어서, 연결이 아닌 그래프에서는 예외가 된 연결 성분 하나가 그래프 전체의 채색수를 끌어올릴 수 있습니다. 연결 그래프에서는 사정이 단순합니다. $K_{\Delta + 1}$과 동형인 부분그래프의 꼭짓점은 그 안의 이웃만으로 이미 차수 $\Delta$를 다 써서 바깥으로 나가는 변이 없고, 그래서 그 꼭짓점들이 연결 성분 하나, 곧 그래프 전체가 됩니다((1)). 최대 차수가 $2$인 그래프의 사이클도 같은 까닭으로 그래프 전체입니다((2)). 그러므로 연결 그래프의 예외는 "완전그래프 자신"과 "홀수 사이클 자신"이고, 흔히 보는 브룩스 정리의 진술이 됩니다((3)).

(4)는 (3)의 따름입니다. 완전그래프와 사이클로 이루어진 그래프에서는 모든 꼭짓점의 차수가 같으므로, 차수가 $\Delta$보다 작은 꼭짓점이 하나라도 있으면 두 예외가 아닙니다. 연결 가정이 쓰이는 곳은 (1)과 (2)의 "그래프 전체가 된다"는 단계뿐이고, 그 가정을 빼면 (3)과 (4)가 성립하지 않는 그래프가 있습니다(반례 '삼각형에 떨어진 꼭짓점 하나를 더한 그래프').

## 증명

:::idea
(1)과 (2)는 부분그래프의 꼭짓점 집합이 이웃으로 닫혀 있음을 보이고, 연결 그래프에서 이웃으로 닫힌 공집합이 아닌 꼭짓점 집합은 전체라는 것을 쓴다. (3)은 브룩스 정리의 (4)의 조건 (ㄱ), (ㄴ)을 (1), (2)로 바꾸어 읽은 것이고, (4)는 두 예외에서 모든 꼭짓점의 차수가 $\Delta$라는 것으로 (3)에서 나온다.
:::

:::hint
(1)에서 $K_{\Delta + 1}$과 동형인 부분그래프 $H$의 꼭짓점 $x$는 $H$에서 이웃을 $\Delta$개 가집니다. $G$에서의 이웃은 몇 개 이하입니까?
:::

:::proof
이 증명에서 "성분의 (n)"은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (n)을, "부분그래프의 (n)"은 [[subgraph|부분그래프]]의 (n)을, "그래프의 (n)"은 [[graph|그래프]]의 (n)을 뜻한다. [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 모든 꼭짓점 $u$에서 $\deg_G(u) = |\Gamma_G(u)|$이다. $G$가 연결 그래프이고 $W$가 $V$의 공집합이 아닌 부분집합이며 모든 $x \in W$에서 $\Gamma_G(x) \subseteq W$이면 $W = V$이다: $x \in W$를 잡으면 성분의 (4)의 (i)에 의해 $[x]_G \subseteq W$이고, 성분의 (5)에 의해 $[x]_G = V$이기 때문이다. 이것을 (*)라 하자.

**(1)의 증명.** $H = (V_H, E_H)$가 $G$의 부분그래프이고 $H \cong K_{\Delta + 1}$이라 하자. [[graph-isomorphism|그래프의 동형]]의 (6)에 의해 $|V_H| = \Delta + 1$이고 $H$는 $V_H$ 위의 완전그래프이다. $x \in V_H$이면 그래프의 (4)의 (iii)에 의해 $\Gamma_H(x) = V_H - \{x\}$이고, 부분그래프의 (4)의 (i)에 의해 $\Gamma_H(x) \subseteq \Gamma_G(x)$이다. $V_H - \{x\}$는 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 원소를 $\Delta$개 갖고 $|\Gamma_G(x)| \le \Delta$이므로, [[subset-of-finite-set|유한집합의 부분집합]]의 1, 2에 의해 $\Gamma_G(x) = V_H - \{x\} \subseteq V_H$이다. $V_H$는 공집합이 아니므로 (*)에 의해 $V_H = V$이고, 모든 $x \in V$에서 $\Gamma_G(x) = V - \{x\}$이다. 그래프의 (4)의 (iii)에 의해 $G$는 $V$ 위의 완전그래프이고 $|V| = |V_H| = \Delta + 1$이다.

거꾸로 $G$가 $V$ 위의 완전그래프이면 그래프의 (4)의 (iii)에 의해 모든 $x$에서 $\Gamma_G(x) = V - \{x\}$는 원소를 $|V| - 1$개 가지므로 $\Delta = |V| - 1$이다. 그래프의 동형의 (6)에 의해 $G \cong K_{|V|} = K_{\Delta + 1}$이고, 부분그래프의 (2)의 (iii)에 의해 $G$는 $G$ 자신의 부분그래프이므로 (ㄱ)이 성립한다.

**(2)의 증명.** $w$가 길이 $k$인 사이클이라 하고, $W$를 $w$가 지나는 꼭짓점 전체, $F$를 $w$가 지나는 변 전체의 집합이라 하자. [[cycle-in-a-graph|그래프의 사이클]]의 (1)에 의해 $W = \{w(0), \dots, w(k - 1)\}$이고, 변 $\{w(i - 1), w(i)\}$($1 \le i \le k$)는 $W$에 포함된다($w(k) = w(0)$). 사이클의 (2)에 의해 $(V, F)$는 $G$의 생성 부분그래프이고 $x \in W$이면 $\deg_{(V, F)}(x) = 2$이다. 부분그래프의 (4)의 (i)에 의해 $\Gamma_{(V, F)}(x) \subseteq \Gamma_G(x)$이고 $|\Gamma_G(x)| \le \Delta = 2$이므로, 유한집합의 부분집합의 2에 의해 $\Gamma_G(x) = \Gamma_{(V, F)}(x)$이다. $y \in \Gamma_{(V, F)}(x)$이면 $\{x, y\} \in F$는 $W$에 포함되므로 $y \in W$이다. 따라서 모든 $x \in W$에서 $\Gamma_G(x) \subseteq W$이고, (*)에 의해 $W = V$이다. $F \subseteq E$이고, 거꾸로 $e \in E$이면 그래프의 (1)의 (ii)에 의해 $e = \{x, y\}$, $x \ne y$로 쓸 수 있으며 $y \in \Gamma_G(x) = \Gamma_{(V, F)}(x)$이므로 $e \in F$이다. 따라서 $E = F$이고 $G$는 사이클 $w$로 이루어진다.

거꾸로 $G$가 사이클 $w$로 이루어지면 위의 기호로 $W = V$, $F = E$, $(V, F) = G$이고, 사이클의 (2)에 의해 모든 꼭짓점의 차수가 $2$이므로 $\Delta = 2$이다.

**(3)의 증명.** $G$가 연결 그래프라 하자. (1)에 의해 $G$가 (ㄱ)을 만족하는 것은 정확히 $G$가 $V$ 위의 완전그래프일 때이다. $G$가 (ㄴ)을 만족하면 $\Delta = 2$이고 길이가 홀수인 사이클 $w$가 있으므로 (2)에 의해 $G$는 $w$로 이루어진다. 거꾸로 $G$가 길이가 홀수인 사이클 $w$로 이루어지면 (2)에 의해 $\Delta = 2$이고 $w$는 $G$의 길이가 홀수인 사이클이므로 (ㄴ)이 성립한다. 따라서 (ㄱ)도 (ㄴ)도 만족하지 않는 것은 정확히 $G$가 $V$ 위의 완전그래프가 아니고 길이가 홀수인 사이클로 이루어지지도 않을 때이다. 이제 [[brooks-theorem|브룩스 정리]]의 (4)와 (1)에서 (3)이 나온다.

**(4)의 증명.** $G$가 $V$ 위의 완전그래프라면 (1)의 증명에 의해 모든 꼭짓점의 차수가 $|V| - 1 = \Delta$이다. $G$가 사이클로 이루어진다면 (2)에 의해 모든 꼭짓점의 차수가 $2 = \Delta$이다. 어느 쪽이든 $\deg_G(u) < \Delta$와 (L1)에 의해 어긋나므로 $G$는 두 경우가 아니고, (3)에 의해 $\chi(G) \le \Delta$이다.
:::

## 예시와 반례

:::example[완전그래프 K4에 꼭짓점 하나를 매단 그래프]
$V = \{1, 2, 3, 4, 5\}$이고 변이 $\{1, 2, 3, 4\}$의 원소 $2$개인 부분집합 여섯과 $\{1, 5\}$인 그래프 $G$를 봅시다. 차수는 꼭짓점 $1, \dots, 5$에서 차례로 $4, 3, 3, 3, 1$이므로 $\Delta = 4$이고, $G$는 연결 그래프입니다. 꼭짓점 $5$의 차수가 $4$보다 작으므로 (4)에 의해 $\chi(G) \le 4$이고, $\{1, 2, 3, 4\}$의 꼭짓점이 서로 모두 인접하므로 [[bounds-for-chromatic-number|채색수의 어림]]의 (2)에 의해 $\chi(G) = 4$입니다. $G$는 $K_4$를 품지만 $K_{\Delta + 1} = K_5$와 동형인 부분그래프는 갖지 않습니다.
:::

:::counterexample[삼각형에 떨어진 꼭짓점 하나를 더한 그래프]
$V = \{1, 2, 3, 4\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$인 그래프 $G$는 $\Delta = 2$이고 $\chi(G) = 3$입니다. 꼭짓점 $1$과 $4$가 인접하지 않으므로 $V$ 위의 완전그래프가 아니고, 사이클은 꼭짓점 $4$를 지나지 않으므로 $G$는 어느 사이클로도 이루어지지 않습니다. 꼭짓점 $4$의 차수는 $0 < \Delta$입니다. 그런데도 $\chi(G) = 3 > \Delta$이므로, 연결 그래프라는 가정을 빼면 이 그래프에서 (3)과 (4)의 결론이 성립하지 않습니다. $G$는 연결이 아닙니다($[4]_G = \{4\}$). [[brooks-theorem|브룩스 정리]]의 꼴로는 $G$가 (ㄴ)을 만족하는 경우입니다.
:::

:::counterexample[완전그래프 K4에 떨어진 꼭짓점 하나를 더한 그래프]
$V = \{1, 2, 3, 4, 5\}$이고 변이 $\{1, 2, 3, 4\}$의 원소 $2$개인 부분집합 여섯인 그래프 $G$는 $\Delta = 3$이고, 꼭짓점 $5$의 차수가 $0$이어서 모든 꼭짓점의 차수가 같지는 않습니다. 그런데 $\chi(G) = 4 > \Delta$이어서, 연결 가정을 빼면 이 그래프에서 (4)의 결론이 성립하지 않습니다. 브룩스 정리의 꼴로는 $G$가 (ㄱ)을 만족하고, (1)의 결론($G$ 자신이 완전그래프)은 이 그래프에서 성립하지 않습니다.
:::

## 확인 질문

:::check[꼭짓점 다섯인 사이클 그래프와 꼭짓점 여섯인 사이클 그래프의 채색수를 (3)으로 구하면?]
꼭짓점 $n$개인 사이클 그래프는 $V = \{1, \dots, n\}$이고 변이 $\{1, 2\}, \dots, \{n - 1, n\}, \{n, 1\}$인 그래프이고, $1, 2, \dots, n, 1$로 가는 길이 $n$인 사이클로 이루어진 연결 그래프입니다. $n \ge 4$이면 꼭짓점 $1$과 $3$이 인접하지 않으므로 완전그래프가 아닙니다. $n = 5$이면 길이가 홀수인 사이클로 이루어지므로 $\chi = \Delta + 1 = 3$입니다. $n = 6$이면 길이 $6$인 사이클로 이루어지는데, (2)에 의해 이 그래프의 사이클은 모두 그래프 전체를 지나므로 [[cycle-in-a-graph|그래프의 사이클]]의 (1)에 의해 길이가 $6$이고, 길이가 홀수인 사이클로 이루어지지 않습니다. 따라서 $\chi \le \Delta = 2$이고, 변이 있으므로 [[bounds-for-chromatic-number|채색수의 어림]]의 (3)에 의해 $\chi = 2$입니다.
:::

:::check[꼭짓점이 둘이고 변이 없는 그래프에서 (3)의 결론은 성립하는가?]
$\Delta = 0$이고 $\chi = 1$이므로 $\chi \le \Delta$가 아닙니다. 그런데 두 꼭짓점이 인접하지 않으므로 완전그래프가 아니고, 사이클이 없으므로 사이클로 이루어지지도 않습니다. 따라서 (3)의 결론은 성립하지 않고, 이 그래프는 연결이 아닙니다([[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (5)). 브룩스 정리의 꼴로는 꼭짓점 하나가 $K_1 = K_{\Delta + 1}$과 동형인 부분그래프이므로 (ㄱ)을 만족합니다.
:::
