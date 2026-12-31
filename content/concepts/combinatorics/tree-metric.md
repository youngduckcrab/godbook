---
title: 나무 거리와 네 점 조건
title_en: Tree Metrics and the Four-Point Condition
aliases: [나무 거리, 네 점 조건, 이름표 나무, 그로모프 곱, tree metric, four-point condition, labelled tree, Gromov product]
kind: definition
field: combinatorics
msc: ["05C05", "05C12", "92D15"]
level: undergrad
summary: 변마다 길이가 있는 나무의 꼭짓점에 이름표를 붙이면 이름표 사이의 거리가 생기고, 이것을 나무 거리라 한다. 네 원소마다 세 합의 최댓값이 두 번 나온다는 네 점 조건을 정하고, 모든 나무 거리가 이 조건을 만족함을 보인다.
requires: [real-number-arithmetic, order-properties-of-reals, finite-set, metric-space, sum-over-a-finite-set, graph, walk-and-path-in-a-graph, tree, unique-paths-in-a-tree]
sources:
  - ref: speyer-sturmfels-tropical-mathematics
    loc: "4절 Phylogenetics, p.10 (Fact 5 뒤의 정의), p.11 (Fact 6 뒤의 문단)"
    checked: original
    note: "출처의 tree metric 은 잎이 정확히 n 개이고 잎마다 이름표가 하나씩 붙은 나무로 정한다. 이 항목은 이름표를 아무 꼭짓점에나, 한 꼭짓점에 여럿도 붙일 수 있게 하고, 네 점 조건을 겹치는 원소에도 요구한다."
  - ref: pachter-speyer-subtree-weights
    loc: "1절 Introduction, Tree-Metric Theorem, p.1–2, 2절, p.3"
    checked: original
    note: "네 원소가 서로 다르지 않아도 되는 꼴의 네 점 조건의 출처이다. p.3 은 네 잎을 잇는 부분나무를 다섯 경로로 나누며, 예시 '네 이름표가 붙은 나무'와 같은 모양이다."
  - ref: pachter-sturmfels-phylogenomics
    loc: "7절 Phylogenetic Combinatorics, p.27–28, 식 (15), p.29"
    checked: original
    note: "출처는 변의 길이가 0 이상인 나무가 주는 거리와 네 점 조건을 적는다. 식 (15)는 세 원소의 거리에서 갈림길까지의 길이를 구하는 식으로, 이 항목의 밑점에서 본 곱과 같은 꼴이다."
  - ref: develin-sturmfels-tropical-convexity
    loc: "5절, p.17"
    checked: original
    note: "출처는 나무 거리의 정의와 네 점 조건을 함께 적는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $X = \{1, \dots, n\}$이다. [[graph|그래프]], [[walk-and-path-in-a-graph|걸음과 경로]], [[tree|나무]]는 그래프 이론의 것이다. 나무의 두 꼭짓점 $u$, $v$에 대하여 $u$에서 $v$로 가는 경로는 [[unique-paths-in-a-tree|정확히 하나]]이다.

**이름표 나무.** $T = (V, E)$가 나무이고 $\nu : X \to V$와 $\ell : E \to \mathbb{R}$가 함수이며 모든 $e \in E$에서 $\ell(e) > 0$일 때, $(T, \nu, \ell)$을 $X$의 **이름표 나무**(labelled tree)라 한다. $\nu(i)$는 이름표 $i$가 붙은 꼭짓점이고 $\ell(e)$는 변 $e$의 길이이다. $\nu$는 단사가 아니어도 되고, 이름표가 없는 꼭짓점이 있어도 된다. $u, v \in V$에 대하여 $u$에서 $v$로 가는 경로가 지나는 변들의 길이의 합을 $d_T(u, v)$로 쓴다.

