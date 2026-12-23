---
title: 게임의 혼합 확장
title_en: Mixed Extension of a Game
aliases: [혼합 확장, 혼합 전략 프로필, 혼합 전략의 이득, 기대 이득, 순수 전략, mixed extension, mixed strategy, mixed strategy profile, expected payoff, pure strategy]
kind: definition
field: game-theory
msc: ["91A10", "91A06"]
level: undergrad
summary: 유한 게임에서 사람마다 자기 전략의 집합 위의 확률 질량 함수를 고르게 하고, 저마다 독립으로 뽑는다고 보아 이득을 기댓값으로 정한 전략형 게임을 만든다. 한 사람의 혼합 전략에 대해 이득이 일차라는 것, 이득이 순수 전략의 이득의 가중평균이라는 것, 이득을 ℝⁿ 위의 연속함수로 적는 방법을 다룬다.
requires: [strategic-form-game, entropy-of-a-finite-distribution, sum-over-a-finite-set, finite-product-of-reals, product-probability-space, discrete-probability-space, expectation, matrix-game, finite-set, number-of-elements-is-unique, image-of-finite-set, maximum-of-finite-set, function, function-composition, cartesian-product, power-set, inverse-function, injective-surjective-bijective, mathematical-induction, real-function-space, standard-basis, matrix, matrix-vector-product, transpose, brouwer-for-compact-convex-sets, continuity-of-maps-into-rn, continuous-map, euclidean-metric-on-rn, order-properties-of-reals]
sources:
  - ref: apt-strategic-games
    loc: "4 Mixed extension, p.11–12"
    checked: original
    note: "혼합 전략을 S_i 위의 probability distribution 으로, 혼합 확장을 전략의 집합이 그런 분포 전체이고 이득이 m(s) · p_i(s) 의 합인 전략형 게임으로 정한다. supp 에 해당하는 support 도 p.11 에 있다. 출처는 순수 전략 s_i 를 그 점에 무게를 모두 둔 혼합 전략과 같은 것으로 보아 S_i 를 혼합 전략의 집합의 부분집합으로 본다. 이 항목은 둘을 나누어 δ_a 로 쓰고, 이득이 같다는 것을 (2)의 (iii)에 진술한다. (3)–(6)과 (8)의 증명은 이 항목이 썼다."
  - ref: bonanno-game-theory
    loc: "5.2절, Definition 5.3, Remark 5.1, p.190, Definition 5.4, p.192; Exercise 5.3 (a), p.207; Exercise 5.14, p.210–211"
    checked: original
    note: "p.190–192 의 예는 두 사람이 독립인 장치를 쓴다고 보아 프로필마다 확률을 곱해 적고 기댓값으로 이득을 구한다. Definition 5.4 의 mixed-strategy extension 이 이 항목의 혼합 확장이다. Remark 5.1 은 순수 전략을 한 전략에 확률을 모두 둔 혼합 전략으로 본다. 예시 '행이 둘이고 열이 셋인 게임의 혼합 이득' 의 계산은 p.191 의 계산이나 Exercise 5.3 (a)와 같은 종류이다. Exercise 5.14 는 두 사람의 고르기가 (E, G) 와 (F, H) 에 확률 1/2 씩으로 묶인 경우에만 최적 대응이 되고 혼합 전략 프로필에 대해서는 되지 않는 전략을 다룬다. 반례 '어느 혼합 전략 프로필에서도 나오지 않는 확률' 의 확률이 그 묶인 확률과 같은 꼴이다."
  - ref: knight-game-theory-course
    loc: "Chapter 2 - Normal Form Games, Definition of a mixed strategy, Content/Chapter_02-Normal_Form_Games.md:116–140"
    checked: original
    note: "혼합 전략과 두 사람 게임에서 기대 이득의 이중 합이 있다. (7)의 식을 성분으로 풀어 쓴 것과 같다. 줄 136–140 은 그 식으로 동전 맞추기의 기대 이득을 셈하고, 예시 '행이 둘이고 열이 셋인 게임의 혼합 이득' 과 같은 종류의 계산이다."
  - ref: von-stengel-two-player-equilibria
    loc: "2 Bimatrix games and the best response condition, p.2–4, (1)"
    checked: original
    note: "두 사람 게임을 행렬 A, B 로 적고 혼합 전략을 성분이 0 이상이고 합이 1 인 벡터로 적는다. 출처는 행 쪽의 전략을 x, 열 쪽의 전략을 y 로 쓴다. (7)은 행렬 게임 항목을 따라 행 쪽을 y, 열 쪽을 x 로 쓴다. p.4 는 사람이 셋 이상이면 이득이 다른 사람들의 확률의 곱을 품어 일차가 아니라고 적는다. (3)의 (ii)의 식이 그 곱을 보여 준다."
  - ref: de-jonge-automated-negotiation
    loc: "5.2.6 Mixed Nash Equilibria, Definition 5.2.4, p.139; p.140"
    checked: original
    note: "혼합 전략을 함수 m 으로 정의하고, 두 사람 게임에서 이득을 이중 합으로 넓힌다. 순수 전략을 확률 1 인 혼합 전략의 특별한 경우로 본다. p.140 은 가위바위보에서 기대 이득을 수로 셈한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[strategic-form-game|전략형 게임]] 가운데 유한 게임 하나를 그 항목의 기호로 쓴다. 곧 사람의 집합은 $I = \{1, \dots, N\}$, 사람 $i$의 전략의 집합은 공집합이 아닌 유한집합 $S_i$, 전략 프로필 전체의 집합은 $S = \operatorname{Seq}(S_1, \dots, S_N)$, 이득 함수는 $u_i : S \to \mathbb{R}$이고, $S_{-i}$, $s_{-i}$, $(a, t)$도 그 항목의 것이다. 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이고 길이 $N$인 실수의 열의 곱은 [[finite-product-of-reals|실수의 유한 곱]]이다. 공집합이 아닌 유한집합 $A$ 위의 확률 질량 함수 전체의 집합 $\operatorname{PM}(A)$와 $\operatorname{supp}$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이다.

**혼합 전략.** $\operatorname{PM}(S_i)$의 원소를 사람 $i$의 **혼합 전략**(mixed strategy)이라 하고, $S_i$의 원소를 이것과 구별해 **순수 전략**(pure strategy)이라 한다. $S_i = \{1, \dots, n\}$이면 $\operatorname{PM}(S_i) = \operatorname{Mix}_n$이므로 이 말은 [[matrix-game|행렬 게임]]의 길이 $n$인 혼합 전략과 같다.

