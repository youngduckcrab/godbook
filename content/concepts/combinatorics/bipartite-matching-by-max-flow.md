---
title: 최대 흐름으로 이분 매칭 찾기
title_en: Bipartite Matching by Maximum Flow
aliases: [이분 매칭, 흐름으로 매칭 구하기, 이분 그래프의 최대 매칭, bipartite matching, matching via network flow, maximum bipartite matching]
kind: theorem
field: combinatorics
msc: ["05C70", "05C21", "90C35"]
level: undergrad
summary: 이분 그래프의 두 쪽에 원천과 도착점을 붙여 용량이 모두 1 인 네트워크를 만들면, 매칭과 값이 모두 정수인 흐름이 일대일로 맞고 매칭의 크기가 흐름의 값이 된다. 늘리는 경로는 증가 경로에 대응하며, 늘리는 횟수는 꼭 최대 매칭의 크기이다.
requires: [flow-network, cut-in-a-flow-network, residual-network, max-flow-min-cut-theorem, ford-fulkerson-algorithm, edmonds-karp-algorithm, graph, bipartite-graph, walk-and-path-in-a-graph, matching-and-hall-theorem, maximum-matching-and-augmenting-path, sum-over-a-finite-set, even-and-odd, well-ordering-principle]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "11.3절 Bipartite Matching, p.355–357"
    checked: original
    note: "같은 네트워크로 (1), (2)를 보이고, 꼭짓점마다 들어오거나 나가는 양이 많아야 1 이라는 것에서 매칭을 얻는 것도 같다. (4)의 늘리는 경로와 대칭차는 p.356 에서 말로 설명한다. 늘리는 횟수가 V 번 이하이고 시간이 O(VE) 라는 것도 p.356 에 있으며, (3)은 횟수를 꼭 m 번으로 적는다. 출처는 이 항목의 증가 경로를 alternating path 라 부른다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Matchings in Bipartite Graphs, source/s_flowapplications_bip-match.ptx:2–107"
    checked: original
    note: "같은 네트워크를 만들고, 값이 정수인 흐름에서 가득 찬 변이 매칭을 이룬다고 적는다(42행). 예시 '한 사람이 자리를 옮겨 주는 늘리기'는 60–84행의 늘리기와 같은 발상이다. 확인 질문 '사람이 $|A|$명일 때 모두 일을 맡을 수 있는지 흐름으로 어떻게 판정하나요?'가 묻는 것을 출처는 홀의 정리로 다룬다(94–106행)."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.11 Directed Graphs, Corollary 5.11.8 의 증명, p.133–134"
    checked: original
    note: "같은 네트워크로 최대 매칭의 크기와 꼭짓점 덮개의 최소 크기가 같다는 것을 이끌어 낸다. 이 항목은 꼭짓점 덮개를 다루지 않는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$G = (V, E)$는 [[graph|그래프]]이고 $(A, B)$는 그 [[bipartite-graph|이분할]]이다. 매칭은 [[matching-and-hall-theorem|매칭과 홀의 정리]]의 것이고, 매칭의 크기 $|M|$, 최대 매칭, $M$-증가 경로, 대칭차 $\triangle$는 [[maximum-matching-and-augmenting-path|최대 매칭과 증가 경로]]의 것이다.

**매칭의 네트워크.** $V$에 속하지 않는 서로 다른 두 대상 $s$, $t$를 잡고, $V \cup \{s, t\}$ 위의 [[flow-network|흐름 네트워크]]를 다음 용량으로 정한다.

- $a \in A$마다 $c(s, a) = 1$이고, $b \in B$마다 $c(b, t) = 1$이다.
- $a \in A$, $b \in B$이고 $\{a, b\} \in E$이면 $c(a, b) = 1$이다.
- 그 밖의 쌍의 용량은 $0$이다.

이것을 $N_G$로 쓴다. 매칭 $M$에 대하여 함수 $f_M$을 다음과 같이 정한다. $a \in A$, $b \in B$이고 $\{a, b\} \in M$이면 $f_M(s, a) = f_M(a, b) = f_M(b, t) = 1$이고, 이렇게 정해지지 않은 쌍에서는 $0$이다.