**나무 거리.** 함수 $\delta : X \times X \to \mathbb{R}$에 대하여 $X$의 이름표 나무 $(T, \nu, \ell)$이 있어 모든 $i, j \in X$에서 $\delta(i, j) = d_T(\nu(i), \nu(j))$일 때 $\delta$를 **나무 거리**(tree metric)라 하고, $(T, \nu, \ell)$이 $\delta$를 **준다**고 한다.

**네 점 조건.** $\delta : X \times X \to \mathbb{R}$가 대칭이고 $\delta(i, i) = 0$이라 하자. 서로 다르지 않아도 되는 모든 $i, j, k, l \in X$에 대하여 세 수
$$
\begin{gathered}
\delta(i, j) + \delta(k, l), \\
\delta(i, k) + \delta(j, l), \\
\delta(i, l) + \delta(j, k)
\end{gathered}
$$
의 최댓값이 두 번 이상 나올 때 $\delta$가 **네 점 조건**(four-point condition)을 만족한다고 한다. $i, j, k, l$의 순서를 바꾸어도 세 수의 모임은 같다.

**밑점에서 본 곱.** $\delta$가 위와 같고 $r, i, j \in X$일 때
$$
(i \mid j)_r = \tfrac12 \bigl(\delta(r, i) + \delta(r, j) - \delta(i, j)\bigr)
$$
로 쓴다. 이름표 나무에서 $\rho, u, v \in V$일 때에도 $(u \mid v)_\rho = \tfrac12 (d_T(\rho, u) + d_T(\rho, v) - d_T(u, v))$로 쓴다.

다음이 성립한다. (1)과 (2)에서 $\delta : X \times X \to \mathbb{R}$는 대칭이고 $\delta(i, i) = 0$이다.

1. (삼각부등식)
   - (i) $\delta$가 네 점 조건을 만족하면 모든 $i, j, k \in X$에서 $\delta(i, j) \ge 0$이고 $\delta(i, j) \le \delta(i, k) + \delta(k, j)$이다.
   - (ii) 거꾸로 모든 $i, j, k \in X$에서 $\delta(i, j) \le \delta(i, k) + \delta(k, j)$이면, 네 점 조건은 서로 다른 $i, j, k, l$에서만 확인하면 된다.
2. (밑점으로 바꾸기) $r, i, j, k \in X$일 때, $r, i, j, k$에 대한 네 점 조건의 세 수의 최댓값이 두 번 이상 나오는 것은 정확히 $(i \mid j)_r$, $(j \mid k)_r$, $(i \mid k)_r$의 최솟값이 두 번 이상 나올 때이다.
3. (뿌리에서 본 나무) $(T, \nu, \ell)$이 이름표 나무이고 $\rho \in V$이며 $h(v) = d_T(\rho, v)$라 하자. $u, v, w \in V$이다.
   - (i) $d_T$는 $V$ 위의 [[metric-space|거리]]이다. $v$가 $\rho$에서 $u$로 가는 경로 위에 있으면 $h(u) = h(v) + d_T(v, u)$이다.
   - (ii) $\rho$에서 $u$로 가는 경로를 $p$, $\rho$에서 $v$로 가는 경로를 $q$라 하자. $0 \le i \le a$인 모든 $i$에서 $p(i) = q(i)$인 가장 큰 $a$를 잡고 $m = p(a)$라 하면, $p$와 $q$가 모두 지나는 꼭짓점은 정확히 $p(0), \dots, p(a)$이고
     $$
     (u \mid v)_\rho = h(m)
     $$
     이다. $m$을 두 경로의 **마지막 공통 꼭짓점**이라 한다. 특히 $0 \le (u \mid v)_\rho \le \min(h(u), h(v))$이다.
   - (iii) $(u \mid w)_\rho \ge \min\bigl((u \mid v)_\rho,\ (v \mid w)_\rho\bigr)$이다.
4. (나무 거리는 네 점 조건을 만족한다) $\delta$가 나무 거리이면 $\delta$는 대칭이고 $\delta(i, i) = 0$이며 네 점 조건을 만족한다.
:::