$S_1, \dots, S_N$을 모두 품는 집합 $Y$를 잡으면, 함수 $S_i \to \mathbb{R}$는 $Y \times \mathbb{R}$의 부분집합이므로 $\operatorname{PM}(S_1), \dots, \operatorname{PM}(S_N)$은 모두 한 집합 $\mathscr{P}(Y \times \mathbb{R})$의 부분집합이다([[function]], [[power-set|멱집합]]). 그래서 집합
$$
\begin{aligned}
X = \operatorname{Seq}(&\operatorname{PM}(S_1), \\
&\dots, \operatorname{PM}(S_N))
\end{aligned}
$$
이 정해진다. $X$의 원소를 **혼합 전략 프로필**이라 한다. $x \in X$의 $i$에서의 값 $x(i) \in \operatorname{PM}(S_i)$를 $x_i$로 쓴다. 따라서 $a \in S_i$이면 $x_i(a)$는 $0$ 이상 $1$ 이하인 실수이다.

**혼합 전략의 이득.** $x \in X$와 $s \in S$에 대하여 $j$번째 항이 $x_j(s(j))$인 길이 $N$인 열의 곱을
$$
\begin{aligned}
m_x(s) = {}&x_1(s(1))\,x_2(s(2)) \\
&\cdots x_N(s(N))
\end{aligned}
$$
로 쓰고, $x$에서 사람 $i$의 이득을
$$
u_i(x) = \sum_{s \in S} m_x(s)\,u_i(s)
$$
로 정한다. 순수 전략의 프로필에서의 이득과 같은 글자 $u_i$를 쓰고, 괄호 안의 것이 $S$의 원소인지 $X$의 원소인지로 구별한다.

**혼합 확장.** (2)의 (i)에 의해 $\operatorname{PM}(S_i)$는 공집합이 아니다. 전략의 집합이 $\operatorname{PM}(S_1), \dots, \operatorname{PM}(S_N)$이고 이득 함수가 $u_1, \dots, u_N : X \to \mathbb{R}$인 $N$명의 전략형 게임을 처음 유한 게임의 **혼합 확장**(mixed extension)이라 한다. 전략형 게임의 기호를 이 게임에 써서, $X_{-i}$, $x_{-i}$와 $y \in \operatorname{PM}(S_i)$, $r \in X_{-i}$일 때의 $(y, r) \in X$를 쓴다. $r \in X_{-i}$의 $j$에서의 값은 $r_j$로 쓴다.

**순수 전략이 정하는 혼합 전략.** $a \in S_i$일 때 $a$에서 값이 $1$이고 $S_i$의 다른 원소에서 값이 $0$인 함수 $S_i \to \mathbb{R}$를 $\delta_a$로 쓴다. $s \in S$이면 $i$에서의 값이 $\delta_{s(i)}$인 $I$ 위의 함수를 $\delta(s)$로, $t \in S_{-i}$이면 $j$에서의 값이 $\delta_{t(j)}$인 $I - \{i\}$ 위의 함수를 $\delta(t)$로 쓴다. 한 원소가 $S_i$와 $S_j$에 함께 들 수 있으므로 $\delta_a$의 정의역은 그것이 놓인 자리로 정한다. $a$와 $\delta_a$, $s$와 $\delta(s)$를 같은 것으로 보지 않는다. $S_i = \{1, \dots, n\}$이면 $\delta_k$는 [[standard-basis|표준기저]]의 $e_k$이다. 행렬 게임 항목은 이 $e_k$를 순수 전략이라 부르지만, 여기서 순수 전략은 $k$이고 $e_k$는 $k$가 정하는 혼합 전략이다.

**나머지 사람의 확률.** $r \in X_{-i}$와 $t \in S_{-i}$에 대하여, $i$번째 항이 $1$이고 $j \ne i$이면 $j$번째 항이 $r_j(t(j))$인 길이 $N$인 열의 곱을 $m_r(t)$로 쓴다.

다음이 성립한다. 아래에서 $i, j \in I$이고 $x \in X$, $r \in X_{-i}$, $y \in \operatorname{PM}(S_i)$이다.

1. (확률로 읽기)
   - (i) $m_x \in \operatorname{PM}(S)$이고, [[discrete-probability-space|이산 확률공간]] $(S, m_x)$는 $(S_1, x_1), \dots, (S_N, x_N)$의 [[product-probability-space|곱 확률공간]]이다.
   - (ii) $u_i(x)$는 $(S, m_x)$ 위의 확률변수 $u_i : S \to \mathbb{R}$의 [[expectation|기댓값]]이다.
   - (iii) $s \in S$에서 $m_x(s) > 0$인 것은 정확히 모든 $j$에서 $s(j) \in \operatorname{supp} x_j$일 때이다.
2. (순수 전략)
   - (i) $a \in S_i$이면 $\delta_a \in \operatorname{PM}(S_i)$이고 $\operatorname{supp} \delta_a = \{a\}$이다. $a$를 $\delta_a$로 보내는 함수 $S_i \to \operatorname{PM}(S_i)$는 단사이고, $S_i$의 원소가 하나이면 $\operatorname{PM}(S_i)$의 원소도 하나이다.
   - (ii) $a \in S_i$, $t \in S_{-i}$이면 $\delta((a, t)) = (\delta_a, \delta(t))$이다. $s \in S$이면 $\delta(s)_{-i} = \delta(s_{-i})$이다.
   - (iii) 모든 $s \in S$에서 $u_i(\delta(s)) = u_i(s)$이다.
3. (한 사람을 떼어 적기)
   - (i) $m_r \in \operatorname{PM}(S_{-i})$이고, $a \in S_i$, $t \in S_{-i}$이면 $m_{(y,r)}((a, t)) = y(a)\,m_r(t)$이다.
   - (ii) $a \in S_i$, $t \in S_{-i}$이면
     $$
     \begin{aligned}
     &u_j(\delta_a, r) \\
     &\quad = \sum_{t \in S_{-i}} m_r(t)\,u_j(a, t), \\
     &u_j(y, \delta(t)) \\
     &\quad = \sum_{a \in S_i} y(a)\,u_j(a, t)
     \end{aligned}
     $$
     이다.
   - (iii)
     $$
     \begin{aligned}
     &u_j(y, r) \\
     &\quad = \sum_{a \in S_i} y(a)\,u_j(\delta_a, r) \\
     &\quad = \sum_{t \in S_{-i}} m_r(t)\,u_j(y, \delta(t))
     \end{aligned}
     $$
     이다.
