---
title: 상관 균형의 예
title_en: Examples of Correlated Equilibria
aliases: [겁쟁이 게임, 전략이 둘씩인 게임의 상관 균형, examples of correlated equilibria, game of chicken]
kind: proposition
proof: full
field: game-theory
msc: ["91A05", "91A10", "90C05"]
level: undergrad
summary: 전략이 둘씩인 두 사람 게임의 상관 균형을 일차부등식 네 개로 적고, 이득의 차 네 개가 모두 0이 아닌 게임에서 혼합 내시 균형이 하나이면 상관 균형도 하나임을 증명한다. 혼합 내시 균형이 셋인 게임 하나에서는 이득의 합이 가장 큰 상관 균형과 가장 작은 상관 균형을 구한다.
requires: [strategic-form-game, mixed-extension-of-a-game, mixed-nash-equilibrium-criterion, support-enumeration, correlated-equilibrium, entropy-of-a-finite-distribution, matrix, transpose, order-properties-of-reals]
sources:
  - ref: jiang-leyton-brown-correlated-equilibrium
    loc: "2 Preliminaries, Definition 2.1, (1), (2), p.5"
    checked: original
    note: "(1)은 출처의 부등식 (1)을 전략이 둘씩인 게임에서 적은 것이다."
  - ref: von-stengel-two-player-equilibria
    loc: "2 Bimatrix games and the best response condition, Algorithm 4 (Equilibria by support enumeration), p.6"
    checked: original
    note: "(2)와 (3)의 (iv)가 견주는 혼합 내시 균형은 이 방법으로 얻은 목록이다."
  - ref: roughgarden-barbados-lectures
    loc: "5.3.1 Correlated Equilibria, Definition 5.1 과 그 뒤의 예, p.103"
    checked: original
    note: "출처는 다른 이득의 게임에서 두 순수 내시 균형을 반씩 섞은 분포가 상관 균형임을 신호등으로 설명한다. 예시 '두 순수 내시 균형 사이를 고르는 신호' 가 같은 발상이다."
  - ref: bonanno-game-theory
    loc: "Appendix 13.E, Exercise 13.1, p.489"
    checked: original
    note: "'Game of Chicken' 이라는 이름이 여기에 나온다. 출처의 문제는 이득이 다르고, 한 사람이 상대의 이득을 모르는 경우를 묻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
행렬 $A$, $B$로 적은 게임은 [[strategic-form-game|전략형 게임]]의 (4)의 것이고, 혼합 전략 프로필 $(y, x)$와 이득, 확률 질량 함수 $m_{(y,x)}$는 [[mixed-extension-of-a-game|게임의 혼합 확장]]의 것, 혼합 내시 균형은 [[mixed-nash-equilibrium-criterion|혼합 내시 균형과 그 판정]]의 것이다. 상관 균형은 [[correlated-equilibrium|상관 균형]]의 것이고, $\operatorname{PM}$은 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이다. $A$, $B$는 $2 \times 2$ [[matrix|행렬]], 그 $(j, k)$ 성분은 $a_{j,k}$, $b_{j,k}$이고
$$
\begin{aligned}
\alpha &= a_{1,1} - a_{2,1}, \\
\beta &= a_{2,2} - a_{1,2}, \\
\gamma &= b_{1,1} - b_{1,2}, \\
\varepsilon &= b_{2,2} - b_{2,1}
\end{aligned}
$$
이다. 이것은 [[support-enumeration|지지집합으로 균형 구하기]]의 (3)의 네 수이다. 전략 프로필 $(j, k)$ 넷의 집합을 $S$라 하고, $p \in \operatorname{PM}(S)$의 $(j, k)$에서의 값을 $p_{j,k}$로 쓴다.

