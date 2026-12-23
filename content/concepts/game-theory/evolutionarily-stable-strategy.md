---
title: 진화적으로 안정한 전략
title_en: Evolutionarily Stable Strategies
aliases: [진화적 안정 전략, ESS, evolutionarily stable strategy, evolutionary stable strategy]
kind: definition
field: game-theory
msc: ["91A05", "91A22"]
level: undergrad
summary: 두 사람 대칭 게임의 혼합 전략 x 가 진화적으로 안정하다는 것은, x 와 다른 혼합 전략이 저마다 x 를 상대로 덜 얻거나, 같이 얻더라도 자기 자신을 상대로는 x 보다 덜 얻는다는 것이다. 대칭인 혼합 내시 균형보다 강한 조건이고, 그런 전략은 유한 개이며, 조금 섞는 비율의 한계를 모든 상대에게 한꺼번에 잡을 수 있다.
requires: [symmetric-game-equilibrium, mixed-nash-equilibrium-criterion, bimatrix-game, matrix-game, entropy-of-a-finite-distribution, matrix, matrix-vector-product, standard-basis, standard-inner-product, sum-over-a-finite-set, maximum-of-finite-set, absolute-value, order-properties-of-reals, finite-set, subset-of-finite-set, number-of-functions, injective-surjective-bijective, continuous-map, continuity-of-maps-into-rn, euclidean-metric-on-rn, open-and-closed-sets-of-reals, closed-set, closed-subset-of-compact, extreme-value-theorem-for-compact-spaces, subspace-and-continuity]
sources:
  - ref: conitzer-evolutionarily-stable
    loc: "1 Introduction, Definition 1 과 그 뒤의 문단, p.2"
    checked: original
    note: "출처는 대칭인 내시 균형이라는 조건과, 이득이 같은 다른 전략에 대한 조건의 둘로 정의한다. 이 항목은 다른 전략 y 마다 (가)이거나 (나)라는 한 문장으로 적었고, (2)의 (i)에 의해 두 꼴은 같은 정의이다. 작은 무리가 섞여 들어온다는 읽기도 출처에 있다."
  - ref: conitzer-evolutionarily-stable
    loc: "5 Hardness without Restricted Support, Lemma 2 (No duplicates in ESS)와 그 증명, p.9"
    checked: original
    note: "(6)의 (ii)가 이것이다. 두 전략 사이에서 확률을 옮겨 견주는 방법도 같다."
  - ref: knight-game-theory-course
    loc: "Chapter 12 - Nash equilibrium and Evolutionary stable strategies, Theorem relating an evolutionary stable strategy to the Nash equilibrium of the associated game 과 그 증명, Content/Chapter_12_Nash_equilibrium_and_Evolutionary_stable_strategies.md:108–139"
    checked: original
    note: "(1)이 이 정리의 내용이고, 부등식의 두 쪽을 ε 의 일차식으로 전개하는 방법도 같다. 출처의 증명은 작은 ε 을 식으로 적지 않고, (1)의 증명은 ε_y 를 식으로 적었다."
  - ref: knight-game-theory-course
    loc: "Chapter 11 - Population Games and Evolutionary stable strategies, Definition of an evolutionary stable strategy, Content/Chapter_11_Population_Games_and_Evolutionary_stable_strategies.md:112–139"
    checked: original
    note: "출처의 정의는 모든 다른 전략에 통하는 하나의 한계를 요구한다. 12장의 정리의 증명은 전략을 하나 정해 두고 작은 ε 을 잡는다. 하나의 한계를 잡을 수 있다는 것이 (4)이고, 그 증명은 이 항목이 썼다."
  - ref: knight-game-theory-class-site
    loc: "Replicator Dynamics: worked solutions, Question 2 (b)(iv), src/solutions/replicator-dynamics.md:132–150"
    checked: original
    note: "예시 '진화적으로 안정한 전략이 둘인 게임' 과 같은 발상이다. 출처는 대각성분이 같은 2 × 2 행렬에서 두 순수 전략은 진화적으로 안정하고 반씩 섞은 것은 아님을 계산한다."
  - ref: knight-game-theory-course
    loc: "Homework 4, Homework/Homework_4.md:9–21, Homework/Solution_4.md:9–60"
    checked: original
    note: "1번은 2 × 2 표 둘에서 진화적으로 안정한 전략을 찾는 문제이다. 둘째 표는 대각성분이 모두 1 이고 나머지가 0 이며, 풀이는 두 순수 전략이 진화적으로 안정하고 반씩 섞은 것은 아님을 보인다. 예시 '진화적으로 안정한 전략이 둘인 게임' 이 대각성분을 다르게 한 같은 종류의 표이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$이 자연수이고 $A$가 $n \times n$ [[matrix|행렬]], 그 $(j, k)$ 성분이 $a_{j,k}$라 하자. $A$가 정하는 두 사람 대칭 게임과 대칭인 혼합 내시 균형은 [[symmetric-game-equilibrium|두 사람 대칭 게임의 균형]]의 것이다. 이 게임에서 사람 $1$이 $y \in \operatorname{Mix}_n$을, 사람 $2$가 $x \in \operatorname{Mix}_n$을 쓸 때 사람 $1$의 이득은 $\langle y, Ax \rangle$이다. $\operatorname{Mix}_n$은 [[matrix-game|행렬 게임]], $\operatorname{br}_A(x)$는 [[bimatrix-game|두 행렬로 적은 게임의 균형 판정]], $\operatorname{supp}$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이고, $e_1, \dots, e_n$은 [[standard-basis|표준기저]]이다.

