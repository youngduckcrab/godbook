---
title: 두 사람 대칭 게임의 균형
title_en: Equilibria of Symmetric Two-Player Games
aliases: [대칭 게임, 두 사람 대칭 게임, 대칭인 혼합 내시 균형, 대칭 균형, symmetric game, symmetric two-player game, symmetric Nash equilibrium]
kind: theorem
proof: full
field: game-theory
msc: ["91A05", "91A10"]
level: undergrad
summary: 두 사람의 자리를 바꾸어도 같은 게임에는 두 사람이 같은 혼합 전략을 쓰는 혼합 내시 균형이 있다. 전략이 둘일 때 그런 균형이 하나뿐인 경우의 식과, 행렬이 반대칭일 때의 혼합 내시 균형 전체도 구한다.
requires: [strategic-form-game, pure-nash-equilibrium, mixed-extension-of-a-game, mixed-nash-equilibrium-criterion, matrix-game, brouwer-for-compact-convex-sets, optimal-strategies-and-saddle-points, matrix, transpose, matrix-vector-product, standard-basis, componentwise-order-on-rn, sum-over-a-finite-set, finite-set, absolute-value, order-properties-of-reals, continuous-map, continuity-of-maps-into-rn, continuity-of-sum-and-product, continuity-agrees-with-analysis, composition-of-continuous-maps, subspace-and-continuity, subspace-topology, euclidean-metric-on-rn]
sources:
  - ref: de-jonge-automated-negotiation
    loc: "5.3.4 Symmetric Games and Symmetric Equilibria, Definition 5.3.5, p.147, Definition 5.3.6 과 Theorem 5.3.1 과 그 뒤, p.148"
    checked: original
    note: "출처는 두 사람 대칭 게임과 대칭인 내시 균형을 정의하고, 'Any finite symmetric game has a symmetric Nash equilibrium' 을 다른 문헌을 가리키며 진술만 한다. (3)이 그 진술이고, 증명은 이 항목이 내시의 존재 정리와 같은 방법으로 썼다. 첫째 확인 질문의 발상도 p.147 에 있다(출처는 가위바위보에서 한 사람의 전략 이름만 바꾸면 정의가 깨진다고 적는다). p.148 은 대칭인 균형에서 두 사람의 이득이 같다는 것도 적는다((1)). 같은 쪽에서 대칭인 균형이 여럿일 수 있다고 하는데, 예시 '대칭인 균형이 여럿인 게임' 이 그런 게임이다."
  - ref: von-stengel-two-player-equilibria
    loc: "5 Lemke-Howson paths on polytopes, Proposition 9 와 그 증명 뒤의 문단, p.18"
    checked: original
    note: "출처는 행렬 C 와 그 전치행렬로 적은 게임을 대칭 게임이라 하고, 두 사람 게임의 균형을 대칭 게임의 대칭인 균형으로 옮기는 방법을 다룬다."
  - ref: knight-game-theory-course
    loc: "Chapter 12 - Nash equilibrium and Evolutionary stable strategies, Example, Content/Chapter_12_Nash_equilibrium_and_Evolutionary_stable_strategies.md:150–169; Homework 4, Homework/Homework_4.md:9–21, Homework/Solution_4.md:10–22"
    checked: original
    note: "예시 '매와 비둘기' 의 행렬과 균형 v/c 가 이 예이다. 출처는 이득의 같음으로 균형을 구한다. Homework 4 의 문제 1 의 첫 게임은 (4)의 꼴의 대칭 게임이고, 풀이가 두 사람의 전략이 다른 순수 균형 둘과 반씩 섞는 균형 하나를 적는다. 반례 '두 사람의 전략이 다른 균형' 과 같은 현상이다."
  - ref: conitzer-evolutionarily-stable
    loc: "1 Introduction, Example (Hawk-Dove game), p.2"
    checked: original
    note: "출처는 수로 적은 매와 비둘기 게임의 하나뿐인 대칭인 내시 균형을 든다. (4)는 이런 게임을 부등식으로 정한 꼴로 적은 것이다."
  - ref: bonanno-game-theory
    loc: "Appendix 5.E 의 Exercise 5.15 (b), p.212"
    checked: original
    note: "사람이 n 명인 게임에서 모든 사람이 같은 혼합 전략을 쓰는 내시 균형을 'symmetric mixed-strategy Nash equilibrium' 이라 하고 구하게 한다. (3)이 있다고 말하는 균형의 한 예이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$이 자연수이고 $A$가 $n \times n$ [[matrix|행렬]], 그 $(j, k)$ 성분이 $a_{j,k}$라 하자. 행렬 $A$, $B$로 적은 게임은 [[strategic-form-game|전략형 게임]]의 것이고, 이 게임의 혼합 전략 프로필 $(y, x)$와 이득 $u_1(y, x)$, $u_2(y, x)$는 [[mixed-extension-of-a-game|게임의 혼합 확장]]의 (7)의 것이다. $\operatorname{Mix}_n$과 표준내적 $\langle \cdot, \cdot \rangle$은 [[matrix-game|행렬 게임]]의 것이고, 혼합 내시 균형은 [[mixed-nash-equilibrium-criterion|혼합 내시 균형과 그 판정]]의 것이다. $A^T$는 [[transpose|전치행렬]]이고, 벡터 사이의 $\le$는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]이다.

