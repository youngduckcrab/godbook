---
title: 가장 왼쪽의 열린 건너기
title_en: The Leftmost Open Crossing
aliases: [가장 왼쪽 경로, 가장 왼쪽의 세로 건너기, 왼쪽에서 드러내기, leftmost crossing, lowest crossing, exploration from the left]
kind: lemma
field: statistical-mechanics
msc: ["60K35", "82B43", "05C10"]
level: undergrad
summary: 직사각형에 아래에서 위로 가는 열린 경로가 있으면 그 가운데 가장 왼쪽의 것이 있다. 가장 왼쪽의 경로가 무엇인지는 그 경로와 그 왼쪽의 변만 보고 알 수 있으므로, 그 오른쪽의 변은 여전히 독립이다.
requires: [rectangle-crossing-duality, even-edge-sets-in-a-box, bernoulli-percolation, degree-and-handshake-lemma, components-of-a-graph, maximum-matching-and-augmenting-path, even-and-odd]
proof: full
sources:
  - ref: bollobas-riordan-harris-kesten
    loc: "4절, Lemma 6 의 증명의 첫 문단, p.7"
    checked: original
    note: "출처는 세로로 건너는 경로가 정사각형을 왼쪽과 오른쪽으로 나눈다고 적고, 가장 왼쪽의 경로를 정하는 사건이 그 경로의 오른쪽 변에 달려 있지 않게 할 수 있다는 것은 Lemma 3 의 증명에서 보인다고 적는다. (2)–(5)는 그 두 문장을 칸의 집합으로 적어 증명한 것이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
$R(a, b)$, 세로 건너기, $\mathrm{TB}(a, b)$와 변의 이름 $\mathrm{h}_{i,j}$, $\mathrm{v}_{i,j}$는 [[rectangle-crossing-duality|직사각형 건너기의 쌍대성]]의 것이고, 열린 경로는 [[bernoulli-percolation|베르누이 스며들기]]의 것이다. $a$, $b$는 자연수이고 $R = R(a, b)$이다.

**칸과 벽.** $Q = \{0, \dots, a + 1\} \times \{1, \dots, b\}$의 원소를 **칸**이라 한다. $R$의 점 가운데 $(i - 1, j - 1)$, $(i, j - 1)$, $(i - 1, j)$, $(i, j)$를 칸 $(i, j)$의 **모서리 점**이라 한다. $\mathbb{Z}^2$에서 이웃인 두 칸을 **이웃한 칸**이라 한다. 다음 변들을 **벽**이라 한다.
- $0 \le i \le a$, $1 \le j \le b$인 $\mathrm{v}_{i,j}$. 이웃한 칸 $(i, j)$와 $(i + 1, j)$를 **가른다**.
- $1 \le i \le a$, $1 \le j \le b - 1$인 $\mathrm{h}_{i,j}$. 이웃한 칸 $(i, j)$와 $(i, j + 1)$을 가른다.

첫째 좌표가 모두 $0$이거나 모두 $a + 1$인 이웃한 두 칸 사이에는 벽이 없고, 그 밖의 이웃한 두 칸은 벽 하나가 가른다. $A \subseteq Q$에 대하여 $A$의 칸과 $Q - A$의 칸을 가르는 벽 전체의 집합을 $\mathcal{W}(A)$로 쓴다.

**세로 경로.** 둘째 좌표가 $0$인 점에서 $b$인 점으로 가는 $R$ 안의 경로로서 양 끝이 아닌 점의 둘째 좌표가 모두 $1$ 이상 $b - 1$ 이하인 것을 **세로 경로**라 한다. 모든 변이 열려 있으면 열린 세로 경로이다. 세로 건너기에서 둘째 좌표가 $0$인 마지막 점부터 그 뒤에 처음으로 $b$가 되는 점까지 남기면 열린 세로 경로이다. 세로 경로 $P$가 지나는 변의 집합을 $E(P)$로 쓴다.

