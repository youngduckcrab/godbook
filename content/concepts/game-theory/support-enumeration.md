---
title: 지지집합으로 균형 구하기
title_en: Finding Equilibria by Support Enumeration
aliases: [지지집합 열거, 지지집합 나열, 두 전략 게임의 균형의 개수, support enumeration, support testing, number of equilibria of 2 by 2 games]
kind: theorem
proof: full
field: game-theory
msc: ["91A05", "91A10", "91-08"]
level: undergrad
summary: 두 행렬로 적은 게임의 모든 혼합 내시 균형은, 확률이 양수일 수 있는 자리를 먼저 정하고 연립일차방정식을 푼 뒤 부등식을 확인하는 일을 유한 번 해서 얻어진다. 전략이 둘씩인 게임에서 이득의 차 네 개가 모두 0이 아니면 혼합 내시 균형은 정확히 하나이거나 정확히 셋이다.
requires: [strategic-form-game, strategic-form-examples, dominated-strategy, mixed-extension-of-a-game, mixed-nash-equilibrium-criterion, mixed-equilibrium-examples, bimatrix-game, zero-sum-game-equilibria, entropy-of-a-finite-distribution, matrix-game, matrix-game-examples, matrix, transpose, finite-set, number-of-elements-is-unique, number-of-functions, order-properties-of-reals]
sources:
  - ref: von-stengel-two-player-equilibria
    loc: "2 Bimatrix games and the best response condition, (3) 뒤의 계산, pp.3–5, Definition 2, Proposition 3, p.5, Proposition 3 의 증명, Algorithm 4 (Equilibria by support enumeration), p.6; Figure 1, p.7"
    checked: original
    note: "Algorithm 4 가 (1)의 방법이다. 출처는 퇴화하지 않은(nondegenerate) 게임에서 원소의 개수가 같은 두 집합만 살피고, (1)은 그 조건 없이 모든 공집합이 아닌 집합의 짝을 살핀다. Definition 2 가 (2)의 가정이고 Proposition 3 이 (2)의 결론이다. (2)의 증명은 출처의 증명과 같다. 출처는 3 × 2 게임에서 균형 셋을 구하고, 연립방정식을 풀 수 있지만 균형이 되지 않는 집합의 짝도 하나 보인다. 예시 '행이 둘이고 열이 셋인 게임의 균형 모두 구하기' 가 같은 차례의 계산이다. p.7 의 Figure 1 은 상대의 확률에 따른 이득의 직선 가운데 가장 위의 것을 이은 그림(upper envelope)으로 최적 대응을 읽는다."
  - ref: bonanno-game-theory
    loc: "5.3절, Theorem 5.2, p.196–197, Table 5.6 과 그 뒤, pp.198–200; Exercise 5.8, p.208, Exercise 5.10, p.209"
    checked: original
    note: "출처는 상대의 확률에 따른 순수 전략마다의 이득을 직선으로 그려 가장 큰 것을 찾고, 두 직선이 만나는 곳에서만 섞는 균형을 찾는다. 예시 '행이 둘이고 열이 셋인 게임의 균형 모두 구하기' 에서 구간을 나누는 방법이 이것이다. 반례 '방정식은 풀리지만 부등식이 깨지는 짝' 은 p.198 의 예와 같은 발상이다. Exercise 5.8 은 3 × 2 게임의 균형을, Exercise 5.10 은 두 성분을 매개변수로 둔 2 × 2 게임의 균형을 묻는다."
  - ref: knight-game-theory-course
    loc: "Chapter 6 - Nash equilibria in mixed strategies, Equality of payoffs theorem, Content/Chapter_06-Nash_Equilibria_in_mixed_strategies.md:88–170; Homework 2, Homework/Homework_2.md:51–88, Homework/Solution_2.md:154–222"
    checked: original
    note: "지지집합의 정의(줄 90–97)와, 균형에서 지지집합에 드는 전략의 이득이 모두 같다는 정리(줄 103–111)가 있고, 동전 맞추기의 균형을 그 정리로 구한다(줄 144–170). Homework 2 의 4번과 5번은 2 × 2 게임과 3 × 2 게임의 균형을 구하는 문제이고, 6번은 순수 내시 균형이 없는 2 × 2 게임의 섞는 균형을 네 성분의 식으로 나타내는 문제이다. 6번의 식이 (3)의 (iv)와 같은 꼴이다."
  - ref: knight-game-theory-class-site
    loc: "Nash Equilibrium: worked solutions, Question 2 (b), src/solutions/nash-equilibrium.md:107–167"
    checked: original
    note: "순수 내시 균형이 둘인 2 × 2 게임에서 이득의 직선 둘이 만나는 확률로 섞는 균형 하나를 더 구한다. (3)의 (iii)과 같은 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$m$, $n$이 자연수이고 $A$, $B$가 $m \times n$ [[matrix|행렬]], 그 $(i, k)$ 성분이 $a_{i,k}$, $b_{i,k}$라 하자. 행렬 $A$, $B$로 적은 게임은 [[strategic-form-game|전략형 게임]]의 (4)의 것이고, 혼합 전략 프로필 $(y, x)$와 이득은 [[mixed-extension-of-a-game|게임의 혼합 확장]]의 (7)의 것, 혼합 내시 균형은 [[mixed-nash-equilibrium-criterion|혼합 내시 균형과 그 판정]]의 것이다. $\operatorname{br}_A(x)$와 $\operatorname{br}_{B^T}(y)$는 [[bimatrix-game|두 행렬로 적은 게임의 균형 판정]]의 것이고, $\operatorname{Mix}_n$은 [[matrix-game|행렬 게임]], $\operatorname{supp}$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이다.

