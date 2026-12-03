---
title: 나무의 잎
title_en: Leaves of a Tree
aliases: [잎의 개수, 잎을 지운 나무, 가장 긴 경로의 끝, leaves of a tree, a tree has at least two leaves, removing a leaf]
kind: theorem
field: combinatorics
msc: ["05C05"]
level: undergrad
summary: 변이 하나 이상인 숲에서 길이가 가장 긴 경로의 두 끝은 잎이므로, 변이 하나 이상인 숲과 꼭짓점이 2개 이상인 나무에는 서로 다른 잎이 둘 이상 있다. 꼭짓점이 2개 이상인 나무에서 잎 하나를 지우면 꼭짓점과 변이 하나씩 적은 나무가 된다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, even-and-odd, graph, degree-and-handshake-lemma, subgraph, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph, tree]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "2.2 Trees, Proposition 2.2.5 와 그 증명 (source/sec_gt-trees.ptx:326–349), 문단 352, Proposition 2.2.6 의 증명 (379–396), Reading Questions 1번 (649–685), Practice Problems 의 5번(웹판의 WeBWorK 문제 ww-gt-tree-degree-seq — 원본 source/practice/gt-trees.ptx 에는 문제 파일 이름만 있다)"
    checked: original
    note: "Proposition 2.2.5 는 꼭짓점이 둘 이상인 나무에 차수 1 인 꼭짓점이 둘 이상 있다고 진술한다. 증명은 두 꼭짓점이 차수 1 이 아니라고 가정하고 가장 긴 path 를 잡아, 차수가 2 이상인 끝 u 의 둘째 이웃 u′ 이 path 위에 있으면 u 에서 u′ 으로 가는 서로 다른 두 path 가 생기고 path 밖에 있으면 더 긴 path 가 생긴다고 논한 뒤 346 에서 두 끝이 모두 차수 1 이라고 덧붙인다. 이 사이트의 (1)과 (2)는 같은 발상이다. 이 사이트는 두 path 대신 그래프의 사이클의 (4)의 (ii)로 사이클을 만들고, 가장 긴 경로를 정렬 원리로 잡으며, 나무 대신 숲에서 진술한다. 352 는 차수 1 인 꼭짓점을 지우면 더 작은 나무가 된다고 적고, Proposition 2.2.6 의 증명 390 은 잎을 지운 그래프가 여전히 나무라고 적고, 괄호 안에 그 두 꼭짓점 사이의 하나뿐인 path 가 원래 나무에서의 path 와 같다고 덧붙인다. (3)은 이것을 진술하고 지운 그래프가 연결인 것을 경로가 잎을 지나지 않는다는 것으로 보인다. Reading Questions 1번은 꼭짓점이 10 개인 나무에 대하여 '차수 1 인 꼭짓점이 정확히 둘이다'를 반드시 참은 아닌 보기로 둔다. 예시 '잎이 셋인 나무'는 이 보기가 늘 참은 아님을 보이는 것과 같은 발상이다. Practice Problems 5번은 잎이 아닌 꼭짓점의 차수가 주어진 나무의 잎의 개수를 묻는다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.5 Trees, Theorem 5.5.4 와 그 증명과 뒤 문단, p.105; Theorem 5.5.5 의 증명, Theorem 5.5.6, p.106; Exercises 5.5 의 8번, p.108"
    checked: original
    note: "Theorem 5.5.4 는 꼭짓점이 둘 이상인 나무에 pendant vertex(차수 1 인 꼭짓점)가 있다고 진술하고, 대우로 모든 차수가 2 이상인 그래프에서 서로 다른 변을 따라가다 꼭짓점이 되풀이되면 사이클이 생긴다고 증명한다. 이 증명은 pendant vertex 가 없으면 모든 꼭짓점의 차수가 2 이상이라고 적고, 차수가 0 인 꼭짓점의 경우는 따로 적지 않는다. 이 사이트의 (2)의 (ii)는 꼭짓점이 둘 이상인 나무에서 모든 차수가 1 이상임을 진술한다. 그 뒤 문단은 pendant vertex 를 지우면 더 작은 나무가 남는다고 적고, Theorem 5.5.5 의 증명은 pendant vertex 와 그 변을 지워 꼭짓점이 n − 1 개인 나무 T′ 을 얻는다. (3)이 이것이다. Theorem 5.5.6 은 차수 k ≥ 1 인 꼭짓점이 있는 나무에 pendant vertex 가 k 개 이상 있고 특히 꼭짓점이 둘 이상인 나무에 둘 이상 있다고 진술하며, 증명은 나무의 변의 개수 n − 1 과 차수의 합을 쓴다. 이 사이트의 (2)는 변의 개수를 쓰지 않고 가장 긴 경로로 증명한다. Exercises 5.5 의 8번은 차수가 1 보다 큰 꼭짓점들의 차수로 잎(pendant vertex)의 개수를 나타내라고 한다. 예시 '잎이 셋인 나무'(잎이 아닌 꼭짓점의 차수 3 과 2, 잎 셋)는 이 물음의 한 경우이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(경계 경우: 꼭짓점 하나인 나무, 변이 없는 숲). 자기 검토에서 출처를 틀리게 옮긴 메모 3건, 주석 처리된 출처 위치 1건, 인용 번호 1건, 경계 경우에서 거짓이던 문장 4건을 고쳤다."