4. (한 사람의 전략의 볼록 결합) $y, y' \in \operatorname{PM}(S_i)$이고 $\lambda$가 $0 \le \lambda \le 1$인 실수이면, $z = (1 - \lambda)y + \lambda y'$은 $\operatorname{PM}(S_i)$의 원소이고
   $$
   \begin{aligned}
   &u_j(z, r) \\
   &\quad = (1 - \lambda)u_j(y, r) \\
   &\qquad + \lambda u_j(y', r)
   \end{aligned}
   $$
   이다.
5. (가중평균) $M$이 실수라 하자.
   - (i) 모든 $a \in \operatorname{supp} y$에서 $u_j(\delta_a, r) \le M$이면 $u_j(y, r) \le M$이다. 이때 등호가 성립하는 것은 정확히 모든 $a \in \operatorname{supp} y$에서 $u_j(\delta_a, r) = M$일 때이다.
   - (ii) 모든 $a \in \operatorname{supp} y$에서 $M \le u_j(\delta_a, r)$이면 $M \le u_j(y, r)$이다. 등호의 조건은 (i)과 같다.
   - (iii) $u_j(\delta_a, r) \le u_j(y, r)$인 $a \in \operatorname{supp} y$가 있고, $u_j(y, r) \le u_j(\delta_b, r)$인 $b \in \operatorname{supp} y$가 있다.
6. (벡터로 늘어놓기) $J = \{(i, a) : i \in I,\ a \in S_i\}$는 공집합이 아닌 유한집합이다. $n = |J|$이고 $h : \{1, \dots, n\} \to J$가 전단사라 하자. $h(k)$의 첫째 성분을 $p(k)$로 두면 $p : \{1, \dots, n\} \to \{1, \dots, N\}$은 전사이다. $x \in X$에 대하여, $h(k) = (i, a)$일 때 $k$번째 값이 $x_i(a)$인 $\mathbb{R}^n$의 원소를 $\operatorname{list}_h(x)$로 쓴다.
   - (i) $x$를 $\operatorname{list}_h(x)$로 보내는 함수는 $X$에서 [[brouwer-for-compact-convex-sets|콤팩트 볼록집합의 브라우어 고정점 정리]]의 $\operatorname{Mix}_p$로의 [[injective-surjective-bijective|전단사]]이다.
   - (ii) $\mathbb{R}^n$에 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 위상을 준다. $j, i \in I$와 $a \in S_i$마다 [[continuous-map|연속함수]] $F_j : \mathbb{R}^n \to \mathbb{R}$와 $F_{j,i,a} : \mathbb{R}^n \to \mathbb{R}$가 있어, 모든 $x \in X$에서
     $$
     \begin{aligned}
     u_j(x) &= F_j(\operatorname{list}_h(x)), \\
     u_j(\delta_a, x_{-i}) &= F_{j,i,a}(\operatorname{list}_h(x))
     \end{aligned}
     $$
     이다.
7. (행렬로 적은 게임) $A$, $B$가 $m \times n$ [[matrix|행렬]]이고 게임이 행렬 $A$, $B$로 적은 게임이라 하자($m$, $n$은 (6)의 것과 관계없다). 그러면 $X = \operatorname{Seq}(\operatorname{Mix}_m, \operatorname{Mix}_n)$이고, $y \in \operatorname{Mix}_m$, $x \in \operatorname{Mix}_n$일 때 혼합 전략 프로필 $(y, x)$에서
   $$
   \begin{aligned}
   u_1(y, x) &= \langle y, Ax \rangle, \\
   u_2(y, x) &= \langle y, Bx \rangle
   \end{aligned}
   $$
   이다. 특히 $u_1(e_i, x) = (Ax)_i$이고 $u_2(y, e_k) = (B^T y)_k$이다. 혼합 확장이 두 사람 영합 게임인 것은 정확히 처음 게임이 두 사람 영합 게임일 때, 곧 $B = -A$일 때이다.
8. (이득과 이름을 바꿀 때)
   - (i) $i \in I$마다 실수 $\lambda_i$와 함수 $g_i : S_{-i} \to \mathbb{R}$가 있고 모든 $s \in S$에서 $u_i'(s) = \lambda_i u_i(s) + g_i(s_{-i})$라 하자. $S_1, \dots, S_N$과 $u_1', \dots, u_N'$의 게임의 혼합 확장에서 모든 $x \in X$에 대하여
     $$
     \begin{aligned}
     &u_i'(x) = \lambda_i u_i(x) \\
     &\qquad + \sum_{t \in S_{-i}} m_{x_{-i}}(t)\,g_i(t)
     \end{aligned}
     $$
     이다. 둘째 항은 $x_{-i}$만으로 정해진다.
   - (ii) 전단사 $\beta_i : S_i \to S_i'$으로 전략의 이름을 바꾼 게임이 유한 게임이고, $\gamma_i(y) = y \circ \beta_i^{-1}$로 정한 $\gamma_i : \operatorname{PM}(S_i) \to \operatorname{PM}(S_i')$은 전단사이며 $\gamma_i(\delta_a) = \delta_{\beta_i(a)}$이다. 이름을 바꾼 게임의 혼합 확장은 처음 게임의 혼합 확장에서 $\gamma_1, \dots, \gamma_N$으로 전략의 이름을 바꾼 게임이다.
:::

:::english
We take a finite game among the strategic form games and use the notation of that entry. Thus the set of players is $I = \{1, \dots, N\}$, the set of strategies of player $i$ is a nonempty finite set $S_i$, the set of all strategy profiles is $S = \operatorname{Seq}(S_1, \dots, S_N)$, the payoff functions are $u_i : S \to \mathbb{R}$, and $S_{-i}$, $s_{-i}$, $(a, t)$ are also as in that entry. Sums are sums over finite sets, and products of sequences of $N$ real numbers are finite products of reals. The set $\operatorname{PM}(A)$ of all probability mass functions on a nonempty finite set $A$ and $\operatorname{supp}$ are those of the entry on the entropy of a finite distribution.