**두 사람 대칭 게임.** 행렬 $A$, $A^T$로 적은 게임을 $A$가 정하는 **두 사람 대칭 게임**(symmetric two-player game)이라 한다. 곧 두 사람의 전략의 집합이 모두 $\{1, \dots, n\}$이고 모든 $j$, $k$에서 $u_1(j, k) = a_{j,k}$, $u_2(j, k) = a_{k,j} = u_1(k, j)$인 게임이다. 이 게임에서 $(x, x)$가 혼합 내시 균형인 $x \in \operatorname{Mix}_n$이 있을 때 $(x, x)$를 **대칭인** 혼합 내시 균형이라 한다.

다음이 성립한다. (1)–(5)에서 게임은 $A$가 정하는 두 사람 대칭 게임이고 $x, y \in \operatorname{Mix}_n$이다.

1. (자리 바꾸기) $u_1(y, x) = \langle y, Ax \rangle$이고 $u_2(y, x) = \langle x, Ay \rangle = u_1(x, y)$이다. 따라서 $u_1(x, x) = u_2(x, x)$이다. $(y, x)$가 혼합 내시 균형인 것은 정확히 $(x, y)$가 혼합 내시 균형일 때이다.
2. (대칭인 균형의 판정) 다음 넷은 서로 같은 말이다.
   - (a) $(x, x)$는 혼합 내시 균형이다.
   - (b) 모든 $w \in \operatorname{Mix}_n$에서 $\langle w, Ax \rangle \le \langle x, Ax \rangle$이다.
   - (c) 모든 $k \in \{1, \dots, n\}$에서 $(Ax)_k \le \langle x, Ax \rangle$이다.
   - (d) $x_k > 0$인 모든 $k$에서 $(Ax)_k = \max\{(Ax)_1, \dots, (Ax)_n\}$이다.
3. (존재) 대칭인 혼합 내시 균형이 있다. 곧 (2)의 (b)를 만족하는 $x \in \operatorname{Mix}_n$이 있다.
4. (전략이 둘이고 순수한 대칭 균형이 없을 때) $n = 2$이고 $a_{1,1} < a_{2,1}$, $a_{2,2} < a_{1,2}$라 하자. $\alpha = a_{2,1} - a_{1,1}$, $\beta = a_{1,2} - a_{2,2}$로 두면 대칭인 혼합 내시 균형은
   $$
   x = \Bigl(\frac{\beta}{\alpha + \beta},\ \frac{\alpha}{\alpha + \beta}\Bigr)
   $$
   일 때의 $(x, x)$ 하나뿐이다. 이 게임의 순수 내시 균형은 정확히 $(1, 2)$와 $(2, 1)$이다.
