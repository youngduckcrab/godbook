---
title: 게일의 짝수 조건
title_en: Gale's Evenness Condition
aliases: [순환 다포체의 패싯, 게일의 짝수성 조건, Gale evenness condition, facets of the cyclic polytope]
kind: theorem
field: convex-geometry
msc: ["52B05", "52B11"]
level: undergrad
summary: "순환 다포체의 꼭짓점 d개가 패싯을 이루는지는 꼭짓점의 차례만으로 정해진다. 고르지 않은 어느 두 매개변수 사이에도 고른 것이 짝수 개 있어야 한다. 따라서 순환 다포체의 면 순서격자는 차원과 꼭짓점의 수만으로 정해진다."
requires: [coefficients-of-polynomial-function, even-and-odd, maximum-of-finite-set, geometric-simplex, face-of-a-polytope, faces-by-active-inequalities, facets-of-a-polytope, face-lattice-of-a-polytope, cyclic-polytope]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "7.4 절 Proposition 7.11 과 그 아래 문단, p.132"
    checked: original
    note: "(1)이 이 명제이다. S 의 원소를 근으로 갖는 d차 다항식의 부호가 S 밖에서 일정한지를 보는 방법도 출처의 증명과 같다. 이 항목은 고른 점들이 패싯이면 그 패싯을 정하는 다항함수가 이 다항함수의 상수배라는 것을 따로 증명한다. (3)은 출처가 명제 아래에서 매개변수를 달리 골라도 조합적 구조가 같다고 적는 것이다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.2 절의 다섯째 예 (Cyclic polytope), p.86"
    checked: original
    note: "출처는 패싯이 이 조건을 만족하는 d개짜리 부분집합의 볼록 껍질이라는 것과 조합적 구조가 매개변수와 상관없다는 것을 증명 없이 적는다. 출처는 첫 좌표가 1 인 점 (1, t, …, t^{d−1}) 으로 정하므로 차원이 d − 1 인데 부분집합의 크기는 d 로 적는다. 이 항목은 다포체의 차원과 부분집합의 크기를 모두 d 로 맞춘다."
  - ref: ziegler-extremal-constructions-f-vectors
    loc: "Lecture 2 의 Example 2.6, p.27, Figure 2.3, p.29"
    checked: original
    note: "출처는 d 가 짝수일 때 패싯이 이웃한 두 점의 쌍 d/2 개로 정해진다고 적는다. 곡선이 초평면을 고른 d개의 점에서만 건너므로 나머지 점이 한쪽에 있으려면 고른 점이 이웃한 쌍으로 나뉘어야 한다는 설명이며, 맨 처음과 맨 끝의 점도 이웃으로 친다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$d$는 $2$ 이상인 정수이고 $T \subseteq \mathbb{R}$는 $|T| \ge d + 1$인 유한집합이다. $m_d(t) = (t, t^2, \dots, t^d)$와 $C_d(T) = \operatorname{conv} m_d(T)$는 [[cyclic-polytope|순환 다포체]]의 것이고, 패싯은 [[face-of-a-polytope|다포체의 면]], "조합적으로 같다"는 [[face-lattice-of-a-polytope|면 순서격자]]의 것이다. $0$은 짝수이다.

