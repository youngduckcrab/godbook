---
title: 섀플리 값과 코어의 예
title_en: Examples of Shapley Values and Cores
aliases: [비용 나누기 게임, 활주로 비용 게임, 활주로 게임, 장갑 게임, 가중 투표 게임, airport game, glove game, weighted voting game, weighted majority game, taxi fare game]
kind: proposition
proof: full
field: game-theory
msc: ["91A12"]
level: undergrad
summary: 협조 게임 네 가지에서 섀플리 값과 코어를 구한다. 모임의 값이 그 안의 가장 큰 비용인 게임, 왼짝 하나와 오른짝 둘로 짝을 맞추는 장갑 게임, 세 사람 다수결, 표의 수가 다른 네 사람의 투표이다. 섀플리 값이 코어 밖에 있을 수 있고, 코어가 비어 있어도 정해지며, 표의 수에 비례하지 않을 수 있음을 본다.
requires: [coalitional-game-core, convex-coalitional-game, shapley-value, shapley-value-axioms, sum-over-a-finite-set, maximum-of-finite-set, order-properties-of-reals, mathematical-induction, set-operations]
sources:
  - ref: knight-game-theory-course
    loc: "Chapter 16 - Cooperative games, Definition of a characteristic function game, Content/Chapter_16_Cooperative_games.md:29–66, Definition of the Shapley value 와 계산 예, 같은 파일:204–268"
    checked: original
    note: "세 사람이 택시를 함께 타는 게임(37–66)은 모임의 값이 그 안의 가장 큰 요금이고 요금은 6, 12, 42 이다. (1)에서 N = 3 인 경우와 같은 꼴이다. 출처는 여섯 치환의 한계 기여를 모두 적어 섀플리 값 (2, 5, 35) 를 얻는다(214–268). (1)의 (i)에 c₁ = 6, c₂ = 12, c₃ = 42 를 넣은 값과 같다. 예시 '요금이 3, 9, 24인 세 사람' 은 같은 꼴에서 수를 바꾼 것이다."
  - ref: mermoud-set-functions
    loc: "1.1절, Definition 1.1.3 뒤의 세 사람 게임, p.10–11"
    checked: original
    note: "두 사람인 모임의 값이 모두 8 이고 전체의 값이 10 인 세 사람 게임의 코어가 비어 있다는 것을 보인다. (3)의 게임과 같은 꼴이고 값이 다르다."
  - ref: knight-game-theory-class-site
    loc: "Cooperative Games, Question 3, src/topics/cooperative-games.md:70–75; src/solutions/cooperative-games.md:133–145"
    checked: original
    note: "(3)의 게임과 그 섀플리 값 (1/3, 1/3, 1/3) 이 있다. 출처는 세 사람이 서로 바꾸어도 같다는 것과 성분의 합이 전체의 값이라는 것으로 구한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$N$은 자연수이고 $I = \{1, \dots, N\}$이다. [[coalitional-game-core|협조 게임]], 모임, $x(T)$, 코어, 초가법은 그 항목의 것이고, $\operatorname{Shv}(w)$는 [[shapley-value|섀플리 값]]이다. 다음이 성립한다.

1. (비용의 최댓값) $c_1, \dots, c_N$이 실수이고 $0 \le c_1 \le c_2 \le \cdots \le c_N$이라 하자. $w(\emptyset) = 0$이고, 공집합이 아닌 모임 $T$에서 $w(T)$가 $c_i$($i \in T$) 가운데 [[maximum-of-finite-set|최댓값]]인 협조 게임을 $w$라 하자. $c_0 = 0$으로 둔다.
   - (i) 모든 $i \in I$에서
     $$
     \operatorname{Shv}_i(w) = \sum_{k=1}^{i} \frac{c_k - c_{k-1}}{N - k + 1}
     $$
     이다.
   - (ii) $x = \operatorname{Shv}(w)$라 하면 $x(I) = c_N$이고, 모든 모임 $T$에서 $x(T) \le w(T)$이다.
   - (iii) $N \ge 2$이면, $\operatorname{Core}(w) \ne \emptyset$인 것은 정확히 $c_{N-1} = 0$일 때이다. 이때 $\operatorname{Core}(w)$의 원소는 $N$번째 성분이 $c_N$이고 나머지 성분이 $0$인 벡터 하나뿐이다.
