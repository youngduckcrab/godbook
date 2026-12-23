---
title: 일반 위치와 볼록 위치
title_en: General Position and Convex Position
aliases: [볼록 위치, 일반 위치, 볼록 다각형의 꼭짓점, convex position, general position]
kind: definition
field: combinatorics
msc: ["52C10", "52A10", "05D10"]
level: undergrad
summary: "평면의 유한집합이 일반 위치라는 것은 서로 다른 세 점이 한 직선 위에 놓이지 않는다는 것이고, 볼록 위치라는 것은 모든 점이 볼록 껍질의 극점이라는 것이다. 어느 점도 나머지 점들의 볼록 껍질에 들지 않는 것과 같다."
requires: [finite-set, number-of-elements-is-unique, image-of-finite-set, subset-of-finite-set, real-number-arithmetic, order-properties-of-reals, real-function-space, linear-map, half-space, convex-hull-of-a-set, extreme-point, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, number-of-subsets-of-given-size, binomial-coefficient]
sources:
  - ref: suk-erdos-szekeres-convex-polygon
    loc: "1 Introduction 과 각주 1, p.1; 2 Notation and tools, Lemma 2.1, p.2"
    checked: original
    note: "각주 1 이 일반 위치를 'No three of the points are on a line' 로, 본문이 볼록 위치를 볼록 n각형의 꼭짓점이라는 말로 설명한다. 이 항목은 볼록 위치를 볼록 껍질의 극점으로 정한다. (1)–(7)은 출처에 진술로 나오지 않는 바탕 사실이고 증명은 이 사이트가 썼다. Lemma 2.1 은 일반 위치에 있는 유한집합에서 원소가 넷인 부분집합이 모두 볼록 위치에 있으면 전체도 볼록 위치에 있다는 것이다. (3)의 볼록 위치에 관한 말과 방향이 거꾸로인 사실이고, 이 항목은 싣지 않는다."
  - ref: moshkovitz-shapira-erdos-szekeres
    loc: "1.1 Some historical background, p.2"
    checked: original
    note: "'points in the plane in general position' 과 'points in convex position' 이라는 말을 정의 없이 쓴다. 첫째 좌표가 모두 다른 점에 관한 정리에서 일반 위치의 점에 관한 진술이 나온다고 적고 그 사이의 단계는 적지 않는다. (6)과 (7)이 그 단계에 쓰이는 사실이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$는 [[real-function-space|실숫값 함수의 공간과 ℝⁿ]]의 것이고 $x \in \mathbb{R}^2$의 두 좌표를 $x_1$, $x_2$로 쓴다. 유한집합과 원소의 개수 $|P|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique]]의 것이다. 볼록 껍질 $\operatorname{conv} S$는 [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 것이고, 볼록집합 $K$의 극점 전체의 집합 $\operatorname{ext} K$는 [[extreme-point|볼록집합의 극점]]의 것이다. $\mathbb{R}^2$의 **직선**은 $\mathbb{R}^2$의 [[half-space|초평면]] $H(u, \beta) = \{x \in \mathbb{R}^2 : u_1x_1 + u_2x_2 = \beta\}$($u \ne 0_{\mathbb{R}^2}$)이다. 세 점이 **한 직선 위에 있다**는 것은 세 점을 모두 원소로 갖는 직선이 있다는 것이다.

$P$가 $\mathbb{R}^2$의 유한 부분집합이라 하자.

- $P$가 **일반 위치**(general position)에 있다는 것은 정확히 $P$의 서로 다른 어느 세 점도 한 직선 위에 있지 않다는 것이다.
- $P$가 **볼록 위치**(convex position)에 있다는 것은 정확히 $\operatorname{ext}(\operatorname{conv} P) = P$라는 것이다.

[[extreme-point|볼록집합의 극점]]의 (5)의 (i)에 의해 $\operatorname{ext}(\operatorname{conv} P) \subseteq P$는 언제나 성립하므로, 볼록 위치라는 것은 $P$의 모든 점이 $\operatorname{conv} P$의 극점이라는 것이다. $P = \emptyset$이어도 된다.

다음이 성립한다. 아래에서 $P$는 $\mathbb{R}^2$의 유한 부분집합이다.