**왼쪽에서 닿는 칸.** 배열 $\omega$에서, 첫째 좌표가 $0$인 칸에서 시작해 벽이 없거나 닫힌 벽이 가르는 이웃한 칸으로 거듭 옮겨 갈 수 있는 칸 전체의 집합을 $\mathcal{L} = \mathcal{L}(\omega)$라 한다. $Q - \mathcal{L}$의 이웃한 칸으로만 옮겨 첫째 좌표가 $a + 1$인 칸에 갈 수 있는 $Q - \mathcal{L}$의 칸 전체의 집합을 $\mathcal{U} = \mathcal{U}(\omega)$라 하고 $\mathcal{E} = \mathcal{E}(\omega) = Q - \mathcal{U}$로 둔다. 다음이 성립한다.

1. (막히는 때) $\mathrm{TB}(a, b)$가 일어나는 것은 정확히 $\mathcal{L}(\omega)$에 첫째 좌표가 $a + 1$인 칸이 없을 때이다.
2. (경로의 왼쪽) $P$가 세로 경로이면, 첫째 좌표가 $0$인 칸을 모두 갖고 $a + 1$인 칸을 하나도 갖지 않으며 $\mathcal{W}(A) = E(P)$인 $A \subseteq Q$가 정확히 하나 있다. 이것을 $A_P$로 쓴다.
3. (만남) $P$가 세로 경로이고 $v \in R$가 $P$의 점이 아니면 $v$를 모서리 점으로 갖는 칸은 모두 $A_P$에 들거나 모두 들지 않는다. 앞의 경우 $v$가 $P$의 **왼쪽**에, 뒤의 경우 **오른쪽**에 있다고 한다. $P$의 점이 아닌 이웃한 두 점은 같은 쪽에 있다. 첫째 좌표가 $0$인 점에서 $a$인 점으로 가는 $R$ 안의 모든 걸음은 $P$의 점을 지난다.
4. (가장 왼쪽의 경로) $\mathrm{TB}(a, b)$가 일어나면 $A_\Gamma = \mathcal{E}(\omega)$인 열린 세로 경로 $\Gamma$가 있고, $\mathcal{W}(\mathcal{E}(\omega)) = E(\Gamma)$이다. 모든 열린 세로 경로 $P$에서 $\mathcal{E}(\omega) \subseteq A_P$이다.
5. (드러난 변) $E_0 \subseteq Q$이면, "$\mathrm{TB}(a, b)$가 일어나고 $\mathcal{E}(\omega) = E_0$이다"라는 사건은 $E_0$의 칸을 적어도 하나 가르는 벽들의 상태로 정해진다.
:::

:::english
$R(a, b)$, bottom–top crossings, $\mathrm{TB}(a, b)$ and the names $\mathrm{h}_{i,j}$, $\mathrm{v}_{i,j}$ of edges are those of the entry on duality for rectangle crossings, and open paths are those of the entry on Bernoulli percolation. Here $a$, $b$ are natural numbers and $R = R(a, b)$.

**Cells and walls.** The elements of $Q = \{0, \dots, a + 1\} \times \{1, \dots, b\}$ are called **cells**. Those of the points $(i - 1, j - 1)$, $(i, j - 1)$, $(i - 1, j)$, $(i, j)$ that lie in $R$ are called the **corner points** of the cell $(i, j)$. Two cells that are neighbours in $\mathbb{Z}^2$ are called **neighbouring cells**. The following edges are called **walls**.
- $\mathrm{v}_{i,j}$ with $0 \le i \le a$, $1 \le j \le b$. It **separates** the neighbouring cells $(i, j)$ and $(i + 1, j)$.
- $\mathrm{h}_{i,j}$ with $1 \le i \le a$, $1 \le j \le b - 1$. It separates the neighbouring cells $(i, j)$ and $(i, j + 1)$.

There is no wall between two neighbouring cells whose first coordinates are both $0$ or both $a + 1$; any other two neighbouring cells are separated by one wall. For $A \subseteq Q$ write $\mathcal{W}(A)$ for the set of all walls separating a cell of $A$ from a cell of $Q - A$.

