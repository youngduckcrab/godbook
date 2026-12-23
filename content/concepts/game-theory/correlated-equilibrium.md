---
title: 상관 균형
title_en: Correlated Equilibrium
aliases: [상관 평형, correlated equilibrium, correlated distribution]
kind: definition
field: game-theory
msc: ["91A10", "91A06", "90C05"]
level: undergrad
summary: 유한 게임의 상관 균형은 전략 프로필 전체 위의 확률 질량 함수 가운데, 자기 전략만 알고서 다른 전략으로 바꾸어도 나아지지 않는다는 유한 개의 일차부등식을 만족하는 것이다. 혼합 내시 균형은 저마다 상관 균형을 하나 정하고, 상관 균형 전체는 콤팩트 볼록집합인 다면체를 이룬다.
requires: [strategic-form-game, pure-nash-equilibrium, dominated-strategy, mixed-extension-of-a-game, mixed-nash-equilibrium-criterion, nash-existence-theorem, mixed-dominance-and-best-responses, entropy-of-a-finite-distribution, sum-over-a-finite-set, matrix-game, matrix, finite-set, number-of-elements-is-unique, injective-surjective-bijective, standard-inner-product, convex-set, polyhedron, closed-subset-of-compact, linear-program, strong-duality-theorem, maximum-of-finite-set, order-properties-of-reals]
sources:
  - ref: jiang-leyton-brown-correlated-equilibrium
    loc: "2 Preliminaries, p.4, Definition 2.1, (1), (2), p.5"
    checked: original
    note: "Definition 2.1 의 (1)이 이 정의이다. 출처는 나머지 사람의 프로필 s 에 대한 합으로 적고, (2)의 확률분포 조건과 함께 선형 부등식으로 정해지는 집합이라고 적는다((3)). 혼합 전략 프로필을 곱분포(product distribution)라 부르는 것이 p.5 첫머리에 있다((2)의 m_x). 출처는 지지집합이 작은 상관 균형을 이 다면체의 꼭짓점으로 설명하는데, 이 항목은 다루지 않는다."
  - ref: jiang-leyton-brown-correlated-equilibrium
    loc: "3 The Ellipsoid Against Hope Algorithm, (P), p.6"
    checked: original
    note: "출처의 선형계획 문제 (P)는 합이 1 이라는 조건을 빼고 확률의 합을 최대화하는 것으로, 존재를 보이는 데 쓰인다. (4)의 문제는 조건을 그대로 두고 이득의 일차식을 최대화하는 다른 문제이다."
  - ref: apt-strategic-games
    loc: "4 Mixed extension, p.13"
    checked: original
    note: "예시 '두 순수 내시 균형을 반씩 섞은 상관 균형' 의 게임은 출처의 Battle of the Sexes 이고, 섞는 혼합 내시 균형과 그 이득 2/3 도 출처의 계산과 같다."
  - ref: roughgarden-barbados-lectures
    loc: "5.3.1 Correlated Equilibria, Definition 5.1, p.103; Definition 5.2, pp.103–104"
    checked: original
    note: "출처는 비용을 줄이는 게임에서, 자기 전략 하나를 정해 놓은 조건부 기댓값의 부등식으로 정의한다. 제삼자가 분포에서 프로필을 뽑아 저마다 자기 전략만 알려 준다는 읽기도 있다. 'The Nash equilibria of a game correspond to the correlated equilibria that are product distributions' 라는 문장이 (2)의 (ii)에 해당한다. 두 순수 내시 균형을 반씩 섞은 분포를 신호등으로 설명하는 예가 있고, 예시 '두 순수 내시 균형을 반씩 섞은 상관 균형' 이 같은 발상이다. Definition 5.2 의 coarse correlated equilibrium 은 뽑힌 전략을 보지 않고 전략 하나로 바꾸는 것만 막는 조건이고, 상수함수만 두는 첫째 확인 질문의 조건이 이것이다."
  - ref: knight-game-theory-class-site
    loc: "Nash Equilibrium: worked solutions, Question 3 (c), src/solutions/nash-equilibrium.md:203–239"
    checked: original
    note: "예시 '두 순수 내시 균형을 반씩 섞은 상관 균형' 의 게임과 이득이 같은 표에서 순수 내시 균형 둘과 섞는 균형 하나를 구하고, 섞는 균형의 이득이 두 사람 모두 2/3 임을 셈한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[strategic-form-game|전략형 게임]] 가운데 유한 게임 하나와 그 [[mixed-extension-of-a-game|혼합 확장]]을 그 두 항목의 기호로 쓴다. 곧 사람의 집합은 $I = \{1, \dots, N\}$, 전략의 집합은 공집합이 아닌 유한집합 $S_1, \dots, S_N$, 전략 프로필 전체의 집합은 $S$, 이득 함수는 $u_1, \dots, u_N$, 혼합 전략 프로필 전체의 집합은 $X$이고, $S_{-i}$, $(a, t)$, $\delta_a$, $x_{-i}$, $m_x$도 그 항목들의 것이다. 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이고, 공집합이 아닌 유한집합 위의 확률 질량 함수 전체의 집합 $\operatorname{PM}(S)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이다. $p \in \operatorname{PM}(S)$의 값은 $p((a, t))$ 대신 $p(a, t)$로 쓴다.