**진화적으로 안정한 전략.** $x \in \operatorname{Mix}_n$이 $A$가 정하는 두 사람 대칭 게임의 **진화적으로 안정한 전략**(evolutionarily stable strategy)인 것은 정확히 $y \ne x$인 모든 $y \in \operatorname{Mix}_n$에서 다음 둘 가운데 하나가 성립할 때이다.

- (가) $\langle y, Ax \rangle < \langle x, Ax \rangle$
- (나) $\langle y, Ax \rangle = \langle x, Ax \rangle$이고 $\langle y, Ay \rangle < \langle x, Ay \rangle$

이때 $x$가 **진화적으로 안정하다**고도 한다. 낱말 "안정"만 따로 쓰지 않는다. 미분방정식의 평형점에 대한 안정과는 다른 말이다.

다음이 성립한다. $x \in \operatorname{Mix}_n$이다.

1. (조금 섞였을 때의 이득) $y \in \operatorname{Mix}_n$이고 $y \ne x$라 하자. (가)나 (나)가 성립하는 것은 정확히 다음을 만족하는 실수 $0 < \varepsilon_y \le 1$이 있을 때이다. $0 < \varepsilon < \varepsilon_y$인 모든 $\varepsilon$에서 $w = (1 - \varepsilon)x + \varepsilon y$로 두면
   $$
   \langle y, Aw \rangle < \langle x, Aw \rangle
   $$
   이다.
2. (대칭인 혼합 내시 균형과의 관계)
   - (i) $x$가 진화적으로 안정하면 $(x, x)$는 대칭인 혼합 내시 균형이다.
   - (ii) $y \ne x$인 모든 $y \in \operatorname{Mix}_n$에서 (가)가 성립하는 것은 정확히 $x = e_k$이고 $k$가 아닌 모든 $j$에서 $a_{j,k} < a_{k,k}$인 $k$가 있을 때이다. 따라서 그런 $k$에서 $e_k$는 진화적으로 안정하다.
3. (지지집합과 개수)
   - (i) $x$가 진화적으로 안정하고, $z \in \operatorname{Mix}_n$에서 $(z, z)$가 혼합 내시 균형이며 $\operatorname{supp} z \subseteq \operatorname{br}_A(x)$이면 $z = x$이다.
   - (ii) $x$와 $z$가 서로 다른 진화적으로 안정한 전략이면 $\operatorname{supp} x$와 $\operatorname{supp} z$는 어느 쪽도 다른 쪽을 품지 않는다. 따라서 진화적으로 안정한 전략은 유한 개이고 많아야 $2^n - 1$개이다.
   - (iii) $x$가 진화적으로 안정하고 $x_1, \dots, x_n$이 모두 양수이면 $(x, x)$는 하나뿐인 대칭인 혼합 내시 균형이고, $x$는 하나뿐인 진화적으로 안정한 전략이다.
