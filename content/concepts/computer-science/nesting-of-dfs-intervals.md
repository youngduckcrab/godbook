---
title: 깊이 우선 탐색의 괄호 구조
title_en: Nesting of Depth-First Search Intervals
aliases: [괄호 정리, 흰 경로 정리, 나무 화살표, 앞으로 가는 화살표, 뒤로 가는 화살표, 가로 화살표, 화살표의 분류, parenthesis theorem, white path theorem, tree edge, forward edge, back edge, cross edge]
kind: theorem
field: computer-science
msc: ["68W40", "05C85", "05C20"]
level: undergrad
summary: 깊이 우선 탐색에서 꼭짓점마다 들어간 때부터 나온 때까지의 구간을 생각하면, 두 구간은 겹치지 않거나 하나가 다른 하나 안에 들어 있다. 안에 드는 것은 숲에서 자손인 것과 같고, 아직 들어가지 않은 꼭짓점만 지나 갈 수 있는 것과도 같다. 화살표는 구간의 위치에 따라 네 가지로 나뉜다.
requires: [codes-of-graphs-and-reachability, adjacency-list, depth-first-search, mathematical-induction, well-ordering-principle]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "6.1절 Preorder and Postorder, p.228; 소절 Classifying Vertices and Edges, p.228–231 (Figure 6.4, p.229; Lemma 6.1, p.230–231)"
    checked: original
    note: "두 구간이 서로소이거나 겹쳐 든다는 것은 p.228, 화살표의 네 가지와 post(u) < pre(v) 가 될 수 없다는 것은 p.229, (1)의 (ii)와 (3)은 Lemma 6.1 의 (a), (b), (d)가 같다는 것이다. 출처는 재귀 호출이 쌓이는 모습에서 구간의 성질을 읽는다. 이 항목은 앞 항목의 쌓아 둔 열의 진술에서 이끌어 낸다. (3)의 거꾸로 방향에서 출처는 걸음에서 처음으로 자손이 아닌 꼭짓점을 잡고 두 경우로 나눈다. 이 항목은 같은 걸음을 따라가며 꼭짓점이 모두 자손이라는 것을 귀납법으로 보인다. 화살표의 종류가 꼭짓점을 고르는 차례와 화살표를 보는 차례에 달려 있다는 말은 p.229 에 있고, 고르는 차례를 바꾸는 확인 질문과 같은 내용이다."
  - ref: morin-open-data-structures
    loc: "Depth-First Search, latex/graphs.tex:446–451"
    checked: original
    note: "i 가 회색이 될 때 흰 꼭짓점만 지나는 i 에서 j 로의 경로가 있으면 i 가 검은색이 되기 전에 j 가 회색, 검은색이 된다고 적고 귀류법으로 보일 수 있다고만 한다. (3)의 거꾸로 방향이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 1$이고 $V = \{1, \dots, n\}$이며 $D = (V, E)$는 [[codes-of-graphs-and-reachability|유향그래프]]이다. 고르는 차례 $\omega$를 하나 정해 [[depth-first-search|깊이 우선 탐색]]을 끝까지 했다고 하자. 들어간 때 $\mathrm{pre}$, 나온 때 $\mathrm{post}$, 부모 $p$, 조상과 자손은 그 항목의 것이다. 모든 꼭짓점은 자기 자신의 조상이고 자손이다. $v \in V$에 대하여
$$
\begin{aligned}
I(v) = \{t \in \mathbb{Z} :{} & \mathrm{pre}(v) \le t \\
& \le \mathrm{post}(v)\}
\end{aligned}
$$
를 $v$의 **구간**이라 한다. 다음이 성립한다. $u, v \in V$이다.

1. (괄호 구조)
   - (i) $u \ne v$이면 다음 셋 가운데 정확히 하나가 성립한다. $I(u) \cap I(v) = \emptyset$이다. $\mathrm{pre}(u) < \mathrm{pre}(v) < \mathrm{post}(v) < \mathrm{post}(u)$이다. $\mathrm{pre}(v) < \mathrm{pre}(u) < \mathrm{post}(u) < \mathrm{post}(v)$이다.
   - (ii) $I(v) \subseteq I(u)$인 것은 정확히 $v$가 $u$의 자손일 때이다. 이때 $u$에서 $v$에 도달할 수 있고, 도중의 꼭짓점이 모두 $u$의 자손인 걸음이 있다.