**Vertical paths.** A path in $R$ from a point with second coordinate $0$ to a point with second coordinate $b$ such that every point other than its two ends has second coordinate at least $1$ and at most $b - 1$ is called a **vertical path**. If all its edges are open, it is an open vertical path. Keeping a bottom–top crossing from its last point with second coordinate $0$ to the first later point with second coordinate $b$ gives an open vertical path. The set of edges of a vertical path $P$ is written $E(P)$.

**Cells reached from the left.** For a configuration $\omega$, let $\mathcal{L} = \mathcal{L}(\omega)$ be the set of all cells that can be reached by starting at a cell with first coordinate $0$ and moving repeatedly to a neighbouring cell with no wall or a closed wall between. Let $\mathcal{U} = \mathcal{U}(\omega)$ be the set of all cells of $Q - \mathcal{L}$ from which a cell with first coordinate $a + 1$ can be reached by moving only to neighbouring cells in $Q - \mathcal{L}$, and put $\mathcal{E} = \mathcal{E}(\omega) = Q - \mathcal{U}$. The following hold.

1. (When the way is blocked) $\mathrm{TB}(a, b)$ occurs if and only if $\mathcal{L}(\omega)$ contains no cell with first coordinate $a + 1$.
2. (The left of a path) If $P$ is a vertical path, there is exactly one $A \subseteq Q$ that contains all cells with first coordinate $0$, contains no cell with first coordinate $a + 1$, and satisfies $\mathcal{W}(A) = E(P)$. It is written $A_P$.
3. (Meeting) If $P$ is a vertical path and $v \in R$ is not a point of $P$, then the cells having $v$ as a corner point all belong to $A_P$ or all fail to belong to it. In the first case $v$ is said to be on the **left** of $P$, in the second case on the **right**. Two neighbouring points that are not points of $P$ are on the same side. Every walk in $R$ from a point with first coordinate $0$ to a point with first coordinate $a$ passes through a point of $P$.
4. (The leftmost path) If $\mathrm{TB}(a, b)$ occurs, there is an open vertical path $\Gamma$ with $A_\Gamma = \mathcal{E}(\omega)$, and $\mathcal{W}(\mathcal{E}(\omega)) = E(\Gamma)$. For every open vertical path $P$, $\mathcal{E}(\omega) \subseteq A_P$.
5. (The edges revealed) If $E_0 \subseteq Q$, the event "$\mathrm{TB}(a, b)$ occurs and $\mathcal{E}(\omega) = E_0$" is determined by the states of the walls that separate at least one cell of $E_0$ from another cell.
:::

## 직관

왼쪽 바깥에서 물을 붓는다고 합시다. 물은 칸에서 칸으로 흐르고, 열린 변은 벽이 되어 물을 막고 닫힌 변은 물을 통과시킵니다. 아래에서 위까지 열린 변의 길이 있으면 물은 오른쪽 바깥에 닿지 못합니다. 물이 멈춘 곳의 오른쪽 가장자리가 바로 가장 왼쪽의 길입니다.

물에 젖지 않은 칸 가운데에는 벽으로 둘러싸인 섬 같은 곳도 있습니다. 그래서 젖지 않은 칸 전체가 아니라 오른쪽 바깥과 통하는 칸들 $\mathcal{U}$를 먼저 떼어 내고, 나머지를 모두 왼쪽 $\mathcal{E}$로 칩니다. 그러면 둘 사이의 벽이 꼭 경로 하나가 됩니다.

이 보조정리의 쓸모는 (5)에 있습니다. 가장 왼쪽의 길을 찾는 동안 우리는 그 길과 그 왼쪽의 변만 들여다보았습니다. 오른쪽의 변은 아직 던지지 않은 동전과 같습니다. 그래서 찾은 길에서 출발해 오른쪽으로 가는 길이 있는지는 따로 계산할 수 있습니다. 아무 길이나 고르면 이 말이 성립하지 않습니다.

