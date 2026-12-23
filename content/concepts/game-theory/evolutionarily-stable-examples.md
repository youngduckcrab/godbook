---
title: 진화적으로 안정한 전략의 예
title_en: Examples of Evolutionarily Stable Strategies
aliases: [매와 비둘기 게임, 전략이 둘인 대칭 게임의 진화적으로 안정한 전략, examples of evolutionarily stable strategies, hawk-dove game]
kind: proposition
proof: full
field: game-theory
msc: ["91A05", "91A22"]
level: undergrad
summary: 전략이 둘인 두 사람 대칭 게임의 진화적으로 안정한 전략을 모두 구하고, 매와 비둘기 게임에 쓴다. 가위바위보꼴의 게임에서는 이겼을 때 얻는 양이 졌을 때 잃는 양보다 클 때만 그런 전략이 있음을 증명한다. 그래서 진화적으로 안정한 전략이 없는 게임도 있다.
requires: [symmetric-game-equilibrium, support-enumeration, evolutionarily-stable-strategy, bimatrix-game, matrix-game, matrix, transpose, matrix-vector-product, standard-basis, standard-inner-product, order-properties-of-reals]
sources:
  - ref: knight-game-theory-course
    loc: "Chapter 12 - Nash equilibrium and Evolutionary stable strategies, Pairwise contest games, Content/Chapter_12_Nash_equilibrium_and_Evolutionary_stable_strategies.md:25–90; Example, :150–186"
    checked: original
    note: "(2)의 게임과 c 가 더 클 때의 결론, 차가 제곱의 꼴이라는 식이 출처에 있다. 출처는 자원의 값을 v 로 쓴다. 예시 '값이 3이고 비용이 4인 매와 비둘기' 는 이 식에 수를 넣은 것이다."
  - ref: conitzer-evolutionarily-stable
    loc: "1 Introduction, Example (Hawk-Dove game), p.2"
    checked: original
    note: "출처는 값이 2 이고 비용이 4 인 매와 비둘기 게임에서 반씩 섞은 전략이 진화적으로 안정함을 같은 제곱의 식으로 보인다."
  - ref: conitzer-evolutionarily-stable
    loc: "Modified Lemma 2, p.11, Modified Theorem 1 의 증명, pp.11–12"
    checked: original
    note: "출처는 가위바위보에 진화적으로 안정한 전략이 없다는 사실과, 가위바위보에서는 어떤 전략이든 자기 자신을 상대로 0 을 얻는다는 것을 쓴다. (3)과 (4)의 g = h 인 경우에 해당한다."
  - ref: knight-game-theory-class-site
    loc: "Replicator Dynamics: worked solutions, Question 1 (e), src/solutions/replicator-dynamics.md:43–88; Question 3 (e), :240–248; Question 4 (d), :298–310"
    checked: original
    note: "Question 1 (e)는 (1)의 α 와 β 가 모두 음수인 2 × 2 행렬 하나에서 섞은 전략이 진화적으로 안정함을 계산한다. Question 3 (e)와 4 (d)는 가위바위보에서 고르게 섞은 전략이 진화적으로 안정하지 않다는 것을 미분방정식과 행렬의 반대칭으로 설명한다. 반례 '가위바위보에서 고르게 섞은 전략' 이 뒤의 것과 같은 발상이다."
  - ref: knight-game-theory-course
    loc: "Homework 4, Homework/Homework_4.md:9–21, Homework/Solution_4.md:9–60"
    checked: original
    note: "1번의 첫째 표에서는 반씩 섞은 전략이 진화적으로 안정하고, 둘째 표에서는 두 순수 전략이 진화적으로 안정하고 반씩 섞은 것은 아니다. (1)의 (ii)와 (iii)의 수치 예이다. 풀이는 두 이득의 차를 2ω − 1 의 제곱에 수를 곱한 꼴로 적어 판정한다."
  - ref: knight-game-theory-class-site
    loc: "Nash Equilibrium: worked solutions, Question 4 (a), src/solutions/nash-equilibrium.md:243–254"
    checked: original
    note: "행렬이 반대칭이면 어떤 전략이든 자기 자신을 상대로 이득이 0 이라는 것을, 수를 그 전치와 견주어 보인다. (3)의 증명이 같은 사실을 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$A$가 정하는 두 사람 대칭 게임과 대칭인 혼합 내시 균형은 [[symmetric-game-equilibrium|두 사람 대칭 게임의 균형]]의 것이고, 진화적으로 안정한 전략과 그 조건 (가), (나)는 [[evolutionarily-stable-strategy|진화적으로 안정한 전략]]의 것이다. $\operatorname{Mix}_n$은 [[matrix-game|행렬 게임]]의 것이고 $e_1, \dots, e_n$은 [[standard-basis|표준기저]]이다. $n \times n$ [[matrix|행렬]] $A$의 $(j, k)$ 성분은 $a_{j,k}$이고, 게임은 $A$가 정하는 두 사람 대칭 게임이다.