**전략을 바꿀 때의 차.** $p \in \operatorname{PM}(S)$, $i \in I$, $a, b \in S_i$일 때
$$
\begin{aligned}
&\operatorname{inc}_i(p; a, b) \\
&\quad = \sum_{t \in S_{-i}} p(a, t) \\
&\qquad\quad \cdot \bigl(u_i(a, t) - u_i(b, t)\bigr)
\end{aligned}
$$
로 쓴다. $\operatorname{inc}_i(p; a, a) = 0$이다.

**상관 균형.** $p \in \operatorname{PM}(S)$가 이 게임의 **상관 균형**(correlated equilibrium)인 것은 정확히 모든 $i \in I$와 모든 $a, b \in S_i$에서
$$
\operatorname{inc}_i(p; a, b) \ge 0
$$
일 때이다. 상관 균형은 $S$ 위의 확률 질량 함수이고, 혼합 내시 균형은 $X$의 원소이다. 둘은 (2)로 이어진다.

다음이 성립한다. $p \in \operatorname{PM}(S)$이다.

1. (바꾸는 규칙) $p$가 상관 균형인 것은 정확히 모든 $i \in I$와 모든 함수 $\varphi : S_i \to S_i$에서
   $$
   \begin{aligned}
   &\sum_{s \in S} p(s)\,u_i(\varphi(s(i)), s_{-i}) \\
   &\quad \le \sum_{s \in S} p(s)\,u_i(s)
   \end{aligned}
   $$
   일 때이다.
2. (혼합 내시 균형과의 관계) $x \in X$라 하자.
   - (i) 모든 $i \in I$와 $a, b \in S_i$에서
     $$
     \begin{aligned}
     &\operatorname{inc}_i(m_x; a, b) \\
     &\quad = x_i(a)\bigl(u_i(\delta_a, x_{-i}) \\
     &\qquad\qquad - u_i(\delta_b, x_{-i})\bigr)
     \end{aligned}
     $$
     이다.
   - (ii) $m_x$가 상관 균형인 것은 정확히 $x$가 [[mixed-nash-equilibrium-criterion|혼합 내시 균형]]일 때이다.
   - (iii) $s_0 \in S$이고 $p(s_0) = 1$이라 하자. $p$가 상관 균형인 것은 정확히 $s_0$이 [[pure-nash-equilibrium|순수 내시 균형]]일 때이다.
   - (iv) 유한 게임에는 상관 균형이 있다.
3. (상관 균형 전체의 모양)
   - (i) $r$이 자연수이고 $p_1, \dots, p_r$이 상관 균형이며 $\lambda \in \operatorname{Mix}_r$이면, $s$에서의 값이 $\lambda_1 p_1(s) + \cdots + \lambda_r p_r(s)$인 함수는 상관 균형이다. $\operatorname{Mix}_r$은 [[matrix-game|행렬 게임]]의 것이다.
   - (ii) $M = |S|$이고 $h : \{1, \dots, M\} \to S$가 전단사라 하자. $p$가 상관 균형일 때의 $p \circ h$ 전체의 집합 $P_h$는 $\mathbb{R}^M$의 공집합이 아닌 [[polyhedron|다면체]]이고, [[convex-set|볼록집합]]이며, $\mathbb{R}^M$의 콤팩트 부분집합이다.
