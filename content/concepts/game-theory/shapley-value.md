---
title: 섀플리 값
title_en: The Shapley Value
aliases: [섀플리 값, 샤플리 값, 섀플리 가치, 한계 기여의 평균, Shapley value]
kind: definition
field: game-theory
msc: ["91A12", "05A05"]
level: undergrad
summary: 사람을 한 줄로 세우는 모든 방법에 걸쳐 한계 기여 벡터를 평균한 것을 협조 게임의 섀플리 값이라 한다. 모임마다의 한계 기여에 계승으로 된 가중치를 곱해 더하는 식을 얻고, 합이 전체의 값이라는 것, 특성함수에 대한 선형성, 볼록한 협조 게임에서 코어에 든다는 것을 보인다.
requires: [coalitional-game-core, convex-coalitional-game, symmetric-group, order-of-symmetric-group, number-of-injections, factorial-from-zero, sum-over-a-finite-set, function, injective-surjective-bijective, set-operations, number-of-elements-is-unique, disjoint-union-count, order-properties-of-reals, real-function-space]
sources:
  - ref: knight-game-theory-course
    loc: "Chapter 16 - Cooperative games, Shapley Value, Content/Chapter_16_Cooperative_games.md:121–146, Definition of the Shapley value, 같은 파일:204–212, 계산 예 214–268"
    checked: original
    note: "모든 치환에 걸친 marginal contribution 의 합을 N! 으로 나눈 것을 Shapley value 라 하고 φ_i(G) 로 쓴다(204–212). 이 항목의 정의와 같다. 성분의 합이 전체의 값이라는 성질을 efficiency 라 부른다(138–146). 214–268 은 세 사람 게임에서 여섯 치환의 한계 기여를 표로 적어 평균하고, 예시 '세 사람 볼록한 협조 게임의 섀플리 값' 이 같은 방법을 다른 게임에 쓴다."
  - ref: mermoud-set-functions
    loc: "1.3.3소절 Cores of convex games, p.23"
    checked: original
    note: "(4)의 가정인 볼록한 게임의 정의를 여기서 가져왔다. 출처는 볼록한 게임의 코어가 비어 있지 않다고 적는다. (4)는 그 원소 하나를 섀플리 값으로 준다."
  - ref: knight-game-theory-course
    loc: "Homework 5, 문제 3, 4, Homework/Homework_5.md:31–96; Homework/Solution_5.md:74–210"
    checked: original
    note: "성분의 합이 전체의 값이라는 증명(Solution_5.md:155–163)은 치환마다 한계 기여를 더해 앞의 항들을 지우고 평균하는 것이고, (2)의 까닭이 그것이다. 두 사람의 값이 6, 0 이고 전체의 값이 5 인 초가법이 아닌 게임 v₂ 의 섀플리 값이 (11/2, −1/2) 라는 것(98–111)은 (6)의 식의 값과 같고, 반례 '초가법이 아니어서 혼자일 때의 값보다 작아지는 경우' 와 같은 꼴이다. 출처는 섀플리 값을 혼자일 때의 값과 견주지는 않는다."
  - ref: knight-game-theory-class-site
    loc: "Cooperative Games, Question 1, Question 2, src/topics/cooperative-games.md:17–59; src/solutions/cooperative-games.md:12–117"
    checked: original
    note: "세 사람 게임 둘에서 여섯 차례의 한계 기여 벡터를 평균해 섀플리 값을 구한다. 예시 '세 사람 볼록한 협조 게임의 섀플리 값' 의 앞부분이 같은 방법이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$N$은 자연수, $I = \{1, \dots, N\}$이고 $w$는 $I$ 위의 [[coalitional-game-core|협조 게임]]이다. 모임, $x(T)$, 코어, 초가법은 그 항목의 것이고, 볼록하다는 말, 앞부분 $L^\pi_k$, 한계 기여 벡터 $m^{\pi, w}$는 [[convex-coalitional-game|볼록한 협조 게임]]의 것이다. 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이고, 계승 $n!$은 $0! = 1$인 [[factorial-from-zero|0부터의 계승]]의 것이다. [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (3)에 의해 $S_N$은 원소가 $N!$개인 유한집합이다.

**섀플리 값.** 사람 $i \in I$에 대하여
$$
\operatorname{Shv}_i(w) = \frac{1}{N!} \sum_{\pi \in S_N} m^{\pi, w}_i
$$
로 정하고, $i$에서의 값이 $\operatorname{Shv}_i(w)$인 $\mathbb{R}^N$의 원소 $\operatorname{Shv}(w)$를 $w$의 **섀플리 값**(Shapley value)이라 한다.

