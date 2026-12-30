---
title: 퀴버의 허용 순서
title_en: Admissible Orderings of the Vertices of a Quiver
aliases: [허용 순서, 싱크의 열, 소스의 열, 꼭짓점의 허용 나열, 싱크에서 화살표 뒤집기, admissible ordering, admissible sequence of sinks, sink sequence, reversing arrows at sinks]
kind: theorem
field: ring-theory
msc: ["16G20", "05C20"]
level: undergrad
summary: 싱크를 하나 골라 거기에 붙은 화살표를 모두 뒤집는 일을 되풀이한다. 모든 꼭짓점을 한 번씩 거치는 순서가 있는 것은 퀴버에 방향 있는 순환이 없는 것과 같고, 한 바퀴를 돌면 화살표마다 두 번 뒤집혀 처음의 퀴버로 돌아온다. 바탕 그래프가 숲이면 싱크에서 뒤집기만 되풀이해 아무 방향으로나 옮겨 갈 수 있다.
requires: [quiver, reflections-on-dimension-vectors, path-in-a-quiver, subgraph, components-of-a-graph, tree]
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "3.1 Orientations, Lemma 3.1.1, p.8"
    checked: original
    note: "출처는 i_p 가 앞의 꼭짓점들에서 차례로 뒤집은 퀴버의 싱크일 때 순서를 admissible 이라 하고, 그때 한 바퀴를 돌면 Q 로 돌아온다고 적는다. Lemma 3.1.1 은 허용 순서가 있는 것과 방향 있는 순환이 없는 것이 같다는 것이고, 출처의 증명은 한쪽 방향을 꼭짓점의 개수에 대한 귀납으로 보인다. 이 항목은 허용 순서가 되는 조건을 화살표마다의 앞뒤로 먼저 적고((2)의 (i)), 두 방향을 모두 경로의 항목의 나열에서 얻는다. 싱크의 열과 소스의 열은 이 항목이 붙인 이름이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Definition 5.25, p.90; 5.8 Proof of Gabriel's theorem 의 첫 두 문단, p.94"
    checked: original
    note: "출처는 싱크에 가장 큰 번호를 주고 그것을 지운 퀴버에서 되풀이해 번호를 매기고, 번호가 큰 꼭짓점부터 뒤집으면 화살표마다 두 번 뒤집혀 처음의 퀴버로 돌아온다고 적는다. (1)의 (i)과 (3)의 되풀이가 이것이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체 위 무작위 표현의 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$는 [[quiver|퀴버]]이고 $n = |Q_0|$이다. 고리, 반대 퀴버 $Q^{\mathrm{op}}$, 방향만 바꾼 퀴버, 단순 퀴버, 이음 그래프 $G_Q$는 그 항목의 것이다. 싱크, 소스, 한 꼭짓점에 붙은 화살표를 모두 뒤집은 퀴버 $\sigma_iQ$는 [[reflections-on-dimension-vectors|차원벡터의 반사]]의 것이고, 비순환 퀴버는 [[path-in-a-quiver|퀴버의 경로와 방향 있는 순환]]의 것, 숲은 [[tree|나무와 숲]]의 것이다.

**차례로 뒤집기.** $T \ge 0$이고 $j_1, \dots, j_T$가 $Q$의 꼭짓점의 열이라 하자. $Q^{[0]} = Q$로 두고, $1 \le t \le T$이면 $Q^{[t]} = \sigma_{j_t}(Q^{[t-1]})$로 둔다. $1 \le t \le T$인 모든 $t$에서 $j_t$가 $Q^{[t-1]}$의 싱크일 때 $j_1, \dots, j_T$를 $Q$의 **싱크의 열**이라 하고, 모든 $t$에서 $j_t$가 $Q^{[t-1]}$의 소스일 때 $Q$의 **소스의 열**이라 한다. $T = 0$인 빈 열은 둘 다이다. 끝이 없는 열 $j_1, j_2, \dots$에서도 같은 식으로 모든 $t \ge 0$에서 $Q^{[t]}$를 정한다.