1. (일차부등식 넷) $p \in \operatorname{PM}(S)$가 행렬 $A$, $B$로 적은 게임의 상관 균형인 것은 정확히
   $$
   \begin{aligned}
   \beta\,p_{1,2} &\le \alpha\,p_{1,1}, \\
   \alpha\,p_{2,1} &\le \beta\,p_{2,2}, \\
   \varepsilon\,p_{2,1} &\le \gamma\,p_{1,1}, \\
   \gamma\,p_{1,2} &\le \varepsilon\,p_{2,2}
   \end{aligned}
   $$
   일 때이다.
2. (혼합 내시 균형이 하나뿐일 때) $\alpha$, $\beta$, $\gamma$, $\varepsilon$이 모두 $0$이 아니고 행렬 $A$, $B$로 적은 게임의 혼합 내시 균형이 $(y, x)$ 하나뿐이면, 상관 균형도 $m_{(y,x)}$ 하나뿐이다.
3. (혼합 내시 균형이 셋인 게임)
   $$
   \begin{aligned}
   A &= \begin{pmatrix} 6 & 2 \\ 7 & 0 \end{pmatrix}, \\
   B &= \begin{pmatrix} 6 & 7 \\ 2 & 0 \end{pmatrix}
   \end{aligned}
   $$
   으로 적은 게임을 생각하고, $p \in \operatorname{PM}(S)$에서의 두 사람의 이득의 합을 $\sigma(p) = 12p_{1,1} + 9p_{1,2} + 9p_{2,1}$로 쓰자.
   - (i) $p$가 상관 균형인 것은 정확히 $p_{1,1} \le 2p_{1,2}$, $p_{1,1} \le 2p_{2,1}$, $2p_{2,2} \le p_{1,2}$, $2p_{2,2} \le p_{2,1}$일 때이다.
   - (ii) $p$가 상관 균형이면 $\sigma(p) \le \frac{21}{2}$이고, 등호가 성립하는 것은 정확히 $p_{1,1} = \frac{1}{2}$, $p_{1,2} = p_{2,1} = \frac{1}{4}$, $p_{2,2} = 0$일 때이다. 이때 두 사람의 이득은 모두 $\frac{21}{4}$이다.
   - (iii) $p$가 상관 균형이면 $\frac{36}{5} \le \sigma(p)$이고, 등호가 성립하는 것은 정확히 $p_{1,1} = 0$, $p_{1,2} = p_{2,1} = \frac{2}{5}$, $p_{2,2} = \frac{1}{5}$일 때이다. 이때 두 사람의 이득은 모두 $\frac{18}{5}$이다.
   - (iv) 혼합 내시 균형은 정확히 셋이고, 그 이득의 합은 $9$, $9$, $\frac{28}{3}$이다. 따라서 이득의 합이 모든 혼합 내시 균형에서보다 큰 상관 균형도 있고, 작은 상관 균형도 있다.
:::

:::english
Games written with matrices $A$, $B$ are those of (4) of the entry on strategic form games. Mixed strategy profiles $(y, x)$, payoffs and the probability mass functions $m_{(y,x)}$ are those of the entry on the mixed extension of a game, and mixed Nash equilibria are those of the entry on mixed Nash equilibria and a criterion for them. Correlated equilibria are those of the entry on correlated equilibria, and $\operatorname{PM}$ is that of the entry on the entropy of a finite distribution. Let $A$, $B$ be $2 \times 2$ matrices with $(j, k)$ entries $a_{j,k}$, $b_{j,k}$, and let
$$
\begin{aligned}
\alpha &= a_{1,1} - a_{2,1}, \\
\beta &= a_{2,2} - a_{1,2}, \\
\gamma &= b_{1,1} - b_{1,2}, \\
\varepsilon &= b_{2,2} - b_{2,1}.
\end{aligned}
$$
These are the four numbers of (3) of the entry on support enumeration. Let $S$ be the set of the four strategy profiles $(j, k)$, and write $p_{j,k}$ for the value of $p \in \operatorname{PM}(S)$ at $(j, k)$.

