---
title: 작은 비트 설계
title_en: Small Witt Design
aliases: ["S(5, 6, 12)", small Witt design, "Steiner system S(5, 6, 12)", 점이 열두 개인 비트 설계]
kind: theorem
field: combinatorics
msc: ["05B05", "51E20"]
level: undergrad
summary: 원소가 세 개인 체 위의 사영평면에서 점 하나를 빼면 열두 점이 남는다. 이 점들 위에 직선으로 세 종류의 여섯 점 집합 132개를 만들면, 어느 다섯 점을 골라도 그것을 담은 집합이 정확히 하나인 슈타이너계 S(5, 6, 12)가 된다.
requires: [set, subset, set-operations, finite-set, number-of-elements-is-unique, disjoint-union-count, sum-over-a-finite-set, double-counting, binomial-coefficient, number-of-subsets-of-given-size, integers-modulo-n, field, finite-integral-domain-is-a-field, vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, projective-plane-over-a-field, lines-in-the-projective-plane, finite-projective-plane, block-design, t-design, steiner-triple-system, arc-in-a-projective-plane]
proof: full
sources:
  - ref: havlicek-lenz-small-witt-design
    loc: "2절 Construction 과 Theorem 1, p.2–5. 이름은 1절, p.1–2"
    checked: original
    note: "블록의 세 종류와 그 개수 36, 42, 54, 그리고 다섯 점을 담은 블록이 적어도 하나라는 것에서 정확히 하나라는 것을 개수로 얻는 마지막 단계가 같다. 출처는 평면의 여섯 점 집합 1716개를 네 종류로 나누고, 다섯 점에 뺀 점을 더한 집합이 어느 종류인지로 경우를 나눈다. 이 항목은 다섯 점 가운데 몇 점이 한 직선 위에 있는지로 나누어 그 분류를 쓰지 않는다. 출처 p.4 는 AP 와 BQ 의 교점 X 가 직선 CR 위에 있다고 적고 그 까닭은 적지 않으며, 이 항목은 대각점 셋이 한 직선 위에 있지 않다는 것에서 증명한다. 출처 p.4 는 첫째 종류와 둘째 종류의 블록이 여집합으로 서로 바뀐다고 적지만 개수가 36과 42로 다르다. 뺀 점을 지나는 두 직선으로 만든 둘째 종류의 블록 6개는 여집합도 둘째 종류이다. (5)는 블록의 여집합이 블록이라는 것을 종류와 관계없이 개수로 얻는다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.1절 Example 1.7, p.9. 1.3.3절 Example 1.13, p.14; 1.3.4절 Example 1.15, p.17"
    checked: original
    note: "Example 1.7 은 위수 3 인 아핀평면의 2-(9, 3, 1) 설계를 3-(10, 4, 1), 4-(11, 5, 1), 5-(12, 6, 1) 로 차례로 늘린다고 적는다. '점을 빼면 나오는 설계'의 세 설계를 거꾸로 따라간 것이다. Example 1.13 과 1.15 는 5-(12, 6, 1) 설계를 원소가 셋인 체 위의 확장 골레이 부호에서 해밍 무게 6 인 부호어의 받침으로 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F = \mathbb{Z}_3$이라 하자. $F$ 위의 사영평면 $\mathbb{P}^2(F)$는 [[projective-plane-over-a-field|체 위의 사영평면]], 직선과 직선 $PQ$는 [[lines-in-the-projective-plane|사영평면의 직선]]의 것이다. 그 (9)와 [[finite-projective-plane|유한 사영평면]]에 의해 점은 $13$개, 직선은 $13$개이고, 직선마다 점이 $4$개, 점마다 그 점을 지나는 직선이 $4$개이며, 서로 다른 두 직선은 정확히 한 점에서 만난다. 슈타이너계 $S(t, k, v)$는 [[t-design|t-설계]]의 것이다.

$U \in \mathbb{P}^2(F)$를 하나 잡고 $W = \mathbb{P}^2(F) - \{U\}$라 하자. $|W| = 12$이다.