:::english
Let $X = \{1, \dots, n\}$. A **labelled tree** $(T, \nu, \ell)$ on $X$ consists of a tree $T = (V, E)$, a function $\nu : X \to V$ (not necessarily injective, and some vertices may carry no label), and a function $\ell : E \to \mathbb{R}$ with positive values. Let $d_T(u, v)$ be the sum of the lengths of the edges on the path from $u$ to $v$. A function $\delta : X \times X \to \mathbb{R}$ is a **tree metric** if $\delta(i, j) = d_T(\nu(i), \nu(j))$ for some labelled tree. A symmetric $\delta$ with $\delta(i, i) = 0$ satisfies the **four-point condition** if for all $i, j, k, l \in X$, not necessarily distinct, the maximum of $\delta(i, j) + \delta(k, l)$, $\delta(i, k) + \delta(j, l)$, $\delta(i, l) + \delta(j, k)$ is attained at least twice. Put $(i \mid j)_r = \frac12(\delta(r, i) + \delta(r, j) - \delta(i, j))$, and similarly $(u \mid v)_\rho$ for vertices with $d_T$. In (1) and (2) $\delta$ is symmetric with $\delta(i, i) = 0$. (1) (i) The four-point condition implies $\delta(i, j) \ge 0$ and $\delta(i, j) \le \delta(i, k) + \delta(k, j)$. (ii) If $\delta(i, j) \le \delta(i, k) + \delta(k, j)$ for all $i, j, k$, it is enough to check the four-point condition for distinct $i, j, k, l$. (2) The maximum of the three numbers for $r, i, j, k$ is attained at least twice if and only if the minimum of $(i \mid j)_r$, $(j \mid k)_r$, $(i \mid k)_r$ is attained at least twice. (3) Let $\rho \in V$ and $h(v) = d_T(\rho, v)$. (i) $d_T$ is a metric on $V$, and $h(u) = h(v) + d_T(v, u)$ if $v$ lies on the path from $\rho$ to $u$. (ii) Let $p$, $q$ be the paths from $\rho$ to $u$ and $v$, let $a$ be largest with $p(i) = q(i)$ for $0 \le i \le a$, and put $m = p(a)$, the last common vertex. The vertices on both paths are exactly $p(0), \dots, p(a)$, and $(u \mid v)_\rho = h(m)$; in particular $0 \le (u \mid v)_\rho \le \min(h(u), h(v))$. (iii) $(u \mid w)_\rho \ge \min((u \mid v)_\rho, (v \mid w)_\rho)$. (4) Every tree metric is symmetric, vanishes on the diagonal, and satisfies the four-point condition.
:::

## 직관

여러 생물의 유전자를 견주어 서로 얼마나 다른지를 표로 만들었다고 합시다. 이 생물들이 한 조상에서 갈라져 나왔다면, 표의 수는 가계도를 따라 잰 거리일 것입니다. 표만 보고 가계도가 있는지 알 수 있을까요? 네 점 조건은 이 물음에 답하려고 만든 조건입니다.

나무에서 네 점을 고르면 두 점씩 가지로 갈라져 있고 가운데를 잇는 길이 하나 있습니다. 이 길의 길이는 $0$일 수도 있습니다. 같은 쪽끼리 짝지으면 가운데 길을 지나지 않고, 다른 쪽끼리 짝지으면 두 거리 모두 가운데 길을 지납니다. 다른 쪽끼리 짝짓는 방법이 둘이므로 가장 큰 합이 두 번 나옵니다.

$(i \mid j)_r$는 $r$에서 출발한 두 여행자가 $i$와 $j$로 갈 때 함께 가는 거리입니다. 나무에서는 한 번 갈라지면 다시 만나지 않습니다. $u$로 가는 사람과 $v$로 가는 사람이 $5$만큼 함께 가고, $v$로 가는 사람과 $w$로 가는 사람이 $3$만큼 함께 가면, $u$로 가는 사람과 $w$로 가는 사람은 적어도 $3$만큼 함께 갑니다. 이것이 (3)의 (iii)이고, 네 점 조건은 이 말을 대칭으로 적은 것입니다.

