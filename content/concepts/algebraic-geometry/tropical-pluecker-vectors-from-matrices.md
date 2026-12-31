---
title: 행렬식의 값매김으로 얻는 나무
title_en: Trees from Valuations of Determinants
aliases: [플뤼커 관계의 열대화, 열대 플뤼커 벡터의 실현, realizable tropical Plücker vectors, valuations of minors, tropicalized Plücker coordinates]
kind: theorem
field: algebraic-geometry
msc: ["14T15", "12J25", "14M15"]
level: undergrad
summary: 값매김 체 위의 2 × n 행렬에서 두 열로 만든 행렬식들의 값매김은 열대 플뤼커 벡터이고, 따라서 나무를 준다. 거꾸로 성분이 유리수인 열대 플뤼커 벡터는 모두 퓌죄 급수의 행렬에서 나온다.
requires: [field, complex-field, rational-numbers-field, finite-set, well-ordering-principle, mathematical-induction, order-properties-of-reals, valuation-on-a-field, puiseux-series-field, tree-metric, tropical-pluecker-vectors]
proof: full
sources:
  - ref: speyer-sturmfels-tropical-grassmannian
    loc: "3절, 플뤼커 아이디얼, p.5, Theorem 3.4, p.6; 4절, Theorem 3.4 의 증명, p.10–12"
    checked: original
    note: "출처는 행렬의 소행렬식 사이의 관계가 만드는 플뤼커 아이디얼의 열대 다양체로 이 대응을 말한다. 이 항목은 아이디얼을 쓰지 않고 행렬의 열만으로 말하고, 거꾸로의 방향은 열을 하나씩 만드는 방법으로 증명한다."
  - ref: richter-gebert-sturmfels-theobald-first-steps
    loc: "2 절, Example 2.8, 식 (3), p.7"
    checked: original
    note: "출처는 공간의 열대 직선을 정하는 계수 여섯 개가 만족하는 세 항의 플뤼커 관계를 적고, 그 계수의 차수로 넘어간다. 이 항목의 (1)이 쓰는 관계와 같다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n \ge 2$인 자연수이고 $X = \{1, \dots, n\}$이다. 열대 플뤼커 벡터는 [[tropical-pluecker-vectors|열대 플뤼커 벡터와 나무]]의 것이다. [[field|체]] $K$의 원소 $x_1, \dots, x_n$, $y_1, \dots, y_n$에 대하여
$$
p_{ij} = x_i y_j - x_j y_i \quad (i, j \in X)
$$
로 쓴다. $i < j$이면 $p_{ij}$는 $i$번째 열이 $(x_i, y_i)$인 $2 \times n$ 행렬의 $i$번째 열과 $j$번째 열로 만든 $2 \times 2$ 행렬식이다.

1. (행렬에서 나무로) $\operatorname{val}$이 $K$의 [[valuation-on-a-field|값매김]]이고 $i \ne j$인 모든 $i, j \in X$에서 $p_{ij} \ne 0$이라 하자. 그러면 $w_{ij} = \operatorname{val}(p_{ij})$는 열대 플뤼커 벡터이다. 따라서 $w_{ij} = a_i + a_j - \delta(i, j)$ ($i \ne j$)인 [[tree-metric|나무 거리]] $\delta$와 $a \in \mathbb{R}^n$이 있다.
2. (나무에서 행렬로) $w$가 열대 플뤼커 벡터이고 모든 $w_{ij}$가 유리수이면, [[puiseux-series-field|퓌죄 급수의 체]] $\mathbb{C}\{\{t\}\}$의 원소 $x_1, \dots, x_n$, $y_1, \dots, y_n$이 있어 $i \ne j$인 모든 $i, j \in X$에서 $p_{ij} \ne 0$이고 $\operatorname{val}(p_{ij}) = w_{ij}$이다.
:::

:::english
Let $n \ge 2$ and $X = \{1, \dots, n\}$. For elements $x_1, \dots, x_n, y_1, \dots, y_n$ of a field $K$ put $p_{ij} = x_i y_j - x_j y_i$; for $i < j$ this is the determinant of columns $i$ and $j$ of the $2 \times n$ matrix with columns $(x_i, y_i)$. (1) Let $\operatorname{val}$ be a valuation on $K$ and suppose $p_{ij} \ne 0$ for all $i \ne j$. Then $w_{ij} = \operatorname{val}(p_{ij})$ is a tropical Plücker vector. Hence there are a tree metric $\delta$ and $a \in \mathbb{R}^n$ with $w_{ij} = a_i + a_j - \delta(i, j)$ for $i \ne j$. (2) If $w$ is a tropical Plücker vector and all $w_{ij}$ are rational, there are elements $x_1, \dots, x_n, y_1, \dots, y_n$ of the field $\mathbb{C}\{\{t\}\}$ of Puiseux series such that $p_{ij} \ne 0$ and $\operatorname{val}(p_{ij}) = w_{ij}$ for all $i \ne j$.
:::

