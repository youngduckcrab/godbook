---
title: 본다레바–섀플리 정리
title_en: The Bondareva–Shapley Theorem
aliases: [본다레바-섀플리 정리, 균형 잡힌 가중치, 균형 잡힌 모임족, 코어가 비어 있지 않을 조건, Bondareva-Shapley theorem, balanced collection, balancing weights, balanced game]
kind: theorem
proof: full
field: game-theory
msc: ["91A12", "90C05"]
level: undergrad
summary: 협조 게임의 코어가 비어 있지 않은 것은 정확히, 사람마다 자기가 든 모임의 가중치의 합이 1이 되게 모임에 가중치를 나누어 줄 때 값의 가중합이 전체의 값을 넘지 않을 때이다. 파르카스 보조정리로 증명하고, 분할이 주는 필요조건과 세 사람 초가법 게임의 부등식 하나로 된 판정을 얻는다.
requires: [coalitional-game-core, sum-over-a-finite-set, farkas-lemma, matrix, transpose, standard-inner-product, componentwise-order-on-rn, partition, set-operations, number-of-functions, order-properties-of-reals, finite-set, pure-nash-equilibrium]
sources:
  - ref: mermoud-set-functions
    loc: "p.4; 1.1절, p.10–11, Definition 1.1.2, p.11; 1.3.2소절 The minimal balanced collections, p.20–22, Theorem 1.3.1 (Bondareva-Shapley Theorem, first version), p.21, Theorem 1.3.3, p.22"
    checked: original
    note: "출처는 모임의 모음 B 와 B 의 원소마다 양수인 가중치를 두고 B 를 balanced collection 이라 한다. 이 항목은 가중치가 0 인 모임도 허락해 공집합이 아닌 모임 전체 위의 함수 하나로 적는다. 가중치가 양수인 모임을 모으면 출처의 B 가 된다. (2)가 Theorem 1.3.1 이다. 출처는 x(N) 을 가장 작게 하는 선형계획과 그 쌍대 문제를 적고 선형계획법의 쌍대 정리로 설명한다(p.21–22). 이 항목은 파르카스 보조정리를 코어의 부등식계에 바로 쓴다. 정리의 이름은 1963년의 Bondareva 와 1967년의 Shapley 에서 왔고(p.4), 출처는 두 사람이 따로 판정을 얻었다고 적는다(p.11). (3)의 (i)과 관련해 p.10 은 분할의 값의 합이 전체의 값보다 클 수 없다고 적고, p.11 은 세 사람 게임에서 두 사람인 모임 셋에 가중치 1/2 을 준 예를 든다. (4)는 그 가중치가 주는 부등식이다. 반례 '분할만으로는 알 수 없는 빈 코어' 는 p.11 의 그 게임(두 사람인 모임의 값이 8, 전체의 값이 10, 한 사람의 값이 0)과 같은 꼴이고, 반례 '초가법이 아니어서 세 사람 판정이 깨지는 게임' 이 한 사람과 나머지 두 사람으로 나눈 분할을 쓰는 것은 p.10–11 의 첫째 게임과 같은 발상이다. Theorem 1.3.3 은 더 줄일 수 없는 balanced collection 만 보아도 된다는 정리이고 이 항목은 다루지 않는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$N$은 자연수, $I = \{1, \dots, N\}$이고 $w$는 $I$ 위의 [[coalitional-game-core|협조 게임]]이다. 모임, $x(T)$, 코어 $\operatorname{Core}(w)$, 초가법은 그 항목의 것이다. 공집합이 아닌 모임 전체의 집합을
$$
\mathscr{P}^*(I) = \mathscr{P}(I) - \{\emptyset\}
$$
으로 쓴다. 유한집합이다. 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이다.

