---
title: 이분 그래프의 매칭과 선형계획 쌍대성
title_en: Matchings in Bipartite Graphs and Linear Programming Duality
aliases: [매칭의 선형계획법, 매칭과 꼭짓점 덮개의 쌍대성, 분수 매칭, 쾨니그 정리의 선형계획 증명, fractional matching, fractional vertex cover, LP duality for bipartite matching]
kind: theorem
field: combinatorics
msc: ["05C70", "90C05"]
level: undergrad
summary: 그래프의 결합행렬로 만든 선형계획 문제에서 정수 성분인 가능한 점은 매칭이고, 그 쌍대 문제에서 0 과 1 로 된 가능한 점은 꼭짓점 덮개이다. 두 최적값이 같고, 이분 그래프에서는 결합행렬이 완전 유니모듈러여서 두 문제에 정수 최적해가 있다. 그래서 매칭의 최대 크기와 꼭짓점 덮개의 최소 크기가 같다는 쾨니그의 정리를 선형계획법의 쌍대성으로 다시 얻는다.
requires: [number-of-elements-is-unique, sum-over-a-finite-set, transpose, matrix-vector-product, standard-inner-product, componentwise-order-on-rn, linear-program, dual-linear-program, weak-duality-theorem, strong-duality-theorem, matrix-game, graph, bipartite-graph, matching-and-hall-theorem, maximum-matching-and-augmenting-path, vertex-cover, konig-matching-theorem, totally-unimodular-matrix]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "4.5 Matchings, Definition 4.5.3, Theorem 4.5.4, Theorem 4.5.6, p.88 (cgt.txt:4141–4157, 4180–4181); 연습문제 4.5.1, p.89 (cgt.txt:4207–4209)"
    checked: original
    note: "Theorem 4.5.4 는 아무 그래프에서 매칭의 크기가 꼭짓점 덮개의 크기 이하라는 것이고, (2)의 |F| ≤ ω ≤ |C| 가 그것을 다시 준다. 크기가 같은 매칭과 꼭짓점 덮개를 찾으면 하나는 최대, 하나는 최소라는 말이 그 뒤에 있다. Theorem 4.5.6 은 'In a bipartite graph G, the size of a maximum matching is the same as the size of a minimum vertex cover.' 이고 (3)과 같은 내용이다. 출처의 증명은 이름표를 붙이는 알고리즘을 쓰고, 이 항목은 선형계획법의 쌍대성을 쓴다. 연습문제 4.5.1 은 그림으로 준 이분 그래프에서 최대 매칭과 최소 꼭짓점 덮개를 구하는 문제이고, 예시 '다섯 꼭짓점의 이분 그래프'와 같은 종류이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.11 Directed Graphs, Corollary 5.11.8 과 그 앞 문단, pp.133–134 (cgt.txt:6140–6175)"
    checked: original
    note: "같은 정리를 최대 흐름과 최소 절단의 정리에서 다시 끌어낸다. 최적화 문제 둘의 값이 같다는 것과 값이 모두 정수인 최대 흐름을 써서 매칭과 덮개를 얻는 점이 이 항목의 증명과 닮았다."
  - ref: mathlib4-convexity
    loc: "TotallyUnimodular.lean:35–39 (IsTotallyUnimodular)"
    checked: original
    note: "완전 유니모듈러의 정의의 근거이다. (1)–(3)의 증명은 이 사이트의 쌍대성과 완전 유니모듈러 행렬의 항목을 바탕으로 썼다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$G = (V, E)$가 [[graph|그래프]]이고 $E \ne \emptyset$이라 하자. $p = |V|$, $q = |E|$이고 $v : \{1, \dots, p\} \to V$와 $e : \{1, \dots, q\} \to E$는 전단사이며, $N$은 나열 $v$, $e$에 대한 $G$의 [[totally-unimodular-matrix|결합행렬]]이다. 곧 $N$은 $p \times q$ 행렬이고 $(j, k)$ 성분은 $v(j) \in e(k)$이면 $1$, 아니면 $0$이다. $\mathbf{1}_n$은 모든 값이 $1$인 $\mathbb{R}^n$의 원소이고([[matrix-game|행렬 게임]]), 벡터 사이의 순서는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]], $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이다. [[matching-and-hall-theorem|매칭]], [[maximum-matching-and-augmenting-path|매칭의 크기와 최대 매칭]], [[vertex-cover|꼭짓점 덮개와 최소 꼭짓점 덮개]]는 각 항목의 것이다.

