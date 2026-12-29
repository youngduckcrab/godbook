---
title: (6, 4)-그물의 짝수 직선 집합
title_en: Even Sets of Lines in a (6, 4)-Net
aliases: [그물의 직선 사이의 의존관계, "(6, 4)-그물의 의존관계", "line dependencies of a (6, 4)-net"]
kind: lemma
field: combinatorics
msc: ["05B15", "05B25"]
level: undergrad
summary: (6, 4)-그물에서 모든 점을 짝수 번 지나는 직선의 집합은, 짝수 개 묶음의 합집합이거나, 짝수 개의 묶음에서 여집합으로 바꾸어 묶음마다 직선을 꼭 두 개씩 갖게 만들 수 있는 것뿐이다. 점과 직선의 짝을 두 가지로 세어 증명한다.
requires: [set, subset, set-operations, finite-set, number-of-elements-is-unique, disjoint-union-count, sum-over-a-finite-set, even-and-odd, divisibility, net-and-its-binary-code]
proof: full
sources:
  - ref: ward-thirty-six-officers
    loc: "Step Two p.3 부터 p.4 의 둘째 문단의 첫 문장까지"
    checked: original
    note: "묶음마다의 직선의 개수와 점마다 지나는 직선의 개수를 두 가지로 세는 식, 짝수 개의 묶음에서 여집합으로 바꾸는 것이 p.3 에 있다. 출처는 개수를 크기 순서로 놓고 네 경우 2222, 2226, 3330, 3332 를 Maple 계산으로 얻은 뒤 p.4 에서 뒤의 셋을 없앤다. 이 항목은 묶음마다의 개수가 짝수라는 것을 먼저 증명하여 확인할 경우를 줄인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
그물, 점, 직선, 묶음, 짝수 직선 집합은 [[net-and-its-binary-code|그물과 그 이진 부호]]의 것이다. $P$와 $\Pi_1, \Pi_2, \Pi_3, \Pi_4$가 $(6, 4)$-그물이고 $\Lambda$가 짝수 직선 집합이라 하자.

**뒤집기.** $J \subseteq \{1, 2, 3, 4\}$일 때, $i \in J$이면 $\Lambda \cap \Pi_i$를 $\Pi_i - \Lambda$로 바꾸고 $i \notin J$이면 그대로 두어 얻는 직선의 집합을 $\Lambda^J$로 쓴다.

다음이 성립한다.

1. (뒤집기) $|J|$가 짝수이면 $\Lambda^J$도 짝수 직선 집합이다. $|\Lambda^J \cap \Pi_i|$는 $i \in J$이면 $6 - |\Lambda \cap \Pi_i|$이고 $i \notin J$이면 $|\Lambda \cap \Pi_i|$이다. $(\Lambda^J)^J = \Lambda$이다.
2. (개수는 짝수) $1 \le i \le 4$마다 $|\Lambda \cap \Pi_i|$는 짝수이다.
3. (두 종류) 원소의 개수가 짝수인 $J \subseteq \{1, 2, 3, 4\}$가 있어 다음 둘 가운데 하나가 성립한다.
   - (i) $\Lambda^J = \emptyset$이다. 이때 $\Lambda$는 $i \in J$인 묶음 $\Pi_i$들의 합집합이다.
   - (ii) $1 \le i \le 4$마다 $|\Lambda^J \cap \Pi_i| = 2$이다.
4. (묶음마다 둘일 때) $1 \le i \le 4$마다 $|\Lambda \cap \Pi_i| = 2$이면, 모든 점에서 그것을 지나는 $\Lambda$의 직선은 $0$개이거나 $2$개이다. $2$개인 점은 $24$개이고 $0$개인 점은 $12$개이다.
:::

:::english
Nets, points, lines, parallel classes and even sets of lines are as in the entry on nets and their binary codes. Let $P$ with $\Pi_1, \Pi_2, \Pi_3, \Pi_4$ be a $(6, 4)$-net and let $\Lambda$ be an even set of lines.

**Switching.** For $J \subseteq \{1, 2, 3, 4\}$ let $\Lambda^J$ be the set of lines obtained by replacing $\Lambda \cap \Pi_i$ by $\Pi_i - \Lambda$ for $i \in J$ and leaving it unchanged for $i \notin J$.

1. (Switching) If $|J|$ is even, then $\Lambda^J$ is also an even set of lines. The number $|\Lambda^J \cap \Pi_i|$ is $6 - |\Lambda \cap \Pi_i|$ if $i \in J$ and $|\Lambda \cap \Pi_i|$ if $i \notin J$. Moreover $(\Lambda^J)^J = \Lambda$.
2. (The counts are even) For each $1 \le i \le 4$, $|\Lambda \cap \Pi_i|$ is even.
3. (Two kinds) There is $J \subseteq \{1, 2, 3, 4\}$ with an even number of elements such that one of the following holds.
   - (i) $\Lambda^J = \emptyset$. In this case $\Lambda$ is the union of the classes $\Pi_i$ with $i \in J$.
   - (ii) $|\Lambda^J \cap \Pi_i| = 2$ for each $1 \le i \le 4$.
