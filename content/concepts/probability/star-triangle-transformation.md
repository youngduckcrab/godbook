---
title: 별–삼각형 변환
title_en: Star-Triangle Transformation
aliases: [별-삼각형 변환, 와이-델타 변환, Y-Δ 변환, star-triangle transformation, Y-delta transform, Kennelly theorem]
kind: proposition
field: probability
msc: ["94C05", "31C20"]
level: undergrad
summary: 이웃이 셋인 점을 지우고 세 이웃 사이에 전도도를 더한 삼각형으로 바꾸어도, 거꾸로 삼각형을 가운데 점이 있는 별로 바꾸어도 나머지 점들 사이의 유효저항이 같다는 것을 증명하고, 두 방향의 공식을 전도도와 저항으로 적는다.
requires: [weighted-network, effective-conductance, eliminating-a-vertex-of-a-network, escape-probability-and-effective-conductance, series-and-parallel-laws, function, set-operations, real-number-arithmetic, order-properties-of-reals]
proof: full
sources:
  - ref: paal-umbleja-star-triangle
    loc: "4 Equivalence, Theorem 4.1 (A. E. Kennelly), 식 (4.1) (p.4), 증명 (p.4–5)"
    checked: original
    note: "Theorem 4.1 은 세 끝점의 전위와 전류의 관계가 같은 별과 삼각형의 임피던스 Z_n, Z′_n 이 Z_n Z′_n = Z′_1 Z′_2 Z′_3/(Z′_1 + Z′_2 + Z′_3) = Z_1 Z_2 + Z_2 Z_3 + Z_3 Z_1 을 만족한다는 것이고, 삼각형의 변의 번호는 마주 보는 끝점의 번호이다. (3)의 두 식은 이것을 양의 실수인 저항으로 풀어 적은 것이다. 둘째 식의 꼴은 증명 안의 식 (4.6c)(p.5) Z_1 = Z′_2 Z′_3/(Z′_1 + Z′_2 + Z′_3) 이다. 출처의 증명은 두 회로의 이산 푸아송 방정식에서 전위를 바꾸어 가며 계수를 견준다. 이 항목은 별과 삼각형을 품은 더 큰 회로망에서 나머지 점들 사이의 유효 전도도가 같다는 것으로 진술하고, 꼭짓점 하나 지우기로 증명한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, 고리, 연결 회로망은 [[weighted-network|회로망과 전도도]]의 것이고, 가정 (F)와 유효 전도도, 유효저항은 [[effective-conductance|유효 전도도와 유효저항]]의 것이다. 회로망의 점의 집합은 무한집합이어도 된다. 다음이 성립한다.

1. (별에서 삼각형으로) $(V, c)$가 연결 회로망이고 $z \in V$이며, $z$가 아닌 $z$의 이웃이 정확히 서로 다른 세 점 $x_1$, $x_2$, $x_3$이라 하자. $z$에 고리가 있어도 된다. $c_i = c(z, x_i)$로 쓴다. $V' = V - \{z\}$에서, $\{i, j\}$가 $\{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$일 때마다
   $$
   \begin{aligned}
   &c''(x_i, x_j) = c''(x_j, x_i) \\
   &\ = c(x_i, x_j) + \frac{c_i c_j}{c_1 + c_2 + c_3}
   \end{aligned}
   $$
   로 바꾸고 나머지는 $c'' = c$로 두면 $(V', c'')$은 연결 회로망이다. $(V, c)$, $A$, $B$가 (F)를 만족하고 $z \notin A \cup B$이면 $(V', c'')$, $A$, $B$도 (F)를 만족하고 $A$와 $B$ 사이의 유효 전도도는 두 회로망에서 같다.
