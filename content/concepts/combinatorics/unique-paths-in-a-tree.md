---
title: 나무의 경로의 유일성
title_en: Uniqueness of Paths in a Tree
aliases: [나무의 경로는 하나뿐이다, 숲의 경로, unique path in a tree, unique paths in trees, forest has at most one path]
kind: theorem
field: combinatorics
msc: ["05C05"]
level: undergrad
summary: 그래프가 숲인 것은 정확히 모든 두 꼭짓점 사이에 경로가 많아야 하나일 때이고, 나무인 것은 정확히 모든 두 꼭짓점 사이에 경로가 정확히 하나일 때이다. 같은 꼭짓점에서 그 꼭짓점으로 가는 경로는 어느 그래프에서나 길이 0 인 것 하나뿐이다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, even-and-odd, graph, subgraph, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph, tree]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "2.2 Trees, Proposition 2.2.3 과 그 증명 (source/sec_gt-trees.ptx:267–299), Corollary 2.2.4 (309–315)와 그 앞뒤 문단 302–306, 318, 소절 Rooted Trees 의 문단 546, Reading Questions 1번 (649–685), Additional Exercises 8번 (source/exercises/gt-trees.ptx:270–283)"
    checked: original
    note: "Proposition 2.2.3 은 '서로 다른' 두 꼭짓점 사이마다 path 가 하나뿐인 것과 나무인 것이 같다고 진술한다. 이 사이트의 (3)은 같은 꼭짓점의 쌍도 넣어 진술하고, 그 경우는 (1)에 의해 어느 그래프에서나 성립한다. 출처의 증명(284)은 두 path 가 '처음 갈라지는 꼭짓점 u′' 과 '그 뒤 처음 다시 만나는 꼭짓점 v′' 을 잡아 둘 사이의 두 path 가 사이클을 이룬다고 적는다. 이 사이트는 처음 갈라지는 번호 $i$만 정렬 원리로 잡고, 갈라지는 변 $e$의 두 끝이 $G - e$에서 이어져 있음을 보여 나무와 숲의 (1)의 (i)로 사이클을 얻는다. 반대 방향의 증명(292)은 사이클 위의 두 꼭짓점 사이를 시계 방향과 반시계 방향으로 가는 두 path 를 쓴다. 이 사이트는 사이클의 이웃한 두 꼭짓점 $w(0)$, $w(k - 1)$ 사이의 길이 $1$과 $k - 1$인 두 경로를 쓴다. 302 는 사이클이 없는 그래프(숲)에서는 꼭짓점 사이에 path 가 없을 수도 있다고 적는다. 확인 질문 '숲에서 두 꼭짓점 사이에 경로가 하나도 없을 수 있는가?'는 이 문장과 같은 물음이다. Corollary 2.2.4 는 증명 없이 진술되고 318 은 증명을 연습문제로 미루며, Additional Exercises 8번이 두 방향 모두 대우로 증명하라고 한다. (2)가 그 진술이다. 546 은 나무의 두 꼭짓점 사이에 path 가 하나뿐이므로 어느 꼭짓점에서나 뿌리로 돌아가는 길이 하나뿐이라고 적는다. Reading Questions 1번은 꼭짓점이 10 개인 나무에 대하여 '모든 두 꼭짓점 사이에 path 가 하나뿐이다'를 반드시 참인 보기로 둔다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.5 Trees, Theorem 5.5.10 과 그 증명, 그림 5.5.1, p.107"
    checked: original
    note: "Theorem 5.5.10 은 G 가 나무인 것이 정확히 임의의 두 꼭짓점 사이에 path 가 하나뿐일 때라고 진술한다. 증명은 두 path 의 꼭짓점 열에서 v_i ≠ w_i 인 가장 작은 i 를 잡고, i 이상인 j 가운데 w_j 가 어떤 v_m 과 같은 가장 작은 j 를 잡아 v_{i−1}, …, v_m = w_j, …, w_{i−1} 을 사이클로 만든다. 이 사이트의 (2)의 증명은 같은 가장 작은 번호를 쓰고, 둘째 번호 j 대신 나무와 숲의 (1)의 (i)을 쓴다. 반대 방향은 사이클 위의 두 꼭짓점이 서로 다른 두 path 로 이어진다고 적는다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(경계 경우: 꼭짓점 하나인 나무, 변이 없는 숲). 자기 검토에서 출처를 틀리게 옮긴 메모 3건, 주석 처리된 출처 위치 1건, 인용 번호 1건, 경계 경우에서 거짓이던 문장 4건을 고쳤다."