$N$, $\mathbf{1}_p$, $\mathbf{1}_q$의 대칭 꼴의 [[linear-program|선형계획 문제]]
$$
\begin{aligned}
&\text{최대화} && \langle \mathbf{1}_q, x \rangle \\
&\text{조건} && Nx \le \mathbf{1}_p,\ x \ge 0
\end{aligned}
$$
를 이 항목에서 **매칭 문제**라 한다. 그 [[dual-linear-program|쌍대 문제]]는
$$
\begin{aligned}
&\text{최소화} && \langle \mathbf{1}_p, y \rangle \\
&\text{조건} && N^T y \ge \mathbf{1}_q,\ y \ge 0
\end{aligned}
$$
이다. 매칭 문제의 변수 $x \in \mathbb{R}^q$는 변마다 수 하나, 쌍대 문제의 변수 $y \in \mathbb{R}^p$는 꼭짓점마다 수 하나이다. $F \subseteq E$일 때 $x^{(F)} \in \mathbb{R}^q$는 $k$번째 값이 $e(k) \in F$이면 $1$, 아니면 $0$인 벡터이고, $C \subseteq V$일 때 $y^{(C)} \in \mathbb{R}^p$는 $j$번째 값이 $v(j) \in C$이면 $1$, 아니면 $0$인 벡터이다. 다음이 성립한다.

1. (정수 성분인 가능한 점)
   - (i) $F \subseteq E$이면 $\langle \mathbf{1}_q, x^{(F)} \rangle = |F|$이고, $x^{(F)}$가 매칭 문제의 가능한 점인 것은 정확히 $F$가 $G$의 매칭일 때이다. 성분이 모두 정수인 매칭 문제의 가능한 점은 모두 $G$의 어떤 매칭 $F$의 $x^{(F)}$이다.
   - (ii) $C \subseteq V$이면 $\langle \mathbf{1}_p, y^{(C)} \rangle = |C|$이고, $y^{(C)}$가 쌍대 문제의 가능한 점인 것은 정확히 $C$가 $G$의 꼭짓점 덮개일 때이다. $y$가 성분이 모두 정수인 쌍대 문제의 가능한 점이면 $C = \{v(j) : y_j \ge 1\}$은 $G$의 꼭짓점 덮개이고 $|C| \le \langle \mathbf{1}_p, y \rangle$이다.
2. (아무 그래프에서의 어림) 매칭 문제와 쌍대 문제에는 최적해가 있고 두 최적값은 같다. 이 값을 $\omega$라 하면 $G$의 모든 매칭 $F$와 모든 꼭짓점 덮개 $C$에서
   $$
   |F| \le \omega \le |C|
   $$
   이다.
3. (이분 그래프) $G$가 [[bipartite-graph|이분 그래프]]이면 $|F| = \omega = |C|$인 $G$의 매칭 $F$와 꼭짓점 덮개 $C$가 있다. 따라서 $F$는 최대 매칭, $C$는 최소 꼭짓점 덮개이고, 최대 매칭의 크기는 최소 꼭짓점 덮개의 원소의 개수와 같다. 마지막 문장은 [[konig-matching-theorem|쾨니그의 정리]]의 (1)이고, 여기서는 그것을 선형계획법의 쌍대성으로 다시 증명한다. $E = \emptyset$이면 매칭 문제는 정하지 않았지만 $\emptyset$이 매칭이면서 꼭짓점 덮개이므로 마지막 문장은 그대로 성립한다.
:::

:::english
Let $G = (V, E)$ be a graph with $E \ne \emptyset$. Let $p = |V|$, $q = |E|$, let $v : \{1, \dots, p\} \to V$ and $e : \{1, \dots, q\} \to E$ be bijections, and let $N$ be the incidence matrix of $G$ for the enumerations $v$, $e$. That is, $N$ is the $p \times q$ matrix whose $(j, k)$ entry is $1$ if $v(j) \in e(k)$ and $0$ otherwise. $\mathbf{1}_n$ is the element of $\mathbb{R}^n$ all of whose values are $1$, the order between vectors is the componentwise order on $\mathbb{R}^n$, and $\langle \cdot, \cdot \rangle$ is the standard inner product. Matchings, their sizes, maximum matchings, vertex covers and minimum vertex covers are those of the corresponding entries.

