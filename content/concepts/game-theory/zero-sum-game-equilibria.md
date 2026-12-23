---
title: 영합 게임의 내시 균형
title_en: Nash Equilibria of Zero-Sum Games
aliases: [두 사람 영합 게임의 균형, 상수합 게임, zero-sum game equilibrium, constant-sum game]
kind: theorem
proof: full
field: game-theory
msc: ["91A05", "91A10"]
level: undergrad
summary: 두 사람 영합 게임의 혼합 내시 균형은 정확히 두 사람이 행렬 게임의 최적 전략을 하나씩 고른 짝이다. 그래서 균형의 이득은 언제나 게임의 값이고, 두 균형의 전략을 섞어 짝지어도 균형이다. 이득의 합이 상수인 게임에서도 같다. 내시의 존재 정리에서 최소최대 정리의 존재 부분을 다시 얻는다.
requires: [strategic-form-game, pure-nash-equilibrium, mixed-extension-of-a-game, mixed-nash-equilibrium-criterion, nash-existence-theorem, bimatrix-game, matrix-game, minimax-theorem-for-matrix-games, optimal-strategies-and-saddle-points, matrix-game-examples, matrix, transpose, componentwise-order-on-rn, convex-set, polyhedron, order-properties-of-reals]
sources:
  - ref: apt-simon-extensive-games
    loc: "3 Preliminaries on strictly competitive games, 영합 게임의 정의, p.7, maxmin 의 정의와 Theorem 4 (Minimax), p.8"
    checked: original
    note: "Theorem 4 는 영합 게임을 포함하는 strictly competitive 게임에서 내시 균형의 전략마다 security strategy 이고 이득이 maxmin 이라는 것을 전략 그대로의 게임에 대해 진술하며, 증명은 다른 문헌을 가리킨다. (1)과 (2)는 영합 게임의 혼합 확장에서 같은 일을 진술하고 거꾸로의 방향도 증명한다."
  - ref: von-stengel-zero-sum-lp-duality
    loc: "2 LP duality and the minimax theorem, (6)–(9), Theorem 2 (The minimax theorem), (10), p.6"
    checked: original
    note: "게임의 값과 두 사람의 최적 전략(출처의 min-max strategy 와 max-min strategy)이 여기 있다. (1)의 (b)와 (c)는 이 전략들로 적은 것이다. (10)의 앞뒤에는 모든 성분에 같은 상수를 더하면 최적 전략은 그대로이고 값만 그 상수만큼 바뀐다는 말이 있다. (5)와 예시 '이득의 합이 언제나 10인 게임' 이 상수를 더하는 같은 발상을 쓴다."
  - ref: de-jonge-automated-negotiation
    loc: "5.2.1 Zero-sum Games, pp.131–132"
    checked: original
    note: "이득의 합이 상수인 게임을 출처는 constant-sum game 이라 하고, 한 사람의 이득에 상수를 더해 합이 0 인 게임으로 바꿀 수 있다고 적는다. (5)는 이때 혼합 내시 균형이 같고 이득이 얼마가 되는지를 진술한 것이다."
  - ref: apt-strategic-games
    loc: "9.1 Bibliographic remarks, p.29"
    checked: original
    note: "출처는 폰 노이만의 최소최대 정리가 두 사람 영합 게임에 혼합 전략 내시 균형이 있다는 것을 준다고 적는다. (6)은 거꾸로 내시 균형에서 최소최대 정리의 존재 부분을 얻는 방향이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$m$, $n$이 자연수이고 $A$가 $m \times n$ [[matrix|행렬]], 그 $(i, k)$ 성분이 $a_{i,k}$라 하자. 행렬 $A$, $-A$로 적은 게임은 [[strategic-form-game|전략형 게임]]의 (4)의 (ii)에 의해 두 사람 영합 게임이고, $S_1 = \{1, \dots, m\}$, $S_2 = \{1, \dots, n\}$인 두 사람 영합 게임은 모두 이 꼴이다. 혼합 전략 프로필 $(y, x)$와 이득 $u_1(y, x) = \langle y, Ax \rangle$, $u_2(y, x) = -\langle y, Ax \rangle$는 [[mixed-extension-of-a-game|게임의 혼합 확장]]의 (7)의 것이고, 혼합 내시 균형은 [[mixed-nash-equilibrium-criterion|혼합 내시 균형과 그 판정]]의 것이다. $\operatorname{Mix}_n$, $\mathbf{1}_n$은 [[matrix-game|행렬 게임]]의 것, $v$는 [[minimax-theorem-for-matrix-games|행렬 게임의 최소최대 정리]]의 것으로 $A$가 정하는 행렬 게임의 값이고, 안장점과 두 쪽의 최적 전략은 [[optimal-strategies-and-saddle-points|최적 전략과 안장점]]의 것이다. 벡터 사이의 $\le$는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]이다.