added: 2026-12-02
---

:::statement
그래프, 꼭짓점, 변은 [[graph|그래프]]의 것이고, $G - e$는 [[subgraph|부분그래프]]의 것이다. $\{0, \dots, k\}$, 걸음, 길이, 경로, 거꾸로 간 걸음, 이은 걸음, 걸음의 부분은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이고, 이어져 있다와 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이며, 사이클은 [[cycle-in-a-graph|그래프의 사이클]]의 것이고, 숲과 나무는 [[tree|나무와 숲]]의 것이다. 경로는 함수이므로 두 경로가 같다는 것은 함수로서 같다는 뜻이다.

$G = (V, E)$가 그래프이고 $u, v \in V$일 때, "$u$에서 $v$로 가는 $G$의 경로가 **많아야 하나**이다"는 $u$에서 $v$로 가는 $G$의 두 경로 $p$, $q$가 언제나 $p = q$라는 뜻이고, "**정확히 하나**이다"는 $u$에서 $v$로 가는 $G$의 경로가 있고 많아야 하나라는 뜻이다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이다.

1. (같은 꼭짓점) $u \in V$이면 $u$에서 $u$로 가는 $G$의 경로는 길이 $0$인 것 하나뿐이다.
2. (숲) $G$가 숲인 것은 정확히 모든 $u, v \in V$에 대하여 $u$에서 $v$로 가는 $G$의 경로가 많아야 하나일 때이다.
3. (나무) $G$가 나무인 것은 정확히 모든 $u, v \in V$에 대하여 $u$에서 $v$로 가는 $G$의 경로가 정확히 하나일 때이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1), (L3)과 그 항목의 3(아래로 유계인 정수의 집합의 최소 원소)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices and edges are as in the entry on graphs, and $G - e$ is as in the entry on subgraphs. $\{0, \dots, k\}$, walks, lengths, paths, reverses, concatenations and parts of walks are as in the entry on walks and paths in a graph; being joined and connected graphs are as in the entry on connected graphs and components of a graph; cycles are as in the entry on cycles in a graph; forests and trees are as in the entry on trees and forests. Paths are functions, so two paths are equal when they are equal as functions.

For a graph $G = (V, E)$ and $u, v \in V$, "there is **at most one** path in $G$ from $u$ to $v$" means that any two paths $p$, $q$ in $G$ from $u$ to $v$ satisfy $p = q$, and "there is **exactly one**" means that there is a path in $G$ from $u$ to $v$ and there is at most one.

The following hold. Below, $G = (V, E)$ is a graph.

1. (Same vertex) If $u \in V$, then the only path in $G$ from $u$ to $u$ is the one of length $0$.
2. (Forests) $G$ is a forest exactly when for all $u, v \in V$ there is at most one path in $G$ from $u$ to $v$.
3. (Trees) $G$ is a tree exactly when for all $u, v \in V$ there is exactly one path in $G$ from $u$ to $v$.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic, (Z5)–(Z7), (L1), (L3) and statement 3 (least elements of sets of integers bounded below) of the entry on the well-ordering principle, and the accepted fact that sums and differences of integers are integers.
:::

## 직관

나무에서는 한 꼭짓점에서 다른 꼭짓점으로 가는 길이 하나로 정해집니다. 같은 꼭짓점을 두 번 밟지 않는다는 조건 아래에서 말입니다. 두 길이 있었다면 어디선가 갈라졌다가 다시 만나야 하고, 갈라진 곳부터 다시 만난 곳까지 한쪽으로 갔다가 다른 쪽으로 돌아오면 고리가 생깁니다. 거꾸로 고리가 있으면 고리 위의 이웃한 두 꼭짓점 사이에는 그 변 하나로 가는 길과 고리의 나머지를 돌아가는 길, 두 길이 있습니다.

