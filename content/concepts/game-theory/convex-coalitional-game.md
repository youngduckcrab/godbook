---
title: 볼록한 협조 게임
title_en: Convex Coalitional Games
aliases: [볼록 게임, 볼록한 협조 게임, 초모듈러 게임, 초모듈러 함수, 한계 기여, 한계 기여 벡터, convex game, supermodular game, supermodular function, marginal contribution, marginal vector]
kind: theorem
proof: full
field: game-theory
msc: ["91A12", "52B40"]
level: undergrad
summary: 두 모임의 값의 합이 합집합과 교집합의 값의 합을 넘지 않는 협조 게임을 볼록하다고 한다. 이것은 한 사람이 모임에 들어갈 때 더하는 값이 모임이 클수록 줄지 않는다는 말과 같고, 사람을 한 줄로 세워 차례로 더하는 값을 나누어 주는 모든 벡터가 코어에 든다는 말과도 같다. 특히 볼록한 협조 게임의 코어는 비어 있지 않다.
requires: [coalitional-game-core, set-operations, function, sum-over-a-finite-set, symmetric-group, finite-set, injective-surjective-bijective, number-of-elements-is-unique, disjoint-union-count, mathematical-induction, order-properties-of-reals, real-function-space, convex-set, convex-function]
sources:
  - ref: mermoud-set-functions
    loc: "1.3.3소절 Cores of convex games, p.23–27, Definition 1.3.4, p.23, Definition 1.3.9, p.24, Example 1.3.10, p.25"
    checked: original
    note: "모든 두 모임에서 값의 합이 합집합과 교집합의 값의 합 이하인 집합 함수를 supermodular 라 하고, 특성함수가 그런 게임을 convex 라 부른다(p.23). 이 항목의 정의와 같은 조건이다. 볼록한 게임의 코어가 비어 있지 않다는 것을 Shapley 의 결과로 적고 부분모듈러 집합 함수의 이론에서 나온다고 설명한다. (4)의 (i)은 이것을 한계 기여 벡터로 직접 보인다. Example 1.3.10 은 값이 원소의 개수 s 의 식 s(s + 1)/2 인 게임이고, 예시 '두 사람의 쌍의 개수가 값인 게임' 은 s(s − 1)/2 를 쓴다. 두 게임의 차는 모임의 원소의 개수이다. 출처는 그 게임의 코어가 (n, n − 1, …, 1) 의 좌표를 바꾸어 놓은 벡터들의 볼록 껍질인 permutohedron 이라고 적고, 이 예시의 한계 기여 벡터는 그 벡터들에서 성분마다 1 을 뺀 것이다."
  - ref: knight-game-theory-course
    loc: "Chapter 16 - Cooperative games, Definition of predecessors, Content/Chapter_16_Cooperative_games.md:180–190, Definition of marginal contribution, 같은 파일:192–200"
    checked: original
    note: "치환 π 에서 i 보다 앞선 사람의 집합에 i 를 더할 때의 값의 차를 marginal contribution 이라 한다. 출처의 식은 앞선 사람을 π(j) < π(i) 인 j 로 정하고, 바로 아래의 예는 π 를 사람을 앞에서부터 늘어놓은 열로 읽는다. 이 항목의 약속은 예의 읽기와 같다: π(k) 는 k 번째 자리의 사람이다."
  - ref: knight-game-theory-class-site
    loc: "Cooperative Games, Question 1, Question 2, src/topics/cooperative-games.md:17–59; src/solutions/cooperative-games.md:12–117"
    checked: original
    note: "세 사람 게임에서 여섯 차례의 한계 기여 벡터를 모두 적는 문제와 풀이가 있다. 예시 '세 사람 볼록한 협조 게임의 한계 기여 벡터' 와 같은 계산을 다른 게임에 한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$N$은 자연수, $I = \{1, \dots, N\}$이고 $w$는 $I$ 위의 [[coalitional-game-core|협조 게임]]이다. 모임, $x(T)$, 코어, 초가법은 그 항목의 것이고, 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이다.