**균형 잡힌 가중치.** 함수 $\lambda : \mathscr{P}^*(I) \to \mathbb{R}$의 $T$에서의 값을 $\lambda_T$로 쓴다. $\lambda$가 $I$ 위의 **균형 잡힌 가중치**(balancing weights)인 것은 정확히, 모든 $T \in \mathscr{P}^*(I)$에서 $\lambda_T \ge 0$이고 모든 $i \in I$에서
$$
\sum_{T \ni i} \lambda_T = 1
$$
일 때이다. 여기서 $\sum_{T \ni i}$는 $i \in T$인 모임 $T$ 전체의 집합 위의 합이다. 값이 $0$인 $\lambda_T$가 있어도 된다. "균형 잡힌"은 [[pure-nash-equilibrium|내시 균형]]의 균형과 다른 말이다.

1. (두 번 세기) $\lambda$가 $I$ 위의 균형 잡힌 가중치이면 모든 $x \in \mathbb{R}^N$에서
   $$
   \sum_{T \in \mathscr{P}^*(I)} \lambda_T\, x(T) = x(I)
   $$
   이다.
2. (본다레바–섀플리 정리) $\operatorname{Core}(w) \ne \emptyset$인 것은 정확히 $I$ 위의 모든 균형 잡힌 가중치 $\lambda$에서
   $$
   \sum_{T \in \mathscr{P}^*(I)} \lambda_T\, w(T) \le w(I)
   $$
   일 때이다.
3. (필요조건 둘) $\operatorname{Core}(w) \ne \emptyset$이라 하자.
   - (i) $\mathcal{S}$가 $I$의 [[partition|분할]]이면 $\sum_{T \in \mathcal{S}} w(T) \le w(I)$이다.
   - (ii) $N \ge 2$이면 $\sum_{i \in I} w(I - \{i\}) \le (N - 1)\,w(I)$이다.
4. (세 사람) $N = 3$이고 $w$가 초가법이라 하자. $\operatorname{Core}(w) \ne \emptyset$인 것은 정확히
   $$
   \begin{aligned}
   &w(\{1, 2\}) + w(\{1, 3\}) \\
   &\quad + w(\{2, 3\}) \le 2\,w(I)
   \end{aligned}
   $$
   일 때이다.
:::

:::english
Let $N$ be a natural number, $I = \{1, \dots, N\}$, and let $w$ be a coalitional game on $I$. Coalitions, $x(T)$, the core $\operatorname{Core}(w)$ and superadditivity are those of the entry on coalitional games and the core. We write
$$
\mathscr{P}^*(I) = \mathscr{P}(I) - \{\emptyset\}
$$
for the set of all nonempty coalitions. It is a finite set. Sums are sums over finite sets.

**Balancing weights.** We write $\lambda_T$ for the value at $T$ of a function $\lambda : \mathscr{P}^*(I) \to \mathbb{R}$. We say that $\lambda$ is a system of **balancing weights** on $I$ exactly when $\lambda_T \ge 0$ for every $T \in \mathscr{P}^*(I)$ and, for every $i \in I$,
$$
\sum_{T \ni i} \lambda_T = 1 .
$$
Here $\sum_{T \ni i}$ is the sum over the set of all coalitions $T$ with $i \in T$. Some of the $\lambda_T$ may be $0$. The word "balancing" is unrelated to the equilibrium in "Nash equilibrium".

1. (Double counting) If $\lambda$ is a system of balancing weights on $I$, then for every $x \in \mathbb{R}^N$
   $$
   \sum_{T \in \mathscr{P}^*(I)} \lambda_T\, x(T) = x(I).
   $$
2. (Bondareva–Shapley theorem) $\operatorname{Core}(w) \ne \emptyset$ exactly when, for every system $\lambda$ of balancing weights on $I$,
   $$
   \sum_{T \in \mathscr{P}^*(I)} \lambda_T\, w(T) \le w(I).
   $$
3. (Two necessary conditions) Let $\operatorname{Core}(w) \ne \emptyset$.
   - (i) If $\mathcal{S}$ is a partition of $I$, then $\sum_{T \in \mathcal{S}} w(T) \le w(I)$.
   - (ii) If $N \ge 2$, then $\sum_{i \in I} w(I - \{i\}) \le (N - 1)\,w(I)$.
