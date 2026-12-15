---
title: 끼어드는 경로 보조정리
title_en: Crossing Paths Lemma
aliases: [끼어드는 두 경로, 꼭짓점 둘레의 네 이웃을 잇는 경로, crossing paths lemma]
kind: lemma
field: combinatorics
msc: ["05C10"]
level: undergrad
summary: 평면 회전계에서 꼭짓점 v 의 둘레를 도는 차례로 네 이웃 x₁, x₂, x₃, x₄ 가 놓여 있으면, v 를 지운 그래프에서 x₁ 과 x₃ 을 잇는 경로와 x₂ 와 x₄ 를 잇는 경로가 꼭짓점을 함께 지나지 않을 수 없다. 꼭짓점의 둘레를 도는 차례로 이웃에 번호를 붙이면 번호가 커지는 아무 네 이웃이 이 차례로 놓인다.
requires: [set, subset, set-operations, function, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, even-and-odd, mathematical-induction, symmetric-group, power-in-a-group, laws-of-exponents, orbits-of-a-permutation, first-return-permutation, graph, degree-and-handshake-lemma, subgraph, walk-and-path-in-a-graph, components-of-a-graph, rotation-system, faces-of-a-rotation-system, euler-inequality-for-rotation-systems, planar-rotation-system, k5-and-k33-have-no-planar-rotation-system]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.10 Coloring Planar Graphs, Theorem 5.10.6 의 증명 셋째 문단과 Figure 5.10.4, p.128 (cgt.txt:5871–5897)"
    checked: original
    note: "오색 정리의 증명은 v 의 이웃 v_1, …, v_5 가 그림 5.10.4 처럼 v 의 둘레에 차례로 놓여 있다고 하고, v_1 에서 v_3 으로 가는 빨강–초록 경로가 있으면 그 경로와 v 가 사이클을 이루어 v_2 와 v_4 가 그 사이클의 안과 밖에 하나씩 있으므로 v_2 에서 v_4 로 가는 보라–파랑 경로가 있을 수 없다고 적는다. 출처는 사이클이 평면을 안과 밖으로 나눈다는 것을 증명 없이 쓴다(cgt.txt 전체에서 'Jordan' 0건, 'inside'·'outside' 는 이 증명의 5892, 5894 두 줄뿐). 이 항목은 안과 밖 대신 회전계의 면을 세어 같은 결론을 얻는다. 이웃이 둘레에 차례로 놓여 있다는 것은 출처에서는 그림이고, 이 항목에서는 처음 돌아오는 치환에 관한 조건이다((2))."
  - ref: levin-discrete-mathematics
    loc: "2.3 Planar Graphs, 평면 그래프의 정의 문단 source/sec_gt-planar.ptx:62–68"
    checked: original
    note: "출처는 평면 그래프를 변이 서로 만나지 않게 평면에 그릴 수 있는 그래프로 정의하고, 꼭짓점의 둘레를 도는 변의 차례나 다트를 쓰지 않는다. 이 항목은 그림 대신 회전계로 진술한다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. 끼어드는 경로 보조정리 (1)의 증명 통독, Levin·Guichard 검색 대조."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변, 이웃 집합 $\Gamma_G(v)$는 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, $G - v$는 [[subgraph|부분그래프]]의 것이다. 경로, 길이, 지나는 꼭짓점은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이다. 다트, 머리, $D_G$, $D_G(v)$, 회전계는 [[rotation-system|다트와 회전계]]의 것이고, 평면 회전계는 [[planar-rotation-system|평면 회전계]]의 것이며, 처음 돌아오는 치환 $\rho_{\downarrow A}$는 [[first-return-permutation|처음 돌아오는 치환]]의 것이고, 거듭제곱 $\rho^n$은 [[power-in-a-group|군의 거듭제곱]]의 것이다. 아래에서 $G = (V, E)$는 그래프이다.

다음이 성립한다.

