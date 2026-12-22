---
title: 초거리 공간의 공
title_en: Balls in an Ultrametric Space
aliases: [초거리 공간의 열린 공, 공의 중심, 초거리 공간의 완전 비연결성, balls in ultrametric spaces, clopen balls]
kind: theorem
field: topology
msc: ["54E35", "54G99", "12J25"]
level: undergrad
summary: "초거리 공간에서는 공 안의 어느 점이나 그 공의 중심이고, 만나는 두 공은 한쪽이 다른 쪽에 포함된다. 공은 모두 열린집합이면서 닫힌집합이고, 따라서 연결 부분집합은 많아야 한 점을 갖는다. 반지름이 r 인 공의 지름은 r 이하이다."
requires: [ultrametric-space, metric-space, open-ball, open-ball-is-open, open-set-in-metric-space, open-sets-of-a-metric-space, topology-examples, connected-space, totally-disconnected-space, diameter, absolute-value, p-adic-absolute-value, equivalence-relation, equivalence-class, metric-space-examples, divisibility, division-theorem]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "14.2.3 The Topology of Q_N (is Weird), Lemma 14.2.11, Lemma 14.2.12, Proposition 14.2.13 과 증명, p.152"
    checked: original
    note: "출처는 N진수의 공간에서 세 가지를 증명한다. Lemma 14.2.11 은 중심 사이의 거리가 반지름 이상이면 두 열린 공이 만나지 않는다는 것이고 (2)의 (ii)의 한쪽이다. Lemma 14.2.12 는 열린 공이 닫힌집합이기도 하다는 것, Proposition 14.2.13 은 연결 부분집합이 공집합과 한 점 집합뿐이라는 것으로 (3)과 (4)에 해당한다. (4)의 증명은 서로 다른 두 점 사이의 거리를 반지름으로 하는 공으로 가르는 출처의 증명과 같다."
  - ref: semmes-p-adic-numbers
    loc: "p.7, 식 (44)와 그 뒤의 문단"
    checked: original
    note: "출처는 p진수체에서 식 (44)의 닫힌 공을 cell 이라 부르고, cell 이 열린집합이면서 닫힌집합이라는 것, p진수체가 완전 비연결이라는 것, 두 cell 은 한쪽이 다른 쪽에 포함되거나 서로 만나지 않는다는 것을 증명 없이 적는다. 식 (44)의 cell 은 반지름이 p 의 l제곱인데 지름은 p 의 −l제곱으로 인쇄되어 있다. 이 cell 의 지름은 p 의 l제곱이다. cell 안의 점과 밖의 점 사이의 거리가 cell 의 지름 이상이라는 말은 (2)의 (ii)와 견줄 수 있다. ℤ_p 가 pⁿℤ_p 를 평행이동한 집합들의 서로소인 합집합이라는 말은 예시 '3진 거리의 정수를 세 공으로 나누기'와 같은 발상이다."
  - ref: caruso-p-adic-computations
    loc: "1.1.3 Valuation and norm, p.6–7; 1.1.5 Tree representation, p.8"
    checked: original
    note: "출처는 p진수체에서 반지름이 양수인 닫힌 공이 열린 공이기도 하고 거꾸로도 그렇다고 적는다. 이것은 p진 거리의 값이 띄엄띄엄 있다는 것에서 나오며, 닫힌 공이 열린집합이라는 (3)과는 다른 말이다. 1.1.5절은 p진 정수의 닫힌 공을 interval 이라 부르고, 높이가 h 인 interval 이 법 pʰ 의 동치류마다 하나씩 모두 pʰ 개라고 적는다. 예시 '3진 거리의 정수를 세 공으로 나누기'와 같은 발상이다."
  - ref: chen-napkin
    loc: "Bonus: A hint of p-adic numbers 장, Problems 절의 문제 'Totally disconnected', tex/calculus/p-adic.tex:679–683"
    checked: original
    note: "p진 정수의 공간과 p진수체가 완전 비연결임을 보이라는 문제이다. (4)는 아무 초거리 공간에서의 진술이다."
  - ref: mathlib4-p-adic-numbers
    loc: "Topology/MetricSpace/Ultra/Basic.lean:74 (ball_eq_of_mem), :80 (ball_subset_trichotomy), :90 (ball_eq_or_disjoint), :97 (closedBall_eq_of_mem), :104 (closedBall_subset_trichotomy), :132 (isClopen_ball), :160 (isClopen_closedBall), :170 (isClopen_sphere)"
    checked: original
    note: "차례로 (1), (2)의 (i), (iii), 닫힌 공의 (1)과 (2), (3)에 해당한다. 닫힌 공과 구면에 관한 뒤의 두 정리는 반지름이 0 이 아니라고 가정한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
