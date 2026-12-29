---
title: 꺾은선 그림
title_en: Polygonal Drawings
aliases: [꺾은선 호, 꺾은선으로 그리기, 고리 지우기, 변이 나가는 방향, polygonal arc, polygonal drawing, loop erasure]
kind: theorem
field: combinatorics
msc: ["05C10", "57M15"]
level: undergrad
summary: 꺾은선의 상이기도 한 단순 호를 꺾은선 호라 하고, 변의 호가 모두 꺾은선 호인 그림을 꺾은선 그림이라 한다. 그래프의 그림이 있으면 꼭짓점의 자리가 같은 꺾은선 그림이 있다. 꺾은선 그림에서는 꼭짓점 가까이에서 그림의 상이 차수만큼의 서로 다른 반지름이 되므로, 변마다 꼭짓점에서 나가는 방향이 정해진다.
requires: [graph, drawing-of-a-graph, arcs-do-not-separate-the-plane, degree-and-handshake-lemma, open-ball, plane-and-complex-plane, chain-of-curves, distance-to-a-set, extreme-value-theorem-for-compact-spaces, mathematical-induction, maximum-of-finite-set, finite-preimages-lemma, closed-subset-of-compact, polygonal-connectedness-of-open-sets, union-of-connected-sets, complex-conjugate, complex-exponential-function]
proof: full
sources:
  - ref: planetmath-plane-topology
    loc: "05C10-PlanarGraph.tex:60 (Description)"
    checked: original
    note: "출처는 planar graph 에 모든 변을 선분으로 그린 그림이 있다고 진술하고 Wagner, Fáry, Stein 이 저마다 찾았다고 적는다. 증명은 주지 않는다. 이 항목의 (4)는 선분 하나가 아니라 꺾은선을 허락하는 더 약한 진술이고, 대신 꼭짓점의 자리를 그대로 둔다. (1)–(5)의 증명은 이 사이트가 썼다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Planar Graphs, source/s_graphs_planar.ptx:22–25"
    checked: original
    note: "출처는 그래프의 drawing 을 처음부터 변마다 단순한 꺾은선 호(simple polygonal arc)를 쓰는 것으로 정한다. 이 항목의 꺾은선 그림이 이것이다. 출처는 임의의 곡선 대신 꺾은선 호를 골라도 제약이 되지 않는다고 하고, 아주 짧은 선분들로 어떤 곡선이든 어림할 수 있다는 것을 까닭으로 든다. (4)가 그 사실에 해당한다. 확인 질문 '(4)의 증명에서 원판을 쓰지 않고 변의 호마다 가까운 꺾은선으로 바꾸기만 하면 되는가?'가 호마다 따로 어림하는 것과 (4)의 증명이 다른 점을 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G = (V, E)$는 [[graph|그래프]]이다. 그림 $\mathfrak{s}$, 자리 $\mathfrak{s}(v)$, 변의 호 $\mathfrak{s}(e)$, 상 $|\mathfrak{s}|$, $\mathfrak{s}|_H$는 [[drawing-of-a-graph|그래프의 그림]]의 것이고, 단순 호와 그 끝점은 [[arcs-do-not-separate-the-plane|단순 호는 평면을 나누지 않는다]]의 것이다. $v$의 이웃 집합 $\Gamma_G(v)$는 [[graph|그래프]], 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이다. $C(z, r)$는 중심이 $z$이고 반지름이 $r$인 [[open-ball|닫힌 공]]이다. 복소수 $p$, $q$를 잇는 선분 $\{(1 - t)p + tq : 0 \le t \le 1\}$을 이 항목에서 $[p, q]$로 쓴다. $[p, p] = \{p\}$이다.

**꺾은선 호.** $m$이 자연수이고 $q_0, \dots, q_m$이 복소수일 때 $[q_0, q_1] \cup \dots \cup [q_{m-1}, q_m]$을 $q_0, \dots, q_m$을 차례로 잇는 **꺾은선의 상**이라 한다. [[plane-and-complex-plane|ℝ² 를 ℂ 로 옮기는 사상]]으로 옮기면 [[chain-of-curves|곡선열]]의 (5)의 꺾은선의 상이다. 어떤 $q_0, \dots, q_m$을 차례로 잇는 꺾은선의 상이면서 단순 호인 집합을 **꺾은선 호**(polygonal arc)라 한다.

**꺾은선 그림.** $G$의 그림 $\mathfrak{s}$에서 모든 변의 호가 꺾은선 호이면 $\mathfrak{s}$를 **꺾은선 그림**(polygonal drawing)이라 한다. 변이 없는 그래프의 그림은 모두 꺾은선 그림이다.

다음이 성립한다.

1. (꺾은선 호의 꼭짓점 열)
   - (i) $A$가 끝점이 $p$, $q$인 꺾은선 호이면, $q_0 = p$, $q_m = q$이고 $A$가 $q_0, \dots, q_m$을 차례로 잇는 꺾은선의 상이며 다음을 만족하는 자연수 $m$과 서로 다른 복소수 $q_0, \dots, q_m$이 있다. $1 \le i < j \le m$일 때 $[q_{i-1}, q_i] \cap [q_{j-1}, q_j]$는 $j = i + 1$이면 $\{q_i\}$이고, $j > i + 1$이면 공집합이다.
   - (ii) 거꾸로 (i)의 조건을 만족하는 $q_0, \dots, q_m$을 차례로 잇는 꺾은선의 상은 끝점이 $q_0$, $q_m$인 꺾은선 호이다.
   - (iii) 꺾은선 호에 포함되는 단순 호는 꺾은선 호이다.