숲에서는 연결 성분이 다른 두 꼭짓점 사이에 길이 아예 없을 수 있으므로 "많아야 하나"이고((2)), 나무는 연결 그래프라서 길이 있으므로 "정확히 하나"입니다((3)). 같은 꼭짓점을 두 번 밟아도 되는 걸음은 다릅니다. 변이 하나라도 있는 나무에서는 한 변을 오가며 걸음을 얼마든지 길게 만들 수 있으므로, 두 꼭짓점 사이의 걸음은 하나로 정해지지 않습니다.

## 증명

:::idea
(2)의 한 방향은 두 경로가 처음 갈라지는 번호 $i$를 잡는 것이다. 갈라지는 $p$의 변 $e = \{p(i - 1), p(i)\}$의 두 끝은 $q$를 따라 끝점까지 간 뒤 $p$를 거꾸로 따라 돌아오는 걸음으로 $G - e$에서 이어지고, [[tree|나무와 숲]]의 (1)의 (i)에 의해 $e$는 사이클 위에 있다. 다른 방향은 사이클 $w$의 두 꼭짓점 $w(0)$, $w(k - 1)$ 사이의 길이가 다른 두 경로이다.
:::

:::hint
두 경로 $p$, $q$의 길이를 $a$, $b$라 하고 $p(i) \ne q(i)$인 번호를 모아 보십시오. 그런 번호가 없으면 $a = b$이고 $p = q$입니다. 있으면 가장 작은 것 $i$는 $1$ 이상입니다.
:::

:::hint
$q$의 $i - 1$부터 $b$까지의 부분이 지나는 변 가운데 $p(i - 1)$을 포함하는 것은 $\{q(i - 1), q(i)\}$ 하나뿐이고, 그것은 $\{p(i - 1), p(i)\}$와 다릅니다.
:::

:::proof
이 증명에서 "걸음의 (n)"은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (n)을, "나무의 (n)"은 [[tree|나무와 숲]]의 (n)을 뜻한다. 걸음 $w$의 $c$부터 $d$까지의 부분은 정의에 의해 $i$에서의 값이 $w(c + i)$인 함수이므로, 그것이 지나는 변은 $c + 1 \le j \le d$인 $j$에 대한 $\{w(j - 1), w(j)\}$이다. 거꾸로 간 걸음은 지나는 변이 원래 걸음의 것과 같다(걸음의 (2)의 (i)).

**(1)의 증명.** 걸음의 (1)의 (ii)에 의해 $0$에서의 값이 $u$인 길이 $0$인 걸음 $\{0\} \to V$는 $u$에서 $u$로 가는 경로이다. $p$가 $u$에서 $u$로 가는 길이 $k$인 경로이면 $p(0) = u = p(k)$이고 $p$는 단사이므로 $k = 0$이다. 걸음의 (1)의 (ii)에 의해 길이 $0$인 걸음은 위의 것뿐이므로 $p$는 그것이다.

**(2)의 증명.** 먼저 $G$가 숲이라 하자. $u, v \in V$이고 $p$, $q$가 $u$에서 $v$로 가는 $G$의 경로이며 그 길이가 $a$, $b$라 하자. $p \ne q$라고 가정하여 모순을 이끌어 낸다. $a$와 $b$ 가운데 크지 않은 것을 $m$이라 하고
$$
\begin{aligned}
D = \{i \in \mathbb{Z} :{} & 0 \le i \le m, \\
& p(i) \ne q(i)\}
\end{aligned}
$$
라 하자.

$D = \emptyset$이라 하자. 그러면 $0 \le i \le m$에서 $p(i) = q(i)$이다. $a < b$이면 $m = a$이고 $q(a) = p(a) = v = q(b)$인데 $a$와 $b$는 $\{0, \dots, b\}$의 서로 다른 원소이므로 $q$가 단사라는 것에 어긋난다. 같은 논법으로 $b < a$도 아니므로 (Z5)에 의해 $a = b = m$이다. 그러면 $p$와 $q$는 정의역 $\{0, \dots, a\}$가 같고 모든 점에서 값이 같으므로 $p = q$가 되어 가정에 어긋난다.