2. (장갑 게임) $N = 3$이고, $1 \in T$이고 $|T| \ge 2$이면 $w(T) = 1$, 아니면 $w(T) = 0$이라 하자. $w$는 초가법인 협조 게임이고
   $$
   \begin{gathered}
   \operatorname{Shv}(w) = \Bigl(\frac{2}{3}, \frac{1}{6}, \frac{1}{6}\Bigr), \\
   \operatorname{Core}(w) = \{(1, 0, 0)\}
   \end{gathered}
   $$
   이다. 따라서 코어가 비어 있지 않아도 섀플리 값은 코어의 원소가 아닐 수 있다.
3. (세 사람 다수결) $w$가 [[coalitional-game-core|협조 게임과 코어]]의 (4)의 게임이면 $\operatorname{Shv}(w) = \bigl(\frac{1}{3}, \frac{1}{3}, \frac{1}{3}\bigr)$이다. 그 항목의 (4)에 의해 이 게임의 코어는 비어 있다.
4. (표의 수가 다른 투표) $N = 4$이고 사람 $1$, $2$, $3$, $4$가 차례로 $4$, $3$, $2$, $1$표를 가진다고 하자. 모임 $T$의 사람들이 가진 표의 합이 $6$ 이상이면 $w(T) = 1$, 아니면 $w(T) = 0$이라 하자. $w$는 초가법인 협조 게임이고
   $$
   \begin{gathered}
   \operatorname{Shv}(w) = \Bigl(\frac{5}{12}, \frac{1}{4}, \frac{1}{4}, \frac{1}{12}\Bigr), \\
   \operatorname{Core}(w) = \emptyset
   \end{gathered}
   $$
   이다. 표의 비는 $\frac{4}{10}, \frac{3}{10}, \frac{2}{10}, \frac{1}{10}$이므로 섀플리 값은 표의 수에 비례하지 않는다.
:::

:::english
Let $N$ be a natural number and $I = \{1, \dots, N\}$. Coalitional games, coalitions, $x(T)$, the core and superadditivity are those of the entry on coalitional games and the core, and $\operatorname{Shv}(w)$ is the Shapley value. The following hold.

1. (Largest cost) Let $c_1, \dots, c_N$ be real numbers with $0 \le c_1 \le c_2 \le \cdots \le c_N$. Let $w$ be the coalitional game with $w(\emptyset) = 0$ such that for every nonempty coalition $T$ the worth $w(T)$ is the largest of the $c_i$ with $i \in T$. Put $c_0 = 0$.
   - (i) For every $i \in I$
     $$
     \operatorname{Shv}_i(w) = \sum_{k=1}^{i} \frac{c_k - c_{k-1}}{N - k + 1}.
     $$
   - (ii) If $x = \operatorname{Shv}(w)$, then $x(I) = c_N$ and $x(T) \le w(T)$ for every coalition $T$.
   - (iii) If $N \ge 2$, then $\operatorname{Core}(w) \ne \emptyset$ if and only if $c_{N-1} = 0$. In that case the only element of $\operatorname{Core}(w)$ is the vector whose $N$-th coordinate is $c_N$ and whose other coordinates are $0$.
2. (Glove game) Let $N = 3$, and let $w(T) = 1$ if $1 \in T$ and $|T| \ge 2$, and $w(T) = 0$ otherwise. Then $w$ is a superadditive coalitional game and
   $$
   \begin{gathered}
   \operatorname{Shv}(w) = \Bigl(\frac{2}{3}, \frac{1}{6}, \frac{1}{6}\Bigr), \\
   \operatorname{Core}(w) = \{(1, 0, 0)\}.
   \end{gathered}
   $$
   Hence the Shapley value need not lie in the core even when the core is nonempty.
3. (Majority of three) If $w$ is the game in (4) of the entry on coalitional games and the core, then $\operatorname{Shv}(w) = \bigl(\frac{1}{3}, \frac{1}{3}, \frac{1}{3}\bigr)$. By (4) of that entry the core of this game is empty.
4. (Voting with different numbers of votes) Let $N = 4$, and let players $1$, $2$, $3$, $4$ have $4$, $3$, $2$, $1$ votes respectively. Let $w(T) = 1$ if the players in the coalition $T$ have at least $6$ votes in total, and $w(T) = 0$ otherwise. Then $w$ is a superadditive coalitional game and
   $$
   \begin{gathered}
   \operatorname{Shv}(w) = \Bigl(\frac{5}{12}, \frac{1}{4}, \frac{1}{4}, \frac{1}{12}\Bigr), \\
   \operatorname{Core}(w) = \emptyset.
   \end{gathered}
   $$
   The proportions of votes are $\frac{4}{10}, \frac{3}{10}, \frac{2}{10}, \frac{1}{10}$, so the Shapley value is not proportional to the number of votes.
