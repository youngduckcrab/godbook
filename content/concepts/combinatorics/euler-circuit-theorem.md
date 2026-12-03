---
title: 오일러 회로 정리
title_en: Euler Circuit Theorem
aliases: [트레일, 닫힌 트레일, 오일러 트레일, 오일러 회로, 오일러 정리 (그래프), trail, closed trail, Euler trail, Euler circuit, Euler tour]
kind: theorem
field: combinatorics
msc: ["05C45"]
level: undergrad
summary: 같은 변을 두 번 지나지 않는 걸음을 트레일이라 하고, 모든 변을 지나는 트레일을 오일러 트레일, 시작점과 끝점이 같은 오일러 트레일을 오일러 회로라 한다. 그래프에 오일러 회로가 있는 것은 정확히 모든 꼭짓점의 차수가 짝수이고 차수가 1 이상인 꼭짓점들이 서로 이어져 있을 때이고, a 에서 b 로 가는 오일러 트레일(a ≠ b)이 있는 것은 정확히 차수가 홀수인 꼭짓점이 a 와 b 뿐이고 같은 연결 조건이 성립할 때이다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, function-composition, composition-preserves-injectivity-and-surjectivity, mathematical-induction, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, prime-number, well-ordering-principle, even-and-odd, graph, degree-and-handshake-lemma, subgraph, walk-and-path-in-a-graph, components-of-a-graph]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.2 Euler Circuits and Walks, Definition 5.2.1 (pp.97–98), Theorem 5.2.2 와 그 증명 (pp.98–99), Theorem 5.2.3 과 그 증명 (pp.99–100), Exercises 5.2 (p.100); 5.2절 첫머리 (pp.96–97)"
    checked: original
    note: "출처는 그래프에 고리와 다중변을 허락하고(5.1절), 걸음(walk)을 꼭짓점과 변을 번갈아 쓴 열로, 시작과 끝이 같은 걸음을 closed walk 또는 circuit 으로 정의한다(Definition 5.2.1). 변을 두 번 쓰지 않는 걸음에 따로 이름을 붙이지 않는다. Theorem 5.2.2 는 연결 그래프 G 에 Euler circuit 이 있는 것이 정확히 모든 차수가 짝수일 때라고 진술하고, 필요성은 정리 앞의 설명(p.98)으로, 충분성은 변의 개수에 대한 귀납으로 증명한다. 그 증명은 한 꼭짓점에서 쓰지 않은 변을 따라 걸으면 '시작점에 돌아와 그 변을 다 쓸 때까지 언제나 떠날 수 있다'고 적고(p.98), 그 닫힌 걸음의 변을 지운 그래프의 연결 부분그래프 G₁, …, G_k 의 Euler circuit 을 끼워 넣는다(pp.98–99). 이 사이트는 다른 길을 썼다. 가장 긴 트레일을 잡고((4)의 증명), 끝점의 변이 모두 쓰였다는 것과 (2)의 홀짝으로 그것이 닫혀 있음을 보인 뒤, 시작점을 옮겨((3)) 늘일 수 없다는 것으로 모든 변을 지난다는 것을 보인다. 출처의 정리 앞 설명은 '차수가 0 인 꼭짓점이 없으면 그래프는 연결이어야 한다'고 적는다(p.98). 이 사이트의 (4)는 연결 대신 '차수가 1 이상인 꼭짓점들이 서로 이어져 있다'를 조건으로 두어 차수 0 인 꼭짓점이 있는 그래프도 다룬다. Theorem 5.2.3 은 연결 그래프에 Euler walk(모든 변을 쓰지만 Euler circuit 이 아닌 걸음, p.99)가 있는 것이 정확히 차수가 홀수인 꼭짓점이 둘일 때라고 진술하고, 두 홀수 꼭짓점 v, w 를 잇는 새 변을 더해 Theorem 5.2.2 로 돌린다. v 와 w 가 이미 인접하면 이렇게 더한 그래프는 다중변을 가져 이 사이트의 그래프가 아니다. 이 사이트의 (5)는 새 변을 더하지 않고, 가장 긴 트레일과 (4)를 연결 성분 하나에 써서 얻은 오일러 회로를 끼워 넣는 길로 증명한다. Exercises 5.2 의 2번은 어떤 K_n 에 Euler circuit 과 Euler walk 가 있는지 묻는다."
  - ref: levin-discrete-mathematics
    loc: "2.4 Euler Trails and Circuits, 소절 Section Preview, source/sec_gt-paths.ptx:75–116; 소절 Conditions for Euler Trails, source/sec_gt-paths.ptx:406–470 (묶음 글 'Euler Trails and Circuits' 445–466); 소절 Section Preview 의 미리보기 활동, source/sec_gt-paths.ptx:130–403; 2.4 Practice Problems 의 1–4번(인쇄판 문제 source/practice/gt-paths.ptx:10–26, 31–92, 97–166, 171–187); 2.4 Additional Exercises 1, 2, 3번 (source/exercises/gt-paths.ptx:5–147), 4, 5번 (149–168), 8번 (197–228), 10번 (266–391); 2.1 Problems and Definitions, 용어집 Graph Theory Definitions 의 Euler trail, Euler circuit (source/sec_gt-intro.ptx:1522–1547)과 Walk (1644–1664), 미리보기 source/sec_gt-intro.ptx:36–103"
    checked: original
    note: "출처 75–95 는 걸음을 꼭짓점의 열로 정의하고, 모든 변을 정확히 한 번 지나는 걸음을 Euler trail, 그 가운데 시작과 끝이 같은 것을 Euler circuit 이라 한다. 용어집 Walk(1661–1663)는 변을 되풀이하지 않는 걸음을 trail 이라 한다. 이 사이트의 트레일은 이 뜻이고, 출처의 Euler trail 처럼 시작과 끝이 같은 것을 막지 않는다. 출처 92–95 는 '그래프가 연결이 아니면 그런 trail 이나 circuit 을 찾을 희망이 없다'고 적고 이 절의 그래프를 모두 연결로 가정한다. 그러나 차수가 0 인 꼭짓점을 더한 그래프는 연결이 아니어도 오일러 회로를 가질 수 있다(예시 '삼각형과 떨어진 꼭짓점 하나'). 묶음 글 'Euler Trails and Circuits'(번호 없음, 445–466)는 'Euler circuit 이 있는 것은 정확히 모든 꼭짓점의 차수가 짝수일 때', 'Euler trail 이 있는 것은 정확히 차수가 홀수인 꼭짓점이 많아야 둘일 때'라고 적고, 앞의 문장 442 는 그 증명이 '조금 까다롭다'(a little tricky)고 하고, 빠진 변으로 회로를 끼워 넣는다는 생각을 적는다. 이 사이트의 (4), (6)은 이것을 연결 대신 위의 조건으로 진술한 것이다. 434–438 의 설명(홀수 차수인 꼭짓점에서 시작하지 않으면 거기서 막힌다)은 (2)와 같은 내용이다. Additional Exercises 2번은 K_4, K_5, K_{5,7}, K_{2,7}, C_7, P_7 의 Euler trail 과 circuit 을, 4번은 K_n 의 Euler circuit 을, 5번은 K_{m,n} 의 Euler trail 과 circuit 을 묻는다. 1번(아홉 주의 경계를 한 번씩 건너는 여행), 3번(집의 문을 한 번씩 지나는 길), 10번(도미노 줄)은 Euler trail 의 판정을 쓰는 문제이고, 8번은 쾨니히스베르크에 다리를 더해 모든 다리를 한 번씩 건너게 하는 문제이다. 미리보기 활동과 Practice Problems 1–3번은 주어진 그래프에서 Euler trail 과 circuit 을 찾거나 있는지 판정하게 하고, 4번은 변 하나를 더해 Euler trail 이 생기게 하라고 한다. Practice Problems 2번의 풀이는 (a)의 그래프(삼각형과, 그와 떨어진 다른 부분)가 모든 차수가 짝수이지만 연결이 아니어서 Euler circuit 이 없다고 적는다. 반례 '서로 떨어진 두 삼각형'은 이와 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(고립점이 있는 그래프의 오일러 조건, 다중변을 피한 열린 트레일). 자기 검토에서 연결 조건 없던 직관 문장, 출처에 없는 별칭, 근거 빠진 문장 등 9건과 loc 4곳을 고쳤다."