2. (삼각형에서 별로) $(V', c'')$이 연결 회로망이고 $x_1$, $x_2$, $x_3$이 $V'$의 서로 다른 세 점이며, $\gamma_{12}$, $\gamma_{23}$, $\gamma_{13}$이 양의 실수이고 $\gamma_{ij} \le c''(x_i, x_j)$라 하자.
   $$
   \begin{gathered}
   S = \gamma_{12}\gamma_{23} + \gamma_{23}\gamma_{13} + \gamma_{13}\gamma_{12}, \\
   c_1 = \frac{S}{\gamma_{23}}, \ \ c_2 = \frac{S}{\gamma_{13}}, \ \ c_3 = \frac{S}{\gamma_{12}}
   \end{gathered}
   $$
   로 둔다. $z \notin V'$이고 $V = V' \cup \{z\}$라 하고, $c''$에서 $x_i$와 $x_j$ 사이의 전도도를 $\gamma_{ij}$만큼 줄이고 $z$와 $x_i$ 사이의 전도도를 $c_i$로 하며 $z$의 나머지 전도도를 $0$으로 둔 것을 $c$라 하자. 그러면 $(V, c)$는 연결 회로망이고, (1)의 방법으로 $z$를 지우면 $(V', c'')$이 된다. 따라서 $(V', c'')$, $A$, $B$가 (F)를 만족하면 $(V, c)$, $A$, $B$도 (F)를 만족하고 유효 전도도가 같다.
3. (저항으로) $c_1, c_2, c_3$이 양의 실수이고 $\gamma_{ij} = \dfrac{c_i c_j}{c_1 + c_2 + c_3}$라 하자. $r_i = \dfrac{1}{c_i}$, $r_{ij} = \dfrac{1}{\gamma_{ij}}$이면
   $$
   \begin{gathered}
   r_{12} = r_1 + r_2 + \frac{r_1 r_2}{r_3}, \\
   r_1 = \frac{r_{12}\, r_{13}}{r_{12} + r_{23} + r_{13}}
   \end{gathered}
   $$
   이고, 번호를 바꾼 식도 성립한다.
:::

:::english
Networks, loops and connected networks are as in the entry on networks and conductances, and assumption (F), effective conductance and effective resistance are as in the entry on effective conductance and effective resistance. The set of points of a network may be infinite. The following hold.

1. (From star to triangle) Let $(V, c)$ be a connected network, let $z \in V$, and suppose that the neighbours of $z$ other than $z$ are exactly three distinct points $x_1$, $x_2$, $x_3$. The point $z$ may have a loop. Write $c_i = c(z, x_i)$. On $V' = V - \{z\}$, for $\{i, j\}$ equal to $\{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$ change the conductance to
   $$
   \begin{aligned}
   &c''(x_i, x_j) = c''(x_j, x_i) \\
   &\ = c(x_i, x_j) + \frac{c_i c_j}{c_1 + c_2 + c_3}
   \end{aligned}
   $$
   and put $c'' = c$ elsewhere. Then $(V', c'')$ is a connected network. If $(V, c)$, $A$, $B$ satisfy (F) and $z \notin A \cup B$, then $(V', c'')$, $A$, $B$ also satisfy (F), and the effective conductance between $A$ and $B$ is the same in the two networks.
2. (From triangle to star) Let $(V', c'')$ be a connected network, let $x_1$, $x_2$, $x_3$ be three distinct points of $V'$, and let $\gamma_{12}$, $\gamma_{23}$, $\gamma_{13}$ be positive real numbers with $\gamma_{ij} \le c''(x_i, x_j)$. Put
   $$
   \begin{gathered}
   S = \gamma_{12}\gamma_{23} + \gamma_{23}\gamma_{13} + \gamma_{13}\gamma_{12}, \\
   c_1 = \frac{S}{\gamma_{23}}, \ \ c_2 = \frac{S}{\gamma_{13}}, \ \ c_3 = \frac{S}{\gamma_{12}}.
   \end{gathered}
   $$
   Let $z \notin V'$ and $V = V' \cup \{z\}$, and let $c$ be obtained from $c''$ by decreasing the conductance between $x_i$ and $x_j$ by $\gamma_{ij}$, giving the conductance $c_i$ between $z$ and $x_i$, and giving $z$ no other conductance. Then $(V, c)$ is a connected network, and eliminating $z$ as in (1) gives $(V', c'')$. Hence if $(V', c'')$, $A$, $B$ satisfy (F), then $(V, c)$, $A$, $B$ also satisfy (F), and the effective conductances are equal.
3. (In terms of resistances) Let $c_1, c_2, c_3$ be positive real numbers and $\gamma_{ij} = \dfrac{c_i c_j}{c_1 + c_2 + c_3}$. If $r_i = \dfrac{1}{c_i}$ and $r_{ij} = \dfrac{1}{\gamma_{ij}}$, then
   $$
   \begin{gathered}
   r_{12} = r_1 + r_2 + \frac{r_1 r_2}{r_3}, \\
   r_1 = \frac{r_{12}\, r_{13}}{r_{12} + r_{23} + r_{13}},
   \end{gathered}
   $$
   and the formulas with the indices permuted hold as well.
:::

## 직관

직렬과 병렬만으로는 줄일 수 없는 회로망이 있습니다. 네모난 고리에 다리가 하나 걸친 회로망이 그렇습니다. 그럴 때 별을 삼각형으로, 또는 삼각형을 별로 바꾸면 새로 직렬이나 병렬인 곳이 생깁니다.

별을 삼각형으로 바꾸는 것은 가운데 점 하나를 지우는 일입니다. 가운데 점을 거쳐 가던 전류를 세 변이 나누어 맡습니다. 거꾸로 가려면 세 전도도 $\gamma_{12}$, $\gamma_{23}$, $\gamma_{13}$을 주는 $c_1$, $c_2$, $c_3$을 찾아야 하는데, 미지수도 식도 셋이고 (2)의 공식이 답입니다. 이웃이 넷 이상인 점을 지우면 생기는 전도도가 이웃의 개수보다 많아서, 이렇게 언제나 되돌릴 수는 없습니다.

세 저항이 모두 $r$인 별은 세 저항이 모두 $3r$인 삼각형과 같습니다. 별에서 두 끝 사이의 저항은 $2r$이고, 삼각형에서는 $3r$과 $6r$이 나란하므로 역시 $2r$입니다.

이 변환은 바깥에서 재는 유효저항만 지킵니다. 점마다의 전도도의 합은 바뀔 수 있으므로 걷기의 돌아올 확률은 바뀔 수 있습니다.

## 증명

:::idea
(1)은 점 지우기에서 생기는 고리를 버린 것이다. (2)는 $\frac{c_i c_j}{c_1 + c_2 + c_3} = \gamma_{ij}$임을 셈으로 확인하면 (1)에서 나온다.
:::

:::hint
$c_1 + c_2 + c_3 = \dfrac{S^2}{\gamma_{12}\gamma_{23}\gamma_{13}}$임을 먼저 보입니다.
:::

:::proof
**(1)의 증명.** $(V', c')$을 $z$를 지운 회로망이라 하자([[eliminating-a-vertex-of-a-network|꼭짓점 하나 지우기]]). $\kappa = c_1 + c_2 + c_3$이고, $V'$의 서로 다른 두 점 $s$, $t$에서 $c(s, z)\, c(z, t) \ne 0$인 것은 둘 다 $x_1, x_2, x_3$ 가운데 있을 때뿐이다. 따라서 서로 다른 두 점에서 $c'' = c'$이고 고리의 전도도만 다르다. 꼭짓점 하나 지우기의 (1), (3)에 의해 $(V', c')$은 연결 회로망이고 유효 전도도가 같다. 유효 전도도와 유효저항의 (5)의 (i)을 $(V', c')$에 쓰면 $(V', c'')$은 연결 회로망이고($\{x_1\}$과 $V' - \{x_1\}$이 $(V', c')$에서 (F)를 만족한다), $A$와 $B$ 사이의 유효 전도도도 같다.

**(2)의 증명.** $c$는 $0$ 이상이고 대칭이다. $z$의 이웃은 $x_1$, $x_2$, $x_3$이다. $V'$의 점 $x$의 $(V, c)$에서의 이웃은 $(V', c'')$에서의 이웃과 $z$ 가운데 있으므로 유한 개이고, $x$가 $x_1, x_2, x_3$ 가운데 하나이면 $z$가 이웃이며, 아니면 이웃이 $(V', c'')$에서와 같다. 그래서 $(V, c)$는 회로망이다. $(V', c'')$의 경로에서 이웃한 두 시각의 점 $s$, $t$가 $c(s, t) = 0$이면 $s$와 $t$는 $x_1, x_2, x_3$ 가운데 서로 다른 두 점이므로, 그 사이에 $z$를 끼우면 $(V, c)$의 경로가 된다. 따라서 $V'$의 두 점 사이에 경로가 있고, $z$는 $x_1$의 이웃이므로 $(V, c)$는 연결 회로망이다.

통분하면
$$
\begin{aligned}
&c_1 + c_2 + c_3 \\
&\ = S \cdot \frac{\gamma_{13}\gamma_{12} + \gamma_{23}\gamma_{12} + \gamma_{23}\gamma_{13}}{\gamma_{12}\gamma_{23}\gamma_{13}} \\
&\ = \frac{S^2}{\gamma_{12}\gamma_{23}\gamma_{13}}
\end{aligned}
$$
이므로
$$
\begin{aligned}
&\frac{c_1 c_2}{c_1 + c_2 + c_3} \\
&\ = \frac{S^2}{\gamma_{23}\gamma_{13}} \cdot \frac{\gamma_{12}\gamma_{23}\gamma_{13}}{S^2} = \gamma_{12}
\end{aligned}
$$
이고 다른 두 식도 번호를 바꾸어 같다. 그래서 $(V, c)$에서 (1)의 방법으로 $z$를 지우면 $x_i$와 $x_j$ 사이의 전도도는 $(c''(x_i, x_j) - \gamma_{ij}) + \gamma_{ij}$이고 나머지는 그대로이다. $A, B \subseteq V'$이 $(V', c'')$에서 (F)를 만족하면 $V - (A \cup B)$는 $V' - (A \cup B)$에 $z$를 더한 유한집합이므로 $(V, c)$에서도 (F)를 만족하고, $z \notin A \cup B$이므로 (1)에 의해 유효 전도도가 같다.