2. (고리 지우기) $p \ne q$이고 $q_0 = p$, $q_m = q$이면, $q_0, \dots, q_m$을 차례로 잇는 꺾은선의 상은 끝점이 $p$, $q$인 꺾은선 호를 포함한다.
3. (점 가까이의 모양) $\mathfrak{s}$가 $G$의 꺾은선 그림이라 하자.
   - (i) $v \in V$라 하자. 이웃 $w \in \Gamma_G(v)$마다 절댓값이 $1$인 복소수 $u_{\mathfrak{s}}(v, w)$가 하나로 정해지고, 어떤 $r_0 > 0$에 대하여 $0 < r \le r_0$인 모든 $r$에서 다음이 성립한다.
     $$
     \begin{aligned}
     &\mathfrak{s}(\{v, w\}) \cap C(\mathfrak{s}(v), r) \\
     &\ = [\mathfrak{s}(v),\ \mathfrak{s}(v) + r\,u_{\mathfrak{s}}(v, w)]
     \end{aligned}
     $$
     $w \ne w'$이면 $u_{\mathfrak{s}}(v, w) \ne u_{\mathfrak{s}}(v, w')$이고, $|\mathfrak{s}| \cap C(\mathfrak{s}(v), r)$은 $\{\mathfrak{s}(v)\}$와 이 $\deg_G(v)$개의 반지름의 합집합이다. $u_{\mathfrak{s}}(v, w)$를 $\mathfrak{s}$에서 변 $\{v, w\}$가 $v$에서 **나가는 방향**이라 한다.
   - (ii) $e \in E$이고 $q_0, \dots, q_m$이 $\mathfrak{s}(e)$에 대한 (1)의 (i)의 열이며, $x$가 $\mathfrak{s}(e)$의 두 끝점이 아닌 점이라 하자. 절댓값이 $1$인 서로 다른 복소수 $a$, $b$와 $r_0 > 0$이 있어 $0 < r \le r_0$인 모든 $r$에서
     $$
     \begin{aligned}
     &|\mathfrak{s}| \cap C(x, r) \\
     &\ = [x, x + ra] \cup [x, x + rb]
     \end{aligned}
     $$
     이다. $x$가 $[q_{j-1}, q_j]$의 점이고 $q_{j-1}$, $q_j$와 다르면 $a = (q_j - q_{j-1})/|q_j - q_{j-1}|$, $b = -a$이다. $0 < j < m$이고 $x = q_j$이면 $a = (q_{j-1} - q_j)/|q_{j-1} - q_j|$, $b = (q_{j+1} - q_j)/|q_{j+1} - q_j|$이다.
4. (꺾은선 그림으로 바꾸기) $\mathfrak{s}$가 $G$의 그림이면, 모든 $v \in V$에서 $\mathfrak{s}'(v) = \mathfrak{s}(v)$인 $G$의 꺾은선 그림 $\mathfrak{s}'$이 있다. 따라서 $G$를 평면에 그릴 수 있는 것은 정확히 $G$의 꺾은선 그림이 있을 때이다.
5. (옮기기) $\mathfrak{s}$가 $G$의 꺾은선 그림이라 하자.
   - (i) $H$가 $G$의 부분그래프이면 $\mathfrak{s}|_H$는 $H$의 꺾은선 그림이고, $\{v, w\}$가 $H$의 변이면 $u_{\mathfrak{s}|_H}(v, w) = u_{\mathfrak{s}}(v, w)$이다.
   - (ii) $c$, $d$가 복소수이고 $c \ne 0$이며, $h(z) = cz + d$이거나 $h(z) = c\overline{z} + d$라 하자. $\mathfrak{s}$를 $h$로 옮긴 그림은 꺾은선 그림이고, 그 그림에서 $\{v, w\}$가 $v$에서 나가는 방향은 $u = u_{\mathfrak{s}}(v, w)$라 할 때 앞의 경우 $(c/|c|)\,u$, 뒤의 경우 $(c/|c|)\,\overline{u}$이다.
:::

:::english
Let $G = (V, E)$ be a graph. Drawings $\mathfrak{s}$, positions $\mathfrak{s}(v)$, arcs $\mathfrak{s}(e)$ of edges, the image $|\mathfrak{s}|$ and $\mathfrak{s}|_H$ are as in the entry on drawings of a graph, and simple arcs and their endpoints are as in the entry on arcs. The neighbourhood $\Gamma_G(v)$ of $v$ is as in the entry on graphs and the degree $\deg_G(v)$ as in the entry on degrees. The set $C(z, r)$ is the closed ball with centre $z$ and radius $r$. In this entry the line segment $\{(1 - t)p + tq : 0 \le t \le 1\}$ joining complex numbers $p$, $q$ is written $[p, q]$. We have $[p, p] = \{p\}$.

**Polygonal arcs.** For a natural number $m$ and complex numbers $q_0, \dots, q_m$, the set $[q_0, q_1] \cup \dots \cup [q_{m-1}, q_m]$ is called the **image of the polygonal chain** through $q_0, \dots, q_m$ in this order. Under the map from $\mathbb{R}^2$ to $\mathbb{C}$ it is the image of a polygonal chain as in (5) of the entry on chains of curves. A set that is a simple arc and is also the image of the polygonal chain through some $q_0, \dots, q_m$ is called a **polygonal arc**.

**Polygonal drawings.** A drawing $\mathfrak{s}$ of $G$ in which the arc of every edge is a polygonal arc is called a **polygonal drawing**. Every drawing of a graph without edges is a polygonal drawing.

The following hold.