따라서 $D \ne \emptyset$이다. $D$는 $0$으로 아래로 유계이므로 [[well-ordering-principle|정렬 원리]]의 3에 의해 최소 원소 $i$가 있다. $p(0) = u = q(0)$이므로 $i \ne 0$이고, (Z5)와 (Z1)에 의해 $i \ge 1$이다. $0 \le i - 1 < i \le m$이고 $i - 1 \in D$이면 최소 원소 $i$가 $i \le i - 1$을 만족해야 하는데 이것은 $i - 1 < i$((L3))와 함께 (L1)에 어긋나므로, $i - 1 \notin D$, 곧 $p(i - 1) = q(i - 1)$이다. 이 꼭짓점을 $z$라 하고 $e = \{z, p(i)\}$라 하자. $1 \le i \le a$이므로 $e$는 $p$가 지나는 변이고 $e \in E$이다.

걸음의 (2)의 (iii)에 의해 $q$의 $i - 1$부터 $b$까지의 부분 $q_1$은 $z$에서 $v$로 가는 걸음이고, $p$의 $i$부터 $a$까지의 부분은 $p(i)$에서 $v$로 가는 걸음이며 걸음의 (2)의 (i)에 의해 그것을 거꾸로 간 걸음 $p_1$은 $v$에서 $p(i)$로 가는 걸음이다. 걸음의 (2)의 (ii)에 의해 $q_1$과 $p_1$을 이은 걸음 $r$은 $z$에서 $p(i)$로 가는 걸음이고, $r$이 지나는 변은 $q_1$과 $p_1$이 지나는 변이다. 이 변이 모두 $e$와 다르다는 것을 보이자.

- $q_1$이 지나는 변은 $i \le j \le b$인 $j$에 대한 $\{q(j - 1), q(j)\}$이다. 이것이 $z = q(i - 1)$을 포함하면 $q$가 단사이므로 $j - 1 = i - 1$이거나 $j = i - 1$인데, $j \ge i > i - 1$이므로 $j = i$이다. $j = i$이면 변은 $\{z, q(i)\}$이고, 이것이 $e = \{z, p(i)\}$와 같다면 [[graph|그래프]]의 (2)의 (i)에 의해 $z \ne q(i)$, $z \ne p(i)$이므로 그래프의 (1)의 (iii)에 의해 $q(i) = p(i)$가 되어 $i \in D$에 어긋난다. $z$를 포함하지 않는 변은 $z \in e$이므로 $e$가 아니다.
- $p_1$이 지나는 변은 $i + 1 \le j \le a$인 $j$에 대한 $\{p(j - 1), p(j)\}$이다. 이것이 $z = p(i - 1)$을 포함하면 $p$가 단사이므로 $j - 1 = i - 1$이거나 $j = i - 1$인데, 둘 다 $j \ge i + 1$에 어긋난다. 따라서 이 변은 $z$를 포함하지 않고 $e$가 아니다.

그러므로 $r$이 지나는 변은 모두 $E - \{e\}$의 원소이고, $r$이 지나는 꼭짓점은 $V$의 원소이다. [[subgraph|부분그래프]]의 (2)의 (i)에 의해 $G - e = (V, E - \{e\})$는 $G$의 부분그래프이므로 걸음의 (5)의 (i)에 의해 $r$은 $G - e$의 걸음이고, $z$와 $p(i)$는 $G - e$에서 이어져 있다. 나무의 (1)의 (i)에 의해 $e$는 $G$의 어떤 사이클이 지나는 변이다. 이것은 $G$가 숲이라는 것에 어긋나므로 $p = q$이다.

거꾸로 모든 $u, v \in V$에 대하여 $u$에서 $v$로 가는 경로가 많아야 하나라 하고, $G$에 길이 $k$인 사이클 $w$가 있다고 하자. [[cycle-in-a-graph|그래프의 사이클]]의 (4)의 (i)에 의해 $w$의 $0$부터 $k - 1$까지의 부분 $p$는 $w(0)$에서 $w(k - 1)$로 가는 길이 $k - 1$인 경로이고 $\{w(k - 1), w(0)\} \in E$이다. 걸음의 (1)의 (iii)에 의해 $w(0)$에서 $w(k - 1)$로 가는 길이 $1$인 걸음 $q$가 있고, 걸음의 (1)의 (iv)에 의해 $q(0) \ne q(1)$이므로 $q$는 경로이다. $k \ge 3$이므로 $k - 1 \ge 2$이고 (Z7)과 (Z5)에 의해 $k - 1 \ne 1$이다. 걸음의 (1)의 (i)에 의해 길이는 걸음에서 하나로 정해지므로 $p \ne q$이다. 이것은 가정에 어긋나므로 $G$에는 사이클이 없고, $G$는 숲이다.