1. (세 점과 직선) $a, b, c \in \mathbb{R}^2$이고 $a \ne b$라 하자. 다음 셋은 서로 같은 말이다.
   - (a) $a$, $b$, $c$는 한 직선 위에 있다.
   - (b) $(b_1 - a_1)(c_2 - a_2) = (b_2 - a_2)(c_1 - a_1)$이다.
   - (c) $c = (1 - t)a + tb$인 실수 $t$가 있다.
2. (나머지 점들의 볼록 껍질) $P$가 볼록 위치에 있는 것은 정확히 모든 $a \in P$에서 $a \notin \operatorname{conv}(P - \{a\})$일 때이다.
3. (부분집합) $Q \subseteq P$라 하자. $P$가 일반 위치에 있으면 $Q$도 일반 위치에 있고, $P$가 볼록 위치에 있으면 $Q$도 볼록 위치에 있다.
4. (작은 집합과 두 조건의 관계)
   - (i) $|P| \le 2$이면 $P$는 일반 위치에 있고 볼록 위치에 있다.
   - (ii) $P$가 볼록 위치에 있으면 $P$는 일반 위치에 있다.
   - (iii) $|P| = 3$이면, $P$가 볼록 위치에 있는 것은 정확히 일반 위치에 있을 때이다.
5. (포물선 위의 점) $P$의 모든 점이 $(u, u^2)$($u \in \mathbb{R}$)의 꼴이면 $P$는 볼록 위치에 있고 일반 위치에 있다. 따라서 $0$ 이상인 모든 정수 $N$에 대하여 볼록 위치에 있고 원소가 $N$개인 집합이 있다.
6. (단사인 선형사상과 평행이동) $T : \mathbb{R}^2 \to \mathbb{R}^2$가 단사인 [[linear-map|선형사상]]이고 $v \in \mathbb{R}^2$라 하자. $P' = \{Tx + v : x \in P\}$로 두면 $|P'| = |P|$이다. $P'$이 일반 위치에 있는 것은 정확히 $P$가 일반 위치에 있을 때이고, $P'$이 볼록 위치에 있는 것은 정확히 $P$가 볼록 위치에 있을 때이다.
7. (첫째 좌표를 다르게 만들기) 실수 $\tau$에 대하여 $T_\tau(x) = (x_1 + \tau x_2, x_2)$로 정한 $T_\tau : \mathbb{R}^2 \to \mathbb{R}^2$는 단사인 선형사상이다. $0 \le \tau \le C(|P|, 2)$인 정수 $\tau$ 가운데, $P$의 서로 다른 두 점 $p$, $q$에 대하여 $T_\tau(p)$와 $T_\tau(q)$의 첫째 좌표가 언제나 다른 것이 있다. 여기서 $C(n, k)$는 [[binomial-coefficient|이항계수]]이다.
:::

:::english
$\mathbb{R}^2$ is as in the entry on spaces of real-valued functions, and the two coordinates of $x \in \mathbb{R}^2$ are written $x_1$, $x_2$. Finite sets and the number of elements $|P|$ are as in the entries on finite sets and on the uniqueness of the number of elements. The convex hull $\operatorname{conv} S$ is as in the entry on convex hulls, and the set $\operatorname{ext} K$ of all extreme points of a convex set $K$ is as in the entry on extreme points. A **line** in $\mathbb{R}^2$ is a hyperplane $H(u, \beta) = \{x \in \mathbb{R}^2 : u_1x_1 + u_2x_2 = \beta\}$ ($u \ne 0_{\mathbb{R}^2}$) of $\mathbb{R}^2$. Three points **lie on a line** if there is a line having all three as elements.

Let $P$ be a finite subset of $\mathbb{R}^2$.

- $P$ is in **general position** exactly when no three distinct points of $P$ lie on a line.
- $P$ is in **convex position** exactly when $\operatorname{ext}(\operatorname{conv} P) = P$.

By (5)(i) of the entry on extreme points, $\operatorname{ext}(\operatorname{conv} P) \subseteq P$ always holds, so convex position means that every point of $P$ is an extreme point of $\operatorname{conv} P$. $P = \emptyset$ is allowed.

The following hold. Below, $P$ is a finite subset of $\mathbb{R}^2$.

1. (Three points and a line) Let $a, b, c \in \mathbb{R}^2$ and $a \ne b$. The following three are equivalent.
   - (a) $a$, $b$, $c$ lie on a line.
   - (b) $(b_1 - a_1)(c_2 - a_2) = (b_2 - a_2)(c_1 - a_1)$.
   - (c) There is a real number $t$ with $c = (1 - t)a + tb$.