4. (Two in each class) If $|\Lambda \cap \Pi_i| = 2$ for each $1 \le i \le 4$, then through every point there pass either $0$ or $2$ lines of $\Lambda$. There are $24$ points with $2$ lines and $12$ points with $0$ lines.
:::

## 직관

모든 점을 짝수 번 지나는 직선의 집합 가운데 뻔한 것이 있습니다. 묶음 하나를 통째로 모으면 모든 점을 한 번씩 지나므로, 묶음을 짝수 개 모으면 됩니다. 이 보조정리는 뻔하지 않은 것이 있다면 어떤 모양이어야 하는지를 묻습니다.

답은 세어 보기만 하면 나옵니다. 짝수 직선 집합의 직선 하나를 따라가며 다른 직선을 몇 번 만나는지 세면 홀짝이 정해지고, 점과 직선의 짝을 모두 세면 크기가 정해집니다. 남는 것은 묶음마다 두 개씩, 모두 여덟 개의 직선이 $24$개의 점에서 둘씩 만나는 모양 하나입니다.

이 보조정리는 그런 모양이 실제로 있다고 말하지 않습니다. 있다면 이래야 한다고만 말합니다.

## 증명

:::idea
직선 하나의 여섯 점에서 $\Lambda$의 직선을 세면 묶음마다의 개수가 짝수임을 얻는다. 그다음 뒤집기로 세 묶음의 개수를 $0$이나 $2$로 만들고, 네 직선이 만나는 점의 개수가 $0$ 이상인 정수라는 조건을 쓴다.
:::

:::hint
$l_i = |\Lambda \cap \Pi_i|$라 하자. 네 직선이 지나는 점의 개수를 $p_4$라 하면 $4p_4$는 $l_1, \dots, l_4$의 식으로 쓸 수 있다.
:::

:::proof
**(1)의 증명.** 점 $p$마다 그것을 지나는 $\Pi_i$의 직선은 하나이다. 이 직선은 $\Lambda \cap \Pi_i$와 $\Pi_i - \Lambda$ 가운데 꼭 하나에 속하므로, $i \in J$마다 $p$를 지나는 직선의 개수가 $1$ 늘거나 $1$ 준다. $|J|$가 짝수이므로 개수의 홀짝은 바뀌지 않는다. 묶음은 둘씩 서로소이고 원소가 $6$개씩이므로(그물과 그 이진 부호의 (1)) 나머지 두 문장이 성립한다.

이제 $l_i = |\Lambda \cap \Pi_i|$로 쓴다. $0 \le l_i \le 6$이다.

**(2)의 증명.** 묶음 $\Pi_i$의 직선 $\lambda$를 하나 잡자. $\lambda$는 점을 $6$개 갖는다. $j \ne i$이면 $\Lambda \cap \Pi_j$의 직선은 저마다 $\lambda$의 점 하나를 지나므로, $\lambda$의 여섯 점에서 $\Pi_i$ 아닌 묶음에 속하는 $\Lambda$의 직선을 센 것의 합은 $\sum_{j \ne i} l_j$이다. 여섯 점 하나하나에서 이 개수는, $\lambda \notin \Lambda$이면 그 점을 지나는 $\Lambda$의 직선 전부의 개수이므로 짝수이고, $\lambda \in \Lambda$이면 그보다 하나 작으므로 홀수이다. 짝수 여섯 개의 합도 홀수 여섯 개의 합도 짝수이므로 $\sum_{j \ne i} l_j$는 짝수이다.

$l = l_1 + l_2 + l_3 + l_4$라 하면 모든 $i$에서 $l - l_i$가 짝수이다. 네 식을 더하면 $4l - l = 3l$이 짝수이므로 $l$이 짝수이고, 따라서 모든 $l_i$가 짝수이다.

**개수의 식.** $k = 0, 1, 2, 3, 4$에 대하여 $\Lambda$의 직선이 꼭 $k$개 지나는 점의 개수를 $p_k$라 하자. 한 점을 지나는 직선은 묶음마다 하나이므로 $k \le 4$이고, $\Lambda$가 짝수 직선 집합이므로 $p_1 = p_3 = 0$이다. $\Lambda$의 직선과 그 위의 점의 짝을 세고, $\Lambda$의 서로 다른 묶음의 두 직선과 그 만나는 점을 세면
$$
\begin{aligned}
6l &= 2p_2 + 4p_4, \\
m &= p_2 + 6p_4
\end{aligned}
$$
이다. 여기서 $m = \sum_{1 \le i < j \le 4} l_i l_j$이고, 둘째 식은 서로 다른 묶음의 두 직선이 꼭 한 점에서 만나고 직선 네 개가 지나는 점에는 두 직선의 짝이 $6$개 있다는 것이다. 둘째 식의 두 배에서 첫째 식을 빼면 $8p_4 = 2m - 6l$, 곧
$$4p_4 = m - 3l$$
이다. 따라서 짝수 직선 집합에서는 $m - 3l$이 $0$ 이상인 $4$의 배수이다.