다음이 성립한다. 늘리는 경로와 늘리기는 [[residual-network|남은 용량과 늘리는 경로]]의 것이다.

1. (매칭과 정수 흐름) $M$에 $f_M$을 대응시키는 함수는 $G$의 매칭 전체의 집합에서 $N_G$의 값이 모두 정수인 흐름 전체의 집합으로 가는 전단사이고, $\operatorname{val}(f_M) = |M|$이다.
2. (크기와 값) $G$의 최대 매칭의 크기, $N_G$의 최대 흐름의 값, $N_G$의 최소 절단의 용량은 모두 같다. $M$이 최대 매칭인 것은 정확히 $f_M$이 최대 흐름일 때이다.
3. (횟수) $G$의 최대 매칭의 크기를 $m$이라 하자. 영 흐름에서 시작한 [[ford-fulkerson-algorithm|포드–풀커슨 방법]]은 어느 규칙을 쓰든 한 번에 값을 $1$씩 늘리며 꼭 $m$번 늘린 뒤에 멈춘다. $m \le |A|$이고 $m \le |B|$이다. 너비 우선 규칙을 쓰고 [[edmonds-karp-algorithm|에드먼즈–카프 알고리즘]]의 (6)처럼 읽으면 읽는 칸은 모두 $2(|V| + |E|)(m + 1)$개 이하이다.
4. (늘리는 경로는 증가 경로이다) $M$이 매칭이라 하자. $\gamma$가 $f_M$의 늘리는 경로이면 $\gamma$에서 처음의 $s$와 마지막의 $t$를 뺀 열은 $A$에서 시작하는 $M$-증가 경로이다. 거꾸로 $A$에서 시작하는 $M$-증가 경로의 앞에 $s$를, 뒤에 $t$를 붙이면 $f_M$의 늘리는 경로이다. 그 경로를 따라 늘린 흐름은 $f_{M \triangle D}$이고, $D$는 그 증가 경로가 지나는 변 전체의 집합이다.
:::

:::english
Let $G = (V, E)$ be a graph with bipartition $(A, B)$. Matchings are as in "matchings and Hall's theorem"; the size $|M|$ of a matching, maximum matchings, $M$-augmenting paths and the symmetric difference $\triangle$ are as in "maximum matchings and augmenting paths".

**The network of matchings.** Take two distinct objects $s$, $t$ not in $V$, and define a flow network on $V \cup \{s, t\}$ with the following capacities.

- $c(s, a) = 1$ for every $a \in A$, and $c(b, t) = 1$ for every $b \in B$.
- $c(a, b) = 1$ if $a \in A$, $b \in B$ and $\{a, b\} \in E$.
- All other pairs have capacity $0$.

Denote it by $N_G$. For a matching $M$, define a function $f_M$ as follows: if $a \in A$, $b \in B$ and $\{a, b\} \in M$, then $f_M(s, a) = f_M(a, b) = f_M(b, t) = 1$, and $f_M$ is $0$ on all pairs not assigned in this way.

The following hold. Augmenting paths and augmentation are as in "residual capacities and augmenting paths".

1. (Matchings and integral flows) The function sending $M$ to $f_M$ is a bijection from the set of matchings of $G$ to the set of flows in $N_G$ all of whose values are integers, and $\operatorname{val}(f_M) = |M|$.
2. (Size and value) The size of a maximum matching of $G$, the value of a maximum flow in $N_G$ and the capacity of a minimum cut of $N_G$ are all equal. A matching $M$ is maximum if and only if $f_M$ is a maximum flow.
3. (Number of augmentations) Let $m$ be the size of a maximum matching of $G$. Starting from the zero flow, the Ford–Fulkerson method with any rule increases the value by $1$ each time and halts after exactly $m$ augmentations. We have $m \le |A|$ and $m \le |B|$. With the breadth-first rule, reading cells as in (6) of "the Edmonds–Karp algorithm", at most $2(|V| + |E|)(m + 1)$ cells are read in total.
4. (Augmenting paths are $M$-augmenting paths) Let $M$ be a matching. If $\gamma$ is an augmenting path for $f_M$, then removing the initial $s$ and the final $t$ from $\gamma$ gives an $M$-augmenting path starting in $A$. Conversely, putting $s$ before and $t$ after an $M$-augmenting path starting in $A$ gives an augmenting path for $f_M$. The flow obtained by augmenting along it is $f_{M \triangle D}$, where $D$ is the set of all edges traversed by the $M$-augmenting path.
:::

