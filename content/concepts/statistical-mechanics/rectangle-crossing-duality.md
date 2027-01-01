---
title: 직사각형 건너기의 쌍대성
title_en: Duality for Rectangle Crossings
aliases: [직사각형 건너기, 쌍대 건너기, 열린 건너기, rectangle crossing, planar duality for percolation, dual crossing, self-duality of the square lattice]
kind: theorem
field: statistical-mechanics
msc: ["60K35", "82B43", "05C10"]
level: undergrad
summary: 평면 격자의 직사각형에서, 왼쪽 변에서 오른쪽 변까지 열린 경로가 있거나 아니면 아래에서 위까지 닫힌 변만 가로지르는 쌍대 경로가 있고, 둘이 함께 있지는 않다. 따라서 두 직사각형을 건널 확률의 합이 1 이라는 등식을 얻는다.
requires: [bernoulli-percolation, even-edge-sets-in-a-box, degree-and-handshake-lemma, components-of-a-graph, walk-and-path-in-a-graph, sum-over-a-finite-set, even-and-odd]
proof: full
sources:
  - ref: bollobas-riordan-harris-kesten
    loc: "3절 Self-duality, Lemma 3 과 Corollary 4, p.5–6"
    checked: original
    note: "(1)이 Lemma 3, (2)가 Corollary 4 에 해당한다. 출처는 격자와 쌍대 격자 사이의 가운데 그래프를 따라가는 경로로 하나가 있음을 보이고, 함께 있지 않다는 것은 다각형 곡선의 감는 수로 보인다. 여기서는 왼쪽 변과 이어진 점의 집합의 경계에서 차수의 홀짝을 세어 앞의 것을 얻고, 뒤의 것은 짝수 변 집합의 항목에서 얻는다. 출처의 쌍대 격자는 반 칸 옮긴 자리에 있고, 여기서는 정수 좌표로 옮겨 적는다."
  - ref: duminil-copin-ising-potts-lectures
    loc: "2.1절, p.20, Figure 5, p.21"
    checked: original
    note: "출처는 가로 건너기가 없는 것이 쌍대 격자의 세로 건너기가 있는 것이라고 적고 증명하지 않는다. Figure 5 는 한쪽 변과 이어진 덩어리의 경계를 따라가는 쌍대 경로를 그린 것이고, (1)의 앞부분도 한쪽 변과 이어진 점의 집합의 경계를 쓴다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-31
---

:::statement
평면 격자 $(\mathbb{Z}^2, \mathbb{E}^2)$, 열린 변, $A$ 안의 열린 걸음과 열린 경로, $P_p$는 [[bernoulli-percolation|베르누이 스며들기]]의 것이다. $\mathbb{Z}^2$의 원소를 정수의 순서쌍 $(i, j)$로 쓰고, $\mathrm{h}_{i,j} = \{(i - 1, j), (i, j)\}$, $\mathrm{v}_{i,j} = \{(i, j - 1), (i, j)\}$로 쓴다([[even-edge-sets-in-a-box|상자의 짝수 변 집합과 면]]에서와 같다). $0 \le p \le 1$이다.

**직사각형과 건너기.** $a$, $b$가 $0$ 이상인 정수일 때
$$
R(a, b) = \{0, \dots, a\} \times \{0, \dots, b\}
$$
로 둔다. 첫째 좌표가 $0$인 점에서 $a$인 점으로 가는 $R(a, b)$ 안의 열린 경로를 **가로 건너기**(left–right crossing)라 하고, 그런 경로가 있다는 사건을 $\mathrm{LR}(a, b)$로 쓴다. 둘째 좌표가 $0$인 점에서 $b$인 점으로 가는 $R(a, b)$ 안의 열린 경로를 **세로 건너기**(bottom–top crossing)라 하고, 그런 경로가 있다는 사건을 $\mathrm{TB}(a, b)$로 쓴다. $\mathbb{Z}^2$의 점을 더해 옮긴 직사각형에서도 같은 말을 쓴다.

**쌍대 이동.** $a \ge 1$이라 하고 $R^*(a, b) = \{1, \dots, a\} \times \{0, \dots, b + 1\}$로 둔다. 이 집합의 한 점에서 이웃한 점으로 옮기는 일 가운데 다음 둘을 **쌍대 이동**이라 한다.
- $(i, j)$와 $(i, j + 1)$ 사이의 이동($1 \le i \le a$, $0 \le j \le b$). 변 $\mathrm{h}_{i,j}$를 **가로지른다**.
- $(i, j)$와 $(i + 1, j)$ 사이의 이동($1 \le i \le a - 1$, $1 \le j \le b$). 변 $\mathrm{v}_{i,j}$를 **가로지른다**.