5. (반대칭인 행렬) $A^T = -A$라 하자.
   - (i) 이 게임은 두 사람 영합 게임이고 $\langle x, Ax \rangle = 0$이다. $(y, x)$가 혼합 내시 균형인 것은 정확히 $Ay \le 0$이고 $Ax \le 0$일 때이고, 이때 두 사람의 이득은 모두 $0$이다.
   - (ii) $(x, x)$가 혼합 내시 균형인 것은 정확히 $x$가 $A$가 정하는 행렬 게임에서 행 쪽의 [[optimal-strategies-and-saddle-points|최적 전략]]일 때이고, 또 정확히 열 쪽의 최적 전략일 때이다.
:::

:::english
Let $n$ be a natural number and let $A$ be an $n \times n$ matrix with $(j, k)$ entry $a_{j,k}$. Games written with matrices $A$, $B$ are those of the entry on strategic form games, and mixed strategy profiles $(y, x)$ of such a game and the payoffs $u_1(y, x)$, $u_2(y, x)$ are those of (7) of the entry on the mixed extension of a game. $\operatorname{Mix}_n$ and the standard inner product $\langle \cdot, \cdot \rangle$ are those of the entry on matrix games, and mixed Nash equilibria are those of the entry on mixed Nash equilibria and a criterion for them. $A^T$ is the transpose, and $\le$ between vectors is the componentwise order on $\mathbb{R}^n$.

**Symmetric two-player games.** The game written with the matrices $A$, $A^T$ is called the **symmetric two-player game** given by $A$. Thus both sets of strategies are $\{1, \dots, n\}$, and $u_1(j, k) = a_{j,k}$, $u_2(j, k) = a_{k,j} = u_1(k, j)$ for all $j$, $k$. If $x \in \operatorname{Mix}_n$ is such that $(x, x)$ is a mixed Nash equilibrium of this game, we call $(x, x)$ a **symmetric** mixed Nash equilibrium.

The following hold. In (1)–(5) the game is the symmetric two-player game given by $A$, and $x, y \in \operatorname{Mix}_n$.

1. (Exchanging places) $u_1(y, x) = \langle y, Ax \rangle$ and $u_2(y, x) = \langle x, Ay \rangle = u_1(x, y)$. Hence $u_1(x, x) = u_2(x, x)$. The profile $(y, x)$ is a mixed Nash equilibrium exactly when $(x, y)$ is a mixed Nash equilibrium.
2. (Criterion for symmetric equilibria) The following four are equivalent.
   - (a) $(x, x)$ is a mixed Nash equilibrium.
   - (b) $\langle w, Ax \rangle \le \langle x, Ax \rangle$ for every $w \in \operatorname{Mix}_n$.
   - (c) $(Ax)_k \le \langle x, Ax \rangle$ for every $k \in \{1, \dots, n\}$.
   - (d) $(Ax)_k = \max\{(Ax)_1, \dots, (Ax)_n\}$ for every $k$ with $x_k > 0$.
3. (Existence) There is a symmetric mixed Nash equilibrium. That is, there is an $x \in \operatorname{Mix}_n$ satisfying (b) of (2).
4. (Two strategies and no pure symmetric equilibrium) Let $n = 2$, $a_{1,1} < a_{2,1}$ and $a_{2,2} < a_{1,2}$. With $\alpha = a_{2,1} - a_{1,1}$ and $\beta = a_{1,2} - a_{2,2}$, the only symmetric mixed Nash equilibrium is $(x, x)$ with
   $$
   x = \Bigl(\frac{\beta}{\alpha + \beta},\ \frac{\alpha}{\alpha + \beta}\Bigr).
   $$
   The pure Nash equilibria of this game are exactly $(1, 2)$ and $(2, 1)$.