## 직관

사람이 몇 명 있고 일이 몇 개 있습니다. 사람마다 할 수 있는 일이 정해져 있고, 한 사람은 일을 하나만, 한 일은 한 사람만 맡습니다. 되도록 많은 사람에게 일을 주려면 어떻게 할까요?

물을 흘려보내는 문제로 바꿉니다. 원천에서 사람마다 용량 $1$인 관을 잇고, 사람에서 할 수 있는 일로 관을 잇고, 일마다 도착점으로 용량 $1$인 관을 잇습니다. 원천에서 사람으로 가는 관이 $1$뿐이므로 한 사람이 일을 둘 맡을 수 없고, 일에서 도착점으로 가는 관이 $1$뿐이므로 한 일을 둘이 맡을 수 없습니다. 흐르는 양을 쪼개지 않고 $0$ 아니면 $1$로만 보내면, 물이 지나는 가운데 관들이 곧 짝짓기입니다.

쪼개서 보내면 더 많이 보낼 수 있지 않을까 하는 걱정은 정수 흐름에 관한 사실이 없애 줍니다. 용량이 정수이면 값이 가장 큰 흐름 가운데 정수인 것이 있습니다.

알고리즘이 하는 일도 사람의 말로 옮길 수 있습니다. 아직 일이 없는 사람이 할 수 있는 일을 고르는데, 그 일이 이미 다른 사람의 것이면 그 사람에게 다른 일을 찾아보라고 합니다. 이 부탁이 이어지다가 비어 있는 일에 닿으면 모두 한 칸씩 옮기고 한 사람이 더 일을 맡습니다. 물리는 화살표가 바로 "그 일을 내놓으라"는 부탁입니다.

:::figure{name="bipartite-matching-by-max-flow" alt="원천 s, 왼쪽의 1과 2, 오른쪽의 3과 4, 도착점 t로 된 네트워크. s, 1, 3, t를 잇는 화살표가 파랑으로 굵고, 다음 늘리는 경로 s, 2, 3, 1, 4, t가 주황 점선으로 그려져 있으며 3에서 1로 갈 때 흐름을 물린다."}
아래 첫 예시의 그래프에서 만든 $N_G$입니다. 굵은 파랑 화살표는 $f_M$의 값이 $1$인 곳이고, 그 가운데 $A$에서 $B$로 가는 것이 매칭 $M$입니다. 주황 점선은 다음에 쓸 늘리는 경로입니다. 늘린 횟수를 $1$에서 $2$로 올리면 $1$이 $3$을 내놓고 $4$로 옮기며, 양 끝의 $s$와 $t$를 뺀 $2, 3, 1, 4$는 $M$-증가 경로입니다.
:::

## 증명

:::idea
용량이 $1$인 관에서 정수 흐름의 값은 $0$ 아니면 $1$이다. $a$로 들어오는 것이 많아야 $1$이므로 $a$에서 나가는 것도 많아야 하나이고, $b$에서도 같다.
:::

:::hint
$N_G$에서 $a \in A$로 들어오는 화살표는 $(s, a)$ 하나뿐이고 $b \in B$에서 나가는 화살표는 $(b, t)$ 하나뿐이다.
:::

:::hint
(4)에서는 $f_M$의 남은 용량이 $1$인 쌍을 모두 적어 보라.
:::

:::proof
[[residual-network|남은 용량과 늘리는 경로]]의 번호는 "RE", [[ford-fulkerson-algorithm|포드–풀커슨 방법]]의 번호는 "FF"를 붙여 인용한다. $(A, B)$가 이분할이므로 모든 변은 $a \in A$, $b \in B$인 $\{a, b\}$로 한 가지로 적힌다. 정수의 계산과 순서는 [[well-ordering-principle|정렬 원리]]의 진술의 것을 쓴다.

