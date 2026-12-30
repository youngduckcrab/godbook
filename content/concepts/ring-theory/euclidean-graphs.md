---
title: 유클리드 그래프와 δ 벡터
title_en: Euclidean Graphs and the Vector delta
aliases: [유클리드 그래프, 유클리드 도형, 아핀 도형, 확장된 딘킨 도형, 델타 벡터, Euclidean graph, Euclidean diagram, extended Dynkin diagram, affine Dynkin diagram]
kind: definition
field: ring-theory
msc: ["16G20", "05C50"]
level: undergrad
summary: 사이클 모양의 한 계열, 양 끝이 두 갈래로 갈라진 나무의 한 계열, 가지가 셋인 나무 셋을 유클리드 그래프라 부르고, 꼭짓점마다 양의 정수를 하나씩 놓은 δ 벡터를 정한다. 어느 꼭짓점에서나 이웃의 수를 더하면 자기 수의 두 배가 되므로, 이 그래프에 방향을 정한 퀴버에서 티츠 형식은 δ에서 0이고 모든 반사가 δ를 그대로 둔다.
requires: [quiver, representation-of-a-quiver, tits-form-of-a-quiver, reflections-on-dimension-vectors, graph, graph-isomorphism, components-of-a-graph, cycle-in-a-graph, tree, characterizations-of-trees, classification-of-connected-dynkin-diagrams, sum-over-a-finite-set-in-an-abelian-group]
sources:
  - ref: krause-quivers-reflection-functors
    loc: "4.2 The classification 과 Theorem 4.2.1 의 증명, p.14; Proposition 4.3.1, p.15; 10절 머리말, p.33"
    checked: original
    note: "출처는 유클리드 도형을 그림으로 주고 꼭짓점에 δ 의 값을 적는다. 이름의 아래 숫자가 꼭짓점의 개수보다 하나 작은 것도 같다. 출처의 첫 계열은 고리 하나인 도형과 두 꼭짓점을 변 둘로 이은 도형도 포함하지만, 이 항목은 그래프만 다루므로 꼭짓점이 셋 이상인 사이클에서 시작한다. 예시 '그래프가 아닌 두 경우'가 출처의 그 두 도형이다. 꼭짓점의 번호는 딘킨 도형의 표에 맞추어 붙였다. 출처는 δ 가 형식의 근기에 속한다는 것을 살펴보면 된다고 하고 확인할 식만 적는다. 그 식이 (1)이다. Proposition 4.3.1 의 (2)는 근기의 벡터를 더해도 형식의 값이 그대로라는 계산이고, (2)의 (i)의 끝부분과 확인 질문 '이웃의 합이 자기 수의 두 배인 벡터는 δ 하나뿐일까요?'가 같은 내용이다. 같은 자리(4.2)의 Step 1 은 근기가 δ 의 정수배 전체라는 것까지 보이고, Step 2 는 유클리드 도형에서 꼭짓점 하나를 지우면 딘킨 도형이 된다는 것을 쓴다. 확인 질문 '유클리드 그래프에서 잎 하나를 지우면 여전히 이런 벡터가 있을까요?'와 같은 발상이다. 예시 '가운데 하나에 넷이 붙은 나무'는 10절 머리말의 n-부분공간 퀴버에서 n = 4 인 경우의 바탕 그래프이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Problem 5.3 (c)–(e)와 (g), p.79–80"
    checked: original
    note: "출처는 사이클, 양 끝이 두 갈래로 갈라진 나무, 가지가 셋인 나무 셋에서 행렬식이 0 이 됨을 보이게 한다. 그림의 꼭짓점에 적힌 수는 δ 의 값과 같다. (g)는 아핀 딘킨 도형이 바로 이 도형들임을 보이는 문제이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 경계 경우에 거짓이던 직관·확인 질문과 출처 메모의 부정확한 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