1. (전략이 둘인 게임) $n = 2$이고
   $$
   \begin{aligned}
   \alpha &= a_{1,1} - a_{2,1}, \\
   \beta &= a_{2,2} - a_{1,2}
   \end{aligned}
   $$
   라 하자.
   - (i) $e_1$이 진화적으로 안정한 것은 정확히 $\alpha > 0$이거나, $\alpha = 0$이고 $\beta < 0$일 때이다. $e_2$가 진화적으로 안정한 것은 정확히 $\beta > 0$이거나, $\beta = 0$이고 $\alpha < 0$일 때이다.
   - (ii) $x_1 > 0$이고 $x_2 > 0$인 $x \in \operatorname{Mix}_2$가 진화적으로 안정한 것은 정확히 $\alpha < 0$, $\beta < 0$이고 $x = \bigl(\frac{\beta}{\alpha + \beta}, \frac{\alpha}{\alpha + \beta}\bigr)$일 때이다. 이때 모든 $y \in \operatorname{Mix}_2$에서 $\langle x - y, Ay \rangle = -(\alpha + \beta)(x_1 - y_1)^2$이다.
   - (iii) 진화적으로 안정한 전략은 $\alpha = \beta = 0$이면 없고, $\alpha > 0$이고 $\beta > 0$이면 둘이며, 그 밖의 경우에는 하나이다.
2. (매와 비둘기) $d > 0$, $c > 0$이 실수이고
   $$
   A = \begin{pmatrix} \frac{1}{2}(d - c) & d \\ 0 & \frac{1}{2}d \end{pmatrix}
   $$
   라 하자.
   - (i) $d < c$이면 진화적으로 안정한 전략은 $x = \bigl(\frac{d}{c}, 1 - \frac{d}{c}\bigr)$ 하나뿐이다. 이때 모든 $y \in \operatorname{Mix}_2$에서 $\langle x - y, Ay \rangle = \frac{c}{2}\bigl(\frac{d}{c} - y_1\bigr)^2$이다.
   - (ii) $d \ge c$이면 진화적으로 안정한 전략은 $e_1$ 하나뿐이다.
3. (반대칭인 행렬) $A^T = -A$라 하자. 진화적으로 안정한 전략은 정확히, $k$가 아닌 모든 $j$에서 $a_{j,k} < 0$인 $k$가 있을 때의 $e_k$이다. 이런 $k$는 많아야 하나이다.
4. (가위바위보꼴) $g > 0$, $h > 0$이 실수이고
   $$
   A = \begin{pmatrix} 0 & -h & g \\ g & 0 & -h \\ -h & g & 0 \end{pmatrix}
   $$
   라 하자. $x = \bigl(\frac{1}{3}, \frac{1}{3}, \frac{1}{3}\bigr)$로 두면 다음이 성립한다.
   - (i) $(x, x)$는 하나뿐인 대칭인 혼합 내시 균형이다.
   - (ii) 모든 $y \in \operatorname{Mix}_3$에서 $\langle x - y, Ax \rangle = 0$이고 $\langle x - y, Ay \rangle = \frac{g - h}{2}\sum_{k=1}^{3} \bigl(y_k - \frac{1}{3}\bigr)^2$이다.
   - (iii) $g > h$이면 진화적으로 안정한 전략은 $x$ 하나뿐이고, $g \le h$이면 진화적으로 안정한 전략이 없다.