1. (끼어드는 두 경로) $\rho$가 $G$의 평면 회전계이고, $v \in V$이며, $x_1$, $x_2$, $x_3$, $x_4$가 $v$의 서로 다른 이웃이라 하자. $A = \{(v, x_1), (v, x_2), (v, x_3), (v, x_4)\}$로 두면 $A \subseteq D_G$이고, 
   $$
   \begin{gathered}
   \rho_{\downarrow A}(v, x_1) = (v, x_2), \\
   \rho_{\downarrow A}(v, x_2) = (v, x_3), \\
   \rho_{\downarrow A}(v, x_3) = (v, x_4), \\
   \rho_{\downarrow A}(v, x_4) = (v, x_1)
   \end{gathered}
   $$
   이라 하자. 그러면 ($V \ne \{v\}$이고) $G - v$의 $x_1$에서 $x_3$으로 가는 경로 $P$와 $x_2$에서 $x_4$로 가는 경로 $Q$로서, $P$가 지나는 꼭짓점과 $Q$가 지나는 꼭짓점 가운데 같은 것이 없는 것은 없다.
2. (도는 차례로 붙인 번호) $\rho$가 $G$의 회전계이고 $v \in V$의 차수 $k$가 $4$ 이상이며 $d \in D_G(v)$라 하자. $1 \le i \le k$인 정수 $i$마다 다트 $\rho^{i - 1}(d)$의 머리를 $y_i$라 하면, $\rho^{i-1}(d) = (v, y_i)$이고 $y_1, \dots, y_k$는 서로 다르며 $\Gamma_G(v) = \{y_1, \dots, y_k\}$이다. 또 $1 \le i_1 < i_2 < i_3 < i_4 \le k$인 정수 $i_1$, $i_2$, $i_3$, $i_4$마다 $x_1 = y_{i_1}$, $x_2 = y_{i_2}$, $x_3 = y_{i_3}$, $x_4 = y_{i_4}$로 두면, (1)과 같이 정한 $A$에 대하여 (1)의 네 등식이 성립한다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7), (L1)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices, edges and the neighborhood $\Gamma_G(v)$ are as in the entry on graphs, the degree $\deg_G(v)$ is as in the entry on degrees, and $G - v$ is as in the entry on subgraphs. Paths, their length and the vertices they pass through are as in the entry on walks and paths. Darts, heads, $D_G$, $D_G(v)$ and rotation systems are as in the entry on darts and rotation systems, planar rotation systems are as in the entry on planar rotation systems, first-return permutations $\rho_{\downarrow A}$ are as before, and powers $\rho^n$ are as in the entry on powers in a group. Below, $G = (V, E)$ is a graph.

The following hold.

1. (Two crossing paths) Let $\rho$ be a planar rotation system of $G$, $v \in V$, and let $x_1$, $x_2$, $x_3$, $x_4$ be distinct neighbors of $v$. Put $A = \{(v, x_1), (v, x_2), (v, x_3), (v, x_4)\}$; then $A \subseteq D_G$. Suppose
   $$
   \begin{gathered}
   \rho_{\downarrow A}(v, x_1) = (v, x_2), \\
   \rho_{\downarrow A}(v, x_2) = (v, x_3), \\
   \rho_{\downarrow A}(v, x_3) = (v, x_4), \\
   \rho_{\downarrow A}(v, x_4) = (v, x_1).
   \end{gathered}
   $$
   Then (we have $V \ne \{v\}$ and) there are no path $P$ of $G - v$ from $x_1$ to $x_3$ and path $Q$ of $G - v$ from $x_2$ to $x_4$ such that no vertex passed through by $P$ is passed through by $Q$.
2. (Numbering in rotation order) Let $\rho$ be a rotation system of $G$, let $v \in V$ have degree $k \ge 4$, and let $d \in D_G(v)$. For each integer $i$ with $1 \le i \le k$, let $y_i$ be the head of the dart $\rho^{i - 1}(d)$. Then $\rho^{i-1}(d) = (v, y_i)$, the $y_1, \dots, y_k$ are distinct, and $\Gamma_G(v) = \{y_1, \dots, y_k\}$. Moreover, for all integers $1 \le i_1 < i_2 < i_3 < i_4 \le k$, putting $x_1 = y_{i_1}$, $x_2 = y_{i_2}$, $x_3 = y_{i_3}$, $x_4 = y_{i_4}$ and defining $A$ as in (1), the four equalities of (1) hold.

The proof uses, for the arithmetic and order of integers, (Z1) and the arithmetic laws, (Z5)–(Z7) and (L1) accepted in the well-ordering principle entry, and the fact that sums and differences of integers are integers.
:::

## 직관

