---
title: 혼합 내시 균형과 그 판정
title_en: Mixed Nash Equilibria and a Criterion for Them
aliases: [혼합 내시 균형, 혼합 전략 내시 균형, 최적 대응 조건, 이득 같음의 원리, mixed Nash equilibrium, Nash equilibrium in mixed strategies, best response condition, indifference principle]
kind: theorem
proof: full
field: game-theory
msc: ["91A10", "91A06"]
level: undergrad
summary: 유한 게임의 혼합 내시 균형을 혼합 확장의 순수 내시 균형으로 정의한다. 어떤 혼합 전략 프로필이 혼합 내시 균형인지는 순수 전략으로 바꾸는 유한 개의 경우만 보면 되고, 이는 사람마다 확률이 양수인 순수 전략이 모두 가장 큰 이득을 준다는 것과 같다.
requires: [strategic-form-game, pure-nash-equilibrium, dominated-strategy, mixed-extension-of-a-game, entropy-of-a-finite-distribution, maximum-of-finite-set, image-of-finite-set, sum-over-a-finite-set, order-properties-of-reals, matrix, finite-set]
sources:
  - ref: apt-strategic-games
    loc: "4 Mixed extension, Lemma 4.1, Exercise 5, p.12; p.13"
    checked: original
    note: "혼합 확장의 내시 균형을 처음 유한 게임의 'Nash equilibrium in mixed strategies' 라 한다. Lemma 4.1 은 (2)의 (a), (b)와, supp 의 원소에서는 이득이 같고 그 밖에서는 넘지 않는다는 (3)의 조건이 같은 말이라는 것이고, 증명은 Exercise 5 로 남아 있다. 보조정리 뒤의 문장은 순수 내시 균형이 혼합 확장의 내시 균형이라고 적는다((4)). p.13 은 이 보조정리로 두 사람 게임의 균형을 구한다."
  - ref: von-stengel-two-player-equilibria
    loc: "2 Bimatrix games and the best response condition, Proposition 1 과 그 증명, p.3–5"
    checked: original
    note: "두 사람 게임에서 (1)의 동치를 진술하고, 이득이 순수 전략의 이득의 가중평균이라는 것으로 증명한다. p.4 는 사람이 여럿이어도 같은 증명이 된다고 적는다. 이 항목의 증명도 같은 생각이다. 예시 '행이 셋이고 열이 둘인 게임의 혼합 내시 균형' 은 p.3–4 의 3 × 2 게임 (3)과 같은 방법(확률이 양수인 자리의 이득을 같게 놓기)을 쓴다. p.5 는 같은 게임에서 행 1 과 행 3 의 이득을 같게 놓으면 행 2 의 이득이 더 커서 균형이 되지 않는다고 적는다. 반례 '확률이 양수인 자리의 이득은 같지만 균형이 아닌 프로필' 과 같은 현상이다."
  - ref: bonanno-game-theory
    loc: "5.2절, Definition 5.5, p.192, Remark 5.2, p.194; 5.3절, 첫 문단과 Remark 5.3, p.195, Theorem 5.2 와 그 뒤, p.196–198, Remark 5.4, p.198; Exercise 5.8, p.208"
    checked: original
    note: "Definition 5.5 가 혼합 내시 균형의 정의이다. Remark 5.2 는 순수 내시 균형이 혼합 내시 균형이기도 하다고 적는다. 5.3절 첫 문단은 다른 순수 전략으로 강하게 지배되는 순수 전략이 내시 균형에서 양의 확률을 갖지 않는다고 적는다((5)). Remark 5.3 은 강하게 지배되는 전략을 되풀이해 지운 게임에서 균형을 찾아도 된다고 적는다. Theorem 5.2 는 supp 의 순수 전략들이 균형에서 같은 이득을 준다는 것이다. 반례 '확률이 양수인 자리의 이득은 같지만 균형이 아닌 프로필' 은 p.198 의 Table 5.6 의 예와 같은 발상이다. 둘째 확인 질문은 Remark 5.4 와 같은 물음을 다룬다. Exercise 5.8 은 3 × 2 게임의 혼합 내시 균형을 찾는 문제로, 예시 '행이 셋이고 열이 둘인 게임의 혼합 내시 균형' 과 같은 종류이다."
  - ref: knight-game-theory-course
    loc: "Chapter 6 - Nash equilibria in mixed strategies, Theorem of equality of payoffs 와 그 증명, Content/Chapter_06-Nash_Equilibria_in_mixed_strategies.md:103–142"
    checked: original
    note: "균형에서 supp 의 순수 전략들이 같은 이득을 준다는 것((3))을 귀류법으로 증명한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[strategic-form-game|전략형 게임]] 가운데 유한 게임 하나와 그 [[mixed-extension-of-a-game|혼합 확장]]을 그 두 항목의 기호로 쓴다. 곧 사람의 집합은 $I = \{1, \dots, N\}$, 전략의 집합은 $S_1, \dots, S_N$, 전략 프로필 전체의 집합은 $S$, 혼합 전략 프로필 전체의 집합은 $X$이고, $\operatorname{PM}(S_i)$, $\operatorname{supp}$, $\delta_a$, $\delta(s)$, $x_{-i}$, $(y, r)$도 그 항목들의 것이다. 최적 대응과 순수 내시 균형은 [[pure-nash-equilibrium|최적 대응과 순수 내시 균형]]의 것이다.