5. (Skew-symmetric matrices) Let $A^T = -A$.
   - (i) The game is a two-person zero-sum game and $\langle x, Ax \rangle = 0$. The profile $(y, x)$ is a mixed Nash equilibrium exactly when $Ay \le 0$ and $Ax \le 0$, and in this case both payoffs are $0$.
   - (ii) $(x, x)$ is a mixed Nash equilibrium exactly when $x$ is an optimal strategy of the row player in the matrix game given by $A$, and also exactly when $x$ is an optimal strategy of the column player.
:::

## 직관

두 사람이 같은 표를 보고, 상대와 자리를 바꾸어도 규칙이 달라지지 않는 게임입니다. 내가 $j$를, 상대가 $k$를 고를 때 내 이득이 $a_{j,k}$이면, 상대가 $j$를, 내가 $k$를 고를 때 상대의 이득이 $a_{j,k}$입니다. 그래서 행렬 하나로 두 사람의 이득을 모두 적습니다.

규칙이 대칭이라고 해서 모든 균형에서 두 사람이 같은 전략을 쓰는 것은 아닙니다. (4)의 게임에서는 서로 다른 것을 고르는 $(1, 2)$와 $(2, 1)$이 순수 내시 균형이고, 둘이 같은 순수 전략을 쓰는 균형은 없습니다. (3)이 말하는 것은 확률까지 허락하면 두 사람이 같은 혼합 전략을 쓰는 균형이 적어도 하나 있다는 것입니다.

내시의 존재 정리는 균형이 있다는 것만 말하므로, 거기서 얻은 균형 $(y, x)$에서 $y = x$라는 보장이 없습니다. 그래서 두 사람의 확률을 따로 움직이지 않고, 두 사람이 늘 같은 $x$를 쓴다고 보고 $x$ 하나만 움직입니다. $x$를 상대로 $x$보다 더 얻는 순수 전략 쪽으로 확률을 옮기는 사상의 고정점이 찾는 $x$입니다.

## 증명

:::idea
(3)은 $\operatorname{Mix}_n$에서 자기 자신으로 가는 사상 하나를 만들어 콤팩트 볼록집합의 브라우어 고정점 정리를 쓴다. 고정점이 (2)의 (c)를 만족한다는 것은 $\langle x, Ax \rangle$가 $(Ax)_k$들의 가중평균이라는 데서 나온다. (5)는 자리를 바꾼 균형과 영합 게임의 균형을 맞바꾸는 성질을 함께 쓴다.
:::

:::hint
$g_k(x) = \max\{0, (Ax)_k - \langle x, Ax \rangle\}$로 두고 확률 $x_k$에 $g_k(x)$를 더한 뒤 합으로 나누어 보세요.
:::

:::hint
(5)의 (i)에서 $(y, x)$와 $(x, y)$가 모두 균형입니다. 영합 게임에서 두 균형의 전략을 섞으면 무엇이 됩니까?
:::

:::proof
**(1).** $u_1$의 식은 게임의 혼합 확장의 (7)이다. 그 (7)과 행렬 게임의 (2), $(A^T)^T = A$에 의해
$$
\begin{aligned}
u_2(y, x) &= \langle y, A^T x \rangle = \langle Ay, x \rangle \\
&= \langle x, Ay \rangle = u_1(x, y)
\end{aligned}
$$
이다. $(y, x)$가 혼합 내시 균형이라는 것은 모든 $w \in \operatorname{Mix}_n$에서 $u_1(w, x) \le u_1(y, x)$이고 $u_2(y, w) \le u_2(y, x)$라는 것이다. 이것은 모든 $w$에서 $\langle w, Ax \rangle \le \langle y, Ax \rangle$이고 $\langle w, Ay \rangle \le \langle x, Ay \rangle$라는 말이고, $x$와 $y$를 맞바꾸어도 같은 조건이다.