안장점은 열 쪽의 전략을 앞에 적고, 프로필은 행을 고르는 사람 $1$의 전략을 앞에 적는다. 다음이 성립한다.

1. (균형, 안장점, 최적 전략) $y \in \operatorname{Mix}_m$, $x \in \operatorname{Mix}_n$에 대하여 다음 셋은 서로 같은 말이다.
   - (a) $(y, x)$는 행렬 $A$, $-A$로 적은 게임의 혼합 내시 균형이다.
   - (b) $(x, y)$는 $A$가 정하는 행렬 게임의 안장점이다.
   - (c) $y$는 행 쪽의 최적 전략이고 $x$는 열 쪽의 최적 전략이다.
2. (균형의 이득) $(y, x)$가 혼합 내시 균형이면 $u_1(y, x) = v$이고 $u_2(y, x) = -v$이다.
3. (섞어 짝짓기) $(y, x)$와 $(y', x')$이 혼합 내시 균형이면 $(y, x')$과 $(y', x)$도 혼합 내시 균형이다.
4. (균형 전체) 행 쪽의 최적 전략 전체의 집합을 $Y^*$, 열 쪽의 최적 전략 전체의 집합을 $X^*$라 하자. $(y, x)$가 혼합 내시 균형인 것은 정확히 $y \in Y^*$이고 $x \in X^*$일 때이다. $Y^*$와 $X^*$는 각각 $\mathbb{R}^m$과 $\mathbb{R}^n$의 공집합이 아닌 콤팩트 [[convex-set|볼록집합]]이고 [[polyhedron|다면체]]이다. 혼합 내시 균형이 하나뿐인 것은 정확히 $Y^*$와 $X^*$의 원소가 모두 하나일 때이다.
5. (이득의 합이 상수인 게임) $\sigma$가 실수이고 $B$가 $(i, k)$ 성분이 $\sigma - a_{i,k}$인 $m \times n$ 행렬이라 하자. 행렬 $A$, $B$로 적은 게임의 혼합 내시 균형은 행렬 $A$, $-A$로 적은 게임의 것과 같고, 그때 두 사람의 이득은 $v$와 $\sigma - v$이다.
6. (균형에서 얻는 부등식) $(y, x)$가 행렬 $A$, $-A$로 적은 게임의 혼합 내시 균형이고 $u = \langle y, Ax \rangle$이면
   $$
   Ax \le u\mathbf{1}_m, \qquad A^T y \ge u\mathbf{1}_n
   $$
   이다. 이것의 증명에는 최소최대 정리를 쓰지 않는다.
:::

:::english
Let $m$ and $n$ be natural numbers and let $A$ be an $m \times n$ matrix with $(i, k)$ entry $a_{i,k}$. By (4)(ii) of the entry on strategic form games, the game written with the matrices $A$, $-A$ is a two-person zero-sum game, and every two-person zero-sum game with $S_1 = \{1, \dots, m\}$ and $S_2 = \{1, \dots, n\}$ has this form. The mixed strategy profiles $(y, x)$ and the payoffs $u_1(y, x) = \langle y, Ax \rangle$ and $u_2(y, x) = -\langle y, Ax \rangle$ are those of (7) of the entry on the mixed extension, and mixed Nash equilibria are those of the entry on mixed Nash equilibria. $\operatorname{Mix}_n$ and $\mathbf{1}_n$ are those of the entry on matrix games, $v$ is the value of the matrix game determined by $A$, as in the minimax theorem for matrix games, and saddle points and the optimal strategies of the two sides are those of the entry on optimal strategies and saddle points. The relation $\le$ between vectors is the componentwise order.