added: 2026-12-02
---

:::statement
그래프, 꼭짓점, 변, 인접, 이웃 집합 $\Gamma_G(v)$는 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, 생성 부분그래프, $G[S]$, $G - F$는 [[subgraph|부분그래프]]의 것이다. $\{0, \dots, k\}$, 걸음, 길이, 시작점과 끝점, 지나는 꼭짓점과 지나는 변, 거꾸로 간 걸음, 이은 걸음, 걸음의 부분은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이고, 이어져 있다, 연결 그래프, $[v]_G$는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이고, 짝수와 홀수는 [[even-and-odd]]의 것이다.

**트레일.** $G = (V, E)$가 그래프이고 $w$가 $G$의 길이 $k$인 걸음이라 하자. $1 \le i \le k$인 정수 $i$에 대하여 변 $\{w(i - 1), w(i)\}$를 $w$의 **$i$번째 변**이라 하고, $w$가 지나는 변 전체의 집합을 $F_w$로 쓴다($F_w$는 이 항목 안에서 쓰는 이름이다). $w$가 **트레일**(trail)인 것은 정확히 $1 \le i < j \le k$인 모든 정수 $i$, $j$에서 $w$의 $i$번째 변과 $j$번째 변이 다를 때, 곧 $i$에 $w$의 $i$번째 변을 대응시키는 함수 $\{1, \dots, k\} \to E$가 단사일 때이다. $w(0) = w(k)$인 트레일을 **닫힌 트레일**(closed trail)이라 한다.

**오일러 트레일과 오일러 회로.** 트레일 $w$가 $G$의 **오일러 트레일**(Euler trail)인 것은 정확히 $F_w = E$일 때, 곧 $w$가 $G$의 모든 변을 지날 때이다. 닫힌 오일러 트레일을 $G$의 **오일러 회로**(Euler circuit)라 한다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이다.

1. (트레일의 기본 성질) $w$가 $G$의 길이 $k$인 걸음이라 하자.
   - (i) $w$가 트레일이면 $F_w$는 원소를 $k$개 갖고 $k \le |E|$이다. 트레일 $w$가 오일러 트레일인 것은 정확히 $k = |E|$일 때이다.
   - (ii) 길이가 $0$이나 $1$인 걸음은 트레일이다. $w$가 트레일이면 $w$를 거꾸로 간 걸음과 $w$의 부분은 트레일이고, $w$를 거꾸로 간 걸음이 지나는 변 전체의 집합은 $F_w$이다.
   - (iii) (늘이기) $w$가 트레일이고 $y \in V$이며 $e = \{w(k), y\}$가 $E$의 원소이지만 $F_w$의 원소가 아니면, $w$와 $w(k)$에서 $y$로 가는 길이 $1$인 걸음을 이은 걸음은 길이 $k + 1$인 트레일이고 그것이 지나는 변 전체의 집합은 $F_w \cup \{e\}$이다.
2. (지나는 변의 차수의 홀짝) $w$가 $G$의 길이 $k$인 트레일이면 $(V, F_w)$는 $G$의 생성 부분그래프이고, $x \in V$에 대하여 $\deg_{(V, F_w)}(x)$가 홀수인 것은 정확히 $w(0) \ne w(k)$이고 $x \in \{w(0), w(k)\}$일 때이다. 특히 $w$가 닫힌 트레일이면 $(V, F_w)$의 모든 꼭짓점의 차수는 짝수이다.
3. (닫힌 트레일의 시작점 옮기기) $w$가 $G$의 길이 $k \ge 1$인 닫힌 트레일이고 $s$가 $0 \le s \le k - 1$인 정수이면, $0 \le i \le k - s$에서 값이 $w(s + i)$이고 $k - s \le i \le k$에서 값이 $w(s + i - k)$인 함수 $r : \{0, \dots, k\} \to V$가 있고(두 범위가 겹치는 $i = k - s$에서 $w(k) = w(0)$), $r$은 $w(s)$에서 시작하는 길이 $k$인 닫힌 트레일이며 $F_r = F_w$이다. 따라서 $w$가 지나는 모든 꼭짓점 $x$에 대하여, $x$에서 시작하고 지나는 변 전체의 집합이 $F_w$인 길이 $k$인 닫힌 트레일이 있다.
4. (오일러 회로 정리) 다음 두 조건은 서로 같다.
   - (i) $G$에 오일러 회로가 있다.
   - (ii) $G$의 모든 꼭짓점의 차수가 짝수이고, 차수가 $1$ 이상인 $G$의 두 꼭짓점은 모두 $G$에서 이어져 있다.

   이때 차수가 $1$ 이상인 모든 꼭짓점 $v$에 대하여 $v$에서 시작하는 오일러 회로가 있다. 특히 $G$가 연결 그래프이면, $G$에 오일러 회로가 있는 것은 정확히 $G$의 모든 꼭짓점의 차수가 짝수일 때이다.