added: 2026-12-02
---

:::statement
그래프, 꼭짓점, 변, 이웃 집합 $\Gamma_G(v)$는 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, $G[S]$와 $G - v$는 [[subgraph|부분그래프]]의 것이다. 걸음, 길이, 경로, 거꾸로 간 걸음, 이은 걸음, 걸음의 부분은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이고, 이어져 있다와 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이며, 사이클은 [[cycle-in-a-graph|그래프의 사이클]]의 것이고, 숲, 나무, 잎은 [[tree|나무와 숲]]의 것이다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이다.

1. (가장 긴 경로의 끝) $G$가 숲이고, $p$가 길이 $l \ge 1$인 $G$의 경로이며, $G$의 모든 경로의 길이가 $l$ 이하라 하자. 그러면 $p(0)$과 $p(l)$은 서로 다른 $G$의 잎이다. 더 자세히, $\Gamma_G(p(l)) = \{p(l - 1)\}$이고 $\Gamma_G(p(0)) = \{p(1)\}$이다.
2. (잎이 둘 이상)
   - (i) $G$가 숲이고 $E \ne \emptyset$이면 $G$에는 서로 다른 잎이 둘 이상 있다.
   - (ii) $G$가 나무이고 $|V| \ge 2$이면 $E \ne \emptyset$이고, 모든 $v \in V$에서 $\deg_G(v) \ge 1$이며, $G$에는 서로 다른 잎이 둘 이상 있다.
3. (잎을 지운 나무) $G$가 나무이고 $|V| \ge 2$이며 $v$가 $G$의 잎이라 하자. 그러면 $V \ne \{v\}$이고 $G - v$는 나무이며, $G - v$의 꼭짓점은 $|V| - 1$개, 변은 $|E| - 1$개이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)과 그 항목의 4(위로 유계인 정수의 집합의 최대 원소)를, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices, edges and the neighbourhood $\Gamma_G(v)$ are as in the entry on graphs; the degree $\deg_G(v)$ is as in the entry on degrees and the handshake lemma; $G[S]$ and $G - v$ are as in the entry on subgraphs. Walks, lengths, paths, reverses, concatenations and parts of walks are as in the entry on walks and paths in a graph; being joined and connected graphs are as in the entry on connected graphs and components of a graph; cycles are as in the entry on cycles in a graph; forests, trees and leaves are as in the entry on trees and forests.

The following hold. Below, $G = (V, E)$ is a graph.

1. (Ends of a longest path) Let $G$ be a forest, let $p$ be a path of length $l \ge 1$ in $G$, and suppose every path in $G$ has length at most $l$. Then $p(0)$ and $p(l)$ are distinct leaves of $G$. More precisely, $\Gamma_G(p(l)) = \{p(l - 1)\}$ and $\Gamma_G(p(0)) = \{p(1)\}$.
2. (At least two leaves)
   - (i) If $G$ is a forest and $E \ne \emptyset$, then $G$ has at least two distinct leaves.
   - (ii) If $G$ is a tree and $|V| \ge 2$, then $E \ne \emptyset$, $\deg_G(v) \ge 1$ for every $v \in V$, and $G$ has at least two distinct leaves.
3. (Removing a leaf) Let $G$ be a tree with $|V| \ge 2$ and let $v$ be a leaf of $G$. Then $V \ne \{v\}$, $G - v$ is a tree, and $G - v$ has $|V| - 1$ vertices and $|E| - 1$ edges.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic, (Z5)–(Z7), (L1)–(L3) and statement 4 (greatest elements of sets of integers bounded above) of the entry on the well-ordering principle, and the accepted fact that sums and differences of integers are integers.
:::