4. (이득의 일차식을 가장 크게 하기) $c : S \to \mathbb{R}$가 함수이면, 상관 균형 $p$ 가운데 $\sum_{s \in S} c(s)\,p(s)$가 가장 큰 것이 있다. $h$와 $P_h$가 (3)의 (ii)의 것일 때, 그런 $p$의 $p \circ h$는 정확히 $P_h$ 위에서 $\langle c \circ h, z \rangle$를 최대화하는 [[linear-program|선형계획 문제]]의 최적해이다. 특히 $c(s) = \sum_{i \in I} u_i(s)$로 두면 이득의 합이 가장 큰 상관 균형이 있고, 그 합은 모든 혼합 내시 균형 $x$에서의 $\sum_{i \in I} u_i(x)$ 이상이다.
5. (지배되는 전략) $a \in S_i$가 [[mixed-dominance-and-best-responses|혼합 지배]]되고 $p$가 상관 균형이면 모든 $t \in S_{-i}$에서 $p(a, t) = 0$이다. 특히 $a$가 다른 순수 전략으로 [[dominated-strategy|강하게 지배]]될 때 그렇다.
6. (이득 바꾸기) $i \in I$마다 실수 $\lambda_i > 0$과 함수 $g_i : S_{-i} \to \mathbb{R}$가 있고 모든 $s \in S$에서 $u_i'(s) = \lambda_i u_i(s) + g_i(s_{-i})$이면, $S_1, \dots, S_N$과 $u_1', \dots, u_N'$의 게임과 처음 게임은 상관 균형이 같다.
7. (작은 경우)
   - (i) $N = 1$이면, $p$가 상관 균형인 것은 정확히 $p(s) > 0$인 모든 $s \in S$와 모든 $s' \in S$에서 $u_1(s') \le u_1(s)$일 때이다.
   - (ii) 모든 $i \in I$에서 $|S_i| = 1$이면 $\operatorname{PM}(S)$의 원소는 하나이고 그것이 상관 균형이다.
:::

:::english
We take a finite game among the strategic form games together with its mixed extension, and use the notation of those two entries. Thus the set of players is $I = \{1, \dots, N\}$, the sets of strategies are nonempty finite sets $S_1, \dots, S_N$, the set of all strategy profiles is $S$, the payoff functions are $u_1, \dots, u_N$, the set of all mixed strategy profiles is $X$, and $S_{-i}$, $(a, t)$, $\delta_a$, $x_{-i}$, $m_x$ are also as in those entries. Sums are sums over finite sets, and the set $\operatorname{PM}(S)$ of all probability mass functions on a nonempty finite set is that of the entry on the entropy of a finite distribution. The value of $p \in \operatorname{PM}(S)$ is written $p(a, t)$ instead of $p((a, t))$.

**The difference made by changing a strategy.** For $p \in \operatorname{PM}(S)$, $i \in I$ and $a, b \in S_i$ we write
$$
\begin{aligned}
&\operatorname{inc}_i(p; a, b) \\
&\quad = \sum_{t \in S_{-i}} p(a, t) \\
&\qquad\quad \cdot \bigl(u_i(a, t) - u_i(b, t)\bigr).
\end{aligned}
$$
We have $\operatorname{inc}_i(p; a, a) = 0$.

**Correlated equilibria.** An element $p \in \operatorname{PM}(S)$ is a **correlated equilibrium** of this game exactly when
$$
\operatorname{inc}_i(p; a, b) \ge 0
$$
for every $i \in I$ and all $a, b \in S_i$. A correlated equilibrium is a probability mass function on $S$, while a mixed Nash equilibrium is an element of $X$. The two are linked by (2).