**Mixed strategies.** The elements of $\operatorname{PM}(S_i)$ are called the **mixed strategies** of player $i$, and the elements of $S_i$ are called **pure strategies** to distinguish them from these. If $S_i = \{1, \dots, n\}$, then $\operatorname{PM}(S_i) = \operatorname{Mix}_n$, so the word has the same meaning as the mixed strategies of length $n$ in the entry on matrix games.

Take a set $Y$ containing all of $S_1, \dots, S_N$. A function $S_i \to \mathbb{R}$ is a subset of $Y \times \mathbb{R}$, so $\operatorname{PM}(S_1), \dots, \operatorname{PM}(S_N)$ are all subsets of the one set $\mathscr{P}(Y \times \mathbb{R})$. Hence the set
$$
\begin{aligned}
X = \operatorname{Seq}(&\operatorname{PM}(S_1), \\
&\dots, \operatorname{PM}(S_N))
\end{aligned}
$$
is defined. The elements of $X$ are called **mixed strategy profiles**. The value $x(i) \in \operatorname{PM}(S_i)$ of $x \in X$ at $i$ is written $x_i$. Thus for $a \in S_i$ the number $x_i(a)$ is a real number between $0$ and $1$.

**Payoffs of mixed strategies.** For $x \in X$ and $s \in S$ we write
$$
\begin{aligned}
m_x(s) = {}&x_1(s(1))\,x_2(s(2)) \\
&\cdots x_N(s(N))
\end{aligned}
$$
for the product of the sequence of length $N$ whose $j$-th term is $x_j(s(j))$, and define the payoff of player $i$ at $x$ by
$$
u_i(x) = \sum_{s \in S} m_x(s)\,u_i(s).
$$
We use the same letter $u_i$ as for payoffs at profiles of pure strategies, and tell the two apart by whether the argument is an element of $S$ or of $X$.

**Mixed extension.** By (2)(i) the sets $\operatorname{PM}(S_i)$ are nonempty. The strategic form game with $N$ players whose sets of strategies are $\operatorname{PM}(S_1), \dots, \operatorname{PM}(S_N)$ and whose payoff functions are $u_1, \dots, u_N : X \to \mathbb{R}$ is called the **mixed extension** of the original finite game. Applying the notation for strategic form games to this game, we use $X_{-i}$, $x_{-i}$, and $(y, r) \in X$ for $y \in \operatorname{PM}(S_i)$, $r \in X_{-i}$. The value of $r \in X_{-i}$ at $j$ is written $r_j$.

**The mixed strategy given by a pure strategy.** For $a \in S_i$ let $\delta_a$ be the function $S_i \to \mathbb{R}$ with value $1$ at $a$ and value $0$ at the other elements of $S_i$. For $s \in S$ we write $\delta(s)$ for the function on $I$ with value $\delta_{s(i)}$ at $i$, and for $t \in S_{-i}$ we write $\delta(t)$ for the function on $I - \{i\}$ with value $\delta_{t(j)}$ at $j$. One element may lie in both $S_i$ and $S_j$, so the domain of $\delta_a$ is determined by the place where it stands. We do not identify $a$ with $\delta_a$, nor $s$ with $\delta(s)$. If $S_i = \{1, \dots, n\}$, then $\delta_k$ is the member $e_k$ of the standard basis. The entry on matrix games calls this $e_k$ a pure strategy, but here the pure strategy is $k$, and $e_k$ is the mixed strategy given by $k$.

**Probabilities of the other players.** For $r \in X_{-i}$ and $t \in S_{-i}$ we write $m_r(t)$ for the product of the sequence of length $N$ whose $i$-th term is $1$ and whose $j$-th term is $r_j(t(j))$ for $j \ne i$.

The following hold. Below, $i, j \in I$, $x \in X$, $r \in X_{-i}$ and $y \in \operatorname{PM}(S_i)$.

1. (Reading as probability)
   - (i) $m_x \in \operatorname{PM}(S)$, and the discrete probability space $(S, m_x)$ is the product probability space of $(S_1, x_1), \dots, (S_N, x_N)$.
   - (ii) $u_i(x)$ is the expected value of the random variable $u_i : S \to \mathbb{R}$ on $(S, m_x)$.
   - (iii) For $s \in S$ we have $m_x(s) > 0$ exactly when $s(j) \in \operatorname{supp} x_j$ for every $j$.
2. (Pure strategies)
   - (i) If $a \in S_i$, then $\delta_a \in \operatorname{PM}(S_i)$ and $\operatorname{supp} \delta_a = \{a\}$. The function $S_i \to \operatorname{PM}(S_i)$ that sends $a$ to $\delta_a$ is injective, and if $S_i$ has one element, then so does $\operatorname{PM}(S_i)$.
   - (ii) If $a \in S_i$ and $t \in S_{-i}$, then $\delta((a, t)) = (\delta_a, \delta(t))$. If $s \in S$, then $\delta(s)_{-i} = \delta(s_{-i})$.
   - (iii) $u_i(\delta(s)) = u_i(s)$ for every $s \in S$.
3. (Separating one player)
   - (i) $m_r \in \operatorname{PM}(S_{-i})$, and $m_{(y,r)}((a, t)) = y(a)\,m_r(t)$ for $a \in S_i$, $t \in S_{-i}$.
   - (ii) For $a \in S_i$ and $t \in S_{-i}$
     $$
     \begin{aligned}
     &u_j(\delta_a, r) \\
     &\quad = \sum_{t \in S_{-i}} m_r(t)\,u_j(a, t), \\
     &u_j(y, \delta(t)) \\
     &\quad = \sum_{a \in S_i} y(a)\,u_j(a, t).
     \end{aligned}
     $$
   - (iii)
     $$
     \begin{aligned}
     &u_j(y, r) \\
     &\quad = \sum_{a \in S_i} y(a)\,u_j(\delta_a, r) \\
     &\quad = \sum_{t \in S_{-i}} m_r(t)\,u_j(y, \delta(t)).
     \end{aligned}
     $$