4. (모두에게 통하는 한계) $x$가 진화적으로 안정한 것은 정확히 다음을 만족하는 실수 $0 < \varepsilon_0 \le 1$이 있을 때이다. $y \ne x$인 모든 $y \in \operatorname{Mix}_n$과 $0 < \varepsilon < \varepsilon_0$인 모든 $\varepsilon$에서 $w = (1 - \varepsilon)x + \varepsilon y$로 두면 $\langle y, Aw \rangle < \langle x, Aw \rangle$이다.
5. (행렬 바꾸기) $\lambda > 0$이 실수이고 $c \in \mathbb{R}^n$이며 $A'$이 $(j, k)$ 성분이 $\lambda a_{j,k} + c_k$인 $n \times n$ 행렬이라 하자. $A'$이 정하는 두 사람 대칭 게임과 $A$가 정하는 두 사람 대칭 게임은 진화적으로 안정한 전략이 같다.
6. (작은 경우와 같은 행)
   - (i) $n = 1$이면 $\operatorname{Mix}_1$의 하나뿐인 원소 $e_1$은 진화적으로 안정하다.
   - (ii) $j \ne k$이고 $A$의 $j$번째 행과 $k$번째 행이 같으면, 진화적으로 안정한 모든 $x$에서 $x_j = x_k = 0$이다. 따라서 $n \ge 2$이고 $A$의 모든 행이 같으면, 특히 $A$의 성분이 모두 같으면, 진화적으로 안정한 전략이 없다.
:::

:::english
Let $n$ be a natural number and let $A$ be an $n \times n$ matrix with $(j, k)$ entry $a_{j,k}$. The symmetric two-player game given by $A$ and symmetric mixed Nash equilibria are those of the entry on equilibria of symmetric two-player games. When player $1$ uses $y \in \operatorname{Mix}_n$ and player $2$ uses $x \in \operatorname{Mix}_n$ in this game, the payoff of player $1$ is $\langle y, Ax \rangle$. $\operatorname{Mix}_n$ is that of the entry on matrix games, $\operatorname{br}_A(x)$ that of the entry on the equilibrium criterion for games written with two matrices, $\operatorname{supp}$ that of the entry on the entropy of a finite distribution, and $e_1, \dots, e_n$ is the standard basis.

**Evolutionarily stable strategies.** An element $x \in \operatorname{Mix}_n$ is an **evolutionarily stable strategy** of the symmetric two-player game given by $A$ exactly when, for every $y \in \operatorname{Mix}_n$ with $y \ne x$, one of the following two holds.

- (가) $\langle y, Ax \rangle < \langle x, Ax \rangle$
- (나) $\langle y, Ax \rangle = \langle x, Ax \rangle$ and $\langle y, Ay \rangle < \langle x, Ay \rangle$

In this case we also say that $x$ **is evolutionarily stable**. We do not use the word "stable" alone. The notion is different from the stability of an equilibrium point of a differential equation.

The following hold. Here $x \in \operatorname{Mix}_n$.

1. (Payoffs after a small admixture) Let $y \in \operatorname{Mix}_n$ and $y \ne x$. One of (가), (나) holds exactly when there is a real number $0 < \varepsilon_y \le 1$ with the following property. For every $\varepsilon$ with $0 < \varepsilon < \varepsilon_y$, putting $w = (1 - \varepsilon)x + \varepsilon y$, we have
   $$
   \langle y, Aw \rangle < \langle x, Aw \rangle.
   $$
2. (Relation to symmetric mixed Nash equilibria)
   - (i) If $x$ is evolutionarily stable, then $(x, x)$ is a symmetric mixed Nash equilibrium.
   - (ii) (가) holds for every $y \in \operatorname{Mix}_n$ with $y \ne x$ exactly when there is a $k$ such that $x = e_k$ and $a_{j,k} < a_{k,k}$ for every $j$ other than $k$. Hence $e_k$ is evolutionarily stable for such $k$.
3. (Supports and the number of such strategies)
   - (i) If $x$ is evolutionarily stable, $z \in \operatorname{Mix}_n$, $(z, z)$ is a mixed Nash equilibrium and $\operatorname{supp} z \subseteq \operatorname{br}_A(x)$, then $z = x$.
   - (ii) If $x$ and $z$ are distinct evolutionarily stable strategies, then neither of $\operatorname{supp} x$ and $\operatorname{supp} z$ contains the other. Hence the number of evolutionarily stable strategies is finite and at most $2^n - 1$.
   - (iii) If $x$ is evolutionarily stable and $x_1, \dots, x_n$ are all positive, then $(x, x)$ is the only symmetric mixed Nash equilibrium, and $x$ is the only evolutionarily stable strategy.