**허용 순서.** $Q$의 모든 꼭짓점을 한 번씩 늘어놓은 열 $i_1, \dots, i_n$이 $Q$의 싱크의 열일 때, 이 열을 $Q$의 **허용 순서**(admissible ordering)라 한다.

다음이 성립한다.

1. (뒤집히는 화살표) $j_1, \dots, j_T$가 $Q$의 꼭짓점의 열이라 하자.
   - (i) $Q^{[t]}$는 $Q$에서 화살표의 방향만 바꾼 퀴버이다. $j_1, \dots, j_T$가 서로 다르면, $Q^{[T]}$에서 시작점과 끝점이 $Q$와 다른 화살표는 정확히 양 끝 가운데 하나만 $\{j_1, \dots, j_T\}$에 속하는 화살표이다. 특히 모든 꼭짓점을 한 번씩 늘어놓은 열이면 $Q^{[n]} = Q$이다.
   - (ii) $j_1, \dots, j_T$가 $Q$의 싱크의 열인 것은 정확히 $j_T, \dots, j_1$이 $Q^{[T]}$의 소스의 열일 때이다. 이때 $Q^{[T]}$에서 $j_T, \dots, j_1$의 처음 $r$개로 차례로 뒤집은 퀴버는 $Q^{[T - r]}$이다($0 \le r \le T$).
2. (허용 순서가 있을 조건)
   - (i) $Q$의 모든 꼭짓점을 한 번씩 늘어놓은 열 $i_1, \dots, i_n$이 허용 순서인 것은 정확히, 모든 화살표 $a$에서 $\mathsf{s}(a) = i_l$, $\mathsf{t}(a) = i_m$이면 $m < l$일 때이다. 곧 화살표마다 끝점이 시작점보다 앞에 온다.
   - (ii) $Q$의 허용 순서가 있는 것은 정확히 $Q$가 비순환 퀴버일 때이다.
3. (되풀이) $i_1, \dots, i_n$이 $Q$의 허용 순서이고, $k \ge 0$, $1 \le r \le n$일 때 $j_{kn + r} = i_r$, $h_{kn + r} = i_{n + 1 - r}$이라 하자.
   - (i) 모든 $T \ge 0$에서 $j_1, \dots, j_T$는 $Q$의 싱크의 열이다. 모든 $t \ge 0$에서 $Q^{[t + n]} = Q^{[t]}$이고, $Q^{[t]}$는 비순환 퀴버이며, $j_{t + 1}, \dots, j_{t + n}$은 $Q^{[t]}$의 허용 순서이다.
   - (ii) 모든 $T \ge 0$에서 $h_1, \dots, h_T$는 $Q$의 소스의 열이고, $h_1, \dots, h_{kn + r}$로 차례로 뒤집은 퀴버는 (i)의 $Q^{[n - r]}$이다.
4. (반대 퀴버) $i_1, \dots, i_n$이 $Q$의 허용 순서인 것은 정확히 $i_n, \dots, i_1$이 $Q^{\mathrm{op}}$의 허용 순서일 때이다.
5. (숲의 방향 옮기기) $Q$가 단순 퀴버이고 $G_Q$가 숲이며 $Q'$이 $Q$에서 화살표의 방향만 바꾼 퀴버이면, $Q^{[T]} = Q'$인 $Q$의 싱크의 열 $j_1, \dots, j_T$가 있다.
:::

:::english
$Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$ is a quiver and $n = |Q_0|$. Loops, the opposite quiver $Q^{\mathrm{op}}$, quivers differing only in the direction of arrows, simple quivers and the graph $G_Q$ are those of the item on quivers. Sinks, sources and the quiver $\sigma_iQ$ obtained by reversing all arrows attached to a vertex are those of the item on reflections on dimension vectors; acyclic quivers are those of the item on paths in a quiver; and forests are those of the item on trees and forests.