그래프 $G = (V, E)$, 꼭짓점, 변, 이웃 집합 $\Gamma_G(v)$는 [[graph|그래프]]의 것이고, 동형사상은 [[graph-isomorphism|그래프의 동형]], 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]], 사이클은 [[cycle-in-a-graph|그래프의 사이클]], 나무는 [[tree|나무와 숲]]의 것이다. 단순 퀴버와 그 바탕 그래프 $G_Q$는 [[quiver|퀴버]]의 것, $\mathbb{Z}^{Q_0}$과 $e_i$는 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 것, $(x, y)_Q$와 $q_Q$는 [[tits-form-of-a-quiver|오일러 형식과 티츠 형식]]의 것, 반사 $s_i$는 [[reflections-on-dimension-vectors|차원벡터의 반사]]의 것이다. $\mathrm{E}_6$, $\mathrm{E}_7$, $\mathrm{E}_8$은 [[classification-of-connected-dynkin-diagrams|연결된 딘킨 도형의 분류]]의 표에 적힌 도형의 그래프이고, 그 변은 $\{1, 3\}$, $\{2, 4\}$와 $\{i, i + 1\}$($3 \le i \le \ell - 1$)이다.

**유클리드 그래프.** 다음 그래프의 꼭짓점 집합은 $\{1, \dots, n + 1\}$이다. 이름의 아래 숫자 $n$은 꼭짓점의 개수보다 하나 작다.

- $\tilde{\mathrm{A}}_n$($n \ge 2$): 변은 $\{i, i + 1\}$($1 \le i \le n$)과 $\{n + 1, 1\}$이다.
- $\tilde{\mathrm{D}}_n$($n \ge 4$): 변은 $\{1, 3\}$, $\{2, 3\}$, $\{i, i + 1\}$($3 \le i \le n - 2$), $\{n - 1, n\}$, $\{n - 1, n + 1\}$이다.
- $\tilde{\mathrm{E}}_6$: 변은 $\mathrm{E}_6$의 변과 $\{2, 7\}$이다.
- $\tilde{\mathrm{E}}_7$: 변은 $\mathrm{E}_7$의 변과 $\{1, 8\}$이다.
- $\tilde{\mathrm{E}}_8$: 변은 $\mathrm{E}_8$의 변과 $\{8, 9\}$이다.

이 표의 그래프 가운데 하나와 동형인 그래프를 **유클리드 그래프**(Euclidean graph)라 한다.

**$\delta$ 벡터.** 표의 그래프마다 $\delta = (\delta_1, \dots, \delta_{n+1})$을 다음과 같이 정한다.

- $\tilde{\mathrm{A}}_n$: 모든 $\delta_i = 1$이다.
- $\tilde{\mathrm{D}}_n$: $\delta_1 = \delta_2 = \delta_n = \delta_{n+1} = 1$이고 $3 \le i \le n - 1$이면 $\delta_i = 2$이다.
- $\tilde{\mathrm{E}}_6$: $\delta = (1, 2, 2, 3, 2, 1, 1)$이다.
- $\tilde{\mathrm{E}}_7$: $\delta = (2, 2, 3, 4, 3, 2, 1, 1)$이다.
- $\tilde{\mathrm{E}}_8$: $\delta = (2, 3, 4, 6, 5, 4, 3, 2, 1)$이다.

다음이 성립한다.

1. (이웃의 합) $G$가 표의 그래프이고 $\delta$가 그 벡터이면, 모든 $\delta_i$는 $1$ 이상인 정수이고 값이 $1$인 $\delta_i$가 있으며, 모든 꼭짓점 $i$에서
   $$
   2\delta_i = \sum_{j \in \Gamma_G(i)} \delta_j
   $$
   이다.
2. (퀴버에서) $Q$가 단순 퀴버이고, $G$가 표의 그래프이며, $f$가 $G$에서 바탕 그래프 $G_Q$로의 동형사상이라 하자. $G$의 꼭짓점 $j$마다 $f(j)$에서 값이 $\delta_j$인 $\mathbb{Z}^{Q_0}$의 원소도 $\delta$로 쓰고, 이것을 $f$가 주는 $Q$의 $\delta$ 벡터라 한다.
   - (i) 모든 $i \in Q_0$에서 $(\delta, e_i)_Q = 0$이다. 따라서 모든 $x \in \mathbb{Z}^{Q_0}$에서 $(x, \delta)_Q = 0$이고, $q_Q(\delta) = 0$이며 모든 정수 $c$에서 $q_Q(x + c\delta) = q_Q(x)$이다.
   - (ii) 모든 $i \in Q_0$에서 $s_i(\delta) = \delta$이다.