In this entry the linear program in symmetric form given by $N$, $\mathbf{1}_p$, $\mathbf{1}_q$,
$$
\begin{aligned}
&\text{maximize} && \langle \mathbf{1}_q, x \rangle \\
&\text{subject to} && Nx \le \mathbf{1}_p,\ x \ge 0,
\end{aligned}
$$
is called the **matching problem**. Its dual problem is
$$
\begin{aligned}
&\text{minimize} && \langle \mathbf{1}_p, y \rangle \\
&\text{subject to} && N^T y \ge \mathbf{1}_q,\ y \ge 0.
\end{aligned}
$$
The variable $x \in \mathbb{R}^q$ of the matching problem is one number for each edge, and the variable $y \in \mathbb{R}^p$ of the dual problem is one number for each vertex. For $F \subseteq E$, $x^{(F)} \in \mathbb{R}^q$ is the vector whose $k$-th value is $1$ if $e(k) \in F$ and $0$ otherwise; for $C \subseteq V$, $y^{(C)} \in \mathbb{R}^p$ is the vector whose $j$-th value is $1$ if $v(j) \in C$ and $0$ otherwise. The following hold.

1. (Feasible points with integer components)
   - (i) If $F \subseteq E$, then $\langle \mathbf{1}_q, x^{(F)} \rangle = |F|$, and $x^{(F)}$ is a feasible point of the matching problem exactly when $F$ is a matching of $G$. Every feasible point of the matching problem all of whose components are integers is $x^{(F)}$ for some matching $F$ of $G$.
   - (ii) If $C \subseteq V$, then $\langle \mathbf{1}_p, y^{(C)} \rangle = |C|$, and $y^{(C)}$ is a feasible point of the dual problem exactly when $C$ is a vertex cover of $G$. If $y$ is a feasible point of the dual problem all of whose components are integers, then $C = \{v(j) : y_j \ge 1\}$ is a vertex cover of $G$ and $|C| \le \langle \mathbf{1}_p, y \rangle$.
2. (Bounds for every graph) The matching problem and the dual problem have optimal solutions, and the two optimal values are equal. If $\omega$ is this value, then for every matching $F$ and every vertex cover $C$ of $G$,
   $$
   |F| \le \omega \le |C|.
   $$
3. (Bipartite graphs) If $G$ is a bipartite graph, there are a matching $F$ and a vertex cover $C$ of $G$ with $|F| = \omega = |C|$. Hence $F$ is a maximum matching, $C$ is a minimum vertex cover, and the size of a maximum matching equals the number of elements of a minimum vertex cover. The last sentence is (1) of König's theorem, which is proved here again by linear programming duality. If $E = \emptyset$, the matching problem has not been defined, but $\emptyset$ is both a matching and a vertex cover, so the last sentence still holds.
:::

## 직관

사람마다 표를 한 장씩 갖고 있습니다. 변은 짝이 될 수 있는 두 사람이고, 짝을 맺으려면 두 사람이 표를 한 장씩 냅니다. 이렇게 맺은 짝들이 매칭입니다. 매칭 문제는 표를 찢어서 조각으로 내는 것까지 허락합니다. $x_k$는 짝 $e(k)$에 두 사람이 저마다 내는 표의 양이고, 조건 $Nx \le \mathbf{1}_p$는 누구도 가진 표 한 장보다 많이 낼 수 없다는 뜻입니다.

쌍대 문제에서는 꼭짓점마다 값을 매깁니다. 조건 $N^T y \ge \mathbf{1}_q$는 변마다 두 끝의 값을 더해 $1$ 이상이 되게 하라는 것입니다. 값을 $0$과 $1$로만 매기면 값이 $1$인 꼭짓점들이 꼭짓점 덮개입니다. 매칭의 크기를 덮개의 크기로 누르는 부등식은 이 두 문제의 약 쌍대성입니다.