1. (The vertex sequence of a polygonal arc)
   - (i) If $A$ is a polygonal arc with endpoints $p$, $q$, then there are a natural number $m$ and distinct complex numbers $q_0, \dots, q_m$ with $q_0 = p$, $q_m = q$ such that $A$ is the image of the polygonal chain through $q_0, \dots, q_m$ and the following holds. For $1 \le i < j \le m$ the set $[q_{i-1}, q_i] \cap [q_{j-1}, q_j]$ is $\{q_i\}$ if $j = i + 1$, and is empty if $j > i + 1$.
   - (ii) Conversely, if $q_0, \dots, q_m$ satisfy the conditions in (i), then the image of the polygonal chain through $q_0, \dots, q_m$ is a polygonal arc with endpoints $q_0$, $q_m$.
   - (iii) A simple arc contained in a polygonal arc is a polygonal arc.
2. (Erasing loops) If $p \ne q$ and $q_0 = p$, $q_m = q$, then the image of the polygonal chain through $q_0, \dots, q_m$ contains a polygonal arc with endpoints $p$, $q$.
3. (Shape near a point) Let $\mathfrak{s}$ be a polygonal drawing of $G$.
   - (i) Let $v \in V$. For each neighbour $w \in \Gamma_G(v)$ there is exactly one complex number $u_{\mathfrak{s}}(v, w)$ of absolute value $1$ such that the following holds for some $r_0 > 0$ and all $r$ with $0 < r \le r_0$.
     $$
     \begin{aligned}
     &\mathfrak{s}(\{v, w\}) \cap C(\mathfrak{s}(v), r) \\
     &\ = [\mathfrak{s}(v),\ \mathfrak{s}(v) + r\,u_{\mathfrak{s}}(v, w)]
     \end{aligned}
     $$
     If $w \ne w'$, then $u_{\mathfrak{s}}(v, w) \ne u_{\mathfrak{s}}(v, w')$, and $|\mathfrak{s}| \cap C(\mathfrak{s}(v), r)$ is the union of $\{\mathfrak{s}(v)\}$ and these $\deg_G(v)$ radii. We call $u_{\mathfrak{s}}(v, w)$ the **direction** in which the edge $\{v, w\}$ **leaves** $v$ in $\mathfrak{s}$.
   - (ii) Let $e \in E$, let $q_0, \dots, q_m$ be a sequence for $\mathfrak{s}(e)$ as in (1)(i), and let $x$ be a point of $\mathfrak{s}(e)$ other than its two endpoints. There are distinct complex numbers $a$, $b$ of absolute value $1$ and $r_0 > 0$ such that for all $r$ with $0 < r \le r_0$
     $$
     \begin{aligned}
     &|\mathfrak{s}| \cap C(x, r) \\
     &\ = [x, x + ra] \cup [x, x + rb].
     \end{aligned}
     $$
     If $x$ is a point of $[q_{j-1}, q_j]$ other than $q_{j-1}$, $q_j$, then $a = (q_j - q_{j-1})/|q_j - q_{j-1}|$ and $b = -a$. If $0 < j < m$ and $x = q_j$, then $a = (q_{j-1} - q_j)/|q_{j-1} - q_j|$ and $b = (q_{j+1} - q_j)/|q_{j+1} - q_j|$.
4. (Passing to a polygonal drawing) If $\mathfrak{s}$ is a drawing of $G$, then there is a polygonal drawing $\mathfrak{s}'$ of $G$ with $\mathfrak{s}'(v) = \mathfrak{s}(v)$ for all $v \in V$. Hence $G$ can be drawn in the plane if and only if $G$ has a polygonal drawing.
5. (Moving) Let $\mathfrak{s}$ be a polygonal drawing of $G$.
   - (i) If $H$ is a subgraph of $G$, then $\mathfrak{s}|_H$ is a polygonal drawing of $H$, and $u_{\mathfrak{s}|_H}(v, w) = u_{\mathfrak{s}}(v, w)$ for every edge $\{v, w\}$ of $H$.
   - (ii) Let $c$, $d$ be complex numbers with $c \ne 0$, and let $h(z) = cz + d$ or $h(z) = c\overline{z} + d$. The drawing obtained by moving $\mathfrak{s}$ by $h$ is a polygonal drawing. The direction in which $\{v, w\}$ leaves $v$ in it is, with $u = u_{\mathfrak{s}}(v, w)$, equal to $(c/|c|)\,u$ in the first case and $(c/|c|)\,\overline{u}$ in the second.
:::

## 직관

앞에서 변의 호는 연속이고 자기 자신과 만나지 않기만 하면 되었습니다. 그래서 어떤 변은 꼭짓점 둘레를 한없이 감으며 다가가고, 그런 변에는 "어느 쪽으로 나간다"는 말이 없습니다. 꼭짓점 둘레에 변이 어떤 차례로 놓였는지 말하려면 나가는 방향이 있어야 합니다. 이 항목은 자리를 그대로 두고 변만 다시 그려 그런 그림을 얻습니다.

판자에 못을 박고 못 사이에 실을 늘어뜨렸다고 합시다. 못마다 같은 크기의 작은 원판을 씌웁니다. 원판 밖에 있는 실은 서로 닿지 않으니 실마다 가는 관을 씌워도 관끼리 닿지 않게 할 수 있습니다. 관 안에서 실을 꺾은선으로 바꿉니다. 원판 안에서는 엉킨 실을 걷어 내고, 원판 둘레에서 실이 들어오던 곳과 못을 곧은 반지름으로 잇습니다. 둘레의 서로 다른 점에서 오는 반지름은 가운데에서만 만납니다. 관이 원판 안으로 조금 넘어올 수 있으므로, 관을 충분히 가늘게 해서 넘어온 부분이 다른 실의 반지름에 닿지 않게 합니다.

이렇게 이은 꺾은선은 자기 자신과 엇갈릴 수 있습니다. 그때는 엇갈린 곳에서 돌아 나온 고리를 잘라 냅니다((2)). 고리를 잘라 내면 집합이 줄어들 뿐이므로 다른 변과 새로 닿을 일은 없습니다.