1. (Four linear inequalities) $p \in \operatorname{PM}(S)$ is a correlated equilibrium of the game written with $A$, $B$ exactly when
   $$
   \begin{aligned}
   \beta\,p_{1,2} &\le \alpha\,p_{1,1}, \\
   \alpha\,p_{2,1} &\le \beta\,p_{2,2}, \\
   \varepsilon\,p_{2,1} &\le \gamma\,p_{1,1}, \\
   \gamma\,p_{1,2} &\le \varepsilon\,p_{2,2}.
   \end{aligned}
   $$
2. (When there is only one mixed Nash equilibrium) If $\alpha$, $\beta$, $\gamma$, $\varepsilon$ are all nonzero and $(y, x)$ is the only mixed Nash equilibrium of the game written with $A$, $B$, then $m_{(y,x)}$ is its only correlated equilibrium.
3. (A game with three mixed Nash equilibria) Consider the game written with
   $$
   \begin{aligned}
   A &= \begin{pmatrix} 6 & 2 \\ 7 & 0 \end{pmatrix}, \\
   B &= \begin{pmatrix} 6 & 7 \\ 2 & 0 \end{pmatrix},
   \end{aligned}
   $$
   and write $\sigma(p) = 12p_{1,1} + 9p_{1,2} + 9p_{2,1}$ for the sum of the two payoffs at $p \in \operatorname{PM}(S)$.
   - (i) $p$ is a correlated equilibrium exactly when $p_{1,1} \le 2p_{1,2}$, $p_{1,1} \le 2p_{2,1}$, $2p_{2,2} \le p_{1,2}$ and $2p_{2,2} \le p_{2,1}$.
   - (ii) If $p$ is a correlated equilibrium, then $\sigma(p) \le \frac{21}{2}$, with equality exactly when $p_{1,1} = \frac{1}{2}$, $p_{1,2} = p_{2,1} = \frac{1}{4}$, $p_{2,2} = 0$. In that case both payoffs are $\frac{21}{4}$.
   - (iii) If $p$ is a correlated equilibrium, then $\frac{36}{5} \le \sigma(p)$, with equality exactly when $p_{1,1} = 0$, $p_{1,2} = p_{2,1} = \frac{2}{5}$, $p_{2,2} = \frac{1}{5}$. In that case both payoffs are $\frac{18}{5}$.
   - (iv) There are exactly three mixed Nash equilibria, and their sums of payoffs are $9$, $9$, $\frac{28}{3}$. Hence some correlated equilibrium has a larger sum of payoffs than every mixed Nash equilibrium, and some correlated equilibrium has a smaller one.
:::

## 직관

전략이 둘씩이면 전략 하나를 전해 들은 사람이 바꾸어 갈 곳이 하나뿐입니다. 그래서 조건은 "사람 $1$이 $1$을 들었을 때", "사람 $1$이 $2$를 들었을 때"와 사람 $2$의 같은 두 경우를 합쳐 넷입니다. 첫 부등식을 읽어 봅시다. 사람 $1$이 $1$을 전해 들었으면 프로필은 $(1, 1)$이거나 $(1, 2)$입니다. 앞의 경우에 $1$이 $2$보다 $\alpha$만큼 낫고, 뒤의 경우에 $2$가 $1$보다 $\beta$만큼 낫습니다. 두 경우의 무게 $p_{1,1}$, $p_{1,2}$로 견준 것이 $\beta p_{1,2} \le \alpha p_{1,1}$입니다.

(3)의 게임에서는 상대가 $1$을 고르면 $2$가 낫고, 상대가 $2$를 고르면 $1$이 낫습니다. 둘 다 $2$를 고르면 두 사람의 이득이 모두 $0$입니다. 가장 많이 얻는 칸은 합이 $12$인 $(1, 1)$이지만, 상대가 틀림없이 $1$을 고른다는 것을 알면 $2$로 바꾸는 것이 낫습니다. 상관 균형은 $1$을 전해 들은 사람이 상대가 무엇을 들었는지 다 알지 못하게 해서 $(1, 1)$에도 확률을 둡니다. 그 확률이 $\frac{1}{2}$을 넘을 수 없다는 것이 (ii)의 증명에서 나옵니다.