$S \subseteq T$이고 $|S| = d$이면 $T - S$는 공집합이 아니다. 다음 조건을 $S$에 대한 **게일의 짝수 조건**(Gale's evenness condition)이라 한다.
$$
\begin{aligned}
&u, u' \in T - S\text{이고 } u < u'\text{이면} \\
&|\{s \in S : u < s < u'\}|\text{는 짝수이다.}
\end{aligned}
$$
$|T| = d + 1$이면 $T - S$의 원소가 하나이므로 모든 $S$가 이 조건을 만족한다.

다음이 성립한다.

1. (판정) $S \subseteq T$이고 $|S| = d$라 하자. $\operatorname{conv} m_d(S)$가 $C_d(T)$의 패싯인 것은 정확히 $S$가 게일의 짝수 조건을 만족할 때이다.
2. (패싯 전부) $S$를 $\operatorname{conv} m_d(S)$로 보내는 함수는, 원소가 $d$개이고 게일의 짝수 조건을 만족하는 $S \subseteq T$ 전체의 집합에서 $C_d(T)$의 패싯 전체의 집합으로의 전단사이다.
3. (매개변수와 상관없다) $T' \subseteq \mathbb{R}$도 유한집합이고 $|T'| = |T|$이면 $C_d(T)$와 $C_d(T')$은 조합적으로 같다. 따라서 $0 \le k \le d$인 정수 $k$마다 $C_d(T)$의 $k$차원 면의 수는 $d$와 $|T|$와 $k$만으로 정해진다.
:::

:::english
$d$ is an integer with $d \ge 2$, and $T \subseteq \mathbb{R}$ is a finite set with $|T| \ge d + 1$. $m_d(t) = (t, t^2, \dots, t^d)$ and $C_d(T) = \operatorname{conv} m_d(T)$ are those of the entry on cyclic polytopes, facets are those of the entry on faces of a polytope, and "combinatorially isomorphic" is that of the entry on face lattices. $0$ is even.

If $S \subseteq T$ and $|S| = d$, then $T - S$ is nonempty. The following condition is called **Gale's evenness condition** for $S$.
$$
\begin{aligned}
&\text{If } u, u' \in T - S \text{ and } u < u', \\
&\text{then } |\{s \in S : u < s < u'\}| \text{ is even.}
\end{aligned}
$$
If $|T| = d + 1$, then $T - S$ has one element and every $S$ satisfies this condition.

The following hold.

1. (Criterion) Let $S \subseteq T$ and $|S| = d$. $\operatorname{conv} m_d(S)$ is a facet of $C_d(T)$ if and only if $S$ satisfies Gale's evenness condition.
2. (All facets) The function sending $S$ to $\operatorname{conv} m_d(S)$ is a bijection from the set of all $S \subseteq T$ with $d$ elements satisfying Gale's evenness condition to the set of all facets of $C_d(T)$.
3. (Independence of the parameters) If $T' \subseteq \mathbb{R}$ is also a finite set and $|T'| = |T|$, then $C_d(T)$ and $C_d(T')$ are combinatorially isomorphic. Hence, for each integer $k$ with $0 \le k \le d$, the number of $k$-dimensional faces of $C_d(T)$ is determined by $d$, $|T|$ and $k$ alone.
:::

## 직관

벽을 따라 한 줄로 걸으면서 문을 지날 때마다 안과 밖이 바뀐다고 합시다. 문을 짝수 번 지나면 처음과 같은 쪽에 있습니다. 곡선 $m_d$를 따라가는 것도 그렇습니다. $d$개의 점 $m_d(s)$를 지나는 초평면이 문이 달린 벽이고, 곡선은 이 $d$개의 점에서만 벽을 지나며 지날 때마다 반대쪽으로 넘어갑니다. 이 벽이 패싯을 정하려면 나머지 꼭짓점이 모두 같은 쪽에 있어야 합니다. 나머지 꼭짓점 둘 사이에서 벽을 짝수 번 지나야 한다는 것이 게일의 짝수 조건입니다.

그래서 실제 숫자가 얼마인지는 상관없고 차례만 남습니다. $T$를 $\{0, 1, 2, 3, 4\}$로 잡든 $\{0, 1, 10, 100, 1000\}$으로 잡든 모양은 크게 다르지만 면이 서로 들어 있는 방식은 같습니다. $T$를 직접 나란히 늘어놓고 고른 것과 고르지 않은 것을 표시하기만 하면 패싯을 모두 찾을 수 있습니다.

## 증명

:::idea
$S$의 원소를 모두 근으로 갖는 $d$차 다항함수 $p$는 상수배를 빼면 하나뿐이다. $S$가 패싯을 정하는 것은 $p$의 부호가 $T - S$에서 일정한 것이고, 두 점에서 $p$의 부호가 같은지는 사이에 있는 근의 수의 홀짝으로 정해진다.
:::

:::hint
$p(t)$를 $s \in S$인 $t - s$ 전체의 곱이라 합시다. $u \notin S$일 때 $p(u)$에서 음수인 인수는 몇 개입니까?
:::

:::hint
패싯을 정하는 다항함수 $f$도 $S$에서 모두 $0$입니다. $f$에서 $p$의 알맞은 상수배를 빼면 차수가 $d$보다 작아집니다.
:::

:::proof
$P = C_d(T)$라 하자. $S \subseteq T$, $|S| = d$이고 $p$를 $s \in S$인 $t - s$ 전체의 곱이라 하자. [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 (8)에 의해 $p$는 차수가 $d$이고 최고차계수가 $1$인 다항함수이며, $p(t) = 0$인 것은 정확히 $t \in S$일 때이다.

**(가)** $S$가 게일의 짝수 조건을 만족하는 것은 정확히 $p$의 부호가 $T - S$에서 일정할 때이다. $u \in T - S$이면 $p(u)$의 인수 $u - s$ 가운데 음수인 것은 $s > u$인 것이다. 따라서 $p(u)$의 부호는 $|\{s \in S : s > u\}|$가 짝수이면 양이고 홀수이면 음이다. $u, u' \in T - S$이고 $u < u'$이면
$$
\begin{aligned}
&|\{s \in S : s > u\}| \\
&\quad = |\{s \in S : u < s < u'\}| \\
&\qquad + |\{s \in S : s > u'\}|
\end{aligned}
$$
이다. 따라서 $p(u)$와 $p(u')$의 부호가 같은 것은 정확히 $|\{s \in S : u < s < u'\}|$가 [[even-and-odd|짝수]]일 때이다.

**(1)의 증명.** $S$가 게일의 짝수 조건을 만족한다고 하자. (가)에 의해 $\varepsilon \in \{1, -1\}$이 있어 모든 $u \in T - S$에서 $\varepsilon p(u) > 0$이다. $f = \varepsilon p$는 차수가 $d$인 다항함수이고 $T$에서 $0$ 이상이며 $\{t \in T : f(t) = 0\} = S$이다. 순환 다포체의 (2)에 의해 $\operatorname{conv} m_d(S)$는 $P$의 면이다. 순환 다포체의 (1)에 의해 이것은 $d - 1$차원 [[geometric-simplex|기하적 단체]]이고 $\dim P = d$이므로 패싯이다.

거꾸로 $F = \operatorname{conv} m_d(S)$가 패싯이라 하자. 순환 다포체의 (2)에 의해, 차수가 $d$ 이하이고 $T$에서 $0$ 이상이며 $Z = \{t \in T : f(t) = 0\}$에 대하여 $F = \operatorname{conv} m_d(Z)$인 다항함수 $f$가 있다. $F \ne P$이므로 $Z \ne T$이고, 따라서 $f$는 영함수가 아니다. 다항함수의 계수와 차수의 (7)의 (i)에 의해 $|Z| \le d$이다. 순환 다포체의 (3)에 의해 진면 $F$를 이런 꼴로 쓰는 방법은 하나뿐이므로 $Z = S$이다.

$f$의 $t^d$의 계수를 $e$라 하고 $h = f - ep$로 두자. $h$의 $t^d$의 계수는 $0$이므로 $h$는 영함수이거나 차수가 $d - 1$ 이하이다. $h$는 $S$의 $d$개의 원소에서 모두 $0$이므로, 같은 항목의 (7)의 (i)에 의해 영함수이다. 곧 $f = ep$이고, $f$가 영함수가 아니므로 $e \ne 0$이다. $T - S$에서 $f$의 값은 모두 양수이므로 $p$의 부호는 $T - S$에서 일정하다. (가)에 의해 $S$는 게일의 짝수 조건을 만족한다.

**(2)의 증명.** (1)에 의해 이 함수의 값은 패싯이다. $F$가 패싯이면 순환 다포체의 (3)에 의해 $1 \le |S| \le d$이고 $F = \operatorname{conv} m_d(S)$인 $S \subseteq T$가 정확히 하나 있으며 $|S| - 1 = \dim F = d - 1$이다. (1)에 의해 이 $S$는 게일의 짝수 조건을 만족한다. 따라서 주어진 함수는 전단사이다.

**(3)의 증명.** $|T| = |T'| = n$이라 하고, [[maximum-of-finite-set|최솟값]]을 차례로 떼어 내어 $T = \{t_1, \dots, t_n\}$, $t_1 < \cdots < t_n$과 $T' = \{t_1', \dots, t_n'\}$, $t_1' < \cdots < t_n'$으로 적는다. $t_i$를 $t_i'$으로 보내는 전단사를 $\tau : T \to T'$이라 하자. $\tau$는 대소를 지키므로, $S \subseteq T$, $|S| = d$일 때 $S$가 $T$에서 게일의 짝수 조건을 만족하는 것은 정확히 $\tau(S)$가 $T'$에서 만족할 때이다.

$P$의 면 $F$에 대하여 $X_F = \{t \in T : m_d(t) \in F\}$로 두자. 순환 다포체의 (3)에 의해 $\operatorname{ext} P = m_d(T)$이므로, 다포체의 면의 (2)에 의해 $F \subseteq G$인 것은 정확히 $X_F \subseteq X_G$일 때이다. $\mathscr{X}(T) = \{X_F : F \in \mathscr{F}(P)\}$라 하면 $F$를 $X_F$로 보내는 함수는 $\mathscr{F}(P)$에서, 포함 관계로 순서를 준 $\mathscr{X}(T)$로의 순서동형사상이다. $F$가 패싯이고 $F = \operatorname{conv} m_d(S)$, $|S| = d$이면, $m_d(S)$가 기하적으로 독립이어서 $\operatorname{ext} F = m_d(S)$이므로 $X_F = S$이다.

$\mathscr{X}(T)$는 $T$와, 게일의 짝수 조건을 만족하는 $S$들로 이루어진 공집합이 아닌 모임의 교집합 전체로 이루어진다. 실제로 $X_P = T$이고, $P$가 아닌 면은 [[facets-of-a-polytope|패싯]]의 (4)의 (i)에 의해 하나 이상의 패싯의 교집합이며, 거꾸로 패싯들의 교집합은 [[faces-by-active-inequalities|등호로 정하는 면]]의 (3)의 (i)에 의해 면이다. 면들의 교집합의 $X$는 $X$들의 교집합이다. $\tau$는 전단사이므로 교집합을 교집합으로 옮기고, 따라서 $X$를 $\tau(X)$로 보내는 함수는 $\mathscr{X}(T)$에서 $\mathscr{X}(T')$으로의 전단사이며 두 방향으로 포함 관계를 지킨다. 그러므로 $\mathscr{F}(C_d(T))$와 $\mathscr{F}(C_d(T'))$은 순서동형이다. 면의 수에 대한 문장은 면 순서격자의 (4)의 (i)에서 나온다.
:::

## 예시와 반례

:::example[3차원, 꼭짓점 다섯 개]
$d = 3$이고 $T = \{0, 1, 2, 3, 4\}$라 합시다. 원소가 $3$개인 부분집합 $10$개 가운데 게일의 짝수 조건을 만족하는 것은 다음 여섯입니다.
$$
\begin{aligned}
&\{0, 1, 2\},\ \{0, 2, 3\},\ \{0, 3, 4\}, \\
&\{0, 1, 4\},\ \{1, 2, 4\},\ \{2, 3, 4\}
\end{aligned}
$$
예를 들어 $\{0, 2, 3\}$에서는 남은 $1$과 $4$ 사이에 $2$, $3$ 둘이 있습니다. $\{1, 2, 3\}$에서는 남은 $0$과 $4$ 사이에 셋이 있으므로 조건이 깨집니다. $\{0, 1, 3\}$에서는 남은 $2$와 $4$ 사이에 $3$ 하나가 있고, $\{1, 3, 4\}$에서는 $0$과 $2$ 사이에, $\{0, 2, 4\}$에서는 $1$과 $3$ 사이에 하나가 있습니다. $C_3(T)$는 패싯이 삼각형 여섯 개인 다포체입니다.
:::

:::example[2차원에서는 이웃한 두 점]
$d = 2$이고 $|T| \ge 3$이라 합시다. $S = \{s, s'\}$, $s < s'$이 조건을 만족하는 것은 $s$와 $s'$이 $T$에서 이웃하거나 각각 $T$의 최솟값과 최댓값일 때입니다. 그 밖의 경우에는 $s$와 $s'$ 사이에 남은 점이 있고, $s$보다 작거나 $s'$보다 큰 남은 점도 있어서 그 둘 사이에 $S$의 원소가 하나만 있습니다. 모서리는 $|T|$개이고, $C_2(T)$는 포물선 위의 점들을 차례로 이은 다각형입니다.
:::

:::counterexample[원소가 d개보다 적은 부분집합]
$|S| = d$라는 가정을 빼면 (1)은 성립하지 않습니다. $d = 4$, $T = \{0, 1, 2, 3, 4, 5\}$, $S = \{2\}$라 합시다. $1$과 $3$ 사이에 $S$의 원소가 하나 있어 짝수 조건이 깨지지만, [[cyclic-polytope|순환 다포체]]의 (3)에 의해 $m_4(2)$는 꼭짓점이므로 $\operatorname{conv} m_4(S)$는 면입니다. 이 면은 패싯이 아닙니다. 짝수 조건은 패싯만 가려냅니다.
:::

## 확인 질문

:::check[패싯인지 판정하기]
$d = 4$이고 $T = \{1, 2, 3, 4, 5, 6, 7\}$입니다. $\{1, 3, 4, 7\}$과 $\{1, 2, 4, 6\}$은 패싯을 정합니까?

---

앞의 것은 패싯을 정합니다. 남은 것은 $2$, $5$, $6$이고 $2$와 $5$ 사이에 $3$, $4$ 둘, $5$와 $6$ 사이에 $0$개, $2$와 $6$ 사이에 둘이 있습니다. 뒤의 것은 정하지 않습니다. 남은 $3$과 $5$ 사이에 $4$ 하나만 있습니다.
:::

:::check[d가 1일 때]
$d = 1$이고 $|T| \ge 2$이면 $C_1(T)$는 $T$의 최솟값과 최댓값을 잇는 선분입니다. 이때도 (1)과 같은 판정이 맞습니까?

---

맞습니다. $S = \{s\}$가 짝수 조건을 만족하는 것은 $s$보다 작은 원소와 큰 원소가 $T$에 함께 있지 않을 때, 곧 $s$가 $T$의 최솟값이나 최댓값일 때입니다. 선분의 패싯은 두 끝점이므로 바로 그런 $s$가 정합니다.
:::