## 성질의 증명

:::idea
나무에서 뿌리로부터의 두 경로는 한동안 같이 가다가 갈라진 뒤 다시 만나지 않는다. 같이 간 길이가 $(u \mid v)_\rho$이다. (2)는 세 합에 같은 수를 빼는 계산이다.
:::

:::hint
네 점 조건에 $(i, i, j, j)$와 $(i, j, k, k)$를 넣어 보세요.
:::

:::proof
**(1)** (i) $i, i, j, j$를 넣으면 세 수는 $0$, $2\delta(i, j)$, $2\delta(i, j)$이다. $\delta(i, j) < 0$이면 최댓값 $0$이 한 번만 나오므로 어긋난다. $i, j, k, k$를 넣으면 세 수는 $\delta(i, j)$, $\delta(i, k) + \delta(j, k)$, $\delta(i, k) + \delta(j, k)$이다. $\delta(i, j)$가 뒤의 수보다 크면 최댓값이 한 번만 나오므로 어긋난다.

(ii) 넷 가운데 같은 것이 있으면 순서를 바꾸어 $i, j, k, k$로 쓸 수 있고, 세 수는 위와 같다. $\delta(i, j) \le \delta(i, k) + \delta(k, j)$이므로 최댓값은 뒤의 두 수에서 나온다.

**(2)** $h_i = \delta(r, i)$라 하면 $\delta(i, j) = h_i + h_j - 2(i \mid j)_r$이므로
$$
\begin{aligned}
&\delta(r, k) + \delta(i, j) \\
&= h_i + h_j + h_k - 2(i \mid j)_r
\end{aligned}
$$
이고, 다른 두 수도 $(j \mid k)_r$, $(i \mid k)_r$에 대하여 같은 꼴이다. $h_i + h_j + h_k$는 셋에 공통이므로 최댓값이 나오는 자리는 $(\cdot \mid \cdot)_r$의 최솟값이 나오는 자리와 같다.