:::

## 직관

(1)은 길이가 다른 활주로가 필요한 비행기들이나, 한 길에서 차례로 내리는 승객들의 비용으로 읽을 수 있습니다. 모임 $T$가 쓰는 비용은 가장 멀리 가는 사람의 비용입니다. 길을 $c_{k-1}$에서 $c_k$까지의 토막으로 자르면, $k$번째 토막은 $k, k + 1, \dots, N$번 사람이 함께 쓰고 그 수는 $N - k + 1$입니다. (i)의 식은 토막마다 그 토막을 쓰는 사람들이 비용을 똑같이 나눈다고 읽힙니다.

여기서 $w$는 얻은 값이 아니라 치르는 비용이므로 부등식의 방향이 바뀝니다. (ii)는 섀플리 값대로 비용을 나누면 어느 모임도 자기들끼리 치를 비용보다 많이 내지 않는다는 것입니다. (iii)은 같은 함수를 값으로 읽어 코어를 구하면 $c_{N-1} > 0$일 때 언제나 비어 있다는 것입니다. 코어의 정의는 $x(T) \ge w(T)$이기 때문입니다.

(2)에서 사람 $1$은 왼쪽 장갑을, 사람 $2$와 $3$은 오른쪽 장갑을 한 짝씩 가졌고, 한 켤레의 값이 $1$이라고 읽을 수 있습니다. 코어에서는 사람 $1$이 전부를 받습니다. $2$가 조금이라도 받으면 $1$과 $3$이 받는 합이 $1$보다 작아져 모임 $\{1, 3\}$의 부등식이 깨집니다. 섀플리 값은 줄을 세우는 여섯 방법을 모두 셉니다. 그 가운데 $1$이 맨 앞에 서고 바로 뒤의 $2$가 켤레를 완성하는 줄과, $3$이 완성하는 줄이 하나씩 있습니다. 그래서 $2$와 $3$에게도 $\frac{1}{6}$씩을 줍니다.

(4)에서 표가 $3$인 사람과 $2$인 사람은 섀플리 값이 같습니다. $2$와 $3$ 가운데 하나를 다른 하나로 바꾸어도 모임의 값이 바뀌는 일이 없기 때문입니다. 이 게임이 보는 것은 표의 수가 아니라 표의 합이 $6$ 이상인 모임이 무엇인가입니다.

## 증명

:::idea
게임을 값이 $0$이나 $1$인 간단한 게임들의 일차결합으로 쓰고, 간단한 게임의 섀플리 값은 [[shapley-value-axioms|네 조건]] (E), (S), (Z)로 읽는다. (2)와 (4)에서는 만장일치 게임으로 펼친다. 코어는 부등식 몇 개로 바로 구한다.
:::

:::hint
(1)에서 $T$에 번호가 $k$ 이상인 사람이 있으면 $1$, 없으면 $0$인 게임을 $h_k$라 하세요. $w$를 $h_1, \dots, h_N$으로 어떻게 씁니까?
:::

:::hint
(4)에서 표의 합이 $6$ 이상인 모임은 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3, 4\}$ 가운데 하나를 포함하는 모임입니다. 이것을 만장일치 게임으로 쓰세요.
:::

:::proof
공집합이 아닌 모임 $R$의 만장일치 게임 $\mathbf{u}_R$는 [[shapley-value-axioms|섀플리 값의 공리]]의 것이고, (E), (S), (Z)는 그 항목의 조건이다. 그 항목의 (1)에 의해 섀플리 값은 이 조건을 만족한다.

**(1).** $k \in I$에 대하여, 모임 $T$에 $k$ 이상인 원소가 있으면 $h_k(T) = 1$, 없으면 $h_k(T) = 0$이라 하자. $h_k(\emptyset) = 0$이므로 $h_k$는 협조 게임이다. 모든 모임 $T$에서
$$
w(T) = \sum_{k=1}^{N} (c_k - c_{k-1})\, h_k(T) \quad (*)
$$
이다. $T = \emptyset$이면 두 쪽이 모두 $0$이다. $T \ne \emptyset$이고 $T$의 가장 큰 원소가 $j$이면 $c_i$가 $i$에 따라 줄지 않으므로 $w(T) = c_j$이고, $h_k(T) = 1$인 것은 정확히 $k \le j$일 때이므로 오른쪽은 $c_j - c_0 = c_j$이다.