**(1)** $M$이 매칭이라 하자. $f_M$의 값은 $0$이거나 $1$이고, $1$인 쌍의 용량은 $1$이다. $a \in A$가 $M$의 변에 속하면 매칭과 홀의 정리의 (1)의 (iii)에 의해 그런 변은 하나이므로 $a$로 $1$이 들어오고 $1$이 나간다. 속하지 않으면 둘 다 $0$이다. $b \in B$에서도 같다. 따라서 $f_M$은 흐름이다. 값은 $f_M(s, a) = 1$인 $a$의 개수, 곧 $M$의 변에 속하는 $a \in A$의 개수이고, 그런 $a$마다 $M$의 변이 하나이며 변마다 $A$의 끝이 하나이므로 $|M|$이다.

$M = \{\{a, b\} : a \in A,\ b \in B,\ f_M(a, b) = 1\}$이므로 $f_M$에서 $M$이 정해지고, 대응은 단사이다.

$f$가 값이 모두 정수인 흐름이라 하자. 용량이 $1$ 이하이므로 값은 $0$이거나 $1$이고, 값이 $1$인 쌍은 화살표이다. $a \in A$에서 보존은
$$
f(s, a) = \sum_{b \in B} f(a, b) \le 1
$$
이므로, [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)에 의해 $f(a, b) = 1$인 $b$는 많아야 하나이고 그런 $b$가 있는 것은 정확히 $f(s, a) = 1$일 때이다. $b \in B$에서도 $f(b, t) = \sum_{a \in A} f(a, b) \le 1$이므로 $f(a, b) = 1$인 $a$는 많아야 하나이고 그런 $a$가 있는 것은 정확히 $f(b, t) = 1$일 때이다. 따라서 $M = \{\{a, b\} : a \in A,\ b \in B,\ f(a, b) = 1\}$은 매칭이고 $f = f_M$이다.

**(2)** $N_G$의 용량은 정수이므로 FF (2)의 (i)에 의해 값이 모두 정수인 최대 흐름이 있고, (1)에 의해 그것은 어떤 매칭 $M_0$의 $f_{M_0}$이다. 모든 매칭 $M$에서 $|M| = \operatorname{val}(f_M) \le \operatorname{val}(f_{M_0}) = |M_0|$이므로 $M_0$은 최대 매칭이고, 그 크기는 최대 흐름의 값이다. [[max-flow-min-cut-theorem|최대 흐름 최소 절단 정리]]의 (3)에 의해 이것은 최소 절단의 용량이다. 매칭 $M$이 최대 매칭인 것은 정확히 $|M| = |M_0|$일 때, 곧 $\operatorname{val}(f_M)$이 최대 흐름의 값일 때이다.

**(3)** FF (2)의 (i)에 의해 멈추고, 그때까지의 흐름은 RE (4)에 의해 모두 값이 정수이다. $N_G$에는 서로 반대인 두 화살표가 없으므로 $r_f(u, v) + r_f(v, u) = c(u, v) + c(v, u) \le 1$이고, 남은 용량은 $1$ 이하이다. RE (4)에 의해 $\eta$는 $1$ 이상인 정수이므로 $\eta = 1$이다. 값은 $0$에서 시작해 한 번에 $1$씩 커져 (2)에 의해 $m$에서 멈추므로 횟수는 $m$이다.

$\{s\}$와 $A \cup B \cup \{s\}$는 절단이고 그 용량은 $|A|$와 $|B|$이므로 [[cut-in-a-flow-network|절단과 그 용량]]의 (2)에 의해 $m \le |A|$이고 $m \le |B|$이다. $N_G$의 화살표는 $|A| + |B| + |E| = |V| + |E|$개이다. 에드먼즈–카프 알고리즘의 (6)에 의해 탐색 한 번에 $2(|V| + |E|)$칸 이하를 읽고, 탐색은 늘릴 때마다 한 번과 마지막의 한 번으로 $m + 1$번이다.