:::

:::english
The symmetric two-player game given by $A$ and symmetric mixed Nash equilibria are those of the entry on equilibria of symmetric two-player games, and evolutionarily stable strategies and the conditions (가), (나) are those of the entry on evolutionarily stable strategies. $\operatorname{Mix}_n$ is that of the entry on matrix games, and $e_1, \dots, e_n$ is the standard basis. The $(j, k)$ entry of an $n \times n$ matrix $A$ is $a_{j,k}$, and the game is the symmetric two-player game given by $A$.

1. (Games with two strategies) Let $n = 2$ and
   $$
   \begin{aligned}
   \alpha &= a_{1,1} - a_{2,1}, \\
   \beta &= a_{2,2} - a_{1,2}.
   \end{aligned}
   $$
   - (i) $e_1$ is evolutionarily stable exactly when $\alpha > 0$, or $\alpha = 0$ and $\beta < 0$. $e_2$ is evolutionarily stable exactly when $\beta > 0$, or $\beta = 0$ and $\alpha < 0$.
   - (ii) An $x \in \operatorname{Mix}_2$ with $x_1 > 0$ and $x_2 > 0$ is evolutionarily stable exactly when $\alpha < 0$, $\beta < 0$ and $x = \bigl(\frac{\beta}{\alpha + \beta}, \frac{\alpha}{\alpha + \beta}\bigr)$. In that case $\langle x - y, Ay \rangle = -(\alpha + \beta)(x_1 - y_1)^2$ for every $y \in \operatorname{Mix}_2$.
   - (iii) There is no evolutionarily stable strategy if $\alpha = \beta = 0$, there are two if $\alpha > 0$ and $\beta > 0$, and there is one in all other cases.
2. (Hawks and doves) Let $d > 0$, $c > 0$ be real numbers and
   $$
   A = \begin{pmatrix} \frac{1}{2}(d - c) & d \\ 0 & \frac{1}{2}d \end{pmatrix}.
   $$
   - (i) If $d < c$, then $x = \bigl(\frac{d}{c}, 1 - \frac{d}{c}\bigr)$ is the only evolutionarily stable strategy. In that case $\langle x - y, Ay \rangle = \frac{c}{2}\bigl(\frac{d}{c} - y_1\bigr)^2$ for every $y \in \operatorname{Mix}_2$.
   - (ii) If $d \ge c$, then $e_1$ is the only evolutionarily stable strategy.
3. (Skew-symmetric matrices) Let $A^T = -A$. The evolutionarily stable strategies are exactly the $e_k$ for those $k$ with $a_{j,k} < 0$ for every $j$ other than $k$. There is at most one such $k$.
4. (Games like rock-paper-scissors) Let $g > 0$, $h > 0$ be real numbers and
   $$
   A = \begin{pmatrix} 0 & -h & g \\ g & 0 & -h \\ -h & g & 0 \end{pmatrix}.
   $$
   With $x = \bigl(\frac{1}{3}, \frac{1}{3}, \frac{1}{3}\bigr)$ the following hold.
   - (i) $(x, x)$ is the only symmetric mixed Nash equilibrium.
   - (ii) For every $y \in \operatorname{Mix}_3$ we have $\langle x - y, Ax \rangle = 0$ and $\langle x - y, Ay \rangle = \frac{g - h}{2}\sum_{k=1}^{3} \bigl(y_k - \frac{1}{3}\bigr)^2$.
   - (iii) If $g > h$, then $x$ is the only evolutionarily stable strategy, and if $g \le h$, there is no evolutionarily stable strategy.
:::

## 직관