2. (The hull of the other points) $P$ is in convex position exactly when $a \notin \operatorname{conv}(P - \{a\})$ for every $a \in P$.
3. (Subsets) Let $Q \subseteq P$. If $P$ is in general position, so is $Q$, and if $P$ is in convex position, so is $Q$.
4. (Small sets and the relation between the two conditions)
   - (i) If $|P| \le 2$, then $P$ is in general position and in convex position.
   - (ii) If $P$ is in convex position, then $P$ is in general position.
   - (iii) If $|P| = 3$, then $P$ is in convex position exactly when it is in general position.
5. (Points on a parabola) If every point of $P$ has the form $(u, u^2)$ ($u \in \mathbb{R}$), then $P$ is in convex position and in general position. Hence for every integer $N \ge 0$ there is a set in convex position with $N$ elements.
6. (Injective linear maps and translations) Let $T : \mathbb{R}^2 \to \mathbb{R}^2$ be an injective linear map and $v \in \mathbb{R}^2$. Put $P' = \{Tx + v : x \in P\}$. Then $|P'| = |P|$. $P'$ is in general position exactly when $P$ is, and $P'$ is in convex position exactly when $P$ is.
7. (Making the first coordinates distinct) For a real number $\tau$, the map $T_\tau : \mathbb{R}^2 \to \mathbb{R}^2$ given by $T_\tau(x) = (x_1 + \tau x_2, x_2)$ is an injective linear map. Among the integers $\tau$ with $0 \le \tau \le C(|P|, 2)$ there is one such that, for any two distinct points $p$, $q$ of $P$, the first coordinates of $T_\tau(p)$ and $T_\tau(q)$ are different. Here $C(n, k)$ is the binomial coefficient.
:::

## 직관

판자에 못을 여러 개 박고 고무줄을 크게 벌려 모든 못을 둘러싼 뒤 놓습니다. 고무줄이 만드는 도형이 볼록 껍질이고, 고무줄이 꺾이는 못이 극점입니다. 볼록 위치에 있다는 것은 모든 못에서 고무줄이 꺾인다는 말입니다. 원소가 셋 이상이면 그 점들이 볼록 다각형의 꼭짓점이라는 말과 같은 그림입니다. 다각형을 따로 정의하지 않으려고 극점으로 정했습니다.

고무줄이 꺾이지 않는 못은 두 가지입니다. 고무줄 안쪽에 있거나, 팽팽한 고무줄의 중간에 닿아 있습니다. 어느 쪽이든 그 못은 나머지 못들의 볼록 껍질에 들고, 그 못을 빼도 고무줄의 모양은 그대로입니다. (2)는 이 관찰을 적은 것입니다.

일반 위치는 셋이 한 줄로 서는 우연을 없애는 가정입니다. 볼록 위치이면 저절로 일반 위치이지만((4)의 (ii)), 거꾸로는 성립하지 않습니다. 원소가 넷이면 삼각형의 세 꼭짓점과 그 안의 한 점이 일반 위치에 있으면서 볼록 위치에 있지 않을 수 있습니다.

점들을 왼쪽에서 오른쪽으로 늘어놓고 싶은데 두 점이 위아래로 나란하면 순서를 정할 수 없습니다. (7)의 $T_\tau$는 높이에 비례해 옆으로 미는 조작입니다. 두 점마다 나란해지는 $\tau$가 많아야 하나씩이므로, 몇 개의 $\tau$만 피하면 어느 두 점도 위아래로 나란하지 않게 됩니다. (6)에 의해 이렇게 밀어도 두 조건은 그대로입니다.

## 증명

:::idea
(1)은 직선의 방정식을 푸는 계산이다. (2)는 극점의 정의를 볼록 결합으로 펴서, 극점이 아닌 점 $a$를 $P$의 볼록 결합으로 쓴 뒤 $a$의 몫을 왼쪽으로 옮긴다. (3)–(5)는 (2)와 극점의 판정에서 나오고, (7)은 쌍의 개수보다 많은 정수 가운데 하나는 피할 수 있다는 셈이다.
:::