**(4)** $f = f_M$이라 하자. 남은 용량의 정의에서 $D_f$의 화살표는 다음과 같다. $a \in A$, $b \in B$이다.

- $M$이 $a$를 덮지 않으면 $(s, a)$, 덮으면 $(a, s)$.
- $\{a, b\} \in E - M$이면 $(a, b)$, $\{a, b\} \in M$이면 $(b, a)$.
- $M$이 $b$를 덮지 않으면 $(b, t)$, 덮으면 $(t, b)$.

$\gamma$가 길이 $k$인 늘리는 경로라 하자. $\gamma$는 단사이므로 $s$와 $t$를 처음과 마지막에만 지난다. $s$에서 $t$로 가는 화살표는 없으므로 $k \ge 2$이고, $0 \le i \le k - 2$에서 $p(i) = \gamma(i + 1)$로 두면 $p$는 $V$의 꼭짓점의 단사인 열이며 이웃한 두 항은 $G$의 변을 이룬다. 곧 $p$는 $G$의 [[walk-and-path-in-a-graph|경로]]이다. $\gamma$의 첫 화살표에서 $p(0) \in A$이고 $M$은 $p(0)$을 덮지 않는다. 마지막 화살표에서 $p(k - 2) \in B$이고 $M$은 $p(k - 2)$를 덮지 않는다. 따라서 $p$의 길이는 $1$ 이상이다. [[bipartite-graph|이분 그래프]]의 (3)에 의해 $p(i - 1) \in A$인 것은 정확히 $i - 1$이 짝수일 때, 곧 $i$가 홀수일 때이다([[even-and-odd|짝수와 홀수]]). $A$에서 $B$로 가는 $D_f$의 화살표의 변은 $M$에 없고 $B$에서 $A$로 가는 것의 변은 $M$에 있으므로, $\{p(i - 1), p(i)\} \in M$인 것은 정확히 $i$가 짝수일 때이다. 따라서 $p$는 $M$-증가 경로이다.

거꾸로 $p$가 $p(0) \in A$인 길이 $l$의 $M$-증가 경로라 하자. 최대 매칭과 증가 경로의 (3)의 (ii)에 의해 $l$은 홀수이므로 $p(l) \in B$이다. 홀수 $i$에서 $p(i - 1) \in A$이고 변이 $M$에 없으며, 짝수 $i$에서 $p(i - 1) \in B$이고 변이 $M$에 있으므로 $(p(i - 1), p(i))$는 모두 $D_f$의 화살표이다. $M$이 $p(0)$과 $p(l)$을 덮지 않으므로 $(s, p(0))$과 $(p(l), t)$도 $D_f$의 화살표이다. $s$와 $t$는 $V$에 없으므로 붙인 열은 단사이고, 늘리는 경로이다.

이 경로를 따라 늘린 흐름을 $f'$이라 하자. (3)에서처럼 $\eta = 1$이다. 홀수 $i$의 화살표 $(a, b) = (p(i - 1), p(i))$에서는 $f(b, a) = 0$이므로 $f'(a, b) = f(a, b) + 1 = 1$이다. 짝수 $i$의 화살표 $(b, a)$에서는 $f(a, b) = 1$이므로 물리는 양이 $1$이고 $f'(a, b) = 0$이다. 지나지 않는 변에서는 값이 그대로이다. 따라서 $f'(a, b) = 1$인 변 $\{a, b\}$ 전체는 $(M - D) \cup (D - M) = M \triangle D$이다. RE (2)와 (4)에 의해 $f'$은 값이 정수인 흐름이므로 (1)에 의해 이 변들의 집합은 매칭이고 $f' = f_{M \triangle D}$이다.
:::

## 예시와 반례

:::example[한 사람이 자리를 옮겨 주는 늘리기]
$A = \{1, 2\}$, $B = \{3, 4\}$이고 변이 $\{1, 3\}$, $\{1, 4\}$, $\{2, 3\}$이라 합시다. $M = \{\{1, 3\}\}$에서 시작합니다. $2$는 $3$하고만 이어지는데 $3$은 이미 $1$의 것입니다.