**(3)의 증명.** 정의에 의해 $G$가 나무인 것은 정확히 $G$가 연결 그래프이고 숲일 때이다. $G$가 연결 그래프인 것은 정의에 의해 정확히 모든 $u, v \in V$가 이어져 있을 때, 곧 걸음의 (3)에 의해 모든 $u, v \in V$에 대하여 $u$에서 $v$로 가는 경로가 있을 때이다. $G$가 숲인 것은 (2)에 의해 정확히 모든 $u, v \in V$에 대하여 그 경로가 많아야 하나일 때이다. 두 조건을 합치면 (3)이다.
:::

## 예시와 반례

:::example[나무에서 두 꼭짓점을 잇는 경로]
꼭짓점 집합이 $V = \{1, 2, 3, 4, 5, 6\}$이고 변 집합 $E$가 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{3, 5\}$, $\{5, 6\}$의 다섯 변으로 이루어진 그래프 $T$는 나무입니다. 변이 없는 그래프 $(V, \emptyset)$은 [[tree|나무와 숲]]의 (4)에 의해 숲이고, 여기에 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{3, 5\}$, $\{5, 6\}$을 차례로 더할 때마다 더하는 변의 한 끝($2$, $3$, $4$, $5$, $6$)은 그때까지 이웃이 없어 그 꼭짓점 하나가 연결 성분이므로([[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (4)의 (i)) 다른 끝과 이어져 있지 않습니다. [[tree|나무와 숲]]의 (6)에 의해 그래프는 매번 숲으로 남고, 모든 꼭짓점이 $3$과 이어져 있으므로 $T$는 연결 그래프입니다. (3)에 의해 $1$에서 $6$으로 가는 경로는 하나뿐이고, 그것은 $1, 2, 3, 5, 6$입니다. $4$에서 $6$으로 가는 경로는 $4, 3, 5, 6$입니다. 두 경로는 꼭짓점 $3$과 $5$, 변 $\{3, 5\}$와 $\{5, 6\}$을 함께 지납니다.
:::

:::counterexample[나무 T 에서 1 에서 3 으로 가는 두 걸음]
(3)의 경로를 걸음으로 바꾸면 성립하지 않는 나무가 있습니다. 위 예시의 나무 $T$에서 $1$에서 $3$으로 가는 걸음은 경로 $1, 2, 3$ 말고도 $1, 2, 1, 2, 3$이 있습니다. 둘째 것은 꼭짓점 $1$과 $2$를 두 번 지나므로 경로가 아닙니다. [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (3)이 이런 걸음에서 되풀이되는 부분을 잘라 낸 경로가 첫째 것입니다.
:::

## 확인 질문

:::check[숲에서 두 꼭짓점 사이에 경로가 하나도 없을 수 있는가?]
있습니다. $(\{1, 2\}, \emptyset)$은 [[tree|나무와 숲]]의 (4)에 의해 숲이고, $1$에서 $2$로 가는 걸음은 지나는 변이 있어야 하므로 없습니다. 길이가 $1$ 이상인 걸음은 변 $\{w(0), w(1)\}$을 지나고, 길이 $0$인 걸음은 시작점과 끝점이 같기 때문입니다. 그래서 (2)는 "많아야 하나"이고, "정확히 하나"인 (3)에는 연결 그래프라는 조건이 더 들어 있습니다.
:::

:::check[나무 G 의 두 꼭짓점 u, v 가 인접하면 u 에서 v 로 가는 경로는 무엇인가?]
$0$에서 $u$, $1$에서 $v$인 길이 $1$인 걸음입니다. [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (1)의 (iii)에 의해 이 걸음이 있고, 같은 항목의 (1)의 (iv)에 의해 $u \ne v$이므로 단사여서 경로입니다. (3)에 의해 $u$에서 $v$로 가는 경로는 이것 하나뿐이므로, $u$에서 $v$로 가는 길이 $2$ 이상의 경로는 없습니다.
:::