4. (A bound that works for all) $x$ is evolutionarily stable exactly when there is a real number $0 < \varepsilon_0 \le 1$ with the following property. For every $y \in \operatorname{Mix}_n$ with $y \ne x$ and every $\varepsilon$ with $0 < \varepsilon < \varepsilon_0$, putting $w = (1 - \varepsilon)x + \varepsilon y$, we have $\langle y, Aw \rangle < \langle x, Aw \rangle$.
5. (Changing the matrix) Let $\lambda > 0$ be a real number, let $c \in \mathbb{R}^n$, and let $A'$ be the $n \times n$ matrix with $(j, k)$ entry $\lambda a_{j,k} + c_k$. The symmetric two-player games given by $A'$ and by $A$ have the same evolutionarily stable strategies.
6. (Small cases and equal rows)
   - (i) If $n = 1$, the only element $e_1$ of $\operatorname{Mix}_1$ is evolutionarily stable.
   - (ii) If $j \ne k$ and the $j$th and $k$th rows of $A$ are equal, then $x_j = x_k = 0$ for every evolutionarily stable $x$. Hence if $n \ge 2$ and all rows of $A$ are equal, in particular if all entries of $A$ are equal, there is no evolutionarily stable strategy.
:::

## 직관

$(x, x)$가 대칭인 혼합 내시 균형이라는 것은 상대가 $x$를 쓸 때 $x$보다 더 얻는 전략이 없다는 말입니다. 똑같이 얻는 전략은 있을 수 있습니다. 두 순수 전략 이상을 섞는 균형에서는 섞이는 순수 전략이 모두 $x$와 똑같이 얻습니다. 진화적으로 안정하다는 조건은 그런 동점을 한 번 더 가립니다. $x$를 상대로 동점인 $y$가 있으면, 이번에는 $y$를 상대로 놓고 $x$와 $y$를 견주어 $x$가 이겨야 합니다.

왜 하필 $y$를 상대로 견줄까요? (1)이 답입니다. 거의 모두가 $x$를 쓰고 비율 $\varepsilon$만큼만 $y$를 쓰는 큰 무리를 상상하고, 무리에서 아무나 만난다고 합시다. 만나는 상대의 전략은 평균하면 $w = (1 - \varepsilon)x + \varepsilon y$입니다. $x$를 쓰는 쪽과 $y$를 쓰는 쪽의 이득의 차는
$$
\begin{aligned}
&(1 - \varepsilon)\langle x - y, Ax \rangle \\
&\quad + \varepsilon\langle x - y, Ay \rangle
\end{aligned}
$$
입니다. $\varepsilon$이 작으면 첫 항이 부호를 정하고, 첫 항이 $0$이면 둘째 항이 정합니다. (가)와 (나)는 이 차가 작은 $\varepsilon$에서 양수라는 말을 나누어 적은 것입니다. 이것은 부등식을 이렇게 읽을 수 있다는 것이고, 실제의 어떤 무리가 이렇게 움직인다는 말은 아닙니다.

(1)의 한계 $\varepsilon_y$는 $y$마다 다를 수 있습니다. $y$는 무한히 많으므로 그 한계들이 $0$에 얼마든지 가까워질지도 모릅니다. (4)는 그런 일이 없다고 말합니다. $y$가 $x$에 가까우면 섞여 들어온 변화도 작아서 한계가 오히려 느슨해집니다. 그래서 $x$에서 떨어져 있는 $y$들만 살피면 되고, 그것들은 콤팩트 집합을 이룹니다.

## 증명

$x \in \operatorname{Mix}_n$을 하나 정하고, $y \in \operatorname{Mix}_n$에 대하여
$$
\begin{aligned}
f(y) &= \langle x - y, Ax \rangle, \\
g(y) &= \langle x - y, Ay \rangle
\end{aligned}
$$
로 쓰자. (가)는 $f(y) > 0$이라는 말이고 (나)는 $f(y) = 0$이고 $g(y) > 0$이라는 말이다. $\varepsilon$이 실수이고 $w = (1 - \varepsilon)x + \varepsilon y$이면
$$
\begin{aligned}
&\langle x, Aw \rangle - \langle y, Aw \rangle \\
&\quad = (1 - \varepsilon)f(y) + \varepsilon g(y) \\
&\quad = f(y) + \varepsilon\bigl(g(y) - f(y)\bigr)
\end{aligned}
$$
이다. 이 식을 (∗)라 하자.

**(1)의 증명.** $f = f(y)$, $g = g(y)$로 줄여 쓴다.