4. (Convex combinations of the strategies of one player) If $y, y' \in \operatorname{PM}(S_i)$ and $\lambda$ is a real number with $0 \le \lambda \le 1$, then $z = (1 - \lambda)y + \lambda y'$ is an element of $\operatorname{PM}(S_i)$ and
   $$
   \begin{aligned}
   &u_j(z, r) \\
   &\quad = (1 - \lambda)u_j(y, r) \\
   &\qquad + \lambda u_j(y', r).
   \end{aligned}
   $$
5. (Weighted averages) Let $M$ be a real number.
   - (i) If $u_j(\delta_a, r) \le M$ for every $a \in \operatorname{supp} y$, then $u_j(y, r) \le M$. In this case equality holds exactly when $u_j(\delta_a, r) = M$ for every $a \in \operatorname{supp} y$.
   - (ii) If $M \le u_j(\delta_a, r)$ for every $a \in \operatorname{supp} y$, then $M \le u_j(y, r)$. The condition for equality is the same as in (i).
   - (iii) There is an $a \in \operatorname{supp} y$ with $u_j(\delta_a, r) \le u_j(y, r)$, and there is a $b \in \operatorname{supp} y$ with $u_j(y, r) \le u_j(\delta_b, r)$.
6. (Listing as a vector) $J = \{(i, a) : i \in I,\ a \in S_i\}$ is a nonempty finite set. Let $n = |J|$ and let $h : \{1, \dots, n\} \to J$ be a bijection. If $p(k)$ denotes the first component of $h(k)$, then $p : \{1, \dots, n\} \to \{1, \dots, N\}$ is surjective. For $x \in X$ we write $\operatorname{list}_h(x)$ for the element of $\mathbb{R}^n$ whose $k$-th value is $x_i(a)$ when $h(k) = (i, a)$.
   - (i) The function that sends $x$ to $\operatorname{list}_h(x)$ is a bijection from $X$ to the set $\operatorname{Mix}_p$ of the entry on the Brouwer fixed point theorem for compact convex sets.
   - (ii) Give $\mathbb{R}^n$ the topology of the Euclidean metric. For $j, i \in I$ and $a \in S_i$ there are continuous functions $F_j : \mathbb{R}^n \to \mathbb{R}$ and $F_{j,i,a} : \mathbb{R}^n \to \mathbb{R}$ such that for every $x \in X$
     $$
     \begin{aligned}
     u_j(x) &= F_j(\operatorname{list}_h(x)), \\
     u_j(\delta_a, x_{-i}) &= F_{j,i,a}(\operatorname{list}_h(x)).
     \end{aligned}
     $$
7. (Games written with matrices) Let $A$, $B$ be $m \times n$ matrices and let the game be the game written with the matrices $A$, $B$ (here $m$, $n$ have nothing to do with those of (6)). Then $X = \operatorname{Seq}(\operatorname{Mix}_m, \operatorname{Mix}_n)$, and for $y \in \operatorname{Mix}_m$, $x \in \operatorname{Mix}_n$, at the mixed strategy profile $(y, x)$,
   $$
   \begin{aligned}
   u_1(y, x) &= \langle y, Ax \rangle, \\
   u_2(y, x) &= \langle y, Bx \rangle.
   \end{aligned}
   $$
   In particular $u_1(e_i, x) = (Ax)_i$ and $u_2(y, e_k) = (B^T y)_k$. The mixed extension is a two-person zero-sum game exactly when the original game is a two-person zero-sum game, that is, when $B = -A$.
8. (Changing payoffs and names)
   - (i) Suppose that for each $i \in I$ there are a real number $\lambda_i$ and a function $g_i : S_{-i} \to \mathbb{R}$ with $u_i'(s) = \lambda_i u_i(s) + g_i(s_{-i})$ for every $s \in S$. In the mixed extension of the game with $S_1, \dots, S_N$ and $u_1', \dots, u_N'$, for every $x \in X$
     $$
     \begin{aligned}
     &u_i'(x) = \lambda_i u_i(x) \\
     &\qquad + \sum_{t \in S_{-i}} m_{x_{-i}}(t)\,g_i(t).
     \end{aligned}
     $$
     The second term is determined by $x_{-i}$ alone.
   - (ii) The game obtained by renaming the strategies with bijections $\beta_i : S_i \to S_i'$ is a finite game, the function $\gamma_i : \operatorname{PM}(S_i) \to \operatorname{PM}(S_i')$ defined by $\gamma_i(y) = y \circ \beta_i^{-1}$ is a bijection, and $\gamma_i(\delta_a) = \delta_{\beta_i(a)}$. The mixed extension of the renamed game is the game obtained from the mixed extension of the original game by renaming the strategies with $\gamma_1, \dots, \gamma_N$.
:::

## 직관

사람이 전략 하나를 정하는 대신 확률을 정합니다. 예컨대 주사위를 던져 $1$이나 $2$가 나오면 첫째 전략을, 아니면 둘째 전략을 쓰기로 하는 것이 혼합 전략 $\bigl(\frac{1}{3}, \frac{2}{3}\bigr)$입니다. 모두가 저마다 자기 주사위를 던진다고 보면, 프로필 $s$가 나올 확률은 각자의 확률의 곱 $m_x(s)$이고, 이득은 그 확률로 구한 기댓값입니다. 여기서 이득을 기댓값으로 재는 것은 정리가 아니라 정의입니다.

이렇게 만든 것도 전략형 게임입니다. 전략이 확률로 바뀌었을 뿐이므로, 최적 대응이나 순수 내시 균형 같은 앞의 정의를 이 게임에 그대로 쓸 수 있습니다. $S_i$의 원소가 둘 이상이면 $\operatorname{PM}(S_i)$는 무한집합이고, 하나이면 그대로 하나입니다.

계산의 요점은 (3)입니다. 나머지 사람의 확률 $r$를 붙들어 두면, 내 이득은 순수 전략마다의 이득 $u_i(\delta_a, r)$를 내 확률 $y(a)$로 가중평균한 것입니다. 그래서 (5)가 말하듯 섞은 것의 이득은 섞은 재료의 이득 가운데 가장 큰 것을 넘을 수 없고, 가장 작은 것보다 작을 수도 없습니다. 끝값과 같아지는 것은 재료의 이득이 모두 그 값일 때뿐입니다.

여러 사람의 확률을 함께 움직이면 이득은 일차가 아닐 수 있습니다. $m_x(s)$가 확률들의 곱이기 때문입니다. 그래도 곱과 합으로 된 식이므로 연속입니다. (6)은 이 말을 정확히 하려고 확률들을 한 줄로 늘어놓아 $\mathbb{R}^n$의 벡터로 옮깁니다. 늘어놓은 벡터는 사람마다의 묶음이 저마다 합이 $1$인 벡터입니다.

## 증명

전략형 게임의 (2)에 의해 $S$와 $S_{-i}$는 공집합이 아닌 유한집합이므로 위의 합은 모두 뜻이 있다. 아래에서 "유한 합의 (k)"는 유한집합 위의 합의 (k)를, "유한 곱의 (k)"는 실수의 유한 곱의 (k)를 뜻한다.