## 증명

:::idea
$\mathcal{E}$와 $\mathcal{U}$를 가르는 벽들의 그래프에서 차수의 홀짝을 세어 아래에서 위로 가는 경로를 찾고, 그 경로의 왼쪽 $A_P$가 $\mathcal{E}$와 같다는 것을 보인다.
:::

:::hint
(2)는 $P$에 왼쪽 변과 아랫변·윗변의 일부를 대칭차로 더해 짝수 변 집합을 만들고, 그것을 둘레로 갖는 면의 집합을 찾습니다.
:::

:::hint
(4)에서 $\mathcal{E}$의 칸과 $\mathcal{U}$의 칸이 이웃하면 앞의 칸은 $\mathcal{L}$에 듭니다. 그렇지 않으면 $\mathcal{U}$에 들었을 것이기 때문입니다.
:::

:::hint
(5)는 이 벽들의 상태가 같은 두 배열에서 $\mathcal{L}$이 같다는 것을 보이면 됩니다.
:::

:::proof
**(1)** 두 좌표를 맞바꾸면 $\mathrm{TB}(a, b)$는 $\mathrm{LR}(b, a)$가 되고, $R^*(b, a)$는 $Q$가 되며, 쌍대 이동은 벽이 가르는 이웃한 칸 사이의 이동이 되고 가로지르는 변은 그 벽이 된다. 그러므로 직사각형 건너기의 쌍대성의 (1)에 의해, $\mathrm{TB}(a, b)$가 일어나지 않는 것은 정확히 첫째 좌표가 $0$인 칸에서 $a + 1$인 칸까지 닫힌 벽만 가로질러 갈 수 있을 때이다. 그럴 수 있으면 $\mathcal{L}$은 첫째 좌표가 $a + 1$인 칸을 갖는다. 거꾸로 $\mathcal{L}$에 그런 칸이 있으면, 거기까지 옮겨 간 열에서 첫째 좌표가 $0$인 마지막 칸부터 그 뒤에 처음으로 $a + 1$이 되는 칸까지 남긴다. 남은 이동은 모두 벽이 가르는 두 칸 사이의 것이고 그 벽은 닫혀 있다.