전략이 둘이면 게임의 성질은 두 수로 정해집니다. $\alpha$는 상대가 $1$을 고를 때 따라서 $1$을 고르는 것이 얼마나 나은지, $\beta$는 상대가 $2$를 고를 때 따라서 $2$를 고르는 것이 얼마나 나은지입니다. 둘 다 양수이면 상대와 같은 것을 고르는 것이 나아서 $e_1$과 $e_2$가 모두 진화적으로 안정합니다. 둘 다 음수이면 상대와 다른 것을 고르는 것이 낫고, 이때는 둘을 섞은 전략 하나가 진화적으로 안정합니다. 이 $\alpha$, $\beta$는 [[symmetric-game-equilibrium|두 사람 대칭 게임의 균형]]의 (4)에서 쓴 두 수와 부호가 반대이고, [[support-enumeration|지지집합으로 균형 구하기]]의 (3)의 것과는 같습니다.

매와 비둘기는 크기가 $d$인 것을 두고 둘이 만나는 이야기로 읽을 수 있습니다. 전략 $1$끼리 만나면 다투어 비용 $c$를 나누어 치르고, 전략 $2$끼리 만나면 나누어 가지며, $1$이 $2$를 만나면 모두 가집니다. 비용이 $d$보다 크면 섞은 전략이, 크지 않으면 전략 $1$이 진화적으로 안정합니다. 이름은 이야기일 뿐이고, 진술은 이 행렬에 관한 것입니다.

두 사람 대칭 게임에는 언제나 대칭인 혼합 내시 균형이 있지만 진화적으로 안정한 전략은 없을 수 있습니다. (4)가 그 경계를 보여 줍니다. 세 전략을 고르게 섞은 $x$를 상대로는 모두 동점이므로 (나)가 모든 것을 정합니다. $y$가 $y$를 만나면 비기지 않은 만남마다 한쪽이 $g$를 얻고 다른 쪽이 $h$를 잃습니다. $g > h$이면 비기지 않는 만남이 많을수록 평균이 커지고, 고르게 섞은 쪽이 그런 만남을 더 자주 가집니다. $g < h$이면 반대이고, $g = h$이면 차이가 없습니다.

## 증명

:::idea
(1)과 (2)는 $\langle x - y, Aw \rangle = (x_1 - y_1)(\alpha w_1 - \beta w_2)$라는 식 하나로 한다. (3)은 반대칭이면 (나)가 성립할 수 없다는 것을 보인다. (4)는 대칭인 혼합 내시 균형이 $x$뿐임을 보인 뒤 (나)의 부호를 계산한다.
:::

:::hint
(3)에서 $A^T = -A$이면 $\langle y, Ay \rangle = 0$이고 $\langle x, Ay \rangle = -\langle y, Ax \rangle$입니다. (나)의 두 조건을 이것으로 고쳐 적어 보세요.
:::

:::hint
(4)의 (i)에서 $x'_3 = 0$이면 전략 $1$의 이득이 전략 $2$의 이득보다 작습니다.
:::

:::proof
**(1).** $x, y, w \in \operatorname{Mix}_2$라 하자. $x_2 - y_2 = -(x_1 - y_1)$이고 $(Aw)_1 - (Aw)_2 = \alpha w_1 - \beta w_2$이므로
$$
\begin{aligned}
&\langle x - y, Aw \rangle \\
&\quad = (x_1 - y_1)(\alpha w_1 - \beta w_2)
\end{aligned}
$$
이다. 이 식을 (∗)라 하자.

(i) $x = e_1$이고 $y \ne e_1$이면 $x_1 - y_1 = 1 - y_1 = y_2 > 0$이다. (∗)에 의해 $\langle x - y, Ax \rangle = y_2\alpha$이고 $\langle x - y, Ay \rangle = y_2(\alpha y_1 - \beta y_2)$이다. $\alpha > 0$이면 모든 $y \ne e_1$에서 (가)가 성립한다. $\alpha = 0$이면 $\langle x - y, Ay \rangle = -\beta y_2^2$이므로 (나)가 성립하는 것은 정확히 $\beta < 0$일 때이다. $\alpha < 0$이면 (가)도 (나)도 성립하지 않는다. $e_2$에 대한 것은 두 전략의 번호를 맞바꾸면 $\alpha$와 $\beta$가 맞바뀌므로 같은 계산에서 나온다.