## 증명

:::idea
(1)은 꺾은선 호의 매개화에서 선분마다 닫힌구간 하나가 대응한다는 것으로 매개변수의 구간을 나눕니다. (2)는 선분의 개수에 대한 귀납이고, 마지막 선분이 앞에서 얻은 호를 마지막으로 만나는 점에서 갈아탑니다. (4)는 꼭짓점 둘레의 원판 밖에 있는 호의 조각들이 서로소인 콤팩트 집합이므로 서로소인 열린 근방을 갖는다는 것을 씁니다.
:::

:::hint
(4)에서 변의 호가 $\mathfrak{s}(u)$ 둘레의 원판을 마지막으로 떠나는 점 다음에, $\mathfrak{s}(v)$ 둘레의 원판에 처음 닿는 점까지를 떼어 내면 그 조각은 두 원판과 몇 점에서 만납니까?
:::

:::hint
(4)에서 한 원판의 둘레 위의 서로 다른 두 점에서 중심으로 가는 두 반지름은 어디에서 만납니까?
:::

:::proof
"호 (1)"은 [[arcs-do-not-separate-the-plane|단순 호는 평면을 나누지 않는다]]의, "그림 (1)"은 [[drawing-of-a-graph|그래프의 그림]]의 번호이다. $\operatorname{dist}$는 [[distance-to-a-set|점과 집합 사이의 거리]]의 것이다.

