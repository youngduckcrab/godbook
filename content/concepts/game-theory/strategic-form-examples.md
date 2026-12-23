---
title: 전략형 게임의 예
title_en: Examples of Strategic Form Games
aliases: [죄수의 딜레마 꼴, 기여 게임, 동전 맞추기 꼴, 조정 게임, 성 대결, 가게 자리 게임, 위치 게임, 호텔링, prisoner's dilemma, public goods game, matching pennies, coordination game, battle of the sexes, location game, Hotelling]
kind: proposition
field: game-theory
msc: ["91A10", "91A05"]
level: undergrad
summary: 죄수의 딜레마 꼴, 여러 사람이 기여할지 고르는 게임, 동전 맞추기 꼴, 조정 게임을 수 하나하나가 아니라 부등식으로 정한 꼴로 적고, 순수 내시 균형과 퍼텐셜이 있는지를 구한다. 직선 위의 자리를 고르는 두 가게의 게임에서는 강하게 지배되는 전략을 양 끝에서부터 되풀이해 지우면 가운데 자리만 남는다는 것을 증명한다.
requires: [function, matrix, even-and-odd, mathematical-induction, finite-set, sum-over-a-finite-set, order-properties-of-reals, absolute-value, strategic-form-game, pure-nash-equilibrium, dominated-strategy, iterated-strict-dominance, potential-game]
proof: full
sources:
  - ref: apt-strategic-games
    loc: "2 Basic concepts, p.2–4; 3.1 Elimination of strictly dominated strategies, Example 3.3, p.6–7, Example 3.11, p.11"
    checked: original
    note: "p.2 의 'Prisoner’s Dilemma', 'Battle of the Sexes', 'Matching Pennies' 는 수를 정한 표이고 이 항목의 (1), (4), (3)이 정하는 꼴에 든다. (2)는 p.4 의 n 사람의 죄수의 딜레마에서 모든 사람의 k 를 c, l 을 1 − c 로 두고 이득에서 1 − c 를 뺀 게임이다. (5)의 게임과 이득의 식은 Example 3.3 의 것이다. 출처는 n = 2k + 1 일 때 k 번 만에 끝난다고 증명 없이 적으면서 남는 가운데 전략을 k 라 하는데, 자리가 1부터 n 까지이므로 남는 자리는 k + 1 이다. n 이 짝수인 경우를 포함해 증명은 이 사이트가 썼다. 예시 '자리가 다섯 개일 때의 이득' 의 표는 이 식에 n = 5 를 넣은 것이다. Example 3.11 은 구간 (0, 100) 에서 자리를 고르는 게임이고 균형이 (50, 50) 이다."
  - ref: knight-game-theory-course
    loc: "Chapter 2 - Normal Form Games, Content/Chapter_02-Normal_Form_Games.md:56–76, 101–110; Homework 2, Homework/Homework_2.md:35–49"
    checked: original
    note: "'Battle of the sexes', 'Prisoners’ Dilemma', 'Matching pennies' 가 수를 정한 표로 있다. Homework 2 의 문제 3 은 선분 [0, 1] 위에서 자리를 고르는 두 가게의 게임에서 최적 대응으로 내시 균형을 찾는 문제이고, (5)와 같은 종류이다."
  - ref: bonanno-game-theory
    loc: "1.2절, p.18–20; 1.6절, p.36; Exercise 1.4, p.44, Exercise 1.6, p.45"
    checked: original
    note: "죄수의 딜레마가 p.18–20 에, 동전 맞추기가 p.36 에 있다. Exercise 1.6 은 세 사람이 0, 3, 6 가운데 낸 돈을 두 배로 늘려 똑같이 나누는 게임이고, 저마다 내지 않는 것이 다른 전략을 강하게 지배한다. (2)와 같은 종류이다. Exercise 1.4 도 두 사람이 돈을 내는 같은 종류의 게임이다."
  - ref: de-jonge-automated-negotiation
    loc: "5.2.4 The Prisoner’s Dilemma, p.135–138; 5.2.5 Multiple Pure Nash Equilibria, p.138"
    checked: original
    note: "p.135 부터 죄수의 딜레마를 다루고, p.138 의 'Battle of the Sexes' 는 순수 내시 균형이 둘인 게임이다. 뒤의 표는 (4)가 정하는 꼴에 든다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
전략형 게임, 행렬 $A$, $B$로 적은 게임은 [[strategic-form-game|전략형 게임]]의 것이고, 순수 내시 균형은 [[pure-nash-equilibrium|최적 대응과 순수 내시 균형]], "강하게 지배한다"는 [[dominated-strategy|지배되는 전략과 우월 전략]], 전략 목록과 제거 과정, 끝 목록은 [[iterated-strict-dominance|강하게 지배되는 전략의 되풀이 제거]], 퍼텐셜은 [[potential-game|잠재 게임]]의 것이다. 아래의 게임 이름은 부등식으로 정한 꼴에 붙인 이름이다.

1. (죄수의 딜레마 꼴) $\alpha < \beta < \gamma < \delta$인 실수로 만든 [[matrix|행렬]]
   $$
   A = \begin{pmatrix} \gamma & \alpha \\ \delta & \beta \end{pmatrix}, \quad B = \begin{pmatrix} \gamma & \delta \\ \alpha & \beta \end{pmatrix}
   $$
   로 적은 게임을 생각하자.
   - (i) 두 사람 모두 전략 $2$가 전략 $1$을 강하게 지배한다. $(2, 2)$가 하나뿐인 순수 내시 균형이고, 두 사람 모두 $(1, 1)$에서의 이득 $\gamma$가 $(2, 2)$에서의 이득 $\beta$보다 크다.
   - (ii) 값이 $\Phi(1, 1) = 0$, $\Phi(1, 2) = \Phi(2, 1) = \delta - \gamma$, $\Phi(2, 2) = (\delta - \gamma) + (\beta - \alpha)$인 함수가 퍼텐셜이다.
2. (기여 게임) $N \ge 2$가 정수이고 $c$가 $\frac{1}{N} < c < 1$인 실수라 하자. 모든 $i \in \{1, \dots, N\}$에서 $S_i = \{0, 1\}$이고
   $$
   u_i(s) = c \sum_{j=1}^{N} s(j) - s(i)
   $$
   인 게임을 생각하자.
   - (i) 모든 사람에게 전략 $0$이 전략 $1$을 강하게 지배하고, 모든 자리의 값이 $0$인 프로필이 하나뿐인 순수 내시 균형이다. 그때의 이득은 모두 $0$이고, 모든 자리의 값이 $1$인 프로필에서의 이득은 모두 $cN - 1 > 0$이다.
   - (ii) $\Phi(s) = -(1 - c) \sum_{j=1}^{N} s(j)$가 퍼텐셜이다.
3. (동전 맞추기 꼴) $2 \times 2$ 행렬 $A$, $B$의 성분이
   $$
   \begin{aligned}
   a_{2,1} &< a_{1,1}, & a_{1,2} &< a_{2,2}, \\
   b_{1,1} &< b_{1,2}, & b_{2,2} &< b_{2,1}
   \end{aligned}
   $$
   를 만족하면, 행렬 $A$, $B$로 적은 게임에는 순수 내시 균형도 퍼텐셜도 없다.
4. (조정 게임) $2 \times 2$ 행렬 $A$, $B$의 성분이
   $$
   \begin{aligned}
   a_{2,1} &< a_{1,1}, & a_{1,2} &< a_{2,2}, \\
   b_{1,2} &< b_{1,1}, & b_{2,1} &< b_{2,2}
   \end{aligned}
   $$
   를 만족하면, 행렬 $A$, $B$로 적은 게임의 순수 내시 균형은 정확히 $(1, 1)$과 $(2, 2)$이다.
5. (가게 자리 게임) $n$이 자연수이고 $X = \{1, \dots, n\}$이라 하자. $j, k \in X$에 대하여
   $$
   \begin{aligned}
   L_{j,k} &= \{x \in X : \\
   &\qquad |x - j| < |x - k|\}, \\
   M_{j,k} &= \{x \in X : \\
   &\qquad |x - j| = |x - k|\}, \\
   f(j, k) &= |L_{j,k}| + \tfrac{1}{2}\,|M_{j,k}|
   \end{aligned}
   $$
   로 두고, $N = 2$, $S_1 = S_2 = X$, $u_1(j, k) = f(j, k)$, $u_2(j, k) = f(k, j)$인 게임을 생각하자.
   - (i) $f(j, k) + f(k, j) = n$이다. $j < k$이면 $f(j, k) = \frac{j + k - 1}{2}$, $j = k$이면 $f(j, k) = \frac{n}{2}$, $k < j$이면 $f(j, k) = n - \frac{j + k - 1}{2}$이다.
   - (ii) $l$이 자연수이고 $r = n + 1 - l$, $l + 2 \le r$이며 $R = \{l, l + 1, \dots, r\}$이라 하자. 두 사람 모두, 전략 목록 $(R, R)$에서 $l + 1$이 $l$을 강하게 지배하고 $r - 1$이 $r$을 강하게 지배한다.
   - (iii) $n = 2m + 1$($m \ge 0$은 정수)이면 끝 목록은 $(\{m + 1\}, \{m + 1\})$이고, 하나뿐인 순수 내시 균형은 $(m + 1, m + 1)$이다. $n = 2m$($m$은 자연수)이면 끝 목록은 $(\{m, m + 1\}, \{m, m + 1\})$이고, 순수 내시 균형은 정확히 $(m, m)$, $(m, m + 1)$, $(m + 1, m)$, $(m + 1, m + 1)$이다.
:::

:::english
Strategic form games and games written with matrices $A$, $B$ are those of the entry on strategic form games. Pure Nash equilibria are those of the entry on best responses and pure Nash equilibria, "strictly dominates" is that of the entry on dominated and dominant strategies, strategy lists, elimination processes and final lists are those of the entry on the iterated elimination of strictly dominated strategies, and potentials are those of the entry on potential games. The names of the games below are names for forms given by inequalities.

1. (Form of the prisoner's dilemma) Let $\alpha < \beta < \gamma < \delta$ be real numbers and consider the game written with the matrices
   $$
   A = \begin{pmatrix} \gamma & \alpha \\ \delta & \beta \end{pmatrix}, \quad B = \begin{pmatrix} \gamma & \delta \\ \alpha & \beta \end{pmatrix}.
   $$
   - (i) For both players strategy $2$ strictly dominates strategy $1$. The only pure Nash equilibrium is $(2, 2)$, and for both players the payoff $\gamma$ at $(1, 1)$ is larger than the payoff $\beta$ at $(2, 2)$.
   - (ii) The function with values $\Phi(1, 1) = 0$, $\Phi(1, 2) = \Phi(2, 1) = \delta - \gamma$, $\Phi(2, 2) = (\delta - \gamma) + (\beta - \alpha)$ is a potential.
2. (Contribution game) Let $N \ge 2$ be an integer and $c$ a real number with $\frac{1}{N} < c < 1$. Consider the game with $S_i = \{0, 1\}$ and
   $$
   u_i(s) = c \sum_{j=1}^{N} s(j) - s(i)
   $$
   for every $i \in \{1, \dots, N\}$.
   - (i) For every player strategy $0$ strictly dominates strategy $1$, and the profile all of whose values are $0$ is the only pure Nash equilibrium. All payoffs there are $0$, and at the profile all of whose values are $1$ all payoffs are $cN - 1 > 0$.
   - (ii) $\Phi(s) = -(1 - c) \sum_{j=1}^{N} s(j)$ is a potential.
3. (Form of matching pennies) If the entries of $2 \times 2$ matrices $A$, $B$ satisfy
   $$
   \begin{aligned}
   a_{2,1} &< a_{1,1}, & a_{1,2} &< a_{2,2}, \\
   b_{1,1} &< b_{1,2}, & b_{2,2} &< b_{2,1},
   \end{aligned}
   $$
   then the game written with the matrices $A$, $B$ has neither a pure Nash equilibrium nor a potential.
4. (Coordination games) If the entries of $2 \times 2$ matrices $A$, $B$ satisfy
   $$
   \begin{aligned}
   a_{2,1} &< a_{1,1}, & a_{1,2} &< a_{2,2}, \\
   b_{1,2} &< b_{1,1}, & b_{2,1} &< b_{2,2},
   \end{aligned}
   $$
   then the pure Nash equilibria of the game written with the matrices $A$, $B$ are exactly $(1, 1)$ and $(2, 2)$.
5. (Shop location game) Let $n$ be a natural number and $X = \{1, \dots, n\}$. For $j, k \in X$ put
   $$
   \begin{aligned}
   L_{j,k} &= \{x \in X : \\
   &\qquad |x - j| < |x - k|\}, \\
   M_{j,k} &= \{x \in X : \\
   &\qquad |x - j| = |x - k|\}, \\
   f(j, k) &= |L_{j,k}| + \tfrac{1}{2}\,|M_{j,k}|,
   \end{aligned}
   $$
   and consider the game with $N = 2$, $S_1 = S_2 = X$, $u_1(j, k) = f(j, k)$ and $u_2(j, k) = f(k, j)$.
   - (i) We have $f(j, k) + f(k, j) = n$. If $j < k$, then $f(j, k) = \frac{j + k - 1}{2}$; if $j = k$, then $f(j, k) = \frac{n}{2}$; if $k < j$, then $f(j, k) = n - \frac{j + k - 1}{2}$.
   - (ii) Let $l$ be a natural number, $r = n + 1 - l$, $l + 2 \le r$ and $R = \{l, l + 1, \dots, r\}$. For both players, in the strategy list $(R, R)$, $l + 1$ strictly dominates $l$ and $r - 1$ strictly dominates $r$.
   - (iii) If $n = 2m + 1$ with an integer $m \ge 0$, the final list is $(\{m + 1\}, \{m + 1\})$ and the only pure Nash equilibrium is $(m + 1, m + 1)$. If $n = 2m$ with a natural number $m$, the final list is $(\{m, m + 1\}, \{m, m + 1\})$ and the pure Nash equilibria are exactly $(m, m)$, $(m, m + 1)$, $(m + 1, m)$, $(m + 1, m + 1)$.
:::

## 직관

(1)에서 전략 $1$을 "협력", $2$를 "배신"이라고 읽을 수 있습니다. 상대가 무엇을 하든 배신 쪽의 이득이 더 큽니다($\gamma < \delta$, $\alpha < \beta$). 그래서 둘 다 배신하는 $(2, 2)$만 순수 내시 균형이지만, 둘 다 협력하면 두 사람 모두 이득이 더 큽니다. (2)는 같은 일이 여러 사람에게 일어나는 게임입니다. 한 사람이 $1$을 내면 모두가 $c$씩 얻습니다. 낸 사람은 $1$을 잃고 $c$만 얻으니 손해이지만, 모두가 내면 한 사람이 $cN$을 얻어 낸 것보다 많습니다.

(3)과 (4)는 행렬의 크기가 같고 부등식의 방향만 다릅니다. 두 게임 모두 사람 $1$은 상대와 같은 번호를 고르고 싶어 합니다. (4)에서는 사람 $2$도 그렇고, (3)에서는 사람 $2$가 다른 번호를 고르고 싶어 합니다. (3)에서는 어느 칸에 있든 누군가가 바꾸고 싶어 하므로 네 칸을 끝없이 돕니다.

(5)는 길을 따라 한 칸에 손님이 한 명씩 있고, 손님은 가까운 가게로 가며, 거리가 같으면 반씩 나눈다고 읽을 수 있습니다. 맨 끝자리에 가게를 내는 것보다 한 칸 안쪽이 늘 낫습니다. 끝자리가 두 사람 모두에게서 없어지고 나면 그다음 자리가 새 끝자리가 되고, 같은 까닭으로 또 없어집니다. 이것이 가운데까지 이어집니다.

## 증명

:::idea
(1)–(4)는 부등식을 정의에 넣어 확인한다. (5)는 끝자리와 그 안쪽 자리를 상대의 자리마다 견주고, 되풀이 제거의 정리로 순수 내시 균형을 얻는다.
:::

:::hint
(5)의 (i)에서 $j < k$일 때 $|x - j| < |x - k|$는 $2x < j + k$와 같은 조건입니다.
:::

:::hint
(5)의 (ii)에서는 상대의 자리 $k$가 $l$일 때, $l + 1$일 때, $l + 2$ 이상일 때로 나누십시오.
:::

:::proof
**(1)의 증명.** (i) $A$의 첫째 열에서 $\gamma < \delta$, 둘째 열에서 $\alpha < \beta$이고, $B$의 첫째 행에서 $\gamma < \delta$, 둘째 행에서 $\alpha < \beta$이다. 따라서 두 사람 모두 전략 $2$가 $1$을 강하게 지배하고, 지배되는 전략과 우월 전략의 (4)의 (iv)에 의해 $(2, 2)$가 하나뿐인 순수 내시 균형이다. 나머지는 $\beta < \gamma$이다.

(ii) 사람 $1$이 $1$에서 $2$로 바꿀 때의 이득의 변화는 상대가 $1$이면 $\delta - \gamma$, 상대가 $2$이면 $\beta - \alpha$이고, 이것은 $\Phi(2, 1) - \Phi(1, 1)$, $\Phi(2, 2) - \Phi(1, 2)$와 같다. $\Phi(1, 2) = \Phi(2, 1)$이고 $B$는 $A$의 전치행렬이므로 사람 $2$에 대해서도 같다. 거꾸로 바꿀 때는 양변의 부호가 함께 바뀌고, 바꾸지 않을 때는 양변이 $0$이다.

**(2)의 증명.** $t \in S_{-i}$라 하고 $\sigma$를 $j \ne i$인 $j$에 대한 $t(j)$의 합이라 하자. $a \in \{0, 1\}$이면
$$
\begin{aligned}
u_i(a, t) &= c(\sigma + a) - a \\
&= c\sigma - (1 - c)a
\end{aligned}
$$
이다. $c < 1$이므로 $u_i(1, t) < u_i(0, t)$이고, 전략 $0$이 $1$을 강하게 지배한다. 지배되는 전략과 우월 전략의 (4)의 (iv)에 의해 모든 자리의 값이 $0$인 프로필이 하나뿐인 순수 내시 균형이고 이득은 $0$이다. 모든 자리의 값이 $1$이면 이득은 $cN - 1$이고, $\frac{1}{N} < c$이므로 양수이다. 또 $\Phi(a, t) = -(1 - c)\sigma - (1 - c)a$이므로 모든 $a, b \in S_i$에서 $u_i(b, t) - u_i(a, t) = -(1 - c)(b - a) = \Phi(b, t) - \Phi(a, t)$이다.

**(3)의 증명.** $(1, 1)$에서는 $b_{1,1} < b_{1,2}$이므로 사람 $2$가, $(1, 2)$에서는 $a_{1,2} < a_{2,2}$이므로 사람 $1$이, $(2, 2)$에서는 $b_{2,2} < b_{2,1}$이므로 사람 $2$가, $(2, 1)$에서는 $a_{2,1} < a_{1,1}$이므로 사람 $1$이 혼자 바꾸어 이득을 늘릴 수 있다. 따라서 순수 내시 균형이 없다. 네 프로필뿐인 유한 게임이므로 잠재 게임의 (1)에 의해 퍼텐셜도 없다.

**(4)의 증명.** $(1, 1)$에서 혼자 바꾸면 사람 $1$의 이득은 $a_{2,1} < a_{1,1}$, 사람 $2$의 이득은 $b_{1,2} < b_{1,1}$이 되고, $(2, 2)$에서 혼자 바꾸면 각각 $a_{1,2} < a_{2,2}$, $b_{2,1} < b_{2,2}$가 된다. 따라서 둘 다 순수 내시 균형이다. $(1, 2)$에서는 $a_{1,2} < a_{2,2}$이고 $(2, 1)$에서는 $a_{2,1} < a_{1,1}$이므로 사람 $1$이 바꾸어 이득을 늘릴 수 있고, 둘 다 순수 내시 균형이 아니다.

**(5)의 증명.** (i) $x \in X$는 $|x - j| < |x - k|$, $|x - j| = |x - k|$, $|x - k| < |x - j|$ 가운데 정확히 하나를 만족하고, 차례로 $x \in L_{j,k}$, $x \in M_{j,k}$, $x \in L_{k,j}$와 같은 조건이다. 또 $M_{j,k} = M_{k,j}$이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (i)에 의해 세 집합의 원소의 개수를 더하면 $n$이고, 그 합은 $f(j, k) + f(k, j)$이다. $j = k$이면 $f(j, j) = \frac{n}{2}$이다. $k < j$일 때의 식은 $j < k$일 때의 식과 $f(j, k) = n - f(k, j)$에서 나온다.

$j < k$라 하자. [[absolute-value|절댓값]]의 (5)와 [[order-properties-of-reals|실수의 순서의 성질]]의 (7)에 의해 $|x - j|$와 $|x - k|$의 대소는 그 제곱의 대소와 같다.
$$
\begin{aligned}
&(x - j)^2 - (x - k)^2 \\
&\quad = (k - j)(2x - j - k)
\end{aligned}
$$
이고 $k - j > 0$이므로, $|x - j| < |x - k|$인 것은 정확히 $2x < j + k$일 때이고 $|x - j| = |x - k|$인 것은 정확히 $2x = j + k$일 때이다. $2j < j + k < 2k$임에 주의하자. [[even-and-odd|짝수와 홀수]]에 의해 $j + k$는 짝수이거나 홀수이다. $j + k = 2q$이면 $j < q < k$이므로 $q \in X$이고, $f(j, k)$는 $1 \le x \le q - 1$인 $x$의 개수에 $\frac{1}{2}$을 더한 $q - \frac{1}{2}$이다. $j + k = 2q + 1$이면 $2j \le 2q$, $2q < 2k$이므로 $j \le q < k$이고 $q \in X$이며, $2x < 2q + 1$인 정수 $x$는 정확히 $x \le q$인 정수이고 $2x = j + k$인 정수 $x$는 없으므로 $f(j, k) = q$이다. 두 경우 모두 $f(j, k) = \frac{j + k - 1}{2}$이다.

(ii) $l + 2 \le n + 1 - l$이므로 $2l \le n - 1$이고 $l < \frac{n}{2}$이다. $l, l + 1, r - 1, r \in R$이다. $k \in R$라 하고 (i)을 쓴다.

- $k = l$이면 $f(l, l) = \frac{n}{2}$이고 $f(l + 1, l) = n - l$이다. $l < \frac{n}{2}$이므로 $\frac{n}{2} < n - l$이다.
- $k = l + 1$이면 $f(l, l + 1) = l$이고 $f(l + 1, l + 1) = \frac{n}{2}$이며 $l < \frac{n}{2}$이다.
- $l + 2 \le k$이면 $f(l, k) = \frac{l + k - 1}{2}$이고 $f(l + 1, k) = \frac{l + k}{2}$이다.

세 경우 모두 $f(l, k) < f(l + 1, k)$이다. $u_1(j, k) = f(j, k)$이고 $u_2(j, k) = f(k, j)$이므로, 두 사람 모두 자기 자리가 $j$이고 상대의 자리가 $k$일 때의 이득이 $f(j, k)$이다. 따라서 두 사람 모두 $(R, R)$에서 $l + 1$이 $l$을 강하게 지배한다.

$x$를 $n + 1 - x$로 보내는 함수는 $X$에서 $X$로의 전단사이고 두 점의 거리를 바꾸지 않으므로 $f(n + 1 - j, n + 1 - k) = f(j, k)$이다. $k \in R$이면 $n + 1 - k \in R$이므로
$$
\begin{aligned}
f(r, k) &= f(l, n + 1 - k) \\
&< f(l + 1, n + 1 - k) \\
&= f(r - 1, k)
\end{aligned}
$$
이고, $r - 1$이 $r$을 강하게 지배한다.

(iii) $l$이 자연수이고 $2l \le n + 1$일 때 $R_l = \{x \in \mathbb{Z} : l \le x \le n + 1 - l\}$로 두자. $R_1 = X$이다. $l + 2 \le n + 1 - l$이면 $l + 1 \le n - l$이고 (ii)에 의해 $(R_{l+1}, R_{l+1})$은 $(R_l, R_l)$에서 양 끝 $l$과 $n + 1 - l$을 지운 것으로, 제거 한 번으로 얻은 목록이다.

$n = 2m + 1$이면 $l + 2 \le n + 1 - l$은 $l \le m$과 같다. [[mathematical-induction|귀납법]]에 의해 $(R_1, R_1), \dots, (R_{m+1}, R_{m+1})$은 길이 $m$인 제거 과정이고 $R_{m+1} = \{m + 1\}$이다. 원소가 하나인 전략의 집합에는 강하게 지배되는 전략이 없으므로 이 과정은 끝났다. 되풀이 제거의 (5)에 의해 끝 목록은 이것뿐이고, (6)의 (i)에 의해 $(m + 1, m + 1)$이 하나뿐인 순수 내시 균형이다.

$n = 2m$이면 $l + 2 \le n + 1 - l$은 $l \le m - 1$과 같다. 같은 방법으로 $(R_1, R_1), \dots, (R_m, R_m)$은 길이 $m - 1$인 제거 과정이고 $R_m = \{m, m + 1\}$이다. (i)에 의해 $f(m, m) = f(m + 1, m + 1) = m$, $f(m, m + 1) = m$, $f(m + 1, m) = 2m - m = m$이다. 이 목록으로 제한한 게임에서는 두 사람의 이득이 모두 상수 $m$이므로 강하게 지배되는 전략이 없어 과정이 끝났고, 최적 대응과 순수 내시 균형의 (7)의 (iii)에 의해 네 프로필이 모두 순수 내시 균형이다. 되풀이 제거의 (4)에 의해 처음 게임의 순수 내시 균형도 이 넷이다.
:::

## 예시와 반례

:::example[자리가 다섯 개일 때의 이득]
$n = 5$일 때 $(j, k)$ 성분이 $f(j, k)$인 행렬은
$$
\begin{pmatrix}
2.5 & 1 & 1.5 & 2 & 2.5 \\
4 & 2.5 & 2 & 2.5 & 3 \\
3.5 & 3 & 2.5 & 3 & 3.5 \\
3 & 2.5 & 2 & 2.5 & 4 \\
2.5 & 2 & 1.5 & 1 & 2.5
\end{pmatrix}
$$
입니다. 사람 $1$에게 둘째 행은 첫째 행보다 모든 자리에서 큽니다. 넷째 행과 다섯째 행도 그렇습니다. 두 사람의 전략 $1$과 $5$를 지우면 가운데의 $3 \times 3$ 부분이 남고, 거기서는 셋째 행의 $3, 2.5, 3$이 둘째 행의 $2.5, 2, 2.5$와 넷째 행의 $2.5, 2, 2.5$보다 모든 자리에서 큽니다. 두 번 만에 $(3, 3)$이 남습니다.
:::

:::counterexample[가운데 자리가 처음부터 다른 자리를 모두 강하게 지배하지는 않는 게임]
위의 $n = 5$인 표에서 첫째 열을 보면 $f(3, 1) = 3.5 < 4 = f(2, 1)$입니다. 상대가 맨 끝에 있으면 가운데보다 그 바로 옆자리의 이득이 더 큽니다. 그래서 처음 게임에서는 자리 $3$이 자리 $2$를 강하게도 약하게도 지배하지 않습니다. 상대의 전략 $1$과 $5$를 지운 뒤에야 $3$이 $2$를 강하게 지배합니다. 이 게임에는 우월 전략도 없습니다. 첫째 열에서는 $2$만, 셋째 열에서는 $3$만 최적 대응이기 때문입니다.
:::

:::counterexample[기여 게임에서 $c$가 범위의 끝 값일 때]
(2)의 식에서 $c = 1$이면 $u_i(a, t) = \sigma$가 되어 $a$에 달려 있지 않습니다. 어느 전략도 강하게 지배되지 않고 $2^N$개의 프로필이 모두 순수 내시 균형입니다. $c = \frac{1}{N}$이면 $N \ge 2$이므로 전략 $0$은 여전히 $1$을 강하게 지배하지만, 모두 $1$을 고른 프로필의 이득은 $cN - 1 = 0$이어서 순수 내시 균형에서의 이득과 같습니다. 두 진짜 부등식은 서로 다른 결론에 쓰입니다.
:::

:::counterexample[조정 게임의 부등식 하나를 등호로 바꿀 때]
$A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, $B = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$로 적은 게임은 (4)의 네 부등식 가운데 $a_{1,2} < a_{2,2}$와 $b_{1,2} < b_{1,1}$을 등호로 바꾼 것입니다. 이때는 $(1, 1)$, $(2, 2)$뿐 아니라 $(1, 2)$도 순수 내시 균형입니다. $(1, 2)$에서 혼자 바꾸면 사람 $1$의 이득은 $1$ 그대로이고 사람 $2$의 이득도 $1$ 그대로이기 때문입니다.
:::

## 확인 질문

:::check[(4)의 조정 게임에는 늘 퍼텐셜이 있습니까?]
아닙니다. 잠재 게임의 (7)의 식은 $j = 1$, $h = 2$, $k = 1$, $l = 2$일 때
$$
\begin{aligned}
&(a_{2,1} - a_{1,1}) + (b_{2,2} - b_{2,1}) \\
&{} + (a_{1,2} - a_{2,2}) + (b_{1,1} - b_{1,2})
\end{aligned}
$$
입니다. (4)의 조건에서 첫째와 셋째 항은 음수, 둘째와 넷째 항은 양수이므로 합은 $0$일 수도 아닐 수도 있습니다. $A = B$이면 잠재 게임의 (6)에 의해 퍼텐셜이 있고, $a_{1,1} = a_{2,2} = 1$, $b_{1,1} = b_{2,2} = 3$이고 나머지 성분이 모두 $0$이면 합이 $-2 + 6 = 4$이므로 퍼텐셜이 없습니다.
:::

:::check[$n = 1$과 $n = 2$일 때 (5)의 (iii)은 무엇을 말합니까?]
$n = 1$이면 $m = 0$이고 자리가 $1$ 하나뿐이므로 처음 목록이 곧 끝 목록 $(\{1\}, \{1\})$입니다. $n = 2$이면 $m = 1$이고 끝 목록 $(\{1, 2\}, \{1, 2\})$도 처음 목록입니다. 두 가게가 어디에 있든 이득은 $1$씩이고 네 프로필이 모두 순수 내시 균형입니다.
:::