**(1)의 증명.** (i) 유한 확률분포의 엔트로피에서 정한 대로 $x_i \in \operatorname{PM}(S_i)$이면 $(S_i, x_i)$는 이산 확률공간이다. 곱 확률공간의 정의에서 $n = N$, $\Omega_i = S_i$, $m_i = x_i$로 두면 $\Omega = S$이고 $m = m_x$이다. 그 항목의 (3)에 의해 $(S, m_x)$는 이산 확률공간이고, $S$가 유한집합이므로 $m_x \in \operatorname{PM}(S)$이다. (ii) $S$가 유한집합이므로 기댓값의 (3)의 (iii)에 의해 $u_i$의 기댓값은 $\sum_{s \in S} u_i(s)\,m_x(s) = u_i(x)$이다. (iii) $m_x(s) \ge 0$이고, 유한 곱의 (5)에 의해 $m_x(s) \ne 0$인 것은 정확히 모든 $j$에서 $x_j(s(j)) \ne 0$일 때이다. 확률은 $0$ 이상이므로 이것은 모든 $j$에서 $s(j) \in \operatorname{supp} x_j$라는 말이다.

**(2)의 증명.** (i) $\delta_a$의 값은 $0$ 이상이고, $a$ 밖에서 $0$이므로 유한 합의 (5)의 (iii)과 (1)의 (iii)에 의해 합은 $\delta_a(a) = 1$이다. $0 < \delta_a(b)$인 $b$는 $a$뿐이므로 $\operatorname{supp} \delta_a = \{a\}$이고, 따라서 $\delta_a = \delta_b$이면 $a = b$이다. $S_i = \{a\}$이고 $y \in \operatorname{PM}(S_i)$이면 $y(a) = 1$이므로 $y = \delta_a$이다. (ii) $\delta((a, t))$와 $(\delta_a, \delta(t))$는 모두 $i$에서 $\delta_a$를, $j \ne i$에서 $\delta_{t(j)}$를 값으로 갖는다. $\delta(s)_{-i}$와 $\delta(s_{-i})$는 모두 $j \ne i$에서 $\delta_{s(j)}$를 값으로 갖는다. (iii) $x = \delta(s)$라 하자. $s' \ne s$이면 $s'(j) \ne s(j)$인 $j$가 있어 $x_j(s'(j)) = 0$이므로 유한 곱의 (5)에 의해 $m_x(s') = 0$이다. $m_x(s)$는 모든 항이 $1$인 열의 곱이므로 유한 곱의 (4)에 의해 $1$이다. 따라서 유한 합의 (5)의 (iii)과 (1)의 (iii)에 의해 $u_i(x) = u_i(s)$이다.

**(3)의 증명.** (i) $x = (y, r)$, $s = (a, t)$라 하자. $m_x(s)$는 $i$번째 항이 $y(a)$이고 $j \ne i$이면 $j$번째 항이 $r_j(t(j))$인 열의 곱이다. 이 열은 $i$번째 항이 $y(a)$이고 나머지 항이 $1$인 열과, $m_r(t)$를 정하는 열의 항별 곱이다. 앞 열에서 $i$번째 항을 지우면 모든 항이 $1$이므로 유한 곱의 (6)과 (4)에 의해 앞 열의 곱은 $y(a)$이다. 유한 곱의 (3)에 의해 $m_x(s) = y(a)\,m_r(t)$이다.

$m_r(t)$는 $0$ 이상인 수들의 곱이므로 $0$ 이상이다. 전략형 게임의 (1)의 (iii)에 의해 $(a, t)$를 프로필 $(a, t)$로 보내는 함수 $S_i \times S_{-i} \to S$는 전단사이므로, $S_i$의 원소 $c$를 하나 잡고 $y = \delta_c$로 두면 (1)의 (i)과 유한 합의 (3), (8)에 의해
$$
\begin{aligned}
1 &= \sum_{s \in S} m_{(\delta_c, r)}(s) \\
&= \sum_{(a,t) \in S_i \times S_{-i}} \delta_c(a)\,m_r(t) \\
&= \Bigl(\sum_{a \in S_i} \delta_c(a)\Bigr)\Bigl(\sum_{t \in S_{-i}} m_r(t)\Bigr) \\
&= \sum_{t \in S_{-i}} m_r(t)
\end{aligned}
$$
이다. 따라서 $m_r \in \operatorname{PM}(S_{-i})$이다.

(ii), (iii) 같은 전단사와 (i), 그리고 유한 합의 (3), (7), (4)의 (i)에 의해
$$
\begin{aligned}
&u_j(y, r) \\
&= \sum_{(a,t) \in S_i \times S_{-i}} y(a)\,m_r(t)\,u_j(a, t) \\
&= \sum_{a \in S_i} y(a) \sum_{t \in S_{-i}} m_r(t)\,u_j(a, t) \\
&= \sum_{t \in S_{-i}} m_r(t) \sum_{a \in S_i} y(a)\,u_j(a, t)
\end{aligned}
$$
이다. $a$에 대한 합을 바깥에 둔 식에 $y = \delta_a$를 넣으면 $a$의 항만 남아 (ii)의 첫째 식이 된다. $t$에 대한 합을 바깥에 둔 식에 $r = \delta(t)$를 넣으면, (2)의 (iii)의 증명과 같은 까닭으로 $m_{\delta(t)}$는 $t$에서 $1$이고 $S_{-i}$의 다른 원소에서 $0$이므로 (ii)의 둘째 식이 된다. (ii)의 두 식을 위의 등식에 넣으면 (iii)이다.

**(4)의 증명.** $z$의 값은 $0$ 이상이고 유한 합의 (4)의 (i)에 의해 합은 $(1 - \lambda) + \lambda = 1$이므로 $z \in \operatorname{PM}(S_i)$이다. (3)의 (iii)의 첫째 식은 $y$에 대한 합이므로 유한 합의 (4)의 (i)에서 적힌 등식이 나온다.