**Reversing one after another.** Let $T \ge 0$ and let $j_1, \dots, j_T$ be a sequence of vertices of $Q$. Put $Q^{[0]} = Q$ and $Q^{[t]} = \sigma_{j_t}(Q^{[t-1]})$ for $1 \le t \le T$. If $j_t$ is a sink of $Q^{[t-1]}$ for every $t$ with $1 \le t \le T$, then $j_1, \dots, j_T$ is called a **sink sequence** of $Q$; if $j_t$ is a source of $Q^{[t-1]}$ for every $t$, it is called a **source sequence** of $Q$. The empty sequence with $T = 0$ is both. For an unending sequence $j_1, j_2, \dots$ the quivers $Q^{[t]}$ are defined for all $t \ge 0$ by the same formula.

**Admissible ordering.** A sequence $i_1, \dots, i_n$ listing every vertex of $Q$ once is an **admissible ordering** of $Q$ when it is a sink sequence of $Q$.

The following hold.

1. (Which arrows are reversed) Let $j_1, \dots, j_T$ be a sequence of vertices of $Q$.
   - (i) $Q^{[t]}$ differs from $Q$ only in the direction of arrows. If $j_1, \dots, j_T$ are distinct, the arrows whose source and target in $Q^{[T]}$ differ from those in $Q$ are exactly the arrows with exactly one of their two ends in $\{j_1, \dots, j_T\}$. In particular, for a sequence listing every vertex once, $Q^{[n]} = Q$.
   - (ii) $j_1, \dots, j_T$ is a sink sequence of $Q$ exactly when $j_T, \dots, j_1$ is a source sequence of $Q^{[T]}$. In that case the quiver obtained from $Q^{[T]}$ by reversing at the first $r$ terms of $j_T, \dots, j_1$ in turn is $Q^{[T - r]}$ ($0 \le r \le T$).
2. (When an admissible ordering exists)
   - (i) A sequence $i_1, \dots, i_n$ listing every vertex of $Q$ once is an admissible ordering exactly when, for every arrow $a$, $\mathsf{s}(a) = i_l$ and $\mathsf{t}(a) = i_m$ imply $m < l$. That is, the target of each arrow comes before its source.
   - (ii) $Q$ has an admissible ordering exactly when $Q$ is an acyclic quiver.
3. (Repetition) Let $i_1, \dots, i_n$ be an admissible ordering of $Q$, and for $k \ge 0$, $1 \le r \le n$ let $j_{kn + r} = i_r$ and $h_{kn + r} = i_{n + 1 - r}$.
   - (i) For every $T \ge 0$, $j_1, \dots, j_T$ is a sink sequence of $Q$. For every $t \ge 0$, $Q^{[t + n]} = Q^{[t]}$, $Q^{[t]}$ is an acyclic quiver, and $j_{t + 1}, \dots, j_{t + n}$ is an admissible ordering of $Q^{[t]}$.
   - (ii) For every $T \ge 0$, $h_1, \dots, h_T$ is a source sequence of $Q$, and the quiver obtained by reversing at $h_1, \dots, h_{kn + r}$ in turn is the $Q^{[n - r]}$ of (i).
4. (Opposite quiver) $i_1, \dots, i_n$ is an admissible ordering of $Q$ exactly when $i_n, \dots, i_1$ is an admissible ordering of $Q^{\mathrm{op}}$.
5. (Changing the orientation of a forest) If $Q$ is a simple quiver, $G_Q$ is a forest, and $Q'$ differs from $Q$ only in the direction of arrows, then there is a sink sequence $j_1, \dots, j_T$ of $Q$ with $Q^{[T]} = Q'$.
:::

## 직관