(iii)은 반대쪽의 이야기입니다. 부등식 넷은 이득의 합이 클 것을 요구하지 않으므로, 두 사람의 이득의 합이 어느 혼합 내시 균형에서보다도 작은 상관 균형도 있습니다.

## 증명

:::idea
(1)은 상관 균형의 부등식에서 $a \ne b$인 것만 적은 것이다. (2)는 네 부등식을 이어, 강하게 지배되는 전략이 있으면 확률 셋이 $0$이 되고, 없으면 네 확률의 비가 정해진다는 것을 보인다. (3)의 두 어림은 $p_{1,2} + p_{2,1}$을 하나의 수로 묶어 계산한다.
:::

:::hint
(2)에서 $\alpha > 0 > \beta$이면 (1)의 둘째 부등식의 왼쪽은 $0$ 이상이고 오른쪽은 $0$ 이하입니다. 어느 확률이 $0$이 됩니까?
:::

:::hint
(3)에서 $q = p_{1,2} + p_{2,1}$로 두면 $p_{1,1} \le q$이고 $p_{1,1} + q \le 1$입니다. $12p_{1,1} + 9q$를 이 두 부등식의 양수배의 합으로 적어 보세요.
:::

:::proof
**(1).** $a = b$이면 $\operatorname{inc}_i(p; a, b) = 0$이므로 $a \ne b$인 네 경우만 보면 된다. 정의에 의해
$$
\begin{aligned}
\operatorname{inc}_1(p; 1, 2) &= \alpha p_{1,1} - \beta p_{1,2}, \\
\operatorname{inc}_1(p; 2, 1) &= \beta p_{2,2} - \alpha p_{2,1}, \\
\operatorname{inc}_2(p; 1, 2) &= \gamma p_{1,1} - \varepsilon p_{2,1}, \\
\operatorname{inc}_2(p; 2, 1) &= \varepsilon p_{2,2} - \gamma p_{1,2}
\end{aligned}
$$
이다. 이것들이 모두 $0$ 이상이라는 것이 적힌 부등식이다.

**(2).** 상관 균형 항목의 (2)의 (ii)에 의해 $m_{(y,x)}$는 상관 균형이다. 그러므로 상관 균형이 많아야 하나임을 보이면 된다. 지지집합으로 균형 구하기의 (3)에 의해, 혼합 내시 균형이 하나이면 $\alpha\beta < 0$이거나, $\gamma\varepsilon < 0$이거나, $\alpha\beta > 0$, $\gamma\varepsilon > 0$, $\alpha\gamma < 0$이다. $p$가 상관 균형이라 하자.

*$\alpha\beta < 0$일 때.* $\alpha > 0 > \beta$이면 (1)의 둘째 부등식에서 $0 \le \alpha p_{2,1} \le \beta p_{2,2} \le 0$이므로 $p_{2,1} = p_{2,2} = 0$이다. 남은 두 부등식은 $0 \le \gamma p_{1,1}$과 $\gamma p_{1,2} \le 0$이므로 $\gamma > 0$이면 $p_{1,2} = 0$, $\gamma < 0$이면 $p_{1,1} = 0$이다. 합이 $1$이므로 $p$는 하나로 정해진다. $\alpha < 0 < \beta$이면 첫째 부등식에서 $0 \le \beta p_{1,2} \le \alpha p_{1,1} \le 0$이므로 $p_{1,1} = p_{1,2} = 0$이고, 남은 두 부등식은 $\varepsilon p_{2,1} \le 0$과 $0 \le \varepsilon p_{2,2}$이므로 $\varepsilon > 0$이면 $p_{2,1} = 0$, $\varepsilon < 0$이면 $p_{2,2} = 0$이다. 이때도 $p$는 하나로 정해진다.