그래서 네 수가 한 줄로 섭니다. 매칭의 크기, 매칭 문제의 최적값, 쌍대 문제의 최적값, 덮개의 크기입니다. 가운데 둘은 [[strong-duality-theorem|강 쌍대성 정리]]로 늘 같습니다. 양쪽 끝의 틈은 쪼개기를 허락한 데서 생깁니다. 삼각형에서는 세 짝에 표를 반 장씩 내면 합이 $\frac32$이지만, 표를 찢지 않으면 한 짝뿐입니다. 이분 그래프에서는 [[totally-unimodular-matrix|완전 유니모듈러 행렬과 정수 극점]]의 (4)가 쪼개지 않는 최적해가 있다고 알려 주므로 양쪽 틈이 모두 사라집니다.

[[konig-matching-theorem|쾨니그의 정리]]의 증명은 최대 매칭에서 교대 경로를 따라가며 덮개를 만들었습니다. 여기서는 매칭과 덮개를 따로 얻고, 둘의 크기가 같은 것은 두 최적값이 같다는 데서 나옵니다.

## 증명

:::idea
$0$과 $1$로 된 벡터의 조건을 꼭짓점마다, 변마다 풀어 써서 매칭과 덮개로 읽는다. 두 문제가 모두 가능하므로 강 쌍대성이 공통의 최적값 $\omega$를 준다. 이분 그래프이면 $N$이 완전 유니모듈러이므로 두 문제에 정수 최적해가 있고, 그것을 매칭과 덮개로 읽는다.
:::

:::hint
$Nx$의 $j$번째 값은 꼭짓점 $v(j)$를 품는 변 $e(k)$들의 $x_k$의 합이고, $N^T y$의 $k$번째 값은 변 $e(k)$의 두 꼭짓점의 $y$ 값의 합이다.
:::

:::hint
매칭 문제의 가능한 점과 쌍대 문제의 가능한 점을 하나씩 찾으면 최적해가 있다는 것이 따라온다. 가장 간단한 것은 무엇인가?
:::

:::proof
[[matrix-vector-product|행렬과 벡터의 곱]]과 $N$의 정의에 의해 $x \in \mathbb{R}^q$, $y \in \mathbb{R}^p$이면 모든 $j$와 $k$에서
$$
\begin{aligned}
(Nx)_j &= \sum_{k : v(j) \in e(k)} x_k, \\
(N^T y)_k &= \sum_{j : v(j) \in e(k)} y_j
\end{aligned}
$$
이다($N^T$는 [[transpose|전치행렬]]). 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이고, 그 항목의 진술 (n)을 "합의 (n)"이라 부른다. $e(k)$는 원소가 $2$개이고 $v$는 전단사이므로 둘째 합에는 항이 정확히 둘 있다.

**(1)의 (i).** $F \subseteq E$라 하자. 합의 (4)의 (iv), (5)의 (iii)과 $e$가 전단사라는 것에 의해 $\langle \mathbf{1}_q, x^{(F)} \rangle$은 $e(k) \in F$인 $k$의 개수 $|F|$이다. $x^{(F)} \ge 0$이고, $(Nx^{(F)})_j$는 $v(j)$를 품는 $F$의 변의 개수이다. 따라서 $x^{(F)}$가 가능한 점인 것은 정확히 모든 꼭짓점이 $F$의 변 가운데 많아야 하나에 속할 때이고, 이것은 $F$의 서로 다른 두 변이 만나지 않는다는 말, 곧 $F$가 매칭이라는 말이다.

$x$가 성분이 모두 정수인 가능한 점이라 하자. $k \in \{1, \dots, q\}$이고 $v(j)$가 $e(k)$의 꼭짓점이라 하자. $x \ge 0$이므로 합의 (5)의 (iii)에 의해 $0 \le x_k \le (Nx)_j \le 1$이고, $x_k$는 정수이므로 $0$이거나 $1$이다. 따라서 $F = \{e(k) : x_k = 1\}$로 두면 $x = x^{(F)}$이고, 앞에서 보인 것에 의해 $F$는 매칭이다.