The following hold. Here $p \in \operatorname{PM}(S)$.

1. (Rules for changing) $p$ is a correlated equilibrium exactly when
   $$
   \begin{aligned}
   &\sum_{s \in S} p(s)\,u_i(\varphi(s(i)), s_{-i}) \\
   &\quad \le \sum_{s \in S} p(s)\,u_i(s)
   \end{aligned}
   $$
   for every $i \in I$ and every function $\varphi : S_i \to S_i$.
2. (Relation to mixed Nash equilibria) Let $x \in X$.
   - (i) For every $i \in I$ and all $a, b \in S_i$,
     $$
     \begin{aligned}
     &\operatorname{inc}_i(m_x; a, b) \\
     &\quad = x_i(a)\bigl(u_i(\delta_a, x_{-i}) \\
     &\qquad\qquad - u_i(\delta_b, x_{-i})\bigr).
     \end{aligned}
     $$
   - (ii) $m_x$ is a correlated equilibrium exactly when $x$ is a mixed Nash equilibrium.
   - (iii) Let $s_0 \in S$ and $p(s_0) = 1$. Then $p$ is a correlated equilibrium exactly when $s_0$ is a pure Nash equilibrium.
   - (iv) Every finite game has a correlated equilibrium.
3. (The shape of the set of correlated equilibria)
   - (i) If $r$ is a natural number, $p_1, \dots, p_r$ are correlated equilibria and $\lambda \in \operatorname{Mix}_r$, then the function whose value at $s$ is $\lambda_1 p_1(s) + \cdots + \lambda_r p_r(s)$ is a correlated equilibrium. $\operatorname{Mix}_r$ is that of the entry on matrix games.
   - (ii) Let $M = |S|$ and let $h : \{1, \dots, M\} \to S$ be a bijection. The set $P_h$ of all $p \circ h$ with $p$ a correlated equilibrium is a nonempty polyhedron in $\mathbb{R}^M$, a convex set, and a compact subset of $\mathbb{R}^M$.