A saddle point is written with the strategy of the column side first, and a profile is written with the strategy of player $1$, who chooses a row, first. The following hold.

1. (Equilibria, saddle points, optimal strategies) For $y \in \operatorname{Mix}_m$ and $x \in \operatorname{Mix}_n$ the following three are equivalent.
   - (a) $(y, x)$ is a mixed Nash equilibrium of the game written with $A$, $-A$.
   - (b) $(x, y)$ is a saddle point of the matrix game determined by $A$.
   - (c) $y$ is an optimal strategy of the row side and $x$ is an optimal strategy of the column side.
2. (Payoffs at equilibrium) If $(y, x)$ is a mixed Nash equilibrium, then $u_1(y, x) = v$ and $u_2(y, x) = -v$.
3. (Interchange) If $(y, x)$ and $(y', x')$ are mixed Nash equilibria, then so are $(y, x')$ and $(y', x)$.
4. (All equilibria) Let $Y^*$ be the set of all optimal strategies of the row side and $X^*$ the set of all optimal strategies of the column side. Then $(y, x)$ is a mixed Nash equilibrium exactly when $y \in Y^*$ and $x \in X^*$. The sets $Y^*$ and $X^*$ are nonempty compact convex sets and polyhedra in $\mathbb{R}^m$ and $\mathbb{R}^n$ respectively. There is only one mixed Nash equilibrium exactly when $Y^*$ and $X^*$ each have exactly one element.
5. (Games whose payoffs have a constant sum) Let $\sigma$ be a real number and let $B$ be the $m \times n$ matrix with $(i, k)$ entry $\sigma - a_{i,k}$. The mixed Nash equilibria of the game written with $A$, $B$ are the same as those of the game written with $A$, $-A$, and at them the payoffs of the two players are $v$ and $\sigma - v$.
6. (Inequalities obtained from an equilibrium) If $(y, x)$ is a mixed Nash equilibrium of the game written with $A$, $-A$ and $u = \langle y, Ax \rangle$, then
   $$
   Ax \le u\mathbf{1}_m, \qquad A^T y \ge u\mathbf{1}_n.
   $$
   The proof of this does not use the minimax theorem.
:::

## 직관

영합 게임에서 사람 $2$가 자기 이득을 크게 하려는 것은 사람 $1$의 이득을 작게 하려는 것과 같습니다. 그래서 "아무도 혼자 바꾸어 나아지지 않는다"는 말을 $\langle y, Ax \rangle$ 하나로 적으면, $y$를 바꾸면 커지지 않고 $x$를 바꾸면 작아지지 않는다는 말이 됩니다. 이것이 안장점의 정의입니다. 전략형 게임의 말과 행렬 게임의 말이 여기서 만납니다.

내시 균형의 정의는 상대의 전략을 붙들어 두고 견주는 것이어서, 보통은 균형이 여럿이면 이득도 저마다 다르고 한 균형의 $y$와 다른 균형의 $x$를 짝지으면 균형이 아닐 수 있습니다. 영합 게임에서는 그런 일이 생기지 않습니다. 균형에 드는 $y$는 상대가 무엇을 하든 $v$ 이상을 보장하는 전략이고, $x$는 상대가 무엇을 하든 $v$ 이하로 막는 전략이어서, 좋은 전략이라는 것이 상대의 전략과 관계없이 정해지기 때문입니다.

(6)은 두 존재 정리를 잇습니다. [[nash-existence-theorem|내시의 존재 정리]]는 브라우어 고정점 정리에서 나오고, 그 정리에 의해 행렬 $A$, $-A$로 적은 게임에는 혼합 내시 균형이 있습니다. 여기에 (6)을 쓰면 최소최대 정리의 (1)에서 있다고 한 $v$, $x^*$, $y^*$를 얻습니다. 최소최대 정리를 선형계획 문제의 쌍대성으로 얻은 증명과는 다른 길입니다. 거꾸로 이 항목의 (1)은 영합 게임에는 고정점 정리 없이도 혼합 내시 균형이 있다는 것을 보여 줍니다.