4. (Three players) Let $N = 3$ and let $w$ be superadditive. Then $\operatorname{Core}(w) \ne \emptyset$ exactly when
   $$
   \begin{aligned}
   &w(\{1, 2\}) + w(\{1, 3\}) \\
   &\quad + w(\{2, 3\}) \le 2\,w(I).
   \end{aligned}
   $$
:::

## 직관

균형 잡힌 가중치는 시간표로 읽을 수 있습니다. 사람마다 시간이 $1$씩 있고, 모임 $T$는 시간 $\lambda_T$ 동안 모입니다. $T$의 사람은 모두 그 시간을 함께 내야 합니다. 조건은 누구나 자기 시간 $1$을 남김없이 쓴다는 것입니다. 모임 $T$가 모인 시간에 비례해 $\lambda_T w(T)$를 얻는다고 하면, 이 시간표가 버는 돈은 $\sum \lambda_T w(T)$입니다.

코어의 원소 $x$가 있으면 어느 시간표도 $w(I)$보다 많이 벌 수 없습니다. 모임 $T$의 사람들이 시간 $\lambda_T$ 동안 받는 몫 $\lambda_T x(T)$를 모두 더하면 (1)에 의해 꼭 $x(I)$이고, $x(T)$는 $w(T)$ 이상이기 때문입니다. 이 방향은 두 번 세기뿐입니다.

정리의 내용은 거꾸로 된 방향에 있습니다. 코어가 비었다면 그 까닭을 언제나 시간표 하나로 보여 줄 수 있다는 것입니다. 코어는 일차부등식 유한 개의 해 전체이고, 파르카스 보조정리는 해가 없으면 부등식들에 $0$ 이상인 수를 곱해 더해서 모순을 얻을 수 있다고 말합니다. 그 곱한 수들이 (크기를 맞추면) 균형 잡힌 가중치입니다.

(3)의 (i)은 가중치가 $0$과 $1$뿐인 시간표입니다. 분할만 보아서는 모자랍니다. 세 사람 다수결은 어느 분할의 합도 $1$을 넘지 않지만, 두 사람인 모임 셋이 시간을 $\frac{1}{2}$씩 나누면 $\frac{3}{2}$을 법니다. (4)는 세 사람 초가법 게임에서는 이 시간표 하나만 더 보면 된다는 말입니다.

## 증명

:::idea
(1)은 합의 순서를 바꾸는 것이다. (2)의 한 방향은 (1)에서 바로 나오고, 다른 방향은 코어의 부등식계에 [[farkas-lemma|파르카스 보조정리]]의 (1)을 쓴다. (4)는 가중치를 $\frac{1}{2}$짜리 셋과 분할들로 나누어 (2)의 부등식을 확인한다.
:::

:::hint
$x(T) = \sum_{i \in T} x_i$를 (1)의 왼쪽에 넣고, $x_i$마다 어떤 $T$에서 나왔는지 모아 보세요.
:::

:::hint
코어의 조건을 "$\le$"만 있는 부등식계로 쓰면 $-x(T) \le -w(T)$들과 $x(I) \le w(I)$ 하나입니다. 마지막 부등식에 곱한 수가 $0$이면 어떻게 됩니까?
:::

:::hint
(4)에서는 두 사람인 모임 셋의 가중치 가운데 가장 작은 것을 $\mu$라 하고, 셋에서 $\mu$씩 떼어 내세요. 남은 것은 모두 분할로 묶입니다.
:::

:::proof
**(1).** $\mathscr{P}^*(I) \times I$ 위의 함수 $t$를 $i \in T$이면 $t(T, i) = \lambda_T x_i$, 아니면 $t(T, i) = 0$으로 정한다. 유한집합 위의 합의 (5)의 (iii)에 의해 $\sum_{i \in I} t(T, i) = \lambda_T x(T)$이고 $\sum_{T \in \mathscr{P}^*(I)} t(T, i) = x_i \sum_{T \ni i} \lambda_T = x_i$이다. (7)에 의해 두 합의 순서를 바꾸면
$$
\sum_{T \in \mathscr{P}^*(I)} \lambda_T\, x(T) = \sum_{i \in I} x_i = x(I)
$$
이다.