(가)가 성립하면 $f > 0$이다. $\varepsilon_y = \frac{f}{f + |g - f|}$로 두면 $0 < \varepsilon_y \le 1$이다. $0 < \varepsilon < \varepsilon_y$이면 $\varepsilon|g - f| \le \varepsilon(f + |g - f|) < f$이므로 (∗)는 $f - \varepsilon|g - f| > 0$ 이상이다. (나)가 성립하면 (∗)는 $\varepsilon g > 0$이므로 $\varepsilon_y = 1$로 두면 된다.

거꾸로 적힌 $\varepsilon_y$가 있다고 하자. $f < 0$이면 $\varepsilon_y$와 $\frac{-f}{-f + |g - f|}$ 가운데 작은 것보다 작은 양수 $\varepsilon$에서, 같은 계산으로 $\varepsilon|g - f| < -f$이고 (∗)는 $f + \varepsilon|g - f| < 0$ 이하이다. 이것은 $\varepsilon_y$의 성질과 어긋난다. 따라서 $f \ge 0$이다. $f > 0$이면 (가)이다. $f = 0$이면 (∗)는 $\varepsilon g$이고 $0 < \varepsilon < \varepsilon_y$에서 양수이므로 $g > 0$이고 (나)이다.

**(2)의 증명.** (i) $y \ne x$이면 (가)이든 (나)이든 $\langle y, Ax \rangle \le \langle x, Ax \rangle$이고, $y = x$이면 등호이다. 이것은 두 사람 대칭 게임의 균형의 (2)의 (b)이다.

(ii) $y \ne x$인 모든 $y$에서 (가)가 성립한다고 하자. 그러면 $x$는 진화적으로 안정하므로 (i)에 의해 $(x, x)$는 혼합 내시 균형이다. $k \in \operatorname{supp} x$이면 두 사람 대칭 게임의 균형의 (2)의 (c), (d)에 의해 $\langle e_k, Ax \rangle = (Ax)_k = \langle x, Ax \rangle$이다. 곧 $y = e_k$에서 (가)가 성립하지 않으므로 $x = e_k$이다. $j \ne k$이면 $y = e_j$에서의 (가)가 $a_{j,k} < a_{k,k}$이다.

거꾸로 $x = e_k$이고 $k$가 아닌 모든 $j$에서 $a_{j,k} < a_{k,k}$라 하자. $y \in \operatorname{Mix}_n$이고 $y \ne e_k$이면 $j \ne k$이고 $y_j > 0$인 $j$가 있다. $y$의 성분의 합이 $1$이므로
$$
\begin{aligned}
&\langle e_k, Ae_k \rangle - \langle y, Ae_k \rangle \\
&\quad = \sum_{j=1}^{n} y_j(a_{k,k} - a_{j,k}) > 0
\end{aligned}
$$
이고, 이것이 (가)이다.

**(3)의 증명.** (i) $z \ne x$라 하자. (2)의 (i)과 두 사람 대칭 게임의 균형의 (2)의 (d)에 의해 $\operatorname{supp} x \subseteq \operatorname{br}_A(x)$이다. $\operatorname{supp} z \subseteq \operatorname{br}_A(x)$이므로 행렬 게임의 (3)의 (i)에 의해 $\langle z, Ax \rangle$와 $\langle x, Ax \rangle$는 모두 $Ax$의 가장 큰 성분과 같다. 그래서 $y = z$에서 (가)는 성립하지 않고 (나)가 성립한다. 곧 $\langle z, Az \rangle < \langle x, Az \rangle$이다. 그런데 $(z, z)$는 혼합 내시 균형이므로 두 사람 대칭 게임의 균형의 (2)의 (b)에 의해 $\langle x, Az \rangle \le \langle z, Az \rangle$이다. 모순이다.

(ii) $\operatorname{supp} z \subseteq \operatorname{supp} x$이면 $\operatorname{supp} z \subseteq \operatorname{br}_A(x)$이고, (2)의 (i)에 의해 $(z, z)$는 혼합 내시 균형이므로 (i)에 의해 $z = x$이다. $x$와 $z$를 맞바꾸어도 같다. 따라서 진화적으로 안정한 전략을 그 지지집합으로 보내는 함수는 단사이고, 그 값은 $\{1, \dots, n\}$의 공집합이 아닌 부분집합이다. 이런 부분집합은 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)에 의해 $2^n - 1$개이다. 유한집합으로 가는 단사함수가 있으므로 진화적으로 안정한 전략 전체의 집합도 유한집합이고 원소가 많아야 $2^n - 1$개이다([[subset-of-finite-set]]).