## 증명

:::idea
혼합 내시 균형의 두 부등식을 $\langle y, Ax \rangle$로 적으면 안장점의 정의가 된다. (2)–(4)는 안장점과 최적 전략에 대해 이미 증명한 것을 옮긴 것이고, (5)는 행마다 상수를 더하는 경우이다.
:::

:::hint
$u_2(y, x') \le u_2(y, x)$를 $A$로 적으면 부등호의 방향이 어떻게 됩니까?
:::

:::proof
**(1).** 정의에 의해 $(y, x)$가 혼합 내시 균형인 것은 정확히 모든 $y' \in \operatorname{Mix}_m$에서 $\langle y', Ax \rangle \le \langle y, Ax \rangle$이고 모든 $x' \in \operatorname{Mix}_n$에서 $-\langle y, Ax' \rangle \le -\langle y, Ax \rangle$일 때이다. 둘째 부등식은 $\langle y, Ax \rangle \le \langle y, Ax' \rangle$이다. 이것은 $(x, y)$가 안장점이라는 정의이다. (b)와 (c)가 같은 말이라는 것은 최적 전략과 안장점의 (3)이다.

**(2), (3).** (1)에 의해 $(x, y)$는 안장점이고, 최적 전략과 안장점의 (3)에 의해 $\langle y, Ax \rangle = v$이다. $(y, x)$, $(y', x')$이 혼합 내시 균형이면 (1)에 의해 $y$, $y'$은 행 쪽의 최적 전략이고 $x$, $x'$은 열 쪽의 최적 전략이다. 다시 (1)에 의해 $(y, x')$과 $(y', x)$는 혼합 내시 균형이다.

**(4).** 첫 문장은 (1)이다. $Y^*$와 $X^*$가 공집합이 아니고 콤팩트이며 볼록인 다면체라는 것은 최적 전략과 안장점의 (5)이다. $Y^*$와 $X^*$의 원소가 모두 하나이면 혼합 내시 균형은 하나이다. $Y^*$에 서로 다른 원소 $y$, $y'$이 있으면 $X^*$의 원소 $x$를 하나 잡을 때 $(y, x)$와 $(y', x)$는 서로 다른 혼합 내시 균형이고, $X^*$에 서로 다른 두 원소가 있을 때도 $Y^*$의 원소를 하나 잡으면 서로 다른 두 혼합 내시 균형을 얻는다.

**(5).** $B$는 $-A$의 모든 행에 $\sigma$를 더한 것이다. 두 행렬로 적은 게임의 균형 판정의 (3)을 $\lambda = \mu = 1$, $c = 0$, $d = \sigma\mathbf{1}_m$으로 쓰면 혼합 내시 균형이 같고, 사람 $2$의 이득은 $\langle d, y \rangle = \sigma$만큼 커진다. (2)에 의해 이득은 $v$와 $\sigma - v$이다.

**(6).** $u_1(y, x) = u$이므로 [[bimatrix-game|두 행렬로 적은 게임의 균형 판정]]의 (2)에 의해 $u$는 $Ax$의 가장 큰 성분이다. 곧 $Ax \le u\mathbf{1}_m$이다. 같은 (2)에서 $B = -A$로 두면 $u_2(y, x) = -u$는 $-A^T y$의 가장 큰 성분이다. 그래서 모든 $k$에서 $-(A^T y)_k \le -u$, 곧 $(A^T y)_k \ge u$이다. 여기에 쓴 균형 판정은 최소최대 정리를 쓰지 않고 증명한 것이다.
:::

## 예시와 반례

:::example[하나뿐인 균형]
$A = \begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix}$이라 합시다. $x = y = \bigl(\frac{2}{5}, \frac{3}{5}\bigr)$이면 $Ax = \bigl(\frac{1}{5}, \frac{1}{5}\bigr)$이고 $A^T y = \bigl(\frac{1}{5}, \frac{1}{5}\bigr)$입니다. 그래서 $v = \frac{1}{5}$이고 $(y, x)$는 행렬 $A$, $-A$로 적은 게임의 혼합 내시 균형입니다. [[matrix-game-examples|행렬 게임의 예]]의 (1)의 (ii)에 의해 두 쪽의 최적 전략은 하나뿐이므로, (4)에 의해 혼합 내시 균형도 이것 하나뿐입니다. 이득은 $\frac{1}{5}$과 $-\frac{1}{5}$입니다.
:::