**(2) 있음.** $P$가 $(s, 0)$에서 $(t, b)$로 간다고 하자. $R$은 상자 격자 그래프 $G_{a,b}$의 꼭짓점 집합이다. 변의 집합 네 개
$$
\begin{gathered}
E(P), \qquad \{\mathrm{v}_{0,1}, \dots, \mathrm{v}_{0,b}\}, \\
\{\mathrm{h}_{1,0}, \dots, \mathrm{h}_{s,0}\}, \qquad \{\mathrm{h}_{1,b}, \dots, \mathrm{h}_{t,b}\}
\end{gathered}
$$
의 대칭차([[maximum-matching-and-augmenting-path|최대 매칭과 증가 경로]])를 $M$이라 하자. 네 집합 가운데 홀수 개에 드는 변의 집합이다($s = 0$이나 $t = 0$이면 셋째나 넷째는 공집합이다). 이 집합들은 차례로 $(s, 0)$과 $(t, b)$, $(0, 0)$과 $(0, b)$, $(0, 0)$과 $(s, 0)$, $(0, b)$와 $(t, b)$를 잇는 경로의 변의 집합이다. 점 $v$에 붙은 변의 개수를 네 집합에서 더하면 $v$가 끝점으로 나온 횟수와 홀짝이 같고, 네 점 $(s, 0)$, $(t, b)$, $(0, 0)$, $(0, b)$가 겹치는 경우까지 넣어도 모든 $v$에서 그 횟수는 짝수이다. 길이가 $0$인 경로는 끝점을 같은 점에서 두 번 센다. 대칭차에서 $v$에 붙은 변의 개수는 이 합과 홀짝이 같으므로 $M$은 짝수 변 집합이고, [[even-edge-sets-in-a-box|상자의 짝수 변 집합과 면]]의 (2)에 의해 $M = D(A')$인 면의 집합 $A' \subseteq \{1, \dots, a\} \times \{1, \dots, b\}$가 있다. $A$를 $A'$과 첫째 좌표가 $0$인 칸 전체의 합집합이라 하자.

벽 $e$가 $\mathcal{W}(A)$에 드는 것이 정확히 $e \in E(P)$일 때임을 확인하자. $e = \mathrm{h}_{i,j}$($1 \le j \le b - 1$)이거나 $e = \mathrm{v}_{i,j}$($1 \le i \le a - 1$)이면 $e$가 가르는 두 칸은 면이고 $e$는 뒤의 세 집합에 들지 않으므로, $e \in \mathcal{W}(A)$인 것은 $e \in D(A') = M$인 것, 곧 $e \in E(P)$인 것과 같다. $e = \mathrm{v}_{a,j}$이면 양쪽 면은 $(a, j)$와 바깥 면이고 $(a + 1, j) \notin A$이므로, 역시 $e \in \mathcal{W}(A)$인 것은 $e \in M$, 곧 $e \in E(P)$인 것과 같다. $e = \mathrm{v}_{0,j}$이면 $(0, j) \in A$이므로 $e \in \mathcal{W}(A)$인 것은 $(1, j) \notin A'$, 곧 $e \notin M$인 것이고, $e$는 둘째 집합에 들므로 이것은 $e \in E(P)$인 것과 같다. $P$의 변은 모두 벽이다. 벽이 아닌 변은 두 끝의 둘째 좌표가 모두 $0$이거나 모두 $b$인데, 세로 경로의 점 가운데 둘째 좌표가 $0$인 것과 $b$인 것은 하나씩뿐이기 때문이다. 따라서 $\mathcal{W}(A) = E(P)$이다.

**(2) 하나뿐.** $A$와 $B$가 조건을 만족한다고 하자. 어느 칸에나 $(0, 1)$에서 이웃한 칸으로 거듭 옮겨 갈 수 있다. 벽이 없는 이동에서는 두 칸이 모두 $A$에도 $B$에도 들거나 모두 어느 쪽에도 들지 않는다. 벽을 지나는 이동에서는 그 벽이 $E(P)$에 드는지에 따라 $A$의 안과 밖이 바뀌거나 그대로이고, $B$에서도 똑같다. $(0, 1)$은 $A$와 $B$에 모두 들므로 $A = B$이다.

**(3)** $v = (x, y)$라 하자. $v$를 모서리 점으로 갖는 칸은 $(x, y)$, $(x + 1, y)$, $(x + 1, y + 1)$, $(x, y + 1)$ 가운데 $Q$에 드는 것이다. $1 \le y \le b - 1$이면 넷이 모두 $Q$에 들고, 이 순서로 한 바퀴 돌 때 이웃한 두 칸 사이에는 벽이 없거나 $v$를 끝으로 갖는 벽이 있다. $y = 0$이면 둘째 좌표가 $1$인 두 칸만, $y = b$이면 둘째 좌표가 $b$인 두 칸만 남고 그 사이의 벽은 $\mathrm{v}_{x,1}$이나 $\mathrm{v}_{x,b}$로 역시 $v$를 끝으로 갖는다. $v$가 $P$의 점이 아니면 이 벽들은 $E(P) = \mathcal{W}(A_P)$에 들지 않으므로 이 칸들은 모두 같은 쪽이다. 이웃한 두 점 $v$, $v'$은 모서리 점으로 함께 갖는 칸이 있다. $\mathrm{h}_{i,j}$의 두 끝은 $(i, j)$와 $(i, j + 1)$ 가운데 $Q$에 드는 칸의 모서리 점이고, $\mathrm{v}_{i,j}$의 두 끝은 칸 $(i, j)$의 모서리 점이다. 따라서 둘 다 $P$의 점이 아니면 같은 쪽에 있다. 첫째 좌표가 $0$이고 $P$의 점이 아닌 점은 첫째 좌표가 $0$인 칸의 모서리 점이므로 왼쪽에 있고, 첫째 좌표가 $a$이고 $P$의 점이 아닌 점은 첫째 좌표가 $a + 1$인 칸의 모서리 점이므로 오른쪽에 있다. $P$의 점을 지나지 않는 걸음의 점은 모두 같은 쪽에 있으므로 앞의 점에서 뒤의 점으로 가지 못한다.

**(4)의 둘째 문장.** $P$를 열린 세로 경로라 하자. $\mathcal{L}$을 만드는 이동은 열린 벽을 지나지 않으므로 $E(P) = \mathcal{W}(A_P)$의 벽을 지나지 않는다. 첫째 좌표가 $0$인 칸은 $A_P$에 들므로 $\mathcal{L} \subseteq A_P$이다. $W$를 $Q - A_P$의 이웃한 칸으로만 옮겨 서로 오갈 수 있는 칸들의 한 덩이라 하고, $W$가 첫째 좌표가 $a + 1$인 칸을 갖지 않는다고 하자. $W$는 면의 집합이다. $P$가 둘째 좌표 $0$에서 만나는 점이 $(s, 0)$이라 하면, $i \ne s$일 때 벽 $\mathrm{v}_{i,1}$은 $P$의 변이 아니다. $P$의 점이 아닌 점 $(i, 0)$을 끝으로 갖기 때문이다. 그래서 칸 $(0, 1), \dots, (s, 1)$은 모두 $A_P$에 들고, $(s + 1, 1), \dots, (a + 1, 1)$은 서로 오갈 수 있는 $Q - A_P$의 칸이라 $W$에 들지 않는다. 둘째 좌표가 $b$인 칸도 같은 까닭으로 $W$에 들지 않는다. 따라서 둘레 $D(W)$의 변은 모두 벽이고, $W$의 칸과 $W$ 밖의 칸을 가르는 벽이다. 밖의 칸은 $W$의 정의에 의해 $A_P$에 들므로 $D(W) \subseteq \mathcal{W}(A_P) = E(P)$이다. $D(W)$는 짝수 변 집합이고 $W \ne \emptyset$이므로 공집합이 아니다. 그런데 $D(W)$에 드는 $P$의 변 가운데 마지막 것의 뒤 끝점에는 $D(W)$의 변이 하나만 붙어 있어 모순이다. 그러므로 $Q - A_P$의 모든 칸에서 $Q - A_P$ 안으로만 옮겨 첫째 좌표가 $a + 1$인 칸에 갈 수 있다. $Q - A_P \subseteq Q - \mathcal{L}$이므로 $Q - A_P \subseteq \mathcal{U}$이고, $\mathcal{E} \subseteq A_P$이다.

**(4)의 첫 문장.** 다섯 단계로 나눈다. $\mathrm{TB}(a, b)$가 일어난다고 하고 $K = \mathcal{W}(\mathcal{E})$로 두자.

*첫째, $K$의 벽은 모두 열려 있고, 벽이 없는 이웃한 두 칸은 $\mathcal{E}$에 함께 들거나 함께 들지 않는다.* $q \in \mathcal{E}$와 $u \in \mathcal{U}$가 이웃한다고 하자. $q \notin \mathcal{L}$이면 $q$에서 $u$로 옮길 수 있어 $q \in \mathcal{U}$이므로 $q \in \mathcal{L}$이다. $u \notin \mathcal{L}$이므로 둘 사이에는 벽이 있고 그 벽은 열려 있다.

*둘째, 첫째 좌표가 $0$인 칸은 모두 $\mathcal{E}$에, $a + 1$인 칸은 모두 $\mathcal{U}$에 든다.* 앞의 것은 $\mathcal{L} \subseteq \mathcal{E}$이기 때문이고, 뒤의 것은 (1)에 의해 그런 칸이 $\mathcal{L}$에 들지 않기 때문이다.

*셋째, 차수의 홀짝.* $R$을 꼭짓점 집합, $K$를 변 집합으로 하는 그래프를 $H$라 하자. $1 \le y \le b - 1$인 점 $(x, y)$를 모서리 점으로 갖는 네 칸을 (3)의 순서로 한 바퀴 돌면 $\mathcal{E}$의 안과 밖을 짝수 번 바꾼다. 바뀌는 곳은 첫째 단계에 의해 $K$의 벽이 있는 곳이고, 이 벽들은 $(x, y)$에 붙은 $K$의 변 전체이다. 따라서 $(x, y)$의 차수는 짝수이다. 둘째 좌표가 $0$인 점 $(x, 0)$에 붙은 벽은 $\mathrm{v}_{x,1}$ 하나이므로 그 차수는 $0$이나 $1$이고, 둘째 좌표가 $b$인 점도 그렇다. 칸 $(0, 1), \dots, (a + 1, 1)$을 차례로 지나면 둘째 단계에 의해 $\mathcal{E}$에서 시작해 $\mathcal{U}$에서 끝나므로 안과 밖을 홀수 번 바꾼다. 바뀌는 곳은 $\mathrm{v}_{x,1} \in K$인 곳이므로, 둘째 좌표가 $0$이고 차수가 $1$인 점은 홀수 개이다.

*넷째, 경로.* 셋째 단계에 의해 $H$의 연결 성분 가운데 둘째 좌표가 $0$이고 차수가 $1$인 점을 홀수 개 갖는 것이 있다. 성분마다 차수가 홀수인 점은 짝수 개이므로([[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (3)의 (ii)) 그 성분에는 차수가 홀수이고 둘째 좌표가 $b$인 점도 있다. 두 점을 잇는 $H$의 경로를 $\Gamma$라 하자. $\Gamma$의 양 끝이 아닌 점의 차수는 $2$ 이상이므로 그 둘째 좌표는 $0$도 $b$도 아니다. $K$의 변은 모두 열려 있으므로 $\Gamma$는 열린 세로 경로이고 $E(\Gamma) \subseteq K$이다.

*다섯째, $A_\Gamma = \mathcal{E}$.* 둘째 문장에 의해 $\mathcal{E} \subseteq A_\Gamma$이다. $\mathcal{U}$의 칸에서는 $\mathcal{U}$의 이웃한 칸으로만 옮겨 첫째 좌표가 $a + 1$인 칸에 갈 수 있다. 이 이동이 지나는 벽은 $\mathcal{U}$의 두 칸을 가르므로 $K$에 들지 않고, 따라서 $E(\Gamma) = \mathcal{W}(A_\Gamma)$에도 들지 않는다. 첫째 좌표가 $a + 1$인 칸은 $A_\Gamma$에 들지 않으므로 $\mathcal{U}$의 모든 칸이 $A_\Gamma$에 들지 않는다. 곧 $A_\Gamma \subseteq \mathcal{E}$이다. 그러므로 $A_\Gamma = \mathcal{E}$이고 $E(\Gamma) = \mathcal{W}(A_\Gamma) = K$이다.

**(5)** $\omega$에서 사건이 일어나고, 배열 $\omega'$이 $E_0$의 칸을 적어도 하나 가르는 모든 벽에서 $\omega$와 같다고 하자. $\mathcal{L}(\omega) \subseteq \mathcal{E}(\omega) = E_0$이므로 $\mathcal{L}(\omega)$의 칸에서 나가는 이동이 지나는 벽의 상태는 $\omega$와 $\omega'$에서 같다. 따라서 $\omega$에서 $\mathcal{L}(\omega)$의 칸에 이르는 이동은 $\omega'$에서도 할 수 있고, $\omega'$에서 $\mathcal{L}(\omega)$의 칸을 떠나 그 밖으로 나가는 이동은 $\omega$에서처럼 할 수 없다. 그러므로 $\mathcal{L}(\omega') = \mathcal{L}(\omega)$이다. $\mathcal{E}$는 $\mathcal{L}$로 정해지고 $\mathrm{TB}(a, b)$가 일어나는지도 (1)에 의해 $\mathcal{L}$로 정해지므로 $\omega'$에서도 사건이 일어난다. $\omega$와 $\omega'$을 바꾸어도 같으므로 이 사건은 그 벽들의 상태로 정해진다.
:::

## 예시와 반례

:::example[가로가 1 이고 세로가 1 인 직사각형]
$a = b = 1$이면 칸은 $(0, 1)$, $(1, 1)$, $(2, 1)$이고 벽은 $\mathrm{v}_{0,1}$과 $\mathrm{v}_{1,1}$입니다. $\mathrm{v}_{0,1}$이 열려 있으면 $\mathcal{L} = \{(0, 1)\}$, $\mathcal{E} = \{(0, 1)\}$이고 가장 왼쪽의 경로는 왼쪽 변입니다. 이 사건은 $\mathrm{v}_{0,1}$만 보고 압니다. $\mathrm{v}_{0,1}$이 닫혀 있고 $\mathrm{v}_{1,1}$이 열려 있으면 $\mathcal{E} = \{(0, 1), (1, 1)\}$이고 경로는 오른쪽 변입니다. 둘 다 닫혀 있으면 $\mathcal{L} = Q$이고 세로 건너기가 없습니다.
:::

:::example[섬이 생기는 배열]
$a = 3$, $b = 3$이고 칸 $(2, 2)$를 둘러싼 네 변과 오른쪽 변 $\mathrm{v}_{3,1}$, $\mathrm{v}_{3,2}$, $\mathrm{v}_{3,3}$만 열려 있다고 합시다. 왼쪽에서 부은 물은 $(2, 2)$를 뺀 첫째 좌표 $3$ 이하의 모든 칸에 닿습니다. $(2, 2)$는 젖지 않지만 오른쪽 바깥과 통하지 않으므로 $\mathcal{U}$에 들지 않고 $\mathcal{E}$에 듭니다. $\mathcal{E}$와 $\mathcal{U}$ 사이의 벽은 오른쪽 변뿐입니다. $\mathcal{L}$과 나머지 사이의 벽을 모두 모으면 $(2, 2)$의 네 변까지 들어와 경로가 되지 않습니다.
:::

:::counterexample[아무 열린 경로나 고르면]
$a = b = 1$에서 "$\mathrm{v}_{1,1}$이 열려 있으면 그것을, 아니면 $\mathrm{v}_{0,1}$을 고른다"고 하면, 고른 경로가 $\mathrm{v}_{0,1}$이라는 것을 알려면 그 오른쪽의 변 $\mathrm{v}_{1,1}$까지 보아야 합니다. 이렇게 고른 경로에 대해서는 (5)와 같은 말을 할 수 없습니다.
:::

## 확인 질문

:::check[b = 1 이면 세로 경로는 어떤 모양인가요?]
양 끝의 둘째 좌표가 $0$과 $1$이고 그 사이의 점은 있을 수 없으므로 세로 변 하나입니다. 가장 왼쪽의 경로는 $\mathrm{v}_{0,1}, \mathrm{v}_{1,1}, \dots$ 가운데 처음으로 열려 있는 것입니다. (5)의 벽은 그 변과 그 왼쪽의 세로 변들입니다.
:::

:::check[가장 왼쪽의 경로보다 왼쪽에 있는 점을 지나는 열린 세로 경로가 있을 수 있나요?]
$P$가 열린 세로 경로이면 (4)에 의해 $A_\Gamma \subseteq A_P$입니다. $P$의 점 $v$가 $\Gamma$의 점이 아니고 $\Gamma$의 왼쪽에 있다면 $v$를 모서리 점으로 갖는 칸은 모두 $A_\Gamma$에, 따라서 $A_P$에 듭니다. 그런데 $v$에 붙은 $P$의 변은 $A_P$의 칸과 그 밖의 칸을 가르고 두 칸 모두 $v$를 모서리 점으로 가지므로 모순입니다. 있을 수 없습니다.
:::