(iii) $\operatorname{supp} x \subseteq \operatorname{br}_A(x)$이므로 $\operatorname{br}_A(x) = \{1, \dots, n\}$이다. 그래서 $(z, z)$가 혼합 내시 균형이면 (i)에 의해 $z = x$이다. (2)의 (i)에 의해 진화적으로 안정한 전략도 $x$뿐이다.

**(4)의 증명.** 적힌 $\varepsilon_0$이 있으면 모든 $y \ne x$에서 $\varepsilon_y = \varepsilon_0$으로 (1)의 조건이 성립하므로 $x$는 진화적으로 안정하다. 이제 $x$가 진화적으로 안정하다고 하자.

*살필 집합.*
$$
\begin{aligned}
Z = \{z \in \operatorname{Mix}_n : {} &z_k = 0\text{인} \\
&k \in \operatorname{supp} x\text{가 있다}\}
\end{aligned}
$$
로 두자. $x \notin Z$이다. $n = 1$이면 $Z = \emptyset$이다. $Z$의 원소 $z$에서는 $f(z) \ge 0$이고, $f(z) = 0$이면 $g(z) > 0$이다.

*$g(z) \le 0$인 곳에서의 아래 어림.* $Z_1 = \{z \in Z : g(z) \le 0\}$으로 두자. $z \in Z_1$이면 (나)가 성립하지 않으므로 $f(z) > 0$이다. $\mathbb{R}^n$에 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 위상을 준다. $f$와 $g$의 식은 $\mathbb{R}^n$의 모든 점에서 뜻이 있고 좌표와 상수의 곱과 합을 유한 번 되풀이한 것이므로, [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)와 (4)의 (i)에 의해 $\mathbb{R}^n$ 위의 [[continuous-map|연속함수]]이다. $\{t \in \mathbb{R} : 0 < t\}$는 [[open-and-closed-sets-of-reals|실수의 열린집합과 닫힌집합의 예]]의 (1)에 의해 열린집합이므로, $\{z \in \mathbb{R}^n : z_k > 0\}$과 $\{z \in \mathbb{R}^n : g(z) > 0\}$은 열린집합이고 그 여집합은 [[closed-set|닫힌집합]]이다. $\operatorname{Mix}_n$에서 $z_k = 0$과 $z_k \le 0$은 같은 말이므로
$$
\begin{aligned}
Z_1 = \operatorname{Mix}_n &\cap \bigcup_{k \in \operatorname{supp} x} \{z : z_k \le 0\} \\
&\cap \{z : g(z) \le 0\}
\end{aligned}
$$
이다. 닫힌집합의 유한 개의 합집합과 두 닫힌집합의 교집합은 닫힌집합이고(위상공간의 닫힌집합의 (4), (2)), $\operatorname{Mix}_n$은 콤팩트이므로(행렬 게임의 (1)의 (ii)), [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 $Z_1$은 콤팩트이다. $Z_1 \ne \emptyset$이면 [[subspace-and-continuity|부분공간 위상과 연속]]에 의해 $f$를 $Z_1$로 제한한 함수가 연속이고, [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)에 의해 그 최솟값 $M$이 있으며 $M > 0$이다. $Z_1 = \emptyset$이면 $M = 1$로 두자.

*$g - f$의 어림.* $A$의 성분의 절댓값 가운데 가장 큰 것을 $C$라 하자. $u, w \in \operatorname{Mix}_n$이면 행렬 게임의 (2)와 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (iii), (ii), (8)에 의해
$$
\begin{aligned}
|\langle u, Aw \rangle| &\le \sum_{j=1}^{n} \sum_{k=1}^{n} u_j\,|a_{j,k}|\,w_k \\
&\le C
\end{aligned}
$$
이다. $g(z) - f(z)$는 이런 수 넷의 합과 차이므로 모든 $z \in \operatorname{Mix}_n$에서 $|g(z) - f(z)| \le 4C$이다. $\varepsilon_0 = \frac{M}{M + 4C}$로 두면 $0 < \varepsilon_0 \le 1$이다.

*$Z$ 위에서.* $z \in Z$이고 $0 < \eta < \varepsilon_0$이면
$$
(1 - \eta)f(z) + \eta g(z) > 0
$$
이다. 실제로 $z \in Z_1$이면 $\eta \cdot 4C \le \eta(M + 4C) < M$이므로 왼쪽은 $f(z) - \eta|g(z) - f(z)| \ge M - 4C\eta > 0$ 이상이다. $z \notin Z_1$이면 $g(z) > 0$, $f(z) \ge 0$이고 $0 < \eta < 1$이므로 왼쪽은 양수이다.

*모든 $y$로 옮기기.* $y \in \operatorname{Mix}_n$이고 $y \ne x$라 하자. $d = y - x$로 두면 $d \ne 0$이고 성분의 합이 $0$이므로 $d_k < 0$인 $k$가 있다. 그런 $k$에서 $x_k > y_k \ge 0$이고 $-d_k = x_k - y_k \le x_k$이다. $d_k < 0$인 $k$ 전체에서의 $\frac{x_k}{-d_k}$ 가운데 가장 작은 것을 $r$이라 하면 $r \ge 1$이다. $z = x + rd$로 두자. $z$의 성분의 합은 $1$이다. $d_k \ge 0$이면 $z_k \ge x_k \ge 0$이고, $d_k < 0$이면 $r \le \frac{x_k}{-d_k}$이므로 $z_k = x_k + rd_k \ge 0$이다. 또 $r$을 주는 $k$에서 $z_k = 0$이고 $x_k > 0$이다. 따라서 $z \in Z$이다. $t = \frac{1}{r}$로 두면 $0 < t \le 1$이고 $y = (1 - t)x + tz$이다.

$0 < \varepsilon < \varepsilon_0$이고 $w = (1 - \varepsilon)x + \varepsilon y$라 하자. $\eta = \varepsilon t$로 두면 $0 < \eta < \varepsilon_0$이고 $w = (1 - \eta)x + \eta z$이다. $x - y = t(x - z)$이므로 $z$와 $\eta$에서의 (∗)와 앞 단계에 의해
$$
\begin{aligned}
&\langle x, Aw \rangle - \langle y, Aw \rangle \\
&\quad = t\,\langle x - z, Aw \rangle \\
&\quad = t\bigl((1 - \eta)f(z) + \eta g(z)\bigr) \\
&\quad > 0
\end{aligned}
$$
이다.

**(5)의 증명.** $u, w \in \operatorname{Mix}_n$이면 $u$의 성분의 합이 $1$이므로 $\langle u, A'w \rangle = \lambda\langle u, Aw \rangle + \langle c, w \rangle$이다. 따라서 $x, y, w \in \operatorname{Mix}_n$이면
$$
\begin{aligned}
&\langle x, A'w \rangle - \langle y, A'w \rangle \\
&\quad = \lambda\bigl(\langle x, Aw \rangle - \langle y, Aw \rangle\bigr)
\end{aligned}
$$
이다. $w = x$와 $w = y$로 두면 $\lambda > 0$이므로 (가)와 (나)는 $A$에서나 $A'$에서나 같은 말이다.

**(6)의 증명.** (i) $\operatorname{Mix}_1 = \{e_1\}$이므로 $y \ne e_1$인 $y \in \operatorname{Mix}_1$이 없다. (ii) $x_j > 0$이라 하고 $y = x - x_je_j + x_je_k$로 두자. $y \in \operatorname{Mix}_n$이고 $y \ne x$이다. 모든 $w \in \operatorname{Mix}_n$에서 $(Aw)_j = (Aw)_k$이므로 $\langle x - y, Aw \rangle = x_j\bigl((Aw)_j - (Aw)_k\bigr) = 0$이다. $w = x$와 $w = y$로 두면 $f(y) = 0$이고 $g(y) = 0$이므로 (가)도 (나)도 성립하지 않고, $x$는 진화적으로 안정하지 않다. $x_k > 0$일 때도 $j$와 $k$를 맞바꾸면 같다. $n \ge 2$이고 모든 행이 같으면 진화적으로 안정한 $x$의 성분은 모두 $0$이어야 하는데, 합이 $1$이므로 그런 $x$는 없다.

## 예시와 반례

:::example[진화적으로 안정한 전략이 둘인 게임]
$A = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}$이면 $a_{2,1} < a_{1,1}$이고 $a_{1,2} < a_{2,2}$이므로 (2)의 (ii)에 의해 $e_1$과 $e_2$가 진화적으로 안정합니다. $x = \bigl(\frac{1}{4}, \frac{3}{4}\bigr)$이면 $Ax = \bigl(\frac{3}{4}, \frac{3}{4}\bigr)$이므로 $(x, x)$도 대칭인 혼합 내시 균형이지만, $x$는 진화적으로 안정하지 않습니다. $y = e_1$이면 $\langle y, Ax \rangle = \langle x, Ax \rangle$인데 $\langle y, Ay \rangle = 3$이고 $\langle x, Ay \rangle = \frac{3}{4}$입니다.
:::