2. (화살표와 구간) $(u, v) \in E$이면 $\mathrm{post}(u) < \mathrm{pre}(v)$일 수 없다. 따라서 $I(v) \subseteq I(u)$이거나 $I(u) \subseteq I(v)$이거나 $\mathrm{post}(v) < \mathrm{pre}(u)$이다. 특히 $(u, v) \in E$이고 $\mathrm{post}(u) \le \mathrm{post}(v)$이면 $I(u) \subseteq I(v)$이다.
3. (흰 경로) $I(v) \subseteq I(u)$인 것은 정확히 $D$에 $u$에서 $v$로 가는 걸음으로서 지나는 모든 꼭짓점 $x$에서 $\mathrm{pre}(x) \ge \mathrm{pre}(u)$인 것이 있을 때이다.
4. (화살표의 네 가지) $D$의 화살표 $(u, v)$는 다음 가운데 정확히 하나에 든다.
   - **나무 화살표**(tree arc): $v$는 뿌리가 아니고 $u = p(v)$이다.
   - **앞으로 가는 화살표**(forward arc): $u \ne v$이고 $I(v) \subseteq I(u)$이며 나무 화살표가 아니다.
   - **뒤로 가는 화살표**(back arc): $I(u) \subseteq I(v)$이다. 고리는 여기에 든다.
   - **가로 화살표**(cross arc): $\mathrm{post}(v) < \mathrm{pre}(u)$이다.

   $G$가 그래프이고 $D = D_G$이면 가로 화살표가 없다.
:::

:::english
Let $n \ge 1$, $V = \{1, \dots, n\}$, and let $D = (V, E)$ be a directed graph. Suppose that a depth-first search has been carried out to the end with some fixed order of choice $\omega$. Entry times $\mathrm{pre}$, exit times $\mathrm{post}$, parents $p$, ancestors and descendants are those of "depth-first search". Every vertex is an ancestor and a descendant of itself. For $v \in V$ the set
$$
\begin{aligned}
I(v) = \{t \in \mathbb{Z} :{} & \mathrm{pre}(v) \le t \\
& \le \mathrm{post}(v)\}
\end{aligned}
$$
is called the **interval** of $v$. The following hold for $u, v \in V$.

1. (Parenthesis structure)
   - (i) If $u \ne v$, exactly one of the following three holds. $I(u) \cap I(v) = \emptyset$. $\mathrm{pre}(u) < \mathrm{pre}(v) < \mathrm{post}(v) < \mathrm{post}(u)$. $\mathrm{pre}(v) < \mathrm{pre}(u) < \mathrm{post}(u) < \mathrm{post}(v)$.
   - (ii) $I(v) \subseteq I(u)$ if and only if $v$ is a descendant of $u$. In this case $v$ is reachable from $u$, and there is a walk from $u$ to $v$ all of whose vertices are descendants of $u$.
2. (Arcs and intervals) If $(u, v) \in E$, then $\mathrm{post}(u) < \mathrm{pre}(v)$ is impossible. Hence $I(v) \subseteq I(u)$ or $I(u) \subseteq I(v)$ or $\mathrm{post}(v) < \mathrm{pre}(u)$. In particular, if $(u, v) \in E$ and $\mathrm{post}(u) \le \mathrm{post}(v)$, then $I(u) \subseteq I(v)$.
3. (White paths) $I(v) \subseteq I(u)$ if and only if $D$ has a walk from $u$ to $v$ such that $\mathrm{pre}(x) \ge \mathrm{pre}(u)$ for every vertex $x$ on it.
4. (Four kinds of arcs) Every arc $(u, v)$ of $D$ is of exactly one of the following kinds.
   - **tree arc**: $v$ is not a root and $u = p(v)$.
   - **forward arc**: $u \ne v$, $I(v) \subseteq I(u)$, and it is not a tree arc.
   - **back arc**: $I(u) \subseteq I(v)$. Loops belong here.
   - **cross arc**: $\mathrm{post}(v) < \mathrm{pre}(u)$.

   If $G$ is a graph and $D = D_G$, there are no cross arcs.
:::

## 직관

깊이 우선 탐색의 기록 $(_1\ (_2\ )_2\ (_3\ )_3\ )_1$을 봅시다. 괄호가 짝이 맞습니다. 상자 $1$ 안에 상자 $2$와 상자 $3$이 나란히 들어 있는 모습입니다. 상자 둘이 반쯤만 겹치는 일은 없습니다. 꼭짓점 $v$의 구간 $I(v)$가 상자이고, (1)의 (i)이 이 말입니다. 까닭은 나중에 들어간 곳에서 먼저 나온다는 데 있습니다.