**(3)** (i) $u = v$이면 경로의 길이가 $0$이므로 $d_T(u, v) = 0$이고, $u \ne v$이면 변을 하나 이상 지나므로 $d_T(u, v) > 0$이다. 경로를 거꾸로 가도 지나는 변이 같으므로 대칭이다. $u$에서 $v$로 가는 경로와 $v$에서 $w$로 가는 경로를 이으면 $u$에서 $w$로 가는 걸음이고, 그 걸음의 변만 지나는 경로가 있다([[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (3)). 이것이 $u$에서 $w$로 가는 하나뿐인 경로이고 변마다 한 번씩만 지나므로 $d_T(u, w) \le d_T(u, v) + d_T(v, w)$이다. $v$가 $\rho$에서 $u$로 가는 경로 위에 있으면 이 경로의 두 부분이 $\rho$에서 $v$로, $v$에서 $u$로 가는 경로이므로 둘째 주장이 나온다.

(ii) $p(0) = q(0) = \rho$이므로 $a$가 있다. $p(i) = q(j)$라 하자. $p$의 $0$부터 $i$까지의 부분과 $q$의 $0$부터 $j$까지의 부분은 $\rho$에서 같은 꼭짓점으로 가는 경로이므로 같다. 따라서 $i = j$이고 $i \le a$이다. 그러므로 공통 꼭짓점은 정확히 $p(0), \dots, p(a)$이다. $u$에서 $p$를 거꾸로 따라 $m$까지 간 뒤 $q$를 따라 $v$까지 가는 걸음은 같은 꼭짓점을 두 번 지나지 않으므로 $u$에서 $v$로 가는 경로이다. (i)에 의해
$$
\begin{aligned}
d_T(u, v) &= d_T(u, m) + d_T(m, v) \\
&= h(u) + h(v) - 2h(m)
\end{aligned}
$$
이고 $(u \mid v)_\rho = h(m)$이다. $m$이 두 경로 위에 있으므로 $0 \le h(m) \le \min(h(u), h(v))$이다.

(iii) $\rho$에서 $u$, $v$, $w$로 가는 경로를 $p$, $q$, $s$라 하고, $p$와 $q$에 대한 (ii)의 수를 $a$, $q$와 $s$에 대한 것을 $b$라 하자. $c = \min(a, b)$이면 $i \le c$에서 $p(i) = q(i) = s(i)$이므로 $q(c)$는 $p$와 $s$의 공통 꼭짓점이다. $h$는 경로를 따라 커지므로 $(u \mid w)_\rho \ge h(q(c)) = \min(h(q(a)), h(q(b)))$이고, 오른쪽이 $\min((u \mid v)_\rho, (v \mid w)_\rho)$이다.

**(4)** 대칭과 $\delta(i, i) = 0$은 (3)의 (i)에서 나온다. $i, j, k, l \in X$라 하고 $\rho = \nu(l)$로 두면 $(i \mid j)_l = (\nu(i) \mid \nu(j))_\rho$이다. (3)의 (iii)을 세 가지 순서로 쓰면 $(i \mid j)_l$, $(j \mid k)_l$, $(i \mid k)_l$은 저마다 나머지 둘의 최솟값 이상이다. 최솟값이 한 번만 나오면 그 수가 나머지 둘의 최솟값보다 작아 어긋나므로 최솟값은 두 번 이상 나온다. $r = l$로 두고 (2)를 쓴다.
:::

## 예시와 반례

:::example[네 이름표가 붙은 나무]
꼭짓점 $a$와 $b$를 길이 $2$인 변으로 잇고, $a$에 이름표 $1$, $2$의 꼭짓점을 길이 $2$, $1$인 변으로, $b$에 이름표 $3$, $4$의 꼭짓점을 길이 $3$, $1$인 변으로 이읍시다. 그러면
$$
\begin{gathered}
\delta(1,2) = 3, \quad \delta(3,4) = 4, \\
\delta(1,3) = 7, \quad \delta(2,4) = 4, \\
\delta(1,4) = 5, \quad \delta(2,3) = 6
\end{gathered}
$$
이고 세 합은 $7$, $11$, $11$입니다. 최댓값 $11$이 두 번 나옵니다. $11 - 7 = 4$는 가운데 변의 길이의 두 배입니다. $r = 1$이면 $(2 \mid 3)_1 = 2$, $(2 \mid 4)_1 = 2$, $(3 \mid 4)_1 = 4$이고, $2$는 $1$에서 $a$까지, $4$는 $1$에서 $b$까지의 거리입니다.
:::

:::counterexample[나무에서 나오지 않는 거리]
네 점을 원형으로 놓고 이웃한 점 사이를 $1$, 마주 보는 점 사이를 $2$로 합시다. $\delta(1,2) = \delta(2,3) = \delta(3,4) = \delta(1,4) = 1$이고 $\delta(1,3) = \delta(2,4) = 2$입니다. 거리의 조건은 모두 성립하지만 세 합이 $2$, $4$, $2$여서 최댓값이 한 번만 나옵니다. (4)에 의해 나무 거리가 아닙니다.
:::

## 확인 질문

:::check[서로 다른 $i$, $j$에서 $\delta(i, j) = 0$인 나무 거리가 있는가?]
있습니다. 두 이름표를 같은 꼭짓점에 붙이면 됩니다. 이 때문에 나무 거리는 [[metric-space|거리공간]]의 거리가 아닐 수 있습니다. $\nu$가 단사이면 거리입니다.
:::

:::check[원소가 셋인 $X$에서 삼각부등식을 만족하는 대칭인 $\delta$ ($\delta(i, i) = 0$)는 네 점 조건을 만족하는가?]
그렇습니다. 서로 다른 네 원소가 없으므로 (1)의 (ii)에 의해 더 확인할 것이 없습니다.
:::
