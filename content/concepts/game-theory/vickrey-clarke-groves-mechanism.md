---
title: 비크리–클라크–그로브스 메커니즘
title_en: The Vickrey–Clarke–Groves Mechanism
aliases: [VCG 메커니즘, 그로브스 메커니즘, 클라크 메커니즘, 중심축 메커니즘, 그로브스의 정리, VCG mechanism, Groves mechanism, Clarke mechanism, pivotal mechanism]
kind: theorem
field: game-theory
msc: ["91B14", "91A10"]
level: undergrad
summary: 저마다 결정마다의 평가를 신고하고, 신고한 평가의 합이 가장 큰 결정을 고른 뒤 돈을 주고받는 그로브스 메커니즘을 전략형 게임으로 정의하고, 자기의 평가를 그대로 신고하는 것이 우월 전략이라는 그로브스의 정리를 증명한다. 치르는 돈이 음수가 아닌 클라크의 꼴과, 2차가격 경매가 그 특별한 경우라는 것, 돈을 빼면 성립하지 않는 예도 보인다.
requires: [strategic-form-game, dominated-strategy, second-price-auction, sum-over-a-finite-set, maximum-of-finite-set, image-of-finite-set, finite-set, order-properties-of-reals]
proof: full
sources:
  - ref: apt-strategic-games
    loc: "7 Mechanism Design, p.21–26, Groves mechanism 의 정의, p.23–24, Theorem 7.3, p.24, Note 7.4, p.25"
    checked: original
    note: "(2)가 Theorem 7.3 이고 증명도 같다. 출처는 결정에 대한 초기 이득을 유형의 함수로 적고, 이 항목은 결정의 집합 위의 함수를 바로 신고하게 한다. (3)이 'pivotal mechanism' 이고, 받는 돈이 0 이하라는 말이 p.24 에 있다. (4)는 Note 7.4 의 내용이고, 출처는 그 증명을 연습문제로 둔다. 신고한 평가의 합을 가장 크게 하는 결정을 고르는 규칙을 출처는 'efficient' 라 부른다(p.23). (5)는 돈이 없는 공공사업 결정에서 신고를 바꾸어 결정을 움직인다는 p.23 의 말과 같은 발상이다. 예시 '받는 돈의 합' 은 사업을 하지 않는데도 두 사람이 세금을 내는 p.26 의 Table 3 과 같은 발상이고, 반례 '음수인 평가가 있을 때의 이득' 처럼 세금이 0 인데 이득이 음수인 사람은 Table 2(p.26)에 있다."
  - ref: bonanno-game-theory
    loc: "1.4 The pivotal mechanism, p.24–28, Theorem 1.2, p.28; Appendix 1.A, p.40–42; Exercise 1.9, p.46–47, 답, p.56"
    checked: original
    note: "공공사업을 할지 말지의 두 가지 결정에 대한 클라크의 꼴을 다룬다. Theorem 1.2 가 그 경우의 (2)이고, 증명은 경우를 나누어 표로 한다. 이득을 보는 쪽은 부풀려 말하고 손해를 보는 쪽은 손해를 부풀려 말하게 된다는 p.25 의 말이 (5)와 이어진다. 결정과 사람마다 치르는 돈을 구하고 거짓 신고의 이득을 견주는 예시 '두 사람과 두 결정의 클라크 메커니즘' 은 다섯 사람의 Exercise 1.9 와 같은 계산이다."
  - ref: afp-games-and-social-choice
    loc: "thys/Vickrey_Clarke_Groves/CombinatorialAuction.thy:519, 535–550"
    checked: original
    note: "여러 물건의 경매에서 클라크의 꼴로 정한 값 vcgp 가 0 이상이라는 NonnegPrices 가 (3)의 (i)에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