**(5)의 증명.** (i) $a \in S_i$에서 $c(a) = y(a)\bigl(M - u_j(\delta_a, r)\bigr)$로 두자. $\sum_{a \in S_i} y(a) = 1$이므로 (3)의 (iii)과 유한 합의 (4)의 (i)에 의해 $\sum_{a \in S_i} c(a) = M - u_j(y, r)$이다. $a \notin \operatorname{supp} y$이면 $c(a) = 0$이고, $a \in \operatorname{supp} y$이면 가정에 의해 $c(a) \ge 0$이다. 따라서 $M - u_j(y, r) \ge 0$이다. 모든 $a \in \operatorname{supp} y$에서 $u_j(\delta_a, r) = M$이면 이 합은 $0$이다. 거꾸로 합이 $0$이면 유한 합의 (5)의 (iii)과 (1)의 (iii)에 의해 모든 $a$에서 $0 \le c(a) \le 0$이므로 $c(a) = 0$이고, $a \in \operatorname{supp} y$이면 $y(a) > 0$이므로 $u_j(\delta_a, r) = M$이다. (ii) $c(a) = y(a)\bigl(u_j(\delta_a, r) - M\bigr)$로 두고 같은 논법을 쓴다. (iii) $\operatorname{supp} y$는 공집합이 아닌 유한집합이므로 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 $\{u_j(\delta_a, r) : a \in \operatorname{supp} y\}$의 최솟값 $M$과 최댓값 $M'$이 있다. (ii)와 (i)에 의해 $M \le u_j(y, r) \le M'$이고, $M = u_j(\delta_a, r)$인 $a$와 $M' = u_j(\delta_b, r)$인 $b$가 $\operatorname{supp} y$에 있다.

**(6)의 증명.** *$J$와 $p$.* $(i, s)$를 $(i, s(i))$로 보내는 함수 $I \times S \to J$를 생각하자. $(i, a) \in J$이면 $t \in S_{-i}$를 하나 잡을 때 $(i, a)$가 $(i, (a, t))$의 상이므로 이 함수는 전사이다. $I \times S$는 공집합이 아닌 유한집합이므로(유한 합의 (7)) [[image-of-finite-set|유한집합의 상]]의 (4)에 의해 $J$는 공집합이 아닌 유한집합이다. $i \in I$이면 $S_i$에 원소 $a$가 있고 $h(k) = (i, a)$인 $k$에서 $p(k) = i$이므로 $p$는 전사이다.

(i) $i \in I$에 대하여 $h(k)$의 둘째 성분을 대응시키면 $\{k : p(k) = i\}$에서 $S_i$로의 전단사가 된다. 그래서 $z = \operatorname{list}_h(x)$이면 유한 합의 (3)에 의해 $p(k) = i$인 $k$에 대한 $z_k$의 합은 $\sum_{a \in S_i} x_i(a) = 1$이고, $z_k \ge 0$이다. 곧 $z \in \operatorname{Mix}_p$이다. 거꾸로 $z \in \operatorname{Mix}_p$이면 $x_i(a) = z_k$($k = h^{-1}((i, a))$)로 정한 $x_i$는 같은 까닭으로 $\operatorname{PM}(S_i)$의 원소이고, $\operatorname{list}_h(x) = z$인 $x$는 이것 하나뿐이다.

(ii) $k(i, a) = h^{-1}((i, a))$로 쓰자. $z \in \mathbb{R}^n$에서, $F_j(z)$를 $s \in S$에 대한 "$l$번째 항이 $z_{k(l, s(l))}$인 길이 $N$인 열의 곱에 $u_j(s)$를 곱한 것"의 합으로 정하고, $F_{j,i,a}(z)$를 $t \in S_{-i}$에 대한 "$i$번째 항이 $1$이고 $l \ne i$이면 $l$번째 항이 $z_{k(l, t(l))}$인 길이 $N$인 열의 곱에 $u_j(a, t)$를 곱한 것"의 합으로 정한다. $z = \operatorname{list}_h(x)$이면 $z_{k(l, b)} = x_l(b)$이므로 이득의 정의와 (3)의 (ii)에 의해 적힌 두 등식이 성립한다.

두 함수는 연속이다. $z$를 $z_k$로 보내는 함수와 상수함수는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)과 (2)에 의해 연속이고, 연속인 실숫값 함수 둘의 합과 곱도 그 (2)에 의해 연속이다. 유한 곱의 (1)의 끝항 떼기로 길이에 대한 [[mathematical-induction|귀납법]]을 쓰면 연속함수를 항으로 하는 유한 곱이 연속이고, 유한 합의 정의대로 항을 늘어놓아 같은 귀납을 하면 연속함수의 유한 합이 연속이다.

**(7)의 증명.** $\operatorname{PM}(\{1, \dots, m\}) = \operatorname{Mix}_m$, $\operatorname{PM}(\{1, \dots, n\}) = \operatorname{Mix}_n$이므로 $X$가 적힌 집합이다. 프로필 $(i, k)$의 확률은 유한 곱의 (1)에 의해 $y_i x_k$이다. 순서쌍 $(i, k)$를 프로필 $(i, k)$로 보내는 것은 전단사이므로 유한 합의 (3), (7)과 행렬 게임의 (2)에 의해
$$
\begin{aligned}
u_1(y, x) &= \sum_{i=1}^{m} \sum_{k=1}^{n} y_i x_k\,a_{i,k} \\
&= \langle y, Ax \rangle
\end{aligned}
$$
이고, $u_2$도 같다. $u_1(e_i, x) = (Ax)_i$와 $u_2(y, e_k) = (B^T y)_k$도 행렬 게임의 (2)이다. $B = -A$이면 모든 $s$에서 $u_2(s) = -u_1(s)$이므로 유한 합의 (4)의 (i)에 의해 모든 $x \in X$에서 $u_2(x) = -u_1(x)$이다. 거꾸로 혼합 확장이 두 사람 영합 게임이면 $\delta(s)$에서의 등식과 (2)의 (iii)에 의해 모든 $s$에서 $u_2(s) = -u_1(s)$이고, 전략형 게임의 (4)의 (ii)에 의해 $B = -A$이다.

**(8)의 증명.** (i) 유한 합의 (4)의 (i)에 의해 $u_i'(x) = \lambda_i u_i(x) + \sum_{s \in S} m_x(s)\,g_i(s_{-i})$이다. $r = x_{-i}$로 두면 (3)의 (i)과 유한 합의 (3), (8)에 의해 둘째 합은
$$
\begin{aligned}
&\sum_{(a,t) \in S_i \times S_{-i}} x_i(a)\,m_r(t)\,g_i(t) \\
&\quad = \sum_{t \in S_{-i}} m_r(t)\,g_i(t)
\end{aligned}
$$
이다.