**자리의 짝이 정하는 조건.** $\emptyset \ne J \subseteq \{1, \dots, m\}$, $\emptyset \ne K \subseteq \{1, \dots, n\}$이라 하자. $y \in \mathbb{R}^m$, $x \in \mathbb{R}^n$과 실수 $u$, $w$에 대한 다음 등식들을 $(J, K)$의 **방정식**이라 한다.
$$
\begin{aligned}
&x_1 + \cdots + x_n = 1, \\
&x_k = 0 \quad (k \notin K), \\
&(Ax)_i = u \quad (i \in J), \\
&y_1 + \cdots + y_m = 1, \\
&y_i = 0 \quad (i \notin J), \\
&(B^T y)_k = w \quad (k \in K)
\end{aligned}
$$
다음 부등식들을 $(J, K)$의 **부등식**이라 한다.
$$
\begin{aligned}
&x_k \ge 0 \quad (k \in K), \\
&(Ax)_i \le u \quad (i \notin J), \\
&y_i \ge 0 \quad (i \in J), \\
&(B^T y)_k \le w \quad (k \notin K)
\end{aligned}
$$

다음이 성립한다.

1. (지지집합으로 구하기)
   - (i) $y$, $x$, $u$, $w$가 $(J, K)$의 방정식과 부등식을 모두 만족하면 $(y, x)$는 혼합 내시 균형이고 $u_1(y, x) = u$, $u_2(y, x) = w$이다.
   - (ii) $(y, x)$가 혼합 내시 균형이고
     $$
     \begin{aligned}
     \operatorname{supp} y &\subseteq J \subseteq \operatorname{br}_A(x), \\
     \operatorname{supp} x &\subseteq K \subseteq \operatorname{br}_{B^T}(y)
     \end{aligned}
     $$
     이면 $y$, $x$, $u = u_1(y, x)$, $w = u_2(y, x)$는 $(J, K)$의 방정식과 부등식을 모두 만족한다. $J = \operatorname{supp} y$, $K = \operatorname{supp} x$가 그런 짝이다.

   따라서 공집합이 아닌 $J$, $K$의 짝 $(2^m - 1)(2^n - 1)$개마다 방정식을 풀고 부등식을 확인하면 혼합 내시 균형을 모두 얻는다.