*(i)* $k \in I$라 하자. $i < k$이면 모든 $T$에서 $h_k(T \cup \{i\}) = h_k(T)$이므로 (Z)에 의해 $\operatorname{Shv}_i(h_k) = 0$이다. $i, j \ge k$이고 $i \ne j$이면 모든 $T \subseteq I - \{i, j\}$에서 $h_k(T \cup \{i\}) = 1 = h_k(T \cup \{j\})$이므로 (S)에 의해 $\operatorname{Shv}_i(h_k) = \operatorname{Shv}_j(h_k)$이다. $k$ 이상인 사람은 $N - k + 1$명이고 $h_k(I) = 1$이므로, (E)에 의해 $i \ge k$이면 $\operatorname{Shv}_i(h_k) = \frac{1}{N - k + 1}$이다. $(*)$에 [[shapley-value|섀플리 값]]의 (3)을 되풀이해 쓰면
$$
\begin{aligned}
&\operatorname{Shv}_i(w) \\
&\quad = \sum_{k=1}^{N} (c_k - c_{k-1}) \operatorname{Shv}_i(h_k)
\end{aligned}
$$
이고, $k > i$인 항은 $0$이므로 적힌 식이 된다.

*(ii)* $x(I) = w(I) = c_N$은 (E)이다. 값이 $-h_k(T)$인 협조 게임 $-h_k$가 [[convex-coalitional-game|볼록하다]]는 것을 그 항목의 (1)의 (c)로 보인다. $i \ne j$이고 $T \subseteq I - \{i, j\}$라 하자. 보일 것은
$$
\begin{aligned}
&h_k(T \cup \{i, j\}) + h_k(T) \\
&\quad \le h_k(T \cup \{i\}) + h_k(T \cup \{j\})
\end{aligned}
$$
이다. $h_k(T) = 1$이면 두 쪽이 모두 $2$이다. $h_k(T) = 0$이면, $i$와 $j$가 모두 $k$보다 작을 때 두 쪽이 모두 $0$이고, 아니면 왼쪽은 $1$, 오른쪽은 $1$ 이상이다.

$c_k - c_{k-1} \ge 0$이므로 $(*)$와 볼록한 협조 게임의 (5)의 (ii)를 되풀이해 쓰면 $-w$도 볼록하다. 값이 모두 $0$인 게임이 볼록하므로 거기서 시작하면 된다. 섀플리 값의 (4)와 (3)에 의해 $-x = \operatorname{Shv}(-w) \in \operatorname{Core}(-w)$이다. 따라서 모든 모임 $T$에서 $-x(T) \ge -w(T)$, 곧 $x(T) \le w(T)$이다.

*(iii)* $x \in \operatorname{Core}(w)$라 하자. 모든 $i$에서 $x_i \ge w(\{i\}) = c_i$이고 $x(I) = c_N$이므로 $c_1 + \cdots + c_{N-1} \le 0$이다. $c_i$는 모두 $0$ 이상이므로 $c_1 = \cdots = c_{N-1} = 0$이다. 이때 $i < N$에서 $x_i \ge 0$, $x_N \ge c_N$이고 합이 $c_N$이므로 모든 부등식이 등식이다. 곧 $x$는 적힌 벡터이다.

거꾸로 $c_{N-1} = 0$이면 $c_1 = \cdots = c_{N-1} = 0$이므로, $w(T)$는 $N \in T$이면 $c_N$, 아니면 $0$이다. $N$번째 성분이 $c_N$이고 나머지가 $0$인 $x$에서 $x(T) = w(T)$가 모든 모임 $T$에서 성립하므로 $x \in \operatorname{Core}(w)$이다.

**(2).** $w(T) = 1$인 모임은 $\{1, 2\}$, $\{1, 3\}$, $I$뿐이고, 이 가운데 서로소인 둘은 없다. 그래서 서로소인 $T$, $T'$에서 $w(T) + w(T')$은 $0$이거나 $1$이고, $1$이면 둘 가운데 하나가 이 세 모임의 하나이므로 그것을 포함하는 $T \cup T'$의 값도 $1$이다. $w(\emptyset) = 0$이고 값이 음수가 아니므로 $w$는 초가법인 협조 게임이다.