싱크는 화살표가 들어오기만 하는 꼭짓점입니다. 싱크에 붙은 화살표를 모두 뒤집으면 그 꼭짓점은 소스가 되고, 그 이웃 가운데 새로 싱크가 되는 것이 있을 수 있습니다. 물이 가장 낮은 웅덩이로 모인다고 할 때, 가장 낮은 웅덩이를 꼭대기로 들어 올리는 일을 되풀이하는 셈입니다. 웅덩이의 높이가 꼭짓점의 순서에, 물이 흐르는 방향이 화살표에 해당합니다.

모든 꼭짓점을 한 번씩 들어 올리면 화살표마다 양 끝에서 한 번씩, 모두 두 번 뒤집힙니다. 그래서 그림은 처음으로 돌아옵니다. 화살표마다 끝점이 시작점보다 먼저 들려야 한다는 것이 허용 순서의 조건이고, 방향 있는 순환이 있으면 이 조건을 순환을 따라 이을 때 어떤 꼭짓점이 자기보다 먼저 들려야 하므로 순서가 있을 수 없습니다.

(3)은 한 바퀴를 돈 뒤 같은 순서로 다시 돌 수 있다는 것이고, 거꾸로 돌면 소스를 따라가는 길이 된다는 것입니다. (5)는 숲에서는 방향이 중요하지 않다는 뜻으로 읽을 수 있습니다. 화살표 하나를 뒤집고 싶으면, 그 화살표를 끊었을 때 끝점 쪽에 남는 조각의 꼭짓점을 모두 한 번씩 거치면 됩니다.

## 증명

:::idea
고리가 아닌 화살표는 자기의 양 끝 가운데 하나에서 뒤집을 때마다 방향이 한 번 바뀐다. 그러므로 어느 순간의 방향은 그때까지 거친 양 끝의 개수로 정해진다.
:::

:::hint
$i_k$가 $Q^{[k-1]}$의 싱크라는 조건을, $i_k$에 붙은 화살표의 다른 끝이 $i_k$보다 앞에 있는 경우와 뒤에 있는 경우로 나누어 적어 보아라.
:::

:::hint
(5)에서는 방향이 다른 화살표가 하나뿐인 경우를 먼저 본다. 그 화살표를 지운 그래프에서 끝점의 연결 성분을 $S$라 하고, $S$가 유도하는 부분 퀴버의 허용 순서를 쓴다.
:::

:::proof
$\sigma_i$는 화살표의 양 끝의 집합을 바꾸지 않는다. 고리는 뒤집어도 시작점과 끝점이 그대로이고, 고리가 아닌 화살표 $a$는 $i$가 $a$의 양 끝 가운데 하나일 때에만 $\sigma_i$에서 시작점과 끝점이 서로 바뀐다. 이것을 (A)라 하자.

**(1)의 증명.** (i) 첫 문장은 (A)에서 나온다. $j_1, \dots, j_T$가 서로 다르면 고리가 아닌 화살표 $a$가 뒤집히는 횟수는 $\{j_1, \dots, j_T\}$에 속하는 $a$의 끝의 개수, 곧 $0$, $1$, $2$ 가운데 하나이고, $1$일 때에만 방향이 달라진다. 고리의 양 끝은 같은 꼭짓점이므로 하나만 속하는 일이 없고, 고리의 시작점과 끝점은 그대로이다. 모든 꼭짓점을 늘어놓았으면 양 끝이 모두 속하므로 $Q^{[n]} = Q$이다.

(ii) $1 \le t \le T$라 하자. [[reflections-on-dimension-vectors|차원벡터의 반사]]의 (3)의 (i)에 의해 $\sigma_{j_t}(Q^{[t]}) = Q^{[t-1]}$이고, $j_t$가 $Q^{[t-1]}$의 싱크인 것은 정확히 $Q^{[t]}$의 소스일 때이다. 앞의 식을 $t = T, T - 1, \dots$에 차례로 쓰면 $Q^{[T]}$에서 $j_T, \dots, j_1$의 처음 $r$개로 뒤집은 퀴버는 $Q^{[T-r]}$이다. 그러므로 $j_T, \dots, j_1$이 $Q^{[T]}$의 소스의 열이라는 것은 모든 $t$에서 $j_t$가 $Q^{[t]}$의 소스라는 것이고, 이것은 모든 $t$에서 $j_t$가 $Q^{[t-1]}$의 싱크라는 것과 같다.