**혼합 내시 균형.** 혼합 확장은 전략형 게임이다. $x \in X$가 처음 유한 게임의 **혼합 내시 균형**(mixed Nash equilibrium)인 것은 정확히 $x$가 혼합 확장의 순수 내시 균형일 때, 곧 모든 $i \in I$와 모든 $y \in \operatorname{PM}(S_i)$에서
$$
u_i(y, x_{-i}) \le u_i(x)
$$
일 때이다. $r \in X_{-i}$에 대한 $y \in \operatorname{PM}(S_i)$의 최적 대응도 혼합 확장에서의 것을 뜻한다.

$i \in I$, $r \in X_{-i}$일 때
$$
M_i(r) = \max_{a \in S_i} u_i(\delta_a, r)
$$
로 쓴다. $S_i$가 공집합이 아닌 유한집합이므로 이 최댓값이 있다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)). 다음이 성립한다.

1. (혼합 전략인 최적 대응) $i \in I$, $r \in X_{-i}$, $y \in \operatorname{PM}(S_i)$라 하자.
   - (i) $u_i(y, r) \le M_i(r)$이고, $u_i(\delta_a, r) = M_i(r)$인 $a \in S_i$가 있다.
   - (ii) 다음 셋은 서로 같은 말이다. (a) $y$는 $r$에 대한 최적 대응이다. (b) $u_i(y, r) = M_i(r)$이다. (c) 모든 $a \in \operatorname{supp} y$에서 $u_i(\delta_a, r) = M_i(r)$이다.
2. (판정) $x \in X$에 대하여 다음 넷은 서로 같은 말이다.
   - (a) $x$는 혼합 내시 균형이다.
   - (b) 모든 $i \in I$와 모든 $a \in S_i$에서 $u_i(\delta_a, x_{-i}) \le u_i(x)$이다.
   - (c) 모든 $i \in I$와 모든 $a \in \operatorname{supp} x_i$에서 $u_i(\delta_a, x_{-i}) = M_i(x_{-i})$이다.
   - (d) 모든 $i \in I$에서 $u_i(x) = M_i(x_{-i})$이다.
3. (확률이 양수인 자리의 이득) $x$가 혼합 내시 균형이면, $a \in \operatorname{supp} x_i$일 때 $u_i(\delta_a, x_{-i}) = u_i(x)$이고, $a \in S_i$이고 $a \notin \operatorname{supp} x_i$일 때 $u_i(\delta_a, x_{-i}) \le u_i(x)$이다.
4. (순수 내시 균형) $s \in S$가 처음 게임의 순수 내시 균형인 것은 정확히 $\delta(s)$가 혼합 내시 균형일 때이다.
5. (강하게 지배되는 순수 전략) $a, b \in S_i$이고 처음 게임에서 $b$가 $a$를 [[dominated-strategy|강하게 지배한다]]고 하자.
   - (i) 모든 $r \in X_{-i}$에서 $u_i(\delta_a, r) < u_i(\delta_b, r)$이다.
   - (ii) $y \in \operatorname{PM}(S_i)$가 어떤 $r \in X_{-i}$에 대한 최적 대응이면 $y(a) = 0$이다. 특히 모든 혼합 내시 균형 $x$에서 $x_i(a) = 0$이다.