**(2).** (1)의 증명의 끝 조건에서 $y = x$로 두면 (a)와 (b)가 같은 말이다. $w = e_k$로 두면 $\langle e_k, Ax \rangle = (Ax)_k$이므로 (b)에서 (c)가 나온다. $M = \max\{(Ax)_1, \dots, (Ax)_n\}$이라 하자. 행렬 게임의 (3)의 (i)에 의해 모든 $w \in \operatorname{Mix}_n$에서 $\langle w, Ax \rangle \le M$이고, $\langle x, Ax \rangle = M$인 것은 정확히 (d)일 때이다. (c)이면 $M \le \langle x, Ax \rangle \le M$이므로 (d)이고, (d)이면 $\langle w, Ax \rangle \le M = \langle x, Ax \rangle$이므로 (b)이다.

**(3).** *사상.* $k \in \{1, \dots, n\}$과 $z \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
g_k(z) &= \max\{0,\ (Az)_k - \langle z, Az \rangle\}, \\
D(z) &= 1 + \sum_{j=1}^{n} g_j(z)
\end{aligned}
$$
로 두자. $g_k(z) \ge 0$이고 $D(z) \ge 1$이다. $k$번째 값이 $D(z)^{-1}(z_k + g_k(z))$인 $\mathbb{R}^n$의 원소를 $f(z)$라 하자. $z \in \operatorname{Mix}_n$이면 $f(z)$의 값은 $0$ 이상이고 그 합은 $D(z)^{-1}\bigl(1 + \sum_{k=1}^{n} g_k(z)\bigr) = 1$이므로 $f(z) \in \operatorname{Mix}_n$이다.

