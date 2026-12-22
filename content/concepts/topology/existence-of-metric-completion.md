---
title: 완비화의 존재
title_en: Existence of the Completion
aliases: [거리공간의 완비화의 존재, 거리함수로 넣기, existence of metric completion, Kuratowski embedding]
kind: theorem
field: topology
msc: ["54E50", "54E35"]
level: undergrad
summary: 모든 거리공간은 완비화를 갖는다. 한 점 a 를 정하고 점 x 를 y 에서의 값이 d(x, y) − d(a, y) 인 함수로 보내면, 이 대응은 유계인 실숫값 함수의 공간으로 가는 거리를 보존하는 사상이다. 그 공간은 완비이므로 상의 폐포가 완비화가 된다. 코시 수열의 동치류를 쓰지 않는다.
requires: [set, function, recursion-theorem, real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, metric-space, metric-space-examples, interior-and-closure, complete-metric-space, bounded-maps-and-uniform-metric, completeness-of-bounded-maps, metric-completion]
proof: full
sources:
  - ref: mathlib4-p-adic-numbers
    loc: "KuratowskiEmbedding.embeddingOfSubset, embeddingOfSubset_dist_le, embeddingOfSubset_isometry, exists_isometric_embedding, Topology/MetricSpace/Kuratowski.lean:41–97"
    checked: original
    note: "출처는 수열 x_0, x_1, … 을 정하고 점 a 를 n 번째 항이 d(a, x_n) − d(x_0, x_n) 인 유계 수열로 보낸다. 이 사상이 거리를 늘리지 않는다는 것(52–58줄)과, 수열의 값이 조밀하면 거리를 보존한다는 것(61–83줄)을 증명해, 조밀한 가산 부분집합을 갖는 거리공간을 유계 실수열의 공간에 넣는다. 이 항목은 수열 대신 공간의 모든 점에서 값을 재는 함수를 쓴다. 그러면 거리를 보존한다는 것이 y = x′ 에서의 값 하나로 끝나고, 조밀한 가산 부분집합이 필요 없다. 출처의 이 파일은 완비화를 만드는 데 이 사상을 쓰지 않는다."
  - ref: stein-algebraic-number-theory
    loc: "14.2절 Completeness, Definition 14.2.1 뒤의 문단 (p.147)"
    checked: original
    note: "출처는 완비화를 코시 수열의 동치류의 집합으로 만들고, 그것이 완비라는 것은 'one can show' 라고 적으며 증명하지 않는다. 이 항목은 다른 길로 만든다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
완비화와 거리를 보존하는 사상은 [[metric-completion|거리공간의 완비화]]의 것이고, 유계인 실숫값 사상 전체의 공간 $\operatorname{Bd}(X, \mathbb{R})$와 고른 거리 $d_\infty$는 [[bounded-maps-and-uniform-metric|유계 사상의 공간과 고른 거리]]의 것이다. $\mathbb{R}$에는 보통 거리를 준다. 아래에서 $(X, d)$는 거리공간이다.

