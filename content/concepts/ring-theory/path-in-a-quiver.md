---
title: 퀴버의 경로와 방향 있는 순환
title_en: Paths and Oriented Cycles in a Quiver
aliases: [퀴버의 경로, 길이 0 인 경로, 경로의 이어 붙이기, 방향 있는 순환, 비순환 퀴버, 위상 정렬, path in a quiver, trivial path, concatenation of paths, oriented cycle, acyclic quiver, topological ordering]
kind: theorem
field: ring-theory
msc: ["16G20", "05C20"]
level: undergrad
summary: 퀴버의 경로는 끝과 시작이 이어지는 화살표의 열이고, 꼭짓점마다 길이가 0 인 경로가 하나 있다. 표현은 경로마다 선형사상을 준다. 방향 있는 순환이 없는 것, 경로가 유한 개인 것, 경로의 길이가 꼭짓점의 개수보다 작은 것, 모든 화살표가 뒤에서 앞으로 가게 꼭짓점을 늘어놓을 수 있는 것이 서로 같은 조건임을 증명한다. 바탕 그래프가 숲인 단순 퀴버에는 방향 있는 순환이 없다.
requires: [field, set, function, function-composition, finite-set, number-of-elements-is-unique, pigeonhole-principle, number-of-functions, well-ordering-principle, mathematical-induction, linear-maps-over-a-field, dual-map, graph, walk-and-path-in-a-graph, cycle-in-a-graph, tree, quiver, representation-of-a-quiver, subrepresentation-and-quotient-representation, dual-quiver-representation]
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "1.1 Quivers, p.2; 1.6 의 Lemma 1.6.1 뒤의 글, p.4; Lemma 1.7.3 의 증명, p.5; Lemma 3.1.1, p.8"
    checked: original
    note: "경로의 정의와 길이 0 인 경로 ε_i, 시작점과 끝점, 화살표를 오른쪽부터 읽는 차례는 1.1 의 것이다. 출처는 i 에서 j 로 가는 경로의 집합을 Q(i, j)로 쓴다. 방향 있는 순환이 없다는 말의 뜻(한 꼭짓점에서 자기로 가는, 길이가 1 이상인 경로가 없다)은 1.6 에 있다. Lemma 1.7.3 의 증명은 그런 퀴버에서 두 꼭짓점을 잇는 경로가 유한 개라는 것을 화살표와 꼭짓점이 유한 개라는 것에서 이끌어 낸다. (3)에서는 이것이 (i)에서 (ii)로 가는 쪽이다. Lemma 3.1.1 은 그런 퀴버에서 꼭짓점을 늘어놓는 것을 싱크의 반사로 적는다. 이 항목의 (3)은 화살표의 양 끝의 자리만으로 적은 것이고, 그 증명은 출처의 증명과 같이 화살표가 한쪽으로만 붙은 꼭짓점을 하나씩 뺀다. 출처의 증명은 화살표가 시작하기만 하는 꼭짓점을 빼고, 이 항목은 나가는 화살표가 없는 꼭짓점을 뺀다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Definition 1.31, p.13; Problem 1.33 뒤의 본문, p.14; 5.8 Proof of Gabriel’s theorem, p.94"
    checked: original
    note: "출처는 경로의 곱을 이어 붙이기로 정하고, 이어지지 않는 두 경로의 곱을 0 으로 둔다. 이 항목은 이어지는 두 경로만 이어 붙인다. p.14 는 경로가 화살표의 사상의 합성으로 작용한다고 적고, 이 항목의 V_p 가 그 합성이다. 5.8 은 싱크를 하나씩 빼며 가장 큰 번호부터 붙여, 화살표를 따라 번호가 커지게 하는 방법을 적는다. (3)의 (iv)의 증명도 나가는 화살표가 없는 꼭짓점을 하나씩 빼고, 번호는 반대 차례로 붙인다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 직합의 셋째 관계식과 유한차원 조건, 쌍대의 직합 사상을 보완했다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$는 [[quiver|퀴버]]이다. 고리, 반대 퀴버, 부분 퀴버, 단순 퀴버, 이음 그래프 $G_Q$는 그 항목의 것이고, 표현 $V$와 사상은 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것이다.