*$\gamma\varepsilon < 0$일 때.* (1)의 네 부등식은 $\alpha$와 $\gamma$, $\beta$와 $\varepsilon$, $p_{1,2}$와 $p_{2,1}$을 한꺼번에 맞바꾸면 첫째와 셋째, 둘째와 넷째가 서로 바뀔 뿐 전체로는 그대로이다. 따라서 앞의 경우와 같은 계산으로 $p$는 하나로 정해진다.

*$\alpha\beta > 0$, $\gamma\varepsilon > 0$, $\alpha\gamma < 0$일 때.* $\lambda = \frac{\beta}{\alpha}$, $\mu = \frac{\varepsilon}{\gamma}$로 두면 둘 다 양수이다. $\alpha > 0 > \gamma$이면 (1)의 부등식을 차례로 $\alpha$, $\alpha$, $\gamma$, $\gamma$로 나누어
$$
\begin{aligned}
\lambda p_{1,2} &\le p_{1,1}, & p_{2,1} &\le \lambda p_{2,2}, \\
p_{1,1} &\le \mu p_{2,1}, & \mu p_{2,2} &\le p_{1,2}
\end{aligned}
$$
를 얻는다. 이어 쓰면
$$
\begin{aligned}
p_{1,1} &\ge \lambda p_{1,2} \ge \lambda\mu p_{2,2} \\
&\ge \mu p_{2,1} \ge p_{1,1}
\end{aligned}
$$
이므로 모두 등호이다. $\alpha < 0 < \gamma$이면 네 부등식의 방향이 모두 반대이고, 같은 차례로 이어 쓰면 역시 모두 등호이다. 따라서 $p_{1,2} = \frac{1}{\lambda}p_{1,1}$, $p_{2,1} = \frac{1}{\mu}p_{1,1}$, $p_{2,2} = \frac{1}{\lambda\mu}p_{1,1}$이고, 합이 $1$이므로 $p$는 하나로 정해진다.

**(3).** (i) $\alpha = \gamma = -1$, $\beta = \varepsilon = -2$를 (1)에 넣으면 적힌 부등식이다.

$p \in \operatorname{PM}(S)$에서 두 사람의 이득은 $6p_{1,1} + 2p_{1,2} + 7p_{2,1}$과 $6p_{1,1} + 7p_{1,2} + 2p_{2,1}$이고, 그 합이 $\sigma(p)$이다. $p$가 상관 균형이라 하고 $q = p_{1,2} + p_{2,1}$로 두면 $\sigma(p) = 12p_{1,1} + 9q$이다.

(ii) (i)의 앞의 두 부등식을 더하면 $p_{1,1} \le q$이고, 합이 $1$이므로 $p_{1,1} + q \le 1$이다. 따라서
$$
\begin{aligned}
\sigma(p) &= \tfrac{3}{2}(p_{1,1} - q) + \tfrac{21}{2}(p_{1,1} + q) \\
&\le \tfrac{21}{2}
\end{aligned}
$$
이다. 등호가 성립하면 $p_{1,1} = q$이고 $p_{1,1} + q = 1$이므로 $p_{1,1} = q = \frac{1}{2}$, $p_{2,2} = 0$이다. $\frac{1}{2} \le 2p_{1,2}$와 $\frac{1}{2} \le 2p_{2,1}$에서 두 값은 $\frac{1}{4}$ 이상이고 합이 $\frac{1}{2}$이므로 모두 $\frac{1}{4}$이다. 거꾸로 이 $p$는 (i)의 부등식을 만족하고, 두 사람의 이득은 모두 $3 + \frac{9}{4} = \frac{21}{4}$이다.