6. (이득과 이름을 바꿀 때)
   - (i) $i \in I$마다 실수 $\lambda_i > 0$과 함수 $g_i : S_{-i} \to \mathbb{R}$가 있고 모든 $s \in S$에서 $u_i'(s) = \lambda_i u_i(s) + g_i(s_{-i})$이면, $S_1, \dots, S_N$과 $u_1', \dots, u_N'$의 게임과 처음 게임은 혼합 내시 균형이 같다.
   - (ii) 전단사 $\beta_1, \dots, \beta_N$으로 전략의 이름을 바꾼 게임에서, $x \in X$가 처음 게임의 혼합 내시 균형인 것은 정확히 $i$에서의 값이 $x_i \circ \beta_i^{-1}$인 프로필이 이름을 바꾼 게임의 혼합 내시 균형일 때이다.
7. (한 사람) $N = 1$이면 $x \in X$가 혼합 내시 균형인 것은 정확히 모든 $a \in \operatorname{supp} x_1$과 모든 $b \in S_1$에서 $u_1(\delta_b, \emptyset) \le u_1(\delta_a, \emptyset)$일 때이다.
:::

:::english
We take a finite game among the strategic form games together with its mixed extension, and use the notation of those two entries. Thus the set of players is $I = \{1, \dots, N\}$, the sets of strategies are $S_1, \dots, S_N$, the set of all strategy profiles is $S$, the set of all mixed strategy profiles is $X$, and $\operatorname{PM}(S_i)$, $\operatorname{supp}$, $\delta_a$, $\delta(s)$, $x_{-i}$, $(y, r)$ are also as in those entries. Best responses and pure Nash equilibria are those of the entry on best responses and pure Nash equilibria.

**Mixed Nash equilibria.** The mixed extension is a strategic form game. An element $x \in X$ is a **mixed Nash equilibrium** of the original finite game exactly when $x$ is a pure Nash equilibrium of the mixed extension, that is, when
$$
u_i(y, x_{-i}) \le u_i(x)
$$
for every $i \in I$ and every $y \in \operatorname{PM}(S_i)$. That $y \in \operatorname{PM}(S_i)$ is a best response to $r \in X_{-i}$ is also meant in the mixed extension.

For $i \in I$ and $r \in X_{-i}$ we write
$$
M_i(r) = \max_{a \in S_i} u_i(\delta_a, r).
$$
This maximum exists because $S_i$ is a nonempty finite set. The following hold.

1. (Best responses that are mixed strategies) Let $i \in I$, $r \in X_{-i}$ and $y \in \operatorname{PM}(S_i)$.
   - (i) $u_i(y, r) \le M_i(r)$, and there is an $a \in S_i$ with $u_i(\delta_a, r) = M_i(r)$.
   - (ii) The following three are equivalent. (a) $y$ is a best response to $r$. (b) $u_i(y, r) = M_i(r)$. (c) $u_i(\delta_a, r) = M_i(r)$ for every $a \in \operatorname{supp} y$.
2. (Criterion) For $x \in X$ the following four are equivalent.
   - (a) $x$ is a mixed Nash equilibrium.
   - (b) $u_i(\delta_a, x_{-i}) \le u_i(x)$ for every $i \in I$ and every $a \in S_i$.
   - (c) $u_i(\delta_a, x_{-i}) = M_i(x_{-i})$ for every $i \in I$ and every $a \in \operatorname{supp} x_i$.
   - (d) $u_i(x) = M_i(x_{-i})$ for every $i \in I$.
3. (Payoffs where the probability is positive) If $x$ is a mixed Nash equilibrium, then $u_i(\delta_a, x_{-i}) = u_i(x)$ for $a \in \operatorname{supp} x_i$, and $u_i(\delta_a, x_{-i}) \le u_i(x)$ for $a \in S_i$ with $a \notin \operatorname{supp} x_i$.
4. (Pure Nash equilibria) $s \in S$ is a pure Nash equilibrium of the original game exactly when $\delta(s)$ is a mixed Nash equilibrium.
5. (Strictly dominated pure strategies) Let $a, b \in S_i$ and suppose that $b$ strictly dominates $a$ in the original game.
   - (i) $u_i(\delta_a, r) < u_i(\delta_b, r)$ for every $r \in X_{-i}$.
   - (ii) If $y \in \operatorname{PM}(S_i)$ is a best response to some $r \in X_{-i}$, then $y(a) = 0$. In particular $x_i(a) = 0$ for every mixed Nash equilibrium $x$.