:::example[동점을 (나)로 가리는 순수 전략]
$A = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$이면 $a_{2,1} = a_{1,1}$이므로 $x = e_1$과 다른 어떤 $y$에서도 (가)가 성립하지 않습니다. $0 < t \le 1$이고 $y = (1 - t, t)$이면 $Ay = (1, 1 - t)$이므로 $\langle e_1, Ay \rangle - \langle y, Ay \rangle = t - t(1 - t) = t^2 > 0$입니다. 그래서 (나)가 성립하고 $e_1$은 진화적으로 안정합니다.
:::

:::example[한계가 상대에 따라 다른 게임]
$A = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$, $x = e_1$이고 $0 < t \le 1$, $y = (1 - t, t)$라 합시다. $f(y) = \langle x - y, Ax \rangle = t$이고 $g(y) = \langle x - y, Ay \rangle = t\bigl((1 - t) - 2t\bigr) = t(1 - 3t)$이므로 두 이득의 차는
$$
\begin{aligned}
(1 - \varepsilon)t + \varepsilon t(1 - 3t) = t(1 - 3t\varepsilon)
\end{aligned}
$$
입니다. 이것이 양수인 것은 정확히 $\varepsilon < \frac{1}{3t}$일 때입니다. 한계는 $t$가 작을수록 느슨하고 $y = e_2$일 때 가장 빡빡합니다. $\varepsilon_0 = \frac{1}{3}$은 모든 $y$에 통합니다.
:::