둘째 좌표가 $0$인 점에서 $b + 1$인 점까지 쌍대 이동을 거듭해 가는 점들의 유한한 열로서 가로지르는 변이 모두 닫혀 있는 것을 $R(a, b)$의 **닫힌 쌍대 건너기**라 한다. 다음이 성립한다.

1. (둘 중 하나) $a \ge 1$, $b \ge 0$이면 모든 배열에서, $\mathrm{LR}(a, b)$가 일어나는 것과 $R(a, b)$의 닫힌 쌍대 건너기가 있는 것 가운데 정확히 하나가 성립한다.
2. (확률) $a \ge 1$, $b \ge 0$이면
   $$
   \begin{aligned}
   &P_p\bigl(\mathrm{LR}(a, b)\bigr) \\
   &\ + P_{1-p}\bigl(\mathrm{LR}(b + 1, a - 1)\bigr) = 1
   \end{aligned}
   $$
   이다. 또 $P_p(\mathrm{TB}(a, b)) = P_p(\mathrm{LR}(b, a))$이다.
:::

:::english
The square lattice $(\mathbb{Z}^2, \mathbb{E}^2)$, open edges, open walks and open paths in $A$, and $P_p$ are those of the entry on Bernoulli percolation. We write the elements of $\mathbb{Z}^2$ as ordered pairs $(i, j)$ of integers, and $\mathrm{h}_{i,j} = \{(i - 1, j), (i, j)\}$, $\mathrm{v}_{i,j} = \{(i, j - 1), (i, j)\}$, as in the entry on even edge sets and faces of a box. Here $0 \le p \le 1$.

**Rectangles and crossings.** For integers $a, b \ge 0$ put
$$
R(a, b) = \{0, \dots, a\} \times \{0, \dots, b\}.
$$
An open path in $R(a, b)$ from a point with first coordinate $0$ to a point with first coordinate $a$ is called a **left–right crossing**, and the event that there is one is written $\mathrm{LR}(a, b)$. An open path in $R(a, b)$ from a point with second coordinate $0$ to a point with second coordinate $b$ is called a **bottom–top crossing**, and the event that there is one is written $\mathrm{TB}(a, b)$. The same words are used for rectangles translated by a point of $\mathbb{Z}^2$.

**Dual steps.** Let $a \ge 1$ and put $R^*(a, b) = \{1, \dots, a\} \times \{0, \dots, b + 1\}$. Among the steps between neighbouring points of this set, the following two kinds are called **dual steps**.
- A step between $(i, j)$ and $(i, j + 1)$ ($1 \le i \le a$, $0 \le j \le b$). It **crosses** the edge $\mathrm{h}_{i,j}$.
- A step between $(i, j)$ and $(i + 1, j)$ ($1 \le i \le a - 1$, $1 \le j \le b$). It **crosses** the edge $\mathrm{v}_{i,j}$.

A finite sequence of dual steps from a point with second coordinate $0$ to a point with second coordinate $b + 1$ such that all edges crossed are closed is called a **closed dual crossing** of $R(a, b)$. The following hold.

1. (One of the two) If $a \ge 1$ and $b \ge 0$, then for every configuration exactly one of the following holds: $\mathrm{LR}(a, b)$ occurs, or $R(a, b)$ has a closed dual crossing.
2. (Probabilities) If $a \ge 1$ and $b \ge 0$, then
   $$
   \begin{aligned}
   &P_p\bigl(\mathrm{LR}(a, b)\bigr) \\
   &\ + P_{1-p}\bigl(\mathrm{LR}(b + 1, a - 1)\bigr) = 1.
   \end{aligned}
   $$
   Moreover $P_p(\mathrm{TB}(a, b)) = P_p(\mathrm{LR}(b, a))$.
:::

## 직관

강을 사이에 둔 두 나라가 있다고 합시다. 왼쪽 나라에서 오른쪽 나라로 다리를 밟고 건너갈 수 있거나, 아니면 배를 타고 아래에서 위까지 다리에 막히지 않고 갈 수 있습니다. 둘 다 될 수는 없습니다. 길이 이어져 있으면 배가 막히고, 배가 지나가면 길이 끊깁니다. 직사각형 건너기의 쌍대성은 이 이야기를 격자에서 그대로 말한 것입니다. 열린 변이 다리이고, 닫힌 변이 배가 지나는 틈입니다.