(iii) (i)의 뒤의 두 부등식을 더하면 $4p_{2,2} \le q$이다. $1 = p_{1,1} + q + p_{2,2} \le p_{1,1} + \frac{5}{4}q$이므로 $q \ge \frac{4}{5}(1 - p_{1,1})$이고
$$
\begin{aligned}
\sigma(p) &\ge 12p_{1,1} + \tfrac{36}{5}(1 - p_{1,1}) \\
&= \tfrac{36}{5} + \tfrac{24}{5}p_{1,1} \\
&\ge \tfrac{36}{5}
\end{aligned}
$$
이다. 등호가 성립하면 $p_{1,1} = 0$, $q = \frac{4}{5}$, $p_{2,2} = \frac{1}{5}$이다. (i)에 의해 $p_{1,2}$와 $p_{2,1}$은 $\frac{2}{5}$ 이상이고 합이 $\frac{4}{5}$이므로 모두 $\frac{2}{5}$이다. 거꾸로 이 $p$는 (i)의 부등식을 만족하고, 두 사람의 이득은 모두 $\frac{18}{5}$이다.

(iv) 지지집합으로 균형 구하기의 (3)의 (iii)에 의해 혼합 내시 균형은 $(e_1, e_2)$, $(e_2, e_1)$과 $x^* = y^* = \bigl(\frac{2}{3}, \frac{1}{3}\bigr)$일 때의 $(y^*, x^*)$의 셋이다. 앞의 둘에서 이득의 합은 $2 + 7 = 9$이다. $Ax^*$의 두 성분은 모두 $\frac{14}{3}$이고 $B = A^T$, $y^* = x^*$이므로 셋째에서 두 사람의 이득은 모두 $\frac{14}{3}$이고 그 합은 $\frac{28}{3}$이다. $\frac{36}{5} < 9 < \frac{28}{3} < \frac{21}{2}$이므로 (ii)와 (iii)의 $p$가 마지막 문장의 상관 균형이다.
:::

## 예시와 반례

:::example[두 순수 내시 균형 사이를 고르는 신호]
(3)의 게임에서 $p_{1,2} = p_{2,1} = \frac{1}{2}$이면 (i)의 부등식이 모두 성립하므로 $p$는 상관 균형입니다. 두 사람의 이득은 모두 $\frac{9}{2}$입니다. 교차로의 신호등으로 읽을 수 있습니다. 한쪽에 $1$("멈춤")이 켜지면 다른 쪽에는 $2$("진행")가 켜지고, 어느 쪽에 어느 불이 켜질지는 반반입니다. 자기 신호를 보면 상대의 신호도 알 수 있고, 상대가 신호를 따르면 자기도 따르는 것이 낫습니다. 더 넓게 $0 \le \lambda \le 1$일 때 $p_{1,2} = \lambda$, $p_{2,1} = 1 - \lambda$인 $p$도 모두 상관 균형입니다.
:::

:::example[혼합 내시 균형들을 섞어서는 얻지 못하는 상관 균형]
(3)의 게임에서 $p_{1,1} = p_{1,2} = p_{2,1} = \frac{1}{3}$이면 $\frac{1}{3} \le \frac{2}{3}$이고 $0 \le \frac{1}{3}$이므로 $p$는 상관 균형이고, 두 사람의 이득은 모두 $5$입니다. 이 $p$는 혼합 내시 균형 셋이 정하는 분포의 볼록 결합이 아닙니다. 셋 가운데 $(1, 1)$에 양의 확률을 두는 것은 두 사람이 $\bigl(\frac{2}{3}, \frac{1}{3}\bigr)$로 섞는 균형뿐인데, 이것은 $(2, 2)$에도 확률 $\frac{1}{9}$을 둡니다. 그래서 볼록 결합에서 $p_{2,2} = 0$이면 이 균형의 무게가 $0$이고 $p_{1,1}$도 $0$입니다.
:::