모든 모임에서 $w = \mathbf{u}_{\{1, 2\}} + \mathbf{u}_{\{1, 3\}} - \mathbf{u}_I$이다. $\{1, 2\}$와 $\{1, 3\}$에서는 두 쪽이 $1$, $I$에서는 오른쪽이 $1 + 1 - 1 = 1$, 나머지 모임에서는 모두 $0$이다. 섀플리 값의 공리의 (2)의 (ii)에 의해 사람 $1$의 성분은 $\frac{1}{2} + \frac{1}{2} - \frac{1}{3} = \frac{2}{3}$이고, 사람 $2$와 $3$의 성분은 $\frac{1}{2} - \frac{1}{3} = \frac{1}{6}$이다.

$x \in \operatorname{Core}(w)$이면 $x_1 + x_2 + x_3 = 1$, $x_1 + x_2 \ge 1$, $x_1 + x_3 \ge 1$이므로 $x_3 \le 0$, $x_2 \le 0$이다. $x_2 \ge w(\{2\}) = 0$이고 $x_3 \ge 0$이므로 $x = (1, 0, 0)$이다. 거꾸로 $x = (1, 0, 0)$이면 $x(T)$는 $1 \in T$일 때 $1$, 아닐 때 $0$이므로 모든 $T$에서 $x(T) \ge w(T)$이고 $x(I) = 1 = w(I)$이다.

**(3).** $i \ne j$이고 $T \subseteq I - \{i, j\}$이면 $|T \cup \{i\}| = |T \cup \{j\}|$이므로 두 모임의 값이 같다. (S)에 의해 세 성분이 모두 같고 (E)에 의해 합이 $1$이다.

**(4).** 표의 합은 $\{1, 2\}$에서 $7$, $\{1, 3\}$에서 $6$, $\{2, 3, 4\}$에서 $6$이고, $\{1, 4\}$와 $\{2, 3\}$에서 $5$, $\{2, 4\}$에서 $4$, $\{3, 4\}$에서 $3$이며, 한 사람의 표는 많아야 $4$이다. $1$이 든 세 사람 모임은 $\{1, 2\}$나 $\{1, 3\}$을 포함한다. 그러므로 $w(T) = 1$인 것은 정확히 $T$가 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3, 4\}$ 가운데 적어도 하나를 포함할 때이다. 표의 합은 모두 $10$이고 $6 + 6 > 10$이므로 값이 $1$인 두 모임은 서로소가 아니다. 모임을 키우면 표의 합이 줄지 않으므로 (2)에서와 같이 $w$는 초가법이다.

모든 모임에서
$$
\begin{aligned}
w = {}&\mathbf{u}_{\{1, 2\}} + \mathbf{u}_{\{1, 3\}} + \mathbf{u}_{\{2, 3, 4\}} \\
&- \mathbf{u}_{\{1, 2, 3\}} - \mathbf{u}_I
\end{aligned}
$$
임을 보인다. $T$가 앞의 세 모임을 하나도 포함하지 않으면 두 쪽이 모두 $0$이다. 하나만 포함하면 $T$는 $\{1, 2, 3\}$도 $I$도 포함하지 않으므로 두 쪽이 $1$이다. 둘 이상을 포함하면, $\{1, 2\}$와 $\{1, 3\}$을 포함할 때 $T$는 $\{1, 2, 3\}$이거나 $I$이고, $\{2, 3, 4\}$와 $1$이 든 모임을 포함할 때 $T = I$이다. $T = \{1, 2, 3\}$이면 오른쪽은 $1 + 1 + 0 - 1 - 0 = 1$이고 $T = I$이면 $1 + 1 + 1 - 1 - 1 = 1$이다.

섀플리 값의 공리의 (2)의 (ii)에 의해 사람 $1$의 성분은 $\frac{1}{2} + \frac{1}{2} - \frac{1}{3} - \frac{1}{4} = \frac{5}{12}$, 사람 $2$와 $3$의 성분은 $\frac{1}{2} + \frac{1}{3} - \frac{1}{3} - \frac{1}{4} = \frac{1}{4}$, 사람 $4$의 성분은 $\frac{1}{3} - \frac{1}{4} = \frac{1}{12}$이다.