## 직관

(1)의 까닭은 짧습니다. 플뤼커 관계 $p_{ij}p_{kl} - p_{ik}p_{jl} + p_{il}p_{jk} = 0$에서 세 항의 합이 $0$이므로, 값매김이 가장 작은 항이 혼자일 수 없습니다. 혼자라면 나머지로 지워지지 않습니다.

모든 열의 첫 성분이 $1$이고 둘째 성분이 $x_i$인 경우를 보면 나무가 보입니다. 이때 $p_{ij} = x_j - x_i$이므로 $w_{ij}$는 $x_i$와 $x_j$가 $t$의 몇 제곱까지 똑같은지를 잽니다. 급수 $n$개를 낮은 차수부터 읽어 나가면 처음에는 모두 같다가 계수가 달라지는 곳에서 갈라집니다. 이 갈라짐의 그림이 나무입니다.

(2)는 이 그림을 거꾸로 씁니다. 나무가 정해 준 차수에서 갈라지도록 급수를 하나씩 만듭니다. 새 급수는 가장 늦게까지 같이 가야 할 앞의 급수를 그대로 베낀 뒤, 정해진 차수에서 다른 계수를 하나 더합니다. 그 계수는 이미 있는 급수들과 겹치지 않게만 고르면 됩니다.

## 증명

:::idea
(1)은 플뤼커 관계와 유한 합의 값매김이다. (2)는 마지막 열을 $(0, 1)$로 두어 문제를 "$\operatorname{val}(x_i - x_j)$가 정해진 값인 급수 $x_1, \dots, x_{n-1}$ 찾기"로 바꾸고, 하나씩 만든다.
:::

:::hint
$e_{ij} = w_{ij} - w_{in} - w_{jn}$으로 두고 $l = n$일 때의 조건을 적어 보세요.
:::

:::proof
**(1)** $p_{ji} = -p_{ij}$이므로 [[valuation-on-a-field|값매김]]의 (1)에 의해 $w_{ij} = w_{ji}$이다. 전개하면
$$
\begin{aligned}
p_{ij}p_{kl} ={}& x_iy_jx_ky_l - x_iy_jx_ly_k \\
&- x_jy_ix_ky_l + x_jy_ix_ly_k, \\
p_{ik}p_{jl} ={}& x_iy_kx_jy_l - x_iy_kx_ly_j \\
&- x_ky_ix_jy_l + x_ky_ix_ly_j, \\
p_{il}p_{jk} ={}& x_iy_lx_jy_k - x_iy_lx_ky_j \\
&- x_ly_ix_jy_k + x_ly_ix_ky_j
\end{aligned}
$$
이고, 첫째에서 둘째를 빼고 셋째를 더하면 열두 항이 둘씩 지워져
$$
p_{ij}p_{kl} - p_{ik}p_{jl} + p_{il}p_{jk} = 0
$$
이다. $i, j, k, l$이 서로 다르면 세 항은 모두 $0$이 아니고 그 값매김은 $w_{ij} + w_{kl}$, $w_{ik} + w_{jl}$, $w_{il} + w_{jk}$이다. 값매김의 (3)의 (iii)에 의해 최솟값이 두 번 이상 나온다. 둘째 주장은 [[tropical-pluecker-vectors|열대 플뤼커 벡터와 나무]]의 (2)이다.

**(2)** $n = 2$이면 $(x_1, y_1) = (1, 0)$, $(x_2, y_2) = (0, t^{w_{12}})$로 둔다. $p_{12} = t^{w_{12}}$이다.

$n \ge 3$이라 하고, $n - 1$ 이하인 서로 다른 $i$, $j$에 대하여 $e_{ij} = w_{ij} - w_{in} - w_{jn}$으로 둔다. $e_{ij} = e_{ji}$는 유리수이다. $n - 1$ 이하인 서로 다른 $i, j, k$에 대하여
$$
\begin{aligned}
w_{ij} + w_{kn} &= e_{ij} + s, \\
w_{ik} + w_{jn} &= e_{ik} + s, \\
w_{jk} + w_{in} &= e_{jk} + s, \\
s &= w_{in} + w_{jn} + w_{kn}
\end{aligned}
$$
이므로 다음이 성립한다.

(★) $e_{ij}$, $e_{ik}$, $e_{jk}$의 최솟값은 두 번 이상 나온다.