5. (시작점과 끝점이 다른 오일러 트레일) $a$, $b$가 $G$의 서로 다른 두 꼭짓점이라 하자. $G$에 $a$에서 $b$로 가는 오일러 트레일이 있는 것은 정확히 다음 둘이 성립할 때이다: 차수가 홀수인 $G$의 꼭짓점 전체의 집합이 $\{a, b\}$이다; 차수가 $1$ 이상인 $G$의 두 꼭짓점은 모두 $G$에서 이어져 있다. 특히 $G$가 연결 그래프이면, $G$에 $a$에서 $b$로 가는 오일러 트레일이 있는 것은 정확히 차수가 홀수인 꼭짓점이 $a$와 $b$뿐일 때이다.
6. (오일러 트레일이 있을 조건) $G$에 오일러 트레일이 있는 것은 정확히 차수가 $1$ 이상인 $G$의 두 꼭짓점이 모두 $G$에서 이어져 있고 차수가 홀수인 $G$의 꼭짓점이 $0$개이거나 $2$개일 때이다. 차수가 홀수인 꼭짓점은 짝수 개이므로, 이 개수 조건은 그 꼭짓점이 $2$개 이하라는 것과 같다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5), (Z7)과 그 항목의 4(위로 유계인 정수의 집합의 최대 원소)를, 정수끼리의 합과 차가 정수라는 것과 모든 정수가 짝수이거나 홀수이고 둘 다는 아니라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices, edges, adjacency and neighbourhoods $\Gamma_G(v)$ are as in the entry on graphs; the degree $\deg_G(v)$ is as in the entry on degree and the handshake lemma; spanning subgraphs, $G[S]$ and $G - F$ are as in the entry on subgraphs. $\{0, \dots, k\}$, walks, length, start and end, visited vertices and traversed edges, reversed walks, concatenated walks and parts of a walk are as in the entry on walks and paths in a graph; being joined, connected graphs and $[v]_G$ are as in the entry on connected graphs and components. The number of elements $|A|$ is as in the entry on the uniqueness of the number of elements, and even and odd integers are as in the entry on even and odd integers.

**Trails.** Let $G = (V, E)$ be a graph and $w$ a walk of length $k$ in $G$. For an integer $i$ with $1 \le i \le k$ the edge $\{w(i - 1), w(i)\}$ is called the **$i$-th edge** of $w$, and the set of all edges traversed by $w$ is denoted $F_w$ (a name used only in this entry). The walk $w$ is a **trail** exactly when for all integers $i$, $j$ with $1 \le i < j \le k$ the $i$-th and $j$-th edges of $w$ are different, that is, exactly when the function $\{1, \dots, k\} \to E$ sending $i$ to the $i$-th edge of $w$ is injective. A trail with $w(0) = w(k)$ is called a **closed trail**.

**Euler trails and Euler circuits.** A trail $w$ is an **Euler trail** of $G$ exactly when $F_w = E$, that is, exactly when $w$ traverses every edge of $G$. A closed Euler trail is called an **Euler circuit** of $G$.

The following hold. Below, $G = (V, E)$ is a graph.

1. (Basic properties of trails) Let $w$ be a walk of length $k$ in $G$.
   - (i) If $w$ is a trail, then $F_w$ has $k$ elements and $k \le |E|$. A trail $w$ is an Euler trail exactly when $k = |E|$.
   - (ii) Walks of length $0$ or $1$ are trails. If $w$ is a trail, then the reverse of $w$ and every part of $w$ are trails, and the set of edges traversed by the reverse of $w$ is $F_w$.
   - (iii) (Extension) If $w$ is a trail, $y \in V$, and $e = \{w(k), y\}$ is an element of $E$ but not of $F_w$, then the concatenation of $w$ with the walk of length $1$ from $w(k)$ to $y$ is a trail of length $k + 1$, and the set of edges it traverses is $F_w \cup \{e\}$.
2. (Parity of degrees in the traversed edges) If $w$ is a trail of length $k$ in $G$, then $(V, F_w)$ is a spanning subgraph of $G$, and for $x \in V$ the degree $\deg_{(V, F_w)}(x)$ is odd exactly when $w(0) \ne w(k)$ and $x \in \{w(0), w(k)\}$. In particular, if $w$ is a closed trail then every vertex of $(V, F_w)$ has even degree.
3. (Moving the start of a closed trail) If $w$ is a closed trail of length $k \ge 1$ in $G$ and $s$ is an integer with $0 \le s \le k - 1$, then there is a function $r : \{0, \dots, k\} \to V$ whose value is $w(s + i)$ for $0 \le i \le k - s$ and $w(s + i - k)$ for $k - s \le i \le k$ (at $i = k - s$, where the two ranges overlap, $w(k) = w(0)$); $r$ is a closed trail of length $k$ starting at $w(s)$, and $F_r = F_w$. Consequently, for every vertex $x$ visited by $w$ there is a closed trail of length $k$ starting at $x$ whose set of traversed edges is $F_w$.
4. (Euler circuit theorem) The following two conditions are equivalent.
   - (i) $G$ has an Euler circuit.
   - (ii) Every vertex of $G$ has even degree, and any two vertices of $G$ of degree at least $1$ are joined in $G$.

   In this case, for every vertex $v$ of degree at least $1$ there is an Euler circuit starting at $v$. In particular, if $G$ is connected, then $G$ has an Euler circuit exactly when every vertex of $G$ has even degree.
5. (Euler trails with different ends) Let $a$ and $b$ be two different vertices of $G$. $G$ has an Euler trail from $a$ to $b$ exactly when both of the following hold: the set of all vertices of $G$ of odd degree is $\{a, b\}$; any two vertices of $G$ of degree at least $1$ are joined in $G$. In particular, if $G$ is connected, then $G$ has an Euler trail from $a$ to $b$ exactly when $a$ and $b$ are the only vertices of odd degree.
6. (When an Euler trail exists) $G$ has an Euler trail exactly when any two vertices of $G$ of degree at least $1$ are joined in $G$ and the number of vertices of $G$ of odd degree is $0$ or $2$. Since there is an even number of vertices of odd degree, this condition on the number is the same as saying that there are at most $2$ such vertices.

In the proofs we use, for the arithmetic and order of integers, (Z1) of the entry on prime numbers and the arithmetic rules, (Z5), (Z7) and item 4 (a greatest element of a set of integers bounded above) accepted in the statement of the well-ordering principle, and the facts accepted in the entry on even and odd integers that sums and differences of integers are integers and that every integer is even or odd but not both.
:::