잔여 그래프에서 $s$에서 나가는 화살표는 $(s, 2)$뿐이고, $2$에서 $3$으로, $3$에서 물리는 화살표를 따라 $1$로, $1$에서 $4$로, $4$에서 $t$로 갑니다. 늘리기 전후는 다음과 같습니다.

| 화살표 | 늘리기 전 | 늘린 뒤 |
|---|---|---|
| $(s, 1)$ | $1$ | $1$ |
| $(s, 2)$ | $0$ | $1$ |
| $(1, 3)$ | $1$ | $0$ |
| $(1, 4)$ | $0$ | $1$ |
| $(2, 3)$ | $0$ | $1$ |
| $(3, t)$ | $1$ | $1$ |
| $(4, t)$ | $0$ | $1$ |

양 끝을 뺀 $2, 3, 1, 4$가 $M$-증가 경로이고, 지나는 변의 집합은 $D = \{\{2, 3\}, \{1, 3\}, \{1, 4\}\}$입니다. 새 매칭은 $M \triangle D = \{\{2, 3\}, \{1, 4\}\}$이고 크기는 $2$입니다.
:::

:::counterexample[정수가 아닌 최대 흐름]
$A = \{1, 2\}$, $B = \{3, 4\}$이고 네 쌍이 모두 변이라 합시다. $s$에서 $1$과 $2$로 $1$씩, 가운데 네 화살표에 $\frac{1}{2}$씩, $3$과 $4$에서 $t$로 $1$씩 보낸 것은 값이 $2$인 최대 흐름입니다. 그러나 가운데의 흐름은 어느 매칭도 가리키지 않습니다. 최대 흐름이라고 해서 모두 매칭을 주는 것이 아니고, 값이 정수인 것을 골라야 합니다. 포드–풀커슨 방법이 주는 것은 늘 정수입니다.
:::

:::counterexample[원천 쪽의 용량을 크게 잡을 때]
변이 $\{1, 3\}$과 $\{1, 4\}$이고 $A = \{1\}$, $B = \{3, 4\}$인 그래프에서 $c(s, 1)$을 $2$로 바꾸면 값이 $2$인 정수 흐름이 있습니다. 사람 $1$이 일 $3$과 $4$를 모두 맡는 흐름이고, 두 변은 $1$을 함께 가지므로 매칭이 아닙니다.
:::

## 역사와 맥락

(4)에 의해 $f_M$의 늘리는 경로가 없다는 것은 $A$에서 시작하는 $M$-증가 경로가 없다는 것과 같습니다. 매칭이 최대인 것은 정확히 증가 경로가 없을 때라는 사실은 이분 그래프가 아닌 그래프에서도 성립하고, [[berge-theorem|베르주의 정리]]가 이것입니다. 최소 절단 쪽을 꼭짓점 덮개로 바꾸어 읽으면 [[konig-matching-theorem|쾨니그의 정리]]와 만납니다.

## 확인 질문

:::check[변이 없는 그래프에서는 어떻게 되나요?]
매칭은 $\emptyset$ 하나이고, $f_\emptyset$은 영 흐름입니다. $A$의 꼭짓점에서 나가는 화살표가 없고 $s$에서 $t$로 바로 가는 화살표도 없으므로 늘리는 경로가 없습니다. $m = 0$이고 한 번도 늘리지 않습니다. $A$나 $B$가 공집합일 때도 변이 없으므로 같습니다.
:::

:::check[사람이 $|A|$명일 때 모두 일을 맡을 수 있는지 흐름으로 어떻게 판정하나요?]
최대 흐름의 값이 $|A|$인지 보면 됩니다. (2)에 의해 그 값은 최대 매칭의 크기이고, 크기가 $|A|$인 매칭은 변마다 $A$의 끝이 서로 다르므로 $A$의 모든 꼭짓점을 덮습니다. 이것은 $\{s\}$가 최소 절단이라는 것과도 같습니다.
:::