(ii) $x_1 > 0$, $x_2 > 0$이라 하자. $x$가 진화적으로 안정하면 진화적으로 안정한 전략의 (2)의 (i)에 의해 $(x, x)$는 혼합 내시 균형이고, 두 사람 대칭 게임의 균형의 (2)의 (d)에 의해 $(Ax)_1 = (Ax)_2$, 곧 $\alpha x_1 = \beta x_2$이다. 이제 $\alpha x_1 = \beta x_2$라 하자. 그러면
$$
(\alpha + \beta)x_1 = \beta x_2 + \beta x_1 = \beta
$$
이고, $y \in \operatorname{Mix}_2$이면 $\alpha y_1 - \beta y_2 = (\alpha + \beta)y_1 - \beta = (\alpha + \beta)(y_1 - x_1)$이다. (∗)에 의해 $\langle x - y, Ax \rangle = 0$이고
$$
\langle x - y, Ay \rangle = -(\alpha + \beta)(x_1 - y_1)^2
$$
이다. $y \ne x$이면 $x_1 \ne y_1$이므로, $x$가 진화적으로 안정한 것은 정확히 $\alpha + \beta < 0$일 때이다. $\alpha x_1 = \beta x_2$이고 $x_1, x_2 > 0$이므로 $\alpha$와 $\beta$는 둘 다 양수이거나 둘 다 음수이거나 둘 다 $0$이다. 따라서 $\alpha + \beta < 0$은 $\alpha < 0$이고 $\beta < 0$이라는 말이고, 이때 $x_1 = \frac{\beta}{\alpha + \beta}$이다. 거꾸로 $\alpha < 0$, $\beta < 0$이고 $x$가 적힌 것이면 $x_1, x_2 > 0$이고 $\alpha x_1 = \beta x_2$이므로 위의 계산에 의해 $x$는 진화적으로 안정하다.

(iii) $\operatorname{Mix}_2$의 원소는 $e_1$, $e_2$이거나 두 성분이 모두 양수이다. $\alpha = \beta = 0$이면 (i)과 (ii)에 의해 하나도 없다. $\alpha > 0$이고 $\beta > 0$이면 $e_1$과 $e_2$의 둘이다. $\alpha < 0$이고 $\beta < 0$이면 (ii)의 $x$ 하나이다. 남은 경우는 $\alpha > 0 \ge \beta$이거나, $\beta > 0 \ge \alpha$이거나, $\alpha = 0 > \beta$이거나, $\beta = 0 > \alpha$이다. (i)에 의해 첫째와 셋째 경우에는 $e_1$만, 둘째와 넷째 경우에는 $e_2$만 진화적으로 안정하다.

**(2).** $\alpha = \frac{1}{2}(d - c)$이고 $\beta = \frac{1}{2}d - d = -\frac{1}{2}d < 0$이므로 $\alpha + \beta = -\frac{1}{2}c$이다. $d < c$이면 $\alpha < 0$이고 $\frac{\beta}{\alpha + \beta} = \frac{d}{c}$이므로 (1)의 (ii)와 (iii)에 의해 (i)이 성립한다. $d \ge c$이면 $\alpha > 0$이거나, $\alpha = 0$이고 $\beta < 0$이므로 (1)의 (i)과 (iii)에 의해 (ii)가 성립한다.