## 직관

꼭짓점이 둘 이상인 나무에서 가장 길게 뻗은 길을 하나 잡고 그 끝에 서 봅시다. 끝 꼭짓점에 길 밖으로 나가는 변이 있다면 길을 더 늘일 수 있으니 가장 길다는 것에 어긋나고, 길 위의 앞쪽 꼭짓점으로 돌아가는 변이 있다면 고리가 생기니 숲이라는 것에 어긋납니다. 그래서 끝 꼭짓점에 붙은 변은 길을 따라 들어온 변 하나뿐이고, 끝 꼭짓점은 잎입니다. 길의 두 끝이 모두 그렇습니다((1)).

잎은 가지 끝에 매달려 있어서 다른 두 꼭짓점 사이의 경로가 잎을 지나가는 일이 없습니다. 경로의 속에 있는 꼭짓점에는 들어오는 변과 나가는 변의 두 변이 붙어야 하기 때문입니다. 그래서 잎을 떼어 내도 나머지는 여전히 이어져 있고 나무로 남습니다((3)). 이것을 쓰면 나무에 관한 사실을 꼭짓점의 개수에 대한 귀납법으로 증명할 수 있습니다.

## 증명

:::idea
(1)은 끝 꼭짓점 $x = p(l)$의 이웃 $y$가 $p$ 밖에 있으면 더 긴 경로가 생기고, $p(j)$($j \le l - 2$)이면 [[cycle-in-a-graph|그래프의 사이클]]의 (4)의 (ii)로 사이클이 생긴다는 것이다. (2)는 가장 긴 경로를 정렬 원리로 잡아 (1)을 쓴다. (3)은 나무의 경로가 잎을 속 꼭짓점으로 지나지 않는다는 것이다.
:::

:::hint
(1)에서 $p$에 이웃 $y \notin p(\{0, \dots, l\})$를 이어 붙이면 길이 $l + 1$인 경로가 됩니다. 이은 걸음이 단사인지만 보면 됩니다.
:::

:::hint
(3)에서 $x$에서 $y$로 가는 $G$의 경로 $p$가 $p(i) = v$($0 < i < k$)를 지나면 $p(i - 1)$과 $p(i + 1)$은 $v$의 서로 다른 두 이웃입니다.
:::