[[ultrametric-space|초거리 공간]] $(X, d)$에 거리위상을 준다. 열린 공 $B(x, r)$와 닫힌 공 $C(x, r)$는 [[open-ball|열린 공]]의 것이고 반지름은 언제나 양수이다. 아래에서 $x$, $y$는 $X$의 점이고 $r$, $s$는 양의 실수이다.

1. (공 안의 점은 모두 중심이다) $y \in B(x, r)$이면 $B(y, r) = B(x, r)$이다. $y \in C(x, r)$이면 $C(y, r) = C(x, r)$이다.
2. (두 공의 위치)
   - (i) 두 공이 만나면 한쪽이 다른 쪽에 포함된다. 더 자세히, $r \le s$일 때 $B(x, r) \cap B(y, s) \ne \emptyset$이면 $B(x, r) \subseteq B(y, s)$이고, $C(x, r) \cap C(y, s) \ne \emptyset$이면 $C(x, r) \subseteq C(y, s)$이며, $B(x, r) \cap C(y, s) \ne \emptyset$이면 $B(x, r) \subseteq C(y, s)$이다. $s < r$일 때 $B(x, r) \cap C(y, s) \ne \emptyset$이면 $C(y, s) \subseteq B(x, r)$이다.
   - (ii) $B(x, r) \cap B(y, r) = \emptyset$인 것은 정확히 $d(x, y) \ge r$일 때이다. 이때 모든 $u \in B(x, r)$와 $v \in B(y, r)$에서 $d(u, v) = d(x, y)$이다.
   - (iii) $d(x, y) < r$이라는 관계는 $X$ 위의 [[equivalence-relation|동치관계]]이고 $x$를 포함하는 동치류는 $B(x, r)$이다. $d(x, y) \le r$이라는 관계도 동치관계이고 $x$를 포함하는 동치류는 $C(x, r)$이다. 따라서 반지름이 같은 두 열린 공은 같거나 만나지 않고, 반지름이 같은 두 닫힌 공도 그렇다.
3. (열린집합이면서 닫힌집합) $B(x, r)$, $C(x, r)$와 $\{y \in X : d(x, y) = r\}$은 모두 $X$의 열린집합이면서 닫힌집합이다.
4. (연결 부분집합) $A$가 $X$의 [[connected-space|연결 부분집합]]이면 $A$에는 서로 다른 두 점이 없다. 곧 $X$는 [[totally-disconnected-space|완전 비연결 공간]]이다.
5. (지름) $B(x, r)$와 $C(x, r)$의 [[diameter|지름]]은 $r$ 이하이다.
:::

:::english
Give an ultrametric space $(X, d)$ the metric topology. Let $B(x, r)$ and $C(x, r)$ be the open and closed balls; radii are always positive. Below, $x, y$ are points of $X$ and $r, s$ are positive real numbers.

1. (Every point of a ball is a center) If $y \in B(x, r)$ then $B(y, r) = B(x, r)$. If $y \in C(x, r)$ then $C(y, r) = C(x, r)$.
2. (Position of two balls)
   - (i) If two balls meet, one is contained in the other. More precisely, if $r \le s$, then $B(x, r) \cap B(y, s) \ne \emptyset$ implies $B(x, r) \subseteq B(y, s)$, $C(x, r) \cap C(y, s) \ne \emptyset$ implies $C(x, r) \subseteq C(y, s)$, and $B(x, r) \cap C(y, s) \ne \emptyset$ implies $B(x, r) \subseteq C(y, s)$. If $s < r$, then $B(x, r) \cap C(y, s) \ne \emptyset$ implies $C(y, s) \subseteq B(x, r)$.
   - (ii) $B(x, r) \cap B(y, r) = \emptyset$ if and only if $d(x, y) \ge r$. In that case $d(u, v) = d(x, y)$ for all $u \in B(x, r)$ and $v \in B(y, r)$.
   - (iii) The relation $d(x, y) < r$ is an equivalence relation on $X$, and the equivalence class of $x$ is $B(x, r)$. The relation $d(x, y) \le r$ is also an equivalence relation, and the class of $x$ is $C(x, r)$. Hence two open balls of the same radius are equal or disjoint, and so are two closed balls of the same radius.
3. (Open and closed) $B(x, r)$, $C(x, r)$ and $\{y \in X : d(x, y) = r\}$ are all both open and closed in $X$.
4. (Connected subsets) A connected subset $A$ of $X$ does not contain two distinct points. That is, $X$ is totally disconnected.
5. (Diameter) The diameters of $B(x, r)$ and $C(x, r)$ are at most $r$.
:::

## 직관