**(2)의 증명.** (i) $Q$에 고리 $a$가 있으면 $\mathsf{s}(a) = \mathsf{t}(a) = i_l$이므로 오른쪽 조건은 거짓이다. (A)에 의해 $a$는 $Q^{[l-1]}$에서도 $i_l$의 고리이므로 $i_l$은 $Q^{[l-1]}$의 싱크가 아니고, 왼쪽도 거짓이다. 이제 고리가 없다고 하자.

$i_1, \dots, i_n$이 허용 순서이고 $a$가 화살표이며 그 양 끝이 $i_p$, $i_q$, $p < q$라 하자. (1)의 (i)을 $i_1, \dots, i_{p-1}$에 쓰면 $a$의 방향은 $Q^{[p-1]}$과 $Q$에서 같다. $i_p$가 $Q^{[p-1]}$의 싱크이므로 $a$의 시작점은 $i_p$가 아니다. 따라서 $Q$에서 $\mathsf{s}(a) = i_q$, $\mathsf{t}(a) = i_p$이고 조건이 성립한다.

거꾸로 오른쪽 조건이 성립한다고 하고 $1 \le k \le n$이라 하자. $a$가 $i_k$에 붙은 화살표이고 다른 끝이 $i_r$이라 하자. $r > k$이면 조건에 의해 $Q$에서 $\mathsf{t}(a) = i_k$이고, $a$는 $Q^{[k-1]}$까지 뒤집히지 않았으므로 $Q^{[k-1]}$에서도 끝점이 $i_k$이다. $r < k$이면 조건에 의해 $Q$에서 $\mathsf{s}(a) = i_k$이고, $a$는 $i_1, \dots, i_{k-1}$ 가운데 $i_r$에서만 뒤집히므로 $Q^{[k-1]}$에서 끝점이 $i_k$이다. 그러므로 $i_k$는 $Q^{[k-1]}$의 싱크이다.

(ii) [[path-in-a-quiver|퀴버의 경로와 방향 있는 순환]]의 (3)에서 (i)과 (iv)가 같다는 것이 (i)의 조건을 만족하는 나열이 있는 것과 $Q$가 비순환 퀴버인 것이 같다는 것이다.

**(3)의 증명.** (i) (1)의 (i)에 의해 $Q^{[n]} = Q$이다. 모든 $t \ge 1$에서 $j_{t+n} = j_t$이므로, $Q^{[n]} = Q^{[0]}$에서 시작해 $t$에 대한 귀납으로 $Q^{[t+n]} = \sigma_{j_{t+n}}(Q^{[t+n-1]}) = \sigma_{j_t}(Q^{[t-1]}) = Q^{[t]}$이다. $1 \le r \le n$이면 $j_r = i_r$은 $Q^{[r-1]}$의 싱크이므로, 모든 $k \ge 0$에서 $j_{kn+r}$은 $Q^{[kn+r-1]} = Q^{[r-1]}$의 싱크이다. $t = kn + r$, $0 \le r \le n - 1$이라 하면 $j_{t+1}, \dots, j_{t+n}$은 $i_{r+1}, \dots, i_n, i_1, \dots, i_r$이므로 모든 꼭짓점을 한 번씩 늘어놓은 것이고, 방금 본 것에 의해 $Q^{[t]}$의 싱크의 열이다. 곧 $Q^{[t]}$의 허용 순서이고, (2)의 (ii)에 의해 $Q^{[t]}$는 비순환 퀴버이다.