## 직관

종이에서 연필을 떼지 않고, 같은 선을 두 번 긋지 않으며 그림의 모든 선을 한 번에 그리는 놀이가 오일러 트레일입니다. 선이 그래프의 변이고, 연필이 지나는 순서가 걸음입니다. "같은 선을 두 번 긋지 않는다"가 트레일의 조건(서로 다른 번호의 변이 다르다)이고, "모든 선을 그린다"가 $F_w = E$이며, 연필을 처음 댄 점에서 끝내면 오일러 회로입니다.

연필이 어떤 점을 지나갈 때마다 그 점에 붙은 선을 들어오는 것 하나, 나가는 것 하나씩 씁니다. 그래서 시작점과 끝점이 아닌 점에서는 쓴 선의 개수가 짝수이고, 시작점과 끝점이 다르면 그 두 점에서만 홀수입니다((2)). 모든 선을 쓴다면 이 개수가 곧 차수이므로, 오일러 회로가 있으려면 모든 차수가 짝수여야 합니다.

거꾸로 모든 차수가 짝수이고 (4)의 (ii)의 연결 조건이 성립하면, 가장 긴 트레일이 이미 모든 변을 지난다는 것이 (4)의 증명입니다. 끝점에 아직 쓰지 않은 변이 있으면 늘일 수 있으므로 끝점의 변은 다 쓰였고, 홀짝 때문에 끝점은 시작점과 같습니다. 그러면 한 바퀴 도는 트레일이므로 어디서 시작해도 같고((3)), 지나는 꼭짓점 어디에든 쓰지 않은 변이 있으면 그 꼭짓점에서 시작하게 옮긴 뒤 늘일 수 있습니다. 차수가 $1$ 이상인 꼭짓점이 서로 이어져 있다는 조건은, 쓰지 않은 변이 남아 있을 때 지나는 꼭짓점 가운데 하나에 쓰지 않은 변이 붙어 있다는 것을 보이는 데 쓰입니다.

조건이 "연결 그래프"가 아니라 "차수가 $1$ 이상인 꼭짓점들이 서로 이어져 있다"인 까닭은 변이 하나도 붙지 않은 꼭짓점은 걸음이 지나지 않아도 되기 때문입니다. 그런 꼭짓점이 있어 그래프가 연결이 아니어도 오일러 회로는 있을 수 있습니다.

## 증명

:::idea
(2)는 트레일의 길이에 대한 귀납법으로, 변을 하나 더할 때 두 끝의 차수의 홀짝이 바뀌는 것을 센다. (4)와 (5)는 길이가 가장 긴 트레일을 잡는다. 끝점의 변은 모두 쓰였으므로 (2)로 끝점의 차수를 알고, 쓰지 않은 변이 남아 있으면 (4)에서는 시작점을 옮겨, (5)에서는 남은 변으로 만든 오일러 회로를 끼워 넣어 더 긴 트레일을 만든다.
:::

:::hint
$w$가 가장 긴 트레일이면 끝점 $w(k)$에 붙은 변은 모두 $F_w$에 있습니다. 그렇지 않으면 (1)의 (iii)으로 늘일 수 있습니다. 그러면 $\deg_G(w(k)) = \deg_{(V, F_w)}(w(k))$입니다.
:::