원판의 중심은 하나라고 생각하기 쉽습니다. 초거리 공간에서는 공 안에 있는 점이면 어느 것이나 중심 노릇을 합니다. 공 안의 두 점 사이의 거리도 반지름을 넘지 못하기 때문에, 중심을 옮겨도 공이 움직이지 않습니다.

그래서 공들은 서로 걸치지 않습니다. 비눗방울처럼 조금씩 겹치는 대신, 러시아 인형처럼 하나가 다른 하나 안에 통째로 들어가거나 아예 떨어져 있습니다. 반지름 $r$을 정하면 공간은 반지름 $r$인 공들로 빈틈없이 갈라지고, 서로 다른 두 열린 공 사이의 거리는 어느 점을 잡아도 같습니다. 큰 마을이 작은 동네들로, 동네가 다시 더 작은 골목들로 나뉜 지도를 떠올리면 좋습니다.

공이 이렇게 깨끗하게 떨어져 있으니 공간을 자르기도 쉽습니다. 서로 다른 두 점이 있으면 그 거리를 반지름으로 하는 열린 공이 그 가운데 한 점만 품고 다른 점을 밖에 둡니다. 이 공은 열린집합이면서 닫힌집합이므로 두 점을 한 덩어리로 묶는 연결 부분집합은 없습니다.

## 증명

:::idea
(1)은 초거리 부등식을 두 번 쓰면 나옵니다. 나머지는 모두 (1)에서 중심을 편한 점으로 옮겨 얻습니다.
:::

:::hint
두 공이 $z$에서 만나면 (1)로 두 공의 중심을 모두 $z$로 옮겨 봅시다.
:::

:::hint
(4)에서는 $A$의 서로 다른 두 점 $a$, $b$에 대하여 $B(a, d(a, b))$가 $A$를 어떻게 가르는지 봅니다.
:::

:::proof
**(1).** $y \in B(x, r)$이라 하자. $z \in B(x, r)$이면 $d(y, z) \le \max\{d(y, x),\ d(x, z)\} < r$이므로 $z \in B(y, r)$이다. 곧 $B(x, r) \subseteq B(y, r)$이다. $d(y, x) = d(x, y) < r$이므로 $x \in B(y, r)$이고, $x$와 $y$를 바꾸어 같은 말을 하면 $B(y, r) \subseteq B(x, r)$이다. 닫힌 공에서는 $<$를 $\le$로 바꾸면 된다. 여기서 최대가 두 수 가운데 하나라는 것([[absolute-value]]의 (10))을 썼다.

**(2).** (i) $z$가 두 공에 모두 든다고 하자. (1)에 의해 두 공의 중심을 $z$로 바꾸어도 된다. $r \le s$이면 [[open-ball|열린 공]]의 (2)에 의해 $B(z, r) \subseteq B(z, s)$이고 $C(z, r) \subseteq C(z, s)$이며, 같은 항목의 (1)에 의해 $B(z, r) \subseteq B(z, s) \subseteq C(z, s)$이다. $s < r$이면 같은 항목의 (2)에 의해 $C(z, s) \subseteq B(z, r)$이다.

(ii) $d(x, y) < r$이면 $y$는 두 공에 모두 들므로 두 공은 만난다. $d(x, y) \ge r$이라 하고 $u \in B(x, r)$, $v \in B(y, r)$이라 하자. $d(u, x) < r \le d(x, y)$이므로 [[ultrametric-space|초거리 공간]]의 (2)의 (i)에 의해 $d(u, y) = d(x, y)$이다. 또 $d(y, v) < r \le d(u, y)$이므로 같은 까닭으로 $d(u, v) = d(u, y) = d(x, y)$이다. 특히 $d(u, v) \ge r > 0$이므로 $u \ne v$이고, 두 공은 만나지 않는다.

(iii) $d(x, x) = 0 < r$이고 $d(x, y) = d(y, x)$이다. $d(x, y) < r$이고 $d(y, z) < r$이면 $d(x, z) \le \max\{d(x, y),\ d(y, z)\} < r$이다. 따라서 $d(x, y) < r$은 동치관계이다. $x$를 포함하는 [[equivalence-class|동치류]]는 $d(z, x) < r$인 $z$ 전체의 집합이고 이것은 $B(x, r)$이다. $\le$일 때도 같다. 마지막 문장은 (i)을 $r = s$로 두 번 쓰면 나온다.

**(3).** $B(x, r)$는 [[open-ball-is-open|열린 공은 열린집합이다]]의 (1)에 의해 열린집합이다. $y \notin B(x, r)$이면 $d(x, y) \ge r$이므로 (2)의 (ii)에 의해 $B(y, r) \cap B(x, r) = \emptyset$이다. 따라서 [[open-set-in-metric-space|거리공간의 열린집합과 닫힌집합]]의 (3)에 의해 $B(x, r)$는 닫힌집합이다.