:::hint
(2)에서 $a = (1 - t)y + tz$이고 $y \ne z$이면 $y$와 $z$를 $P$의 볼록 결합으로 쓰고 합쳐 보세요. $a$의 계수가 $1$이 될 수 있습니까?
:::

:::hint
(4)의 (ii)에서 $c = (1 - t)a + tb$일 때 $t < 0$, $0 < t < 1$, $t > 1$에 따라 세 점 가운데 가운데에 놓이는 점이 달라집니다.
:::

:::proof
실수의 계산은 [[real-number-arithmetic]]과 [[order-properties-of-reals|실수의 순서의 성질]]을 쓴다. "극점의 (n)", "볼록 껍질의 (n)"은 진술 첫머리의 두 항목의 번호이다. "실수의 합 (n)"은 [[sum-over-a-finite-set|유한집합 위의 합]]의 번호이고, "군의 합 (n)"은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]을 $\mathbb{R}^2$의 덧셈군에 쓴 것의 번호이다.

**(1)의 증명.** (a)이면 (b)이다. $u \ne 0_{\mathbb{R}^2}$이고 $a, b, c \in H(u, \beta)$라 하자. 등식을 빼면
$$
\begin{gathered}
u_1(b_1 - a_1) + u_2(b_2 - a_2) = 0, \\
u_1(c_1 - a_1) + u_2(c_2 - a_2) = 0
\end{gathered}
$$
이다. $u_1 \ne 0$이면 $\kappa = -u_1^{-1}u_2$에 대하여 $b_1 - a_1 = \kappa(b_2 - a_2)$이고 $c_1 - a_1 = \kappa(c_2 - a_2)$이므로 (b)의 양변은 모두 $\kappa(b_2 - a_2)(c_2 - a_2)$이다. $u_1 = 0$이면 $u_2 \ne 0$이므로 $b_2 = a_2$이고 $c_2 = a_2$이며, (b)의 양변은 모두 $0$이다.

(b)이면 (c)이다. $a \ne b$이므로 $b_1 \ne a_1$이거나 $b_2 \ne a_2$이다. $b_1 \ne a_1$이면 $t = (c_1 - a_1)/(b_1 - a_1)$로 둔다. $c_1 = a_1 + t(b_1 - a_1)$이고, (b)의 양변을 $b_1 - a_1$로 나누면 $c_2 - a_2 = t(b_2 - a_2)$이다. $b_2 \ne a_2$이면 $t = (c_2 - a_2)/(b_2 - a_2)$로 두고 같은 계산을 한다. 어느 경우에도 $c = a + t(b - a) = (1 - t)a + tb$이다.

(c)이면 (a)이다. $u = (a_2 - b_2, b_1 - a_1)$, $\beta = u_1a_1 + u_2a_2$로 두면 $a \ne b$이므로 $u \ne 0_{\mathbb{R}^2}$이다. $a \in H(u, \beta)$이고,
$$
\begin{aligned}
&u_1b_1 + u_2b_2 - \beta \\
&\quad = (a_2 - b_2)(b_1 - a_1) \\
&\qquad + (b_1 - a_1)(b_2 - a_2) = 0
\end{aligned}
$$
이므로 $b \in H(u, \beta)$이다. $u_1c_1 + u_2c_2 = (1 - t)\beta + t\beta = \beta$이므로 $c \in H(u, \beta)$이다.

**(2)의 증명.** $K = \operatorname{conv} P$로 두자. 볼록 껍질의 (2)의 (i)에 의해 $P \subseteq K$이다.

$P$가 볼록 위치에 있고 $a \in P$이며 $a \in \operatorname{conv}(P - \{a\})$라 하자. 그러면 공집합이 아닌 유한집합 $A \subseteq P - \{a\}$와 $A$ 위의 볼록 계수 $t$가 있어 $a = \sum_{p \in A} t(p)\,p$이다. $\sum_{p \in A} t(p) = 1 \ne 0$이므로 $t(q) > 0$인 $q \in A$가 있다(모든 값이 $0$이면 실수의 합 (4)의 (iv)에 의해 합이 $0$이다). $a$는 $K$의 극점이고 $A \subseteq K$이므로 극점의 (3)에 의해 $q = a$이다. 이것은 $q \in P - \{a\}$에 어긋난다.