*급수 만들기.* $z_1, \dots, z_{n-1} \in \mathbb{C}\{\{t\}\}$로서 $i \ne j$일 때 $z_i \ne z_j$이고 $\operatorname{val}(z_i - z_j) = e_{ij}$인 것을 차례로 만든다. $z_1 = 0$으로 둔다. $2 \le m \le n - 1$이고 $z_1, \dots, z_{m-1}$을 만들었다고 하자. $E = \max_{j < m} e_{mj}$라 하고 $e_{mj} = E$인 $j < m$ 가운데 가장 작은 것을 $q$라 하자.
$$
z_m = z_q + \gamma\, t^E
$$
로 두는데, $\gamma$는 $j < m$인 어느 $j$에서도 $\gamma + (z_q - z_j)(E) \ne 0$인 자연수 가운데 가장 작은 것이다. $(z_q - z_j)(E)$는 급수 $z_q - z_j$의 $t^E$의 계수이고, 피할 수는 유한 개이므로 $\gamma$가 있다. $j < m$이라 하자.

- $j = q$이면 $z_m - z_q = \gamma t^E$이고 $\gamma \ne 0$이므로 값매김은 $E = e_{mq}$이다.
- $e_{mj} < E$이면 $m, j, q$에 대한 (★)에서 $e_{jq} = e_{mj}$이다. $z_m - z_j = (z_q - z_j) + \gamma t^E$에서 두 항의 값매김은 $e_{mj}$와 $E$로 다르므로, 값매김의 (2)에 의해 합의 값매김은 $e_{mj}$이다.
- $j \ne q$이고 $e_{mj} = E$이면 (★)에서 $e_{jq} \ge E$이다. 따라서 $z_q - z_j$의 받침은 $E$ 이상이고, $z_m - z_j = (z_q - z_j) + \gamma t^E$의 받침도 그렇다. $t^E$의 계수는 $(z_q - z_j)(E) + \gamma \ne 0$이므로 값매김은 $E = e_{mj}$이다.

따라서 $z_1, \dots, z_{n-1}$이 만들어진다.

*행렬.* $i \le n - 1$이면 $(x_i, y_i) = (t^{w_{in}},\ t^{w_{in}} z_i)$, 그리고 $(x_n, y_n) = (0, 1)$로 둔다. $i, j \le n - 1$이고 $i \ne j$이면 $p_{ij} = t^{w_{in} + w_{jn}} (z_j - z_i)$이고 그 값매김은 $w_{in} + w_{jn} + e_{ij} = w_{ij}$이다. $i \le n - 1$이면 $p_{in} = t^{w_{in}}$이고 그 값매김은 $w_{in}$이다.
:::

## 예시와 반례

:::example[급수 네 개가 그리는 나무]
첫 성분이 모두 $1$이고 둘째 성분이 차례로 $0$, $t$, $1$, $1 + t^2$인 네 열을 잡습니다. $p_{ij}$는 둘째 성분의 차이므로
$$
\begin{gathered}
w_{12} = \operatorname{val}(t) = 1, \\
w_{34} = \operatorname{val}(t^2) = 2
\end{gathered}
$$
이고, 나머지 넷은 상수항이 $0$이 아니므로 $0$입니다. 세 합은 $3$, $0$, $0$입니다. 네 급수는 먼저 상수항에서 $\{0, t\}$와 $\{1, 1 + t^2\}$로 갈라지고, 앞의 둘은 $t$에서, 뒤의 둘은 $t^2$에서 갈라집니다.
:::

:::counterexample[행렬식 하나가 0 이면 벡터가 정해지지 않는 예]
두 열이 서로 비례하면 $p_{ij} = 0$이고 $\operatorname{val}(0)$은 정해져 있지 않으므로 $w_{ij}$를 실수로 정할 수 없습니다. 둘째 성분이 $0$, $0$, $1$이고 첫 성분이 모두 $1$인 세 열에서 $p_{12} = 0$입니다. (1)의 가정이 이것을 막습니다.
:::

## 확인 질문

:::check[행렬의 $i$번째 열에 $0$이 아닌 $c \in K$를 곱하면 (1)의 $w$는 어떻게 변하는가?]
$i$를 품는 모든 $w_{ij}$에 $\operatorname{val}(c)$가 더해집니다. 열대 플뤼커 벡터에 $a_i + a_j$를 더하는 변형에서 $a_i = \operatorname{val}(c)$이고 나머지 $a_j$가 $0$인 것입니다.
:::

:::check[(2)에서 $w_{ij}$가 유리수라는 조건은 왜 필요한가?]
퓌죄 급수의 값매김은 언제나 유리수입니다. 그러므로 $w_{12} = \sqrt{2}$인 벡터는 $\mathbb{C}\{\{t\}\}$의 행렬에서 나올 수 없습니다. 증명에서는 $t^{E}$와 $t^{w_{in}}$을 쓰는 곳에 이 조건이 쓰입니다.
:::