**(3)의 증명.** $\frac{1}{\gamma_{12}} = \frac{c_1 + c_2 + c_3}{c_1 c_2} = \frac{1}{c_2} + \frac{1}{c_1} + \frac{c_3}{c_1 c_2}$이고, 마지막 항은 $\frac{r_1 r_2}{r_3}$이다. $T = r_1 r_2 + r_2 r_3 + r_3 r_1$로 두면 첫 식과 번호를 바꾼 식은 $r_{12} = \frac{T}{r_3}$, $r_{23} = \frac{T}{r_1}$, $r_{13} = \frac{T}{r_2}$이다. 따라서 $r_{12} + r_{23} + r_{13} = \frac{T^2}{r_1 r_2 r_3}$이고
$$
\frac{r_{12}\, r_{13}}{r_{12} + r_{23} + r_{13}} = \frac{T^2}{r_3 r_2} \cdot \frac{r_1 r_2 r_3}{T^2} = r_1
$$
이다.
:::

## 예시와 반례

:::example[전도도가 1, 2, 3 인 별]
$c_1 = 1$, $c_2 = 2$, $c_3 = 3$이면 합은 $6$이고 $\gamma_{12} = \frac{1}{3}$, $\gamma_{23} = 1$, $\gamma_{13} = \frac{1}{2}$입니다. 거꾸로 $S = \frac{1}{3} + \frac{1}{2} + \frac{1}{6} = 1$이므로 $c_1 = \frac{S}{\gamma_{23}} = 1$, $c_2 = \frac{S}{\gamma_{13}} = 2$, $c_3 = \frac{S}{\gamma_{12}} = 3$으로 돌아옵니다. $x_1$과 $x_2$ 사이의 유효저항은 별에서 $1 + \frac{1}{2} = \frac{3}{2}$입니다. 삼각형에서는 [[series-and-parallel-laws|직렬과 병렬]]의 (1), (2)로 셈합니다. 전도도 $\frac{1}{3}$인 변과, 저항 $1 + 2 = 3$인 돌아가는 길이 나란하므로 전도도가 $\frac{1}{3} + \frac{1}{3} = \frac{2}{3}$이고 유효저항은 역시 $\frac{3}{2}$입니다.
:::

