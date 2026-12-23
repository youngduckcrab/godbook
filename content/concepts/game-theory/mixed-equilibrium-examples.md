---
title: 혼합 내시 균형의 예
title_en: Examples of Mixed Nash Equilibria
aliases: [가위바위보, 가위바위보의 균형, 한 사람만 나서면 되는 게임, 자원자의 딜레마, 조정 게임의 혼합 균형, 동전 맞추기의 균형, rock-paper-scissors, volunteer's dilemma, matching pennies equilibrium]
kind: proposition
proof: full
field: game-theory
msc: ["91A05", "91A06", "91A10"]
level: undergrad
summary: 전략이 둘씩인 조정 게임과 동전 맞추기 꼴의 혼합 내시 균형을 행렬의 성분으로 모두 구하고, 가위바위보의 하나뿐인 혼합 내시 균형을 구한다. 여러 사람 가운데 한 사람만 나서면 되는 게임에서는 모두가 같은 혼합 전략을 쓰는 균형이 하나뿐이며, 사람이 많을수록 아무도 나서지 않을 확률이 커진다.
requires: [strategic-form-game, pure-nash-equilibrium, strategic-form-examples, mixed-extension-of-a-game, mixed-nash-equilibrium-criterion, symmetric-game-equilibrium, matrix-game, matrix, transpose, matrix-vector-product, componentwise-order-on-rn, entropy-of-a-finite-distribution, sum-over-a-finite-set, finite-product-of-reals, power-of-a-real-number, real-power, finite-set, order-properties-of-reals]
sources:
  - ref: apt-strategic-games
    loc: "4 Mixed extension, p.13"
    checked: original
    note: "출처는 성 대결의 혼합 균형을 이득의 같음으로 구하고, 동전 맞추기에서 두 사람이 반씩 섞는 것이 균형임을 적는다. (1)과 (2)는 이 두 게임을 부등식으로 정한 꼴로 넓혀 혼합 내시 균형을 모두 구한다."
  - ref: knight-game-theory-course
    loc: "Chapter 6 - Nash equilibria in mixed strategies, Example, Content/Chapter_06-Nash_Equilibria_in_mixed_strategies.md:144–170; Homework 2, Homework/Homework_2.md:51–78"
    checked: original
    note: "동전 맞추기의 균형을 이득의 같음으로 구한다. (2)에서 두 사람의 확률이 모두 반인 경우이다. Homework 2 의 문제 5 는 페널티 킥 게임의 균형을 묻고, 행렬이 (2)의 꼴이다."
  - ref: bonanno-game-theory
    loc: "Appendix 5.E 의 Exercise 5.4, p.207, Exercise 5.5, p.207, Exercise 5.7, p.208, Exercise 5.10, p.209, Exercise 5.15, p.212"
    checked: original
    note: "Exercise 5.15 는 n 명 가운데 한 사람이 물에 뛰어들면 되는 게임에서 순수 내시 균형, 모두 같은 혼합 전략을 쓰는 균형, 사람 수에 따라 구조될 확률이 어떻게 변하는지를 묻는다. (4)는 출처의 v 를 1 로 둔 같은 게임이다. Exercise 5.10 은 2 × 2 게임의 성분을 매개변수로 두고 균형을 묻는다. Exercise 5.4 와 5.7 은 순수 내시 균형 둘과 섞는 균형 하나를 갖는 2 × 2 게임을, Exercise 5.5 는 다른 2 × 2 게임의 혼합 내시 균형을 다룬다."
  - ref: de-jonge-automated-negotiation
    loc: "5.2.1 의 Table 5.1, p.131; 5.3.4 Symmetric Games and Symmetric Equilibria, Table 5.2, p.148"
    checked: original
    note: "가위바위보를 이기면 2, 비기면 1, 지면 0 으로 적은 표가 있다. (3)의 행렬은 그 표에서 1 을 뺀 것을 바위, 보, 가위의 차례로 적은 것이다."
  - ref: roughgarden-barbados-lectures
    loc: "1.1.2 Rock-Paper-Scissors, p.8; 1.1.3 Formalism, p.9; 1.1.4 The Minimax Theorem, p.11; 1.3 General Bimatrix Games, Example 1.13, p.19–20"
    checked: original
    note: "p.9 의 가위바위보 행렬은 (3)의 A 와 같고, p.11 은 고른 확률분포의 짝이 하나뿐인 최소최대 짝이라고 적는다. Example 1.13 은 (1)의 꼴의 게임에서 순수 균형 둘과 저마다 확률 2/3 으로 섞는 균형 하나를 든다. 섞는 균형의 이득이 작은 것은 예시 '조정 게임의 세 균형의 이득' 과 같은 현상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
행렬 $A$, $B$로 적은 게임은 [[strategic-form-game|전략형 게임]]의 것이고, 혼합 전략 프로필 $(y, x)$와 이득은 [[mixed-extension-of-a-game|게임의 혼합 확장]]의 (7)의 것, 혼합 내시 균형은 [[mixed-nash-equilibrium-criterion|혼합 내시 균형과 그 판정]]의 것이다. (1)과 (2)에서 $A$, $B$는 $2 \times 2$ [[matrix|행렬]], 그 $(i, k)$ 성분은 $a_{i,k}$, $b_{i,k}$이고
$$
\begin{aligned}
\Delta_A &= a_{1,1} + a_{2,2} - a_{1,2} - a_{2,1}, \\
\Delta_B &= b_{1,1} + b_{2,2} - b_{1,2} - b_{2,1}
\end{aligned}
$$
이다. $\Delta_A \ne 0$이고 $\Delta_B \ne 0$일 때
$$
\begin{aligned}
x^* &= \Bigl(\frac{a_{2,2} - a_{1,2}}{\Delta_A},\ \frac{a_{1,1} - a_{2,1}}{\Delta_A}\Bigr), \\
y^* &= \Bigl(\frac{b_{2,2} - b_{2,1}}{\Delta_B},\ \frac{b_{1,1} - b_{1,2}}{\Delta_B}\Bigr)
\end{aligned}
$$
로 쓴다.

1. (조정 게임) $A$, $B$가 [[strategic-form-examples|전략형 게임의 예]]의 (4)의 부등식을 만족하면, $\Delta_A > 0$, $\Delta_B > 0$이고 $x^*, y^* \in \operatorname{Mix}_2$이며 네 값은 모두 양수이다. 행렬 $A$, $B$로 적은 게임의 혼합 내시 균형은 정확히 $(e_1, e_1)$, $(e_2, e_2)$, $(y^*, x^*)$의 셋이다.
2. (동전 맞추기 꼴) $A$, $B$가 같은 항목의 (3)의 부등식을 만족하면, $\Delta_A > 0$, $\Delta_B < 0$이고 $x^*, y^* \in \operatorname{Mix}_2$이며 네 값은 모두 양수이다. 행렬 $A$, $B$로 적은 게임의 혼합 내시 균형은 $(y^*, x^*)$ 하나뿐이다.

   (1)과 (2)에서 $(y^*, x^*)$에서의 이득은
   $$
   \begin{aligned}
   u_1(y^*, x^*) &= \frac{a_{1,1}a_{2,2} - a_{1,2}a_{2,1}}{\Delta_A}, \\
   u_2(y^*, x^*) &= \frac{b_{1,1}b_{2,2} - b_{1,2}b_{2,1}}{\Delta_B}
   \end{aligned}
   $$
   이다.
3. (가위바위보)
   $$
   A = \begin{pmatrix} 0 & -1 & 1 \\ 1 & 0 & -1 \\ -1 & 1 & 0 \end{pmatrix}
   $$
   일 때 행렬 $A$, $-A$로 적은 게임의 혼합 내시 균형은 $w = \bigl(\frac{1}{3}, \frac{1}{3}, \frac{1}{3}\bigr)$일 때의 $(w, w)$ 하나뿐이고, 그때의 이득은 모두 $0$이다. 이 게임에는 순수 내시 균형이 없다.
4. (한 사람만 나서면 되는 게임) $N \ge 2$가 정수이고 $c$가 $0 < c < 1$인 실수라 하자. 모든 $i \in \{1, \dots, N\}$에서 $S_i = \{0, 1\}$이고, $s(i) = 1$이면 $u_i(s) = 1 - c$, $s(i) = 0$이고 $s(j) = 1$인 $j$가 있으면 $u_i(s) = 1$, 모든 $j$에서 $s(j) = 0$이면 $u_i(s) = 0$인 게임을 생각하자.
   - (i) 순수 내시 균형은 정확히 $s(i) = 1$인 $i$가 하나뿐인 프로필 $N$개이다.
   - (ii) $x_1 = \cdots = x_N$인 혼합 내시 균형 $x$는 정확히 하나이고, 그때 $x_i(0) = c^{1/(N-1)}$이다. 이때 모든 사람의 이득은 $1 - c$이다. $c^{1/(N-1)}$은 [[real-power|실수 지수의 거듭제곱]]으로, $q^{N-1} = c$인 양수 $q$이다.
   - (iii) (ii)의 $x$에서 아무도 나서지 않을 확률, 곧 모든 자리의 값이 $0$인 프로필 $o$에서의 $m_x(o)$는 $c \cdot c^{1/(N-1)}$이다. $c$를 그대로 두고 $N$을 키우면 이 확률은 커진다.
:::

:::english
Games written with matrices $A$, $B$ are those of the entry on strategic form games, mixed strategy profiles $(y, x)$ and their payoffs are those of (7) of the entry on the mixed extension of a game, and mixed Nash equilibria are those of the entry on mixed Nash equilibria and a criterion for them. In (1) and (2), $A$ and $B$ are $2 \times 2$ matrices with $(i, k)$ entries $a_{i,k}$, $b_{i,k}$, and
$$
\begin{aligned}
\Delta_A &= a_{1,1} + a_{2,2} - a_{1,2} - a_{2,1}, \\
\Delta_B &= b_{1,1} + b_{2,2} - b_{1,2} - b_{2,1}.
\end{aligned}
$$
When $\Delta_A \ne 0$ and $\Delta_B \ne 0$ we write
$$
\begin{aligned}
x^* &= \Bigl(\frac{a_{2,2} - a_{1,2}}{\Delta_A},\ \frac{a_{1,1} - a_{2,1}}{\Delta_A}\Bigr), \\
y^* &= \Bigl(\frac{b_{2,2} - b_{2,1}}{\Delta_B},\ \frac{b_{1,1} - b_{1,2}}{\Delta_B}\Bigr).
\end{aligned}
$$

1. (Coordination games) If $A$, $B$ satisfy the inequalities in (4) of the entry on examples of strategic form games, then $\Delta_A > 0$, $\Delta_B > 0$, $x^*, y^* \in \operatorname{Mix}_2$, and all four values are positive. The mixed Nash equilibria of the game written with $A$, $B$ are exactly the three profiles $(e_1, e_1)$, $(e_2, e_2)$, $(y^*, x^*)$.
2. (Matching pennies type) If $A$, $B$ satisfy the inequalities in (3) of the same entry, then $\Delta_A > 0$, $\Delta_B < 0$, $x^*, y^* \in \operatorname{Mix}_2$, and all four values are positive. The only mixed Nash equilibrium of the game written with $A$, $B$ is $(y^*, x^*)$.

   In (1) and (2) the payoffs at $(y^*, x^*)$ are
   $$
   \begin{aligned}
   u_1(y^*, x^*) &= \frac{a_{1,1}a_{2,2} - a_{1,2}a_{2,1}}{\Delta_A}, \\
   u_2(y^*, x^*) &= \frac{b_{1,1}b_{2,2} - b_{1,2}b_{2,1}}{\Delta_B}.
   \end{aligned}
   $$
3. (Rock-paper-scissors) Let
   $$
   A = \begin{pmatrix} 0 & -1 & 1 \\ 1 & 0 & -1 \\ -1 & 1 & 0 \end{pmatrix}.
   $$
   The only mixed Nash equilibrium of the game written with $A$, $-A$ is $(w, w)$ with $w = \bigl(\frac{1}{3}, \frac{1}{3}, \frac{1}{3}\bigr)$, and both payoffs there are $0$. This game has no pure Nash equilibrium.
4. (A game in which one volunteer is enough) Let $N \ge 2$ be an integer and let $c$ be a real number with $0 < c < 1$. Consider the game with $S_i = \{0, 1\}$ for every $i \in \{1, \dots, N\}$ in which $u_i(s) = 1 - c$ if $s(i) = 1$, $u_i(s) = 1$ if $s(i) = 0$ and $s(j) = 1$ for some $j$, and $u_i(s) = 0$ if $s(j) = 0$ for every $j$.
   - (i) The pure Nash equilibria are exactly the $N$ profiles for which there is only one $i$ with $s(i) = 1$.
   - (ii) There is exactly one mixed Nash equilibrium $x$ with $x_1 = \cdots = x_N$, and for it $x_i(0) = c^{1/(N-1)}$. The payoff of every player there is $1 - c$. Here $c^{1/(N-1)}$ is a power with a real exponent, namely the positive number $q$ with $q^{N-1} = c$.
   - (iii) For the $x$ of (ii), the probability that nobody volunteers, that is, $m_x(o)$ for the profile $o$ whose values are all $0$, is $c \cdot c^{1/(N-1)}$. If $c$ is kept fixed and $N$ is made larger, this probability becomes larger.
:::

## 직관

전략이 둘씩이면 확률은 한 사람에 수 하나로 정해집니다. (1)과 (2)의 게임에서는 사람 $2$가 열 $1$을 고를 확률이 어떤 값보다 크면 사람 $1$에게는 행 $1$이, 작으면 행 $2$가 더 좋고, 바로 그 값에서 두 행의 이득이 같습니다. 그 값이 $x^*$의 첫째 성분입니다. 두 사람 모두 섞는 균형은 두 사람이 동시에 상대를 이 갈림목에 세워 둔 것입니다.

그래서 $x^*$는 $A$로, $y^*$는 $B$로 정해집니다. 이 균형에서 내가 쓰는 확률이 내 이득표가 아니라 상대의 이득표에서 나온다는 뜻입니다. 조정 게임에서는 갈림목에서 벗어난 두 순수 프로필도 균형으로 남고, 동전 맞추기 꼴에서는 한 사람이 갈림목에서 벗어나면 상대가 따라 움직여 어긋나므로 갈림목 말고는 균형이 없습니다.

(4)는 누군가 한 사람만 비용 $c$를 치르고 나서면 모두가 $1$을 얻는 게임입니다. 모두 같은 확률로 나서는 균형에서는 나서는 것과 나서지 않는 것의 이득이 같아야 하므로, 나머지 $N - 1$명이 아무도 나서지 않을 확률이 꼭 $c$입니다. 이 확률은 사람 수와 무관합니다. 거기에 나까지 나서지 않을 확률을 곱하면 아무도 나서지 않을 확률인데, 사람이 많을수록 한 사람이 나서지 않을 확률이 커지므로 이 곱도 커집니다.

## 증명

:::idea
전략이 둘씩일 때는 두 순수 전략의 이득의 차가 상대의 확률의 일차식이다. 그 부호로 경우를 셋으로 나눈다. (3)은 행렬이 반대칭인 대칭 게임의 판정을, (4)는 상대가 모두 $0$을 고를 확률 하나를 쓴다.
:::

:::hint
$(Ax)_1 - (Ax)_2$를 $x_1$과 $x_2$로 적고, 이 수가 양수, 음수, $0$일 때 사람 $1$의 최적 대응이 무엇인지 적어 보세요.
:::

:::hint
(3)에서 $Ax \le 0$은 $x_1$, $x_2$, $x_3$ 사이의 부등식 세 개입니다.
:::

:::hint
(4)에서 남들의 확률이 $r$일 때 나서지 않는 사람의 이득은 $1 - m_r(t)$입니다. $t$는 어떤 원소입니까?
:::

:::proof
**(1), (2).** $\alpha = a_{1,1} - a_{2,1}$, $\beta = a_{2,2} - a_{1,2}$, $\gamma = b_{1,1} - b_{1,2}$, $\varepsilon = b_{2,2} - b_{2,1}$로 두면 $\Delta_A = \alpha + \beta$, $\Delta_B = \gamma + \varepsilon$이고 $x^* = \bigl(\frac{\beta}{\alpha + \beta}, \frac{\alpha}{\alpha + \beta}\bigr)$, $y^* = \bigl(\frac{\varepsilon}{\gamma + \varepsilon}, \frac{\gamma}{\gamma + \varepsilon}\bigr)$이다. 전략형 게임의 예의 (4)의 부등식은 $\alpha, \beta, \gamma, \varepsilon > 0$이라는 말이고, (3)의 부등식은 $\alpha, \beta > 0$이고 $\gamma, \varepsilon < 0$이라는 말이다. 어느 쪽이든 $\alpha$와 $\beta$의 부호가 같고 $\gamma$와 $\varepsilon$의 부호가 같으므로, $\Delta_A$, $\Delta_B$의 부호는 적힌 것과 같고 $x^*$, $y^*$의 네 값은 양수이며 합은 각각 $1$이다.

$x, y \in \operatorname{Mix}_2$이면 $x_2 = 1 - x_1$, $y_2 = 1 - y_1$이므로
$$
\begin{aligned}
(Ax)_1 - (Ax)_2 &= \alpha x_1 - \beta x_2 \\
&= \Delta_A(x_1 - x^*_1), \\
(B^T y)_1 - (B^T y)_2 &= \gamma y_1 - \varepsilon y_2 \\
&= \Delta_B(y_1 - y^*_1)
\end{aligned}
$$
이다. 혼합 확장의 (7)에 의해 $u_1(e_i, x) = (Ax)_i$이고 $u_2(y, e_k) = (B^T y)_k$이므로, 혼합 내시 균형과 그 판정의 (2)의 (c)에 의해 $(y, x)$가 혼합 내시 균형인 것은 정확히 다음 둘이 성립할 때이다.

- (가) $\Delta_A(x_1 - x^*_1) > 0$이면 $y_1 = 1$이고, $\Delta_A(x_1 - x^*_1) < 0$이면 $y_1 = 0$이다.
- (나) $\Delta_B(y_1 - y^*_1) > 0$이면 $x_1 = 1$이고, $\Delta_B(y_1 - y^*_1) < 0$이면 $x_1 = 0$이다.

두 경우 모두 $\Delta_A > 0$이다. $0 < x^*_1 < 1$이고 $0 < y^*_1 < 1$이다.

*(1)의 균형.* $\Delta_B > 0$이다. $x_1 > x^*_1$인 균형에서는 (가)에 의해 $y_1 = 1 > y^*_1$이고 (나)에 의해 $x_1 = 1$이다. $x_1 < x^*_1$인 균형에서는 $y_1 = 0 < y^*_1$이고 $x_1 = 0$이다. $x_1 = x^*_1$인 균형에서는 $0 < x_1 < 1$이므로 (나)에 의해 $y_1 = y^*_1$이다. 거꾸로 $(y_1, x_1)$이 $(1, 1)$, $(0, 0)$, $(y^*_1, x^*_1)$인 세 경우에 (가)와 (나)가 성립한다.

*(2)의 균형.* $\Delta_B < 0$이다. $x_1 > x^*_1$인 균형이 있으면 (가)에 의해 $y_1 = 1 > y^*_1$이고, $\Delta_B(y_1 - y^*_1) < 0$이므로 (나)에 의해 $x_1 = 0$이 되어 $x_1 > x^*_1 > 0$과 어긋난다. $x_1 < x^*_1$인 균형이 있으면 $y_1 = 0 < y^*_1$이고 $x_1 = 1$이 되어 $x_1 < x^*_1 < 1$과 어긋난다. $x_1 = x^*_1$이면 앞과 같이 $y_1 = y^*_1$이고, 이때 (가)와 (나)가 성립한다.

*이득.* $(Ax^*)_1 = (Ax^*)_2$이므로 $u_1(y^*, x^*)$는 이 수와 같고
$$
\begin{aligned}
\Delta_A (Ax^*)_1 &= a_{1,1}(a_{2,2} - a_{1,2}) \\
&\quad + a_{1,2}(a_{1,1} - a_{2,1}) \\
&= a_{1,1}a_{2,2} - a_{1,2}a_{2,1}
\end{aligned}
$$
이다. 마찬가지로 $u_2(y^*, x^*) = (B^T y^*)_1$이고
$$
\begin{aligned}
\Delta_B (B^T y^*)_1 &= b_{1,1}(b_{2,2} - b_{2,1}) \\
&\quad + b_{2,1}(b_{1,1} - b_{1,2}) \\
&= b_{1,1}b_{2,2} - b_{1,2}b_{2,1}
\end{aligned}
$$
이다.

**(3).** $A^T = -A$이므로 이 게임은 $A$가 정하는 두 사람 대칭 게임이다. [[symmetric-game-equilibrium|두 사람 대칭 게임의 균형]]의 (5)의 (i)에 의해 $(y, x)$가 혼합 내시 균형인 것은 정확히 $Ay \le 0$이고 $Ax \le 0$일 때이고, 그때 이득은 모두 $0$이다. $Ax \le 0$은 $x_3 \le x_2$, $x_1 \le x_3$, $x_2 \le x_1$이라는 말이므로 $x_1 \le x_3 \le x_2 \le x_1$, 곧 $x_1 = x_2 = x_3$이라는 말이다. $x \in \operatorname{Mix}_3$이면 이것은 $x = w$라는 말이다. $y$도 같다. $s$가 순수 내시 균형이면 혼합 내시 균형과 그 판정의 (4)에 의해 두 사람의 혼합 전략이 표준기저의 원소인 혼합 내시 균형이 있어야 하는데, $w$는 표준기저의 원소가 아니다.

**(4).** (i) $s(i) = 1$인 $i$가 하나뿐이라 하자. 그 사람이 $0$으로 바꾸면 이득이 $1 - c > 0$에서 $0$이 된다. 다른 사람의 이득은 $1$이고, 이 게임의 이득은 모두 $1$ 이하이다. 따라서 $s$는 순수 내시 균형이다. 모든 자리의 값이 $0$이면 한 사람이 $1$로 바꾸어 이득을 $0$에서 $1 - c$로 늘린다. $s(i) = 1$인 $i$가 둘 이상이면 그 가운데 한 사람이 $0$으로 바꾸어 이득을 $1 - c$에서 $1$로 늘린다. 그러므로 다른 순수 내시 균형은 없다.

(ii) $x_1 = \cdots = x_N$이고 $q = x_i(0)$이라 하자. $r = x_{-i}$로 두고, 모든 자리의 값이 $0$인 $S_{-i}$의 원소를 $o'$이라 하자. 혼합 확장의 (3)의 (ii)와 $\sum_{t \in S_{-i}} m_r(t) = 1$에 의해
$$
\begin{aligned}
u_i(\delta_1, r) &= 1 - c, \\
u_i(\delta_0, r) &= 1 - m_r(o')
\end{aligned}
$$
이다. $m_r(o')$은 $i$번째 항이 $1$이고 나머지 항이 $q$인 길이 $N$인 열의 곱이므로 [[finite-product-of-reals|실수의 유한 곱]]의 (6)과 (4)에 의해 $q^{N-1}$이다. 따라서 $u_i(\delta_0, r) - u_i(\delta_1, r) = c - q^{N-1}$이다.

$q = 0$이면 이 수는 $c > 0$인데 $x_i(1) = 1$이므로 혼합 내시 균형과 그 판정의 (2)의 (c)가 깨진다. $q = 1$이면 이 수는 $c - 1 < 0$인데 $x_i(0) = 1$이므로 역시 깨진다. $0 < q < 1$이면 (c)는 모든 $i$에서 두 이득이 같다는 말, 곧 $q^{N-1} = c$라는 말이다. 실수 지수의 거듭제곱의 (3)에 의해 이런 양수 $q$는 $c^{1/(N-1)}$ 하나뿐이고, $c < 1$이므로 [[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (iii)에 의해 $q < 1$이다. 이때 사람 $i$의 이득은 혼합 내시 균형과 그 판정의 (3)에 의해 $u_i(\delta_1, r) = 1 - c$이다.

(iii) $m_x(o)$는 모든 항이 $q$인 길이 $N$인 열의 곱이므로 $q^N = q^{N-1}q = c\,q$이다. $\frac{1}{N} < \frac{1}{N-1}$이고 $0 < c < 1$이므로 실수 지수의 거듭제곱의 (6)의 (i)에 의해 $c^{1/(N-1)} < c^{1/N}$이다. 양변에 $c > 0$을 곱하면 $N$명일 때의 확률이 $N + 1$명일 때의 확률보다 작다.
:::

## 예시와 반례

:::example[조정 게임의 세 균형의 이득]
$$
\begin{aligned}
A &= \begin{pmatrix} 5 & 1 \\ 2 & 3 \end{pmatrix}, \\
B &= \begin{pmatrix} 3 & 2 \\ 0 & 4 \end{pmatrix}
\end{aligned}
$$
로 적은 게임에서 $\Delta_A = 5$, $\Delta_B = 5$이므로 $x^* = \bigl(\frac{2}{5}, \frac{3}{5}\bigr)$, $y^* = \bigl(\frac{4}{5}, \frac{1}{5}\bigr)$입니다. $(e_1, e_1)$에서의 이득은 $(5, 3)$, $(e_2, e_2)$에서의 이득은 $(3, 4)$이고, $(y^*, x^*)$에서의 이득은 $\bigl(\frac{13}{5}, \frac{12}{5}\bigr)$입니다. 이 게임에서는 두 사람 모두 섞는 균형의 이득이 두 순수 내시 균형의 이득보다 작습니다.
:::

:::example[한 사람의 이득만 바꾸기]
$\tau > -1$인 실수로
$$
\begin{aligned}
A &= \begin{pmatrix} \tau & -1 \\ -1 & 1 \end{pmatrix}, \\
B &= \begin{pmatrix} -1 & 1 \\ 1 & -1 \end{pmatrix}
\end{aligned}
$$
라 하면 동전 맞추기 꼴입니다. $\Delta_A = \tau + 3$, $\Delta_B = -4$이므로
$$
x^* = \Bigl(\frac{2}{\tau + 3},\ \frac{\tau + 1}{\tau + 3}\Bigr)
$$
이고 $y^* = \bigl(\frac{1}{2}, \frac{1}{2}\bigr)$입니다. $\tau$를 키우면 사람 $1$이 $(1, 1)$에서 얻는 이득이 커지지만, 균형에서 사람 $1$의 확률은 그대로이고 사람 $2$가 열 $1$을 고를 확률이 줄어듭니다. $\tau = 3$이면 $x^* = \bigl(\frac{1}{3}, \frac{2}{3}\bigr)$입니다.
:::

:::example[사람 수에 따른 확률]
(4)에서 $c = \frac{1}{4}$이라 합시다. $N = 2$이면 $q = \frac{1}{4}$이고 아무도 나서지 않을 확률은 $\frac{1}{16}$입니다. $N = 3$이면 $q = \frac{1}{2}$이고 그 확률은 $\frac{1}{8}$입니다. 두 경우 모두 이득은 $\frac{3}{4}$입니다.
:::

:::counterexample[이득이 상수인 사람이 있을 때]
(1), (2)와 달리 $2 \times 2$ 게임의 혼합 내시 균형이 무한히 많을 수 있습니다. $A$가 영행렬이고 $B = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$이면 사람 $1$에게는 모든 $y$가 최적 대응입니다. $y_1 > \frac{1}{2}$이면 $(y, e_1)$이, $y_1 < \frac{1}{2}$이면 $(y, e_2)$가 혼합 내시 균형이고, $y_1 = \frac{1}{2}$이면 모든 $x$에서 $(y, x)$가 혼합 내시 균형입니다.
:::

:::example[한 사람의 전략이 하나일 때]
$3 \times 1$ 행렬 $A = \begin{pmatrix} 2 \\ 2 \\ 1 \end{pmatrix}$과 아무 $3 \times 1$ 행렬 $B$로 적은 게임에서 사람 $2$의 혼합 전략은 $e_1$ 하나뿐입니다. $Ae_1 = (2, 2, 1)$이므로 $(y, e_1)$이 혼합 내시 균형인 것은 정확히 $y_3 = 0$일 때입니다. 사람 $1$은 섞을 수 있지만 사람 $2$는 섞을 것이 없습니다.
:::

## 확인 질문

:::check[(4)의 게임에서 $N = 3$일 때, 섞는 사람과 섞지 않는 사람이 함께 있는 혼합 내시 균형이 있습니까?]
있습니다. 사람 $3$은 확률 $1$로 $0$을 고르고, 사람 $1$과 $2$는 $0$을 확률 $c$로 고른다고 합시다. 사람 $1$이 보기에 나머지가 아무도 나서지 않을 확률은 $c \cdot 1 = c$이므로 두 순수 전략의 이득이 모두 $1 - c$이고, 사람 $2$도 같습니다. 사람 $3$은 나서지 않으면 $1 - c^2$, 나서면 $1 - c$를 얻는데 $c^2 < c$이므로 나서지 않는 것이 더 좋습니다. 따라서 혼합 내시 균형입니다.
:::

:::check[가위바위보에서 상대가 $w$를 쓰면 나는 무엇을 써도 이득이 $0$입니다. 그런데 왜 $w$만 균형에 나옵니까?]
내가 다른 것을 써도 내 이득은 그대로이지만, 그러면 상대에게 $w$보다 나은 전략이 생깁니다. 예컨대 내가 바위($e_1$)만 쓰면 $Ae_1 = (0, 1, -1)$이므로 상대는 보($e_2$)로 바꾸어 $1$을 얻습니다. 두 사람의 조건이 함께 성립해야 균형입니다.
:::