다음이 성립한다.

1. (모임에 대한 합으로 쓰기) $i \in I$라 하고, 모임 $T \subseteq I - \{i\}$마다
   $$
   p_T = \frac{|T|!\,(N - |T| - 1)!}{N!}
   $$
   로 두자.
   - (i) $\pi \in S_N$ 가운데 $i$보다 앞에 선 사람들의 모임이 $T$인 것, 곧 $k = |T|$라 할 때 $L^\pi_k = T$이고 $\pi(k + 1) = i$인 것은 정확히 $|T|!\,(N - |T| - 1)!$개이다.
   - (ii) 다음이 성립한다.
     $$
     \begin{aligned}
     &\operatorname{Shv}_i(w) \\
     &= \sum_{T \subseteq I - \{i\}} p_T \bigl(w(T \cup \{i\}) \\
     &\qquad\qquad - w(T)\bigr)
     \end{aligned}
     $$
     오른쪽은 $I - \{i\}$의 부분집합 전체의 집합 위의 합이다.
   - (iii) 모든 $p_T$는 양수이고 $\sum_{T \subseteq I - \{i\}} p_T = 1$이다.
2. (전체의 합) $\sum_{i \in I} \operatorname{Shv}_i(w) = w(I)$이다.
3. (선형성) $w$, $w'$이 $I$ 위의 협조 게임이고 $\lambda$가 실수이면, 값이 $\lambda w(T) + w'(T)$인 협조 게임의 섀플리 값은 $\lambda \operatorname{Shv}(w) + \operatorname{Shv}(w')$이다. $c \in \mathbb{R}^N$이면 값이 $c(T)$인 협조 게임의 섀플리 값은 $c$이다.
4. (코어) $w$가 볼록하면 $\operatorname{Shv}(w) \in \operatorname{Core}(w)$이다.
5. (혼자일 때의 값) $w$가 초가법이면 모든 $i \in I$에서 $\operatorname{Shv}_i(w) \ge w(\{i\})$이다.
6. (사람이 하나나 둘) $N = 1$이면 $\operatorname{Shv}_1(w) = w(I)$이다. $N = 2$이고 $e = w(I) - w(\{1\}) - w(\{2\})$라 하면 $\operatorname{Shv}_1(w) = w(\{1\}) + \frac{1}{2}e$이고 $\operatorname{Shv}_2(w) = w(\{2\}) + \frac{1}{2}e$이다.
:::

:::english
Let $N$ be a natural number, $I = \{1, \dots, N\}$, and let $w$ be a coalitional game on $I$. Coalitions, $x(T)$, the core and superadditivity are those of the entry on coalitional games and the core, and convexity, the initial segments $L^\pi_k$ and the marginal vectors $m^{\pi, w}$ are those of the entry on convex coalitional games. Sums are sums over finite sets, and factorials $n!$ include $0! = 1$. The set $S_N$ is a finite set with $N!$ elements.

**The Shapley value.** For a player $i \in I$ we put
$$
\operatorname{Shv}_i(w) = \frac{1}{N!} \sum_{\pi \in S_N} m^{\pi, w}_i ,
$$
and the element $\operatorname{Shv}(w)$ of $\mathbb{R}^N$ whose value at $i$ is $\operatorname{Shv}_i(w)$ is called the **Shapley value** of $w$.

The following hold.

1. (As a sum over coalitions) Let $i \in I$, and for each coalition $T \subseteq I - \{i\}$ put
   $$
   p_T = \frac{|T|!\,(N - |T| - 1)!}{N!}.
   $$
   - (i) The number of $\pi \in S_N$ for which $T$ is the coalition of the players standing before $i$, that is, $L^\pi_k = T$ and $\pi(k + 1) = i$ with $k = |T|$, is exactly $|T|!\,(N - |T| - 1)!$.
   - (ii) We have
     $$
     \begin{aligned}
     &\operatorname{Shv}_i(w) \\
     &= \sum_{T \subseteq I - \{i\}} p_T \bigl(w(T \cup \{i\}) \\
     &\qquad\qquad - w(T)\bigr).
     \end{aligned}
     $$
     The right-hand side is a sum over the set of all subsets of $I - \{i\}$.
   - (iii) Every $p_T$ is positive and $\sum_{T \subseteq I - \{i\}} p_T = 1$.
2. (Total) $\sum_{i \in I} \operatorname{Shv}_i(w) = w(I)$.
3. (Linearity) If $w$, $w'$ are coalitional games on $I$ and $\lambda$ is a real number, then the Shapley value of the coalitional game with worths $\lambda w(T) + w'(T)$ is $\lambda \operatorname{Shv}(w) + \operatorname{Shv}(w')$. If $c \in \mathbb{R}^N$, then the Shapley value of the coalitional game with worths $c(T)$ is $c$.
4. (Core) If $w$ is convex, then $\operatorname{Shv}(w) \in \operatorname{Core}(w)$.
5. (Worth of a single player) If $w$ is superadditive, then $\operatorname{Shv}_i(w) \ge w(\{i\})$ for every $i \in I$.
6. (One or two players) If $N = 1$, then $\operatorname{Shv}_1(w) = w(I)$. If $N = 2$ and $e = w(I) - w(\{1\}) - w(\{2\})$, then $\operatorname{Shv}_1(w) = w(\{1\}) + \frac{1}{2}e$ and $\operatorname{Shv}_2(w) = w(\{2\}) + \frac{1}{2}e$.
:::

## 직관

한계 기여 벡터는 사람을 한 줄로 세우고 앞에서부터 한 명씩 더할 때 늘어난 값을 그 사람에게 주는 것이었습니다. 이 벡터는 줄을 어떻게 세우느냐에 따라 달라집니다. 같은 사람도 먼저 들어오면 적게, 나중에 들어오면 많이 받을 수 있습니다. 섀플리 값은 줄 하나를 고르는 대신 모든 줄에 걸쳐 평균을 낸 것입니다.

$N!$개의 줄을 모두 적지 않아도 됩니다. 사람 $i$가 받는 것은 $i$의 앞에 누가 있는지에만 달려 있고, 앞사람들끼리의 차례와 뒷사람들끼리의 차례는 상관이 없습니다. 앞사람들의 모임이 $T$인 줄을 모두 묶으면 (1)의 식이 됩니다. 가중치 $p_T$는 줄 하나를 고르게 뽑았을 때 $i$의 앞에 꼭 $T$가 설 확률이라고 읽을 수 있습니다.

(2)는 줄마다 합이 $w(I)$이므로 평균을 내도 합이 $w(I)$라는 것이고, (4)는 줄마다의 벡터가 모두 코어에 들면 평균도 코어의 부등식을 만족한다는 것입니다. 볼록함은 "줄마다 코어에 든다"는 데에만 쓰입니다. 볼록하지 않은 게임에서는 섀플리 값이 코어 밖에 있을 수 있습니다.

두 사람이면 저마다 혼자일 때의 값을 먼저 받고, 함께 모여 늘어난 값 $e$를 반씩 나눕니다. $e$가 음수이면 줄어든 값을 반씩 나누어 냅니다.

## 증명

$T$가 모임이고 $\pi \in S_N$이면 $m^{\pi, w}(T)$는 $\sum_{i \in T} m^{\pi, w}_i$이다. 유한집합 위의 합의 (7)과 (4)의 (i)에 의해 합의 순서를 바꾸면 모든 모임 $T$에서
$$
\begin{aligned}
&\sum_{i \in T} \operatorname{Shv}_i(w) \\
&\quad = \frac{1}{N!} \sum_{\pi \in S_N} m^{\pi, w}(T)
\end{aligned}
\qquad (*)
$$
이다.

**(1)의 증명.** (i) $k = |T|$라 하자. $L^\pi_k = T$이고 $\pi(k + 1) = i$인 $\pi$를 $\{1, \dots, k\}$로 제한한 것은 $T$로의 전단사이고, $\pi(k + 1) = i$이며, $\pi$는 단사이므로 $k + 2 \le l \le N$인 $l$ 전체의 집합 $E$로 제한한 것은 $I - (T \cup \{i\})$로의 전단사이다. 거꾸로 전단사 $\{1, \dots, k\} \to T$와 전단사 $E \to I - (T \cup \{i\})$를 하나씩 정하면, 둘과 $\pi(k + 1) = i$를 모은 $\pi$는 $S_N$의 원소이고 적힌 조건을 만족한다. 두 대응은 서로 역이므로 그런 $\pi$ 전체와 전단사의 순서쌍 전체 사이에 전단사가 있다. $E$와 $I - (T \cup \{i\})$는 둘 다 원소가 $N - k - 1$개이다. [[number-of-injections|단사의 개수와 순열의 수]]의 (8)과 (5)의 (i)에 의해 첫째 전단사는 $k!$개, 둘째 전단사는 $(N - k - 1)!$개이고($k = 0$이거나 $k = N - 1$이면 빈 함수 하나이다), 유한집합 위의 합의 (7)에 의해 순서쌍은 $k!\,(N - k - 1)!$개이다.

(ii) $\pi \in S_N$에 $i$보다 앞에 선 사람들의 모임, 곧 $i = \pi(k)$일 때의 $L^\pi_{k-1}$을 대응시키는 함수로 $S_N$을 나눈다. 값은 $I - \{i\}$의 부분집합이고, 값이 $T$인 $\pi$에서는 $|T| = k - 1$이고 $m^{\pi, w}_i = w(T \cup \{i\}) - w(T)$이다. 유한집합 위의 합의 (6)과 (4)의 (iv), 그리고 (i)에 의해
$$
\begin{aligned}
&\sum_{\pi \in S_N} m^{\pi, w}_i \\
&\quad = \sum_{T \subseteq I - \{i\}} |T|!\,(N - |T| - 1)! \\
&\qquad\quad \cdot \bigl(w(T \cup \{i\}) - w(T)\bigr)
\end{aligned}
$$
이고, 양쪽을 $N!$으로 나눈다.

(iii) 0부터의 계승의 (3)에 의해 $p_T > 0$이다. 같은 나누기를 모든 $\pi$에서 값이 $1$인 함수에 쓰면 $N! = \sum_{T \subseteq I - \{i\}} |T|!\,(N - |T| - 1)!$이다.

**(2)의 증명.** 볼록한 협조 게임 항목의 (3)에 의해 모든 $\pi$에서 $m^{\pi, w}(I) = w(I)$이다. $T = I$일 때의 $(*)$에서 오른쪽은 $\frac{1}{N!} \cdot N! \cdot w(I) = w(I)$이다.

**(3)의 증명.** 값이 $\lambda w(T) + w'(T)$인 게임을 $w''$이라 하면, 정의에 의해 모든 $\pi$와 $i$에서 $m^{\pi, w''}_i = \lambda m^{\pi, w}_i + m^{\pi, w'}_i$이다. $\pi$에 대해 더하고 $N!$으로 나눈다. 값이 $c(T)$인 게임에서는 $i \notin T$일 때 $c(T \cup \{i\}) - c(T) = c_i$이므로 모든 한계 기여 벡터가 $c$이고 평균도 $c$이다.

**(4)의 증명.** (2)에 의해 $\operatorname{Shv}(w)$의 성분의 합은 $w(I)$이다. $w$가 볼록하면 볼록한 협조 게임 항목의 (4)에 의해 모든 $\pi$와 모임 $T$에서 $m^{\pi, w}(T) \ge w(T)$이다. $(*)$와 유한집합 위의 합의 (4)의 (ii), (iv)에 의해 $\sum_{i \in T} \operatorname{Shv}_i(w) \ge \frac{1}{N!} \cdot N! \cdot w(T) = w(T)$이다.

**(5)의 증명.** $T \subseteq I - \{i\}$이면 $T$와 $\{i\}$는 서로소이므로 초가법에 의해 $w(T \cup \{i\}) - w(T) \ge w(\{i\})$이다. (1)의 (iii)에 의해 $p_T$는 양수이고 합이 $1$이므로, (1)의 (ii)의 합은 $w(\{i\})$ 이상이다.

**(6)의 증명.** (1)의 (ii)를 쓴다. $N = 1$이면 $T = \emptyset$뿐이고 $p_\emptyset = 1$이므로 $\operatorname{Shv}_1(w) = w(\{1\}) - w(\emptyset) = w(I)$이다. $N = 2$이고 $i = 1$이면 $T$는 $\emptyset$과 $\{2\}$이고 가중치는 둘 다 $\frac{1}{2}$이므로
$$
\begin{aligned}
\operatorname{Shv}_1(w) &= \tfrac{1}{2} w(\{1\}) \\
&\quad + \tfrac{1}{2}\bigl(w(I) - w(\{2\})\bigr) \\
&= w(\{1\}) + \tfrac{1}{2}e
\end{aligned}
$$
이다. $i = 2$일 때도 같다.

## 예시와 반례

:::example[세 사람 볼록한 협조 게임의 섀플리 값]
$N = 3$이고 $w(\{1, 2\}) = 2$, $w(\{1, 3\}) = 1$, $w(\{2, 3\}) = 0$, $w(I) = 4$, 한 사람의 값이 $0$이라 합시다. 여섯 줄의 한계 기여 벡터는 $(0, 2, 2)$, $(0, 3, 1)$, $(2, 0, 2)$, $(1, 3, 0)$과 두 번 나오는 $(4, 0, 0)$입니다. 성분마다 더하면 $(11, 8, 5)$이므로
$$
\operatorname{Shv}(w) = \left(\tfrac{11}{6}, \tfrac{8}{6}, \tfrac{5}{6}\right)
$$
입니다. 합은 $\frac{24}{6} = 4 = w(I)$입니다. (1)의 식으로도 해 봅시다. $N = 3$이면 $T$의 원소가 $0$, $1$, $2$개일 때 $p_T$는 $\frac{1}{3}$, $\frac{1}{6}$, $\frac{1}{3}$입니다. 사람 $1$의 한계 기여는 $\emptyset$에 $0$, $\{2\}$에 $2$, $\{3\}$에 $1$, $\{2, 3\}$에 $4$이므로 $\frac{1}{6}(2 + 1) + \frac{1}{3} \cdot 4 = \frac{11}{6}$입니다.
:::

:::example[값이 사람 수에만 달린 게임]
$w(T)$가 $|T|$에만 달려 있으면 섀플리 값의 성분은 모두 $\frac{1}{N}w(I)$입니다. (1)의 식에서 $i$를 바꾸어도 원소가 $k$개인 $T \subseteq I - \{i\}$의 개수와 한계 기여가 그대로이므로 성분이 모두 같고, (2)에 의해 합이 $w(I)$이기 때문입니다. $w = 0$이면 섀플리 값은 영벡터입니다.
:::

:::counterexample[섀플리 값이 코어 밖에 있는 초가법 게임]
(4)에서 볼록하다는 가정을 초가법으로 바꾸면 코어가 비어 있지 않아도 결론이 깨질 수 있습니다. $N = 3$이고 $w(\{1, 2\}) = 6$, $w(\{1, 3\}) = 3$, $w(I) = 6$, 나머지 모임의 값이 $0$이라 합시다. $w$는 초가법입니다. 코어의 원소는 $x_1 + x_2 \ge 6$, $x_3 \ge 0$이고 합이 $6$이므로 $x_3 = 0$입니다. $(6, 0, 0)$이 그런 원소입니다. 그런데 사람 $3$은 $\{1\}$에 $3$을 더하고 다른 모임에는 $0$을 더하므로 $\operatorname{Shv}_3(w) = \frac{1}{6} \cdot 3 = \frac{1}{2} > 0$입니다. 따라서 $\operatorname{Shv}(w)$는 코어에 들지 않습니다.
:::

:::counterexample[초가법이 아니어서 혼자일 때의 값보다 작아지는 경우]
(5)에서 초가법을 빼면 결론이 깨질 수 있습니다. $N = 2$이고 $w(\{1\}) = w(\{2\}) = 3$, $w(I) = 4$이면 $e = -2$이므로 (6)에 의해 두 사람의 섀플리 값은 모두 $3 - 1 = 2 < 3$입니다.
:::

## 확인 질문

:::check[$\operatorname{Shv}(w)$를 구하는 데 $w(I)$를 $1$만큼 늘리면 성분은 어떻게 변합니까?]
모든 성분이 $\frac{1}{N}$씩 늘어납니다. (1)의 식에서 $w(I)$는 $T = I - \{i\}$일 때만 나오고, 그 계수는 $\frac{(N - 1)!\,0!}{N!} = \frac{1}{N}$입니다. 성분의 합이 $1$만큼 늘어나는 것도 (2)와 맞습니다.
:::

:::check[사람 $i$가 어느 모임에 들어가도 값을 바꾸지 않으면 $\operatorname{Shv}_i(w)$는 얼마입니까? 거꾸로 $\operatorname{Shv}_i(w) = 0$이면 $i$는 그런 사람입니까?]
앞의 경우 (1)의 식의 항이 모두 $0$이므로 $0$입니다. 거꾸로는 아닙니다. $N = 2$이고 $w(\{1\}) = -1$, $w(\{2\}) = 0$, $w(I) = 1$이면 $e = 2$이므로 $\operatorname{Shv}_1(w) = -1 + 1 = 0$이지만, 사람 $1$은 $\emptyset$에 $-1$, $\{2\}$에 $1$을 더합니다. 한계 기여가 모두 $0$ 이상이면 가중치가 양수이므로 거꾸로도 성립합니다.
:::