:::example[균형이 선분을 이루는 게임]
$A = \begin{pmatrix} 1 & 2 & 0 \\ 1 & 0 & 2 \end{pmatrix}$이면 행렬 게임의 예의 (5)에 의해 $v = 1$, $Y^* = \bigl\{\bigl(\frac{1}{2}, \frac{1}{2}\bigr)\bigr\}$이고 $X^*$는 $0 \le t \le 1$인 $t$에 대한 $\bigl(t, \frac{1-t}{2}, \frac{1-t}{2}\bigr)$ 전체입니다. 그래서 혼합 내시 균형은 무한히 많지만 모든 균형에서 이득은 $1$과 $-1$입니다. $t = 1$이면 사람 $2$는 순수 전략 하나만 쓰고, $0 < t < 1$이면 세 순수 전략을 모두 씁니다.
:::

:::example[이득의 합이 언제나 10인 게임]
$A = \begin{pmatrix} 7 & 4 \\ 4 & 6 \end{pmatrix}$, $B = \begin{pmatrix} 3 & 6 \\ 6 & 4 \end{pmatrix}$으로 적은 게임에서는 모든 칸에서 두 이득의 합이 $10$입니다. $A$는 첫 예시의 행렬의 모든 성분에 $5$를 더한 것이므로 값은 $\frac{26}{5}$이고 최적 전략은 첫 예시와 같습니다. (5)에 의해 하나뿐인 혼합 내시 균형은 $x = y = \bigl(\frac{2}{5}, \frac{3}{5}\bigr)$일 때이고, 이득은 $\frac{26}{5}$과 $\frac{24}{5}$입니다.
:::

:::counterexample[영합이 아니어서 (2)와 (3)이 깨지는 게임]
$A = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}$, $B = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$으로 적은 게임에서는 [[pure-nash-equilibrium|최적 대응과 순수 내시 균형]]의 (7)의 (ii)에 의해 $(1, 1)$과 $(2, 2)$가 순수 내시 균형입니다. 사람 $1$의 이득은 $3$과 $1$로 다릅니다. 두 균형의 전략을 섞어 짝지은 $(1, 2)$에서는 두 사람 모두 이득이 $0$이고, 어느 쪽이든 혼자 바꾸면 이득이 커지므로 $(1, 2)$는 순수 내시 균형이 아닙니다.
:::

## 확인 질문

:::check[사람 $2$의 행렬이 $-A$가 아니라 $-2A$이면 이 정리의 결론은 어떻게 바뀝니까?]
두 행렬로 적은 게임의 균형 판정의 (3)을 $\lambda = 1$, $\mu = 2$, $c = 0$, $d = 0$으로 쓰면 행렬 $A$, $-2A$로 적은 게임과 행렬 $A$, $-A$로 적은 게임의 혼합 내시 균형은 같습니다. 그래서 (1), (3), (4)는 그대로이고, (2)의 이득만 $v$와 $-2v$로 바뀝니다. 이득의 합이 $0$이라는 것보다 두 사람이 견주는 순서가 서로 거꾸로라는 것이 쓰입니다.
:::

:::check[영합 게임에서 $(y, x)$의 이득이 $v$이면 $(y, x)$는 혼합 내시 균형입니까?]
아닐 수 있습니다. $A = \begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}$이면 $v = 0$이고 $y = e_1$, $x = \bigl(\frac{1}{2}, \frac{1}{2}\bigr)$에서 $\langle y, Ax \rangle = 0$입니다. 그러나 $A^T e_1 = (1, -1)$이므로 사람 $2$는 둘째 열로 바꾸어 이득을 $0$에서 $1$로 늘릴 수 있습니다. (2)의 역은 성립하지 않습니다.
:::