배가 다니는 자리들도 격자를 이룹니다. 가로 $a$칸, 세로 $b$칸인 직사각형의 배길은 자리를 돌려 놓으면 가로 $b + 1$칸, 세로 $a - 1$칸인 직사각형의 길과 같은 모양입니다. 그래서 건널 확률 둘의 합이 $1$이라는 등식이 나옵니다. $p = \frac{1}{2}$에서는 열린 변과 닫힌 변의 확률이 같으므로 두 확률이 같은 종류의 것이 되고, 이 등식이 특별한 힘을 갖습니다.

그림에서는 분명해 보이지만 증명하려면 "막힌다"는 말을 셈으로 바꾸어야 합니다. 여기서는 짝수와 홀수를 셉니다.

:::figure{name="rectangle-crossing-duality" alt="점이 가로 일곱 개, 세로 다섯 개인 직사각형의 한 배열. 열린 변은 실선, 닫힌 변은 가는 점선이고, 닫힌 변만 가로지르는 굵은 점선이 아래에서 위까지 이어져 있다."}
$R(6, 4)$의 배열입니다. 가는 실선이 열린 변, 가는 점선이 닫힌 변이고, 마름모는 $R^*(6, 4)$의 점을 반 칸씩 왼쪽과 아래로 옮겨 그린 것입니다. 변마다 난수를 하나 정해 두고 그것이 $p$보다 작으면 열었습니다. $p$와 난수를 어떻게 바꾸어도 가로 건너기와 닫힌 쌍대 건너기 가운데 정확히 하나가 있습니다.
:::

## 증명

:::idea
왼쪽 변과 이어진 점의 집합의 경계는 닫힌 변들이다. 그것을 가로지르는 쌍대 이동으로 그래프를 만들면, 차수가 홀수인 점은 맨 아랫줄과 맨 윗줄에만 있고 아랫줄에는 홀수 개 있다.
:::

:::hint
$L$을 $R(a, b)$ 안에서 첫째 좌표가 $0$인 점과 이어진 점의 집합이라 합니다. $\mathrm{LR}(a, b)$가 일어나지 않으면 $L$은 오른쪽 변과 만나지 않습니다.
:::

:::hint
함께 있지 않다는 쪽에서는, 쌍대 경로가 가로지르는 변의 집합이 어떤 점 집합을 나머지와 가르는 변의 집합이라는 것을 [[even-edge-sets-in-a-box|상자의 짝수 변 집합과 면]]의 (3)으로 얻습니다.
:::

:::proof
**(1) 적어도 하나.** $\mathrm{LR}(a, b)$가 일어나지 않는다고 하자. $R = R(a, b)$ 안에서 첫째 좌표가 $0$인 어떤 점과 이어지는 점 전체의 집합을 $L$이라 하자. $L$은 첫째 좌표가 $0$인 점을 모두 갖고 $a$인 점은 하나도 갖지 않는다. $R$ 안의 변 가운데 한 끝만 $L$에 드는 것 전체의 집합을 $K$라 하면 $K$의 변은 모두 닫혀 있다. $\mathrm{v}_{0,j}$와 $\mathrm{v}_{a,j}$는 두 끝이 모두 $L$에 들거나 모두 들지 않으므로 $K$에 들지 않는다. 따라서 $K$의 변마다 그것을 가로지르는 쌍대 이동이 하나씩 있다.

$R^*(a, b)$를 꼭짓점 집합으로 하고, $K$의 변을 가로지르는 쌍대 이동의 두 점의 집합들을 변으로 하는 그래프를 $H$라 하자. $1 \le j \le b$이면 점 $(i, j)$에서 나가는 쌍대 이동이 가로지르는 변은 $\mathrm{h}_{i,j-1}$, $\mathrm{h}_{i,j}$와 $\mathrm{v}_{i-1,j}$($i \ge 2$), $\mathrm{v}_{i,j}$($i \le a - 1$)이고, 빠진 $\mathrm{v}_{0,j}$와 $\mathrm{v}_{a,j}$는 $K$에 들지 않는다. 네 변 $\mathrm{h}_{i,j-1}$, $\mathrm{v}_{i,j}$, $\mathrm{h}_{i,j}$, $\mathrm{v}_{i-1,j}$는 네 점을 한 바퀴 도는 사이클의 변이고, 한 바퀴 돌면 $L$의 안과 밖을 짝수 번 바꾸므로 그 가운데 $K$에 드는 것은 짝수 개이다. 곧 $H$에서 $(i, j)$의 차수는 짝수이다. $(i, 0)$에서 나가는 쌍대 이동은 $\mathrm{h}_{i,0}$을 가로지르는 것 하나이므로, 그 차수는 $\mathrm{h}_{i,0} \in K$이면 $1$, 아니면 $0$이다. $(0, 0) \in L$이고 $(a, 0) \notin L$이므로 $(0, 0)$에서 $(a, 0)$까지 아랫줄을 따라가면 $L$의 안과 밖을 홀수 번 바꾼다. 따라서 둘째 좌표가 $0$이고 차수가 홀수인 점은 홀수 개이다.