상자 안에 있다는 것은 숲에서 아래에 있다는 것과 같습니다. $v$의 상자가 $u$의 상자 안에 있으면 $u$가 아직 끝나지 않은 동안 $v$에 들어갔다는 뜻이기 때문입니다.

(3)은 누가 $u$의 상자에 들어가는지를 미리 알려 줍니다. $u$에 들어가는 순간을 생각합시다. 그때까지 들어가지 않은 꼭짓점을 흰 꼭짓점이라 부르면, $u$에서 흰 꼭짓점만 밟고 갈 수 있는 곳이 모두, 그리고 그것들만 $u$의 상자에 들어갑니다. 이미 들어간 꼭짓점은 벽과 같아서 탐색이 지나가지 못합니다.

화살표를 상자의 위치로 나누면 네 가지입니다. 안으로 들어가는 것이 나무 화살표와 앞으로 가는 화살표, 자기를 품은 상자로 돌아가는 것이 뒤로 가는 화살표, 이미 닫힌 옆 상자로 가는 것이 가로 화살표입니다. 아직 열리지 않은 옆 상자로 가는 화살표는 없습니다. 그런 화살표가 있었다면 그리로 들어갔을 테니까요.

:::figure{name="nesting-of-dfs-intervals" alt="위에는 꼭짓점 일곱 개의 유향그래프가 있고, 들어갔지만 나오지 않은 1, 2, 4, 3이 주황으로 칠해져 있다. 아래에는 기록의 처음 네 기호와, 1, 2, 3, 4에서 시작해 아직 끝나지 않은 네 꼭짓점의 구간이 차례로 놓여 있다."}
아래 첫 예시의 $D_0$을 탐색한 기록의 처음 $t$개입니다. 주황으로 채운 꼭짓점은 쌓여 있는 것이고 그 구간은 아직 끝나지 않아 화살촉으로 그렸습니다. 초록 겹동그라미는 나온 꼭짓점이고 구간의 두 끝이 정해졌습니다. $t$를 $14$까지 늘리며 구간이 반쯤만 겹치는 일이 없는 것을 보십시오. 굵은 화살표는 나무 화살표이고, 점선에는 (4)의 나머지 종류를 적었습니다. 종류는 화살표의 두 끝에 모두 들어간 뒤에 표시합니다.
:::

## 증명

:::idea
$u$에서 나오는 순간 쌓아 둔 열의 맨 끝은 $u$이다. 그러므로 $u$보다 나중에 들어간 꼭짓점이 그때까지 남아 있을 수 없다. 나머지는 이것과, 화살표의 끝은 시작점에서 나오기 전에 들어간다는 것에서 나온다.
:::

:::hint
$\mathrm{pre}(u) < \mathrm{pre}(v) < \mathrm{post}(u) < \mathrm{post}(v)$라고 하고, $u$에서 나오기 직전에 쌓아 둔 열의 끝을 보라.
:::

:::hint
(3)의 거꾸로 방향은 걸음을 따라 한 꼭짓점씩 $I(w(i)) \subseteq I(u)$를 보인다.
:::

:::proof
[[depth-first-search|깊이 우선 탐색]]의 번호는 "DF"를 붙여 인용한다. DF (2)에 의해 $\mathrm{pre}$와 $\mathrm{post}$의 $2n$개의 값은 서로 다르고 $\mathrm{pre}(v) < \mathrm{post}(v)$이다. 정수의 순서는 [[well-ordering-principle|정렬 원리]]의 진술의 것을 쓴다.

**(1)** (i) 셋은 함께 성립할 수 없다. 뒤의 둘은 $\mathrm{pre}(u)$와 $\mathrm{pre}(v)$의 순서가 반대이고, 둘 가운데 어느 것이 성립하면 $I(u) \cap I(v)$는 공집합이 아니다. 하나는 성립한다는 것을 보이자. $\mathrm{pre}(u) < \mathrm{pre}(v)$라 해도 된다. 반대이면 두 이름을 바꾼다. $\mathrm{post}(u) < \mathrm{pre}(v)$이면 $I(u) \cap I(v) = \emptyset$이다. 아니면 $\mathrm{pre}(v) < \mathrm{post}(u)$이다. 이때 $\mathrm{post}(v) < \mathrm{post}(u)$임을 보이면 둘째가 성립한다. $\mathrm{post}(u) < \mathrm{post}(v)$라고 하자. $)_u$를 붙이기 직전의 상태에서 기록의 길이는 $t = \mathrm{post}(u) - 1$이고 $\mathrm{pre}(v) \le t < \mathrm{post}(v)$이므로 DF (3)의 (i)에 의해 $v$는 쌓아 둔 열에 있다. $\mathrm{pre}(u) < \mathrm{pre}(v)$이므로 같은 (i)에 의해 $v$는 $u$보다 뒤에 있다. 그런데 DF (3)의 (iii)에 의해 그 열의 맨 끝 항은 $u$이다. 모순이다.