**경로.** $i \in Q_0$이고 $k \ge 0$이 정수이며 $a_1, \dots, a_k$가 길이 $k$인 화살표의 열이라 하자. $k \ge 1$이면 $\mathsf{s}(a_1) = i$이고 $1 \le m \le k - 1$인 모든 $m$에서 $\mathsf{t}(a_m) = \mathsf{s}(a_{m+1})$일 때, 꼭짓점 $i$와 이 열의 쌍을 $Q$의 길이 $k$인 **경로**(path)라 한다. $k \ge 1$이면 이 경로를 $a_k \cdots a_1$로 쓴다. 먼저 지나는 화살표를 오른쪽에 적는다. $k = 0$인 경로를 $\varepsilon_i$로 쓴다. 화살표 $a$와 길이가 $1$인 경로 $a$를 같은 기호로 쓴다. 경로 $p$의 시작점은 $\mathsf{s}(p) = i$이고, 끝점은 $k \ge 1$이면 $\mathsf{t}(p) = \mathsf{t}(a_k)$, $k = 0$이면 $\mathsf{t}(p) = i$이다. $i$에서 $j$로 가는 $Q$의 경로 전체의 집합을 $\operatorname{Path}_Q(i, j)$로 쓴다. 이 경로는 화살표의 열이며 같은 꼭짓점과 화살표를 여러 번 지나도 된다. [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 경로와 다른 대상이다.

**이어 붙이기.** $p$, $q$가 $Q$의 경로이고 $\mathsf{s}(q) = \mathsf{t}(p)$일 때, $p$의 화살표의 열 뒤에 $q$의 화살표의 열을 이어 붙인 열과 꼭짓점 $\mathsf{s}(p)$가 정하는 경로를 $qp$로 쓴다. 먼저 $p$를, 다음에 $q$를 지난다.

**방향 있는 순환.** 길이가 $1$ 이상이고 $\mathsf{s}(p) = \mathsf{t}(p)$인 경로 $p$를 $Q$의 **방향 있는 순환**(oriented cycle)이라 한다. 방향 있는 순환이 없는 퀴버를 **비순환 퀴버**(acyclic quiver)라 한다.

**경로가 주는 사상.** $V$가 $Q$의 $F$ 위의 표현이고 $p$가 $Q$의 경로일 때, 선형사상 $V_p : V_{\mathsf{s}(p)} \to V_{\mathsf{t}(p)}$를 $p = \varepsilon_i$이면 $V_i$의 항등함수로, $p = a_k \cdots a_1$이면 $V_{a_k} \circ \cdots \circ V_{a_1}$로 정한다.

다음이 성립한다.

1. (이어 붙이기) $p$, $q$, $r$이 $Q$의 경로이고 $\mathsf{s}(q) = \mathsf{t}(p)$, $\mathsf{s}(r) = \mathsf{t}(q)$라 하자.
   - (i) $\mathsf{s}(qp) = \mathsf{s}(p)$, $\mathsf{t}(qp) = \mathsf{t}(q)$이고 $qp$의 길이는 $p$와 $q$의 길이의 합이다. $(rq)p = r(qp)$이고 $p\,\varepsilon_{\mathsf{s}(p)} = p = \varepsilon_{\mathsf{t}(p)}\,p$이다.
   - (ii) $p$의 길이가 $k$이고 $0 \le m \le k$이면, $p = p''p'$이고 $p'$의 길이가 $m$인 경로의 쌍 $(p', p'')$이 정확히 하나 있다.
2. (표현과 경로) $V$, $W$가 $Q$의 표현이라 하자.
   - (i) $\mathsf{s}(q) = \mathsf{t}(p)$이면 $V_{qp} = V_q \circ V_p$이다.
   - (ii) $f : V \to W$가 사상이면 모든 경로 $p$에서 $W_p \circ f_{\mathsf{s}(p)} = f_{\mathsf{t}(p)} \circ V_p$이다. $U$가 $V$의 [[subrepresentation-and-quotient-representation|부분표현]]이면 모든 경로 $p$에서 $V_p(U_{\mathsf{s}(p)}) \subseteq U_{\mathsf{t}(p)}$이다.
3. (비순환 퀴버) $n = |Q_0|$이라 하자. 다음 네 조건은 서로 같다.
   - (i) $Q$는 비순환 퀴버이다.
   - (ii) $Q$의 경로 전체의 집합은 유한집합이다.
   - (iii) $Q$의 모든 경로의 길이는 $n - 1$ 이하이다.
   - (iv) $Q_0$의 나열 $i_1, \dots, i_n$으로서, 모든 화살표 $a$에서 $\mathsf{s}(a) = i_l$, $\mathsf{t}(a) = i_m$이면 $m < l$인 것이 있다.

   (iv)의 나열을 거꾸로 하면 모든 화살표에서 시작점이 끝점보다 앞에 온다.
4. (비순환 퀴버의 성질) $Q$가 비순환 퀴버라 하자. $Q$에는 고리가 없고, 나가는 화살표가 없는 꼭짓점과 들어오는 화살표가 없는 꼭짓점이 있다. $Q$의 모든 부분 퀴버는 비순환 퀴버이다. $i \in Q_0$이면 $\operatorname{Path}_Q(i, i) = \{\varepsilon_i\}$이다.
5. (반대 퀴버) $p = a_k \cdots a_1$이 $Q$의 $i$에서 $j$로 가는 경로이면 $p^{\mathrm{op}} = a_1 \cdots a_k$는 $Q^{\mathrm{op}}$의 $j$에서 $i$로 가는 경로이다. $\varepsilon_i^{\mathrm{op}} = \varepsilon_i$로 둔다. $p$를 $p^{\mathrm{op}}$로 보내는 함수는 $\operatorname{Path}_Q(i, j)$에서 $\operatorname{Path}_{Q^{\mathrm{op}}}(j, i)$로의 전단사이고 $(qp)^{\mathrm{op}} = p^{\mathrm{op}}q^{\mathrm{op}}$이다. 따라서 $Q$가 비순환 퀴버인 것은 정확히 $Q^{\mathrm{op}}$가 비순환 퀴버일 때이다. $V$가 $Q$의 유한차원 표현이면 [[dual-quiver-representation|쌍대표현]]에서 $(V^\vee)_{p^{\mathrm{op}}} = (V_p)^\vee$이다.
6. (숲) $Q$가 단순 퀴버이고 $G_Q$가 [[tree|숲]]이면 $Q$는 비순환 퀴버이다.
:::

:::english
$F$ is a field and $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$ is a quiver. Loops, the opposite quiver, subquivers, simple quivers and the joining graph $G_Q$ are those of the item on quivers, and representations $V$ and morphisms are those of the item on representations of a quiver.

**Path.** Let $i \in Q_0$, let $k \ge 0$ be an integer, and let $a_1, \dots, a_k$ be a sequence of arrows of length $k$. If, in case $k \ge 1$, $\mathsf{s}(a_1) = i$ and $\mathsf{t}(a_m) = \mathsf{s}(a_{m+1})$ for all $m$ with $1 \le m \le k - 1$, then the pair of the vertex $i$ and this sequence is a **path** of length $k$ in $Q$. If $k \ge 1$, this path is written $a_k \cdots a_1$. The arrow passed first is written on the right. The path with $k = 0$ is written $\varepsilon_i$. An arrow $a$ and the path $a$ of length $1$ are written with the same symbol. The source of a path $p$ is $\mathsf{s}(p) = i$, and its target is $\mathsf{t}(p) = \mathsf{t}(a_k)$ if $k \ge 1$ and $\mathsf{t}(p) = i$ if $k = 0$. The set of all paths in $Q$ from $i$ to $j$ is written $\operatorname{Path}_Q(i, j)$. Such a path is a sequence of arrows and may pass the same vertex or arrow several times. It is a different object from a path of the item on walks and paths in a graph.

**Concatenation.** For paths $p$, $q$ in $Q$ with $\mathsf{s}(q) = \mathsf{t}(p)$, the path given by the vertex $\mathsf{s}(p)$ and the sequence of arrows of $p$ followed by the sequence of arrows of $q$ is written $qp$. It passes $p$ first and then $q$.

**Oriented cycle.** A path $p$ of length at least $1$ with $\mathsf{s}(p) = \mathsf{t}(p)$ is an **oriented cycle** of $Q$. A quiver without oriented cycles is an **acyclic quiver**.

**The map given by a path.** For a representation $V$ of $Q$ over $F$ and a path $p$ in $Q$, the linear map $V_p : V_{\mathsf{s}(p)} \to V_{\mathsf{t}(p)}$ is defined to be the identity function of $V_i$ if $p = \varepsilon_i$, and $V_{a_k} \circ \cdots \circ V_{a_1}$ if $p = a_k \cdots a_1$.

The following hold.

1. (Concatenation) Let $p$, $q$, $r$ be paths in $Q$ with $\mathsf{s}(q) = \mathsf{t}(p)$ and $\mathsf{s}(r) = \mathsf{t}(q)$.
   - (i) $\mathsf{s}(qp) = \mathsf{s}(p)$, $\mathsf{t}(qp) = \mathsf{t}(q)$, and the length of $qp$ is the sum of the lengths of $p$ and $q$. $(rq)p = r(qp)$ and $p\,\varepsilon_{\mathsf{s}(p)} = p = \varepsilon_{\mathsf{t}(p)}\,p$.
   - (ii) If $p$ has length $k$ and $0 \le m \le k$, then there is exactly one pair $(p', p'')$ of paths with $p = p''p'$ and $p'$ of length $m$.
2. (Representations and paths) Let $V$, $W$ be representations of $Q$.
   - (i) If $\mathsf{s}(q) = \mathsf{t}(p)$, then $V_{qp} = V_q \circ V_p$.
   - (ii) If $f : V \to W$ is a morphism, then $W_p \circ f_{\mathsf{s}(p)} = f_{\mathsf{t}(p)} \circ V_p$ for every path $p$. If $U$ is a subrepresentation of $V$, then $V_p(U_{\mathsf{s}(p)}) \subseteq U_{\mathsf{t}(p)}$ for every path $p$.
3. (Acyclic quivers) Let $n = |Q_0|$. The following four conditions are equivalent.
   - (i) $Q$ is an acyclic quiver.
   - (ii) The set of all paths in $Q$ is a finite set.
   - (iii) Every path in $Q$ has length at most $n - 1$.
   - (iv) There is an enumeration $i_1, \dots, i_n$ of $Q_0$ such that, for every arrow $a$, if $\mathsf{s}(a) = i_l$ and $\mathsf{t}(a) = i_m$, then $m < l$.

   If the enumeration in (iv) is reversed, then for every arrow the source comes before the target.
4. (Properties of acyclic quivers) Let $Q$ be an acyclic quiver. $Q$ has no loops, and it has a vertex with no arrow leaving it and a vertex with no arrow entering it. Every subquiver of $Q$ is acyclic. For $i \in Q_0$, $\operatorname{Path}_Q(i, i) = \{\varepsilon_i\}$.
5. (Opposite quiver) If $p = a_k \cdots a_1$ is a path in $Q$ from $i$ to $j$, then $p^{\mathrm{op}} = a_1 \cdots a_k$ is a path in $Q^{\mathrm{op}}$ from $j$ to $i$. Put $\varepsilon_i^{\mathrm{op}} = \varepsilon_i$. The function sending $p$ to $p^{\mathrm{op}}$ is a bijection from $\operatorname{Path}_Q(i, j)$ to $\operatorname{Path}_{Q^{\mathrm{op}}}(j, i)$, and $(qp)^{\mathrm{op}} = p^{\mathrm{op}}q^{\mathrm{op}}$. Hence $Q$ is acyclic exactly when $Q^{\mathrm{op}}$ is acyclic. If $V$ is a finite-dimensional representation of $Q$, then $(V^\vee)_{p^{\mathrm{op}}} = (V_p)^\vee$ for the dual representation.
6. (Forests) If $Q$ is a simple quiver and $G_Q$ is a forest, then $Q$ is acyclic.
:::

## 직관

화살표를 따라 걸어갈 수 있는 길이 경로입니다. 표현에서는 화살표마다 선형사상이 놓여 있으므로, 길을 따라 사상을 차례로 합성하면 길마다 선형사상이 하나 생깁니다. 함수의 합성은 나중에 하는 것을 왼쪽에 쓰므로, 경로도 나중에 지나는 화살표를 왼쪽에 적습니다. 그러면 $V_{qp} = V_q \circ V_p$로 글자의 차례가 맞습니다.

제자리에 가만히 있는 길도 경로로 셉니다. 꼭짓점마다 하나씩 있고, 합성에서 항등함수가 하는 일을 합니다. 꼭짓점이 여럿이면 가만히 있는 길도 여럿이므로 어디에 있는지를 적은 $\varepsilon_i$를 씁니다.

돌아서 제자리로 오는 길이 있으면 그 길을 몇 번이고 되풀이할 수 있어 길이 끝없이 많아집니다. 그런 길이 없으면 한 번 떠난 꼭짓점에는 다시 오지 못하므로, 길은 꼭짓점의 개수만큼도 길어지지 못합니다. 이때는 꼭짓점을 한 줄로 늘어놓아 모든 화살표가 뒤에서 앞으로만 가게 할 수 있습니다. 먼저 해야 하는 일을 화살표로 적은 표에서 일의 차례를 정하는 것과 같은 문제입니다.

## 증명

:::idea
(3)은 (i)에서 (iii), (iii)에서 (ii), (ii)에서 (i)로 돌고, (i)과 (iv)를 따로 잇는다. 길이가 $n$ 이상인 경로는 꼭짓점을 $n + 1$번 이상 지나므로 비둘기집 원리에 의해 같은 꼭짓점을 두 번 지난다. (iv)는 가장 긴 경로의 끝점에서 나가는 화살표가 없다는 것을 쓰는 귀납법이다.
:::

:::hint
(3)의 (iv)에서 나가는 화살표가 없는 꼭짓점을 $i_1$로 두고 그것을 뺀 부분 퀴버에 귀납 가정을 쓴다. $i_1$은 어떤 화살표의 시작점도 아니다.
:::

:::hint
(6)에서 방향 있는 순환 가운데 길이가 가장 작은 것을 잡으면, 마지막을 뺀 꼭짓점들이 모두 다르다.
:::

:::proof
**(1)의 증명.** (i) $\mathsf{s}(q) = \mathsf{t}(p)$이므로 이어 붙인 열의 이음매에서도 끝점과 시작점이 같고, 길이가 $0$인 쪽이 있으면 이어 붙인 열은 다른 쪽의 열이다. 시작점, 끝점, 길이에 관한 식은 정의에서 나온다. 세 열을 이어 붙인 결과는 묶는 차례에 상관없으므로 $(rq)p = r(qp)$이다. 길이 $0$인 열을 이어 붙이면 열이 그대로이다.

(ii) $p = p''p'$이고 $p'$의 길이가 $m$이면 $p'$의 시작점은 $\mathsf{s}(p)$이고 열은 $p$의 열의 처음 $m$개이며, $p''$의 시작점은 $\mathsf{t}(p')$이고 열은 나머지이다. 따라서 많아야 한 쌍이다. 거꾸로 이렇게 정한 $p'$, $p''$은 경로이고 $p''p' = p$이다.

**(2)의 증명.** (i) $p$나 $q$의 길이가 $0$이면 항등함수와의 합성이고, 둘 다 길이가 $1$ 이상이면 함수의 합성의 결합법칙이다.

(ii) 경로의 길이에 관한 귀납법을 쓴다. 길이가 $0$이면 양변이 $f_i$이다. $p = aq$이고 $a$가 화살표이며 $q$에서 성립한다고 하자. (i)에 의해
$$
\begin{aligned}
W_p \circ f_{\mathsf{s}(p)} &= W_a \circ W_q \circ f_{\mathsf{s}(q)} \\
&= W_a \circ f_{\mathsf{t}(q)} \circ V_q \\
&= f_{\mathsf{t}(a)} \circ V_a \circ V_q \\
&= f_{\mathsf{t}(p)} \circ V_p
\end{aligned}
$$
이다. (1)의 (ii)에 의해 길이가 $1$ 이상인 모든 경로는 $aq$의 꼴이다. $U$가 부분표현이면 포함 함수 $f : U \to V$는 부분표현과 몫표현의 (1)의 (i)에 의해 사상이므로, $x \in U_{\mathsf{s}(p)}$에서 $V_p(x) = U_p(x) \in U_{\mathsf{t}(p)}$이다.

**(3)의 증명.** (i)이면 (iii)이다. 대우를 보인다. 길이가 $n$ 이상인 경로 $p$가 있다고 하자. (1)의 (ii)에 의해 $p$의 처음 $n$개의 화살표로 된 경로 $a_n \cdots a_1$이 있다. $v_0 = \mathsf{s}(a_1)$, $1 \le m \le n$이면 $v_m = \mathsf{t}(a_m)$으로 두자. $m$을 $v_m$으로 보내는 함수는 원소가 $n + 1$개인 집합 $\{0, \dots, n\}$에서 원소가 $n$개인 $Q_0$으로 가므로, [[pigeonhole-principle|비둘기집 원리]]의 2에 의해 $v_l = v_m$이고 $0 \le l < m \le n$인 $l$, $m$이 있다. $a_m \cdots a_{l+1}$은 $v_l$에서 $v_m = v_l$로 가는 길이 $m - l \ge 1$인 경로이므로 방향 있는 순환이다.

(iii)이면 (ii)이다. $0 \le k \le n - 1$인 $k$마다 길이 $k$인 경로는 꼭짓점 하나와 화살표의 길이 $k$인 열로 정해지므로, [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 많아야 $|Q_0| \cdot |Q_1|^k$개이다. 경로 전체의 집합은 이런 유한집합 $n$개의 합집합이므로 유한집합이다.

(ii)이면 (i)이다. 대우를 보인다. 방향 있는 순환 $p$가 있고 그 길이가 $k \ge 1$이라 하자. $\mathsf{s}(p) = \mathsf{t}(p)$이므로 자연수 $m$마다 $p$를 $m$번 이어 붙인 경로가 있고 그 길이는 $mk$이다. 이 길이들은 서로 다르므로 $m$에 이 경로를 대응시키는 함수는 $\mathbb{N}$에서 경로 전체의 집합으로의 단사이다. 경로가 $N$개뿐이라면 $\{1, \dots, N + 1\}$에서 원소가 $N$개인 집합으로의 단사가 있게 되어 비둘기집 원리의 2에 모순이다.

(i)이면 (iv)이다. $n$에 관한 [[mathematical-induction|수학적 귀납법]]을 쓴다. $n = 1$이면 화살표는 모두 고리이고 고리는 방향 있는 순환이므로 화살표가 없다. 나열은 꼭짓점 하나이고 조건은 저절로 성립한다. $n \ge 2$이고 꼭짓점이 $n - 1$개인 비순환 퀴버에서 성립한다고 하자. (iii)에 의해 $Q$의 경로의 길이는 $n - 1$ 이하이고 길이가 $0$인 경로가 있으므로, [[well-ordering-principle|정렬 원리]]의 4에 의해 길이가 가장 큰 경로 $p$가 있다. $i_1 = \mathsf{t}(p)$로 두자. $i_1$에서 나가는 화살표 $a$가 있다면 $ap$가 더 긴 경로가 되므로 그런 화살표는 없다. $Q' = Q[Q_0 - \{i_1\}]$의 경로는 $Q$의 경로이므로 $Q'$은 비순환 퀴버이다. 귀납 가정에 의해 $Q'$의 꼭짓점의 나열 $i_2, \dots, i_n$으로서 $Q'$의 모든 화살표에서 끝점이 시작점보다 앞에 오는 것이 있다. $a$가 $Q$의 화살표라 하자. $\mathsf{s}(a) \ne i_1$이다. $\mathsf{t}(a) = i_1$이면 끝점의 번호 $1$은 시작점의 번호보다 작다. $\mathsf{t}(a) \ne i_1$이면 $a$는 $Q'$의 화살표이다. 따라서 $i_1, i_2, \dots, i_n$이 (iv)의 나열이다.

(iv)이면 (i)이다. 길이가 $1$ 이상인 경로 $a_k \cdots a_1$에서 화살표를 하나 지날 때마다 꼭짓점의 번호가 작아지므로, 끝점의 번호는 시작점의 번호보다 작다. 따라서 시작점과 끝점이 다르다.

(iv)의 나열의 $m$번째를 $i_{n+1-m}$으로 바꾸면 번호의 크기 순서가 뒤집히므로 끝의 문장이 성립한다.

**(4)의 증명.** 고리는 길이가 $1$인 방향 있는 순환이다. (3)의 (iv)의 나열에서 $i_1$보다 앞에 오는 꼭짓점이 없으므로 $i_1$에서 나가는 화살표가 없고, $i_n$보다 뒤에 오는 꼭짓점이 없으므로 $i_n$으로 들어오는 화살표가 없다. 부분 퀴버의 경로는 $Q$의 경로이다. $i$에서 $i$로 가는 경로 가운데 길이가 $1$ 이상인 것은 방향 있는 순환이다.

**(5)의 증명.** $Q^{\mathrm{op}}$에서 $a_m$의 시작점은 $\mathsf{t}(a_m)$, 끝점은 $\mathsf{s}(a_m)$이다. $Q^{\mathrm{op}}$에서 $a_k, a_{k-1}, \dots, a_1$의 차례로 지나면 $a_{m+1}$의 끝점 $\mathsf{s}(a_{m+1})$과 $a_m$의 시작점 $\mathsf{t}(a_m)$이 같으므로 $a_1 \cdots a_k$는 $Q^{\mathrm{op}}$의 경로이고, 시작점은 $\mathsf{t}(a_k) = j$, 끝점은 $\mathsf{s}(a_1) = i$이다. $(Q^{\mathrm{op}})^{\mathrm{op}} = Q$이고 $(p^{\mathrm{op}})^{\mathrm{op}} = p$이므로 전단사이다. 이어 붙인 열을 뒤집으면 뒤집은 두 열을 바꾼 차례로 이어 붙인 것이므로 $(qp)^{\mathrm{op}} = p^{\mathrm{op}}q^{\mathrm{op}}$이다. $p$가 방향 있는 순환이면 $p^{\mathrm{op}}$도 그렇다. 끝의 등식은 $p = \varepsilon_i$이면 [[dual-map|쌍대사상]]의 (2)의 첫째 등식이고, $p = a_k \cdots a_1$이면 같은 항목의 (2)의 둘째 등식을 되풀이해 쓴
$$
\begin{aligned}
&(V_{a_k} \circ \cdots \circ V_{a_1})^\vee \\
&\quad = V_{a_1}^\vee \circ \cdots \circ V_{a_k}^\vee \\
&\quad = (V^\vee)_{a_1} \circ \cdots \circ (V^\vee)_{a_k}
\end{aligned}
$$
이다.

**(6)의 증명.** $Q$가 단순 퀴버이고 방향 있는 순환이 있다고 하자. 정렬 원리의 2에 의해 길이가 가장 작은 방향 있는 순환 $a_k \cdots a_1$이 있다. $v_0 = \mathsf{s}(a_1)$, $1 \le m \le k$이면 $v_m = \mathsf{t}(a_m)$으로 두자. $v_0 = v_k$이다. $0 \le l < m \le k - 1$이고 $v_l = v_m$이면 $a_m \cdots a_{l+1}$이 길이가 $m - l < k$인 방향 있는 순환이 되므로, $v_0, \dots, v_{k-1}$은 모두 다르다. 단순 퀴버에는 고리가 없으므로 $k \ne 1$이다. $k = 2$이면 $a_1 : v_0 \to v_1$과 $a_2 : v_1 \to v_0$은 시작점이 다르므로 서로 다른 화살표이고 양 끝의 집합이 같아 단순 퀴버의 조건에 어긋난다. 따라서 $k \ge 3$이다. $a_m$은 고리가 아니므로 $\{v_{m-1}, v_m\}$은 $G_Q$의 변이고, $m$에서의 값이 $v_m$인 함수 $\{0, \dots, k\} \to Q_0$은 $G_Q$의 [[cycle-in-a-graph|사이클]]이다. 그러므로 $G_Q$는 숲이 아니다.
:::

## 예시와 반례

:::example[한 방향인 한 줄 퀴버의 경로]
$a_k : k \to k + 1$인 한 줄 퀴버에서 $i$에서 $j$로 가는 경로는 $i \le j$이면 $a_{j-1} \cdots a_i$ 하나($i = j$이면 $\varepsilon_i$)이고, $i > j$이면 없습니다. 경로는 모두 $\frac{n(n + 1)}{2}$개이고 가장 긴 것의 길이는 $n - 1$입니다. (3)의 (iii)의 한계가 실제로 나옵니다. (iv)의 나열은 $n, n - 1, \dots, 1$ 하나뿐입니다.
:::

:::example[꼭짓점이 셋이고 겹화살표가 있는 퀴버]
화살표가 $a, b : 1 \to 2$와 $c : 2 \to 3$이면 경로는 $\varepsilon_1, \varepsilon_2, \varepsilon_3, a, b, c, ca, cb$의 여덟 개입니다. 단순 퀴버가 아니지만 비순환 퀴버입니다. (6)의 조건은 비순환이기 위한 충분조건일 뿐입니다.
:::

:::counterexample[바탕 그래프에 사이클이 있어도 비순환일 수 있다]
화살표가 $1 \to 2$, $2 \to 3$, $1 \to 3$인 퀴버의 바탕 그래프는 삼각형이어서 그래프의 사이클이 있습니다. 그러나 $3, 2, 1$로 늘어놓으면 모든 화살표가 뒤에서 앞으로 가므로 비순환 퀴버입니다. 셋째 화살표를 $3 \to 1$로 바꾸면 방향 있는 순환이 생깁니다. 비순환인지는 방향까지 보아야 압니다.
:::

:::counterexample[고리 하나면 경로가 무한히 많다]
고리 퀴버의 경로는 $\varepsilon_1, a, aa, aaa, \dots$로 길이마다 하나씩 있습니다. 꼭짓점도 화살표도 하나뿐이지만 경로는 무한히 많습니다. 이 퀴버의 표현에서 길이 $k$인 경로는 선형변환 $V_a$의 $k$번 합성을 줍니다.
:::

## 확인 질문

:::check[서로 다른 두 경로가 표현에서 같은 사상을 줄 수 있을까요?]
그렇습니다. 표현에는 두 경로의 사상이 같아야 한다는 조건도, 달라야 한다는 조건도 없습니다. 크로네커 퀴버에서 $V_a = V_b$인 표현이 그 예입니다. 경로가 다르다는 것은 도면에 관한 말이고, 사상이 같다는 것은 그 위에 놓은 표현에 관한 말입니다.
:::

:::check[비순환 퀴버의 (iv)의 나열은 하나로 정해질까요?]
그렇지 않을 수 있습니다. $1 \to 3 \leftarrow 2$에서는 $3, 1, 2$와 $3, 2, 1$이 모두 됩니다. 화살표가 없는 퀴버에서는 모든 나열이 됩니다.
:::