거꾸로 $P$가 볼록 위치에 있지 않다고 하자. $\operatorname{ext} K \subseteq P$이므로 $K$의 극점이 아닌 $a \in P$가 있다. 곧 $y, z \in K$와 실수 $t$가 있어 $0 < t < 1$, $a = (1 - t)y + tz$, $y \ne z$이다. $P \ne \emptyset$이므로 볼록 껍질의 (1)의 (i)에 의해 $P$ 위의 볼록 계수 $u'$, $u''$이 있어 $y = \sum_{p \in P} u'(p)\,p$, $z = \sum_{p \in P} u''(p)\,p$이다. $w(p) = (1 - t)u'(p) + tu''(p)$로 두면 $w(p) \ge 0$이고, 실수의 합 (4)의 (i)에 의해 $\sum_{p \in P} w(p) = 1$이며, 군의 합 (4)의 (i)과 (6)의 (ii)에 의해 $a = \sum_{p \in P} w(p)\,p$이다. $\lambda = 1 - w(a)$로 두면 실수의 합 (5)의 (ii)와 (1)의 (iii)에 의해 $\lambda = \sum_{p \in P - \{a\}} w(p) \ge 0$이다.

$\lambda = 0$이라 하자. $p \in P - \{a\}$이면 실수의 합 (5)의 (iii)에 의해 $0 \le w(p) \le \lambda = 0$이므로 $w(p) = 0$이고, $1 - t > 0$, $t > 0$, $u'(p) \ge 0$, $u''(p) \ge 0$이므로 $u'(p) = u''(p) = 0$이다. 따라서 $u'(a) = u''(a) = 1$이고 군의 합 (4)의 (iv)에 의해 $y = a = z$가 되어 $y \ne z$에 어긋난다. 그러므로 $\lambda > 0$이고, 특히 실수의 합 (1)의 (ii)에 의해 $P - \{a\} \ne \emptyset$이다. 군의 합 (7)의 (ii)에 의해 $a = w(a)\,a + \sum_{p \in P - \{a\}} w(p)\,p$이므로 $\lambda a = \sum_{p \in P - \{a\}} w(p)\,p$이고
$$
a = \sum_{p \in P - \{a\}} \lambda^{-1}w(p)\,p
$$
이다. 계수 $\lambda^{-1}w(p)$는 $0$ 이상이고 합이 $1$이므로 $a \in \operatorname{conv}(P - \{a\})$이다.

**(3)의 증명.** 일반 위치에 관한 것은 정의에서 바로 나온다. $P$가 볼록 위치에 있고 $a \in Q$이면 볼록 껍질의 (2)의 (v)에 의해 $\operatorname{conv}(Q - \{a\}) \subseteq \operatorname{conv}(P - \{a\})$이고, (2)에 의해 $a$는 오른쪽에 들지 않으므로 왼쪽에도 들지 않는다. (2)에 의해 $Q$는 볼록 위치에 있다.

**(4)의 증명.** (i) $|P| \le 2$이면 $P$에 서로 다른 세 점이 없으므로 $P$는 일반 위치에 있다. $a \in P$이면 $P - \{a\}$는 공집합이거나 $a$와 다른 한 점 $b$로 된 집합이다. 볼록 껍질의 (1)의 (ii)에 의해 $\operatorname{conv}(P - \{a\})$는 $\emptyset$이거나 $\{b\}$이므로 $a$를 원소로 갖지 않는다. (2)에 의해 $P$는 볼록 위치에 있다.

(ii) $P$의 서로 다른 세 점 $a$, $b$, $c$가 한 직선 위에 있다고 하자. (1)에 의해 $c = (1 - t)a + tb$인 실수 $t$가 있고, $c \ne a$, $c \ne b$이므로 $t \ne 0$, $t \ne 1$이다.

- $0 < t < 1$이면 $c \in \operatorname{conv}\{a, b\}$이다.
- $t < 0$이면 $1 - t > 0$이고 $a = \frac{1}{1 - t}\,c + \frac{-t}{1 - t}\,b$이다. 두 계수는 양수이고 합이 $1$이므로 $a \in \operatorname{conv}\{b, c\}$이다.
- $t > 1$이면 $b = \frac{1}{t}\,c + \frac{t - 1}{t}\,a$이고 두 계수는 양수이며 합이 $1$이므로 $b \in \operatorname{conv}\{a, c\}$이다.

어느 경우에도 (2)에 의해 $\{a, b, c\}$는 볼록 위치에 있지 않고, (3)에 의해 $P$도 볼록 위치에 있지 않다.