**(1)의 (ii).** $C \subseteq V$라 하자. 합의 (4)의 (iv), (5)의 (iii)과 $v$가 전단사라는 것에 의해 $\langle \mathbf{1}_p, y^{(C)} \rangle = |C|$이다. $y^{(C)} \ge 0$이고, $(N^T y^{(C)})_k$는 $e(k)$의 두 꼭짓점 가운데 $C$에 드는 것의 개수이다. 따라서 $y^{(C)}$가 쌍대 문제의 가능한 점인 것은 정확히 모든 변이 $C$의 꼭짓점을 하나 이상 품을 때, 곧 $C$가 꼭짓점 덮개일 때이다.

$y$가 성분이 모두 정수인 쌍대 문제의 가능한 점이고 $C = \{v(j) : y_j \ge 1\}$이라 하자. $e(k)$의 두 꼭짓점이 모두 $C$ 밖에 있으면 그 $y$ 값은 $0$ 이상이고 $1$보다 작은 정수이므로 둘 다 $0$이고 $(N^T y)_k = 0$이 되어 $(N^T y)_k \ge 1$에 어긋난다. 따라서 $C$는 꼭짓점 덮개이다. 모든 $j$에서 $y^{(C)}_j \le y_j$이므로($v(j) \in C$이면 $1 \le y_j$이고, 아니면 $0 \le y_j$이다) 합의 (4)의 (ii)에 의해 $|C| = \langle \mathbf{1}_p, y^{(C)} \rangle \le \langle \mathbf{1}_p, y \rangle$이다.

**(2)의 증명.** $\emptyset$은 매칭이고 $V$는 꼭짓점 덮개이므로([[vertex-cover|꼭짓점 덮개]]의 (1)의 (i)) (1)에 의해 두 문제는 모두 가능하다. [[strong-duality-theorem|강 쌍대성 정리]]의 (1)에 의해 두 문제에 최적해가 있고 최적값이 같다. $F$가 매칭이면 $x^{(F)}$는 매칭 문제의 가능한 점이므로 그 값 $|F|$는 최댓값 $\omega$ 이하이다. $C$가 꼭짓점 덮개이면 $y^{(C)}$는 쌍대 문제의 가능한 점이므로 그 값 $|C|$는 최솟값 $\omega$ 이상이다.

**(3)의 증명.** $G$가 이분 그래프이므로 완전 유니모듈러 행렬과 정수 극점 항목의 (5)에 의해 $N$은 완전 유니모듈러이다. $\mathbf{1}_p$와 $\mathbf{1}_q$의 성분은 모두 정수이고 (2)에 의해 두 문제에 최적해가 있으므로, 같은 항목의 (4)의 (i)과 (ii)에 의해 성분이 모두 정수인 매칭 문제의 최적해 $x$와 쌍대 문제의 최적해 $y$가 있다.

(1)의 (i)에 의해 $x = x^{(F)}$인 매칭 $F$가 있고 $|F| = \langle \mathbf{1}_q, x \rangle = \omega$이다. (1)의 (ii)에 의해 $C = \{v(j) : y_j \ge 1\}$은 꼭짓점 덮개이고 $|C| \le \langle \mathbf{1}_p, y \rangle = \omega$이다. (2)에 의해 $\omega \le |C|$이므로 $|C| = \omega$이다.

$|F| = |C|$이므로 꼭짓점 덮개 항목의 (3)에 의해 $F$는 최대 매칭이고 $C$는 최소 꼭짓점 덮개이다. 최대 매칭의 크기와 최소 꼭짓점 덮개의 원소의 개수는 각각 하나로 정해지므로([[maximum-matching-and-augmenting-path|최대 매칭과 증가 경로]]의 (1)의 (ii), 꼭짓점 덮개의 (1)의 (iii)) 둘은 같다.

이 증명은 완전 유니모듈러 행렬과 쌍대성의 항목, 꼭짓점 덮개의 기본 성질만 썼고 쾨니그의 정리나 홀의 정리를 쓰지 않았다. $E = \emptyset$이면 $\emptyset$은 크기가 $0$인 매칭이고, 꼭짓점 덮개 항목의 (1)의 (i)에 의해 꼭짓점 덮개이므로 그 항목의 (3)에 의해 마지막 문장이 성립한다.
:::

## 예시와 반례