(ii) DF (4)에 의해 $v$가 $u$의 자손인 것은 정확히 $\mathrm{pre}(u) \le \mathrm{pre}(v) < \mathrm{post}(u)$일 때이다. $u = v$이면 이 조건과 $I(v) \subseteq I(u)$가 모두 성립한다. $u \ne v$라 하자. $I(v) \subseteq I(u)$이면 (i)의 둘째가 성립하므로 이 조건이 성립한다. 거꾸로 이 조건이 성립하면 $\mathrm{pre}(v)$가 두 구간에 모두 속하고 $\mathrm{pre}(u) < \mathrm{pre}(v)$이므로 (i)에서 둘째만 남는다. 따라서 $I(v) \subseteq I(u)$이다.

$v$가 $u$의 자손이면 $v$에서 $p$를 따라 $u$에 이른다. 지나는 꼭짓점은 모두 $u$의 자손이다. 이것을 거꾸로 적으면 이웃한 쌍이 모두 $(p(x), x)$ 꼴이고 DF (4)에 의해 $E$의 원소이므로, $u$에서 $v$로 가는 걸음이다.

**(2)** DF (5)에 의해 $\mathrm{pre}(v) < \mathrm{post}(u)$이므로 $\mathrm{post}(u) < \mathrm{pre}(v)$일 수 없다. $u = v$이면 두 구간이 같다. $u \ne v$이면 (1)의 (i)에서 구간이 서로소인 경우는 $\mathrm{post}(u) < \mathrm{pre}(v)$이거나 $\mathrm{post}(v) < \mathrm{pre}(u)$인 때인데 앞의 것은 일어나지 않는다. $\mathrm{post}(u) \le \mathrm{post}(v)$이면 세 가지 가운데 $\mathrm{post}(v) < \mathrm{pre}(u)$는 $\mathrm{pre}(u) < \mathrm{post}(u)$에 의해 일어나지 않는다. $I(v) \subseteq I(u)$이면 $\mathrm{post}(v) \le \mathrm{post}(u)$이므로 $\mathrm{post}(u) = \mathrm{post}(v)$이고 $u = v$이다. 따라서 어느 경우에나 $I(u) \subseteq I(v)$이다.

**(3)** $I(v) \subseteq I(u)$이면 (1)의 (ii)에 의해 모든 꼭짓점 $x$가 $u$의 자손인 걸음이 있고, 그런 $x$에서 $\mathrm{pre}(x) \ge \mathrm{pre}(u)$이다.

거꾸로 $w$가 $u$에서 $v$로 가는 길이 $k$인 걸음이고 모든 $i$에서 $\mathrm{pre}(w(i)) \ge \mathrm{pre}(u)$라 하자. $i$에 대한 [[mathematical-induction|귀납법]]으로 $I(w(i)) \subseteq I(u)$임을 보인다. $i = 0$이면 $w(0) = u$이다. $I(w(i - 1)) \subseteq I(u)$라 하고 $x = w(i - 1)$, $x' = w(i)$라 하자. $x' = u$이면 끝났다. $x' \ne u$이면 $\mathrm{pre}(x') > \mathrm{pre}(u)$이다. $(x, x') \in E$이므로 DF (5)에 의해 $\mathrm{pre}(x') < \mathrm{post}(x) \le \mathrm{post}(u)$이다. 따라서 $x'$은 DF (4)에 의해 $u$의 자손이고, (1)의 (ii)에 의해 $I(x') \subseteq I(u)$이다.

**(4)** $u = v$이면 뒤로 가는 화살표이다. $p(v) \ne v$이므로 나무 화살표가 아니고, 나머지 둘도 아니다. $u \ne v$라 하자. (1)의 (i)과 (2)에 의해 $I(v) \subseteq I(u)$, $I(u) \subseteq I(v)$, $\mathrm{post}(v) < \mathrm{pre}(u)$ 가운데 정확히 하나가 성립한다. $u = p(v)$이면 $v$는 $u$의 자손이므로 첫째가 성립한다. 첫째가 성립하는 화살표는 나무 화살표이거나 앞으로 가는 화살표이고, 정의에 의해 둘 다는 아니다.