1. (거리함수로 넣기) $X \ne \emptyset$이고 $a \in X$라 하자. $X$의 각 점 $x$에 대하여 사상 $h_x : X \to \mathbb{R}$를, $X$의 모든 점 $y$에서
   $$
   h_x(y) = d(x, y) - d(a, y)
   $$
   로 정한다. 그러면 $h_x \in \operatorname{Bd}(X, \mathbb{R})$이고, $x$에서의 값이 $h_x$인 사상 $h : X \to \operatorname{Bd}(X, \mathbb{R})$는 거리를 보존한다. 곧 $X$의 모든 점 $x$, $x'$에서 $d_\infty(h_x, h_{x'}) = d(x, x')$이다.
2. (폐포를 취하기) (1)에서 $Y = \overline{h(X)}$를 $\operatorname{Bd}(X, \mathbb{R})$에서의 $h(X)$의 폐포라 하고 $d_\infty$의 부분공간 거리를 주자. $h$를 $X$에서 $Y$로의 함수로 본 것을 $e$라 하면 $(Y, e)$는 $X$의 완비화이다.
3. (존재) 모든 거리공간은 완비화를 갖는다.
:::

:::english
Completions and distance-preserving maps are as in the entry on completions of metric spaces, and the space $\operatorname{Bd}(X, \mathbb{R})$ of all bounded real-valued maps with the uniform metric $d_\infty$ is as in the entry on the space of bounded maps. $\mathbb{R}$ carries the standard metric. Below, $(X, d)$ is a metric space.

1. (Embedding by distance functions) Let $X \ne \emptyset$ and $a \in X$. For each point $x$ of $X$ define a map $h_x : X \to \mathbb{R}$ by
   $$
   h_x(y) = d(x, y) - d(a, y)
   $$
   for all points $y$ of $X$.
   Then $h_x \in \operatorname{Bd}(X, \mathbb{R})$, and the map $h : X \to \operatorname{Bd}(X, \mathbb{R})$ whose value at $x$ is $h_x$ is distance-preserving. That is, $d_\infty(h_x, h_{x'}) = d(x, x')$ for all points $x$, $x'$ of $X$.
2. (Taking the closure) In (1), let $Y = \overline{h(X)}$ be the closure of $h(X)$ in $\operatorname{Bd}(X, \mathbb{R})$, with the subspace metric of $d_\infty$. If $e$ is $h$ regarded as a function from $X$ to $Y$, then $(Y, e)$ is a completion of $X$.
3. (Existence) Every metric space has a completion.
:::

## 직관

처음 가 본 도시에서 자기 위치를 전화로 알린다고 해 봅시다. 좌표를 몰라도 시청까지 몇 미터, 역까지 몇 미터처럼 여러 곳까지의 거리를 모두 불러 주면 상대는 위치를 압니다. 점 $x$를 "모든 점까지의 거리의 표"로 바꾸는 것이 이 증명의 발상입니다. 표는 $y$에 $d(x, y)$를 적은 함수입니다.

$X$가 한없이 넓으면 이 표의 숫자가 유계가 아닐 수 있습니다. 그래서 기준점 $a$의 표를 뺍니다. 두 점 $x$와 $a$에서 같은 곳까지의 거리는 아무리 먼 곳이라도 $d(x, a)$ 넘게 차이 나지 않으므로, 뺀 표는 유계입니다.

두 점의 표를 견주어 봅시다. 어느 칸에서도 차이는 $d(x, x')$를 넘지 않고, $x'$의 칸에서는 정확히 $d(x, x')$만큼 납니다. 그래서 표 사이의 고른 거리가 원래의 거리와 같습니다. 표들이 사는 공간 $\operatorname{Bd}(X, \mathbb{R})$는 완비이므로, 표로 바꾼 $X$의 폐포를 취하면 구멍이 메워집니다.

이 방법으로 얻은 $Y$의 점은 함수입니다. 새로 메워진 점도 거리의 표에서 기준점의 표를 뺀 것과 같은 종류의 함수이고, 코시 수열을 묶어 새 대상을 만들 필요가 없습니다.

## 증명

:::idea
$X$를 완비인 거리공간 안에 거리를 보존하며 넣기만 하면, 폐포가 완비화라는 것은 이미 안다. 실숫값 유계 함수의 공간은 완비이다. 점 $x$를 $x$까지의 거리로 만든 함수로 보내고, 유계가 되도록 기준점의 것을 뺀다.
:::

:::hint
$h_x$가 유계라는 것은 거리의 역삼각부등식 $|d(x, y) - d(a, y)| \le d(x, a)$이다.
:::

:::hint
$h_x(y) - h_{x'}(y)$를 계산하면 기준점의 항이 지워진다. $y = x'$을 넣어 보자.
:::

:::proof
**(1)의 증명.** $h_x(y)$는 식으로 정해진 실수이므로 [[recursion-theorem|재귀 정리]]의 (1)에 의해 $h_x$는 $X$에서 $\mathbb{R}$로의 함수이다. [[metric-space]]의 (2)에 의해 $X$의 모든 점 $y$에서
$$
\begin{aligned}
|h_x(y)| &= |d(x, y) - d(a, y)| \\
&\le d(x, a)
\end{aligned}
$$
이다. $d(x, a)$는 $y$와 무관한 실수이므로 [[bounded-maps-and-uniform-metric]]의 (4)의 (i)에 의해 $h_x$는 유계이다. 따라서 $h_x \in \operatorname{Bd}(X, \mathbb{R})$이고, 다시 재귀 정리의 (1)에 의해 $h$는 함수이다.

$x$, $x' \in X$라 하자. 모든 $y \in X$에서
$$
h_x(y) - h_{x'}(y) = d(x, y) - d(x', y)
$$
이므로 [[metric-space]]의 (2)에 의해 $|h_x(y) - h_{x'}(y)| \le d(x, x')$이다. $0 \le d(x, x')$이므로 [[bounded-maps-and-uniform-metric]]의 (2)의 (ii)에 의해 $d_\infty(h_x, h_{x'}) \le d(x, x')$이다. 한편 $y = x'$에서
$$
\begin{aligned}
&h_x(x') - h_{x'}(x') \\
&\quad = d(x, x') - d(x', x') = d(x, x')
\end{aligned}
$$
이므로 같은 항목의 (2)의 (i)에 의해 $d(x, x') \le d_\infty(h_x, h_{x'})$이다. 두 부등식에서 $d_\infty(h_x, h_{x'}) = d(x, x')$이다.

**(2)의 증명.** [[completeness-of-bounded-maps|유계 사상의 공간의 완비성]]의 (4)에 의해 $\operatorname{Bd}(X, \mathbb{R})$는 완비이고, (1)에 의해 $h$는 거리를 보존한다. [[metric-completion]]의 (5)를 $Z = \operatorname{Bd}(X, \mathbb{R})$와 $g = h$에 쓰면 된다.

**(3)의 증명.** $X \ne \emptyset$이면 $X$의 점 $a$가 있으므로 (2)가 완비화를 준다. $X = \emptyset$이면 [[metric-completion]]의 (6)의 (i)이 완비화를 준다. $\blacksquare$
:::

## 예시와 반례

:::example[수직선에서 기준점이 0일 때의 함수]
$X = \mathbb{R}$, $a = 0$이고 $x > 0$이라 합시다. $h_x(y) = |x - y| - |y|$를 구간마다 계산하면

- $y \le 0$일 때 $h_x(y) = (x - y) - (-y) = x$,
- $0 \le y \le x$일 때 $h_x(y) = (x - y) - y = x - 2y$,
- $x \le y$일 때 $h_x(y) = (y - x) - y = -x$

입니다. 왼쪽에서 높이 $x$로 가다가 $0$과 $x$ 사이에서 내려와 오른쪽에서 $-x$로 가는 계단 모양이고, 절댓값은 $x = d(x, 0)$을 넘지 않습니다. $0 < x < x'$이면 $x'$에서 두 함수의 값은 $-x$와 $-x'$이므로 차이가 정확히 $x' - x$입니다.
:::

:::counterexample[기준점의 거리를 빼지 않으면]
$X = \mathbb{R}$에서 $y$에 $|x - y|$를 대응시키는 함수는 유계가 아닙니다. 실수 $B$가 무엇이든 $B + |x| < y$이고 $0 < y$인 $y$가 있고, 그때 $|x - y| \ge |y| - |x| > B$입니다. 그래서 이 함수는 $\operatorname{Bd}(\mathbb{R}, \mathbb{R})$의 원소가 아닙니다. 두 함수의 차는 여전히 유계이지만, 함수 하나하나가 공간 안에 있어야 (2)의 폐포를 말할 수 있습니다.
:::

## 확인 질문

:::check[거리가 3인 두 점의 공간에서 h 를 계산하면?]
$X = \{a, b\}$, $d(a, b) = 3$이라 합시다. $h_a(y) = d(a, y) - d(a, y) = 0$이므로 $h_a$는 값이 $0$인 상수 사상입니다. $h_b(a) = 3 - 0 = 3$이고 $h_b(b) = 0 - 3 = -3$입니다. 두 사상의 값의 차는 $a$에서도 $b$에서도 절댓값이 $3$이므로 $d_\infty(h_a, h_b) = 3 = d(a, b)$입니다.
:::

:::check[기준점을 바꾸면 h 는 어떻게 달라지는가?]
기준점 $a$ 대신 $b$를 쓴 함수를 $h'_x$라 하면 $h'_x(y) - h_x(y) = d(a, y) - d(b, y)$입니다. 오른쪽에는 $x$가 없습니다. 곧 모든 $h_x$에 같은 유계 함수 하나를 더한 것입니다. 완비화의 점들이 통째로 옮겨질 뿐 서로의 거리는 그대로입니다.
:::