:::example[다섯 꼭짓점의 이분 그래프]
$V = \{1, 2, 3, 4, 5\}$, 변이 차례로 $\{1, 4\}$, $\{1, 5\}$, $\{2, 4\}$, $\{3, 4\}$인 이분 그래프를 봅시다. 매칭 문제의 조건은 $x \ge 0$과
$$
\begin{gathered}
x_1 + x_2 \le 1, \quad x_3 \le 1, \quad x_4 \le 1, \\
x_1 + x_3 + x_4 \le 1, \quad x_2 \le 1
\end{gathered}
$$
입니다. $x = (0, 1, 1, 0)$은 매칭 $\{\{1, 5\}, \{2, 4\}\}$에서 온 가능한 점이고 값이 $2$입니다. $y = (1, 0, 0, 1, 0)$은 꼭짓점 덮개 $\{1, 4\}$에서 온 쌍대 문제의 가능한 점이고 값이 $2$입니다. 값이 같으므로 [[weak-duality-theorem|약 쌍대성]]의 (2)에 의해 둘 다 최적해이고 $\omega = 2$입니다.
:::

:::example[정수가 아닌 최적해도 있는 사각형]
꼭짓점 $1, 2, 3, 4$를 차례로 돌며 이은 사이클 $C_4$는 이분 그래프이고 $\omega = 2$입니다. 마주 보는 두 변이 크기 $2$인 매칭이고 마주 보는 두 꼭짓점이 덮개입니다. $\frac12 \mathbf{1}_4$도 매칭 문제의 가능한 점이고 값이 $2$이므로 최적해입니다. (3)이 말하는 것은 정수 최적해가 있다는 것이지 모든 최적해가 정수라는 것이 아닙니다. 이 점은 서로 다른 두 매칭에서 온 $(1, 0, 1, 0)$과 $(0, 1, 0, 1)$의 중점이라 극점이 아닙니다.
:::

:::counterexample[삼각형에서 벌어지는 두 틈]
$K_3$에서 매칭은 변을 하나까지만 가질 수 있고, 꼭짓점 덮개는 꼭짓점을 둘 이상 가져야 합니다. $\frac12 \mathbf{1}_3$은 매칭 문제와 쌍대 문제 모두의 가능한 점이고 두 값이 모두 $\frac32$이므로 $\omega = \frac32$입니다. (2)의 부등식은
$$
1 < \frac32 < 2
$$
이고, (3)의 결론은 성립하지 않습니다. 이분 그래프라는 가정은 결합행렬이 완전 유니모듈러라는 데 쓰였고, $K_3$의 결합행렬은 행렬식이 $2$나 $-2$입니다.
:::

## 확인 질문

:::check[$K_4$에서 $\omega$와 매칭, 덮개의 크기는 얼마입니까?]
최대 매칭의 크기는 $2$이고 최소 꼭짓점 덮개의 원소는 $3$개입니다. 네 꼭짓점의 값을 모두 $\frac12$로 매긴 $\frac12 \mathbf{1}_4$는 값이 $2$인 쌍대 문제의 가능한 점이므로 $\omega \le 2$이고, 크기 $2$인 매칭이 있으므로 $\omega = 2$입니다. 이 그래프에서는 덮개 쪽에만 틈이 있습니다.
:::

:::check[이분 그래프가 아닌데 $|F| = |C|$인 매칭 $F$와 꼭짓점 덮개 $C$가 있는 그래프가 있습니까?]
있습니다. 삼각형의 변 $\{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$에 꼭짓점 $4$와 변 $\{1, 4\}$를 더하면 매칭 $\{\{1, 4\}, \{2, 3\}\}$과 꼭짓점 덮개 $\{1, 2\}$의 크기가 모두 $2$입니다. (3)은 이분 그래프이면 그런 짝이 있다는 한 방향의 진술입니다.
:::

:::check[변에 속하지 않는 꼭짓점을 더하면 매칭 문제는 어떻게 바뀝니까?]
결합행렬에 영행이 하나 늘어나고, 그 행의 조건은 $0 \le 1$이라 가능한 점이 바뀌지 않습니다. 쌍대 문제에는 변수가 하나 늘지만 그 값을 $0$으로 두는 것이 가장 좋으므로 $\omega$도 바뀌지 않습니다.
:::