6. (Changing payoffs and names)
   - (i) If for each $i \in I$ there are a real number $\lambda_i > 0$ and a function $g_i : S_{-i} \to \mathbb{R}$ with $u_i'(s) = \lambda_i u_i(s) + g_i(s_{-i})$ for every $s \in S$, then the game with $S_1, \dots, S_N$ and $u_1', \dots, u_N'$ and the original game have the same mixed Nash equilibria.
   - (ii) In the game obtained by renaming the strategies with bijections $\beta_1, \dots, \beta_N$, $x \in X$ is a mixed Nash equilibrium of the original game exactly when the profile whose value at $i$ is $x_i \circ \beta_i^{-1}$ is a mixed Nash equilibrium of the renamed game.
7. (One player) If $N = 1$, then $x \in X$ is a mixed Nash equilibrium exactly when $u_1(\delta_b, \emptyset) \le u_1(\delta_a, \emptyset)$ for every $a \in \operatorname{supp} x_1$ and every $b \in S_1$.
:::

## 직관

혼합 내시 균형은 새 정의가 아닙니다. 확률을 전략으로 하는 게임인 혼합 확장에 이미 있는 정의를 쓴 것입니다. 다만 정의 그대로 확인하려면 바꿀 수 있는 확률 $y$를 모두 살펴야 하고, 전략이 둘 이상이면 그런 $y$는 무한히 많습니다.

이득이 가중평균이라는 것이 이 어려움을 없앱니다. 남들의 확률을 붙들어 두면 내 이득은 순수 전략마다의 이득을 평균 낸 것이므로, 평균이 가장 커지려면 가장 큰 이득을 주는 순수 전략에만 확률을 두어야 합니다. 그래서 (2)의 (b)처럼 순수 전략으로 바꾸는 경우만 보아도 충분하고, 이것은 유한 개의 부등식입니다.

(3)은 혼합 내시 균형을 구할 때 쓰는 등식입니다. 내가 두 순수 전략에 모두 양의 확률을 두고 있다면 그 둘은 내게 같은 이득을 줍니다. 그런데 그 이득은 남의 확률로 정해집니다. 그러니 이 등식은 내 확률이 아니라 남의 확률에 대한 방정식입니다. 두 사람 게임이라면 사람 $1$의 이득이 같다는 식은 사람 $2$의 확률이 만족할 조건이고, 사람 $2$의 이득이 같다는 식은 사람 $1$의 확률이 만족할 조건입니다.

등식만으로는 모자랍니다. 확률이 $0$인 순수 전략이 더 큰 이득을 주지 않는다는 부등식도 확인해야 합니다.

## 증명

:::idea
혼합 확장의 가중평균((5))을 최댓값 $M_i(r)$에 쓴다. 가중평균이 최댓값과 같은 것은 정확히 확률이 양수인 자리의 이득이 모두 최댓값일 때이다.
:::

:::hint
$u_i(\delta_a, r) \le M_i(r)$가 모든 $a$에서 성립할 때, 가중평균 $u_i(y, r)$는 얼마를 넘을 수 없습니까? 등호는 언제 성립합니까?
:::

:::hint
(b)에서 (a)로 갈 때, 임의의 $y$의 이득 $u_i(y, x_{-i})$를 $u_i(\delta_a, x_{-i})$들로 적어 보세요.
:::

:::hint
(5)에서 $u_i(\delta_b, r) - u_i(\delta_a, r)$를 $t \in S_{-i}$에 대한 합으로 적으면 항마다 부호가 어떻습니까? 양수인 항이 있습니까?
:::

:::proof
**(1).** (i) $\{u_i(\delta_a, r) : a \in S_i\}$는 [[image-of-finite-set|유한집합의 상]]이고 공집합이 아니므로 최댓값 $M_i(r)$가 있고, 그 값을 주는 $a$가 있다. 모든 $a \in S_i$에서 $u_i(\delta_a, r) \le M_i(r)$이므로 게임의 혼합 확장의 (5)의 (i)에 의해 $u_i(y, r) \le M_i(r)$이다.

(ii) (b)이면 (i)에 의해 모든 $y' \in \operatorname{PM}(S_i)$에서 $u_i(y', r) \le M_i(r) = u_i(y, r)$이므로 (a)이다. (a)이면 (i)의 $a$에 대하여 $M_i(r) = u_i(\delta_a, r) \le u_i(y, r) \le M_i(r)$이므로 (b)이다. (b)와 (c)가 같은 말이라는 것은 게임의 혼합 확장의 (5)의 (i)에서 $M = M_i(r)$로 둔 등호의 조건이다.