2. (자리의 개수가 같을 때) 모든 $z \in \operatorname{Mix}_n$에서 $|\operatorname{br}_A(z)| \le |\operatorname{supp} z|$이고 모든 $z \in \operatorname{Mix}_m$에서 $|\operatorname{br}_{B^T}(z)| \le |\operatorname{supp} z|$이면, 모든 혼합 내시 균형 $(y, x)$에서 $|\operatorname{supp} y| = |\operatorname{supp} x|$이다.
3. (전략이 둘씩인 게임) $m = n = 2$이고
   $$
   \begin{aligned}
   \alpha &= a_{1,1} - a_{2,1}, \\
   \beta &= a_{2,2} - a_{1,2}, \\
   \gamma &= b_{1,1} - b_{1,2}, \\
   \varepsilon &= b_{2,2} - b_{2,1}
   \end{aligned}
   $$
   가 모두 $0$이 아니라 하자. 혼합 내시 균형은 정확히 하나이거나 정확히 셋이다. 자세히는 다음과 같다. (iii)과 (iv)에서
   $$
   \begin{aligned}
   x^* &= \Bigl(\frac{\beta}{\alpha + \beta},\ \frac{\alpha}{\alpha + \beta}\Bigr), \\
   y^* &= \Bigl(\frac{\varepsilon}{\gamma + \varepsilon},\ \frac{\gamma}{\gamma + \varepsilon}\Bigr)
   \end{aligned}
   $$
   이고 네 값은 모두 양수이다.
   - (i) $\alpha\beta < 0$이면 혼합 내시 균형은 하나이다. $\alpha > 0$일 때 그것은 $\gamma > 0$이면 $(e_1, e_1)$, $\gamma < 0$이면 $(e_1, e_2)$이고, $\alpha < 0$일 때 그것은 $\varepsilon > 0$이면 $(e_2, e_2)$, $\varepsilon < 0$이면 $(e_2, e_1)$이다.
   - (ii) $\gamma\varepsilon < 0$이면 혼합 내시 균형은 하나이다. $\gamma > 0$일 때 그것은 $\alpha > 0$이면 $(e_1, e_1)$, $\alpha < 0$이면 $(e_2, e_1)$이고, $\gamma < 0$일 때 그것은 $\beta > 0$이면 $(e_2, e_2)$, $\beta < 0$이면 $(e_1, e_2)$이다.
   - (iii) $\alpha\beta > 0$, $\gamma\varepsilon > 0$, $\alpha\gamma > 0$이면 혼합 내시 균형은 정확히 셋이다. $\alpha > 0$일 때 그것은 $(e_1, e_1)$, $(e_2, e_2)$, $(y^*, x^*)$이고, $\alpha < 0$일 때 그것은 $(e_1, e_2)$, $(e_2, e_1)$, $(y^*, x^*)$이다.
   - (iv) $\alpha\beta > 0$, $\gamma\varepsilon > 0$, $\alpha\gamma < 0$이면 혼합 내시 균형은 $(y^*, x^*)$ 하나이다.
4. (네 수에 $0$이 있을 때) (3)의 가정을 빼면 결론이 성립하지 않는다.
   - (i) $A = B = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$으로 적은 게임의 혼합 내시 균형은 정확히 $(e_1, e_1)$과 $(e_2, e_2)$의 둘이다.
   - (ii) $A = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$, $B = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$으로 적은 게임의 혼합 내시 균형은 정확히 $x \in \operatorname{Mix}_2$일 때의 $(e_1, x)$이고, 무한히 많다.
:::

:::english
Let $m$ and $n$ be natural numbers and let $A$, $B$ be $m \times n$ matrices with $(i, k)$ entries $a_{i,k}$, $b_{i,k}$. The game written with the matrices $A$, $B$ is that of (4) of the entry on strategic form games, the mixed strategy profiles $(y, x)$ and payoffs are those of (7) of the entry on the mixed extension, and mixed Nash equilibria are those of the entry on mixed Nash equilibria. $\operatorname{br}_A(x)$ and $\operatorname{br}_{B^T}(y)$ are those of the entry on equilibria of bimatrix games, $\operatorname{Mix}_n$ is that of the entry on matrix games, and $\operatorname{supp}$ is that of the entry on the entropy of a finite distribution.

**The conditions given by a pair of sets of positions.** Let $\emptyset \ne J \subseteq \{1, \dots, m\}$ and $\emptyset \ne K \subseteq \{1, \dots, n\}$. The following equalities for $y \in \mathbb{R}^m$, $x \in \mathbb{R}^n$ and real numbers $u$, $w$ are called the **equations** of $(J, K)$.
$$
\begin{aligned}
&x_1 + \cdots + x_n = 1, \\
&x_k = 0 \quad (k \notin K), \\
&(Ax)_i = u \quad (i \in J), \\
&y_1 + \cdots + y_m = 1, \\
&y_i = 0 \quad (i \notin J), \\
&(B^T y)_k = w \quad (k \in K)
\end{aligned}
$$
The following inequalities are called the **inequalities** of $(J, K)$.
$$
\begin{aligned}
&x_k \ge 0 \quad (k \in K), \\
&(Ax)_i \le u \quad (i \notin J), \\
&y_i \ge 0 \quad (i \in J), \\
&(B^T y)_k \le w \quad (k \notin K)
\end{aligned}
$$

The following hold.

1. (Finding equilibria by supports)
   - (i) If $y$, $x$, $u$, $w$ satisfy all the equations and inequalities of $(J, K)$, then $(y, x)$ is a mixed Nash equilibrium, and $u_1(y, x) = u$, $u_2(y, x) = w$.
   - (ii) If $(y, x)$ is a mixed Nash equilibrium and
     $$
     \begin{aligned}
     \operatorname{supp} y &\subseteq J \subseteq \operatorname{br}_A(x), \\
     \operatorname{supp} x &\subseteq K \subseteq \operatorname{br}_{B^T}(y),
     \end{aligned}
     $$
     then $y$, $x$, $u = u_1(y, x)$, $w = u_2(y, x)$ satisfy all the equations and inequalities of $(J, K)$. The sets $J = \operatorname{supp} y$, $K = \operatorname{supp} x$ form such a pair.

   Hence solving the equations and checking the inequalities for each of the $(2^m - 1)(2^n - 1)$ pairs of nonempty sets $J$, $K$ gives all the mixed Nash equilibria.