:::proof
이 증명에서 "걸음의 (n)"은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (n)을, "성분의 (n)"은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (n)을 뜻한다. [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 $\deg_G(v) = |\Gamma_G(v)|$이므로, $v$가 잎인 것은 정확히 $\Gamma_G(v)$가 원소를 $1$개 가질 때이다.

**(1)의 증명.** $x = p(l)$, $P = p(\{0, \dots, l\})$이라 하자. $l \ge 1$이므로 $\{p(l - 1), x\} \in E$이고 $p(l - 1) \in \Gamma_G(x)$이다.

$y \in \Gamma_G(x)$라 하자. $y \notin P$라 가정하자. 걸음의 (1)의 (iii)에 의해 $x$에서 $y$로 가는 길이 $1$인 걸음이 있고, 걸음의 (2)의 (ii)에 의해 $p$와 그것을 이은 걸음 $q$는 $0 \le i \le l$에서 값이 $p(i)$이고 $l + 1$에서 값이 $y$인 길이 $l + 1$인 걸음이다. $p$는 단사이고 $y$는 $p$의 값이 아니므로 $q$는 단사이다. 그러면 $q$는 길이 $l + 1$인 경로인데 $l + 1 > l$((L3))이어서 가정에 어긋난다. 따라서 $y \in P$이고 $y = p(j)$인 $j \in \{0, \dots, l\}$이 있다. [[graph|그래프]]의 (2)의 (i)에 의해 $y \ne x = p(l)$이므로 $j \ne l$이고, (Z5)와 (Z1)에 의해 $j \le l - 1$이다. $j \le l - 2$라 가정하자. 걸음의 (2)의 (iii)에 의해 $p$의 $j$부터 $l$까지의 부분은 $y$에서 $x$로 가는 길이 $l - j$인 경로이고 $l - j \ge 2$((Z7))이며 $\{x, y\} \in E$이므로, [[cycle-in-a-graph|그래프의 사이클]]의 (4)의 (ii)에 의해 $G$에 사이클이 있다. 이것은 $G$가 숲이라는 것에 어긋나므로 $j > l - 2$((Z5))이고 (Z1)에 의해 $j \ge l - 1$이다. (L2)에 의해 $j = l - 1$, 곧 $y = p(l - 1)$이다. 따라서 $\Gamma_G(x) = \{p(l - 1)\}$이고 $x$는 잎이다.

걸음의 (2)의 (i)에 의해 $p$를 거꾸로 간 걸음 $\bar p$($\bar p(i) = p(l - i)$)는 길이 $l$인 경로이므로 앞 문단을 $\bar p$에 쓰면 $\Gamma_G(\bar p(l)) = \{\bar p(l - 1)\}$, 곧 $\Gamma_G(p(0)) = \{p(1)\}$이고 $p(0)$은 잎이다. $p$는 단사이고 $0 \ne l$이므로 $p(0) \ne p(l)$이다.

**(2)의 증명.** (i) $L$을 $G$에 길이 $l$인 경로가 있는 정수 $l \ge 0$ 전체의 집합이라 하자. $\{a, b\} \in E$이면 걸음의 (1)의 (iii), (iv)에 의해 $a$에서 $b$로 가는 길이 $1$인 걸음이 있고 $a \ne b$이므로 그것은 경로이며, $1 \in L$이다. 걸음의 (4)에 의해 $L$은 $|V| - 1$로 위로 유계이므로 [[well-ordering-principle|정렬 원리]]의 4에 의해 최대 원소 $l$이 있고, $1 \le l$이다. 길이 $l$인 경로 $p$를 잡으면 $G$의 모든 경로의 길이는 $l$ 이하이므로 (1)에 의해 $p(0)$과 $p(l)$은 서로 다른 잎이다.

(ii) $v \in V$라 하자. [[graph|그래프]]의 (2)의 (iv)에 의해 $V - \{v\}$는 원소를 $|V| - 1 \ge 1$개 가지므로 공집합이 아니고, 그 원소 $u$를 잡으면 $u \ne v$이다. $G$는 연결 그래프이므로 걸음의 (3)에 의해 $v$에서 $u$로 가는 경로 $p$가 있고, 그 길이 $k$는 $p(0) = v \ne u = p(k)$이므로 $0$이 아니어서 (Z1)에 의해 $1$ 이상이다. 따라서 $\{v, p(1)\} \in E$이므로 $E \ne \emptyset$이고 $p(1) \in \Gamma_G(v)$이다. 원소를 $1$개 갖는 $\{p(1)\}$이 $\Gamma_G(v)$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $\deg_G(v) = |\Gamma_G(v)| \ge 1$이다. 나무는 숲이므로 (i)에 의해 서로 다른 잎이 둘 이상 있다.

**(3)의 증명.** $v$는 잎이므로 $\Gamma_G(v)$는 원소 $w$를 하나 갖고, $w \ne v$([[graph|그래프]]의 (2)의 (i))이므로 $V \ne \{v\}$이다. 따라서 $G - v = G[V - \{v\}]$가 정의되고 [[subgraph|부분그래프]]의 (2)의 (i)에 의해 $G$의 부분그래프이므로 [[tree|나무와 숲]]의 (2)에 의해 숲이다.

$G - v$가 연결 그래프임을 보이자. $x, y \in V - \{v\}$라 하자. $G$는 연결 그래프이므로 $x$에서 $y$로 가는 $G$의 경로 $p$가 있다. 그 길이를 $k$라 하자. $p$가 지나는 꼭짓점이 모두 $v$와 다르다는 것을 보인다. $p(i) = v$인 $i \in \{0, \dots, k\}$가 있다고 하자. $p(0) = x \ne v$이고 $p(k) = y \ne v$이므로 $i \ne 0$, $i \ne k$이고, (Z5)와 (Z1)에 의해 $1 \le i \le k - 1$이다. 그러면 $\{p(i - 1), v\}$와 $\{v, p(i + 1)\}$은 $E$의 원소이므로 $p(i - 1)$과 $p(i + 1)$은 $\Gamma_G(v)$의 원소이고, $i - 1 \ne i + 1$이며 $p$는 단사이므로 $p(i - 1) \ne p(i + 1)$이다. 원소를 $2$개 갖는 집합 $\{p(i - 1), p(i + 1)\}$([[graph|그래프]]의 (1)의 (i))이 $\Gamma_G(v)$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $2 \le |\Gamma_G(v)| = 1$이 되어 어긋난다. 따라서 $p$가 지나는 꼭짓점은 모두 $V - \{v\}$에 있고, 걸음의 (5)의 (i)에 의해 $p$는 $G[V - \{v\}] = G - v$의 걸음이다. 곧 $x$와 $y$는 $G - v$에서 이어져 있다. 그러므로 $G - v$는 연결 그래프이고, 숲이므로 나무이다.

[[subgraph|부분그래프]]의 (6)에 의해 $G - v$의 꼭짓점 집합 $V - \{v\}$는 원소를 $|V| - 1$개 갖고 변 집합은 원소를 $|E| - \deg_G(v) = |E| - 1$개 갖는다.
:::

## 예시와 반례

:::example[잎이 셋인 나무]
$V = \{1, 2, 3, 4, 5\}$, $E = \{\{1, 2\}, \{1, 3\}, \{1, 4\}, \{4, 5\}\}$인 그래프 $T$는 나무입니다. 변이 없는 그래프 $(V, \emptyset)$에 변을 차례로 더할 때마다 더하는 변의 한 끝($2$, $3$, $4$, $5$)에는 그때까지 이웃이 없어 그 꼭짓점 하나가 연결 성분이므로([[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (4)의 (i)) [[tree|나무와 숲]]의 (6)에 의해 매번 숲으로 남고, 모든 꼭짓점이 $1$과 이어져 있기 때문입니다. 꼭짓점 $2$, $3$, $5$의 차수는 $1$, 꼭짓점 $1$의 차수는 $3$, 꼭짓점 $4$의 차수는 $2$이므로 잎은 $2$, $3$, $5$의 셋입니다.

경로의 길이는 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (4)에 의해 $|V| - 1 = 4$ 이하인데, 길이 $4$인 경로는 다섯 꼭짓점을 모두 지나므로 차수가 $1$인 $2$, $3$, $5$ 가운데 둘을 양 끝에 두고 남은 하나를 속에 두어야 합니다. 속 꼭짓점에는 경로의 변이 둘 붙어야 하므로 그런 경로는 없습니다. 길이 $3$인 경로 $2, 1, 4, 5$가 가장 긴 경로이고, (1)대로 그 두 끝 $2$와 $5$가 잎입니다. 잎 $3$은 이 경로의 끝이 아니지만 다른 가장 긴 경로 $3, 1, 4, 5$의 끝입니다. 잎 $5$를 지우면 (3)에 의해 꼭짓점 $4$개, 변 $3$개인 나무 $T - 5$가 남습니다.
:::

:::counterexample[잎이 아닌 꼭짓점을 지운 나무]
위 예시의 나무 $T$에서 잎이 아닌 꼭짓점 $1$을 지운 그래프는 $T - 1 = (\{2, 3, 4, 5\}, \{\{4, 5\}\})$이고, 꼭짓점 $2$에는 이웃이 없으므로 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (4)의 (i)에 의해 $[2]_{T - 1} = \{2\}$여서 연결 그래프가 아닙니다. (3)에서 $v$가 잎이라는 가정을 뺄 수 없습니다. 이 $T$에서 경로 $2, 1, 3$은 꼭짓점 $1$을 속 꼭짓점으로 지나고, 지운 뒤에는 $2$와 $3$을 잇는 경로가 없습니다.
:::

## 확인 질문

:::check[숲 G 의 꼭짓점이 1, 2, 3 이고 변이 {1, 2} 하나뿐일 때 G 의 잎은 무엇인가?]
$1$과 $2$입니다. 두 꼭짓점의 차수는 $1$이고 꼭짓점 $3$의 차수는 $0$입니다. 변이 하나 이상인 숲이므로 (2)의 (i)대로 잎이 둘 이상 있지만, 차수가 $0$인 꼭짓점 $3$은 잎이 아닙니다. 이 숲은 연결 그래프가 아니어서 나무가 아니고, (2)의 (ii)의 "모든 꼭짓점의 차수가 $1$ 이상"은 이 숲에서 성립하지 않습니다.
:::

:::check[꼭짓점이 하나인 나무에 잎이 있는가?]
없습니다. 꼭짓점이 하나인 그래프는 [[graph|그래프]]의 (3)에 의해 변이 없으므로 그 꼭짓점의 차수는 $0$입니다. 그래서 (2)의 (ii)와 (3)에는 $|V| \ge 2$라는 조건이 있습니다.
:::