**(2).** *코어가 비어 있지 않은 경우.* $x \in \operatorname{Core}(w)$이고 $\lambda$가 균형 잡힌 가중치라 하자. $\lambda_T \ge 0$이고 $w(T) \le x(T)$이므로 (1)에 의해
$$
\begin{aligned}
\sum_{T \in \mathscr{P}^*(I)} \lambda_T\, w(T) &\le \sum_{T \in \mathscr{P}^*(I)} \lambda_T\, x(T) \\
&= x(I) = w(I)
\end{aligned}
$$
이다.

*코어가 빈 경우.* $\operatorname{Core}(w) = \emptyset$이라 하고 부등식을 깨는 균형 잡힌 가중치를 찾는다. $M = 2^N - 1$이라 하면 $M \ge 1$이고 $\mathscr{P}^*(I)$의 원소는 $M$개이다. 이것을 $T_1, \dots, T_M$으로 늘어놓는다. $(M + 1) \times N$ [[matrix|행렬]] $A$와 $b \in \mathbb{R}^{M+1}$을 다음과 같이 정한다. $j \le M$이면 $A$의 $j$번째 행은 $i \in T_j$인 $i$번째 자리에 $-1$, 나머지 자리에 $0$을 놓은 것이고 $b_j = -w(T_j)$이다. $(M + 1)$번째 행은 모든 자리가 $1$이고 $b_{M+1} = w(I)$이다. $x \in \mathbb{R}^N$이 $Ax \le b$를 만족하는 것은 모든 $j \le M$에서 $-x(T_j) \le -w(T_j)$이고 $x(I) \le w(I)$라는 말이다. $I$도 $T_j$ 가운데 하나이고 $\emptyset$의 조건 $0 \ge 0$은 늘 성립하므로, 이것은 정확히 $x \in \operatorname{Core}(w)$라는 말이다.

따라서 $Ax \le b$인 $x$가 없고, 파르카스 보조정리의 (1)에 의해 $y \ge 0$, $A^T y = 0$, $\langle b, y \rangle < 0$인 $y \in \mathbb{R}^{M+1}$이 있다. $s = y_{M+1}$이라 쓰고 $A^T y = 0$의 $i$번째 성분과 $\langle b, y \rangle$를 풀어 쓰면
$$
\begin{gathered}
\sum_{j : i \in T_j} y_j = s \quad (i \in I), \\
s\, w(I) - \sum_{j=1}^{M} y_j\, w(T_j) < 0
\end{gathered}
$$
이다. 첫 합은 $i \in T_j$인 $j \in \{1, \dots, M\}$ 전체 위의 합이다.

$s > 0$이다. $s \ge 0$이므로 $s = 0$이라 해 보자. 모든 $y_j$가 $0$ 이상이므로 첫 등식에 의해 $i \in T_j$인 모든 $i$, $j$에서 $y_j = 0$이다. $T_j$는 공집합이 아니어서 그런 $i$가 있으므로 모든 $j \le M$에서 $y_j = 0$이다. 그러면 둘째 부등식은 $0 < 0$이 되어 모순이다.

$\lambda_{T_j} = s^{-1} y_j$로 정하면 $\lambda_{T_j} \ge 0$이고 첫 등식에 의해 모든 $i$에서 $\sum_{T \ni i} \lambda_T = 1$이다. 곧 $\lambda$는 균형 잡힌 가중치이다. 둘째 부등식에 $s^{-1} > 0$을 곱하면 $w(I) < \sum_{T \in \mathscr{P}^*(I)} \lambda_T\, w(T)$이다. 이 $\lambda$가 (2)의 부등식을 깬다.

**(3).** (i) $\mathcal{S}$의 원소에서 $1$, 나머지 공집합 아닌 모임에서 $0$인 $\lambda$를 잡는다. $\mathcal{S}$가 분할이므로 각 $i$가 든 $\mathcal{S}$의 원소는 정확히 하나이고, 따라서 $\lambda$는 균형 잡힌 가중치이다. (2)의 부등식이 구하는 것이다.