평면에 그린 그래프에서 꼭짓점 $v$의 둘레를 돌며 이웃 $x_1, x_2, x_3, x_4$를 이 차례로 만난다고 합시다. $x_1$에서 $x_3$으로 가는 경로에 $v$를 붙이면 닫힌 곡선이 되고, $x_2$와 $x_4$는 그 곡선의 안과 밖에 하나씩 있습니다. 그래서 $x_2$에서 $x_4$로 가는 경로는 곡선을 건너야 하고, 곡선과 만나는 곳이 꼭짓점이어야 하므로 앞의 경로와 꼭짓점을 함께 지납니다. 이것이 출처의 오색 정리 증명이 쓰는 그림이고, 곡선의 안과 밖을 나누는 단계는 조르당 곡선 정리에 기댑니다.

이 항목은 안과 밖 대신 면을 셉니다. 두 경로가 꼭짓점을 함께 지나지 않는다면, 두 경로와 $v$에서 나가는 네 변으로 된 부분그래프 $H$는 꼭짓점이 변보다 하나 적고 연결되어 있습니다. 회전계의 오일러 공식을 따르면 $H$의 면은 $2 - (|V_H| - |E_H|) = 3$개여야 합니다. 그런데 면을 따라 직접 걸어 보면, 차례가 $x_1, x_2, x_3, x_4$로 엇갈려 있어서 한 면이 $H$의 다트를 모두 지나고 면이 하나뿐입니다. 이것이 모순입니다. 이웃이 $x_1, x_3, x_2, x_4$의 차례였다면 면이 셋으로 나뉘어 모순이 생기지 않습니다(반례 '도는 차례가 맞지 않는 네 이웃').

## 증명

:::idea
(1) 두 경로가 꼭짓점을 함께 지나지 않으면, 두 경로와 $v$의 네 변으로 된 부분그래프 $H$에서 $v$ 밖의 꼭짓점은 모두 차수가 $2$이고, 면 치환은 경로를 따라 다트를 옮긴다. $v$에서 꺾이는 차례가 엇갈려 있어 면이 하나뿐인데, $|V_H| - |E_H| = -1$이므로 평면 회전계라면 면이 셋이어야 한다. (2) 궤도 $D_G(v)$를 $d, \rho(d), \dots, \rho^{k-1}(d)$로 늘어놓고, 처음 돌아오는 시각을 그 번호의 차로 셈한다.
:::

:::hint
(1)에서 $H$의 꼭짓점 $u$가 차수 $2$이고 이웃이 $a$, $b$이면 [[rotation-system|다트와 회전계]]의 (4)의 (ii)에 의해 회전계는 $(u, a)$와 $(u, b)$를 맞바꿉니다. 그러면 면 치환은 다트 $(a, u)$를 어디로 보내나요?
:::

:::hint
(1)에서 면 치환을 $(v, x_1)$부터 따라가 $(x_3, v)$에 닿으면, 다음 다트는 $\rho_{\downarrow A}(v, x_3)$입니다.
:::

:::proof
**(2)** [[rotation-system|다트와 회전계]]의 (2)에 의해 $v \notin I_G$이고 $O_\rho(d) = D_G(v)$이며, 모든 정수 $n$에서 $\rho^n(d)$의 꼬리는 $v$이다. 따라서 $\rho^{i-1}(d) = (v, y_i)$이다. 같은 항목의 (1)의 (iii)에 의해 $|D_G(v)| = k$이고 $D_G(v) = \{(v, w) : w \in \Gamma_G(v)\}$이다. [[orbits-of-a-permutation|치환의 궤도]]의 (6)의 (ii)에 의해 $d, \rho(d), \dots, \rho^{k-1}(d)$는 서로 다르고 $D_G(v)$를 덮으므로 $y_1, \dots, y_k$는 서로 다르고 $\Gamma_G(v) = \{y_1, \dots, y_k\}$이다. 또 같은 항목의 (6)의 (i)에 의해 $\rho^k(d) = d$이다.

$A = \{(v, y_{i_1}), (v, y_{i_2}), (v, y_{i_3}), (v, y_{i_4})\}$이고, $y_i$가 서로 다르므로 $1 \le j \le k$에서 $(v, y_j) \in A$인 것은 정확히 $j \in \{i_1, i_2, i_3, i_4\}$일 때이다.