$H$의 연결 성분마다 둘째 좌표가 $0$이고 차수가 홀수인 점의 개수를 모두 더하면 홀수이므로, 그 개수가 홀수인 성분 $M$이 있다. $M$은 그 안의 변으로 그래프를 이루므로 차수가 홀수인 점을 짝수 개 갖는다([[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (3)의 (ii)). 그러므로 $M$에는 차수가 홀수이고 둘째 좌표가 $0$이 아닌 점도 있고, 그 점의 둘째 좌표는 $b + 1$이다. $M$ 안에서 두 점을 잇는 걸음은 $K$의 변, 곧 닫힌 변만 가로지르므로 닫힌 쌍대 건너기이다.

**(1) 많아야 하나.** 닫힌 쌍대 건너기가 있다고 하자. 되돌아온 부분을 빼면 같은 점을 두 번 지나지 않는 것을 얻는다. 둘째 좌표가 $0$인 마지막 점부터, 그 뒤에 처음으로 둘째 좌표가 $b + 1$이 되는 점까지만 남겨 $\pi$라 하자. $\pi$의 양 끝이 아닌 점의 둘째 좌표는 $1$ 이상 $b$ 이하이다. $\pi$가 가로지르는 변의 집합을 $K'$이라 하면 $K'$의 변은 모두 닫혀 있다.

$b = 0$이면 $\pi$는 $(i, 0)$에서 $(i, 1)$로 가는 이동 하나이고 $\mathrm{h}_{i,0}$이 닫혀 있다. $R(a, 0)$은 한 줄이므로 가로 건너기는 $\mathrm{h}_{1,0}, \dots, \mathrm{h}_{a,0}$을 모두 지난다. 따라서 $\mathrm{LR}(a, 0)$은 일어나지 않는다.

$b \ge 1$이라 하자. $R$은 상자 격자 그래프 $G_{a,b}$의 꼭짓점 집합이고 면의 집합은 $F = \{1, \dots, a\} \times \{1, \dots, b\}$이다. 면 $(i, j)$는 $R^*(a, b)$의 점이기도 하고, $(i, j)$에서 나가는 쌍대 이동은 그 면의 변을 가로지른다. $\pi$가 $(i, j)$를 지나면 $(i, j)$는 $\pi$의 끝이 아니므로 면 $(i, j)$의 변 가운데 $K'$에 드는 것은 정확히 두 개이고, 지나지 않으면 없다. 그러므로 상자의 짝수 변 집합과 면의 (3)에 의해 $K' = \delta(B)$인 $B \subseteq R$가 있다. $\mathrm{v}_{0,j}$와 $\mathrm{v}_{a,j}$는 $K'$에 들지 않으므로, 첫째 좌표가 $0$인 점들은 모두 $B$에 들거나 모두 들지 않고, $a$인 점들도 그렇다. $\mathrm{h}_{1,0}, \dots, \mathrm{h}_{a,0}$ 가운데 $K'$에 드는 것은 $\pi$의 첫 이동이 가로지르는 것 하나이다. 따라서 $(0, 0)$과 $(a, 0)$ 가운데 정확히 하나가 $B$에 든다. 그러므로 첫째 좌표가 $0$인 점에서 $a$인 점으로 가는 $R$ 안의 모든 걸음은 $\delta(B) = K'$의 변을 지나고, 그 변은 닫혀 있다. $\mathrm{LR}(a, b)$는 일어나지 않는다.

**(2)** $R' = R(b + 1, a - 1)$이라 하고 $\tau(i, j) = (j, i - 1)$로 두면 $\tau$는 $R^*(a, b)$에서 $R'$으로의 전단사이고 이웃을 이웃으로 보낸다. $\tau$는 쌍대 이동 전체를, $R'$ 안의 변 가운데 첫째 좌표가 모두 $0$이거나 모두 $b + 1$인 세로 변을 뺀 것 전체로 하나씩 옮긴다. 이 세로 변들이 닫혀 있어도 $\mathrm{LR}(b + 1, a - 1)$이 일어나는지는 달라지지 않는다. 가로 건너기에서 첫째 좌표가 $0$인 마지막 점부터 그 뒤에 처음으로 $b + 1$이 되는 점까지만 남기면 그런 변을 지나지 않기 때문이다.

쌍대 이동이 가로지르는 변의 집합을 $F_0$, 그 이동을 $\tau$로 옮긴 $R'$의 변의 집합을 $F_1$이라 하면, 이 짝짓기는 전단사 $F_0 \to F_1$이다. 닫힌 쌍대 건너기가 있다는 것은 $F_0$의 변의 상태를 이 전단사로 옮기고 열림과 닫힘을 맞바꾼 배열에서 $F_1$의 열린 변만으로 가로 건너기가 있다는 것과 같다. $u \in \{0, 1\}^{F_0}$의 $P_p$에서의 확률은 열림과 닫힘을 맞바꾼 것의 $P_{1-p}$에서의 확률과 같으므로(베르누이 스며들기의 (1)) 닫힌 쌍대 건너기가 있을 확률은 $P_{1-p}(\mathrm{LR}(b + 1, a - 1))$이다. (1)에 의해 두 사건의 확률의 합은 $1$이다. 마지막 등식은 두 좌표를 맞바꾸는 함수에 베르누이 스며들기의 (3)을 쓴 것이다.
:::

## 예시와 반례

:::example[변 하나]
$a = 1$, $b = 0$이면 $R(1, 0)$은 변 하나로 이어진 두 점이고 $P_p(\mathrm{LR}(1, 0)) = p$입니다. $R(b + 1, a - 1) = R(1, 0)$이므로 등식은 $p + (1 - p) = 1$입니다.
:::

:::example[정사각형 하나]
$a = b = 1$이면 $\mathrm{LR}(1, 1)$은 두 가로 변 가운데 하나라도 열려 있다는 사건이므로 확률이 $1 - (1 - p)^2$입니다. 세로 변은 건너는 데 도움이 되지 않습니다. $R(2, 0)$은 두 변이 한 줄로 이어진 것이므로 $P_{1-p}(\mathrm{LR}(2, 0)) = (1 - p)^2$이고, 합은 $1$입니다.
:::

:::counterexample[닫힌 변의 건너기와 헷갈리기]
"열린 가로 건너기가 없으면 닫힌 변만 지나는 세로 건너기가 있다"는 틀린 말입니다. $R(2, 1)$에서 $\mathrm{h}_{1,0}$과 $\mathrm{h}_{1,1}$이 닫혀 있고 나머지가 모두 열려 있다고 합시다. $\mathrm{LR}(2, 1)$은 일어나지 않고, $(1, 0)$, $(1, 1)$, $(1, 2)$를 지나는 닫힌 쌍대 건너기가 있습니다. 그러나 세로 변이 모두 열려 있으므로 닫힌 변만 지나 아래에서 위로 갈 수는 없습니다. 배길은 격자의 점이 아니라 칸을 지납니다.
:::

## 확인 질문

:::check[P_p(LR(2, 1)) 은 얼마일까요? 등식을 이용해 구해 보세요.]
$R(b + 1, a - 1) = R(2, 1)$이라 $P_p(\mathrm{LR}(2, 1)) + P_{1-p}(\mathrm{LR}(2, 1)) = 1$입니다. $p = \frac{1}{2}$에서는 바로 $\frac{1}{2}$입니다. 일반적으로는 가운데 세로 변이 열린 경우와 닫힌 경우로 나누어 $p\bigl(1 - (1 - p)^2\bigr)^2 + (1 - p)\bigl(1 - (1 - p^2)^2\bigr)$을 얻습니다.
:::

:::check[(1)의 증명에서 a = 1 이면 그래프 H 는 어떤 모양인가요?]
$R^*(1, b)$는 점 $b + 2$개가 세로로 놓인 줄이고 쌍대 이동은 위아래로만 갑니다. $\mathrm{LR}(1, b)$가 일어나지 않으면 가로 변 $\mathrm{h}_{1,0}, \dots, \mathrm{h}_{1,b}$가 모두 닫혀 있으므로 $H$는 이 줄 전체입니다.
:::