3. (모양) 유클리드 그래프는 모두 연결 그래프이다. $\tilde{\mathrm{A}}_n$에는 길이 $n + 1$인 사이클이 있고, 표의 나머지 그래프는 나무이다.
:::

:::english
Graphs, neighbour sets $\Gamma_G(v)$, isomorphisms of graphs, connected graphs, cycles and trees are as in the corresponding entries. Simple quivers and their underlying graphs $G_Q$ are as in the entry on quivers; $(x, y)_Q$, $q_Q$ and the reflections $s_i$ are as in the entries on the Euler and Tits forms and on reflections. $\mathrm{E}_6$, $\mathrm{E}_7$, $\mathrm{E}_8$ are the graphs of the diagrams in the table of connected Dynkin diagrams, with edges $\{1, 3\}$, $\{2, 4\}$ and $\{i, i + 1\}$ for $3 \le i \le \ell - 1$.

**Euclidean graphs.** The following graphs have vertex set $\{1, \dots, n + 1\}$; the subscript $n$ is one less than the number of vertices.

- $\tilde{\mathrm{A}}_n$ ($n \ge 2$): edges $\{i, i + 1\}$ for $1 \le i \le n$, and $\{n + 1, 1\}$.
- $\tilde{\mathrm{D}}_n$ ($n \ge 4$): edges $\{1, 3\}$, $\{2, 3\}$, $\{i, i + 1\}$ for $3 \le i \le n - 2$, $\{n - 1, n\}$ and $\{n - 1, n + 1\}$.
- $\tilde{\mathrm{E}}_6$: the edges of $\mathrm{E}_6$ and $\{2, 7\}$.
- $\tilde{\mathrm{E}}_7$: the edges of $\mathrm{E}_7$ and $\{1, 8\}$.
- $\tilde{\mathrm{E}}_8$: the edges of $\mathrm{E}_8$ and $\{8, 9\}$.

A graph isomorphic to one of these is called a **Euclidean graph**.

**The vector $\delta$.** To each graph of the table we attach $\delta = (\delta_1, \dots, \delta_{n+1})$:

- $\tilde{\mathrm{A}}_n$: all $\delta_i = 1$.
- $\tilde{\mathrm{D}}_n$: $\delta_1 = \delta_2 = \delta_n = \delta_{n+1} = 1$, and $\delta_i = 2$ for $3 \le i \le n - 1$.
- $\tilde{\mathrm{E}}_6$: $\delta = (1, 2, 2, 3, 2, 1, 1)$.
- $\tilde{\mathrm{E}}_7$: $\delta = (2, 2, 3, 4, 3, 2, 1, 1)$.
- $\tilde{\mathrm{E}}_8$: $\delta = (2, 3, 4, 6, 5, 4, 3, 2, 1)$.

1. (Sums over neighbours) Let $G$ be a graph of the table with its vector $\delta$. All $\delta_i$ are integers $\ge 1$, some $\delta_i$ equals $1$, and for every vertex $i$
   $$
   2\delta_i = \sum_{j \in \Gamma_G(i)} \delta_j .
   $$
2. (On quivers) Let $Q$ be a simple quiver, $G$ a graph of the table and $f$ an isomorphism from $G$ to the underlying graph $G_Q$. Write $\delta$ also for the element of $\mathbb{Z}^{Q_0}$ with value $\delta_j$ at $f(j)$ for each vertex $j$ of $G$; it is the $\delta$ vector of $Q$ given by $f$.
   - (i) $(\delta, e_i)_Q = 0$ for all $i \in Q_0$. Hence $(x, \delta)_Q = 0$ for all $x \in \mathbb{Z}^{Q_0}$, $q_Q(\delta) = 0$, and $q_Q(x + c\delta) = q_Q(x)$ for every integer $c$.
   - (ii) $s_i(\delta) = \delta$ for all $i \in Q_0$.