4. (Maximizing a linear expression in the payoffs) If $c : S \to \mathbb{R}$ is a function, then among the correlated equilibria $p$ there is one for which $\sum_{s \in S} c(s)\,p(s)$ is largest. With $h$ and $P_h$ as in (3)(ii), the $p \circ h$ for such $p$ are exactly the optimal solutions of the linear program of maximizing $\langle c \circ h, z \rangle$ over $P_h$. In particular, taking $c(s) = \sum_{i \in I} u_i(s)$, there is a correlated equilibrium with the largest sum of payoffs, and that sum is at least $\sum_{i \in I} u_i(x)$ for every mixed Nash equilibrium $x$.
5. (Dominated strategies) If some mixed strategy dominates $a \in S_i$ and $p$ is a correlated equilibrium, then $p(a, t) = 0$ for every $t \in S_{-i}$. In particular this holds when $a$ is strictly dominated by another pure strategy.
6. (Changing the payoffs) If for each $i \in I$ there are a real number $\lambda_i > 0$ and a function $g_i : S_{-i} \to \mathbb{R}$ with $u_i'(s) = \lambda_i u_i(s) + g_i(s_{-i})$ for every $s \in S$, then the game with $S_1, \dots, S_N$ and $u_1', \dots, u_N'$ and the original game have the same correlated equilibria.
7. (Small cases)
   - (i) If $N = 1$, then $p$ is a correlated equilibrium exactly when $u_1(s') \le u_1(s)$ for every $s \in S$ with $p(s) > 0$ and every $s' \in S$.
   - (ii) If $|S_i| = 1$ for every $i \in I$, then $\operatorname{PM}(S)$ has exactly one element, and it is a correlated equilibrium.
:::

## 직관

혼합 전략 프로필에서는 사람마다 따로 확률을 정하고, 프로필 하나가 나올 확률은 그 확률들의 곱입니다. 상관 균형은 이 제약을 풀어, 프로필 전체 위의 아무 확률 질량 함수 $p$에서 시작합니다. 이렇게 읽을 수 있습니다. 누군가가 $p$에 따라 프로필 $s$를 하나 뽑고, 사람 $i$에게는 $s(i)$만 알려 줍니다. $a$를 전해 들은 사람 $i$가 $a$ 대신 $b$를 골라 나아질 수 있는지가 부등식 $\operatorname{inc}_i(p; a, b) \ge 0$이 묻는 것입니다.

왜 $a$마다 따로 물을까요? $a$를 전해 들었다는 것이 남들이 무엇을 전해 들었는지에 대한 정보가 되기 때문입니다. $a$를 전해 들을 확률 $\sum_{t} p(a, t)$가 양수이면 $\operatorname{inc}_i(p; a, b)$를 이 확률로 나눈 것이, $a$를 전해 들었다는 조건 아래에서 $a$를 따를 때와 $b$로 바꿀 때의 이득의 평균의 차입니다. 확률이 $0$이면 부등식은 $0 \ge 0$이어서 아무것도 요구하지 않습니다.

$p$가 곱의 꼴이면 $a$를 전해 들어도 남들에 대해 새로 알게 되는 것이 없습니다. 그래서 부등식이 혼합 내시 균형의 조건으로 돌아갑니다. 곱이라는 조건을 뺀 덕분에 얻는 것도 있습니다. 혼합 내시 균형의 조건에는 확률들의 곱이 들어 있지만, 상관 균형의 조건은 $p$에 대한 일차부등식뿐입니다. 상관 균형 전체가 다면체이고 (4)가 선형계획 문제가 되는 까닭입니다.

## 증명

유한집합 위의 합의 성질은 "유한 합의 (번호)"로 인용한다. 전략형 게임의 (1)의 (iii)에 의해 $S_i \times S_{-i}$의 순서쌍을 프로필 $(a, t)$로 보내는 함수는 $S$로의 전단사이므로, 유한 합의 (3)과 (7)에 의해 모든 함수 $f : S \to \mathbb{R}$에서
$$
\begin{aligned}
&\sum_{s \in S} f(s) \\
&\quad = \sum_{a \in S_i} \sum_{t \in S_{-i}} f((a, t))
\end{aligned}
$$
이다. 이것을 "사람 $i$로 나누기"라 하자.

**(1)의 증명.** $\varphi : S_i \to S_i$라 하자. $s = (a, t)$이면 $s(i) = a$, $s_{-i} = t$이므로 사람 $i$로 나누면
$$
\begin{aligned}
&\sum_{s \in S} p(s)\bigl(u_i(s) - u_i(\varphi(s(i)), s_{-i})\bigr) \\
&\quad = \sum_{a \in S_i} \operatorname{inc}_i(p; a, \varphi(a))
\end{aligned}
$$
이다. $p$가 상관 균형이면 오른쪽의 항이 모두 $0$ 이상이므로 적힌 부등식이 성립한다. 거꾸로 모든 $\varphi$에서 적힌 부등식이 성립한다고 하고 $a, b \in S_i$라 하자. $\varphi(a) = b$이고 $a$가 아닌 $a'$에서는 $\varphi(a') = a'$인 함수를 쓰면, $\operatorname{inc}_i(p; a', a') = 0$이므로 오른쪽은 $\operatorname{inc}_i(p; a, b)$이다. 따라서 $\operatorname{inc}_i(p; a, b) \ge 0$이다.

**(2)의 증명.** (i) 혼합 확장의 (3)의 (i)에 의해 $m_x((a, t)) = x_i(a)\,m_{x_{-i}}(t)$이고, 그 (ii)에 의해 $u_i(\delta_a, x_{-i}) = \sum_{t \in S_{-i}} m_{x_{-i}}(t)\,u_i(a, t)$이다. $b$에 대한 식도 같다. 유한 합의 (4)의 (i)로 $x_i(a)$를 묶어 내면 적힌 등식이다.

(ii) $x_i(a) \ge 0$이고, $x_i(a) = 0$이면 (i)의 오른쪽은 $0$이다. 그래서 $m_x$가 상관 균형인 것은 정확히 모든 $i$와 $a \in \operatorname{supp} x_i$, $b \in S_i$에서 $u_i(\delta_b, x_{-i}) \le u_i(\delta_a, x_{-i})$일 때이다. 이것은 혼합 내시 균형과 그 판정의 (2)의 (c)이다.