$s = 1, 2, 3$이라 하고 $m = i_{s+1} - i_s \ge 1$로 두자. [[laws-of-exponents|지수법칙]]의 (1)에 의해 $\rho^m(v, y_{i_s}) = \rho^{i_{s+1} - 1}(d) = (v, y_{i_{s+1}}) \in A$이다. $1 \le n < m$이면 $\rho^n(v, y_{i_s}) = (v, y_{i_s + n})$이고 $i_s < i_s + n < i_{s+1}$이므로 이 다트는 $A$에 없다. [[first-return-permutation|처음 돌아오는 치환]]의 (1)의 (iii)에 의해 $\rho_{\downarrow A}(v, y_{i_s}) = (v, y_{i_{s+1}})$이다.

$m = k - i_4 + i_1$로 두면 $i_4 \le k$, $i_1 \ge 1$이므로 $m \ge 1$이고, $\rho^m(v, y_{i_4}) = \rho^{k + i_1 - 1}(d) = \rho^{i_1 - 1}(\rho^k(d)) = \rho^{i_1 - 1}(d) = (v, y_{i_1}) \in A$이다. $1 \le n < m$이라 하자. $n \le k - i_4$이면 $\rho^n(v, y_{i_4}) = (v, y_{i_4 + n})$이고 $i_4 < i_4 + n \le k$이므로 이 다트는 $A$에 없다. $n > k - i_4$이면 $j = n - k + i_4$는 $1 \le j < i_1$이고 $\rho^n(v, y_{i_4}) = \rho^{k + j - 1}(d) = \rho^{j-1}(d) = (v, y_j)$이므로 이 다트도 $A$에 없다. 처음 돌아오는 치환의 (1)의 (iii)에 의해 $\rho_{\downarrow A}(v, y_{i_4}) = (v, y_{i_1})$이다.