전략형 게임, $S_{-i}$, $b_{-i}$, $(a, t)$, 전략의 이름을 바꾼 게임은 [[strategic-form-game|전략형 게임]]의 것이고, 우월 전략은 [[dominated-strategy|지배되는 전략과 우월 전략]]의 것이다. 유한집합 위의 합은 [[sum-over-a-finite-set]]의 것이다. $N$은 자연수, $I = \{1, \dots, N\}$이고 $N = 1$이어도 된다. $D$는 공집합이 아닌 유한집합이고, 그 원소를 **결정**이라 한다.

$D$에서 $\mathbb{R}$로의 함수를 $D$ 위의 **평가**(valuation)라 한다. $i \in I$마다 평가의 공집합이 아닌 집합 $S_i$가 정해져 있다고 하고 $S = \operatorname{Seq}(S_1, \dots, S_N)$으로 둔다. $b \in S$에서 $b(i)$는 사람 $i$가 신고한 평가이고 $b_i$로 쓴다. 곧 $b_i(x)$는 결정 $x \in D$에 대한 실수이다.

**그로브스 메커니즘.** 함수 $d : S \to D$가 다음을 만족할 때 $d$를 **신고의 합이 가장 큰 결정 규칙**이라 한다. 모든 $b \in S$와 $x \in D$에서
$$
\sum_{j \in I} b_j(x) \le \sum_{j \in I} b_j(d(b))
$$
이다. 이런 $d$와, $i \in I$마다 함수 $h_i : S_{-i} \to \mathbb{R}$이 정해져 있을 때 이 자료를 **그로브스 메커니즘**(Groves mechanism)이라 한다. $b \in S$에서 사람 $i$가 **받는 돈**은 실수
$$
\tau_i(b) = \sum_{j \in I - \{i\}} b_j(d(b)) + h_i(b_{-i})
$$
이다. $\tau_i(b) < 0$이면 $-\tau_i(b)$를 치른다고 읽는다.

$z \in S$를 하나 정하고 $z_i$를 사람 $i$의 **참 평가**라 하자. 전략의 집합이 $S_1, \dots, S_N$이고 이득 함수가
$$
u_i(b) = z_i(d(b)) + \tau_i(b)
$$
인 전략형 게임을 참 평가 $z$의 **메커니즘의 게임**이라 한다. 전략 $z_i \in S_i$를 사람 $i$의 **정직한 신고**라 한다.

다음이 성립한다.

1. (결정 규칙의 존재) 신고의 합이 가장 큰 결정 규칙이 있다.
2. (그로브스의 정리) 모든 그로브스 메커니즘과 모든 $z \in S$, $i \in I$에 대하여, 참 평가 $z$의 메커니즘의 게임에서 정직한 신고 $z_i$는 사람 $i$의 우월 전략이다.
3. (클라크의 꼴) 모든 $i \in I$와 $t \in S_{-i}$에서
   $$
   h_i(t) = -\max_{x \in D} \sum_{j \in I - \{i\}} t_j(x)
   $$
   인 그로브스 메커니즘을 **클라크 메커니즘**(Clarke mechanism)이라 하고, $q_i(b) = -\tau_i(b)$를 사람 $i$가 **치르는 돈**이라 한다.
   - (i) 모든 $b \in S$에서 $q_i(b) \ge 0$이다. $q_i(b) = 0$인 것은 정확히, $d(b)$가 다른 사람들의 신고의 합 $\sum_{j \in I - \{i\}} b_j(x)$도 가장 크게 하는 결정일 때이다.
   - (ii) 모든 $x \in D$에서 $z_i(x) \ge 0$이면, 모든 $t \in S_{-i}$에서 $u_i(z_i, t) \ge 0$이다.
   - (iii) $N = 1$이면 $q_1(b) = 0$이다.