(iii) 볼록 위치에 있으면 일반 위치에 있다는 것은 (ii)이다. $P = \{a, b, c\}$가 볼록 위치에 있지 않으면 (2)에 의해 한 점이 나머지 두 점의 볼록 껍질에 든다. 그 점을 $c$라 하면 $c = (1 - t)a + tb$인 실수 $t$가 있고, (1)에 의해 세 점은 한 직선 위에 있다.

**(5)의 증명.** $a = (u, u^2) \in P$라 하자. $f(x) = 2ux_1 - x_2$로 정한 $f : \mathbb{R}^2 \to \mathbb{R}$는 선형사상이고, $s = (r, r^2)$에서 $f(s) = 2ur - r^2 = u^2 - (r - u)^2$이다. $s \in P$이고 $s \ne a$이면 $r \ne u$이므로 $f(s) < u^2 = f(a)$이다. 극점의 (5)의 (ii)에 의해 $a \in \operatorname{ext}(\operatorname{conv} P)$이다. 따라서 $P$는 볼록 위치에 있고, (4)의 (ii)에 의해 일반 위치에 있다. $\{(i, i^2) : i \in \{1, \dots, N\}\}$은 [[image-of-finite-set|유한집합의 상]]의 2에 의해 원소가 $N$개인 그런 집합이다.

**(6)의 증명.** $\varphi(x) = Tx + v$로 두면 $\varphi : \mathbb{R}^2 \to \mathbb{R}^2$는 단사이므로 유한집합의 상의 2에 의해 $|P'| = |P|$이다. $T$가 선형사상이므로 모든 $a, b \in \mathbb{R}^2$와 실수 $t$에서 $\varphi((1 - t)a + tb) = (1 - t)\varphi(a) + t\varphi(b)$이다. $a \ne b$이면 $\varphi(a) \ne \varphi(b)$이고, $\varphi$가 단사이므로 $c = (1 - t)a + tb$인 것과 $\varphi(c) = (1 - t)\varphi(a) + t\varphi(b)$인 것은 같다. (1)에 의해 $a$, $b$, $c$가 한 직선 위에 있는 것은 정확히 $\varphi(a)$, $\varphi(b)$, $\varphi(c)$가 한 직선 위에 있을 때이다. $P'$의 서로 다른 세 점은 $P$의 서로 다른 세 점의 상이므로 일반 위치에 관한 주장이 나온다.

볼록 껍질의 (4)를 $T$와 평행이동에 차례로 쓰면 $\operatorname{conv} P' = \varphi(\operatorname{conv} P)$이고, 극점의 (8)에 의해 $\operatorname{ext}(\operatorname{conv} P') = \varphi(\operatorname{ext}(\operatorname{conv} P))$이다. $P' = \varphi(P)$이고 $\varphi$가 단사이므로 $\varphi(\operatorname{ext}(\operatorname{conv} P)) = \varphi(P)$인 것은 정확히 $\operatorname{ext}(\operatorname{conv} P) = P$일 때이다.

**(7)의 증명.** $T_\tau$가 선형사상이라는 것은 좌표마다 계산하면 된다. $T_\tau(x) = T_\tau(y)$이면 $x_2 = y_2$이고 $x_1 + \tau x_2 = y_1 + \tau y_2$이므로 $x_1 = y_1$이다. 따라서 $T_\tau$는 단사이다.

$P$의 서로 다른 두 점 $p$, $q$에 대하여 $T_\tau(p)$와 $T_\tau(q)$의 첫째 좌표가 같은 것은 정확히
$$
(p_1 - q_1) + \tau(p_2 - q_2) = 0
$$
일 때이다. $p_2 = q_2$이면 $p_1 \ne q_1$이므로 이런 실수 $\tau$가 없고, $p_2 \ne q_2$이면 하나뿐이다. 곧 이런 $\tau$는 많아야 하나이고, 두 점의 차례를 바꾸어도 같다.