:::hint
지나는 꼭짓점마다 그 꼭짓점에 붙은 변이 모두 $F_w$에 있다면, 지나는 꼭짓점 전체의 집합은 이웃으로 닫혀 있습니다. [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (4)의 (i)을 쓰십시오.
:::

:::proof
이 증명에서 "걸음의 (n)"은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (n)을, "성분의 (n)"은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (n)을, "부분그래프의 (n)"은 [[subgraph|부분그래프]]의 (n)을, "차수의 (n)"은 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (n)을 뜻한다. 걸음 $w$의 $i$번째 변을 $d^w_i$로 쓰고, $i$에 $d^w_i$를 대응시키는 함수 $\{1, \dots, k\} \to E$를 $w$의 변 함수라 부른다. 정의에 의해 $F_w = \{d^w_i : 1 \le i \le k\}$이고, 걸음의 정의에 의해 $F_w \subseteq E$이다.

**(1)의 증명.** (i) $w$의 변 함수의 상은 $F_w$이다. $w$가 트레일이면 변 함수는 단사이고, [[finite-set]]의 (F2)에 의해 $\{1, \dots, k\}$는 원소를 $k$개 가지므로 [[image-of-finite-set|유한집합의 상]]의 2에 의해 $F_w$는 원소를 $k$개 갖는다. $E$는 유한집합이고([[graph|그래프]]의 (2)의 (iv)) $F_w \subseteq E$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $k \le |E|$이다. $F_w = E$이면 $k = |F_w| = |E|$이다. 거꾸로 $k = |E|$이면 $|F_w| = |E|$이므로 유한집합의 부분집합의 2에 의해 $F_w = E$이다.

(ii) 길이 $0$인 걸음의 변 함수는 공집합 $\{1, \dots, 0\} = \emptyset$([[finite-set]]의 (F1)) 위의 함수이고, 길이 $1$인 걸음의 변 함수는 원소가 $1$ 하나인 집합 위의 함수이므로, 서로 다른 두 번호가 없어 단사이다. $w$를 거꾸로 간 걸음을 $q$라 하면 $q(i) = w(k - i)$이므로 $1 \le i \le k$에서 $d^q_i = \{w(k - i + 1), w(k - i)\} = d^w_{k - i + 1}$이다. $i$에 $k - i + 1$을 대응시키는 함수 $\{1, \dots, k\} \to \{1, \dots, k\}$는 자기 자신이 역함수이므로 전단사이고, $q$의 변 함수는 $w$의 변 함수와 이 함수의 합성이므로 [[composition-preserves-injectivity-and-surjectivity|합성은 단사와 전사를 보존한다]]의 1에 의해 단사이다. 그 상은 $F_w$이다. $w$의 $a$부터 $b$까지의 부분 $p$는 $p(i) = w(a + i)$이므로 $1 \le i \le b - a$에서 $d^p_i = d^w_{a + i}$이고, $i$에 $a + i$를 대응시키는 함수는 (Z7)에 의해 단사이므로 같은 방법으로 $p$의 변 함수는 단사이다.

(iii) 걸음의 (1)의 (iii)에 의해 $w(k)$에서 $y$로 가는 길이 $1$인 걸음이 있고, 걸음의 (2)의 (ii)에 의해 이은 걸음 $u$는 길이 $k + 1$인 걸음이며 $0 \le i \le k$에서 $u(i) = w(i)$, $u(k + 1) = y$이다. 따라서 $1 \le i \le k$에서 $d^u_i = d^w_i$이고 $d^u_{k + 1} = e$이다. $1 \le i < j \le k + 1$이면, $j \le k$일 때 $d^u_i = d^w_i \ne d^w_j = d^u_j$이고, $j = k + 1$일 때 $d^u_i \in F_w$이고 $e \notin F_w$이므로 $d^u_i \ne e$이다. 따라서 $u$는 트레일이고 $F_u = F_w \cup \{e\}$이다.

**(2)의 증명.** $F_w \subseteq E$이므로 부분그래프의 (5)의 (i)에 의해 $(V, F_w)$는 생성 부분그래프이다. 다음 사실 (가)를 쓴다: 정수 $m$에 대하여 $m + 1$이 홀수인 것은 정확히 $m$이 홀수가 아닐 때이다. 실제로 $m = 2c$이면 $m + 1 = 2c + 1$은 홀수이고, $m = 2c + 1$이면 $m + 1 = 2(c + 1)$은 짝수이므로 홀수가 아니다([[even-and-odd]]에서 받아들인 사실).

$k$에 대한 귀납법(시작점 $0$, [[mathematical-induction|수학적 귀납법]])으로 "길이 $k$인 모든 트레일 $w$에 대하여 결론이 성립한다"를 보인다. $k = 0$이면 $F_w = \emptyset$이므로 모든 꼭짓점의 차수는 $0 = 2 \cdot 0$이어서 홀수가 아니고, $w(0) = w(k)$이므로 오른쪽 조건도 거짓이다.

길이 $k$인 트레일에서 결론이 성립한다고 하고 $w$를 길이 $k + 1$인 트레일이라 하자. $s = w(0)$, $t = w(k)$, $t' = w(k + 1)$로 두면 걸음의 (1)의 (iv)에 의해 $t \ne t'$이다. (1)의 (ii)에 의해 $w$의 $0$부터 $k$까지의 부분 $w'$은 길이 $k$인 트레일이고 $F_{w'} = \{d^w_i : 1 \le i \le k\}$이다. $e = d^w_{k + 1} = \{t, t'\}$은 $w$가 트레일이므로 $F_{w'}$에 없고, $F_w = F_{w'} \cup \{e\}$이다. $(V, F_{w'})$은 그래프이고 $e$는 원소를 $2$개 갖는 $V$의 부분집합이므로 $(V, F_w) = (V, F_{w'}) + e$이고, 부분그래프의 (5)의 (iii)에 의해 $x \in e$이면 $\deg_{(V, F_w)}(x) = \deg_{(V, F_{w'})}(x) + 1$, $x \notin e$이면 두 차수가 같다. 귀납 가정에 의해 $\deg_{(V, F_{w'})}(x)$가 홀수인 것은 정확히 $s \ne t$이고 $x \in \{s, t\}$일 때이다. 보일 것은 $\deg_{(V, F_w)}(x)$가 홀수인 것이 정확히 $s \ne t'$이고 $x \in \{s, t'\}$일 때라는 것이다. 세 경우로 나눈다.

- $x \ne t$이고 $x \ne t'$이면 차수가 그대로이므로, $\deg_{(V, F_w)}(x)$가 홀수인 것은 정확히 $x = s$이고 $s \ne t$일 때이다. $x = s$이면 $s = x \ne t$, $s = x \ne t'$이므로 이것과 목표 조건이 모두 참이고, $x \ne s$이면 둘 다 거짓이다.
- $x = t$이면 (가)에 의해 $\deg_{(V, F_w)}(t)$가 홀수인 것은 정확히 $\deg_{(V, F_{w'})}(t)$가 홀수가 아닐 때, 곧 귀납 가정에 의해 $s = t$일 때이다. 목표 조건은 $t \ne t'$이므로 "$t = s$이고 $s \ne t'$"이고, $s = t$이면 $s \ne t'$이므로 이것은 $s = t$와 같다.
- $x = t'$이면 같은 방법으로 $\deg_{(V, F_w)}(t')$가 홀수인 것은 정확히 "$s \ne t$이고 $t' \in \{s, t\}$"가 거짓일 때이다. $t' \ne t$이므로 $t' \in \{s, t\}$는 $t' = s$와 같고, $t' = s$이면 $s \ne t$이다. 따라서 그 조건은 $t' = s$와 같고, 차수가 홀수인 것은 정확히 $s \ne t'$일 때이다. 목표 조건도 $x = t'$이므로 $s \ne t'$이다.

마지막 문장은 $w(0) = w(k)$이면 오른쪽 조건이 거짓이라는 것이다.

**(3)의 증명.** 걸음의 (2)의 (iii)에 의해 $w$의 $s$부터 $k$까지의 부분 $p$는 $w(s)$에서 $w(k) = w(0)$으로 가는 길이 $k - s$인 걸음이고, $0$부터 $s$까지의 부분 $p'$은 $w(0)$에서 $w(s)$로 가는 길이 $s$인 걸음이다. 걸음의 (2)의 (ii)에 의해 둘을 이은 걸음 $r$은 길이 $k$인 걸음이고, $0 \le i \le k - s$에서 $r(i) = p(i) = w(s + i)$, $k - s \le i \le k$에서 $r(i) = p'(i - k + s) = w(s + i - k)$이다. $r(0) = w(s) = r(k)$이다. $1 \le i \le k - s$이면 $d^r_i = d^w_{s + i}$이고, $k - s + 1 \le i \le k$이면 $d^r_i = \{w(s + i - k - 1), w(s + i - k)\} = d^w_{s + i - k}$이다($i - 1 = k - s$이면 $r(i - 1) = w(k) = w(0)$이다). 그러므로 $d^r_i = d^w_{\tau(i)}$이고, 여기서 $\tau(i)$는 $i \le k - s$이면 $s + i \in \{s + 1, \dots, k\}$, $i \ge k - s + 1$이면 $s + i - k \in \{1, \dots, s\}$이다. 두 범위는 서로소이고 각 범위에서 $\tau$는 (Z7)에 의해 단사이므로 $\tau : \{1, \dots, k\} \to \{1, \dots, k\}$는 단사이고, 두 범위의 합집합이 $\{1, \dots, k\}$이므로 전사이다. 따라서 [[composition-preserves-injectivity-and-surjectivity|합성은 단사와 전사를 보존한다]]의 1에 의해 $r$의 변 함수는 단사이고, $F_r = \{d^w_{\tau(i)} : 1 \le i \le k\} = F_w$이다.

마지막 문장: $x = w(j)$, $0 \le j \le k$라 하자. $j \le k - 1$이면 $s = j$로 둔 $r$이 그것이다. $j = k$이면 $x = w(k) = w(0)$이므로 $s = 0$으로 둔 $r$이 그것이다.

**(4), (5)의 증명에 쓰는 사실.** 먼저 다음 넷을 보인다.

(나) 꼭짓점 $x$의 차수가 $1$ 이상인 것은 정확히 $x$에 붙은 변이 있을 때이다. 차수는 $x$에 붙은 변 전체의 집합의 원소의 개수이고, [[finite-set]]의 (F2)에 의해 원소가 $0$개인 집합은 공집합뿐이므로, 그 집합이 공집합이 아닌 것은 정확히 차수가 $0$이 아닐 때이고, (Z5)와 (Z1)에 의해 $0$ 이상인 정수가 $0$이 아닌 것은 정확히 $1$ 이상일 때이다.

(다) $w$가 $G$의 오일러 트레일이면, 차수가 $1$ 이상인 $G$의 두 꼭짓점은 $G$에서 이어져 있다. $x$의 차수가 $1$ 이상이면 (나)에 의해 $x$에 붙은 변 $e$가 있고, $e \in E = F_w$이므로 어떤 $i$에서 $e = d^w_i$이다. 따라서 $x = w(j)$인 $j \in \{i - 1, i\}$가 있고, 걸음의 (2)의 (iii)에 의해 $w$의 $0$부터 $j$까지의 부분은 $w(0)$에서 $x$로 가는 걸음이다. 곧 차수가 $1$ 이상인 꼭짓점은 모두 $w(0)$과 이어져 있고, 성분의 (1)(이음 관계는 동치관계이다)에 의해 그런 두 꼭짓점은 서로 이어져 있다.

(라) 길이가 가장 긴 트레일이 있다. $G$의 트레일의 길이가 될 수 있는 정수 전체의 집합을 $L$이라 하자. $V \ne \emptyset$이므로 걸음의 (1)의 (ii)와 (1)의 (ii)에 의해 $0 \in L$이고, (1)의 (i)에 의해 $L$은 $|E|$로 위로 유계이다. [[well-ordering-principle|정렬 원리]]의 4에 의해 $L$의 최대 원소 $k$가 있다. 길이가 $k$인 트레일을 **가장 긴 트레일**이라 부른다. $w$가 가장 긴 트레일이면 $w(k)$에 붙은 $E$의 변은 모두 $F_w$에 있다. 그렇지 않다면 $w(k)$에 붙은 변 $e \notin F_w$가 있고, [[graph|그래프]]의 (2)의 (iii)에 의해 $e = \{w(k), y\}$인 $y$가 있어, (1)의 (iii)에 의해 길이 $k + 1$인 트레일이 생겨 $k$가 최대라는 것에 어긋난다. 그러므로 $w(k)$를 포함하는 $F_w$의 원소 전체의 집합과 $w(k)$를 포함하는 $E$의 원소 전체의 집합이 같고 $\deg_{(V, F_w)}(w(k)) = \deg_G(w(k))$이다. (1)의 (ii)에 의해 $w$를 거꾸로 간 걸음도 지나는 변이 $F_w$인 길이 $k$인 트레일, 곧 가장 긴 트레일이므로, 같은 이유로 $\deg_{(V, F_w)}(w(0)) = \deg_G(w(0))$이다. 또 $k = 0$인 것은 정확히 $E = \emptyset$일 때이다. $E$에 변 $\{u, y\}$가 있으면 걸음의 (1)의 (iii)과 (1)의 (ii)에 의해 길이 $1$인 트레일이 있고, $E = \emptyset$이면 (1)의 (i)에 의해 $k \le 0$이기 때문이다.

(마) $w$가 길이 $k \ge 1$인 트레일이고, 차수가 $1$ 이상인 $G$의 두 꼭짓점이 모두 $G$에서 이어져 있으며, $F_w \ne E$라 하자. 그러면 $w$가 지나는 꼭짓점 $x$와 $\{x, y\} \in E - F_w$인 $y$가 있다. 이렇지 않다고 하고 $S$를 $w$가 지나는 꼭짓점 전체의 집합이라 하자. 그러면 $S$의 꼭짓점에 붙은 변은 모두 $F_w$에 있다. $x \in S$이고 $y \in \Gamma_G(x)$이면 $\{x, y\} \in F_w$이므로 $\{x, y\} = d^w_i$인 $i$가 있고 $y \in \{w(i - 1), w(i)\} \subseteq S$이다. 곧 모든 $x \in S$에서 $\Gamma_G(x) \subseteq S$이고 $S$는 공집합이 아니므로, 성분의 (4)의 (i)에 의해 $[w(0)]_G \subseteq S$이다. 이제 $e \in E$와 $u \in e$를 잡자. $u \in e$이고 $w(0) \in d^w_1$($k \ge 1$)이므로 (나)에 의해 $u$와 $w(0)$의 차수는 $1$ 이상이고, 가정에 의해 $u$와 $w(0)$은 이어져 있어 성분의 (2)에 의해 $u \in [w(0)]_G \subseteq S$이다. 따라서 $u$에 붙은 변 $e$는 $F_w$에 있다. 곧 $E \subseteq F_w$가 되어 $F_w \ne E$에 어긋난다.

**(4)의 증명.** (i)에서 (ii): $w$가 오일러 회로이면 $F_w = E$이므로 $(V, F_w) = G$이고, (2)에 의해 모든 꼭짓점의 차수가 짝수이다. 나머지는 (다)이다.

(ii)에서 (i): (라)의 가장 긴 트레일 $w$를 잡고 그 길이를 $k$라 하자. $w(0) \ne w(k)$라면 (2)에 의해 $\deg_{(V, F_w)}(w(k))$가 홀수인데, (라)에 의해 그것은 $\deg_G(w(k))$와 같아 짝수라는 가정에 어긋난다. 따라서 $w$는 닫힌 트레일이다. $F_w = E$임을 보이자. $k = 0$이면 (라)에 의해 $E = \emptyset = F_w$이다. $k \ge 1$이고 $F_w \ne E$라면 (마)에 의해 $w$가 지나는 꼭짓점 $x$와 $\{x, y\} \in E - F_w$가 있다. (3)에 의해 $x$에서 시작하고 지나는 변이 $F_w$인 길이 $k$인 닫힌 트레일 $c$가 있고, $c(k) = c(0) = x$이므로 (1)의 (iii)에 의해 길이 $k + 1$인 트레일이 생겨 $k$가 최대라는 것에 어긋난다. 따라서 $F_w = E$이고 $w$는 오일러 회로이다.

이때 $v$의 차수가 $1$ 이상이면 (나)에 의해 $v$에 붙은 변이 있고 그것은 $E = F_w$의 원소 $d^w_i$이므로 $v$는 $w$가 지나는 꼭짓점이고, (3)에 의해 $v$에서 시작하고 지나는 변 전체의 집합이 $F_w = E$인 닫힌 트레일, 곧 오일러 회로가 있다. $G$가 연결 그래프이면 모든 두 꼭짓점이 이어져 있으므로 (ii)의 둘째 조건이 성립한다.

**(5)의 증명.** (트레일이 있으면) $w$가 $a$에서 $b$로 가는 오일러 트레일이면 $(V, F_w) = G$이고 $w(0) = a \ne b = w(k)$이므로, (2)에 의해 차수가 홀수인 꼭짓점 전체의 집합은 $\{a, b\}$이다. 연결 조건은 (다)이다.

(조건이 성립하면) (라)의 가장 긴 트레일 $w$를 잡고 그 길이를 $k$라 하자. $a$의 차수는 홀수이므로 $0$이 아니어서 (나)에 의해 $E \ne \emptyset$이고, (라)에 의해 $k \ge 1$이다.

$w$가 닫힌 트레일이라고 하자. 그러면 (4)의 증명의 둘째 문단과 같은 논법이 그대로 성립한다. 곧 $F_w \ne E$라면 (마)와 (3), (1)의 (iii)으로 길이 $k + 1$인 트레일이 생기므로 $F_w = E$이다. 그러면 $(V, F_w) = G$이고 (2)에 의해 $\deg_G(a)$가 짝수가 되어 어긋난다. 따라서 $w(0) \ne w(k)$이다. (2)와 (라)에 의해 $\deg_G(w(0)) = \deg_{(V, F_w)}(w(0))$와 $\deg_G(w(k)) = \deg_{(V, F_w)}(w(k))$는 홀수이므로 $w(0), w(k) \in \{a, b\}$이다. 둘은 다르므로 [[graph|그래프]]의 (1)의 (i)에 의해 $\{w(0), w(k)\}$와 $\{a, b\}$는 원소를 $2$개 갖고, 유한집합의 부분집합의 2에 의해 $\{w(0), w(k)\} = \{a, b\}$이다.

$F_w = E$임을 보이자. 그렇지 않다면 (마)에 의해 $w$가 지나는 꼭짓점 $x = w(j)$($0 \le j \le k$)와 $\{x, y\} \in E - F_w$가 있다. $G' = G - F_w = (V, E - F_w)$라 하자. 부분그래프의 (5)의 (i)에 의해 모든 $v \in V$에서 $\deg_{G'}(v) = \deg_G(v) - \deg_{(V, F_w)}(v)$이다. (2)에 의해 $\deg_{(V, F_w)}(v)$가 홀수인 것은 정확히 $v \in \{w(0), w(k)\} = \{a, b\}$일 때이고, 가정에 의해 $\deg_G(v)$가 홀수인 것도 정확히 그때이다. 두 홀수의 차 $(2c + 1) - (2d + 1) = 2(c - d)$와 두 짝수의 차 $2c - 2d = 2(c - d)$는 짝수이므로 $G'$의 모든 꼭짓점의 차수는 짝수이다. $C = [x]_{G'}$, $H = G'[C]$라 하자. 성분의 (4)의 (ii)에 의해 $H$는 연결 그래프이고, $v \in C$이면 성분의 (2)에 의해 $C = [v]_{G'}$이므로 성분의 (3)의 (i)에 의해 $\deg_H(v) = \deg_{G'}(v)$는 짝수이다. 또 $y \in \Gamma_{G'}(x) \subseteq C$이므로 $\{x, y\}$는 $H$의 변이고 $\deg_H(x) \ge 1$이다. (4)에 의해 $H$에는 $x$에서 시작하는 오일러 회로 $c$가 있고, 그 길이 $m$은 (1)의 (i)에 의해 $H$의 변의 개수이므로 $m \ge 1$이다. 부분그래프의 (2)의 (i), (iv)에 의해 $H$는 $G$의 부분그래프이므로 걸음의 (5)의 (i)에 의해 $c$는 $G$의 걸음이고, 변 함수가 그대로이므로 $G$의 트레일이며, $F_c$는 $H$의 변 집합이므로 $E - F_w$의 부분집합이다.

걸음의 (2)의 (ii), (iii)에 의해 $w$의 $0$부터 $j$까지의 부분, $c$, $w$의 $j$부터 $k$까지의 부분을 차례로 이은 걸음 $u$는 길이 $j + m + (k - j) = k + m$인 걸음이다. 그 변은 $1 \le i \le j$에서 $d^u_i = d^w_i$, $j + 1 \le i \le j + m$에서 $d^u_i = d^c_{i - j}$, $j + m + 1 \le i \le k + m$에서 $d^u_i = d^w_{i - m}$이다. 첫째와 셋째 범위의 변은 $w$의 서로 다른 번호($\{1, \dots, j\}$와 $\{j + 1, \dots, k\}$)의 변이므로 서로 다르고 $F_w$에 있으며, 둘째 범위의 변은 $c$가 트레일이므로 서로 다르고 $E - F_w$에 있다. 따라서 $u$는 길이 $k + m > k$인 트레일이 되어 $k$가 최대라는 것에 어긋난다. 그러므로 $F_w = E$이고 $w$는 $w(0)$에서 $w(k)$로 가는 오일러 트레일이다. $w(0) = a$이면 $w$가, $w(0) = b$이면 (1)의 (ii)에 의해 $w$를 거꾸로 간 걸음이 $a$에서 $b$로 가는 오일러 트레일이다.

마지막 문장은 연결 그래프에서 연결 조건이 저절로 성립한다는 것이다.

**(6)의 증명.** 차수가 홀수인 꼭짓점 전체의 집합을 $O$라 하자. $w$가 오일러 트레일이라 하자. $w$가 닫혀 있으면 오일러 회로이므로 (4)에 의해 $O = \emptyset$, 곧 $|O| = 0$이다. 닫혀 있지 않으면 (5)를 $a = w(0)$, $b = w(k)$에 써서 $O = \{a, b\}$이므로 $|O| = 2$이다. 연결 조건은 (다)이다. 거꾸로 연결 조건이 성립하고 $|O| = 0$이면 $O = \emptyset$이므로 모든 차수가 짝수이고, (4)의 오일러 회로는 오일러 트레일이다. $|O| = 2$이면 [[graph|그래프]]의 (1)의 (ii)에 의해 $O = \{a, b\}$, $a \ne b$로 쓸 수 있고 (5)에 의해 오일러 트레일이 있다.

마지막 문장: 차수의 (3)의 (ii)에 의해 $|O|$는 짝수이다. $|O| \le 2$이면 $|O|$는 $0$, $1$, $2$ 가운데 하나이고((Z1)), $1$은 홀수이므로 짝수가 아니다. 따라서 $|O| \le 2$인 것은 정확히 $|O|$가 $0$이거나 $2$일 때이다.
:::

## 예시와 반례

:::example[집 모양 그래프의 오일러 트레일]
$V = \{1, 2, 3, 4, 5\}$,
$$
\begin{aligned}
E = \{&\{1, 2\}, \{2, 3\}, \{3, 4\}, \\
&\{4, 1\}, \{1, 5\}, \{5, 2\}\}
\end{aligned}
$$
인 그래프는 사각형 $1, 2, 3, 4$ 위에 지붕 $5$를 얹은 모양입니다. 이 그래프를 $G$라 하면 이웃 집합은 $\Gamma_G(1) = \{2, 4, 5\}$, $\Gamma_G(2) = \{1, 3, 5\}$, $\Gamma_G(3) = \{2, 4\}$, $\Gamma_G(4) = \{1, 3\}$, $\Gamma_G(5) = \{1, 2\}$이므로 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 차수는 차례로 $3, 3, 2, 2, 2$이고, 차수가 홀수인 꼭짓점은 $1$과 $2$입니다. $1$은 $2$, $4$, $5$와 인접하고 $3$과는 $1, 2, 3$으로 이어져 있으므로 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (5)에 의해 $G$는 연결 그래프입니다. 이 항목의 (5)에 의해 $1$에서 $2$로 가는 오일러 트레일이 있습니다. 실제로
$$
1,\ 5,\ 2,\ 1,\ 4,\ 3,\ 2
$$
는 변 $\{1, 5\}$, $\{5, 2\}$, $\{2, 1\}$, $\{1, 4\}$, $\{4, 3\}$, $\{3, 2\}$를 한 번씩 지납니다. 차수가 홀수인 꼭짓점이 있으므로 (4)에 의해 오일러 회로는 없습니다.
:::

:::example[삼각형과 떨어진 꼭짓점 하나]
$V = \{1, 2, 3, 4\}$, $E = \{\{1, 2\}, \{2, 3\}, \{3, 1\}\}$인 그래프 $G$에서 $\Gamma_G(4) = \emptyset$이므로 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (4)의 (i)을 $S = \{4\}$에 쓰면 $[4]_G \subseteq \{4\}$이고, 같은 항목의 (2)와 (5)에 의해 $[4]_G = \{4\} \ne V$이어서 $G$는 연결 그래프가 아닙니다. 그래도 차수는 $2, 2, 2, 0$으로 모두 짝수이고, 차수가 $1$ 이상인 꼭짓점 $1$, $2$, $3$은 서로 인접하므로 (4)의 (ii)가 성립합니다. 오일러 회로는 $1, 2, 3, 1$입니다. 차수가 $0$인 꼭짓점 $4$는 지나지 않아도 됩니다.
:::

:::counterexample[서로 떨어진 두 삼각형]
$V = \{1, \dots, 6\}$,
$$
\begin{aligned}
E = \{&\{1, 2\}, \{2, 3\}, \{3, 1\}, \\
&\{4, 5\}, \{5, 6\}, \{6, 4\}\}
\end{aligned}
$$
인 그래프는 모든 꼭짓점의 차수가 $2$로 짝수이지만 오일러 트레일이 없습니다. 이 그래프를 $G$라 하면 $S = \{1, 2, 3\}$에서 $\Gamma_G(1) = \{2, 3\}$, $\Gamma_G(2) = \{1, 3\}$, $\Gamma_G(3) = \{1, 2\}$가 모두 $S$의 부분집합이므로 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (4)의 (i)에 의해 $[1]_G \subseteq \{1, 2, 3\}$이고, 차수가 $2$인 $1$과 $4$는 이어져 있지 않습니다. 따라서 (6)의 연결 조건이 깨집니다. 모든 차수가 짝수라는 것만으로는 오일러 회로가 있다고 할 수 없습니다.
:::

## 역사와 맥락

Guichard 는 그래프 이론의 첫 문제가 1735년의 쾨니히스베르크의 일곱 다리 문제라고 적습니다. 두 섬과 강가를 잇는 일곱 다리를 각각 한 번씩만 건너는 산책이 있느냐는 물음이고, 오일러가 그런 산책이 없음을 보였다고 적습니다. Levin 도 이 문제를 그래프 이론을 낳은 문제로 소개하고, 다리 그림을 꼭짓점 넷과 변 일곱의 그림으로 옮깁니다. 그 그림에는 두 꼭짓점 사이에 변이 둘인 곳이 있어서 두 꼭짓점 사이에 변이 많아야 하나인 이 사이트의 [[graph|그래프]]로는 그릴 수 없습니다. 두 출처는 그 그림의 네 꼭짓점의 차수가 모두 홀수라는 것으로 답합니다.

## 확인 질문

:::check[꼭짓점이 3개이고 변이 없는 그래프에 오일러 회로가 있는가?]
있습니다. $E = \emptyset$이므로 꼭짓점 하나에 머무는 길이 $0$인 걸음 $w$는 (1)의 (ii)에 의해 트레일이고, $w(0) = w(0)$이며 $F_w = \emptyset = E$입니다. 모든 차수가 $0$이고 차수가 $1$ 이상인 꼭짓점이 없으므로 (4)의 (ii)도 성립합니다. 이 그래프가 연결 그래프가 아니어도 그렇습니다.
:::

:::check[$K_3$에서 걸음 1, 2, 3, 1, 2 는 트레일인가?]
아닙니다. 이 걸음의 첫째 변은 $\{1, 2\}$이고 넷째 변도 $\{1, 2\}$이므로, 서로 다른 번호의 변이 같습니다. 이 걸음은 길이가 $4$인데 $K_3$의 변은 $3$개뿐이므로 (1)의 (i)로도 트레일이 아님을 알 수 있습니다.
:::