(ii) $\beta_i$가 전단사이므로 $S_i'$은 공집합이 아닌 유한집합이다. 유한 확률분포의 엔트로피의 (2)에 의해 $y \circ \beta_i^{-1} \in \operatorname{PM}(S_i')$이고, 같은 까닭으로 $y'$을 $y' \circ \beta_i$로 보내는 함수가 $\gamma_i$의 역함수이다. $\delta_a \circ \beta_i^{-1}$은 $\beta_i(a)$에서 $1$이고 다른 원소에서 $0$이다. $x \in X$에 대하여 $i$에서의 값이 $\gamma_i(x_i)$인 프로필을 $\gamma(x)$라 하자. $s \in S$이면 $\gamma_j(x_j)(\beta_j(s(j))) = x_j(s(j))$이므로 $m_{\gamma(x)}(\beta(s)) = m_x(s)$이다. $\beta : S \to S'$이 전단사이고 $u_i'(\beta(s)) = u_i(s)$이므로 유한 합의 (3)에 의해
$$
\begin{aligned}
u_i'(\gamma(x)) &= \sum_{s \in S} m_{\gamma(x)}(\beta(s))\,u_i'(\beta(s)) \\
&= u_i(x)
\end{aligned}
$$
이다. 이것이 전략형 게임의 (6)에서 전략의 이름을 바꾼 게임의 조건이다.

## 예시와 반례

:::example[행이 둘이고 열이 셋인 게임의 혼합 이득]
$$
\begin{aligned}
A &= \begin{pmatrix} 0 & 3 & 1 \\ 2 & 1 & 5 \end{pmatrix}, \\
B &= \begin{pmatrix} 4 & 1 & 0 \\ 0 & 2 & 3 \end{pmatrix}
\end{aligned}
$$
로 적은 게임에서 $y = \bigl(\frac{1}{3}, \frac{2}{3}\bigr)$, $x = \bigl(\frac{1}{2}, \frac{1}{4}, \frac{1}{4}\bigr)$이라 합시다. 프로필 $(1, 1)$이 나올 확률은 $\frac{1}{3} \cdot \frac{1}{2} = \frac{1}{6}$입니다. $Ax = \bigl(1, \frac{5}{2}\bigr)$이므로 (7)에 의해 $u_1(e_1, x) = 1$, $u_1(e_2, x) = \frac{5}{2}$이고, $u_1(y, x)$는 이 두 수의 가중평균 $\frac{1}{3} \cdot 1 + \frac{2}{3} \cdot \frac{5}{2} = 2$입니다. $B^T y = \bigl(\frac{4}{3}, \frac{5}{3}, 2\bigr)$이므로 $u_2(y, x) = \frac{1}{2} \cdot \frac{4}{3} + \frac{1}{4} \cdot \frac{5}{3} + \frac{1}{4} \cdot 2 = \frac{19}{12}$입니다.
:::

:::example[세 사람이 모두 같은 것을 고르면 1을 얻는 게임]
$N = 3$, $S_1 = S_2 = S_3 = \{0, 1\}$이고, 세 사람이 고른 것이 모두 같으면 $u_1(s) = 1$, 아니면 $u_1(s) = 0$이라 합시다. 사람 $j$가 $1$을 고를 확률이 $q_j$이면
$$
\begin{aligned}
u_1(x) = {}&q_1 q_2 q_3 \\
&+ (1 - q_1)(1 - q_2)(1 - q_3)
\end{aligned}
$$
입니다. $q_1 = \frac{1}{2}$, $q_2 = \frac{1}{3}$, $q_3 = 1$이면 $u_1(x) = \frac{1}{6}$입니다. $q_2$, $q_3$을 붙들어 두면 이 식은 실수 $\alpha$, $\beta$로 $\alpha q_1 + \beta$ 꼴이 되지만, 셋을 함께 움직이면 곱이 나타납니다.
:::

:::counterexample[두 사람이 함께 볼록 결합을 취할 때]
(4)에서 한 사람의 전략만 바꾼다는 조건을 빼면 등식이 깨질 수 있습니다. 행렬 $A = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$과 $B = A$로 적은 게임에서 $u_1(e_1, e_1) = u_1(e_2, e_2) = 1$입니다. 그런데 두 사람이 모두 $\frac{1}{2}e_1 + \frac{1}{2}e_2$를 쓰면 $u_1$은 $1$이 아니라 $\frac{1}{4} + \frac{1}{4} = \frac{1}{2}$입니다.
:::

:::counterexample[어느 혼합 전략 프로필에서도 나오지 않는 확률]
$\operatorname{PM}(S)$의 원소가 모두 $m_x$ 꼴인 것은 아닙니다. $S_1 = S_2 = \{1, 2\}$이고 $q(1, 1) = q(2, 2) = \frac{1}{2}$, $q(1, 2) = q(2, 1) = 0$인 $q \in \operatorname{PM}(S)$를 봅시다. $q = m_x$라면 $x_1(1)x_2(2) = 0$이므로 $x_1(1) = 0$이거나 $x_2(2) = 0$인데, 앞의 경우 $q(1, 1) = 0$, 뒤의 경우 $q(2, 2) = 0$이 되어 어긋납니다. 두 사람이 신호를 맞추어 함께 고르는 것은 혼합 전략 프로필로 적을 수 없습니다.
:::

## 확인 질문

:::check[$m_x$를 알면 $x$를 알 수 있습니까?]
알 수 있습니다. $r = x_{-i}$로 두면 (3)의 (i)에 의해 $m_x((a, t)) = x_i(a)\,m_r(t)$이고 $m_r$의 합이 $1$이므로, $t \in S_{-i}$에 대하여 $m_x((a, t))$를 모두 더하면 $x_i(a)$가 나옵니다.
:::

:::check[순수 전략마다의 이득 $u_i(\delta_a, r)$가 모두 다르고 $\operatorname{supp} y$의 원소가 둘 이상이면, $u_i(y, r)$가 가장 큰 이득과 같을 수 있습니까?]
없습니다. $M$을 가장 큰 이득이라 하면 $u_i(\delta_a, r) = M$인 $a$는 하나뿐입니다. $\operatorname{supp} y$의 원소가 둘 이상이면 $u_i(\delta_a, r) < M$인 $a$가 $\operatorname{supp} y$에 있으므로 (5)의 (i)에 의해 $u_i(y, r) < M$입니다.
:::