*연속.* $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 위상을, $\operatorname{Mix}_n$에는 [[subspace-topology|부분공간 위상]]을 준다. $z$를 $z_k$로 보내는 함수는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 연속이고, $(Az)_k$와 $\langle z, Az \rangle$는 $z_1, \dots, z_n$과 상수의 곱과 합을 유한 번 되풀이한 것이므로 그 (2)에 의해 $z$의 연속함수이다. [[absolute-value|절댓값]]의 정의에 의해 모든 실수 $t$에서 $\max\{0, t\} = \frac{1}{2}(t + |t|)$이므로, [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)과 [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3)에 의해 $t$를 $\max\{0, t\}$로 보내는 함수는 연속이다. [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $g_k$는 연속이고, $D$도 연속이다. $T = \{t \in \mathbb{R} : 1 \le t\}$ 위에서 $t$를 $t^{-1}$로 보내는 함수도 같은 두 항목의 (3)에 의해 연속이고, [[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)에 의해 $D : \mathbb{R}^n \to T$가 연속이므로, 합성인 $D^{-1}$은 연속이다. 따라서 $f$의 성분은 모두 연속이고, ℝᵐ 값 함수의 연속의 (1)에 의해 $f : \mathbb{R}^n \to \mathbb{R}^n$은 연속이다. 부분공간 위상과 연속의 (2)와 (3)의 (i)에 의해 $f$를 제한한 함수 $\operatorname{Mix}_n \to \operatorname{Mix}_n$은 연속이다.

*고정점.* [[brouwer-for-compact-convex-sets|콤팩트 볼록집합의 브라우어 고정점 정리]]의 (2)의 (ii)와 (i)에 의해 $f(x) = x$인 $x \in \operatorname{Mix}_n$이 있다. $L = \langle x, Ax \rangle = u_1(x, x)$로 두자. 게임의 혼합 확장의 (5)의 (iii)에 의해 $x_k > 0$이고 $(Ax)_k = u_1(e_k, x) \le L$인 $k$가 있다. 이 $k$에서 $g_k(x) = 0$이므로 $x_k = D(x)^{-1}x_k$이고, $x_k \ne 0$이므로 $D(x) = 1$이다. 곧 $g_1(x), \dots, g_n(x)$의 합이 $0$이고, 모두 $0$ 이상이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (1)의 (iii)과 (5)의 (iii)에 의해 모두 $0$이다. 따라서 모든 $j$에서 $(Ax)_j - L \le g_j(x) = 0$이고, 이것이 (2)의 (c)이다.

**(4).** $x \in \operatorname{Mix}_2$이면
$$
\begin{aligned}
&(Ax)_1 - (Ax)_2 \\
&\quad = (a_{1,1} - a_{2,1})x_1 + (a_{1,2} - a_{2,2})x_2 \\
&\quad = \beta x_2 - \alpha x_1
\end{aligned}
$$
이다. $x_2 = 0$이면 $x_1 = 1$이고 이 수는 $-\alpha < 0$이므로 (2)의 (d)가 $k = 1$에서 깨진다. $x_1 = 0$이면 $x_2 = 1$이고 이 수는 $\beta > 0$이므로 $k = 2$에서 깨진다. $x_1 > 0$이고 $x_2 > 0$이면 (2)의 (d)는 $(Ax)_1 = (Ax)_2$, 곧 $\alpha x_1 = \beta x_2$라는 말이고, $x_1 + x_2 = 1$과 함께 적힌 $x$ 하나를 정한다. $\alpha, \beta > 0$이므로 이 $x$의 두 값은 양수이다.

순수 내시 균형을 보자. $(1, 1)$과 $(2, 2)$에서는 사람 $1$이 전략을 바꾸면 이득이 각각 $\alpha$, $\beta$만큼 커지므로 순수 내시 균형이 아니다. $(1, 2)$에서 사람 $1$이 바꾸면 $a_{1,2}$에서 $a_{2,2}$로, 사람 $2$가 바꾸면 $u_2(1, 2) = a_{2,1}$에서 $u_2(1, 1) = a_{1,1}$로 이득이 작아지므로 $(1, 2)$는 순수 내시 균형이다. $(2, 1)$은 (1)과 혼합 내시 균형과 그 판정의 (4)에 의해 그렇다.

**(5).** (i) $A^T = -A$이므로 전략형 게임의 (4)의 (ii)에 의해 두 사람 영합 게임이다. 행렬 게임의 (2)에 의해 모든 $x, y \in \operatorname{Mix}_n$에서 $\langle y, Ax \rangle = \langle A^T y, x \rangle = -\langle x, Ay \rangle$이고, $y = x$로 두면 $\langle x, Ax \rangle = 0$이다.

$Ay \le 0$이고 $Ax \le 0$이라 하자. 행렬 게임의 (4)의 (i)에 의해 모든 $w \in \operatorname{Mix}_n$에서 $\langle w, Ax \rangle \le 0$이고 $\langle w, Ay \rangle \le 0$이다. 특히 $\langle y, Ax \rangle \le 0$이고 $\langle y, Ax \rangle = -\langle x, Ay \rangle \ge 0$이므로 $\langle y, Ax \rangle = 0 = \langle x, Ay \rangle$이다. 따라서 (1)의 증명에 적은 조건이 성립해 $(y, x)$는 혼합 내시 균형이고, 이득은 모두 $0$이다.

거꾸로 $(y, x)$가 혼합 내시 균형이라 하자. (1)에 의해 $(x, y)$도 혼합 내시 균형이다. 게임의 혼합 확장의 (7)에 의해 혼합 확장은 두 사람 영합 게임이고, 이 두 프로필은 그 순수 내시 균형이므로, [[pure-nash-equilibrium|최적 대응과 순수 내시 균형]]의 (6)의 (i)을 혼합 확장에 쓰면 $(y, y)$와 $(x, x)$도 혼합 내시 균형이다. $\langle x, Ax \rangle = 0 = \langle y, Ay \rangle$이므로 (2)의 (c)에 의해 $Ax \le 0$이고 $Ay \le 0$이다.

(ii) $\langle x, Ax \rangle = 0$이므로 (2)의 (c)에 의해 $(x, x)$가 혼합 내시 균형인 것은 정확히 $Ax \le 0$일 때이다. 최적 전략과 안장점의 (8)의 (iii)에 의해 이것은 $x$가 행 쪽의 최적 전략이라는 말이고, 열 쪽의 최적 전략이라는 말이기도 하다.
:::

## 예시와 반례

:::example[매와 비둘기]
$0 < v < c$인 실수로
$$
A = \begin{pmatrix} \frac{1}{2}(v - c) & v \\ 0 & \frac{1}{2}v \end{pmatrix}
$$
라 합시다. 크기가 $v$인 먹이를 두고 둘이 만나, 전략 $1$("매")끼리는 다쳐서 비용 $c$를 나누어 치르고, 전략 $2$("비둘기")끼리는 먹이를 나누며, 매가 비둘기를 만나면 모두 가진다고 읽을 수 있습니다. $\alpha = \frac{1}{2}(c - v) > 0$, $\beta = \frac{1}{2}v > 0$이므로 (4)에 의해 대칭인 혼합 내시 균형은 $x = \bigl(\frac{v}{c},\ 1 - \frac{v}{c}\bigr)$일 때 하나뿐입니다. $v = 2$, $c = 6$이면 $x = \bigl(\frac{1}{3}, \frac{2}{3}\bigr)$이고 $Ax = \bigl(\frac{2}{3}, \frac{2}{3}\bigr)$입니다.
:::

:::example[대칭인 균형이 여럿인 게임]
$A = \begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$이면 $Ae_1 = (2, 0)$, $Ae_2 = (0, 1)$이므로 $(e_1, e_1)$과 $(e_2, e_2)$가 대칭인 혼합 내시 균형입니다. $x = \bigl(\frac{1}{3}, \frac{2}{3}\bigr)$이면 $Ax = \bigl(\frac{2}{3}, \frac{2}{3}\bigr)$이므로 $(x, x)$도 그렇습니다. 이득은 차례로 $2$, $1$, $\frac{2}{3}$입니다.
:::

:::example[성분이 모두 같을 때와 $n = 1$일 때]
$A$의 성분이 모두 같으면 모든 $x \in \operatorname{Mix}_n$에서 $(Ax)_1 = \cdots = (Ax)_n$이므로 (2)의 (d)에 의해 모든 $(x, x)$가 혼합 내시 균형입니다. $n = 1$이면 $\operatorname{Mix}_1 = \{e_1\}$이므로 $(e_1, e_1)$ 하나입니다.
:::

:::counterexample[두 사람의 전략이 다른 균형]
대칭 게임의 혼합 내시 균형이 모두 대칭인 것은 아닙니다. $v = 2$, $c = 6$인 매와 비둘기에서 (4)에 의해 $(1, 2)$는 순수 내시 균형이고, $(e_1, e_2)$는 혼합 내시 균형이지만 두 사람의 전략이 다릅니다. 이득도 $u_1(1, 2) = 2$, $u_2(1, 2) = 0$으로 다릅니다.
:::

## 확인 질문

:::check[전략의 이름을 한 사람 쪽에서만 바꾸면 두 사람 대칭 게임이 아니게 될 수 있습니까?]
그렇습니다. 예컨대 매와 비둘기에서 사람 $2$의 전략 $1$과 $2$의 이름만 맞바꾸면 두 행렬의 열이 바뀝니다. $v = 2$, $c = 6$이면 $A$는 $\begin{pmatrix} 2 & -2 \\ 1 & 0 \end{pmatrix}$, $A^T$는 $\begin{pmatrix} 0 & -2 \\ 1 & 2 \end{pmatrix}$가 되는데, 뒤의 것은 앞의 것의 전치행렬이 아닙니다. 이 항목의 정의는 두 사람의 전략에 같은 이름표가 붙어 있다는 것까지 요구합니다.
:::

:::check[(5)에서 $A^T = -A$이면 $(y, x)$가 혼합 내시 균형일 때 $y = x$입니까?]
아닐 수 있습니다. 조건은 $Ay \le 0$과 $Ax \le 0$으로 나뉘어 있어 $y$와 $x$를 따로 고를 수 있습니다. $A$가 영행렬이면 모든 $(y, x)$가 혼합 내시 균형입니다.
:::