(iii) $p$의 값은 $0$ 이상이고 합이 $1$이므로 $s \ne s_0$이면 $p(s) = 0$이다. 혼합 확장의 (1)의 (i)과 (iii)에 의해 $m_{\delta(s_0)}$은 $\operatorname{PM}(S)$의 원소이고 $s_0$에서만 양수이므로 $m_{\delta(s_0)} = p$이다. (ii)에 의해 $p$가 상관 균형인 것은 정확히 $\delta(s_0)$이 혼합 내시 균형일 때이고, 혼합 내시 균형과 그 판정의 (4)에 의해 이것은 $s_0$이 순수 내시 균형이라는 말이다.

(iv) [[nash-existence-theorem|내시의 존재 정리]]의 (2)에 의해 혼합 내시 균형 $x$가 있고, (ii)에 의해 $m_x$는 상관 균형이다.

**(3)의 증명.** (i) 적힌 함수를 $q$라 하자. $q(s) \ge 0$이고, $p_j$마다 합이 $1$이므로 유한 합의 (4)의 (i)에 의해 $q$의 합은 $\lambda_1 + \cdots + \lambda_r = 1$이다. 같은 성질에 의해
$$
\begin{aligned}
&\operatorname{inc}_i(q; a, b) \\
&\quad = \sum_{j=1}^{r} \lambda_j \operatorname{inc}_i(p_j; a, b) \\
&\quad \ge 0
\end{aligned}
$$
이다.