**두 집합 사이의 거리.** $M$이 공집합이 아닌 콤팩트 집합이고 $F$가 공집합이 아닌 닫힌집합이며 $M \cap F = \emptyset$이면, $z$에서의 값이 $\operatorname{dist}(z, F)$인 함수는 $M$에서 연속이고 양수이므로([[distance-to-a-set|점과 집합 사이의 거리]]의 (3)과 (5)) 최솟값을 갖고 그것은 양수이다([[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)). 이 최솟값을 $\delta(M, F)$로 쓴다. $z \in M$이고 $y \in F$이면 $|z - y| \ge \delta(M, F)$이다.

**(1).** (i), (iii) $\alpha$가 $A$의 매개화이고 $\alpha(0) = p$, $\alpha(1) = q$라 하자. $A$가 $r_0, \dots, r_n$을 차례로 잇는 꺾은선의 상이라 하고 $S_j = [r_{j-1}, r_j]$로 둔다. $r_{j-1} \ne r_j$이면 $S_j$는 $A$에 포함되는 단순 호이므로(호 (5)) 호 (4)의 (ii)에 의해 $S_j = \alpha([s_j, t_j])$인 $s_j < t_j$가 있다. $r_{j-1} = r_j$이면 $S_j$는 한 점이고 $S_j = \{\alpha(s_j)\}$인 $s_j$를 잡아 $t_j = s_j$로 둔다. $\alpha$는 단사이므로 $\alpha^{-1}(S_j) = [s_j, t_j]$이고(한 점이면 $\{s_j\}$), 이 집합들의 합집합은 $[0, 1]$이다. (iii)을 위해 $A'$이 $A$에 포함되는 단순 호라 하고, 호 (4)의 (ii)로 $A' = \alpha([s, t])$인 $0 \le s < t \le 1$을 잡는다.

$0$, $1$, $s$, $t$와 모든 $s_j$, $t_j$의 유한집합의 원소를 크기순으로 $0 = \tau_0 < \tau_1 < \dots < \tau_m = 1$로 늘어놓고 $q_i = \alpha(\tau_i)$로 둔다. $1 \le i \le m$이라 하자. $\mu = \frac{\tau_{i-1} + \tau_i}{2}$를 품는 $[s_j, t_j]$가 있다. $\tau_{i-1}$과 $\tau_i$ 사이에는 $s_j$도 $t_j$도 없고 $\mu$는 그 둘과 다르므로 $s_j \le \tau_{i-1}$이고 $\tau_i \le t_j$이다. 따라서 $\alpha([\tau_{i-1}, \tau_i])$는 끝점이 $q_{i-1}$, $q_i$이고(호 (4)의 (i)) $S_j$에 포함되는 단순 호이다. $\sigma(\lambda) = (1 - \lambda)r_{j-1} + \lambda r_j$는 $S_j$의 매개화이므로 호 (4)의 (ii)에 의해 이 호는 어떤 $\lambda < \lambda'$에 대한 $\sigma([\lambda, \lambda'])$, 곧 $\sigma(\lambda)$와 $\sigma(\lambda')$을 잇는 선분이다. 끝점 둘의 집합은 매개화와 무관하므로 그것은 $\{q_{i-1}, q_i\}$이고
$$
\alpha([\tau_{i-1}, \tau_i]) = [q_{i-1}, q_i]
$$
이다. $\alpha$는 단사이므로 $q_0, \dots, q_m$은 서로 다르고, $i < j$일 때 $[q_{i-1}, q_i] \cap [q_{j-1}, q_j]$는 $[\tau_{i-1}, \tau_i] \cap [\tau_{j-1}, \tau_j]$의 상이다. 이 구간들의 교집합은 $j = i + 1$이면 $\{\tau_i\}$이고 $j > i + 1$이면 공집합이다. (i)이 증명되었다. $s = \tau_k$, $t = \tau_l$이면 $A'$은 $q_k, \dots, q_l$을 차례로 잇는 꺾은선의 상이므로 (iii)도 증명되었다.

(ii) $i$에 대한 [[mathematical-induction|귀납법]]으로 $q_0, \dots, q_i$를 차례로 잇는 꺾은선의 상 $A_i$가 끝점이 $q_0$, $q_i$인 단순 호임을 보인다. $i = 1$이면 선분이다(호 (5)). $1 \le i < m$이면 조건에 의해 $A_i \cap [q_i, q_{i+1}] = \{q_i\}$이고 $q_i$는 두 호의 공통의 끝점이므로 호 (4)의 (iii)에 의해 $A_{i+1}$은 끝점이 $q_0$, $q_{i+1}$인 단순 호이다.

**(2).** $m$에 대한 귀납법이다. $m = 1$이면 $[p, q]$ 자신이다. $m \ge 2$라 하고 $m - 1$에서 성립한다고 하자. $L$을 $q_0, \dots, q_m$을 차례로 잇는 꺾은선의 상이라 한다. $q_{m-1} = p$이면 $[q_{m-1}, q_m] = [p, q]$가 구하는 호이다. $q_{m-1} \ne p$라 하자. 귀납 가정에 의해 끝점이 $p$, $q_{m-1}$이고 $q_0, \dots, q_{m-1}$을 차례로 잇는 꺾은선의 상에 포함되는 꺾은선 호 $B$가 있다. $\beta$를 $\beta(0) = p$인 $B$의 매개화라 하자.

$q \in B$이면 $q = \beta(t)$인 $t$가 있고 $q \ne p$이므로 $t > 0$이다. $\beta([0, t])$는 끝점이 $p$, $q$인 단순 호이고(호 (4)의 (i)) (1)의 (iii)에 의해 꺾은선 호이다.

$q \notin B$라 하자. $q_{m-1} \in B$이므로 $q_{m-1} \ne q$이다. $\{\lambda \in [0, 1] : (1 - \lambda)q_{m-1} + \lambda q \in B\}$는 $0$을 품는 닫힌집합이므로 최댓값 $\lambda_0$을 갖고, $q \notin B$이므로 $\lambda_0 < 1$이다. $y = (1 - \lambda_0)q_{m-1} + \lambda_0 q$로 두면 $y \ne q$이고 $B \cap [y, q] = \{y\}$이다. $y = p$이면 $[p, q]$가 구하는 호이다. $y \ne p$이면 $y = \beta(t)$인 $t > 0$이 있고, $B' = \beta([0, t])$는 끝점이 $p$, $y$인 꺾은선 호이며 $B' \cap [y, q] = \{y\}$이다. 호 (4)의 (iii)에 의해 $B' \cup [y, q]$는 끝점이 $p$, $q$인 단순 호이다. 이것은 $B'$의 꼭짓점 열에 $q$를 덧붙인 열을 차례로 잇는 꺾은선의 상이고 $L$에 포함된다.

**(3).** $z \ne z'$이고 $a = (z' - z)/|z' - z|$이면, $0 < r \le |z' - z|$일 때 $[z, z'] \cap C(z, r) = [z, z + ra]$이다. $[z, z']$의 점이 $z + \lambda a$($0 \le \lambda \le |z' - z|$)의 꼴이기 때문이다.

(i) $z = \mathfrak{s}(v)$로 쓴다. $w \in \Gamma_G(v)$이고 $e = \{v, w\}$라 하자. (1)의 (i)로 $q_0 = z$인 $\mathfrak{s}(e)$의 열 $q_0, \dots, q_m$을 잡는다. 이 열의 조건에 의해 $j \ge 2$이면 $z \notin [q_{j-1}, q_j]$이다. $a_w = (q_1 - z)/|q_1 - z|$로 둔다. 이제 $r_0$을 다음 양수 전체의 최솟값의 절반으로 둔다. 이웃 $w$마다 위의 $|q_1 - z|$와, $j \ge 2$인 선분마다 $\operatorname{dist}(z, [q_{j-1}, q_j])$, 그리고 $v \notin e'$인 변 $e'$마다 $\operatorname{dist}(z, \mathfrak{s}(e'))$, $v$와 다른 꼭짓점 $w'$마다 $|z - \mathfrak{s}(w')|$이다. $\operatorname{dist}$의 값은 $z$가 그 닫힌집합의 점이 아니므로 양수이고((나)와 [[distance-to-a-set|점과 집합 사이의 거리]]의 (5)), 이런 수는 유한 개이다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)과 (5)). 이런 수가 하나도 없으면, 곧 $V = \{v\}$이면 $r_0 = 1$로 둔다. $0 < r \le r_0$이면 $C(z, r)$은 다른 자리, $v$에 붙지 않은 변의 호, $j \ge 2$인 선분과 만나지 않으므로 $\mathfrak{s}(\{v, w\}) \cap C(z, r) = [z, z + ra_w]$이고, $|\mathfrak{s}| \cap C(z, r)$은 $\{z\}$와 이 반지름들의 합집합이다. $w \ne w'$인데 $a_w = a_{w'}$이면 두 변의 호가 $z$가 아닌 점을 무한히 많이 함께 갖게 되어 그림 (1)의 (iii)과 어긋난다. 이웃은 $\deg_G(v)$개이다.

절댓값이 $1$인 $a$, $a'$에 대하여 $[z, z + ra] = [z, z + ra']$이면 $z$에서의 거리가 $r$인 점이 같으므로 $a = a'$이다. 따라서 $u_{\mathfrak{s}}(v, w) = a_w$는 처음에 잡은 열과 상관없이 하나로 정해진다.

(ii) 그림 (1)의 (ii)에 의해 $x$는 다른 변의 호에도 어떤 자리에도 들지 않는다. $x$가 $[q_{j-1}, q_j]$의 양 끝이 아닌 점이면 (1)의 (i)의 조건에 의해 다른 선분에는 들지 않는다. $0 < j < m$이고 $x = q_j$이면 $x$를 품는 선분은 $[q_{j-1}, q_j]$와 $[q_j, q_{j+1}]$ 둘이다. $x$를 품지 않는 선분, 다른 변의 호, 자리는 유한 개의 닫힌집합이므로 (i)에서처럼 작은 $r_0$을 잡으면 $C(x, r_0)$은 이들과 만나지 않는다. $r_0$이 $x$에서 $x$를 품는 선분의 $x$가 아닌 끝점까지의 거리 이하이기도 하게 하면, 첫머리의 사실에 의해 $|\mathfrak{s}| \cap C(x, r)$은 진술의 $a$, $b$에 대한 두 반지름의 합집합이다. 첫째 경우에는 $[q_{j-1}, q_j]$를 $x$에서 $q_{j-1}$과 $q_j$로 가는 두 선분으로 나눈다. 둘째 경우에 $a = b$이면 두 선분이 $q_j$가 아닌 점을 함께 갖게 되어 (1)의 (i)의 조건과 어긋난다.

**(4).** $E = \emptyset$이면 $\mathfrak{s}' = \mathfrak{s}$이다. $E \ne \emptyset$이라 하자. 그러면 꼭짓점이 둘 이상이다.

**1단계(원판).** 서로 다른 꼭짓점 $v$, $w$에 대한 수 $|\mathfrak{s}(v) - \mathfrak{s}(w)|$와, $v \notin e$인 $v \in V$, $e \in E$에 대한 수 $\operatorname{dist}(\mathfrak{s}(v), \mathfrak{s}(e))$는 모두 양수이고 유한 개이다. 그 최솟값의 $\frac{1}{3}$을 $R$이라 하고 $D_v = C(\mathfrak{s}(v), R)$로 둔다. 그러면 다음이 성립한다.

- $v \ne w$이면 $D_v \cap D_w = \emptyset$이다.
- $v \notin e$이면 $D_v \cap \mathfrak{s}(e) = \emptyset$이다.

**2단계(가운데 조각).** 변 $e = \{u, v\}$마다 다음을 만족하는 공집합이 아닌 연결인 콤팩트 집합 $M_e \subseteq \mathfrak{s}(e)$와 점 $x_{e,u}$, $x_{e,v}$가 있음을 보인다.
$$
\begin{gathered}
M_e \cap D_u = \{x_{e,u}\}, \\
M_e \cap D_v = \{x_{e,v}\}, \\
|x_{e,u} - \mathfrak{s}(u)| = R, \\
|x_{e,v} - \mathfrak{s}(v)| = R
\end{gathered}
$$
$\alpha$를 $\alpha(0) = \mathfrak{s}(u)$, $\alpha(1) = \mathfrak{s}(v)$인 $\mathfrak{s}(e)$의 매개화라 하자. $\{\lambda : \alpha(\lambda) \in D_u\}$는 $0$을 품는 $[0, 1]$의 닫힌집합이므로 최댓값 $s$를 갖고, $\alpha(1) \notin D_u$이므로 $s < 1$이다. $|\alpha(s) - \mathfrak{s}(u)| < R$이면 $\alpha$의 연속에 의해 $s$보다 조금 큰 $\lambda$에서도 $\alpha(\lambda) \in D_u$가 되어 최댓값이라는 것과 어긋난다. 따라서 이 거리는 $R$이다. $\{\lambda \in [s, 1] : \alpha(\lambda) \in D_v\}$는 $1$을 품는 닫힌집합이므로 최솟값 $t$를 갖는다. $\alpha(s) \in D_u$는 $D_v$에 들지 않으므로 $s < t$이고, 앞에서와 같이 $|\alpha(t) - \mathfrak{s}(v)| = R$이다. $M_e = \alpha([s, t])$, $x_{e,u} = \alpha(s)$, $x_{e,v} = \alpha(t)$로 둔다. $s < \lambda \le t$이면 $\alpha(\lambda) \notin D_u$이고 $s \le \lambda < t$이면 $\alpha(\lambda) \notin D_v$이므로 조건이 모두 성립한다.

변은 유한 개이므로 [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (2)에 의해 변마다 이런 $M_e$와 두 점을 하나씩 정할 수 있다. 다음이 성립한다.

- $w \notin e$이면 $M_e \cap D_w = \emptyset$이다. 1단계의 둘째 사실이다.
- $e \ne e'$이면 $M_e \cap M_{e'} = \emptyset$이다. 공통점은 (다)에 의해 어떤 $w \in e \cap e'$의 자리 $\mathfrak{s}(w)$인데, 이 점은 $D_w$에 들고 $M_e \cap D_w = \{x_{e,w}\}$이며 $|x_{e,w} - \mathfrak{s}(w)| = R \ne 0$이기 때문이다.

**3단계(반지름).** $v \in e$일 때 $T_{e,v} = [\mathfrak{s}(v), x_{e,v}]$로 둔다. $T_{e,v} \subseteq D_v$이다. $e \ne e'$이고 $v \in e \cap e'$이면 $x_{e,v} \ne x_{e',v}$이고(2단계의 둘째 사실) 두 점은 $\mathfrak{s}(v)$에서의 거리가 $R$로 같다. $T_{e,v}$와 $T_{e',v}$의 공통점을
$$
\begin{aligned}
&\mathfrak{s}(v) + \lambda(x_{e,v} - \mathfrak{s}(v)) \\
&\quad = \mathfrak{s}(v) + \lambda'(x_{e',v} - \mathfrak{s}(v))
\end{aligned}
$$
로 쓰면($0 \le \lambda, \lambda' \le 1$) $\mathfrak{s}(v)$에서의 거리를 견주어 $\lambda = \lambda'$을 얻고, $\lambda \ne 0$이면 $x_{e,v} = x_{e',v}$가 되어 어긋난다. 따라서
$$
T_{e,v} \cap T_{e',v} = \{\mathfrak{s}(v)\}
$$
이고, 특히 $x_{e',v} \notin T_{e,v}$이다. $R$과, $e \ne e'$이고 $v \in e \cap e'$인 모든 $e$, $e'$, $v$에 대한 $\operatorname{dist}(x_{e',v}, T_{e,v})$의 최솟값을 $\rho$라 하자. $\rho > 0$이고, 그런 $e$, $e'$, $v$에서 $B(x_{e',v}, \rho) \cap T_{e,v} = \emptyset$이다.

**4단계(근방).** $v \in e$일 때 $M_{e,v} = M_e - B(x_{e,v}, \rho/2)$로 둔다. 이것은 콤팩트 집합 $M_e$의 닫힌 부분집합이므로 콤팩트이고([[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)) $D_v$와 만나지 않는다. 다음 양수 전체의 최솟값을 $\varepsilon$이라 하자.

- $\rho/2$.
- $e \ne e'$인 변의 쌍마다 $\delta(M_e, M_{e'})/2$.
- $w \notin e$인 $e$, $w$마다 $\delta(M_e, D_w)$.
- $v \in e$이고 $M_{e,v} \ne \emptyset$인 $e$, $v$마다 $\delta(M_{e,v}, D_v)$.

$N_e$를 $M_e$의 점 $y$에 대한 열린 공 $B(y, \varepsilon)$ 전부의 합집합이라 하자. $N_e$는 $M_e$를 포함하는 열린집합이고 다음이 성립한다.

- (a) $N_e$는 연결이다. 열린 공은 연결이고([[polygonal-connectedness-of-open-sets|열린집합의 꺾은선 연결]]의 (3)과 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (3)의 (i)) $M_e$는 연결이므로 $B(y, \varepsilon) \cup M_e$는 연결이고, $N_e$는 이런 집합들의 합집합이며 이 집합들은 모두 $M_e$를 포함한다([[union-of-connected-sets|연결집합의 합집합과 폐포]]의 (1)과 (2)).
- (b) $e \ne e'$이면 $N_e \cap N_{e'} = \emptyset$이다. 공통점 $z$가 있으면 $|z - y| < \varepsilon$, $|z - y'| < \varepsilon$인 $y \in M_e$, $y' \in M_{e'}$이 있고 $|y - y'| < 2\varepsilon \le \delta(M_e, M_{e'})$이 되어 어긋난다.
- (c) $w \notin e$이면 $N_e \cap D_w = \emptyset$이다. $\varepsilon \le \delta(M_e, D_w)$이기 때문이다.
- (d) $v \in e$이면 $N_e \cap D_v \subseteq B(x_{e,v}, \rho)$이다. $z \in N_e \cap D_v$이면 $|z - y| < \varepsilon$인 $y \in M_e$가 있다. $y \in M_{e,v}$이면 $|z - y| \ge \delta(M_{e,v}, D_v) \ge \varepsilon$이 되어 어긋난다. 따라서 $|y - x_{e,v}| < \rho/2$이고 $|z - x_{e,v}| < \varepsilon + \rho/2 \le \rho$이다.

**5단계(다시 그리기).** $e = \{u, v\}$라 하자. $N_e$는 연결인 열린집합이므로 $x_{e,u}$에서 $x_{e,v}$로 가는 꺾은선 가운데 상 $P_e$가 $N_e$에 포함되는 것이 있다([[polygonal-connectedness-of-open-sets|열린집합의 꺾은선 연결]]의 (5)를 [[plane-and-complex-plane|ℝ² 를 ℂ 로 옮기는 사상]]으로 옮겨 쓴다).
$$
L_e = T_{e,u} \cup P_e \cup T_{e,v}
$$
는 $\mathfrak{s}(u)$에서 시작해 $\mathfrak{s}(v)$에서 끝나는 꺾은선의 상이므로, (2)에 의해 끝점이 $\mathfrak{s}(u)$, $\mathfrak{s}(v)$이고 $L_e$에 포함되는 꺾은선 호가 있다. 변마다 이런 호를 하나씩 정해([[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (2)) $\mathfrak{s}'(e)$라 하고, $\mathfrak{s}'(v) = \mathfrak{s}(v)$로 둔다. $\mathfrak{s}'$이 그림의 세 조건을 만족하는지 본다. (가)는 분명하다.

(나) $w \notin e = \{u, v\}$라 하자. $T_{e,u} \subseteq D_u$와 $T_{e,v} \subseteq D_v$는 $D_w$와 만나지 않고, $P_e \subseteq N_e$도 (c)에 의해 $D_w$와 만나지 않는다. 따라서 $\mathfrak{s}(w) \notin L_e$이다.

(다) $e \ne e'$이고 $z \in L_e \cap L_{e'}$이라 하자. 네 경우가 있다.

- $z \in P_e \cap P_{e'}$인 경우. (b)에 의해 일어나지 않는다.
- $w \in e$, $w' \in e'$이고 $z \in T_{e,w} \cap T_{e',w'}$인 경우. $z \in D_w \cap D_{w'}$이므로 $w = w' \in e \cap e'$이고, 3단계에 의해 $z = \mathfrak{s}(w)$이다.
- $w \in e$이고 $z \in T_{e,w} \cap P_{e'}$인 경우. $z \in D_w \cap N_{e'}$이므로 (c)에 의해 $w \in e'$이고, (d)에 의해 $z \in B(x_{e',w}, \rho)$이다. 이 공은 $T_{e,w}$와 만나지 않으므로 일어나지 않는다.
- $w \in e'$이고 $z \in P_e \cap T_{e',w}$인 경우. $e$와 $e'$을 바꾸면 앞의 경우이다.

따라서 $z$는 $e \cap e'$의 원소의 자리이다. $\mathfrak{s}'(e) \subseteq L_e$이므로 $\mathfrak{s}'$은 $G$의 그림이고, 변의 호가 모두 꺾은선 호이다. 둘째 문장은 여기서 바로 나온다.

**(5).** (i) $H$의 변의 호는 $\mathfrak{s}$의 것이고, 방향은 (3)의 (i)에서 변의 호와 자리만으로 정해진다. (ii) $h$는 단사이고 연속이므로 그림 (3)에 의해 그림을 얻는다. $h((1 - t)p + tq) = (1 - t)h(p) + th(q)$이므로 $h([p, q]) = [h(p), h(q)]$이고, 꺾은선 호는 꺾은선 호로 간다. $|h(z) - h(z')| = |c||z - z'|$이므로 $h(C(z, r)) = C(h(z), |c|r)$이고, $h$는 $[z, z + ru]$를 $h(z)$와 $h(z + ru)$를 잇는 선분으로 보낸다. 뒤의 점은 앞의 경우 $h(z) + rcu$, 뒤의 경우 $h(z) + rc\overline{u}$이다($\overline{u}$는 [[complex-conjugate|켤레]]이다). $rc = |c|r \cdot c/|c|$이므로 주장이 나온다.
:::

## 예시와 반례

:::example[자기 자신과 엇갈리는 꺾은선]
$0$, $4$, $4 + 2i$, $2 + 2i$, $2 - 2i$를 차례로 잇는 꺾은선은 마지막 선분이 $2$에서 첫 선분과 엇갈립니다. (2)의 증명을 따라가면, 앞의 세 선분은 단순 호이고 마지막 선분은 그 호를 $2 + 2i$와 $2$에서 만납니다. 뒤의 점에서 갈아타면 $0$, $2$, $2 - 2i$를 차례로 잇는 꺾은선 호를 얻습니다. $2$에서 $4$, $4 + 2i$, $2 + 2i$를 돌아 오는 고리가 빠졌습니다.
:::

:::example[꺾은선 그림에서 나가는 방향]
$0$의 자리가 $i$, $-1$의 자리가 $-i$, $1$, $2$의 자리가 $1$, $2$이고 변 $\{0, 1\}$, $\{0, 2\}$, $\{-1, 1\}$, $\{-1, 2\}$를 선분으로 그은 그림은 꺾은선 그림입니다. 꼭짓점 $1$에서 $\{0, 1\}$이 나가는 방향은 $(i - 1)/\sqrt{2}$이고 $\{-1, 1\}$이 나가는 방향은 $(-i - 1)/\sqrt{2}$입니다. 꼭짓점 $1$의 자리를 중심으로 하는 작은 원판에서 그림의 상은 이 두 반지름입니다.
:::

:::counterexample[나가는 방향이 없는 호]
$0 < t \le 1$에서 $\alpha(t) = t\,\exp(i/t)$, $\alpha(0) = 0$인 단순 호를 변 하나의 호로 하는 그림을 생각합시다. [[complex-exponential-function|복소 지수함수]] $\exp(i\theta)$는 $\theta$가 커지면 원을 되풀이해 돕니다. 그래서 $r > 0$이 아무리 작아도 $C(0, r)$ 안의 상은 반지름 하나가 아니고, (3)의 (i)의 결론이 성립하지 않습니다. 이것은 꺾은선 그림이 아닙니다. (4)에 의해 자리가 같은 꺾은선 그림은 있습니다. 두 자리를 선분으로 이으면 됩니다.
:::

:::counterexample[상은 꺾은선의 상이지만 단순 호가 아닌 집합]
$0$, $2$, $1$을 차례로 잇는 꺾은선은 $2$에서 되돌아오고, 그 상은 $[0, 2]$입니다. 이 집합은 단순 호이지만 끝점은 $0$과 $2$이고 $1$이 아닙니다. $0$, $2$, $1$, $1 + i$를 차례로 이으면 상은 $[0, 2] \cup [1, 1 + i]$이고, 단순 호가 아닙니다. $0$, $2$, $1 + i$ 가운데 어느 하나를 빼도 연결로 남는데, 단순 호에서 빼도 연결로 남는 점은 두 끝점뿐이기 때문입니다. 꺾은선의 상이라는 것만으로는 꺾은선 호가 되지 않지만, (2)에 의해 $0$과 $1 + i$를 잇는 꺾은선 호 $[0, 1] \cup [1, 1 + i]$를 포함합니다.
:::

## 확인 질문

:::check[(4)의 증명에서 원판을 쓰지 않고 변의 호마다 가까운 꺾은선으로 바꾸기만 하면 되는가?]
되지 않습니다. 한 꼭짓점에 붙은 두 변의 호는 그 자리에서 만나므로 둘 사이의 거리가 $0$이고, 두 호를 서로 만나지 않는 근방으로 떼어 놓을 수 없습니다. 자리 가까이에서 두 호가 서로 감기면, 저마다 따로 가까이 바꾼 두 꺾은선이 엇갈릴 수 있습니다. 증명은 원판 안의 호를 버리고 반지름으로 바꾸어 이 문제를 피합니다.
:::

:::check[꺾은선 그림에서 차수가 2인 꼭짓점의 두 변이 같은 방향으로 나갈 수 있는가?]
없습니다. (3)의 (i)에 의해 서로 다른 이웃으로 가는 변의 방향은 다릅니다. 방향이 같으면 두 반지름이 겹치고, 두 변의 호가 자리가 아닌 점을 함께 갖게 됩니다. 두 방향이 서로 반대인 것은 됩니다.
:::