3. (Shape) Every Euclidean graph is connected. $\tilde{\mathrm{A}}_n$ contains a cycle of length $n + 1$, and the other graphs of the table are trees.
:::

## 직관

그래프의 꼭짓점마다 양수를 하나씩 놓되, 어느 꼭짓점에서나 이웃의 수를 더하면 자기 수의 두 배가 되게 하고 싶다고 합시다. 한 줄로 늘어선 부분에서는 등차수열이어야 합니다. 양 끝에서는 이웃이 하나뿐이므로 이웃의 수가 자기 수의 두 배, 곧 $1, 2, 3, \dots$이나 그 배수로 올라갑니다. 갈라지는 꼭짓점에서 여러 가지가 만나 균형이 맞으려면 가지의 길이가 특별해야 합니다.

$\tilde{\mathrm{E}}_8$에서는 긴 가지가 $1, 2, 3, 4, 5$로 올라와 $6$에 닿고, 짧은 두 가지는 $2, 4$와 $3$으로 올라옵니다. 가운데 꼭짓점에서 $5 + 4 + 3 = 12 = 2 \cdot 6$입니다. $\tilde{\mathrm{E}}_7$에서는 $3 + 3 + 2 = 2 \cdot 4$, $\tilde{\mathrm{E}}_6$에서는 $2 + 2 + 2 = 2 \cdot 3$입니다. 끝이 없는 사이클에서는 모두 $1$을 놓으면 됩니다.

이런 벡터가 있으면 티츠 형식은 양의 정부호가 될 수 없습니다. $\delta$가 $0$이 아닌데 값이 $0$이기 때문입니다.

## 증명

:::idea
(1)은 꼭짓점마다 이웃을 적어 더하는 계산이다. 단순 퀴버에서 $(\delta, e_i)_Q$는 $2\delta_i$에서 이웃의 값의 합을 뺀 것이므로 (2)는 (1)의 다른 표현이다.
:::

:::hint
$Q$가 단순 퀴버이면 $m_{ij}$는 $i$와 $j$가 $G_Q$에서 이웃일 때 $1$, 아니면 $0$이다.
:::

:::hint
나무인 것은 변의 개수를 세어 보이면 된다. 연결 그래프이고 변이 꼭짓점보다 하나 적으면 나무이다.
:::

:::proof
**(1)의 증명.** 값이 $1$ 이상인 정수라는 것과 $1$이 나온다는 것은 정의에서 본다. 이웃의 합을 꼭짓점마다 계산한다.