**세 종류의 블록.**

- (가) $a$, $b$가 $U$를 지나지 않는 서로 다른 두 직선일 때 $(a \cup b) - (a \cap b)$
- (나) $a$, $b$가 서로 다른 두 직선이고 적어도 하나가 $U$를 지날 때 $(a \cup b) - \{U\}$
- (다) $a$, $b$가 $U$를 지나는 서로 다른 두 직선이고, $p$, $q$가 $a - \{U\}$의 서로 다른 두 점, $x$, $y$가 $b - \{U\}$의 서로 다른 두 점일 때 $\{p, q, x, y, d, d'\}$. 여기서 $d$는 직선 $px$와 $qy$의 교점, $d'$은 직선 $py$와 $qx$의 교점이다.

이 세 종류의 $W$의 부분집합 전체의 집합을 $\mathcal{W}$라 하자. 다음이 성립한다.

1. (대각점) $k$가 $1 + 1 \ne 0$인 체이고, $p$, $q$, $x$, $y$가 $\mathbb{P}^2(k)$의 서로 다른 네 점으로서 그 가운데 서로 다른 어느 세 점도 한 직선 위에 있지 않다고 하자. 그러면 세 점
   $$
   pq \cap xy, \quad px \cap qy, \quad py \cap qx
   $$
   는 한 직선 위에 있지 않다. 여기서 $pq \cap xy$는 두 직선의 교점을 뜻한다.
2. (블록의 개수) (가), (나), (다)의 블록은 모두 $W$의 부분집합이고 원소가 $6$개이다. (가)는 $36$개, (나)는 $42$개, (다)는 $54$개이고, 이 $132$개는 서로 다르다.
3. (슈타이너계) $(W, \mathcal{W})$는 $S(5, 6, 12)$이다. 이것을 **작은 비트 설계**(small Witt design)라 한다.
4. (몇 점을 담은 블록) $0 \le s \le 5$일 때, 원소가 $s$개인 $W$의 부분집합을 포함하는 블록의 개수 $\lambda_s$는 어느 부분집합에서나 다음과 같다.
   $$
   \begin{array}{c|c}
   s & \lambda_s \\ \hline
   0 & 132 \\
   1 & 66 \\
   2 & 30 \\
   3 & 12 \\
   4 & 4 \\
   5 & 1
   \end{array}
   $$
5. (블록끼리의 만남) $L \in \mathcal{W}$이고 $n_i$가 $|L \cap M| = i$인 $M \in \mathcal{W}$의 개수이면 다음과 같다. $n_6 = 1$은 $M = L$이다.
   $$
   \begin{array}{c|c}
   i & n_i \\ \hline
   0 & 1 \\
   1 & 0 \\
   2 & 45 \\
   3 & 40 \\
   4 & 45 \\
   5 & 0 \\
   6 & 1
   \end{array}
   $$
   따라서 $W - L \in \mathcal{W}$이다.
:::

:::english
Let $F = \mathbb{Z}_3$. The projective plane $\mathbb{P}^2(F)$ over $F$, its lines, and the line $PQ$ through two points are those of the respective items. By (9) of the item on lines and the item on finite projective planes, there are $13$ points and $13$ lines, every line has $4$ points, every point lies on $4$ lines, and two distinct lines meet in exactly one point. Steiner systems $S(t, k, v)$ are those of the item on $t$-designs.

Fix $U \in \mathbb{P}^2(F)$ and let $W = \mathbb{P}^2(F) - \{U\}$, so that $|W| = 12$.

**Three kinds of blocks.**

- (a) $(a \cup b) - (a \cap b)$ for two distinct lines $a$, $b$ not passing through $U$
- (b) $(a \cup b) - \{U\}$ for two distinct lines $a$, $b$ at least one of which passes through $U$
- (c) $\{p, q, x, y, d, d'\}$ for two distinct lines $a$, $b$ through $U$, two distinct points $p$, $q$ of $a - \{U\}$ and two distinct points $x$, $y$ of $b - \{U\}$, where $d$ is the intersection of the lines $px$ and $qy$ and $d'$ is the intersection of the lines $py$ and $qx$

Let $\mathcal{W}$ be the set of all subsets of $W$ of these three kinds. The following hold.

1. (Diagonal points) Let $k$ be a field with $1 + 1 \ne 0$, and let $p$, $q$, $x$, $y$ be four distinct points of $\mathbb{P}^2(k)$ no three of which lie on a line. Then the three points
   $$
   pq \cap xy, \quad px \cap qy, \quad py \cap qx
   $$
   do not lie on a line. Here $pq \cap xy$ denotes the intersection point of the two lines.
2. (Number of blocks) All blocks of kinds (a), (b), (c) are subsets of $W$ with $6$ elements. There are $36$ of kind (a), $42$ of kind (b) and $54$ of kind (c), and these $132$ blocks are distinct.
3. (Steiner system) $(W, \mathcal{W})$ is an $S(5, 6, 12)$. It is called the **small Witt design**.
4. (Blocks containing given points) For $0 \le s \le 5$, the number $\lambda_s$ of blocks containing a subset of $W$ with $s$ elements is the same for all such subsets, as follows.
   $$
   \begin{array}{c|c}
   s & \lambda_s \\ \hline
   0 & 132 \\
   1 & 66 \\
   2 & 30 \\
   3 & 12 \\
   4 & 4 \\
   5 & 1
   \end{array}
   $$
5. (Intersections of blocks) Let $L \in \mathcal{W}$ and let $n_i$ be the number of $M \in \mathcal{W}$ with $|L \cap M| = i$. Then the numbers are as follows, where $n_6 = 1$ counts $M = L$.
   $$
   \begin{array}{c|c}
   i & n_i \\ \hline
   0 & 1 \\
   1 & 0 \\
   2 & 45 \\
   3 & 40 \\
   4 & 45 \\
   5 & 0 \\
   6 & 1
   \end{array}
   $$
   Hence $W - L \in \mathcal{W}$.
:::

## 직관

열두 명이 여섯 명씩 두 편으로 나뉘어 경기를 한다고 합시다. 아무 다섯 명을 짚어도 그 다섯이 한편인 편성이 목록에 꼭 하나 있게 하려고 합니다. 그 목록이 작은 비트 설계이고, (5)에 따르면 어느 편의 상대편도 저절로 목록에 들어 있습니다.

열두 명은 점 열세 개인 사영평면에서 한 점 $U$를 뺀 자리에 앉습니다. 다섯 점이 주어지면 직선을 보고 블록을 찾습니다. 점 열세 개인 평면에서 다섯 점을 고르면 그 가운데 셋은 반드시 한 직선 위에 있습니다. 그 직선을 $a$, 남은 두 점을 잇는 직선을 $b$라 하면 다섯 점은 모두 $a \cup b$ 위에 있습니다. $a \cup b$는 일곱 점이므로 한 점을 버려야 합니다. $U$가 그 안에 있으면 $U$를 버리고, 없으면 두 직선의 교점을 버립니다.

곤란한 것은 버리려는 교점이 주어진 다섯 점에 들어 있을 때입니다. 그때 다섯 점은 두 직선의 교점과 각 직선의 두 점으로 된 나비 모양입니다. 나비의 날개 끝 네 점은 사각형을 이루고, 이 사각형의 대각점이 (다)의 블록을 줍니다.

마지막은 [[steiner-triple-system|슈타이너 삼중계]]의 판정과 같은 셈입니다. 다섯 점마다 블록이 적어도 하나 있고 블록이 $132$개뿐이면, 남는 자리가 없어 꼭 하나씩입니다.

## 증명

:::idea
다섯 점마다 그것을 담은 블록이 있다는 것을 직선으로 보이고, 블록의 개수를 세어 정확히 하나라는 것을 얻는다.
:::

:::hint
$\mathbb{P}^2(\mathbb{Z}_3)$에는 어느 세 점도 한 직선 위에 있지 않은 다섯 점이 있습니까?
:::

:::hint
다섯 점이 $a$ 위의 $X, p, q$와 $b$ 위의 $X, x, y$이고 $U$가 두 직선 밖에 있다고 합시다. 직선 $pU$와 $qU$는 $b$와 어디에서 만납니까?
:::

:::hint
한 직선의 점은 넷입니다. 직선 $px$ 위의 세 점 $p$, $x$, $px \cap qy$를 알면 남은 한 점은 무엇입니까? (1)을 써 보십시오.
:::

:::proof
**(1).** $p$, $q$, $x$의 대표 $u_1, u_2, u_3 \in k^3$을 잡자. 세 점은 한 직선 위에 있지 않으므로 사영평면의 직선의 (5)의 (i)에 의해 $u_1, u_2, u_3$은 일차독립이고 $k^3$의 기저이다. $y$의 대표를 $c_1u_1 + c_2u_2 + c_3u_3$으로 쓰면, $c_1 = 0$일 때 $y$는 직선 $qx$ 위에 있게 되므로 $c_1 \ne 0$이고, 같은 까닭으로 $c_2 \ne 0$, $c_3 \ne 0$이다. $u_i$를 $c_iu_i$로 바꾸어 $y = [u_1 + u_2 + u_3]$이라 해도 된다. 이때
$$
\begin{aligned}
pq \cap xy &= [u_1 + u_2], \\
px \cap qy &= [u_1 + u_3], \\
py \cap qx &= [u_2 + u_3]
\end{aligned}
$$
이다. 예컨대 $u_1 + u_2 = (u_1 + u_2 + u_3) - u_3$이므로 $[u_1 + u_2]$는 $pq$와 $xy$ 위에 있고, 두 직선은 서로 다르므로 교점은 하나이다. 이 세 점이 한 직선 위에 있다면 $\alpha(u_1 + u_2) + \beta(u_1 + u_3) + \gamma(u_2 + u_3) = 0$인, 모두 $0$은 아닌 $\alpha, \beta, \gamma \in k$가 있다. 일차독립이므로 $\alpha + \beta = \alpha + \gamma = \beta + \gamma = 0$이고, $\beta = \gamma = -\alpha$에서 $(1 + 1)\alpha = 0$이다. $1 + 1 \ne 0$이므로 $\alpha = \beta = \gamma = 0$이 되어 어긋난다.

**블록의 크기.** 서로 다른 두 직선 $a$, $b$에서 $|a \cup b| = 4 + 4 - 1 = 7$이다. (가)와 (나)는 여기에서 한 점을 뺀 것이므로 원소가 $6$개이고, $U$를 담지 않는다.

(다)를 보자. $p$, $q$, $x$, $y$ 가운데 서로 다른 세 점이 한 직선 위에 있다면, 그 셋에는 $a$ 위의 두 점이나 $b$ 위의 두 점이 있으므로 그 직선은 $a$이거나 $b$이고, $a \cap b = \{U\}$에 어긋난다. 따라서 네 점은 어느 셋도 한 직선 위에 있지 않다. 이것을 (ㄱ)이라 하자. 직선 $px$는 $a$와 $p$에서만, $b$와 $x$에서만 만난다. $d$가 $a \cup b$ 위에 있다면 $d$는 $p$이거나 $x$이고, $d$는 $qy$ 위에도 있으므로 (ㄱ)에 어긋난다. 같은 까닭으로 $d'$도 $a \cup b$ 위에 있지 않다. $d = d'$이면 이 점은 $px$와 $py$의 교점 $p$가 되어 어긋난다. 그러므로 여섯 점은 서로 다르고 $U$와도 다르다.

**개수의 상한.** 블록을 만드는 자료의 개수를 세자. $U$를 지나는 직선은 $4$개, 지나지 않는 직선은 $9$개이다.

- (가)의 $\{a, b\}$는 $C(9, 2) = 36$개이다.
- (나)의 $\{a, b\}$는 $U$를 둘 다 지나는 것이 $C(4, 2) = 6$개, 하나만 지나는 것이 $4 \cdot 9 = 36$개로 모두 $42$개이다.
- (다)에서 $\{a, b\}$는 $6$개이고 $\{p, q\}$와 $\{x, y\}$는 저마다 $C(3, 2) = 3$개이므로 $6 \cdot 3 \cdot 3 = 54$개이다. $p$와 $q$를 맞바꾸거나 $x$와 $y$를 맞바꾸면 $d$와 $d'$이 맞바뀔 뿐이고, $a$와 $b$의 역할을 맞바꾸어도 $d$, $d'$은 그대로이므로 블록은 이 자료로 정해진다.

자료 전체의 유한집합을 $T$라 하면 $|T| = 132$이고, $T$로 첨수가 붙은 블록의 족 $(B_t)_{t \in T}$를 얻는다.

**다섯 점을 담은 블록이 있다.** $M \subseteq W$이고 $|M| = 5$라 하자. [[arc-in-a-projective-plane|사영평면의 아크]]의 (3)에 의해 위수 $3$인 평면의 아크는 점이 $4$개 이하이므로, $M$의 점 셋 이상을 지나는 직선 $a$가 있다.

*경우 1.* $|a \cap M| = 4$이면 $a \subseteq M$이고 $U \notin a$이다. 남은 한 점을 $x$라 하고 $b$를 직선 $xU$라 하자. $M \subseteq (a \cup b) - \{U\}$이고 이것은 (나)의 블록이다.

*경우 2.* $|a \cap M| = 3$이라 하고, 남은 두 점을 $x$, $y$, $b$를 직선 $xy$, $a$와 $b$의 교점을 $X$라 하자. $x \notin a$이므로 $a \ne b$이고 $M \subseteq a \cup b$이다.

- $U \in a \cup b$이면 $M$은 (나)의 블록 $(a \cup b) - \{U\}$에 포함된다.
- $U \notin a \cup b$이고 $X \notin M$이면 $M$은 (가)의 블록 $(a \cup b) - \{X\}$에 포함된다.
- $U \notin a \cup b$이고 $X \in M$이라 하자. $a \cap M = \{X, p, q\}$로 쓰면 $M = \{X, p, q, x, y\}$이고, 이 다섯 점은 서로 다르다. $p, q$는 $b$ 위에, $x, y$는 $a$ 위에 있지 않으므로, 앞에서 $U$ 대신 $X$로 (ㄱ)과 같은 말을 할 수 있다. 곧 $p$, $q$, $x$, $y$는 어느 셋도 한 직선 위에 있지 않다.

  직선 $pU$와 $qU$는 $a$가 아니므로 $a$와 $p$, $q$에서만 만나고, 따라서 $X$를 지나지 않는다. 둘은 서로 다르고($p$, $q$, $U$가 한 직선 위에 있지 않다) $U$에서 만나므로 $b$와 서로 다른 두 점에서 만난다. 이 두 점은 $b - \{X\} = \{x, y, y'\}$에 든다. $y'$은 $b$의 남은 한 점이다. 그러므로 두 점 가운데 적어도 하나는 $x$이거나 $y$이다. $p$와 $q$, $x$와 $y$의 이름을 바꾸어 $x$가 직선 $pU$ 위에 있다고 해도 된다. 곧 $U$는 직선 $px$ 위에 있다. $d = px \cap qy$, $d' = py \cap qx$라 하자.

  *$U$가 직선 $qy$ 위에 있으면* $U = d$이다. $U$를 지나는 두 직선 $px$, $qy$와 그 위의 점 $p, x$ 그리고 $q, y$로 (다)의 블록을 만들면, 더하는 두 점은 $pq \cap xy = X$와 $py \cap xq = d'$이다. 이 블록 $\{p, x, q, y, X, d'\}$은 $M$을 포함한다.

  *$U$가 직선 $qy$ 위에 있지 않으면* $U \ne d$이다. 또 $U \notin a \cup b$이므로 $U \ne p$, $U \ne x$이다. 어느 셋도 한 직선 위에 있지 않으므로 $d \ne p$, $d \ne x$이고, 직선 $px$의 네 점은 $p$, $x$, $d$, $U$이다. $d' \notin a \cup b$인 것은 앞에서 $U$ 자리에 $X$를 넣은 것이다. $U \notin a \cup b$이므로 $X \ne U$이다. $d' = U$이면 $U$는 직선 $px$와 $py$ 위에 함께 있고, 두 직선은 서로 다르며 $p$에서 만나므로 $U = p$가 되어 어긋난다. 따라서 $d' \ne U$이다. 직선 $Xd'$은 $a$도 $b$도 아니므로 $p$와 $x$를 지나지 않고, (1)에 의해 $d$를 지나지 않는다. $\mathbb{Z}_3$에서는 $1 + 1 \ne 0$이다. 직선 $Xd'$과 $px$는 한 점에서 만나므로 그 점은 $U$이다. 이제 $U$를 지나는 서로 다른 두 직선 $px$, $Xd'$과 그 위의 점 $p, x$ 그리고 $X, d'$으로 (다)의 블록을 만들자. $p$, $X$, $q$는 $a$ 위에, $x$, $d'$, $q$는 한 직선 위에 있으므로 $pX \cap xd' = q$이다. $p$, $d'$, $y$는 한 직선 위에, $x$, $X$, $y$는 $b$ 위에 있으므로 $pd' \cap xX = y$이다. 이 블록 $\{p, x, X, d', q, y\}$는 $M$을 포함한다.

**(2)와 (3).** $W$의 부분집합 $M$으로서 $|M| = 5$인 것 전체의 집합은 원소가 $C(12, 5) = 792$개이다. $M \subseteq B_t$인 $t \in T$의 개수를 $r(M)$이라 하자. 블록마다 원소가 $5$개인 부분집합이 $6$개이므로 [[double-counting|두 가지로 세기]]의 (3)에 의해
$$
\sum_{M} r(M) = 6 \cdot 132 = 792
$$
이다. 모든 $M$에서 $r(M) \ge 1$이고 $M$이 $792$개이므로 모든 $r(M)$은 $1$이다. $B_t = B_{t'}$이면 그 블록의 원소가 $5$개인 부분집합 $M$에서 $r(M) = 1$이므로 $t = t'$이다. 따라서 $132$개의 블록은 서로 다르고, $1 \le 5 \le 6 < 12$이므로 $(W, \mathcal{W})$는 $S(5, 6, 12)$이다.

**(4).** t-설계의 (2)에 의해 $\lambda_5 = 1$이고 $(6 - s)\lambda_s = (12 - s)\lambda_{s+1}$이다. 차례로 $\lambda_4 = \frac{8}{2} = 4$, $\lambda_3 = \frac{9}{3} \cdot 4 = 12$, $\lambda_2 = \frac{10}{4} \cdot 12 = 30$, $\lambda_1 = \frac{11}{5} \cdot 30 = 66$, $\lambda_0 = \frac{12}{6} \cdot 66 = 132$이다.

**(5).** $|L \cap M| = 6$인 것은 $M = L$뿐이고, t-설계의 (5)에 의해 $n_5 = 0$이다. $0 \le s \le 4$일 때 $A \subseteq L \cap M$이고 $|A| = s$인 쌍 $(A, M)$을 두 가지로 세면
$$
\sum_{i=s}^{6} C(i, s)\, n_i = C(6, s)\, \lambda_s
$$
이다. $s = 4, 3, 2, 1, 0$의 차례로
$$
\begin{aligned}
&n_4 + 15 = 15 \cdot 4, \\
&n_3 + 4n_4 + 20 = 20 \cdot 12, \\
&n_2 + 3n_3 + 6n_4 + 15 = 15 \cdot 30, \\
&n_1 + 2n_2 + 3n_3 + 4n_4 + 6 \\
&\quad = 6 \cdot 66, \\
&n_0 + n_1 + n_2 + n_3 + n_4 + 1 = 132
\end{aligned}
$$
이므로 $n_4 = 45$, $n_3 = 40$, $n_2 = 45$, $n_1 = 0$, $n_0 = 1$이다. $L$과 만나지 않는 블록이 하나 있고, 그것은 원소가 $6$개인 $W - L$의 부분집합이며 원소가 $6$개이므로 $W - L$이다.
:::

## 예시와 반례

:::example[좌표로 본 (다)의 블록]
$U = [1 : 1 : 0]$으로 잡고 $p = [1 : 0 : 0]$, $q = [0 : 1 : 0]$, $x = [0 : 0 : 1]$, $y = [1 : 1 : 1]$이라 합시다. 점의 좌표를 $[z_1 : z_2 : z_3]$으로 쓰면 직선 $pq$는 $z_3 = 0$, 직선 $xy$는 $z_1 = z_2$이고 둘은 $U$에서 만납니다. 직선 $px$는 $z_2 = 0$, $qy$는 $z_1 = z_3$이므로 $d = [1 : 0 : 1]$이고, $py$는 $z_2 = z_3$, $qx$는 $z_1 = 0$이므로 $d' = [0 : 1 : 1]$입니다. 블록은
$$
\begin{aligned}
\{&[1 : 0 : 0],\ [0 : 1 : 0],\ [0 : 0 : 1], \\
&[1 : 1 : 1],\ [1 : 0 : 1],\ [0 : 1 : 1]\}
\end{aligned}
$$
입니다. $U$, $d$, $d'$의 대표를 행으로 하는 행렬식은 $\mathbb{Z}_3$에서 $-2 = 1 \ne 0$이므로 세 대각점은 한 직선 위에 있지 않습니다.
:::

:::example[점을 빼면 나오는 설계]
[[t-design|t-설계]]의 (3)을 쓰면 한 점을 담은 블록 $66$개에서 $S(4, 5, 11)$을, 두 점을 담은 블록 $30$개에서 $S(3, 4, 10)$을 얻습니다. 세 점을 담은 블록 $12$개에서는 $S(2, 3, 9)$, 곧 위수 $9$인 [[steiner-triple-system|슈타이너 삼중계]]를 얻습니다.
:::

:::counterexample[원소가 둘인 체에서의 대각점]
(1)의 $1 + 1 \ne 0$은 뺄 수 없습니다. $k = \mathbb{Z}_2$이면 세 대각점의 대표 $u_1 + u_2$, $u_1 + u_3$, $u_2 + u_3$의 합이 $0$이므로 세 대각점은 한 직선 위에 있습니다. 점이 일곱 개인 평면에서 네 점을 어느 셋도 한 직선 위에 있지 않게 고르면, 남은 세 점이 직선입니다.
:::

:::counterexample[(가)와 (나)만으로는]
(다)의 블록을 빼면 블록은 $78$개이고 다섯 점의 집합을 많아야 $6 \cdot 78 = 468$개만 담습니다. 전체 $792$개에 모자랍니다. 나비 모양의 다섯 점은 (다)가 맡습니다.
:::

## 확인 질문

:::check[(다)의 블록에서 $U$의 역할은 무엇입니까?]
$p$, $q$, $x$, $y$가 이루는 사각형의 대각점 셋은 $pq \cap xy$, $px \cap qy$, $py \cap qx$이고, $U$는 첫째 것입니다. 블록은 사각형의 네 점에 나머지 두 대각점을 더한 것입니다.
:::

:::check[두 블록이 정확히 한 점에서 만날 수 있습니까?]
없습니다. (5)에서 $n_1 = 0$입니다. $|L \cap M| = 1$이면 $W - L$은 블록이고 $M$과 다섯 점에서 만나는데, $n_5 = 0$이므로 그럴 수 없다고 말해도 됩니다.
:::