**(3).** $x, y \in \operatorname{Mix}_n$이면 두 사람 대칭 게임의 균형의 (5)의 (i)에 의해 $\langle x, Ax \rangle = \langle y, Ay \rangle = 0$이고, 행렬 게임의 (2)에 의해 $\langle x, Ay \rangle = \langle A^Tx, y \rangle = -\langle y, Ax \rangle$이다. (나)가 성립하면 $\langle y, Ax \rangle = 0$이고 $0 < \langle x, Ay \rangle = -\langle y, Ax \rangle$이므로 모순이다. 따라서 $x$가 진화적으로 안정한 것은 정확히 $y \ne x$인 모든 $y$에서 (가)가 성립할 때이다. 진화적으로 안정한 전략의 (2)의 (ii)에 의해 이것은 $x = e_k$이고 $k$가 아닌 모든 $j$에서 $a_{j,k} < a_{k,k}$인 $k$가 있다는 말이고, $A^T = -A$이므로 $a_{k,k} = 0$이다. $j \ne k$가 모두 그런 번호이면 $a_{j,k} < 0$이고 $a_{k,j} < 0$인데 $a_{k,j} = -a_{j,k}$이므로 모순이다.

**(4).** (i) $Ax$의 성분은 모두 $\frac{g - h}{3}$이므로 두 사람 대칭 게임의 균형의 (2)의 (d)에 의해 $(x, x)$는 혼합 내시 균형이다. $(x', x')$이 혼합 내시 균형이라 하자.
$$
\begin{aligned}
(Ax')_1 &= -hx'_2 + gx'_3, \\
(Ax')_2 &= gx'_1 - hx'_3, \\
(Ax')_3 &= -hx'_1 + gx'_2
\end{aligned}
$$
이다.

*$x'$의 성분은 모두 양수이다.* $x'_3 = 0$이라 하자. $(Ax')_2 - (Ax')_1 = gx'_1 + hx'_2 > 0$이므로 $1$은 가장 큰 성분의 자리가 아니고, 같은 (d)에 의해 $x'_1 = 0$이다. 그러면 $x' = e_2$이고 $(Ax')_3 = g > 0 = (Ax')_2$이므로 $x'_2 > 0$이라는 것과 (d)가 어긋난다. 전략의 번호 $1$, $2$, $3$을 차례로 $2$, $3$, $1$로 바꾸어도 $A$는 그대로이므로 $x'_1 = 0$과 $x'_2 = 0$도 같은 까닭으로 있을 수 없다.

*$x' = x$이다.* (d)에 의해 $Ax'$의 세 성분은 서로 같고, 그 합은 $(g - h)(x'_1 + x'_2 + x'_3) = g - h$이므로 모두 $\frac{g - h}{3}$이다. $v = x' - x$로 두면 $Av = 0$이고 $v_1 + v_2 + v_3 = 0$이다. $Av = 0$의 첫째와 셋째 성분에서 $v_3 = \frac{h}{g}v_2$이고 $v_1 = \frac{g}{h}v_2$이므로
$$
\Bigl(\frac{g}{h} + 1 + \frac{h}{g}\Bigr)v_2 = 0
$$
이다. 괄호 안은 양수이므로 $v_2 = 0$이고 $v = 0$이다.

(ii) $x$와 $y$의 성분의 합이 같고 $Ax$의 성분이 모두 같으므로 $\langle x - y, Ax \rangle = 0$이다. $\langle x, Ay \rangle = \frac{1}{3}(g - h)(y_1 + y_2 + y_3) = \frac{g - h}{3}$이고 $\langle y, Ay \rangle = (g - h)q$이다. 여기서 $q = y_1y_2 + y_2y_3 + y_3y_1$이다. $1 = (y_1 + y_2 + y_3)^2 = \sum_{k=1}^{3} y_k^2 + 2q$이므로
$$
\begin{aligned}
\sum_{k=1}^{3} \Bigl(y_k - \frac{1}{3}\Bigr)^2 &= \sum_{k=1}^{3} y_k^2 - \frac{2}{3} + \frac{1}{3} \\
&= \frac{2}{3} - 2q
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&\langle x - y, Ay \rangle \\
&\quad = (g - h)\Bigl(\frac{1}{3} - q\Bigr) \\
&\quad = \frac{g - h}{2}\sum_{k=1}^{3} \Bigl(y_k - \frac{1}{3}\Bigr)^2
\end{aligned}
$$
이다.

(iii) 진화적으로 안정한 전략의 (2)의 (i)과 (i)에 의해 진화적으로 안정한 전략이 될 수 있는 것은 $x$뿐이다. $y \ne x$이면 (ii)의 제곱의 합은 양수이고 (가)는 성립하지 않으므로, $x$가 진화적으로 안정한 것은 정확히 $g - h > 0$일 때이다.
:::

## 예시와 반례

:::example[값이 3이고 비용이 4인 매와 비둘기]
$d = 3$, $c = 4$이면 $A = \begin{pmatrix} -\frac{1}{2} & 3 \\ 0 & \frac{3}{2} \end{pmatrix}$이고 진화적으로 안정한 전략은 $x = \bigl(\frac{3}{4}, \frac{1}{4}\bigr)$입니다. $Ax = \bigl(\frac{3}{8}, \frac{3}{8}\bigr)$이므로 $x$를 상대로는 모두 동점입니다. $y = e_1$이면 $Ay = \bigl(-\frac{1}{2}, 0\bigr)$이므로 $\langle x - y, Ay \rangle = -\frac{3}{8} + \frac{1}{2} = \frac{1}{8}$이고, 이것은 $\frac{4}{2}\bigl(\frac{3}{4} - 1\bigr)^2$과 같습니다.
:::

:::example[이긴 쪽이 더 얻는 가위바위보]
$g = 2$, $h = 1$이면 (4)의 (iii)에 의해 고르게 섞은 $x$가 하나뿐인 진화적으로 안정한 전략입니다. $y = e_1$이면 $Ay = (0, 2, -1)$이므로 $\langle x, Ay \rangle = \frac{1}{3}$, $\langle y, Ay \rangle = 0$이고, 차 $\frac{1}{3}$은 $\frac{1}{2}\bigl(\frac{4}{9} + \frac{1}{9} + \frac{1}{9}\bigr)$과 같습니다.
:::

:::example[진화적으로 안정한 전략이 있는 반대칭 행렬]
$A = \begin{pmatrix} 0 & 1 & 1 \\ -1 & 0 & 2 \\ -1 & -2 & 0 \end{pmatrix}$이면 $A^T = -A$이고 첫째 열에서 $a_{2,1} = a_{3,1} = -1 < 0$이므로 (3)에 의해 $e_1$이 하나뿐인 진화적으로 안정한 전략입니다.
:::

:::counterexample[가위바위보에서 고르게 섞은 전략]
$g = h = 1$이면 (4)의 $A$는 $A^T = -A$를 만족하는 보통의 가위바위보입니다. $x = \bigl(\frac{1}{3}, \frac{1}{3}, \frac{1}{3}\bigr)$일 때 $(x, x)$는 하나뿐인 대칭인 혼합 내시 균형이지만, 모든 $y$에서 $\langle x, Ay \rangle = 0 = \langle y, Ay \rangle$이므로 (나)가 성립하지 않습니다. 이 게임에는 진화적으로 안정한 전략이 없습니다.
:::

## 확인 질문

:::check[$\alpha = 0$이고 $\beta > 0$이면 진화적으로 안정한 전략은 무엇입니까?]
$e_2$ 하나입니다. $\beta > 0$이므로 $e_2$는 (1)의 (i)에 의해 진화적으로 안정합니다. $e_1$은 $\alpha = 0$일 때 $\beta < 0$이어야 하므로 아닙니다. $A = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$이 그런 행렬입니다. 상대가 $1$을 고르면 $1$과 $2$가 동점이고, 상대가 $2$를 고르면 $2$가 낫습니다.
:::

:::check[(4)에서 $g < h$일 때 $x$는 다른 전략에 견주어 어떻습니까?]
$x$가 아닌 모든 $y$에서 $\langle x - y, Ay \rangle < 0$입니다. $x$를 상대로는 동점이고 $y$를 상대로는 $y$가 $x$보다 더 얻습니다. 그래서 진화적으로 안정한 전략의 (1)의 부등식이 $0 < \varepsilon \le 1$인 모든 $\varepsilon$에서 반대로 성립합니다. $g = h$이면 이 차가 언제나 $0$입니다.
:::