$M = C(|P|, 2)$, $I = \{0, 1, \dots, M\}$으로 두자. $I$는 원소가 $M + 1$개인 집합이다. $I$의 모든 정수 $\tau$에 대하여 $T_\tau(p)$와 $T_\tau(q)$의 첫째 좌표가 같은 서로 다른 $p, q \in P$가 있다고 가정하자. 원소가 $2$개인 $P$의 부분집합 $\{p, q\}$ 가운데 그런 $\tau \in I$가 있는 것 전체의 집합을 $\mathcal{Q}$라 하면, 쌍마다 그 $\tau$가 하나뿐이므로 $\{p, q\}$를 그 $\tau$로 보내는 함수 $\mathcal{Q} \to I$가 있고 가정에 의해 전사이다. 유한집합의 상의 4와 [[subset-of-finite-set|유한집합의 부분집합]]의 1, [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 $M + 1 \le |\mathcal{Q}| \le C(|P|, 2) = M$이다. 이것은 모순이다.
:::

## 예시와 반례

:::example[정사각형의 네 꼭짓점]
$P = \{(0, 0), (1, 0), (0, 1), (1, 1)\}$은 볼록 위치에 있습니다. 네 점에서 차례로 $-x_1 - x_2$, $x_1 - x_2$, $-x_1 + x_2$, $x_1 + x_2$가 $P$의 다른 점에서보다 큰 값을 갖습니다. 그래서 [[extreme-point|볼록집합의 극점]]의 (5)의 (ii)에 의해 네 점이 모두 극점입니다.
:::

:::counterexample[일반 위치에 있지만 볼록 위치에 있지 않은 네 점]
$P = \{(0, 0), (3, 1), (1, 3), (1, 1)\}$에서는 어느 세 점도 한 직선 위에 있지 않습니다. 그러나
$$
\begin{aligned}
(1, 1) &= \tfrac{1}{2}(0, 0) + \tfrac{1}{4}(3, 1) \\
&\quad + \tfrac{1}{4}(1, 3)
\end{aligned}
$$
이므로 (2)에 의해 $P$는 볼록 위치에 있지 않습니다. (4)의 (iii)은 원소가 넷인 집합으로 넓힐 수 없습니다.
:::

:::counterexample[한 변의 중간에 놓인 점]
$\{(0, 0), (2, 0), (0, 2), (1, 0)\}$의 볼록 껍질은 삼각형이고 $(1, 0)$은 그 삼각형의 변 위에 있습니다. $(1, 0)$은 $(0, 0)$과 $(2, 0)$의 중점이므로 극점이 아니고, 이 집합은 볼록 위치에 있지 않습니다. 볼록 껍질의 경계에 놓이는 것만으로는 모자랍니다.
:::

:::example[옆으로 밀어 첫째 좌표를 다르게 만들기]
$P = \{(0, 0), (0, 1), (1, 0)\}$이면 $C(3, 2) = 3$입니다. $\tau = 0$이면 첫째 좌표가 차례로 $0, 0, 1$이고, $\tau = 1$이면 $0, 1, 1$이며, $\tau = 2$이면 $0, 2, 1$로 서로 다릅니다.
:::

## 확인 질문

:::check[볼록 위치에 있는 집합에 점 하나를 더하면 여전히 볼록 위치에 있는가?]
아닐 수 있습니다. 삼각형의 세 꼭짓점에 그 안의 점을 더하면 (2)에 의해 볼록 위치가 깨집니다. 점을 빼는 쪽은 (3)에 의해 언제나 괜찮습니다.
:::

:::check[원 위의 유한 개의 점은 볼록 위치에 있는가?]
그렇습니다. (6)에 의해 원점을 중심으로 하고 반지름이 $1$인 원만 보면 됩니다. $a$, $s$가 그 원의 서로 다른 두 점이면
$$
\begin{aligned}
0 &< (a_1 - s_1)^2 + (a_2 - s_2)^2 \\
&= 2 - 2(a_1s_1 + a_2s_2)
\end{aligned}
$$
이므로 선형사상 $f(x) = a_1x_1 + a_2x_2$에 대하여 $f(s) < 1 = f(a)$입니다. [[extreme-point|볼록집합의 극점]]의 (5)의 (ii)에 의해 $a$는 극점입니다.
:::

:::check[(7)에서 P 의 점들의 첫째 좌표가 처음부터 서로 다르면 어떤 τ 를 쓰면 되는가?]
$\tau = 0$이면 됩니다. $T_0$은 항등함수입니다. $|P| \le 1$일 때도 $C(|P|, 2) = 0$이므로 (7)이 주는 정수는 $0$뿐이고, 비교할 두 점이 없으므로 조건이 성립합니다.
:::