$x \in \operatorname{Core}(w)$라 하자. 모든 $i$에서 $x_i \ge w(\{i\}) = 0$이고 $x(I) = 1$이다. $x_1 + x_2 \ge 1$이므로 $x_3 = x_4 = 0$이고, $x_1 + x_3 \ge 1$이므로 $x_2 = 0$이다. 그러면 $x(\{2, 3, 4\}) = 0 < 1 = w(\{2, 3, 4\})$이 되어 모순이다. 따라서 코어는 비어 있다. 마지막으로 $\frac{1}{4} \ne \frac{3}{10}$이므로 섀플리 값은 표의 비와 다르고, 두 벡터의 성분의 합은 모두 $1$이므로 비례하지도 않는다.
:::

## 예시와 반례

:::example[요금이 3, 9, 24인 세 사람]
(1)에서 $N = 3$, $c_1 = 3$, $c_2 = 9$, $c_3 = 24$이면 토막은 $3$, $6$, $15$이고 차례로 세 사람, 두 사람, 한 사람이 씁니다. 섀플리 값은
$$
\begin{aligned}
\operatorname{Shv}_1(w) &= \frac{3}{3} = 1, \\
\operatorname{Shv}_2(w) &= 1 + \frac{6}{2} = 4, \\
\operatorname{Shv}_3(w) &= 4 + \frac{15}{1} = 19
\end{aligned}
$$
이고 합은 $24$입니다. 사람 $1$과 $2$가 내는 합 $5$는 둘이서 치를 비용 $9$보다 작습니다.
:::

:::example[비용이 모두 같을 때]
(1)에서 $c_1 = \cdots = c_N = c$이면 첫 토막만 $0$이 아닐 수 있고, 섀플리 값의 성분은 모두 $\frac{c}{N}$입니다. $N = 1$이면 $\operatorname{Shv}_1(w) = c_1$입니다.
:::

:::counterexample[비용 게임을 값으로 읽은 코어]
요금이 $3, 9, 24$인 게임에서 $c_2 = 9 \ne 0$이므로 (1)의 (iii)에 의해 코어는 비어 있습니다. 한 사람씩의 값의 합 $3 + 9 + 24 = 36$이 전체의 값 $24$보다 크기 때문입니다. 비용을 나누는 문제로 읽으려면 $-w$의 코어를 보아야 하고, (ii)의 증명은 $-\operatorname{Shv}(w)$가 그 원소임을 보입니다.
:::

:::counterexample[오른짝이 하나뿐일 때]
(2)에서 섀플리 값이 코어 밖에 있는 것은 오른짝이 둘이기 때문입니다. $N = 2$이고 $w(\{1\}) = w(\{2\}) = 0$, $w(I) = 1$이면 섀플리 값은 $\bigl(\frac{1}{2}, \frac{1}{2}\bigr)$이고, 코어는 $x_1 + x_2 = 1$이고 $x_1, x_2 \ge 0$인 벡터 전체이므로 섀플리 값이 코어에 듭니다.
:::

## 확인 질문

:::check[(4)에서 표를 $3$, $2$, $2$, $1$로 바꾸고 기준을 $5$로 바꾸면 게임이 달라집니까?]
달라지지 않습니다. 표의 합은 $\{1, 2\}$와 $\{1, 3\}$, $\{2, 3, 4\}$에서 $5$이고, $\{1, 4\}$와 $\{2, 3\}$에서 $4$, $\{2, 4\}$와 $\{3, 4\}$에서 $3$, 한 사람은 많아야 $3$입니다. 값이 $1$인 모임이 (4)와 똑같으므로 $w$가 같은 함수이고, 섀플리 값도 코어도 같습니다. 서로 다른 표의 배분이 같은 협조 게임을 줄 수 있습니다.
:::

:::check[(2)의 섀플리 값이 코어에 들지 않는다는 것을 모임 하나로 보일 수 있습니까?]
있습니다. $x = \operatorname{Shv}(w)$이면 $x(\{1, 2\}) = \frac{2}{3} + \frac{1}{6} = \frac{5}{6} < 1 = w(\{1, 2\})$입니다. $\{1, 3\}$도 마찬가지입니다. (2)의 게임은 볼록하지 않습니다. $T = \{1, 2\}$, $T' = \{1, 3\}$이면 $w(T) + w(T') = 2$이고 $w(T \cup T') + w(T \cap T') = 1 + 0$이기 때문입니다.
:::