4. (2차가격 경매) $D = I$라 하고, 실수 $c \ge 0$에 대하여 $i$에서의 값이 $c$이고 나머지에서 $0$인 평가를 $c\,\mathbf{1}_i$로 쓰자. 모든 $i$에서 $S_i = \{c\,\mathbf{1}_i : c \ge 0\}$이라 하고, $b_i = c_i\,\mathbf{1}_i$일 때 $d(b)$를 $c_i$가 가장 큰 $i$ 가운데 가장 작은 번호로 정한다. $d$는 신고의 합이 가장 큰 결정 규칙이고, $a_1, \dots, a_N \ge 0$일 때 참 평가 $z_i = a_i\,\mathbf{1}_i$의 이 클라크 메커니즘의 게임은 값 $a_1, \dots, a_N$의 [[second-price-auction|2차가격 경매]]에서 전략 $c$의 이름을 $c\,\mathbf{1}_i$로 바꾼 게임이다.
5. (돈이 없을 때) $D = \{0, 1\}$, $N = 2$이고 $S_1 = S_2$가 $D$ 위의 $0$ 이상인 평가 전체의 집합이라 하자. 신고의 합이 가장 큰 어떤 결정 규칙 $d$에 대해서도, $b \in S$에서 사람 $i$의 이득이 $z_i(d(b))$인 게임에서 $z_2$가 사람 $2$의 우월 전략이 아닌 $z \in S$가 있다.
:::

:::english
Strategic form games, $S_{-i}$, $b_{-i}$, $(a, t)$ and games obtained by renaming strategies are those of the entry on strategic form games, and dominant strategies are those of the entry on dominated strategies. Sums over finite sets are those of their entry. Let $N$ be a natural number and $I = \{1, \dots, N\}$, where $N = 1$ is allowed. Let $D$ be a nonempty finite set, whose elements are called **decisions**.

A function from $D$ to $\mathbb{R}$ is called a **valuation** on $D$. For each $i \in I$ a nonempty set $S_i$ of valuations is given, and we put $S = \operatorname{Seq}(S_1, \dots, S_N)$. For $b \in S$, $b(i)$ is the valuation reported by player $i$, and we write it as $b_i$. Thus $b_i(x)$ is a real number for a decision $x \in D$.

**Groves mechanisms.** A function $d : S \to D$ is called a **decision rule with the largest reported sum** if it satisfies the following. For all $b \in S$ and $x \in D$,
$$
\sum_{j \in I} b_j(x) \le \sum_{j \in I} b_j(d(b)).
$$
Such a $d$ together with functions $h_i : S_{-i} \to \mathbb{R}$ for $i \in I$ is called a **Groves mechanism**. The money that player $i$ **receives** at $b \in S$ is the real number
$$
\tau_i(b) = \sum_{j \in I - \{i\}} b_j(d(b)) + h_i(b_{-i}).
$$
If $\tau_i(b) < 0$, we read this as paying $-\tau_i(b)$.

Fix $z \in S$ and call $z_i$ the **true valuation** of player $i$. The strategic form game with the strategy sets $S_1, \dots, S_N$ and the payoff functions
$$
u_i(b) = z_i(d(b)) + \tau_i(b)
$$
is called the **game of the mechanism** with true valuations $z$. The strategy $z_i \in S_i$ is called the **truthful report** of player $i$.

The following hold.