2. (When the numbers of positions agree) If $|\operatorname{br}_A(z)| \le |\operatorname{supp} z|$ for every $z \in \operatorname{Mix}_n$ and $|\operatorname{br}_{B^T}(z)| \le |\operatorname{supp} z|$ for every $z \in \operatorname{Mix}_m$, then $|\operatorname{supp} y| = |\operatorname{supp} x|$ for every mixed Nash equilibrium $(y, x)$.
3. (Games with two strategies each) Let $m = n = 2$ and suppose that
   $$
   \begin{aligned}
   \alpha &= a_{1,1} - a_{2,1}, \\
   \beta &= a_{2,2} - a_{1,2}, \\
   \gamma &= b_{1,1} - b_{1,2}, \\
   \varepsilon &= b_{2,2} - b_{2,1}
   \end{aligned}
   $$
   are all different from $0$. Then there is exactly one mixed Nash equilibrium or there are exactly three. In detail this is as follows. In (iii) and (iv),
   $$
   \begin{aligned}
   x^* &= \Bigl(\frac{\beta}{\alpha + \beta},\ \frac{\alpha}{\alpha + \beta}\Bigr), \\
   y^* &= \Bigl(\frac{\varepsilon}{\gamma + \varepsilon},\ \frac{\gamma}{\gamma + \varepsilon}\Bigr),
   \end{aligned}
   $$
   and the four values are all positive.
   - (i) If $\alpha\beta < 0$, there is one mixed Nash equilibrium. When $\alpha > 0$ it is $(e_1, e_1)$ if $\gamma > 0$ and $(e_1, e_2)$ if $\gamma < 0$, and when $\alpha < 0$ it is $(e_2, e_2)$ if $\varepsilon > 0$ and $(e_2, e_1)$ if $\varepsilon < 0$.
   - (ii) If $\gamma\varepsilon < 0$, there is one mixed Nash equilibrium. When $\gamma > 0$ it is $(e_1, e_1)$ if $\alpha > 0$ and $(e_2, e_1)$ if $\alpha < 0$, and when $\gamma < 0$ it is $(e_2, e_2)$ if $\beta > 0$ and $(e_1, e_2)$ if $\beta < 0$.
   - (iii) If $\alpha\beta > 0$, $\gamma\varepsilon > 0$ and $\alpha\gamma > 0$, there are exactly three mixed Nash equilibria. When $\alpha > 0$ they are $(e_1, e_1)$, $(e_2, e_2)$, $(y^*, x^*)$, and when $\alpha < 0$ they are $(e_1, e_2)$, $(e_2, e_1)$, $(y^*, x^*)$.
   - (iv) If $\alpha\beta > 0$, $\gamma\varepsilon > 0$ and $\alpha\gamma < 0$, the only mixed Nash equilibrium is $(y^*, x^*)$.
4. (When some of the four numbers are $0$) Without the assumption of (3) the conclusion fails.
   - (i) The mixed Nash equilibria of the game written with $A = B = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ are exactly the two profiles $(e_1, e_1)$ and $(e_2, e_2)$.
   - (ii) The mixed Nash equilibria of the game written with $A = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$, $B = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$ are exactly the profiles $(e_1, x)$ with $x \in \operatorname{Mix}_2$, and there are infinitely many of them.
:::

## 직관

혼합 내시 균형을 찾는 일이 어려워 보이는 까닭은 확률 $y$와 $x$가 무한히 많기 때문입니다. 그런데 어느 자리의 확률이 양수인지를 먼저 정해 두면 남는 것은 연립일차방정식입니다. 확률이 양수인 자리의 이득은 모두 같아야 하고, 그 이득은 상대의 확률에 대한 일차식이기 때문입니다. 자리의 집합은 유한 개뿐이니 그 짝마다 한 번씩 풀면 됩니다.

방정식을 보면 $x$의 조건에는 $A$만, $y$의 조건에는 $B$만 나옵니다. 사람 $2$의 확률 $x$는 자기 이득이 아니라 사람 $1$의 이득이 같아지도록 정해집니다. 방정식을 풀어 얻은 것이 모두 균형은 아닙니다. 음수가 나오면 확률이 아니고, 고르지 않은 자리의 이득이 더 크면 그쪽으로 바꾸고 싶어지므로 균형이 아닙니다. 부등식이 이 두 가지를 거릅니다.