(ii) 유한 확률분포의 엔트로피의 (2)에 의해 $p \in \operatorname{PM}(S)$이면 $p \circ h \in \operatorname{Mix}_M$이고, $z \in \operatorname{Mix}_M$이면 $z \circ h^{-1} \in \operatorname{PM}(S)$이다. $i \in I$, $a, b \in S_i$에 대하여, $k$번째 값이 $h(k)(i) = a$이면 $u_i(b, h(k)_{-i}) - u_i(h(k))$이고 $h(k)(i) \ne a$이면 $0$인 $\mathbb{R}^M$의 원소를 $d_{i,a,b}$라 하자. 사람 $i$로 나누고 유한 합의 (3)을 쓰면 $\operatorname{inc}_i(p; a, b) = -\langle d_{i,a,b}, p \circ h \rangle$이다. 따라서
$$
\begin{aligned}
&P_h = \{z \in \operatorname{Mix}_M : \\
&\quad \text{모든 } i \in I,\ a, b \in S_i \text{에서} \\
&\quad \langle d_{i,a,b}, z \rangle \le 0\}
\end{aligned}
$$
이다. $\operatorname{Mix}_M$은 다면체의 (4)의 (ii)의 셋째 꼴이고, 부등식 하나로 정해지는 $\{z : \langle d_{i,a,b}, z \rangle \le 0\}$은 다면체의 정의에 의해 다면체이다. $(i, a, b)$는 유한 개이므로 다면체의 (4)의 (i)에 의해 $P_h$는 다면체이다. 다면체의 (5)에 의해 $P_h$는 볼록이고 닫혀 있으며, $\operatorname{Mix}_M$이 콤팩트이므로(행렬 게임의 (1)의 (ii)) [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 $P_h$는 콤팩트이다. (2)의 (iv)에 의해 공집합이 아니다.

**(4)의 증명.** $p$가 상관 균형이고 $z = p \circ h$이면 유한 합의 (3)에 의해 $\sum_{s \in S} c(s)\,p(s) = \langle c \circ h, z \rangle$이다. $c$의 가장 큰 값을 $C$라 하면 $z \ge 0$이고 성분의 합이 $1$이므로 이 수는 $C$ 이하이다. $P_h$는 공집합이 아닌 다면체이므로 [[strong-duality-theorem|강 쌍대성 정리]]의 (3)에 의해 $\langle c \circ h, z \rangle$는 $P_h$ 위에서 최댓값을 갖는다. 최댓값을 주는 $z$가 선형계획 문제의 최적해이고, $p \circ h = z$인 $p$가 찾는 상관 균형이다. $c = \sum_{i \in I} u_i$이고 $x$가 혼합 내시 균형이면 (2)의 (ii)에 의해 $m_x$는 상관 균형이고, 혼합 확장의 이득의 정의와 유한 합의 (7)에 의해 $\sum_{s \in S} c(s)\,m_x(s) = \sum_{i \in I} u_i(x)$이다.

**(5)의 증명.** $y \in \operatorname{PM}(S_i)$가 $a$를 혼합 지배한다고 하자. 혼합 확장의 (3)의 (ii)에 의해 $u_i(y, \delta(t)) = \sum_{b \in S_i} y(b)\,u_i(b, t)$이고 $\sum_{b \in S_i} y(b) = 1$이므로, 유한 합의 (4)의 (i)과 (7)에 의해
$$
\begin{aligned}
&\sum_{b \in S_i} y(b) \operatorname{inc}_i(p; a, b) \\
&\quad = \sum_{t \in S_{-i}} p(a, t) \\
&\qquad\quad \cdot \bigl(u_i(a, t) - u_i(y, \delta(t))\bigr)
\end{aligned}
$$
이다. 왼쪽은 $0$ 이상이다. 오른쪽에서 괄호 안은 모두 음수이고 $p(a, t) \ge 0$이므로 모든 항이 $0$ 이하이다. 그래서 모든 항이 $0$이고, 모든 $t$에서 $p(a, t) = 0$이다. 강하게 지배되는 순수 전략이 혼합 지배된다는 것은 혼합 지배와 최적 대응의 (1)의 (i)이다.

**(6)의 증명.** $t \in S_{-i}$이면 $u_i'(a, t) - u_i'(b, t) = \lambda_i\bigl(u_i(a, t) - u_i(b, t)\bigr)$이다. 그래서 새 게임에서의 $\operatorname{inc}_i(p; a, b)$는 처음 게임에서의 것의 $\lambda_i$배이고, $\lambda_i > 0$이므로 부호가 같다.

**(7)의 증명.** (i) $S_{-1}$의 원소는 공집합인 함수 하나이므로 $\operatorname{inc}_1(p; a, b) = p(a, \emptyset)\bigl(u_1(a, \emptyset) - u_1(b, \emptyset)\bigr)$이다. 이것이 $0$ 이상인 것은 정확히 $p(a, \emptyset) = 0$이거나 $u_1(b, \emptyset) \le u_1(a, \emptyset)$일 때이고, $S$의 원소는 모두 $(a, \emptyset)$의 꼴이다. (ii) 전략형 게임의 (2)에 의해 $|S| = 1$이므로 $\operatorname{PM}(S)$의 원소는 값이 $1$인 함수 하나이다. $a, b \in S_i$이면 $a = b$이므로 $\operatorname{inc}_i(p; a, b) = 0$이다.

## 예시와 반례

:::example[두 순수 내시 균형을 반씩 섞은 상관 균형]
$A = \begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$, $B = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$로 적은 게임에서 $(1, 1)$과 $(2, 2)$는 순수 내시 균형입니다. (2)의 (iii)과 (3)의 (i)에 의해 $p(1, 1) = p(2, 2) = \frac{1}{2}$이고 나머지에서 $0$인 $p$는 상관 균형입니다. 두 사람의 이득의 평균은 모두 $\frac{3}{2}$입니다. 이 $p$는 어떤 혼합 전략 프로필 $x$의 $m_x$도 아닙니다. $m_x(1, 1) > 0$이고 $m_x(2, 2) > 0$이면 네 확률이 모두 양수여서 $m_x(1, 2) > 0$이기 때문입니다. 이 게임의 섞는 혼합 내시 균형은 $y = \bigl(\frac{2}{3}, \frac{1}{3}\bigr)$, $x = \bigl(\frac{1}{3}, \frac{2}{3}\bigr)$일 때의 $(y, x)$이고, 그때의 이득은 모두 $\frac{2}{3}$입니다.
:::

:::example[상관 균형이 하나뿐인 게임]
$A = \begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}$일 때 행렬 $A$, $-A$로 적은 게임을 봅시다. 사람 $1$의 부등식은 $2p(1, 1) - 2p(1, 2) \ge 0$과 $2p(2, 2) - 2p(2, 1) \ge 0$이고, 사람 $2$의 부등식은 $2p(2, 1) - 2p(1, 1) \ge 0$과 $2p(1, 2) - 2p(2, 2) \ge 0$입니다. 이어 쓰면
$$
\begin{aligned}
p(1, 1) &\ge p(1, 2) \ge p(2, 2) \\
&\ge p(2, 1) \ge p(1, 1)
\end{aligned}
$$
이므로 네 확률은 모두 $\frac{1}{4}$입니다. 상관 균형은 두 사람이 반씩 섞는 혼합 내시 균형이 정하는 것 하나뿐입니다.
:::