(ii) (1)의 (ii)를 $T = n$과 $i_1, \dots, i_n$에 쓰면, $i_n, \dots, i_1$은 $Q^{[n]} = Q$의 소스의 열이고 처음 $r$개로 뒤집은 퀴버는 $Q^{[n-r]}$이다. $r = n$이면 $Q$로 돌아오므로 같은 일을 $k$번 되풀이한 뒤에도 그렇다.

**(4)의 증명.** $Q^{\mathrm{op}}$에서 $a$의 시작점은 $\mathsf{t}(a)$, 끝점은 $\mathsf{s}(a)$이다. $i_n, \dots, i_1$에서 $i_l$은 $n + 1 - l$번째이다. (2)의 (i)을 $Q^{\mathrm{op}}$에 쓰면, $i_n, \dots, i_1$이 $Q^{\mathrm{op}}$의 허용 순서인 것은 정확히 모든 화살표 $a$에서 $\mathsf{s}(a) = i_l$, $\mathsf{t}(a) = i_m$이면 $n + 1 - l < n + 1 - m$일 때이고, 이것은 $m < l$과 같다.

**(5)의 증명.** $Q$와 $Q'$에서 시작점이 다른 화살표의 개수 $d$에 대한 귀납법을 쓴다. $d = 0$이면 단순 퀴버에는 고리가 없으므로 모든 화살표의 시작점과 끝점이 같아 $Q' = Q$이고 $T = 0$이면 된다.

$d \ge 1$이라 하고, $Q$와 $Q'$에서 시작점이 다른 화살표 $a$를 하나 잡자. $Q$에서 $x = \mathsf{s}(a)$, $y = \mathsf{t}(a)$, $e = \{x, y\}$라 하고, $S$를 $G_Q$에서 변 $e$를 지운 [[subgraph|부분그래프]] $G_Q - e$의 [[components-of-a-graph|연결 성분]] 가운데 $y$가 속하는 것이라 하자. [[tree|나무와 숲]]의 (5)에 의해 $x \notin S$이다. $b \ne a$가 화살표이면 $Q$가 단순 퀴버이므로 $b$의 양 끝의 집합은 $e$와 다른 $G_Q$의 변, 곧 $G_Q - e$의 변이고, 연결 그래프와 그래프의 연결 성분의 (3)의 (ii)에 의해 $b$의 양 끝은 모두 $S$에 속하거나 모두 속하지 않는다. 그러므로 양 끝 가운데 하나만 $S$에 속하는 화살표는 $a$뿐이다.

$S$가 유도하는 부분 퀴버 $P = Q[S]$는 [[quiver|퀴버]]의 (2)의 (ii)에 의해 단순 퀴버이고 $G_P$는 $G_Q$의 부분그래프이므로 나무와 숲의 (2)에 의해 숲이다. 경로의 항목의 (6)에 의해 $P$는 비순환 퀴버이므로 (2)의 (ii)에 의해 $P$의 허용 순서 $h_1, \dots, h_k$가 있다. 이 열이 $Q$의 싱크의 열임을 보자. $1 \le m \le k$이고 $b$가 $h_m$에 붙은 $Q$의 화살표라 하자. $b \ne a$이면 $b$는 $P$의 화살표이고, $h_1, \dots, h_{m-1}$에서 뒤집히는 횟수가 $P$에서와 $Q$에서 같으므로 $h_m$은 $Q^{[m-1]}$에서 $b$의 시작점이 아니다. $b = a$이면 $h_m = y$이고 $x \notin S$이므로 $a$는 아직 뒤집히지 않았고 $y$는 $a$의 끝점이다. 따라서 $h_m$은 $Q^{[m-1]}$의 싱크이다. (1)의 (i)에 의해 $Q^{[k]}$는 $Q$에서 $a$ 하나만 뒤집은 퀴버이다.