전략이 둘씩일 때 $\alpha$는 상대가 $1$을 고를 때 행 $1$이 행 $2$보다 나은 정도이고, $\beta$는 상대가 $2$를 고를 때 행 $2$가 행 $1$보다 나은 정도입니다. $\alpha$와 $\beta$의 부호가 다르면 한 행이 언제나 낫습니다. 두 사람 모두 부호가 같으면, 저마다 무엇이 나은지가 상대에게 달려 있습니다. 두 사람이 모두 상대와 맞추려 하거나 모두 어긋나려 하면 서로 뜻이 맞는 칸이 둘 생기고, 한 사람은 맞추려 하고 한 사람은 어긋나려 하면 그런 칸이 없습니다. 앞의 경우가 (iii), 뒤의 경우가 (iv)입니다.

## 증명

:::idea
(1)은 균형 판정의 두 포함 관계를 등식과 부등식으로 풀어 쓴 것이다. (3)은 강하게 지배되는 전략이 있는 경우를 먼저 떼어 내고, 남은 경우는 필요하면 사람 $2$의 두 전략의 이름을 맞바꾸어 조정 게임이나 동전 맞추기 꼴로 옮긴다.
:::

:::hint
$\alpha\beta < 0$이면 사람 $1$의 두 행 가운데 하나가 다른 하나를 [[dominated-strategy|강하게 지배합니다]]. 어느 행입니까?
:::

:::hint
사람 $2$의 전략 $1$과 $2$의 이름을 맞바꾸면 두 행렬의 열이 맞바뀝니다. 네 수 $\alpha$, $\beta$, $\gamma$, $\varepsilon$은 무엇이 됩니까?
:::

:::proof
**(1).** (i) $x_k = 0$($k \notin K$), $x_k \ge 0$($k \in K$)이고 합이 $1$이므로 $x \in \operatorname{Mix}_n$이고 $\operatorname{supp} x \subseteq K$이다. 같은 까닭으로 $y \in \operatorname{Mix}_m$이고 $\operatorname{supp} y \subseteq J$이다. $J \ne \emptyset$이고 $J$에서는 $(Ax)_i = u$, $J$ 밖에서는 $(Ax)_i \le u$이므로 $u$는 $Ax$의 가장 큰 성분이다. 그래서 $\operatorname{supp} y \subseteq J \subseteq \operatorname{br}_A(x)$이다. $K \ne \emptyset$이므로 같은 논법으로 $w$는 $B^T y$의 가장 큰 성분이고 $\operatorname{supp} x \subseteq K \subseteq \operatorname{br}_{B^T}(y)$이다. 균형 판정의 (1)에 의해 $(y, x)$는 혼합 내시 균형이고, 그 (2)에 의해 이득은 $u$와 $w$이다.

(ii) 균형 판정의 (2)에 의해 $u$는 $Ax$의, $w$는 $B^T y$의 가장 큰 성분이다. $J \subseteq \operatorname{br}_A(x)$이므로 $J$에서 $(Ax)_i = u$이고, 모든 $i$에서 $(Ax)_i \le u$이다. $K \subseteq \operatorname{br}_{B^T}(y)$이므로 $K$에서 $(B^T y)_k = w$이고, 모든 $k$에서 $(B^T y)_k \le w$이다. $\operatorname{supp} x \subseteq K$이므로 $K$ 밖에서 $x_k = 0$이고, $\operatorname{supp} y \subseteq J$이므로 $J$ 밖에서 $y_i = 0$이다. 나머지는 $x \in \operatorname{Mix}_n$, $y \in \operatorname{Mix}_m$이라는 것이다. 균형 판정의 (1)에 의해 $J = \operatorname{supp} y$, $K = \operatorname{supp} x$는 가정을 만족하고, 합이 $1$이므로 두 집합은 공집합이 아니다.