:::counterexample[대칭인 혼합 내시 균형이지만 진화적으로 안정하지 않은 순수 전략]
$A = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$이면 $Ae_1 = (0, 0)$이므로 $(e_1, e_1)$은 대칭인 혼합 내시 균형입니다. $y = e_2$에서 $\langle y, Ae_1 \rangle = \langle e_1, Ae_1 \rangle = 0$이고 $\langle y, Ay \rangle = 1 > 0 = \langle e_1, Ay \rangle$이므로 (가)도 (나)도 성립하지 않습니다. (2)의 (i)의 역은 성립하지 않습니다.
:::

## 확인 질문

:::check[(나)를 순수 전략 $y$에서만 확인해도 진화적으로 안정하다고 말할 수 있습니까?]
말할 수 없습니다. $A = \begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 5 \\ 0 & 5 & 0 \end{pmatrix}$이고 $x = e_1$이라 합시다. $Ae_1 = 0$이므로 모든 $y$가 $x$를 상대로 동점입니다. $y = e_2$와 $y = e_3$에서는 $\langle x, Ay \rangle = 1 > 0 = \langle y, Ay \rangle$이므로 (나)가 성립합니다. 그러나 $y = \bigl(0, \frac{1}{2}, \frac{1}{2}\bigr)$이면 $Ay = \bigl(1, \frac{5}{2}, \frac{5}{2}\bigr)$이므로 $\langle x, Ay \rangle = 1 < \frac{5}{2} = \langle y, Ay \rangle$입니다. $\langle x, Ax \rangle$와 견주는 (가)와 달리 $\langle y, Ay \rangle$는 $y$의 일차식이 아니어서, 순수 전략에서의 값만으로는 알 수 없습니다.
:::

:::check[(3)의 (iii)의 $x$에서, 이 게임의 혼합 내시 균형은 $(x, x)$ 하나뿐입니까?]
아닐 수 있습니다. (3)의 (iii)은 대칭인 것만 말합니다. $A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이고 $x = \bigl(\frac{1}{2}, \frac{1}{2}\bigr)$이면 $\langle x - y, Ax \rangle = 0$이고, $y = (y_1, y_2)$에서 $\langle x - y, Ay \rangle = \frac{1}{2} - 2y_1y_2 = \frac{1}{2}(y_1 - y_2)^2$입니다. $y \ne x$이면 이것이 양수이므로 $x$는 진화적으로 안정합니다. 그런데 $(e_1, e_2)$와 $(e_2, e_1)$도 혼합 내시 균형입니다.
:::