$C(x, r)$는 [[open-ball-is-open|열린 공은 열린집합이다]]의 (2)에 의해 닫힌집합이다. $y \in C(x, r)$이면 (1)에 의해 $B(y, r) \subseteq C(y, r) = C(x, r)$이므로 $C(x, r)$는 열린집합이다.

$\{y \in X : d(x, y) = r\} = C(x, r) \cap (X - B(x, r))$이다. $C(x, r)$와 $X - B(x, r)$는 모두 열린집합이면서 닫힌집합이므로, 그 교집합도 [[open-sets-of-a-metric-space|거리공간의 열린집합의 성질]]의 (3)과 (5)의 (ii)에 의해 열린집합이면서 닫힌집합이다.

**(4).** $A$가 $X$의 연결 부분집합이고 $a, b \in A$이며 $a \ne b$라 하자. $r = d(a, b) > 0$이고 $U = B(a, r)$, $V = X - U$로 두면 (3)에 의해 $U$와 $V$는 열린집합이고 $U \cap V = \emptyset$, $U \cup V = X$이다. [[connected-space|연결공간]]의 (4)의 (ii)에 의해 $A \subseteq U$이거나 $A \subseteq V$이다. 그러나 $a \in U$이고, $d(a, b) = r$이므로 $b \in V$이다. 모순이다. 따라서 $A$에는 서로 다른 두 점이 없고, [[totally-disconnected-space|완전 비연결 공간]]의 (1)에 의해 $X$는 완전 비연결이다.

**(5).** $y, z \in C(x, r)$이면 $d(y, z) \le \max\{d(y, x),\ d(x, z)\} \le r$이다. [[diameter|지름]]의 (5)에 의해 $C(x, r)$는 공집합이 아니고 유계이므로, 같은 항목의 (2)의 (iii)에 의해 $\operatorname{diam} C(x, r) \le r$이다. $B(x, r) \subseteq C(x, r)$이므로 같은 항목의 (4)에 의해 $\operatorname{diam} B(x, r) \le r$이다.
:::

## 예시와 반례

:::example[3진 거리의 정수를 세 공으로 나누기]
정수의 집합 $\mathbb{Z}$에 $3$진 거리의 부분공간 거리를 줍시다. 정수 $a$에 대하여 $B(a, 1)$은 $|b - a|_3 < 1$인 정수 $b$ 전체, 곧 $3 \mid b - a$인 $b$ 전체입니다. 그래서 $B(0, 1)$은 $3$의 배수 전체이고 $B(0, 1) = B(3, 1) = B(-6, 1)$입니다. 중심으로 $0$을 쓰든 $3$을 쓰든 같은 공입니다. 모든 정수는 $3$으로 나눈 나머지에 따라 $B(0, 1)$, $B(1, 1)$, $B(2, 1)$ 가운데 정확히 하나에 듭니다. 서로 다른 두 공에서 하나씩 잡은 정수의 거리는 언제나 $1$입니다.
:::

:::counterexample[실수의 두 구간]
보통 거리를 준 $\mathbb{R}$에서는 (1)과 (2)가 모두 깨집니다. $1 \in B(0, 2) = (-2, 2)$이지만 $B(1, 2) = (-1, 3)$은 $B(0, 2)$와 다른 집합입니다. 두 공은 만나지만 어느 쪽도 다른 쪽에 포함되지 않습니다.
:::

:::counterexample[완전 비연결이지만 초거리 공간은 아닌 것]
(4)의 거꾸로는 성립하지 않습니다. 보통 거리의 부분공간 거리를 준 $\mathbb{Q}$는 [[totally-disconnected-space|완전 비연결 공간]]의 (5)에 의해 완전 비연결이지만, 서로 다른 세 점이 있으므로 [[ultrametric-space|초거리 공간]]의 (4)의 (iv)에 의해 초거리 공간이 아닙니다.
:::

## 확인 질문

:::check[초거리 공간에서 반지름이 $r$인 열린 공의 지름이 $r$보다 작을 수 있을까요?]
있습니다. 한 점 공간에서는 모든 공의 지름이 $0$입니다. 이산 거리를 준 집합에서도 $B(x, 1) = \{x\}$이므로 지름이 $0$입니다. (5)는 지름이 $r$ 이하라는 것만 말합니다.
:::

:::check[초거리 공간에서 $d(x, y) = 1$일 때 $C(x, 1)$과 $B(y, 1)$은 어떤 위치에 있을까요?]
$B(y, 1) \subseteq C(x, 1)$입니다. $y$는 두 공에 모두 들고 반지름이 같으므로 (2)의 (i)에서 나옵니다. 반면 $B(x, 1)$과 $B(y, 1)$은 (2)의 (ii)에 의해 만나지 않습니다.
:::