**(2).** 최적 대응과 순수 내시 균형의 (1)의 (i)을 혼합 확장에 쓰면, (a)는 "모든 $i$에서 $x_i$가 $x_{-i}$에 대한 최적 대응이다"와 같은 말이다. [[strategic-form-game|전략형 게임]]의 (1)의 (ii)에 의해 $x = (x_i, x_{-i})$이므로, (1)의 (ii)에 의해 이것은 (c)와도 (d)와도 같은 말이다. (d)이면 $u_i(\delta_a, x_{-i}) \le M_i(x_{-i}) = u_i(x)$이므로 (b)이다. (b)이면 $M_i(x_{-i}) \le u_i(x)$이고 (1)의 (i)에 의해 $u_i(x) \le M_i(x_{-i})$이므로 (d)이다.

**(3).** (2)의 (c)와 (d)에 의해 $a \in \operatorname{supp} x_i$이면 $u_i(\delta_a, x_{-i}) = M_i(x_{-i}) = u_i(x)$이다. 나머지는 (2)의 (b)이다.

**(4).** $x = \delta(s)$라 하자. 게임의 혼합 확장의 (2)의 (ii)에 의해 $x_{-i} = \delta(s_{-i})$이고 $(\delta_a, x_{-i}) = \delta((a, s_{-i}))$이다. 그 (iii)에 의해 $u_i(\delta_a, x_{-i}) = u_i(a, s_{-i})$이고 $u_i(x) = u_i(s)$이다. 따라서 (2)의 (b)는 "모든 $i$와 $a \in S_i$에서 $u_i(a, s_{-i}) \le u_i(s)$", 곧 $s$가 순수 내시 균형이라는 말이다.

**(5).** (i) 게임의 혼합 확장의 (3)의 (ii)와 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (i)에 의해
$$
\begin{aligned}
&u_i(\delta_b, r) - u_i(\delta_a, r) \\
&= \sum_{t \in S_{-i}} m_r(t)\bigl(u_i(b, t) - u_i(a, t)\bigr)
\end{aligned}
$$
이다. $m_r(t) \ge 0$이고 $u_i(b, t) - u_i(a, t) > 0$이므로 항은 모두 $0$ 이상이다. $m_r \in \operatorname{PM}(S_{-i})$이므로 $m_r(t_0) > 0$인 $t_0$이 있고 그 항은 양수이다. 유한집합 위의 합의 (1)의 (iii)과 (5)의 (iii)에 의해 합은 그 항 이상이므로 양수이다.

(ii) (i)에 의해 $u_i(\delta_a, r) < u_i(\delta_b, r) \le M_i(r)$이므로 (1)의 (ii)의 (c)에 의해 $a \notin \operatorname{supp} y$, 곧 $y(a) = 0$이다. $x$가 혼합 내시 균형이면 $x_i$는 $x_{-i}$에 대한 최적 대응이다.

**(6).** (i) 게임의 혼합 확장의 (8)의 (i)에 의해, 두 게임의 혼합 확장의 이득은 최적 대응과 순수 내시 균형의 (4)가 말하는 관계에 있다. 곧 $u_i'(x)$는 $\lambda_i u_i(x)$에 $x_{-i}$만으로 정해지는 수를 더한 것이다. 그 (4)를 혼합 확장에 쓴다. (ii) 게임의 혼합 확장의 (8)의 (ii)에 의해 이름을 바꾼 게임의 혼합 확장은 처음 게임의 혼합 확장에서 이름을 바꾼 게임이므로, 최적 대응과 순수 내시 균형의 (5)를 쓴다.

**(7).** $N = 1$이면 $X_{-1} = \{\emptyset\}$이므로(전략형 게임의 (3)) $x_{-1} = \emptyset$이다. 적힌 조건은 모든 $a \in \operatorname{supp} x_1$에서 $u_1(\delta_a, \emptyset) = M_1(\emptyset)$이라는 말이고, 이것은 (2)의 (c)이다.
:::

## 예시와 반례