**(3)의 증명.** (2)에 의해 $l_i \in \{0, 2, 4, 6\}$이다. $l_1$, $l_2$, $l_3$ 가운데 $4$이거나 $6$인 것의 번호를 모두 모으고, 그 개수가 홀수이면 $4$를 더해 $J_0$이라 하자. $|J_0|$은 짝수이고, (1)에 의해 $\Lambda_0 = \Lambda^{J_0}$은 첫 세 묶음에서의 개수가 $0$이거나 $2$인 짝수 직선 집합이다. 첫 세 개수 가운데 $2$인 것이 $a$개이고 넷째 개수가 $t$라 하자. $0 \le a \le 3$이고 $t \in \{0, 2, 4, 6\}$이다. $\Lambda_0$에서 $l = 2a + t$이고
$$m = 4 \cdot \frac{a(a - 1)}{2} + 2at$$
이므로
$$
\begin{aligned}
m - 3l &= 2a(a - 1) + 2at \\
&\quad - 6a - 3t \\
&= 2a(a - 4) + (2a - 3)t
\end{aligned}
$$
이다. 위의 개수의 식에 의해 이것은 $0$ 이상인 $4$의 배수이다.

- $a = 0$이면 $-3t \ge 0$이므로 $t = 0$이고 $\Lambda_0 = \emptyset$이다. $J = J_0$으로 (i)이다.
- $a = 1$이면 $-6 - t < 0$이므로 불가능하다.
- $a = 2$이면 $-8 + t \le -2 < 0$이므로 불가능하다.
- $a = 3$이면 $-6 + 3t$이다. $t = 0$이면 $-6 < 0$이고 $t = 4$이면 $6$이 $4$의 배수가 아니므로 불가능하다. $t = 6$이면 $\Lambda_0$을 $\{3, 4\}$에서 뒤집은 것이 짝수 직선 집합이고 네 개수는 $2, 2, 4, 0$이다. 이때 $l = 8$, $m = 4 + 8 + 8 = 20$이고 $m - 3l = -4 < 0$이므로 불가능하다. 남는 것은 $t = 2$이고, $J = J_0$으로 (ii)이다.

(i)에서 $\Lambda = (\Lambda^J)^J = \emptyset^J$은 $i \in J$인 $\Pi_i$들의 합집합이다.

**(4)의 증명.** $l = 8$이고 $m = 6 \cdot 4 = 24$이므로 위의 개수의 식에서 $4p_4 = 24 - 24 = 0$이다. $p_1 = p_3 = 0$이고 $p_2 = m - 6p_4 = 24$이며, 점은 모두 $36$개이므로 $p_0 = 12$이다.
:::

## 예시와 반례

:::example[묶음 두 개의 합집합을 뒤집기]
$\Lambda = \Pi_1 \cup \Pi_2$이면 네 개수는 $6, 6, 0, 0$입니다. $J = \{1, 2\}$에서 뒤집으면 공집합이 됩니다. $J = \{2, 3\}$에서 뒤집으면 개수가 $6, 0, 6, 0$이 되고 $\Pi_1 \cup \Pi_3$을 얻습니다. 짝수 개 묶음의 합집합끼리는 뒤집기로 서로 옮겨집니다.
:::

:::counterexample[홀수 개의 묶음에서 뒤집기]
$\Lambda = \emptyset$을 $J = \{1\}$에서 뒤집으면 $\Pi_1$이 됩니다. $\Pi_1$은 모든 점을 한 번씩 지나므로 짝수 직선 집합이 아닙니다. (1)에서 $|J|$가 짝수라는 조건은 뺄 수 없습니다.
:::

## 확인 질문

:::check[네 개수가 $2, 2, 0, 0$인 짝수 직선 집합은 왜 없을까요?]
$l = 4$이고 $m = 4$이므로 $m - 3l = -8 < 0$입니다. 직접 보아도 됩니다. $\Pi_1$의 직선 하나를 따라가면 여섯 점 가운데 $\Pi_2$의 두 직선과 만나는 점은 둘뿐이고, 나머지 네 점은 $\Lambda$의 직선이 한 번만 지납니다.
:::

:::check[$(6, 4)$-그물의 짝수 개 묶음의 합집합은 모두 몇 개일까요?]
$\{1, 2, 3, 4\}$의 부분집합 가운데 원소가 짝수 개인 것은 원소가 $0$개, $2$개, $4$개인 것이 각각 $1$개, $6$개, $1$개이므로 모두 $8$개입니다. 묶음은 서로소이고 공집합이 아니므로 서로 다른 부분집합은 서로 다른 합집합을 줍니다.
:::