- $\tilde{\mathrm{A}}_n$: $n + 1 \ge 3$이므로 모든 꼭짓점의 이웃은 정확히 둘이고 합은 $1 + 1 = 2$이다.
- $\tilde{\mathrm{D}}_n$: $1$과 $2$의 이웃은 $3$뿐이고, $n$과 $n + 1$의 이웃은 $n - 1$뿐이며 합은 $2$이다. $n = 4$이면 $3$의 이웃은 $1, 2, 4, 5$이고 합은 $4$이다. $n \ge 5$이면 $3$의 이웃은 $1, 2, 4$이고 합은 $1 + 1 + 2 = 4$, $n - 1$의 이웃은 $n - 2, n, n + 1$이고 합은 $2 + 1 + 1 = 4$, $4 \le i \le n - 2$인 $i$의 이웃은 $i - 1$, $i + 1$이고 합은 $2 + 2 = 4$이다.
- $\tilde{\mathrm{E}}_6$: 꼭짓점 $1, \dots, 7$의 이웃은 차례로 $\{3\}$, $\{4, 7\}$, $\{1, 4\}$, $\{2, 3, 5\}$, $\{4, 6\}$, $\{5\}$, $\{2\}$이다. 합은 $2$, $3 + 1$, $1 + 3$, $2 + 2 + 2$, $3 + 1$, $2$, $2$, 곧 $2, 4, 4, 6, 4, 2, 2$이다.
- $\tilde{\mathrm{E}}_7$: 꼭짓점 $1, \dots, 8$의 이웃은 차례로 $\{3, 8\}$, $\{4\}$, $\{1, 4\}$, $\{2, 3, 5\}$, $\{4, 6\}$, $\{5, 7\}$, $\{6\}$, $\{1\}$이다. 합은 $3 + 1$, $4$, $2 + 4$, $2 + 3 + 3$, $4 + 2$, $3 + 1$, $2$, $2$, 곧 $4, 4, 6, 8, 6, 4, 2, 2$이다.
- $\tilde{\mathrm{E}}_8$: 꼭짓점 $1, \dots, 9$의 이웃은 차례로 $\{3\}$, $\{4\}$, $\{1, 4\}$, $\{2, 3, 5\}$, $\{4, 6\}$, $\{5, 7\}$, $\{6, 8\}$, $\{7, 9\}$, $\{8\}$이다. 합은 $4$, $6$, $2 + 6$, $3 + 4 + 5$, $6 + 4$, $5 + 3$, $4 + 2$, $3 + 1$, $2$, 곧 $4, 6, 8, 12, 10, 8, 6, 4, 2$이다.

어느 것이나 $2\delta_i$와 같다.

**(2)의 증명.** (i) $Q$에는 고리가 없고 서로 다른 두 꼭짓점 사이의 화살표는 많아야 하나이다. 그래서 [[tits-form-of-a-quiver|오일러 형식과 티츠 형식]]의 $m_{ij}$는 $i \ne j$일 때 $\{i, j\}$가 $G_Q$의 변이면 $1$, 아니면 $0$이고, $m_{ii} = 0$이다. 그 항목의 (3)의 (iii)에 의해
$$
(\delta, e_i)_Q = 2\delta_i - \sum_{j \in \Gamma_{G_Q}(i)} \delta_j
$$
이다. $i = f(k)$라 하면 [[graph-isomorphism|그래프의 동형]]의 (4)에 의해 $f$는 $\Gamma_G(k)$를 $\Gamma_{G_Q}(i)$로 보내므로, 오른쪽은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3)과 이 항목의 (1)에 의해 $0$이다. $(\cdot, \cdot)_Q$가 대칭이므로 [[tits-form-of-a-quiver|오일러 형식과 티츠 형식]]의 (3)의 (iv)에 의해 $(x, \delta)_Q = \sum_{i \in Q_0} x_i(e_i, \delta)_Q = 0$이다. $2q_Q(\delta) = (\delta, \delta)_Q = 0$이고, 그 항목의 (1)에 의해
$$
\begin{aligned}
q_Q(x + c\delta) &= q_Q(x) + c^2q_Q(\delta) \\
&\qquad + c\,(x, \delta)_Q = q_Q(x)
\end{aligned}
$$
이다.

(ii) (i)과 [[reflections-on-dimension-vectors|차원벡터의 반사]]의 (2)의 (iii)에서 나온다.