:::example[행이 셋이고 열이 둘인 게임의 혼합 내시 균형]
$$
\begin{aligned}
A &= \begin{pmatrix} 4 & 0 \\ 0 & 4 \\ 1 & 2 \end{pmatrix}, \\
B &= \begin{pmatrix} 0 & 3 \\ 6 & 0 \\ 5 & 5 \end{pmatrix}
\end{aligned}
$$
로 적은 게임에서 사람 $1$이 $y = \bigl(\frac{2}{3}, \frac{1}{3}, 0\bigr)$, 사람 $2$가 $x = \bigl(\frac{1}{2}, \frac{1}{2}\bigr)$을 쓴다고 합시다. $Ax = \bigl(2, 2, \frac{3}{2}\bigr)$이므로 가장 큰 이득은 $2$이고, $y$의 확률이 양수인 행 $1$, $2$가 모두 $2$를 줍니다. $B^T y = (2, 2)$이므로 두 열이 모두 가장 큰 이득 $2$를 줍니다. (2)의 (c)에 의해 $(y, x)$는 혼합 내시 균형입니다. $x$는 사람 $1$의 두 이득 $4x_1$과 $4x_2$를 같게 놓아, $y$는 사람 $2$의 두 이득 $6y_2$와 $3y_1$을 같게 놓아 얻었습니다.
:::

:::counterexample[확률이 양수인 자리의 이득은 같지만 균형이 아닌 프로필]
(3)의 등식만 확인하고 부등식을 빼면 안 됩니다. 위의 게임에서 $A$의 셋째 행만 $(3, 3)$으로 바꾸고 같은 $(y, x)$를 봅시다. $Ax = (2, 2, 3)$이 되어, 확률이 양수인 행 $1$, $2$의 이득은 여전히 같지만 행 $3$의 이득이 더 큽니다. (2)의 (b)가 성립하지 않으므로 혼합 내시 균형이 아닙니다.
:::

:::counterexample[약하게 지배되는 순수 전략]
(5)에서 "강하게"를 "약하게"로 바꾸면 성립하지 않습니다. [[dominated-strategy|지배되는 전략과 우월 전략]]의 (6)의 게임에서 두 사람의 전략 $1$은 약하게 지배되지만 $(1, 1)$은 순수 내시 균형입니다. (4)에 의해 $(\delta_1, \delta_1)$은 혼합 내시 균형이고, 두 사람 모두 전략 $1$에 확률 $1$을 둡니다.
:::

:::example[이득이 모두 같을 때]
모든 $u_i$가 상수함수이면 모든 $r$와 $a$에서 $u_i(\delta_a, r)$가 같은 수이므로, (2)의 (c)에 의해 모든 혼합 전략 프로필이 혼합 내시 균형입니다. 이때 전략이 둘 이상인 사람이 있으면 혼합 내시 균형은 무한히 많습니다.
:::

## 확인 질문

:::check[순수 내시 균형이 하나뿐이면 혼합 내시 균형도 하나뿐입니까?]
아닐 수 있습니다. 행렬
$$
\begin{aligned}
A &= \begin{pmatrix} 1 & -1 & -2 \\ -1 & 1 & -2 \\ -2 & -2 & 0 \end{pmatrix}, \\
B &= \begin{pmatrix} -1 & 1 & -2 \\ 1 & -1 & -2 \\ -2 & -2 & 0 \end{pmatrix}
\end{aligned}
$$
로 적은 게임의 순수 내시 균형은 $(3, 3)$ 하나입니다. 그런데 두 사람이 모두 $z = \bigl(\frac{1}{2}, \frac{1}{2}, 0\bigr)$을 쓰면 $Az = (0, 0, -2)$이고 $B^T z = (0, 0, -2)$이므로 (2)의 (c)에 의해 이것도 혼합 내시 균형입니다.
:::

:::check[혼합 내시 균형에서 확률이 양수인 순수 전략들의 이득이 모두 같다면, 섞지 말고 그 가운데 하나만 써도 균형입니까?]
그 사람의 이득은 변하지 않지만 균형이 깨질 수 있습니다. 첫째 예시에서 사람 $1$이 $y$ 대신 순수 전략 $1$만 쓰면 $B^T e_1 = (0, 3)$이 되어, 사람 $2$에게는 열 $2$가 더 좋습니다. 그러면 $x$가 최적 대응이 아닙니다. 이 예에서 $y$의 두 확률은 사람 $1$의 이득이 아니라 사람 $2$의 두 이득을 같게 맞춘 값입니다.
:::