[[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)에 의해 $\{1, \dots, m\}$의 부분집합은 $2^m$개이고 $\{1, \dots, n\}$의 부분집합은 $2^n$개이다. 공집합은 하나씩이므로 짝의 개수는 적힌 것과 같다.

**(2).** 균형 판정의 (1)에 의해 $\operatorname{supp} y \subseteq \operatorname{br}_A(x)$이고 $\operatorname{supp} x \subseteq \operatorname{br}_{B^T}(y)$이다. 가정과 함께 쓰면
$$
\begin{aligned}
|\operatorname{supp} y| &\le |\operatorname{br}_A(x)| \le |\operatorname{supp} x| \\
&\le |\operatorname{br}_{B^T}(y)| \le |\operatorname{supp} y|
\end{aligned}
$$
이므로 모두 등호이다.

**(3).** *(i).* $x \in \operatorname{Mix}_2$이면
$$
(Ax)_1 - (Ax)_2 = \alpha x_1 - \beta x_2
$$
이다. $\alpha > 0 > \beta$이면 $x_1$, $x_2 \ge 0$이고 둘 가운데 하나는 양수이므로 이 수는 양수이다. 그래서 모든 $x$에서 $\operatorname{br}_A(x) = \{1\}$이고, 균형 판정의 (1)에 의해 혼합 내시 균형 $(y, x)$에서는 $y = e_1$이다. $B^T e_1 = (b_{1,1}, b_{1,2})$이므로 $\operatorname{br}_{B^T}(e_1)$은 $\gamma > 0$이면 $\{1\}$, $\gamma < 0$이면 $\{2\}$이다. 따라서 $x$는 각각 $e_1$, $e_2$이고, 거꾸로 이 짝은 균형 판정의 (1)의 조건을 만족한다. $\alpha < 0 < \beta$이면 모든 $x$에서 $\operatorname{br}_A(x) = \{2\}$이므로 $y = e_2$이고, $B^T e_2 = (b_{2,1}, b_{2,2})$이므로 $\operatorname{br}_{B^T}(e_2)$는 $\varepsilon > 0$이면 $\{2\}$, $\varepsilon < 0$이면 $\{1\}$이다. 결론은 앞과 같이 얻는다.

*(ii).* 행렬 $B^T$, $A^T$로 적은 게임의 네 수를 차례로 구하면 $b_{1,1} - b_{1,2} = \gamma$, $b_{2,2} - b_{2,1} = \varepsilon$, $a_{1,1} - a_{2,1} = \alpha$, $a_{2,2} - a_{1,2} = \beta$이다. 그 게임에 (i)을 쓰고 균형 판정의 (5)로 두 전략의 자리를 바꾸면 적힌 결론이다.

*(iii), (iv)에서 $\alpha > 0$일 때.* $\alpha\beta > 0$이므로 $\beta > 0$이고, $\gamma$와 $\varepsilon$은 부호가 같다. $\alpha\gamma > 0$이면 네 수가 모두 양수이다. 이것은 [[strategic-form-examples|전략형 게임의 예]]의 (4)의 부등식이고, [[mixed-equilibrium-examples|혼합 내시 균형의 예]]의 (1)이 적힌 결론이다. $\alpha\gamma < 0$이면 $\alpha, \beta > 0$이고 $\gamma, \varepsilon < 0$이다. 이것은 전략형 게임의 예의 (3)의 부등식이고, 혼합 내시 균형의 예의 (2)가 적힌 결론이다. 그 항목의 $\Delta_A$, $\Delta_B$는 $\alpha + \beta$, $\gamma + \varepsilon$이므로 $x^*$, $y^*$도 여기의 것과 같다.

*(iii), (iv)에서 $\alpha < 0$일 때.* $\beta < 0$이다. 사람 $2$의 전략 $1$과 $2$의 이름을 맞바꾼 게임은 $A$, $B$의 두 열을 맞바꾼 행렬 $\hat{A}$, $\hat{B}$으로 적은 게임이고, 그 네 수는
$$
\begin{aligned}
\hat{\alpha} &= a_{1,2} - a_{2,2} = -\beta, \\
\hat{\beta} &= a_{2,1} - a_{1,1} = -\alpha, \\
\hat{\gamma} &= b_{1,2} - b_{1,1} = -\gamma, \\
\hat{\varepsilon} &= b_{2,1} - b_{2,2} = -\varepsilon
\end{aligned}
$$
이다. $\hat{\alpha}, \hat{\beta} > 0$이고, $\hat{\alpha}\hat{\gamma} = \beta\gamma$의 부호는 $\alpha\gamma$의 부호와 같다. 그래서 앞의 경우를 이 게임에 쓸 수 있다. 혼합 내시 균형과 그 판정의 (6)의 (ii)에 의해 $(y, (x_1, x_2))$가 처음 게임의 혼합 내시 균형인 것은 정확히 $(y, (x_2, x_1))$이 이름을 바꾼 게임의 혼합 내시 균형일 때이다. 이름을 바꾼 게임에서 $(e_1, e_1)$, $(e_2, e_2)$는 처음 게임의 $(e_1, e_2)$, $(e_2, e_1)$이 된다. 섞는 균형에서는
$$
\begin{aligned}
\frac{\hat{\beta}}{\hat{\alpha} + \hat{\beta}} &= \frac{\alpha}{\alpha + \beta}, \\
\frac{\hat{\alpha}}{\hat{\alpha} + \hat{\beta}} &= \frac{\beta}{\alpha + \beta}
\end{aligned}
$$
이므로 두 값을 맞바꾸면 $x^*$이고, $y^*$는 $\gamma$, $\varepsilon$의 부호를 함께 바꾸어도 그대로이다.

네 수가 모두 $0$이 아니면 (i)–(iv) 가운데 하나에 든다. 곧 $\alpha\beta < 0$이거나 $\gamma\varepsilon < 0$이거나, 둘 다 양수이고 $\alpha\gamma$가 양수이거나 음수이다. 그래서 개수는 하나이거나 셋이다.

**(4).** (i) $Ax = (x_1, 0)$이고 $B^T y = (y_1, 0)$이다. $x_1 > 0$인 균형에서는 $\operatorname{br}_A(x) = \{1\}$이므로 $y = e_1$이고, $\operatorname{br}_{B^T}(e_1) = \{1\}$이므로 $x = e_1$이다. $x_1 = 0$인 균형에서는 $x = e_2$이므로 $2 \in \operatorname{br}_{B^T}(y)$, 곧 $y_1 \le 0$이고 $y = e_2$이다. 거꾸로 $\operatorname{br}_A(e_1) = \{1\}$이고 $\operatorname{br}_A(e_2) = \{1, 2\}$이며 $B^T = A$이므로, 두 짝은 균형 판정의 (1)의 조건을 만족한다.

(ii) 모든 $x \in \operatorname{Mix}_2$에서 $Ax = (1, 0)$이므로 $\operatorname{br}_A(x) = \{1\}$이고, 모든 $y$에서 $\operatorname{br}_{B^T}(y) = \{1, 2\}$이다. 균형 판정의 (1)에 의해 $(y, x)$가 혼합 내시 균형인 것은 정확히 $y = e_1$일 때이다. $0 \le t \le 1$인 $t$마다 $(t, 1 - t) \in \operatorname{Mix}_2$이므로 이런 균형은 무한히 많다.
:::

## 예시와 반례

:::example[행이 둘이고 열이 셋인 게임의 균형 모두 구하기]
$$
\begin{aligned}
A &= \begin{pmatrix} 3 & 0 & 1 \\ 1 & 4 & 2 \end{pmatrix}, \\
B &= \begin{pmatrix} 4 & 3 & 0 \\ 1 & 2 & 3 \end{pmatrix}
\end{aligned}
$$
으로 적은 게임을 봅시다. $y = (p, 1 - p)$이면 $B^T y = (1 + 3p,\ 2 + p,\ 3 - 3p)$입니다. 세 수를 견주면 $\operatorname{br}_{B^T}(y)$는 $p < \frac{1}{4}$일 때 $\{3\}$, $p = \frac{1}{4}$일 때 $\{2, 3\}$, $\frac{1}{4} < p < \frac{1}{2}$일 때 $\{2\}$, $p = \frac{1}{2}$일 때 $\{1, 2\}$, $p > \frac{1}{2}$일 때 $\{1\}$입니다. 그래서 $K$로는 이 다섯 집합의 부분집합만 살피면 됩니다.

- $K = \{1\}$이면 $x = e_1$, $Ax = (3, 1)$이므로 $y = e_1$입니다. $p = 1$에서 $\operatorname{br}_{B^T}(y) = \{1\}$이므로 $(e_1, e_1)$은 균형입니다.
- $K = \{3\}$이면 $x = e_3$, $Ax = (1, 2)$이므로 $y = e_2$입니다. $p = 0$에서 $\operatorname{br}_{B^T}(y) = \{3\}$이므로 $(e_2, e_3)$은 균형입니다.
- $K = \{2\}$이면 $x = e_2$, $Ax = (0, 4)$이므로 $y = e_2$인데, $p = 0$에서 $2 \notin \operatorname{br}_{B^T}(y)$이므로 균형이 없습니다.
- $K = \{1, 2\}$이고 $x_1, x_2 > 0$이면 $p = \frac{1}{2}$이므로 두 행의 이득이 같아야 합니다. $3x_1 = x_1 + 4x_2$에서 $x = \bigl(\frac{2}{3}, \frac{1}{3}, 0\bigr)$입니다. 이때 이득은 $u = 2$, $w = \frac{5}{2}$이고 $(B^T y)_3 = \frac{3}{2} \le w$이므로 균형입니다.
- $K = \{2, 3\}$이고 $x_2, x_3 > 0$이면 $p = \frac{1}{4}$이므로 $x_3 = 4x_2 + 2x_3$이어야 하는데 오른쪽이 더 큽니다. 균형이 없습니다.

따라서 혼합 내시 균형은 정확히 $(e_1, e_1)$, $(e_2, e_3)$과 $\bigl(\bigl(\frac{1}{2}, \frac{1}{2}\bigr), \bigl(\frac{2}{3}, \frac{1}{3}, 0\bigr)\bigr)$의 셋입니다.
:::

:::example[두 사람이 모두 전략 2를 고르면 이득이 모두 0인 게임]
$A = \begin{pmatrix} 6 & 2 \\ 7 & 0 \end{pmatrix}$, $B = \begin{pmatrix} 6 & 7 \\ 2 & 0 \end{pmatrix}$이면 $\alpha = \gamma = -1$, $\beta = \varepsilon = -2$입니다. (3)의 (iii)에 의해 혼합 내시 균형은 $(e_1, e_2)$, $(e_2, e_1)$과 $x^* = y^* = \bigl(\frac{2}{3}, \frac{1}{3}\bigr)$일 때의 $(y^*, x^*)$의 셋입니다. 마지막 균형에서 $Ax^* = \bigl(\frac{14}{3}, \frac{14}{3}\bigr)$이므로 두 사람의 이득은 모두 $\frac{14}{3}$입니다.
:::

:::counterexample[방정식은 풀리지만 부등식이 깨지는 짝]
첫 예시의 게임에서 $J = \{1, 2\}$, $K = \{1, 3\}$이면 방정식의 해는 하나입니다. $3x_1 + x_3 = x_1 + 2x_3$에서 $x = \bigl(\frac{1}{3}, 0, \frac{2}{3}\bigr)$, $u = \frac{5}{3}$이고, $1 + 3p = 3 - 3p$에서 $y = \bigl(\frac{1}{3}, \frac{2}{3}\bigr)$, $w = 2$입니다. 네 확률은 모두 양수이지만 $(B^T y)_2 = \frac{7}{3} > w$이므로 부등식이 깨집니다. 사람 $2$는 열 $2$로 바꾸면 이득이 커지므로 $(y, x)$는 혼합 내시 균형이 아닙니다.
:::

:::counterexample[두 지지집합의 원소의 개수가 다른 균형]
(2)의 가정을 빼면 결론이 깨질 수 있습니다. $A = \begin{pmatrix} 1 & 2 & 0 \\ 1 & 0 & 2 \end{pmatrix}$, $B = -A$로 적은 게임에서 $y = \bigl(\frac{1}{2}, \frac{1}{2}\bigr)$, $x = \bigl(\frac{1}{3}, \frac{1}{3}, \frac{1}{3}\bigr)$은 [[matrix-game-examples|행렬 게임의 예]]의 (5)와 [[zero-sum-game-equilibria|영합 게임의 내시 균형]]의 (1)에 의해 혼합 내시 균형입니다. $|\operatorname{supp} y| = 2$이고 $|\operatorname{supp} x| = 3$입니다. 이 $y$에서 $|\operatorname{br}_{B^T}(y)| = 3 > |\operatorname{supp} y|$이므로 (2)의 가정이 성립하지 않습니다.
:::

## 확인 질문

:::check[(3)의 가정 아래에서, 한 사람만 두 전략에 모두 양의 확률을 두는 혼합 내시 균형이 있을 수 있습니까?]
없습니다. (3)의 목록에 있는 균형은 두 사람이 모두 순수 전략 하나씩을 쓰는 것이거나 네 확률이 모두 양수인 $(y^*, x^*)$입니다. 까닭은 이렇습니다. 사람 $1$이 순수 전략 하나를 쓰면 사람 $2$의 두 이득의 차는 $\gamma$이거나 $-\varepsilon$이고, 이것이 $0$이 아니므로 사람 $2$의 최적 대응은 순수 전략 하나뿐입니다. (4)의 (ii)에서는 $\gamma = 0$이어서 사람 $2$만 섞는 균형이 생깁니다.
:::

:::check[$m = n = 3$일 때 (1)에서 살필 짝은 몇 개이고, (2)의 가정이 성립하면 몇 개로 줄어듭니까?]
모두 살피면 $(2^3 - 1)(2^3 - 1) = 49$개입니다. (2)의 가정이 성립하면 $J = \operatorname{supp} y$, $K = \operatorname{supp} x$의 원소의 개수가 같은 짝만 살피면 됩니다. 원소가 하나인 부분집합이 $3$개, 둘인 부분집합이 $3$개, 셋인 부분집합이 $1$개이므로 $9 + 9 + 1 = 19$개입니다.
:::