**(1)** $x_i \in \Gamma_G(v)$이므로 $(v, x_i) \in D_G$이고, $x_1 \ne v$이므로 $V \ne \{v\}$이다. $P$와 $Q$가 그런 두 경로라고 하고 모순을 이끌어 낸다. $P$의 길이를 $p$, $Q$의 길이를 $q$라 하면, $x_1 \ne x_3$이고 길이가 $0$인 경로는 시작점과 끝점이 같으므로([[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (1)의 (ii)) $p \ge 1$이고, 마찬가지로 $q \ge 1$이다.

*꼭짓점의 열.* $u_0 = u_{p+2} = v$로 두고, $1 \le i \le p + 1$인 정수 $i$마다 $u_i = P(i - 1)$로 두며, 같은 방식으로 $0 \le i \le q + 2$마다 $w_0 = w_{q+2} = v$, $w_i = Q(i - 1)$로 둔다. 그러면 $u_1 = x_1$, $u_{p+1} = x_3$, $w_1 = x_2$, $w_{q+1} = x_4$이다.

*부분그래프 $H$.* $P$가 지나는 꼭짓점의 집합을 $V_P$, 지나는 변의 집합을 $E_P$라 하고 $Q$에 대해서도 $V_Q$, $E_Q$를 정한다. $E_v = \{\{v, x_1\}, \{v, x_2\}, \{v, x_3\}, \{v, x_4\}\}$로 두고
$$
\begin{aligned}
V_H &= \{v\} \cup V_P \cup V_Q, \\
E_H &= E_v \cup E_P \cup E_Q
\end{aligned}
$$
라 하자. $P$, $Q$는 $G - v$의 경로이므로 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (5)의 (i)에 의해 $G$의 경로이고, $V_P$, $V_Q$는 $V - \{v\}$에 들어 있으며, $E_P$, $E_Q$의 변은 $E$의 원소이고 $v$를 포함하지 않는다. $E_H$의 변은 모두 $V_H$의 부분집합이므로 [[subgraph|부분그래프]]의 (1)에 의해 $H = (V_H, E_H)$는 $G$의 부분그래프이다.

*개수.* 그래프의 걸음과 경로의 (4)에 의해 $|V_P| = p + 1$, $|E_P| = p$, $|V_Q| = q + 1$, $|E_Q| = q$이다. 가정에 의해 $V_P \cap V_Q = \emptyset$이고 $v \notin V_P \cup V_Q$이므로 $|V_H| = p + q + 3$이다. $x_i$가 서로 다르므로 $|E_v| = 4$이다. $E_P$의 변은 $V_P$의 부분집합이고 $E_Q$의 변은 $V_Q$의 부분집합이므로 $E_P \cap E_Q = \emptyset$이고, $E_v$의 변은 $v$를 포함하므로 $E_P$, $E_Q$와 만나지 않는다. 따라서 $|E_H| = p + q + 4$이고
$$
|V_H| - |E_H| = -1
$$
이다.

*이웃.* $1 \le i \le p + 1$이면 $u_{i-1} \ne u_{i+1}$이고 $\Gamma_H(u_i) = \{u_{i-1}, u_{i+1}\}$임을 보인다. $u_i = P(i - 1)$을 포함하는 $E_H$의 변을 센다. $E_Q$의 변은 $V_Q$의 부분집합이므로 $u_i$를 포함하지 않는다. $P$는 경로이므로 $E_P$의 변 $\{P(j - 1), P(j)\}$($1 \le j \le p$)가 $P(i - 1)$을 포함하는 것은 정확히 $j = i - 1$ 또는 $j = i$일 때이다. $E_v$의 변 $\{v, x_l\}$이 $u_i$를 포함하는 것은 $u_i = x_l$일 때이고, $x_2, x_4 \in V_Q$이므로 $l \in \{1, 3\}$이며, $P$의 꼭짓점이 서로 다르므로 $u_i = x_1 = P(0)$은 $i = 1$일 때, $u_i = x_3 = P(p)$는 $i = p + 1$일 때뿐이다. 이를 모으면 $i = 1$이면 $\Gamma_H(u_1) = \{v, P(1)\} = \{u_0, u_2\}$, $2 \le i \le p$이면 $\Gamma_H(u_i) = \{P(i - 2), P(i)\} = \{u_{i-1}, u_{i+1}\}$, $i = p + 1$이면 $\Gamma_H(u_{p+1}) = \{P(p - 1), v\} = \{u_p, u_{p+2}\}$이다($p = 1$이면 첫째와 셋째 경우만 있고 둘 다 $\{v, P(1)\}$, $\{P(0), v\}$이다). $u_{i-1}$과 $u_{i+1}$이 둘 다 $P$의 꼭짓점이면 번호가 다르므로 서로 다르고, 하나만 $v$이면 다른 하나는 $V - \{v\}$의 원소이므로 서로 다르며, 둘 다 $v$인 것은 $i - 1 = 0$이고 $i + 1 = p + 2$일 때, 곧 $p = 0$일 때뿐이므로 일어나지 않는다. 같은 방식으로 $1 \le i \le q + 1$이면 $w_{i-1} \ne w_{i+1}$이고 $\Gamma_H(w_i) = \{w_{i-1}, w_{i+1}\}$이다. 또 $v$를 포함하는 $E_H$의 변은 $E_v$의 넷뿐이므로 $\Gamma_H(v) = \{x_1, x_2, x_3, x_4\}$이다. 따라서 $H$의 모든 꼭짓점의 차수는 $2$ 또는 $4$이고, $H$에는 고립된 꼭짓점이 없다.

*$H$의 회전계.* [[euler-inequality-for-rotation-systems|회전계의 오일러 부등식]]의 (5)에 의해 $D_H \subseteq D_G$이고 $\rho_H = \rho_{\downarrow D_H}$는 $H$의 회전계이며, [[planar-rotation-system|평면 회전계]]의 (3)에 의해 $\rho_H$는 $H$의 평면 회전계이다. 다트와 회전계의 (1)의 (iii)에 의해 $D_H(v) = A$이다. $a \in A$이면 다트와 회전계의 (2)를 $H$와 $\rho_H$에 써서 $\rho_H(a) \in D_H(v) = A$이고, 처음 돌아오는 치환의 (1)의 (iv)와 (5)에 의해
$$
\begin{aligned}
\rho_H(a) &= (\rho_H)_{\downarrow A}(a) \\
&= (\rho_{\downarrow D_H})_{\downarrow A}(a) = \rho_{\downarrow A}(a)
\end{aligned}
$$
이다. 곧 $\rho_H$는 $A$ 위에서 가정의 네 등식대로 움직인다.

*면을 따라가기.* $\varphi = \varphi_{\rho_H}$를 $\rho_H$의 면 치환이라 하자. $1 \le i \le p + 1$이면 $u_i$의 차수가 $2$이고 $D_H(u_i) = \{(u_i, u_{i-1}), (u_i, u_{i+1})\}$이므로 다트와 회전계의 (4)의 (ii)에 의해 $\rho_H$는 이 두 다트를 맞바꾸고, 따라서
$$
\begin{aligned}
\varphi(u_{i-1}, u_i) &= \rho_H(u_i, u_{i-1}) \\
&= (u_i, u_{i+1}), \\
\varphi(u_{i+1}, u_i) &= \rho_H(u_i, u_{i+1}) \\
&= (u_i, u_{i-1})
\end{aligned}
$$
이다. $0 \le i \le p + 1$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $\varphi^i(u_0, u_1) = (u_i, u_{i+1})$이고, 같은 방식으로 $\varphi^i(u_{p+2}, u_{p+1}) = (u_{p+2-i}, u_{p+1-i})$이다. 특히
$$
\begin{gathered}
\varphi^{p+1}(v, x_1) = (x_3, v), \\
\varphi^{p+1}(v, x_3) = (x_1, v)
\end{gathered}
$$
이다. 같은 방식으로 $\varphi^{q+1}(v, x_2) = (x_4, v)$이고 $\varphi^{q+1}(v, x_4) = (x_2, v)$이다. 또 면 치환의 정의와 $\rho_H$가 $A$ 위에서 움직이는 방식에 의해
$$
\begin{aligned}
\varphi(x_3, v) &= \rho_H(v, x_3) = (v, x_4), \\
\varphi(x_2, v) &= \rho_H(v, x_2) = (v, x_3), \\
\varphi(x_1, v) &= \rho_H(v, x_1) = (v, x_2), \\
\varphi(x_4, v) &= \rho_H(v, x_4) = (v, x_1)
\end{aligned}
$$
이다. 이것을 이으면 다트 $(v, x_1)$에서 출발해 $\varphi$를 되풀이할 때
$$
\begin{aligned}
(v, x_1) &\to \cdots \to (x_3, v) \\
&\to (v, x_4) \to \cdots \to (x_2, v) \\
&\to (v, x_3) \to \cdots \to (x_1, v) \\
&\to (v, x_2) \to \cdots \to (x_4, v) \\
&\to (v, x_1)
\end{aligned}
$$
의 차례로 지나고, 그 사이에 $0 \le i \le p + 1$인 모든 $i$에서 $(u_i, u_{i+1})$과 $(u_{i+1}, u_i)$를, $0 \le i \le q + 1$인 모든 $i$에서 $(w_i, w_{i+1})$과 $(w_{i+1}, w_i)$를 지난다. $E_H$의 변은 모두 $\{u_i, u_{i+1}\}$이나 $\{w_i, w_{i+1}\}$의 꼴이므로, $H$의 모든 다트가 $(v, x_1)$의 궤도 $O$에 들어 있다. 곧 $O = D_H$이고, [[orbits-of-a-permutation|치환의 궤도]]의 (2)에 의해 다른 모든 궤도도 $O$와 같으므로 $|\operatorname{Orb}(\varphi)| = 1$이다. 고립된 꼭짓점이 없으므로 $F(H, \rho_H) = 1$이다.

*모순.* $0 \le i \le p + 2$이면 $u_0, u_1, \dots, u_i$는 $H$에서 $v$부터 $u_i$까지 가는 걸음이고, $w_i$도 마찬가지이므로 $H$의 모든 꼭짓점이 $v$와 이어져 있다. [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (5)에 의해 $H$는 연결 그래프이고 $|\mathcal{C}_H| = 1$이다. 따라서
$$
\begin{aligned}
&\operatorname{def}(H, \rho_H) \\
&\quad = 2 \cdot 1 - \bigl(|V_H| - |E_H| + 1\bigr) \\
&\quad = 2 - (-1 + 1) = 2
\end{aligned}
$$
이고, 이것은 $\rho_H$가 평면 회전계라는 것, 곧 결손이 $0$이라는 것과 어긋난다.
:::

## 예시와 반례

:::example[꼭짓점 $0$을 사각형에 이은 그래프]
꼭짓점 $0$을 사이클 $1, 2, 3, 4, 1$의 네 꼭짓점과 모두 이은 그래프(꼭짓점 $5$개, 변 $8$개)에서, 꼭짓점 $0$에서는 $(0, 1) \to (0, 2) \to (0, 3) \to (0, 4) \to (0, 1)$로 돌리고 $i = 1, 2, 3, 4$마다 사이클의 다음 꼭짓점 $i^+$와 앞 꼭짓점 $i^-$로 $(i, i^+) \to (i, 0) \to (i, i^-) \to (i, i^+)$로 돌리는 회전계를 생각합니다. 면은 삼각형 넷과 $\{(1, 2), (2, 3), (3, 4), (4, 1)\}$의 다섯이고 $5 - 8 + 5 = 2$이므로 평면 회전계입니다. (2)에서 $d = (0, 1)$로 하면 $y_i = i$이고, $(x_1, x_2, x_3, x_4) = (1, 2, 3, 4)$가 (1)의 가정을 만족합니다. 실제로 꼭짓점 $0$을 지운 그래프는 사이클 $1, 2, 3, 4, 1$이고, $1$에서 $3$으로 가는 경로는 $1, 2, 3$과 $1, 4, 3$뿐이어서 어느 것이나 $2$나 $4$를 지나므로 $2$에서 $4$로 가는 경로와 꼭짓점을 함께 지납니다.
:::

:::counterexample[도는 차례가 맞지 않는 네 이웃]
위 예시와 같은 그래프와 회전계에서 $(x_1, x_2, x_3, x_4) = (1, 3, 2, 4)$로 두면, 꼭짓점 $0$을 지운 사이클에서 $x_1 = 1$부터 $x_3 = 2$로 가는 경로 $1, 2$와 $x_2 = 3$부터 $x_4 = 4$로 가는 경로 $3, 4$는 꼭짓점을 함께 지나지 않습니다. 이때 $\rho_{\downarrow A}(0, 1) = (0, 2) = (0, x_3)$이어서 (1)의 가정의 첫 등식이 성립하지 않습니다. 도는 차례에 관한 가정을 뺄 수 없습니다.
:::

:::counterexample[$K_5$의 회전계]
$K_5$에서 $v = 5$, $(x_1, x_2, x_3, x_4) = (1, 2, 3, 4)$로 두고, 꼭짓점 $5$에서 $(5, 1) \to (5, 2) \to (5, 3) \to (5, 4) \to (5, 1)$로 도는 아무 회전계를 잡으면 (1)의 네 등식이 성립합니다. 그런데 $G - v$에서 변 하나로 된 경로 $1, 3$과 $2, 4$는 꼭짓점을 함께 지나지 않습니다. [[k5-and-k33-have-no-planar-rotation-system|K₅와 K₃,₃은 평면 회전계를 갖지 않는다]]의 (2)에 의해 이 회전계는 평면 회전계가 아니므로 (1)과 어긋나지 않습니다. 평면 회전계라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[(1)의 증명은 $x_1$과 $x_3$이 인접해 $P$의 길이가 $1$인 경우도 덮는가?]
덮습니다. $p = 1$이면 $u_0 = v$, $u_1 = x_1$, $u_2 = x_3$, $u_3 = v$이고, $x_1$과 $x_3$의 $H$에서의 이웃은 각각 $\{v, x_3\}$, $\{x_1, v\}$로 차수가 $2$입니다. 면 치환은 $(v, x_1) \to (x_1, x_3) \to (x_3, v)$로 옮기므로 $\varphi^{2}(v, x_1) = (x_3, v)$이고, 증명의 나머지는 그대로입니다. 증명에서 $p \ge 1$만 쓰고 $p \ge 2$는 쓰지 않습니다.
:::

:::check[(2)에서 $(i_1, i_2, i_3, i_4) = (2, 3, 4, 5)$이고 $k = 5$이면 $\rho_{\downarrow A}(v, y_5)$는 무엇이고 처음 돌아오는 시각은 얼마인가?]
$\rho(v, y_5) = \rho^5(d) = d = (v, y_1)$은 $A$에 없고, $\rho^2(v, y_5) = (v, y_2) \in A$이므로 $\rho_{\downarrow A}(v, y_5) = (v, y_2)$이고 처음 돌아오는 시각은 $2 = k - i_4 + i_1$입니다.
:::