:::counterexample[모든 프로필의 확률이 같지만 상관 균형이 아닌 분포]
첫 예시의 게임에서 $p$의 값이 모두 $\frac{1}{4}$이면 $\operatorname{inc}_1(p; 2, 1) = \frac{1}{4}(0 - 2) + \frac{1}{4}(1 - 0) = -\frac{1}{4} < 0$입니다. 전략 $2$를 전해 들은 사람 $1$은 $1$로 바꾸는 것이 낫습니다. $p$는 상관 균형이 아닙니다.
:::

:::counterexample[상관 균형이지만 두 사람의 이득이 모두 가장 큰 칸이 아닌 경우]
상관 균형은 이득이 큰 프로필에 확률을 두라는 조건이 아닙니다. $A = \begin{pmatrix} 2 & 0 \\ 3 & 1 \end{pmatrix}$, $B = A^T$로 적은 게임에서는 두 사람 모두 전략 $2$가 $1$을 강하게 지배합니다. (5)에 의해 상관 균형은 $p(2, 2) = 1$인 것 하나뿐이고 이득은 모두 $1$입니다. 프로필 $(1, 1)$에서는 두 사람의 이득이 모두 $2$이지만 상관 균형은 이 프로필에 양의 확률을 두지 못합니다.
:::

## 확인 질문

:::check[(1)에서 $\varphi$를 상수함수로만 두어도 같은 조건입니까?]
아닙니다. 상수함수만 쓰면 "무엇을 전해 듣든 $b$를 고른다"는 바꾸기만 막습니다. $A = \begin{pmatrix} 1 & 0 \\ 0 & 2 \\ 2 & 0 \end{pmatrix}$이고 $B$가 영행렬인 게임에서 $p(1, 1) = p(2, 2) = \frac{1}{2}$이라 합시다. 사람 $1$의 이득의 평균은 $\frac{3}{2}$이고, 언제나 $1$, $2$, $3$을 고르면 $\frac{1}{2}$, $1$, $1$이므로 상수함수로는 나아지지 않습니다. 사람 $2$의 이득은 언제나 $0$입니다. 그러나 $1$을 전해 들었을 때만 $3$으로 바꾸면 평균이 $2$가 됩니다. $\operatorname{inc}_1(p; 1, 3) = \frac{1}{2}(1 - 2) < 0$이므로 $p$는 상관 균형이 아닙니다.
:::

:::check[상관 균형 $p$에서 두 사람의 전략의 확률을 따로 구해 만든 혼합 전략 프로필은 혼합 내시 균형입니까?]
아닐 수 있습니다. 첫 예시의 $p$에서 두 사람은 저마다 전략 $1$과 $2$를 확률 $\frac{1}{2}$씩으로 전해 듣습니다. 그래서 만든 프로필은 $y = x = \bigl(\frac{1}{2}, \frac{1}{2}\bigr)$인데, $Ax = \bigl(1, \frac{1}{2}\bigr)$이므로 사람 $1$은 $1$만 고르는 것이 낫고 이것은 혼합 내시 균형이 아닙니다. 확률을 따로 구하면 두 사람의 전략이 함께 움직인다는 정보가 사라집니다.
:::