1. (Existence of decision rules) There is a decision rule with the largest reported sum.
2. (Groves's theorem) For every Groves mechanism, every $z \in S$ and every $i \in I$, the truthful report $z_i$ is a dominant strategy of player $i$ in the game of the mechanism with true valuations $z$.
3. (Clarke's form) The Groves mechanism in which, for all $i \in I$ and $t \in S_{-i}$,
   $$
   h_i(t) = -\max_{x \in D} \sum_{j \in I - \{i\}} t_j(x)
   $$
   is called the **Clarke mechanism**, and $q_i(b) = -\tau_i(b)$ is called the money that player $i$ **pays**.
   - (i) $q_i(b) \ge 0$ for every $b \in S$. We have $q_i(b) = 0$ exactly when $d(b)$ is a decision that also makes the sum $\sum_{j \in I - \{i\}} b_j(x)$ of the reports of the others largest.
   - (ii) If $z_i(x) \ge 0$ for every $x \in D$, then $u_i(z_i, t) \ge 0$ for every $t \in S_{-i}$.
   - (iii) If $N = 1$, then $q_1(b) = 0$.
4. (The second-price auction) Let $D = I$, and for a real number $c \ge 0$ write $c\,\mathbf{1}_i$ for the valuation whose value is $c$ at $i$ and $0$ elsewhere. Let $S_i = \{c\,\mathbf{1}_i : c \ge 0\}$ for every $i$, and for $b_i = c_i\,\mathbf{1}_i$ let $d(b)$ be the least number among the $i$ for which $c_i$ is largest. Then $d$ is a decision rule with the largest reported sum, and for $a_1, \dots, a_N \ge 0$ the game of this Clarke mechanism with true valuations $z_i = a_i\,\mathbf{1}_i$ is the game obtained from the second-price auction with values $a_1, \dots, a_N$ by renaming the strategy $c$ to $c\,\mathbf{1}_i$.
5. (Without money) Let $D = \{0, 1\}$, $N = 2$, and let $S_1 = S_2$ be the set of all valuations on $D$ that are at least $0$. For every decision rule $d$ with the largest reported sum there is $z \in S$ such that $z_2$ is not a dominant strategy of player $2$ in the game in which the payoff of player $i$ at $b \in S$ is $z_i(d(b))$.
:::

## 직관

여럿이 함께 결정 하나를 골라야 하고, 저마다 결정마다 얼마만큼의 값을 매기고 있다고 합시다. 신고한 값의 합이 가장 큰 결정을 고르기로 하면, 자기가 바라는 결정의 값을 부풀려 신고할 까닭이 생깁니다. (5)가 그런 예입니다.

그로브스 메커니즘은 결정과 함께 돈을 주고받습니다. 사람 $i$에게는 다른 사람들이 신고한 값의 합을 그대로 줍니다. 여기에 더하는 $h_i$는 $i$의 신고와 상관없는 수입니다. 그러면 $i$의 이득은 자기의 참 평가와 남의 신고를 더한 합이고, 결정 규칙은 바로 신고의 합을 가장 크게 하는 결정을 고릅니다. 자기의 참 평가를 신고하면 규칙이 자기의 이득을 가장 크게 하는 결정을 골라 줍니다.

$h_i$를 어떻게 잡아도 (2)는 성립합니다. 클라크의 꼴은 "$i$가 없었다면 다른 사람들이 얻었을 가장 큰 합"을 뺍니다. 그래서 $i$가 치르는 돈은 $i$ 때문에 결정이 바뀌어 다른 사람들의 신고의 합이 줄어든 만큼입니다. $i$를 빼고 보아도 고른 결정에서 합이 가장 크면 $i$는 돈을 치르지 않습니다. 물건 하나를 누구에게 줄지 정하는 경우에는, 이긴 사람이 없었다면 다음 사람이 얻었을 값이 곧 둘째로 큰 입찰입니다.

조작할 수 없고 전사이면 독재자가 있다는 정리와는 다루는 대상이 다릅니다. 거기서는 결과가 대안 하나이고 아무 선호나 허락했습니다. 여기서는 결과가 결정과 돈의 짝이고, 이득은 평가와 돈의 합이라는 꼴로 정해져 있습니다.

## 증명

:::idea
사람 $i$의 이득은 $z_i$와 다른 사람들의 신고를 더한 합의 $d(b)$에서의 값에, $i$가 바꿀 수 없는 수를 더한 것이다. $z_i$를 신고하면 $d$가 그 합을 가장 크게 한다.
:::

:::hint
$t \in S_{-i}$를 고정하고 $g(x) = z_i(x) + \sum_{j \in I - \{i\}} t_j(x)$로 두라. $u_i(a, t)$를 $g$로 적어 보라.
:::

:::hint
클라크의 꼴에서 정직하게 신고한 사람의 이득은 두 최댓값의 차이다.
:::

:::proof
$D$ 위의 함수가 $D$에서 최댓값을 갖는 것은 [[image-of-finite-set|유한집합의 상]]의 (1)과 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의한 것이다. $x \in D$이고 $b \in S$이면 유한집합 위의 합 항목의 (5)의 (ii)와 (1)의 (iii)에 의해
$$
\sum_{j \in I} b_j(x) = b_i(x) + \sum_{j \in I - \{i\}} b_j(x)
$$
이다.

**(1)의 증명.** 전단사 $\{1, \dots, |D|\} \to D$를 하나 정해 $D$의 원소에 번호를 붙인다. $b \in S$마다 $\sum_{j \in I} b_j(x)$를 가장 크게 하는 $x \in D$ 가운데 번호가 가장 작은 것을 $d(b)$로 둔다.

**(2)의 증명.** $t \in S_{-i}$라 하고 $g(x) = z_i(x) + \sum_{j \in I - \{i\}} t_j(x)$로 둔다. $a \in S_i$에 대하여 $b = (a, t)$이면 $j \ne i$에서 $b_j = t_j$이고 $b_{-i} = t$이므로
$$
\begin{aligned}
u_i(a, t) &= z_i(d(a, t)) \\
&\quad + \sum_{j \in I - \{i\}} t_j(d(a, t)) + h_i(t) \\
&= g(d(a, t)) + h_i(t)
\end{aligned}
$$
이다. $b = (z_i, t)$일 때 $b$의 신고의 합은 $g$이므로, 결정 규칙의 조건에 의해 모든 $x \in D$에서 $g(x) \le g(d(z_i, t))$이다. $x = d(a, t)$로 두면 $u_i(a, t) \le u_i(z_i, t)$이다.

**(3)의 증명.** (i) $b \in S$이고 $G(x) = \sum_{j \in I - \{i\}} b_j(x)$라 하면
$$
q_i(b) = \max_{x \in D} G(x) - G(d(b))
$$
이다. 이 수는 $0$ 이상이고, $0$인 것은 정확히 $G(d(b))$가 $G$의 최댓값일 때이다.

(ii) $G(x) = \sum_{j \in I - \{i\}} t_j(x)$라 하자. (2)의 증명의 $g$는 $z_i + G$이고 $g(d(z_i, t)) = \max_{x \in D} g(x)$이므로
$$
u_i(z_i, t) = \max_{x \in D} g(x) - \max_{x \in D} G(x)
$$
이다. $G$가 $x_0$에서 최댓값을 가지면 $g(x_0) = z_i(x_0) + G(x_0) \ge G(x_0)$이므로 이 수는 $0$ 이상이다.

(iii) $I - \{1\} = \emptyset$이므로 $G$는 값이 늘 $0$이다.

**(4)의 증명.** $b_i = c_i\,\mathbf{1}_i$이면 $x \in I$에서 $\sum_{j \in I} b_j(x) = c_x$이다. 따라서 $d$는 신고의 합이 가장 큰 결정 규칙이다. 2차가격 경매 항목의 기호로, $i$에서의 값이 $c_i$인 입찰의 프로필을 $c$라 하면 $d(b) = \operatorname{win}(c)$이다. $G(x) = \sum_{j \in I - \{i\}} b_j(x)$는 $x \ne i$이면 $c_x$이고 $x = i$이면 $0$이므로, $G$의 최댓값은 $m_i(c_{-i})$이다. $d(b) = i$이면 $G(d(b)) = 0$이므로 $q_i(b) = m_i(c_{-i})$이고 이득은 $a_i - m_i(c_{-i})$이다. $d(b) = k \ne i$이면 $c_k$는 모든 입찰의 최댓값이고 $0$ 이상이므로 $G(k) = c_k = m_i(c_{-i})$이고, $q_i(b) = 0$, $z_i(k) = 0$이어서 이득은 $0$이다. 두 이득은 2차가격 경매의 것과 같다. $c$를 $c\,\mathbf{1}_i$로 보내는 함수 $[0, \infty) \to S_i$는 전단사이다.

**(5)의 증명.** $z_1(0) = 0$, $z_1(1) = 3$, $z_2(0) = 2$, $z_2(1) = 0$이라 하자. 두 사람이 $z_1$, $z_2$를 신고하면 합은 $0$에서 $2$, $1$에서 $3$이므로 $d$의 값은 $1$이고 사람 $2$의 이득은 $z_2(1) = 0$이다. 사람 $2$가 $a(0) = 4$, $a(1) = 0$인 $a$를 신고하면 합은 $0$에서 $4$, $1$에서 $3$이므로 $d$의 값은 $0$이고 사람 $2$의 이득은 $z_2(0) = 2$이다. 따라서 $z_2$는 우월 전략이 아니다.
:::

## 예시와 반례

:::example[두 사람과 두 결정의 클라크 메커니즘]
(5)의 증명의 $z_1$, $z_2$를 클라크 메커니즘에서 정직하게 신고하면 결정은 $1$입니다. 사람 $1$이 없으면 사람 $2$의 신고는 $0$에서 $2$로 가장 크고 $1$에서는 $0$이므로 $q_1 = 2 - 0 = 2$입니다. 사람 $2$가 없어도 결정은 $1$이므로 $q_2 = 0$입니다. 이득은 $3 - 2 = 1$과 $0$입니다. 사람 $2$가 $0$에서의 값을 $4$로 신고하면 결정이 $0$으로 바뀌지만, $q_2 = 3 - 0 = 3$을 치르므로 이득은 $2 - 3 = -1$입니다.
:::

:::example[받는 돈의 합]
위의 예에서 정직하게 신고할 때 받는 돈의 합은 $\tau_1 + \tau_2 = -2$입니다. 두 사람이 치른 돈 $2$는 두 사람의 이득 어디에도 들어가지 않습니다. 결정 $1$에서 평가의 합은 $3$이지만 이득의 합은 $1$입니다. (2)와 (3)은 신고의 합이 가장 큰 결정을 고른다는 것과 정직한 신고가 우월 전략이라는 것을 말할 뿐, 받는 돈의 합이 $0$이라고 하지 않습니다.
:::

:::counterexample[음수인 평가가 있을 때의 이득]
(3)의 (ii)에서 $z_i(x) \ge 0$을 뺄 수 없습니다. $D = \{0, 1\}$, $N = 2$이고 $z_1(0) = 0$, $z_1(1) = -1$, $z_2(0) = 0$, $z_2(1) = 5$라 합시다. 모두 정직하게 신고하면 결정은 $1$이고, 사람 $1$이 없어도 결정은 $1$이므로 $q_1 = 0$입니다. 사람 $1$의 이득은 $-1$입니다. 이때에도 (2)에 의해 정직한 신고는 우월 전략입니다.
:::

## 확인 질문

:::check[모든 $h_i$가 $0$인 그로브스 메커니즘에서 정직하게 신고한 사람 $i$의 이득은 얼마입니까?]
$\max_{x \in D} \bigl(z_i(x) + \sum_{j \in I - \{i\}} b_j(x)\bigr)$입니다. 다른 사람들의 신고까지 더한 합의 최댓값입니다. 모두 정직하면 모든 사람의 이득이 같은 수, 곧 평가의 합의 최댓값이 됩니다. $h_i$를 바꾸면 이득은 달라지지만 어느 신고가 더 나은지는 달라지지 않습니다.
:::

:::check[$h_i$가 사람 $i$의 신고 $b_i$에도 달려 있어도 (2)가 성립합니까?]
성립하지 않을 수 있습니다. $D$의 원소가 하나이고 $h_1$ 대신 $b_1$의 그 원소에서의 값을 쓰면, 사람 $1$은 더 큰 수를 신고할수록 이득이 커집니다. $S_1$이 모든 평가의 집합이면 우월 전략이 없습니다. 증명은 $h_i(t)$가 $a$를 바꾸어도 그대로라는 것을 씁니다.
:::