:::example[혼합 내시 균형이 하나뿐인 게임]
$A = \begin{pmatrix} 3 & 0 \\ 1 & 1 \end{pmatrix}$, $B = \begin{pmatrix} 0 & 1 \\ 2 & 0 \end{pmatrix}$이면 $\alpha = 2$, $\beta = 1$, $\gamma = -1$, $\varepsilon = -2$입니다. (2)의 증명의 마지막 경우이고 $\lambda = \frac{1}{2}$, $\mu = 2$이므로 $p_{1,2} = 2p_{1,1}$, $p_{2,1} = \frac{1}{2}p_{1,1}$, $p_{2,2} = p_{1,1}$입니다. 합이 $1$이므로 상관 균형은 $p_{1,1} = \frac{2}{9}$, $p_{1,2} = \frac{4}{9}$, $p_{2,1} = \frac{1}{9}$, $p_{2,2} = \frac{2}{9}$ 하나입니다. 이것은 $y = \bigl(\frac{2}{3}, \frac{1}{3}\bigr)$, $x = \bigl(\frac{1}{3}, \frac{2}{3}\bigr)$의 곱입니다.
:::

:::counterexample[가장 큰 이득의 칸에 확률을 더 둔 분포]
(3)의 게임에서 $p_{1,1} = \frac{3}{5}$, $p_{1,2} = p_{2,1} = \frac{1}{5}$이면 이득의 합은 $\frac{54}{5}$로 $\frac{21}{2}$보다 큽니다. 그러나 $\frac{3}{5} > 2 \cdot \frac{1}{5}$이므로 상관 균형이 아닙니다. $1$을 전해 들은 사람은 상대도 $1$을 들었을 가능성이 커서 $2$로 바꾸는 것이 낫습니다.
:::

:::counterexample[네 수에 0이 있고 혼합 내시 균형이 둘인 게임]
(2)는 혼합 내시 균형의 개수와 상관 균형의 개수가 언제나 같다는 뜻이 아닙니다. $A = B = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$이면 지지집합으로 균형 구하기의 (4)의 (i)에 의해 혼합 내시 균형은 $(e_1, e_1)$과 $(e_2, e_2)$의 둘입니다. $\alpha = \gamma = 1$, $\beta = \varepsilon = 0$이므로 (1)의 부등식은 $p_{2,1} \le 0$과 $p_{1,2} \le 0$만 남고, $p_{1,1} + p_{2,2} = 1$이고 $p_{1,2} = p_{2,1} = 0$인 모든 $p$가 상관 균형입니다. 상관 균형은 무한히 많습니다.
:::

## 확인 질문

:::check[(3)의 (ii)의 상관 균형에서 두 사람에게 뽑힌 프로필 전체를 알려 주면 어떻게 됩니까?]
$(1, 1)$이 뽑혔다는 것을 두 사람이 모두 알면, 사람 $1$은 $2$로 바꾸어 이득을 $6$에서 $7$로 늘릴 수 있습니다. 상관 균형의 조건은 사람마다 자기 전략만 전해 듣는다는 것을 전제로 한 부등식입니다. $1$만 전해 들은 사람 $1$에게 $(1, 1)$과 $(1, 2)$의 확률의 비는 $2 : 1$이고, $1$을 따를 때의 평균 $\frac{2}{3} \cdot 6 + \frac{1}{3} \cdot 2 = \frac{14}{3}$과 $2$로 바꿀 때의 평균 $\frac{2}{3} \cdot 7 + 0 = \frac{14}{3}$이 같습니다.
:::

:::check[$\alpha$, $\beta$, $\gamma$, $\varepsilon$이 모두 0이 아니고 혼합 내시 균형이 셋이면 상관 균형은 몇 개입니까?]
무한히 많습니다. 혼합 내시 균형 가운데 둘은 서로 다른 순수 전략의 프로필이 정하는 것이고, 그것들이 정하는 두 분포를 무게 $\lambda$와 $1 - \lambda$로 섞은 것은 $0 \le \lambda \le 1$인 모든 $\lambda$에서 상관 균형 항목의 (3)의 (i)에 의해 상관 균형입니다. $\lambda$가 다르면 분포도 다릅니다.
:::