(ii) $N \ge 2$이면 $I - \{1\}, \dots, I - \{N\}$은 공집합이 아니고 서로 다르다. 이 $N$개에서 $(N - 1)^{-1}$, 나머지에서 $0$인 $\lambda$를 잡는다. $i \in I$가 든 $I - \{k\}$는 $k \ne i$인 $N - 1$개이므로 $\lambda$는 균형 잡힌 가중치이다. (2)의 부등식에 $N - 1$을 곱한다.

**(4).** 코어가 비어 있지 않으면 적힌 부등식은 $N = 3$일 때의 (3)의 (ii)이다.

거꾸로 적힌 부등식이 성립한다고 하고, $\lambda$를 균형 잡힌 가중치라 하자. $I = \{p, q, r\}$로 이름을 붙여 $\lambda_{\{q, r\}}$이 $\lambda_{\{p, q\}}$, $\lambda_{\{p, r\}}$, $\lambda_{\{q, r\}}$ 가운데 가장 작은 수(여럿이면 그 하나)가 되게 한다. 모임 $\{p, q\}$를 $pq$처럼 줄여 쓰고
$$
\begin{gathered}
\mu = \lambda_{qr}, \\
\alpha = \lambda_{pq} - \mu, \qquad \beta = \lambda_{pr} - \mu
\end{gathered}
$$
로 두면 셋 다 $0$ 이상이다. $p$, $q$, $r$에 대한 조건은 차례로
$$
\begin{aligned}
\lambda_p + \lambda_{pq} + \lambda_{pr} + \lambda_I &= 1, \\
\lambda_q + \lambda_{pq} + \lambda_{qr} + \lambda_I &= 1, \\
\lambda_r + \lambda_{pr} + \lambda_{qr} + \lambda_I &= 1
\end{aligned}
$$
이다. 첫 식에서 둘째 식과 셋째 식을 각각 빼면 $\lambda_q = \lambda_p + \beta$이고 $\lambda_r = \lambda_p + \alpha$이다. 따라서 $\sum_{T} \lambda_T w(T)$는 다음과 같이 묶인다.
$$
\begin{aligned}
&\mu\bigl(w(pq) + w(pr) + w(qr)\bigr) \\
&\quad + \alpha\bigl(w(pq) + w(r)\bigr) \\
&\quad + \beta\bigl(w(pr) + w(q)\bigr) \\
&\quad + \lambda_p\bigl(w(p) + w(q) + w(r)\bigr) \\
&\quad + \lambda_I\, w(I)
\end{aligned}
$$
첫 괄호는 가정에 의해 $2w(I)$ 이하이다. $w$가 초가법이므로 둘째와 셋째 괄호는 $w(I)$ 이하이고, 넷째 괄호도 $w(p) + w(q) + w(r) \le w(pq) + w(r) \le w(I)$이다. 계수가 모두 $0$ 이상이므로 합은
$$
\begin{aligned}
&(2\mu + \alpha + \beta + \lambda_p + \lambda_I)\,w(I) \\
&\quad = (\lambda_{pq} + \lambda_{pr} + \lambda_p + \lambda_I)\,w(I) \\
&\quad = w(I)
\end{aligned}
$$
이하이다. 마지막은 $p$의 식이다. $\lambda$가 임의이므로 (2)에 의해 $\operatorname{Core}(w) \ne \emptyset$이다.
:::

## 예시와 반례

:::example[코어가 한 점인 게임에서 부등식이 등식이 되는 것]
$N = 3$이고 두 사람인 모임의 값이 $5$, $4$, $3$이며 $w(I) = 6$, 한 사람의 값은 $0$이라 합시다. $5 + 4 + 3 = 12 = 2 \cdot 6$이므로 (4)의 부등식이 등호로 성립하고 코어는 비어 있지 않습니다. 두 사람인 모임에 $\frac{1}{2}$씩 준 가중치에서 (2)의 양쪽이 모두 $6$입니다. $x$가 코어의 원소이면 이 가중치에서 $\sum \lambda_T(x(T) - w(T)) = 0$이고 항이 모두 $0$ 이상이므로 두 사람인 모임에서는 모두 $x(T) = w(T)$입니다. 그래서 $x_1 + x_2 = 5$, $x_1 + x_3 = 4$, $x_2 + x_3 = 3$이고 $x = (3, 2, 1)$ 하나입니다.
:::