**(3)의 증명.** 표의 그래프가 연결 그래프임을 보인다. $\tilde{\mathrm{A}}_n$에서는 $1, 2, \dots, n + 1$이 변으로 차례로 이어진다. $\tilde{\mathrm{D}}_n$에서는 $3, 4, \dots, n - 1$이 차례로 이어지고, $1$과 $2$는 $3$에, $n$과 $n + 1$은 $n - 1$에 이어진다. 나머지 셋에서는 $\mathrm{E}_n$의 변 $\{i, i + 1\}$이 $3, 4, \dots, n$을 차례로 잇고, $1$은 $3$에, $2$는 $4$에 이어지며, 꼭짓점 $n + 1$은 $2$, $1$, $8$ 가운데 하나에 이어진다. 연결 그래프와 동형인 그래프는 연결 그래프이므로([[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (6)) 첫 문장이 성립한다.

$\tilde{\mathrm{A}}_n$에서 $0 \le i \le n$이면 $w(i) = i + 1$이고 $w(n + 1) = 1$인 걸음 $w$는 길이 $n + 1 \ge 3$인 사이클이다. 나머지 그래프의 변의 개수를 센다. $\tilde{\mathrm{D}}_n$의 변은 $2 + (n - 4) + 2 = n$개이다. $\mathrm{E}_n$의 변은 $2 + (n - 3) = n - 1$개이므로 $\tilde{\mathrm{E}}_n$의 변은 $n$개이다. 꼭짓점은 모두 $n + 1$개이므로 [[characterizations-of-trees|나무의 판정]]의 (ii)에 의해 나무이다.
:::

## 예시와 반례

:::example[가운데 하나에 넷이 붙은 나무]
$\tilde{\mathrm{D}}_4$는 가운데 꼭짓점 $3$에 $1, 2, 4, 5$가 붙은 그래프이고 $\delta = (1, 1, 2, 1, 1)$입니다. 어떻게 방향을 정하든 $q_Q(\delta) = 1 + 1 + 4 + 1 + 1 - 4 \cdot 2 = 0$입니다. 네 화살표가 모두 가운데로 향하면 $4$-부분공간 퀴버와 동형인 퀴버이고, $\delta$는 $2$차원 공간 안의 직선 넷에 해당하는 차원벡터입니다.
:::

:::example[그래프가 아닌 두 경우]
고리 퀴버와 크로네커 퀴버는 단순 퀴버가 아니어서 표에 없습니다. 그러나 고리 퀴버에서 $\delta = (1)$, 크로네커 퀴버에서 $\delta = (1, 1)$로 두면 $(\delta, e_i)_Q = 0$이 모든 꼭짓점에서 성립합니다. 고리는 자기 자신을 두 번 이웃으로 세는 것과 같고, 크로네커 퀴버에서는 이웃 하나를 두 번 셉니다. $\tilde{\mathrm{A}}_n$의 식에 $n = 0$, $n = 1$을 넣은 것으로 볼 수 있습니다.
:::

:::counterexample[한 줄로 늘어선 그래프에는 이런 벡터가 없다]
변이 $\{1, 2\}$, $\{2, 3\}$인 그래프에서 이웃의 합이 자기 수의 두 배인 $x$를 찾아봅시다. $2x_1 = x_2$, $2x_3 = x_2$이므로 $x_1 + x_3 = x_2$입니다. 그런데 꼭짓점 $2$에서는 $2x_2 = x_1 + x_3$이어야 하므로 $2x_2 = x_2$, 곧 $x_2 = 0$이고 $x = 0$뿐입니다. (1)의 식은 어느 그래프에서나 풀리는 식이 아닙니다.
:::

## 확인 질문

:::check[이웃의 합이 자기 수의 두 배인 벡터는 δ 하나뿐일까요?]
아닙니다. $2\delta$, $-\delta$, $0$도 같은 조건을 만족합니다. (2)의 (i)에 의해 $q_Q(c\delta) = 0$이므로, 바탕 그래프가 유클리드 그래프인 단순 퀴버에는 티츠 형식의 값이 $0$인 정수 벡터가 무한히 많습니다. 값이 $1$인 벡터도 $e_i + c\delta$로 무한히 많습니다.
:::

:::check[유클리드 그래프에서 잎 하나를 지우면 여전히 이런 벡터가 있을까요?]
나무인 유클리드 그래프에서 잎 $v$를 지운 그래프에 $\delta$의 나머지 값을 그대로 두면, $v$의 이웃이던 꼭짓점에서만 이웃의 합이 $\delta_v$만큼 모자랍니다. 그래서 $\delta$를 잘라 낸 벡터는 더는 균형을 이루지 않습니다. 예를 들어 $\tilde{\mathrm{E}}_8$에서 $9$를 지우면 $\mathrm{E}_8$이고, 꼭짓점 $8$에서 이웃의 합은 $3$, 자기 수의 두 배는 $4$입니다.
:::