**볼록.** $w$가 **볼록하다**(convex)는 것은 정확히 모든 모임 $T$, $T'$에서
$$
\begin{aligned}
&w(T) + w(T') \\
&\quad \le w(T \cup T') + w(T \cap T')
\end{aligned}
$$
일 때이다. 이때 $w$를 **볼록한 협조 게임**(convex coalitional game)이라 하고, 이 조건을 만족하는 함수를 **초모듈러**(supermodular)라고도 한다. 이 말은 [[convex-set|볼록집합]]이나 [[convex-function|볼록함수]]의 볼록과 다른 조건의 이름이다.

**한계 기여.** $i \in I$이고 $T \subseteq I - \{i\}$일 때 $w(T \cup \{i\}) - w(T)$를 사람 $i$가 $T$에 더하는 **한계 기여**(marginal contribution)라 한다.

**한계 기여 벡터.** $\pi \in S_N$([[symmetric-group|대칭군]])을 사람을 한 줄로 세우는 방법으로 읽는다. 곧 $\pi(k)$는 $k$번째 자리의 사람이다. $0 \le k \le N$인 정수 $k$마다 앞의 $k$명의 모임을
$$
L^\pi_k = \{\pi(l) : l \in \{1, \dots, k\}\}
$$
로 쓴다. $L^\pi_0 = \emptyset$이고 $L^\pi_N = I$이다. $\pi$가 전단사이므로 사람 $i$마다 $i = \pi(k)$인 자리 $k$가 하나씩 있다. 이때
$$
m^{\pi, w}_i = w(L^\pi_k) - w(L^\pi_{k-1})
$$
로 정한 $m^{\pi, w} \in \mathbb{R}^N$을 $\pi$에 대한 $w$의 **한계 기여 벡터**(marginal vector)라 한다. $m^{\pi, w}_i$는 $i$가 자기보다 앞에 선 사람들의 모임 $L^\pi_{k-1}$에 더하는 한계 기여이다.

다음이 성립한다.

1. (한계 기여로 판정) 다음 셋은 서로 같은 말이다.
   - (a) $w$는 볼록하다.
   - (b) $i \in I$이고 $T \subseteq T' \subseteq I - \{i\}$이면
     $$
     \begin{aligned}
     &w(T \cup \{i\}) - w(T) \\
     &\quad \le w(T' \cup \{i\}) - w(T')
     \end{aligned}
     $$
     이다.
   - (c) $i, j \in I$, $i \ne j$이고 $T \subseteq I - \{i, j\}$이면
     $$
     \begin{aligned}
     &w(T \cup \{i\}) + w(T \cup \{j\}) \\
     &\quad \le w(T \cup \{i, j\}) + w(T)
     \end{aligned}
     $$
     이다.
2. (초가법과의 관계) $w$가 볼록하면 초가법이다. $N \le 2$이면 $w$가 볼록한 것은 정확히 초가법일 때이다.
3. (앞부분이 받는 합) $w$가 볼록하지 않아도, 모든 $\pi \in S_N$과 $0 \le k \le N$인 모든 정수 $k$에서 $m^{\pi, w}(L^\pi_k) = w(L^\pi_k)$이다. 특히 $m^{\pi, w}(I) = w(I)$이다.
4. (코어로 판정) $w$가 볼록한 것은 정확히 모든 $\pi \in S_N$에서 $m^{\pi, w} \in \operatorname{Core}(w)$일 때이다. 특히 볼록한 협조 게임의 코어는 비어 있지 않다.
5. (만드는 법)
   - (i) $c \in \mathbb{R}^N$이면 값이 $c(T)$인 협조 게임은 볼록하고, 모든 두 모임에서 정의의 부등식이 등식이다.
   - (ii) $w$와 $w'$이 $I$ 위의 볼록한 협조 게임이고 $\lambda \ge 0$이 실수이면, 값이 $\lambda w(T) + w'(T)$인 협조 게임은 볼록하다.
:::

:::english
Let $N$ be a natural number, $I = \{1, \dots, N\}$, and let $w$ be a coalitional game on $I$. Coalitions, $x(T)$, the core and superadditivity are those of the entry on coalitional games and the core, and sums are sums over finite sets.

**Convexity.** We say that $w$ is **convex** exactly when
$$
\begin{aligned}
&w(T) + w(T') \\
&\quad \le w(T \cup T') + w(T \cap T')
\end{aligned}
$$
for all coalitions $T$, $T'$. In this case $w$ is called a **convex coalitional game**, and a function satisfying this condition is also called **supermodular**. The word names a different condition from the convexity of convex sets and convex functions.

**Marginal contributions.** For $i \in I$ and $T \subseteq I - \{i\}$, the number $w(T \cup \{i\}) - w(T)$ is called the **marginal contribution** of player $i$ to $T$.

**Marginal vectors.** We read $\pi \in S_N$ (the symmetric group) as a way of placing the players in a line. That is, $\pi(k)$ is the player in the $k$-th place. For each integer $k$ with $0 \le k \le N$ we write
$$
L^\pi_k = \{\pi(l) : l \in \{1, \dots, k\}\}
$$
for the coalition of the first $k$ players. Then $L^\pi_0 = \emptyset$ and $L^\pi_N = I$. Since $\pi$ is a bijection, for each player $i$ there is exactly one place $k$ with $i = \pi(k)$. The vector $m^{\pi, w} \in \mathbb{R}^N$ given by
$$
m^{\pi, w}_i = w(L^\pi_k) - w(L^\pi_{k-1})
$$
is called the **marginal vector** of $w$ for $\pi$. The number $m^{\pi, w}_i$ is the marginal contribution of $i$ to the coalition $L^\pi_{k-1}$ of the players standing before $i$.

The following hold.

1. (Criterion by marginal contributions) The following three are equivalent.
   - (a) $w$ is convex.
   - (b) If $i \in I$ and $T \subseteq T' \subseteq I - \{i\}$, then
     $$
     \begin{aligned}
     &w(T \cup \{i\}) - w(T) \\
     &\quad \le w(T' \cup \{i\}) - w(T').
     \end{aligned}
     $$
   - (c) If $i, j \in I$, $i \ne j$ and $T \subseteq I - \{i, j\}$, then
     $$
     \begin{aligned}
     &w(T \cup \{i\}) + w(T \cup \{j\}) \\
     &\quad \le w(T \cup \{i, j\}) + w(T).
     \end{aligned}
     $$
2. (Relation to superadditivity) If $w$ is convex, then it is superadditive. If $N \le 2$, then $w$ is convex exactly when it is superadditive.
3. (Totals of initial segments) Even if $w$ is not convex, $m^{\pi, w}(L^\pi_k) = w(L^\pi_k)$ for every $\pi \in S_N$ and every integer $k$ with $0 \le k \le N$. In particular $m^{\pi, w}(I) = w(I)$.
4. (Criterion by the core) $w$ is convex exactly when $m^{\pi, w} \in \operatorname{Core}(w)$ for every $\pi \in S_N$. In particular the core of a convex coalitional game is nonempty.
5. (Constructions)
   - (i) If $c \in \mathbb{R}^N$, then the coalitional game with worths $c(T)$ is convex, and the inequality of the definition is an equality for all pairs of coalitions.
   - (ii) If $w$ and $w'$ are convex coalitional games on $I$ and $\lambda \ge 0$ is a real number, then the coalitional game with worths $\lambda w(T) + w'(T)$ is convex.
:::

## 직관

정의의 부등식은 (1)의 (b)로 읽는 편이 쉽습니다. 같은 사람 $i$가 작은 모임에 들어갈 때보다 큰 모임에 들어갈 때 더하는 값이 작지 않다는 것입니다. 눈덩이처럼 모일수록 한 사람이 보태는 것이 커지는 게임이라고 읽을 수 있습니다. 실수 위의 볼록함수도 기울기가 줄지 않는 함수이므로 이름이 닮은 까닭을 여기서 볼 수 있지만, 정의역이 부분집합들의 집합이라 같은 조건은 아닙니다.

한계 기여 벡터는 사람을 한 명씩 방에 들여보내는 장면으로 그릴 수 있습니다. 들어올 때마다 방 안의 모임의 값이 바뀌고, 바뀐 만큼을 들어온 사람에게 줍니다. 어느 순간에 멈춰도 방 안의 사람들이 받은 합은 그 모임의 값과 같습니다. 이것이 (3)이고, 볼록하지 않아도 성립합니다.

코어에 들려면 방에 들어온 차례의 앞부분이 아닌 모임 $T$도 $w(T)$ 이상을 받아야 합니다. $T$의 사람들끼리만 같은 차례로 빈방에 들어간다고 해 봅시다. 그때 저마다 만나는 사람은 원래보다 적습니다. 볼록하면 적은 사람을 만날 때의 한계 기여가 더 크지 않으므로, $T$가 원래 받은 합은 $T$끼리만 들어갔을 때의 합 $w(T)$보다 작지 않습니다. 볼록함이 쓰이는 곳은 이 비교 하나입니다.

거꾸로는 두 모임 $T$, $T'$을 보고 줄을 잘 세우면 됩니다. $T \cap T'$, $T$, $T \cup T'$이 차례로 앞부분이 되게 세우면 $T'$이 받는 합이 정의의 부등식에 나오는 수로 적힙니다.

## 증명

:::idea
(1)은 (a)에서 (c), (c)에서 (b), (b)에서 (a)로 돌아가며 사람을 한 명씩 더한다. (4)의 한 방향은 $T \cap L^\pi_k$에 대한 귀납이고, 다른 방향은 두 모임에 맞추어 치환을 고른다.
:::

:::hint
(c)에서 (b)로 갈 때, $T' - T$의 사람을 한 명씩 $T$에 더하면서 $i$의 한계 기여가 어떻게 변하는지 보세요.
:::

:::hint
(4)에서 $m^{\pi, w}(T) \ge w(T)$를 바로 보이는 대신, $T$ 가운데 앞의 $k$명 안에 든 사람들 $T \cap L^\pi_k$에 대해 $k$에 관한 귀납으로 보이세요.
:::

:::hint
거꾸로는 $T'$을 $T \cap T'$과 $T' - T$로 나누세요. $T' - T$는 $T \cup T'$에서 $T$를 뺀 것이기도 합니다.
:::

:::proof
**(1).** *(a)이면 (c).* $T \cup \{i\}$와 $T \cup \{j\}$에 정의를 쓴다. $i \ne j$이고 $i, j \notin T$이므로 합집합은 $T \cup \{i, j\}$, 교집합은 $T$이다.

*(c)이면 (b).* $i \in I$를 고정하고 $T \subseteq I - \{i\}$에 대하여 $h(T) = w(T \cup \{i\}) - w(T)$로 둔다. $j \notin T$이고 $j \ne i$이면 (c)의 부등식을 옮겨 적은 것이 $h(T) \le h(T \cup \{j\})$이다. $T \subseteq T' \subseteq I - \{i\}$이고 $T' - T$의 원소가 $n$개라 하자. 이 원소들을 $j_1, \dots, j_n$으로 늘어놓고 $R_0 = T$, $R_l = T \cup \{j_1, \dots, j_l\}$로 두면 $h(R_{l-1}) \le h(R_l)$이고 $R_n = T'$이므로, $n$에 대한 [[mathematical-induction|귀납법]]으로 $h(T) \le h(T')$이다. $n = 0$이면 두 쪽이 같다.

*(b)이면 (a).* 모임 $T$, $T'$에 대하여 $T' - T$의 원소를 $j_1, \dots, j_n$으로 늘어놓고 $R_l = (T \cap T') \cup \{j_1, \dots, j_l\}$로 두자. $R_0 = T \cap T'$이고 $R_n = T'$이다. $1 \le l \le n$이면 $R_{l-1} \subseteq T \cup R_{l-1}$이고 $j_l$은 두 집합에 들지 않으므로 (b)에 의해
$$
\begin{aligned}
&w(R_l) - w(R_{l-1}) \\
&\quad \le w(T \cup R_l) - w(T \cup R_{l-1})
\end{aligned}
$$
이다. $l = 1, \dots, n$에서 이 부등식을 모두 더하면, 이웃한 항이 지워져 $w(T') - w(T \cap T') \le w(T \cup T') - w(T)$가 남는다. $T \cup R_0 = T$이고 $T \cup R_n = T \cup T'$이기 때문이다. $n = 0$이면 $T' \subseteq T$이고 이 식은 $0 \le 0$이다. 옮겨 적으면 정의의 부등식이다.

**(2).** $T \cap T' = \emptyset$이면 $w(T \cap T') = 0$이므로 정의의 부등식이 초가법의 부등식이다. $N \le 2$이고 $w$가 초가법이라 하자. $T \subseteq T'$이거나 $T' \subseteq T$이면 $\{T \cup T', T \cap T'\} = \{T, T'\}$이므로 정의의 부등식은 등식이다. $N \le 2$일 때 어느 쪽도 다른 쪽에 포함되지 않는 두 모임은 $N = 2$일 때의 $\{1\}$과 $\{2\}$뿐이고, 이 둘은 서로소이므로 초가법에서 나온다.

**(3).** $L^\pi_k$는 $\pi(1), \dots, \pi(k)$로 이루어지고 이 사람들은 서로 다르다. 유한집합 위의 합의 (3)과 (2)의 (i)에 의해
$$
\begin{aligned}
m^{\pi, w}(L^\pi_k) &= \sum_{l=1}^{k} \bigl(w(L^\pi_l) - w(L^\pi_{l-1})\bigr) \\
&= w(L^\pi_k) - w(\emptyset) = w(L^\pi_k)
\end{aligned}
$$
이다. 가운데 등식은 $k$에 대한 귀납법으로 나온다($k = 0$이면 두 쪽이 $0$이다). $k = N$이면 $L^\pi_N = I$이다.

**(4).** *볼록하면 모든 한계 기여 벡터가 코어에 든다.* $w$가 볼록하고 $\pi \in S_N$이라 하자. $m = m^{\pi, w}$, $L_k = L^\pi_k$로 줄여 쓴다. (3)에 의해 $m(I) = w(I)$이다. $T$를 모임이라 하고, $0 \le k \le N$인 모든 정수 $k$에서
$$
m(T \cap L_k) \ge w(T \cap L_k)
$$
임을 $k$에 대한 귀납법으로 보인다. $k = 0$이면 두 쪽이 모두 $0$이다. $k < N$에서 성립한다고 하고 $i = \pi(k + 1)$이라 하자. $L_{k+1} = L_k \cup \{i\}$이고 $i \notin L_k$이다. $i \notin T$이면 $T \cap L_{k+1} = T \cap L_k$이므로 그대로 성립한다. $i \in T$이면 $T \cap L_{k+1} = (T \cap L_k) \cup \{i\}$이고, $T \cap L_k \subseteq L_k \subseteq I - \{i\}$이므로 (1)의 (b)에 의해
$$
\begin{aligned}
&m(T \cap L_{k+1}) \\
&= m(T \cap L_k) \\
&\quad + w(L_k \cup \{i\}) - w(L_k) \\
&\ge w(T \cap L_k) \\
&\quad + w\bigl((T \cap L_k) \cup \{i\}\bigr) \\
&\quad - w(T \cap L_k) \\
&= w(T \cap L_{k+1})
\end{aligned}
$$
이다. $k = N$으로 두면 $L_N = I$이므로 $m(T) \ge w(T)$이다. $T$가 임의이므로 $m \in \operatorname{Core}(w)$이다. $S_N$에는 항등함수가 있으므로 코어는 비어 있지 않다.

*모든 한계 기여 벡터가 코어에 들면 볼록하다.* $T$, $T'$을 모임이라 하자. $I$는 서로소인 네 집합 $T \cap T'$, $T - T'$, $T' - T$, $I - (T \cup T')$의 합집합이다(공집합인 것이 있어도 된다). 네 집합의 원소를 이 차례로 이어 늘어놓으면 $I$의 원소가 한 번씩 나오므로, $k$에 $k$번째로 늘어놓은 원소를 대응시키는 함수 $\pi$는 $S_N$의 원소이다. $a = |T \cap T'|$, $b = |T|$, $c = |T \cup T'|$이라 하면
$$
\begin{gathered}
L^\pi_a = T \cap T', \quad L^\pi_b = T, \\
L^\pi_c = T \cup T'
\end{gathered}
$$
이다. $m = m^{\pi, w}$라 하자. $T'$은 서로소인 $T \cap T'$과 $T' - T$의 합집합이고, $T \cup T'$은 서로소인 $T$와 $T' - T$의 합집합이므로 (3)에 의해
$$
\begin{aligned}
m(T') &= m(T \cap T') + m(T' - T) \\
&= m(T \cap T') \\
&\quad + m(T \cup T') - m(T) \\
&= w(T \cap T') \\
&\quad + w(T \cup T') - w(T)
\end{aligned}
$$
이다. $m \in \operatorname{Core}(w)$이므로 왼쪽은 $w(T')$ 이상이다. 옮겨 적으면 정의의 부등식이다.

**(5).** (i) $T$는 서로소인 $T \cap T'$과 $T - T'$의 합집합이고 $T \cup T'$은 서로소인 $T - T'$과 $T'$의 합집합이다. 따라서 $c(T) - c(T \cap T') = c(T - T') = c(T \cup T') - c(T')$이다. (ii) $w$의 부등식에 $\lambda \ge 0$을 곱해 $w'$의 부등식과 더한다. $\emptyset$에서의 값은 $0$이다.
:::

## 예시와 반례

:::example[세 사람 볼록한 협조 게임의 한계 기여 벡터]
$N = 3$이고 $w(\{1, 2\}) = 2$, $w(\{1, 3\}) = 1$, $w(\{2, 3\}) = 0$, $w(I) = 4$이며 한 사람의 값은 모두 $0$이라 합시다. (1)의 (c)에서 $T = \emptyset$이면 두 사람의 값이 $0$ 이상이라는 것이고, $T$가 한 사람이면 $2 + 1 \le 4$, $2 + 0 \le 4$, $1 + 0 \le 4$이므로 $w$는 볼록합니다. 사람을 $1$, $2$, $3$의 차례로 세우면 한계 기여는 $0$, $2 - 0 = 2$, $4 - 2 = 2$이므로 벡터는 $(0, 2, 2)$입니다. 여섯 차례를 모두 하면 $(0, 2, 2)$, $(0, 3, 1)$, $(2, 0, 2)$, $(1, 3, 0)$이 한 번씩, $(4, 0, 0)$이 두 번 나옵니다. 다섯 벡터 모두 합이 $4$이고 $x_1 + x_2 \ge 2$, $x_1 + x_3 \ge 1$이며 성분이 $0$ 이상이므로 코어에 듭니다.
:::

:::example[두 사람의 쌍의 개수가 값인 게임]
$w(T) = \frac{1}{2}|T|(|T| - 1)$이라 합시다. $T$ 안에서 만들 수 있는 두 사람의 쌍의 개수입니다. $i \notin T$이면 $i$의 한계 기여는 $T$의 사람 수 $|T|$이므로 모임이 클수록 커지고, (1)의 (b)에 의해 $w$는 볼록합니다. $k$번째에 선 사람은 $k - 1$을 받으므로 한계 기여 벡터는 $0, 1, \dots, N - 1$을 사람들에게 하나씩 나누어 준 것들입니다. (4)에 의해 이 벡터는 모두 코어에 듭니다.
:::

:::counterexample[코어가 비어 있지 않으나 볼록하지 않은 초가법 게임]
$N = 3$이고 두 사람인 모임의 값이 차례로 $w(\{1, 2\}) = 5$, $w(\{1, 3\}) = 4$, $w(\{2, 3\}) = 3$, $w(I) = 6$, 한 사람의 값이 $0$이라 합시다. 초가법이고 코어의 원소로 $(3, 2, 1)$이 있습니다. 그러나 (1)의 (c)에서 $T = \{1\}$, $i = 2$, $j = 3$이면 $5 + 4 = 9 > 6 = w(I) + w(\{1\})$이므로 볼록하지 않습니다. 실제로 $1$, $2$, $3$의 차례가 주는 한계 기여 벡터 $(0, 5, 1)$은 $x_1 + x_3 = 1 < 4$라 코어에 들지 않습니다.
:::

:::counterexample[세 사람 다수결]
$N = 3$이고 원소가 $2$개 이상인 모임의 값이 $1$, 나머지의 값이 $0$이면 $w$는 초가법이지만 $w(\{1, 2\}) + w(\{1, 3\}) = 2 > 1 = w(I) + w(\{1\})$이므로 볼록하지 않습니다. (2)에서 $N \le 2$일 때의 "정확히"는 $N = 3$에서 깨집니다.
:::

## 확인 질문

:::check[볼록한 협조 게임의 코어의 원소는 모두 한계 기여 벡터입니까?]
아닙니다. $N = 2$이고 $w(\{1\}) = w(\{2\}) = 0$, $w(I) = 1$이면 볼록하고, 한계 기여 벡터는 $(0, 1)$과 $(1, 0)$ 둘입니다. 코어에는 $(\frac{1}{2}, \frac{1}{2})$도 듭니다. 한편 코어는 볼록집합이므로, 한계 기여 벡터들을 $0$ 이상이고 합이 $1$인 수를 곱해 더한 것은 모두 코어에 듭니다.
:::

:::check[(4)의 증명에서 $w(\emptyset) = 0$은 어디에 쓰입니까?]
(3)의 망원 합에서 마지막에 남는 $w(L^\pi_0) = w(\emptyset)$을 지우는 데 쓰입니다. 그래서 전체의 합이 꼭 $w(I)$가 됩니다. 귀납의 시작인 $m(T \cap L_0) \ge w(T \cap L_0)$도 $0 \ge w(\emptyset)$이라는 말이므로 여기에도 쓰입니다. 정의의 부등식 자체는 $w(\emptyset)$이 다른 수여도 뜻이 있고, (1)의 증명은 이 조건을 쓰지 않습니다.
:::