:::example[사람이 하나일 때의 균형 잡힌 가중치]
$N = 1$이면 $\mathscr{P}^*(I) = \{I\}$이고 균형 잡힌 가중치는 $\lambda_I = 1$ 하나입니다. (2)의 부등식은 $w(I) \le w(I)$이므로 코어는 늘 비어 있지 않습니다. $N = 2$이면 $\lambda_{\{1\}} = \lambda_{\{2\}} = 1 - \lambda_I$이고 $0 \le \lambda_I \le 1$입니다. (2)의 부등식은 $(1 - \lambda_I)(w(\{1\}) + w(\{2\}) - w(I)) \le 0$이 되고, 모든 $\lambda_I$에서 성립하는 것은 정확히 $w(\{1\}) + w(\{2\}) \le w(I)$일 때입니다.
:::

:::counterexample[초가법이 아니어서 세 사람 판정이 깨지는 게임]
(4)에서 초가법이라는 가정을 빼면 부등식이 성립해도 코어가 빌 수 있습니다. $N = 3$이고 $w(\{1\}) = 1$, 나머지 모임의 값이 모두 $0$이라 합시다. 두 사람인 모임의 값의 합은 $0 \le 2w(I) = 0$입니다. 그런데 분할 $\{\{1\}, \{2, 3\}\}$의 값의 합은 $1 > 0 = w(I)$이므로 (3)의 (i)에 의해 코어는 비었습니다.
:::

:::counterexample[분할만으로는 알 수 없는 빈 코어]
(3)의 (i)의 조건은 코어가 비어 있지 않을 충분조건이 아닙니다. $N = 3$이고 두 사람인 모임의 값이 모두 $3$, $w(I) = 4$, 한 사람의 값이 $0$이라 합시다. 분할의 값의 합은 $0$, $3$, $4$ 가운데 하나이므로 모두 $w(I)$ 이하입니다. 그러나 $3 + 3 + 3 = 9 > 8 = 2w(I)$이므로 (3)의 (ii)에 의해 코어는 비었습니다.
:::

## 확인 질문

:::check[(2)의 증명에서 $s = 0$인 경우를 따로 본 까닭은 무엇입니까?]
$\lambda_{T_j} = s^{-1}y_j$로 나누려면 $s \ne 0$이어야 합니다. 파르카스 보조정리가 주는 $y$에 대해서는 $s \ge 0$까지만 압니다. $s = 0$이면 사람마다 자기가 든 모임의 $y_j$의 합이 $0$이고, 공집합 아닌 모임에는 누군가 들어 있으므로 $y$가 영벡터가 됩니다. 그러면 $\langle b, y \rangle = 0$이라 $\langle b, y \rangle < 0$과 어긋납니다. 모임 $\emptyset$을 목록에 넣었다면 그 자리의 $y_j$는 이 논법으로 $0$이 되지 않지만, $w(\emptyset) = 0$이라 $\langle b, y \rangle$에는 보태는 것이 없습니다.
:::

:::check[$N = 4$이고 원소가 둘인 모임 여섯 개에 같은 가중치를 주어 균형 잡힌 가중치를 만들려면 얼마를 주어야 합니까? 거기서 어떤 필요조건이 나옵니까?]
사람마다 자기가 든 두 사람 모임이 셋이므로 $\frac{1}{3}$씩 줍니다. 나머지 모임의 가중치는 $0$입니다. (2)에 의해, 코어가 비어 있지 않으면 두 사람인 모임 여섯 개의 값의 합은 $3w(I)$ 이하입니다.
:::