$D = D_G$이면 $(u, v) \in E$일 때 $(v, u) \in E$이다. $(v, u)$에 (2)의 첫 문장을 쓰면 $\mathrm{post}(v) < \mathrm{pre}(u)$일 수 없다. 따라서 가로 화살표가 없다.
:::

## 예시와 반례

:::example[일곱 꼭짓점의 유향그래프의 화살표 나누기]
화살표가 $(1,2)$, $(1,3)$, $(2,4)$, $(3,2)$, $(3,5)$, $(4,3)$, $(4,6)$, $(5,6)$, $(7,5)$인 $D_0$을 번호가 작은 것부터 고르며 탐색하면 기록이 $(_1 (_2 (_4 (_3 (_5 (_6\, )_6\, )_5\, )_3\, )_4\, )_2\, )_1 (_7\, )_7$입니다. 구간은 다음과 같습니다. 구간의 두 끝만 적었습니다.

| $v$ | $\mathrm{pre}$ | $\mathrm{post}$ |
|---|---|---|
| $1$ | $1$ | $12$ |
| $2$ | $2$ | $11$ |
| $4$ | $3$ | $10$ |
| $3$ | $4$ | $9$ |
| $5$ | $5$ | $8$ |
| $6$ | $6$ | $7$ |
| $7$ | $13$ | $14$ |

$1$부터 $6$까지의 여섯 구간은 차례로 안에 들어 있고, $I(7)$은 모두와 떨어져 있습니다. 화살표를 나누면 다음과 같습니다.

| 종류 | 화살표 |
|---|---|
| 나무 | $(1,2)$, $(2,4)$, $(4,3)$, $(3,5)$, $(5,6)$ |
| 앞으로 | $(1,3)$, $(4,6)$ |
| 뒤로 | $(3,2)$ |
| 가로 | $(7,5)$ |

$(3, 2)$를 확인해 보면 $I(3)$은 $4$부터 $9$까지이고 $I(2)$는 $2$부터 $11$까지이므로 $I(3) \subseteq I(2)$입니다. $(7, 5)$에서는 $\mathrm{post}(5) = 8 < 13 = \mathrm{pre}(7)$입니다.
:::

:::counterexample[도달할 수 있어도 자손이 아닌 예]
위의 $D_0$에서 $3$에서 $4$로 가는 걸음 $3, 2, 4$가 있습니다. 그러나 $I(4)$는 $I(3)$에 들어 있지 않습니다. 걸음이 지나는 $2$에서 $\mathrm{pre}(2) = 2 < 4 = \mathrm{pre}(3)$이므로 (3)의 조건이 깨집니다. $3$에서 $4$로 가는 걸음은 $3$에서 $2$나 $5$로 나갑니다. $5$와 거기서 가는 $6$에서는 $4$로 가지 못하므로 어느 걸음이든 $2$를 지납니다.
:::

:::counterexample[먼저 나온 꼭짓점이 자손이 아닌 예]
$\mathrm{post}(v) < \mathrm{post}(u)$만으로 $v$가 $u$의 자손이라고 할 수 없습니다. $D_0$에서 $\mathrm{post}(5) = 8 < 14 = \mathrm{post}(7)$이지만 $I(5)$와 $I(7)$은 서로소입니다. $7$에서 $5$로 가는 화살표까지 있는데도 그렇습니다. $5$에 먼저 들어갔다가 나왔기 때문입니다.
:::

## 확인 질문

:::check[꼭짓점이 셋인 유향그래프의 탐색에서 $\mathrm{pre}$와 $\mathrm{post}$가 $1$: $(1, 4)$, $2$: $(2, 6)$, $3$: $(3, 5)$일 수 있나요?]
없습니다. $I(1)$은 $1$부터 $4$까지, $I(2)$는 $2$부터 $6$까지이므로 겹치지만 어느 쪽도 다른 쪽에 들어 있지 않습니다. (1)의 (i)에 어긋납니다.
:::

:::check[고르는 차례를 바꾸면 한 화살표의 종류가 바뀔 수 있나요?]
있습니다. 화살표가 $(1, 2)$ 하나이면 $1$부터 고를 때 나무 화살표이고, $2$부터 고르면 기록이 $(_2\ )_2\ (_1\ )_1$이어서 가로 화살표입니다. 고리는 언제나 뒤로 가는 화살표입니다.
:::