$Q^{[k]}$는 퀴버의 (1)에 의해 단순 퀴버이고 이음 그래프가 $G_Q$와 같으며, $Q'$은 $Q^{[k]}$에서 방향만 바꾼 퀴버이고 시작점이 다른 화살표는 $d - 1$개이다. 귀납 가정에 의해 $Q^{[k]}$에서 $Q'$으로 가는 싱크의 열이 있고, 이것을 $h_1, \dots, h_k$ 뒤에 이어 붙이면 된다.
:::

## 예시와 반례

:::example[두 화살표가 가운데로 모이는 퀴버의 한 바퀴]
$Q$를 $1 \to 2 \leftarrow 3$이라 합시다. (2)의 (i)의 조건은 $2$가 $1$과 $3$보다 앞에 오는 것이므로 허용 순서는 $2, 1, 3$과 $2, 3, 1$ 둘입니다. $2, 1, 3$을 따라가면 다음과 같습니다.

- $Q^{[1]}$: $1 \leftarrow 2 \to 3$ (이제 $1$과 $3$이 싱크입니다)
- $Q^{[2]}$: $1 \to 2 \to 3$ (싱크는 $3$뿐입니다)
- $Q^{[3]}$: $1 \to 2 \leftarrow 3$, 곧 $Q$입니다.

거꾸로 $3, 1, 2$는 $Q$에서 시작하는 소스의 열입니다.
:::

:::example[화살표 하나만 뒤집기]
$1 \to 2 \to 3$에서 첫 화살표만 뒤집어 $1 \leftarrow 2 \to 3$으로 옮겨 봅시다. 첫 화살표를 지우면 그 끝점 $2$ 쪽의 조각은 $S = \{2, 3\}$이고, $2 \to 3$의 허용 순서는 $3, 2$입니다. $3$에서 뒤집으면 $1 \to 2 \leftarrow 3$, 이어서 $2$에서 뒤집으면 $1 \leftarrow 2 \to 3$입니다. 둘째 화살표는 두 번 뒤집혀 그대로입니다.
:::

:::counterexample[사이클이 있는 그래프에서 옮길 수 없는 두 방향]
(5)의 숲이라는 가정을 빼 봅시다. 꼭짓점 $1$, $2$, $3$을 $1$, $2$, $3$, $1$의 차례로 도는 방향을 앞방향이라 하고, 화살표가 $1 \to 2$, $2 \to 3$, $1 \to 3$인 퀴버 $Q$를 봅시다. 앞방향인 화살표는 처음 둘입니다. 이 그래프에서 싱크로 들어오는 두 화살표는 하나가 앞방향이고 하나가 뒷방향이며, 뒤집으면 둘이 서로 바뀝니다. 그래서 싱크에서 아무리 뒤집어도 앞방향인 화살표는 늘 둘입니다. 앞방향인 화살표가 하나인 $1 \to 2$, $3 \to 2$, $1 \to 3$으로는 갈 수 없습니다. 두 퀴버는 모두 비순환 퀴버입니다.
:::

## 확인 질문

:::check[허용 순서를 거꾸로 읽은 것이 같은 퀴버의 허용 순서일 수 있을까요?]
화살표가 하나도 없으면 그렇습니다. 이때는 꼭짓점을 어떻게 늘어놓아도 허용 순서입니다. 화살표 $a$가 있으면 그럴 수 없습니다. (2)의 (i)에 의해 $a$의 끝점은 시작점보다 앞에 와야 하는데, 거꾸로 읽으면 뒤에 옵니다. 거꾸로 읽은 것은 소스의 열이고, (4)에 의해 반대 퀴버의 허용 순서입니다.
:::

:::check[n-부분공간 퀴버의 허용 순서는 몇 개일까요?]
$n!$개입니다. 화살표 $a_k : k \to n + 1$마다 $n + 1$이 $k$보다 앞에 와야 하므로 $n + 1$이 맨 앞이고, 나머지 $n$개의 꼭짓점 사이에는 화살표가 없어 아무 순서나 됩니다.
:::