:::counterexample[돌아올 확률이 바뀌는 경우]
앞의 별에서 $x_1$의 전도도의 합은 $1$이고 $\operatorname{Ceff}(x_1, x_2) = \frac{2}{3}$이므로, $x_1$에서 출발해 $x_1$로 돌아오기 전에 $x_2$에 닿을 확률은 $\frac{2}{3}$입니다([[escape-probability-and-effective-conductance|벗어날 확률과 유효 전도도]]의 (2)). 삼각형에서는 $x_1$의 전도도의 합이 $\frac{1}{3} + \frac{1}{2} = \frac{5}{6}$이므로 그 확률이 $\frac{2}{3} \cdot \frac{6}{5} = \frac{4}{5}$입니다. 버린 고리의 전도도 $\frac{1 \cdot 1}{6}$을 $x_1$에 되돌려 놓으면 합이 다시 $1$이 되고 확률도 $\frac{2}{3}$입니다.
:::

:::counterexample[이웃이 넷인 점은 되돌릴 수 없는 경우]
전도도가 $c_1, c_2, c_3, c_4$인 별에서 가운데를 지우면 $\gamma_{ij} = \frac{c_i c_j}{c_1 + c_2 + c_3 + c_4}$이므로 $\gamma_{12}\gamma_{34} = \gamma_{13}\gamma_{24}$입니다. $\gamma_{12} = 2$이고 나머지 다섯이 모두 $1$인 네 점 회로망에서는 $2 \ne 1$이라, 네 끝점끼리는 이어지지 않은 별에서 가운데를 지워 얻을 수 없습니다.
:::

## 확인 질문

:::check[세 전도도가 모두 $\gamma$ 인 삼각형은 어떤 별로 바뀌는가?]
$S = 3\gamma^2$이므로 $c_1 = c_2 = c_3 = 3\gamma$입니다. 저항으로 적으면 변마다 $\frac{1}{\gamma}$이던 것이 가지마다 $\frac{1}{3\gamma}$이 됩니다.
:::

:::check[삼각형의 한 변의 전도도 $\gamma_{13}$ 이 $0$ 이면 (2)의 공식은 어떻게 되는가?]
$S = \gamma_{12}\gamma_{23}$이고 $c_2 = \frac{S}{\gamma_{13}}$을 정할 수 없어서 (2)를 쓸 수 없습니다. 이때 남은 두 변은 $x_1$에서 $x_2$를 거쳐 $x_3$으로 가는 줄이고, 별의 가운데 점과 $x_2$가 하나로 합쳐진 모양입니다. $c_1 = \gamma_{12}$, $c_3 = \gamma_{23}$은 그 줄의 전도도 그대로입니다.
:::
