---
title: 루자 삼각부등식
title_en: Ruzsa Triangle Inequality
aliases: [루자의 삼각부등식, Ruzsa's triangle inequality, 차집합의 삼각부등식]
kind: theorem
field: combinatorics
msc: ["11B13", "11B30", "11P70"]
level: undergrad
summary: 아벨군의 세 유한집합 A, B, C 에 대하여 B 와 −C 의 덧셈집합의 크기에 |A| 를 곱한 것이 A 를 사이에 둔 두 덧셈집합의 크기의 곱을 넘지 않는다는 부등식을 증명한다. 부호를 바꾼 꼴과, 한 집합의 원소끼리의 차가 몇 개인지를 다른 집합과의 덧셈집합으로 누르는 꼴도 얻는다.
requires: [group, finite-set, sumset, double-counting, subset-of-finite-set, image-of-finite-set, counting-by-fibres, sum-over-a-finite-set, subgroup]
proof: full
sources:
  - ref: sanders-structure-of-set-addition
    loc: "3. Plünnecke's inequality, Lemma 3.4, p. 9"
    checked: original
    note: "출처는 |A − B| ≤ K|B| 이고 |B − C| ≤ L|B| 이면 |A + C| ≤ KL|B| 라는 꼴로 적고, 증명의 끝에서 |B||A + C| ≤ |A − B||B − C| 를 얻는다. 출처의 빼기 기호는 이 사이트의 A + (−B) 이다. 출처의 증명은 s = a(s) + c(s) 로 쓰고 (a(s) − b, b − c(s)) 의 두 성분을 더하면 s 가 된다고 하는데, 더한 값은 a(s) − c(s) 이다. 같은 논증은 C 를 −C 로 바꾼 부등식 |B||A + C| ≤ |A − B||B + C| 에서 통하고, 이것이 글자를 바꾼 (2)의 (ii)이다. 출처가 적은 부호 그대로의 부등식은 플뤼네케–루자 부등식 항목의 (3)의 (i)에 다른 방법으로 증명되어 있다. 출처는 덧셈집합의 원소마다 표현을 하나씩 대응시키고, 이 항목은 합이 d 인 쌍의 개수를 d 마다 어림해 더한다."
  - ref: petridis-plunnecke-estimates
    loc: "3 Plünnecke-Ruzsa Inequalities, 식 (3), p. 8; 4 The Non-Abelian Setting: Tao's Theorem, Lemma 4.2, p. 8"
    checked: original
    note: "식 (3)은 아벨군에서 |X||Y − Z| ≤ |X + Y||X + Z| 이고 이 항목의 (2)의 (i)이다. Lemma 4.2 는 아벨군이 아닐 수도 있는 군에서의 꼴이다. 출처는 둘을 증명 없이 인용한다."
  - ref: mathlib4-additive-combinatorics
    loc: "Mathlib/Combinatorics/Additive/PluenneckeRuzsa.lean:51–64 (ruzsa_triangle_inequality_div_div_div), 80–108 (부호를 바꾼 꼴)"
    checked: original
    note: "덧셈 표기로 읽으면 (1)과 (2)의 형식 증명이다. 54–64줄의 증명은 차 하나마다 그것을 만드는 쌍이 |B| 개 이상이라는 것을 세고, 이 항목의 증명은 같은 길을 섬유의 말로 적은 것이다."
  - ref: afp-additive-combinatorics
    loc: "Pluennecke_Ruzsa_Inequality.thy:318–367 (Ruzsa_triangle_ineq1)"
    checked: original
    note: "(1)과 같은 부등식의 형식 증명이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 덧셈 표기로 쓰는 [[group|아벨군]]이고 $A$, $B$, $C$가 $G$의 [[finite-set|유한]] 부분집합이라 하자. 공집합이어도 된다. $A + B$와 $-A$는 [[sumset|덧셈집합]]의 것이다. 곧 $B + (-C)$는 $b - c$($b \in B$, $c \in C$) 꼴의 원소 전체의 집합이다. 다음이 성립한다.

1. (루자 삼각부등식)
   $$
   \begin{aligned}
   &|A|\,|B + (-C)| \\
   &\quad \le |B + (-A)|\,|A + (-C)|
   \end{aligned}
   $$
   이다.
2. (부호를 바꾼 꼴)
   - (i) $|A|\,|B + (-C)| \le |A + B|\,|A + C|$이다.
   - (ii) $|A|\,|B + C| \le |A + (-B)|\,|A + C|$이다.
3. (한 집합의 원소의 차)
   - (i) $|B|\,|A + (-A)| \le |A + B|^2$이다. 특히 $|A|\,|A + (-A)| \le |A + A|^2$이다.
   - (ii) $|B|\,|A + (-A)| \le |A + (-B)|^2$이다.
:::

:::english
Let $G$ be an abelian group written additively and let $A$, $B$, $C$ be finite subsets of $G$, possibly empty. $A + B$ and $-A$ are as in the entry on sumsets; that is, $B + (-C)$ is the set of all elements of the form $b - c$ ($b \in B$, $c \in C$). The following hold.

1. (Ruzsa triangle inequality)
   $$
   \begin{aligned}
   &|A|\,|B + (-C)| \\
   &\quad \le |B + (-A)|\,|A + (-C)|.
   \end{aligned}
   $$
2. (Forms with other signs)
   - (i) $|A|\,|B + (-C)| \le |A + B|\,|A + C|$.
   - (ii) $|A|\,|B + C| \le |A + (-B)|\,|A + C|$.
3. (Differences within one set)
   - (i) $|B|\,|A + (-A)| \le |A + B|^2$. In particular $|A|\,|A + (-A)| \le |A + A|^2$.
   - (ii) $|B|\,|A + (-A)| \le |A + (-B)|^2$.
:::

## 직관

$b - c$를 "$c$에서 $b$로 가는 이동"이라고 생각합니다. $A$의 원소 $a$를 하나 정하면 이 이동은 $a$를 거쳐 가는 두 이동 $b - a$와 $a - c$로 나뉩니다. 거쳐 갈 곳을 $|A|$가지로 고를 수 있으므로, $B + (-C)$의 원소 하나마다 두 이동의 쌍이 적어도 $|A|$개 생깁니다.

쌍의 두 성분을 더하면 원래의 이동 $b - c$가 되돌아옵니다. 그래서 서로 다른 이동에서 나온 쌍은 겹치지 않습니다. 쌍은 모두 $|B + (-A)|\,|A + (-C)|$개뿐이므로 (1)이 나옵니다. 거리의 삼각부등식처럼 중간 지점 $A$를 거치는 값으로 $B$와 $C$ 사이의 값을 누르는 꼴이어서 삼각부등식이라고 부릅니다.

이 부등식은 어떤 덧셈집합이 작다는 정보를 다른 덧셈집합으로 옮겨 줍니다. (3)은 $A$와 $B$의 덧셈집합이 작으면 $A$의 원소끼리의 차도 많지 않다는 것입니다. 모든 부호가 더하기인 꼴 $|A|\,|B + C| \le |A + B|\,|A + C|$는 (1)–(3)에 없습니다. $b + c = (b + a) + (c - a)$로 나누면 부호 하나가 빼기가 되어, 이 증명을 그대로 옮기면 (2)의 (ii)가 나오기 때문입니다.

## 증명

:::idea
$B + (-C)$의 원소 $d$마다, 합이 $d$인 쌍 $(u, v)$가 $(B + (-A)) \times (A + (-C))$ 안에 적어도 $|A|$개 있다는 것을 보이고 $d$에 걸쳐 더합니다.
:::

:::hint
$d = b - c$일 때 $A$의 원소 $a$를 써서 $d$를 두 원소의 합으로 나누어 보세요.
:::

:::hint
$d$가 다르면 합이 $d$인 쌍의 집합들은 서로소입니다. $a$가 다르면 $b - a$도 다릅니다.
:::

:::proof
**(1)** $D = B + (-C)$, $U = B + (-A)$, $V = A + (-C)$라 하자. 덧셈집합의 (4)와 (3)의 (iii)에 의해 셋은 유한집합이고, [[double-counting|두 가지로 세기]]의 (4)에 의해 $U \times V$는 유한집합이며 $|U \times V| = |U|\,|V|$이다.
$$
P = \{(u, v) \in U \times V : u + v \in D\}
$$
로 두고 $p : P \to D$를 $p(u, v) = u + v$로 정한다. $P$는 $U \times V$의 부분집합이므로 유한집합이고 $|P| \le |U|\,|V|$이다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)).

$d \in D$라 하자. $d = b - c$인 $b \in B$와 $c \in C$가 있다. $a \in A$에 $(b - a, a - c)$를 대응시키는 함수를 생각하면 $b - a \in U$, $a - c \in V$이고
$$
(b - a) + (a - c) = b - c = d
$$
이므로 그 값은 $d$ 위의 섬유 $p^{-1}(\{d\})$에 속한다. 이 함수는 단사이다. $b - a = b - a'$이면 $a = a'$이기 때문이다. 따라서 [[image-of-finite-set|유한집합의 상]]의 (2)와 유한집합의 부분집합의 (1)에 의해 $|p^{-1}(\{d\})| \ge |A|$이다.

[[counting-by-fibres|섬유로 나누어 세기]]의 (2)와 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (ii), (iv)에 의해
$$
\begin{aligned}
|U|\,|V| \ge |P| &= \sum_{d \in D} |p^{-1}(\{d\})| \\
&\ge \sum_{d \in D} |A| = |D|\,|A|
\end{aligned}
$$
이다. $A$나 $D$가 공집합이면 오른쪽 끝은 $0$이고 식은 그대로 성립한다.

**(2)** (i) 덧셈집합의 (1)의 (iii)에 의해 $-(-A) = A$이다. (1)의 $A$ 자리에 $-A$를 넣으면 $B + (-(-A)) = A + B$이고 $(-A) + (-C) = -(A + C)$이다. $|-A| = |A|$이고 $|-(A + C)| = |A + C|$이므로(덧셈집합의 (3)의 (iii)) 원하는 부등식이다. (ii) (1)의 $C$ 자리에 $-C$를 넣으면 $|A|\,|B + C| \le |B + (-A)|\,|A + C|$이다. $B + (-A) = -(A + (-B))$이므로 $|B + (-A)| = |A + (-B)|$이다.

**(3)** (i) (2)의 (i)에서 $A$, $B$, $C$ 자리에 차례로 $B$, $A$, $A$를 넣으면 $|B|\,|A + (-A)| \le |B + A|\,|B + A|$이다. 둘째 문장은 $B = A$인 경우이다. (ii) (1)에서 같은 자리에 $B$, $A$, $A$를 넣으면 $|B|\,|A + (-A)| \le |A + (-B)|\,|B + (-A)|$이고, 오른쪽의 두 수는 (2)의 (ii)의 증명에서 보았듯이 같다.
:::

## 예시와 반례

:::example[정수에서 셋을 더해 보기]
$\mathbb{Z}$에서 $A = \{0, 1, 3\}$, $B = \{0, 1\}$, $C = \{0, 2\}$라 합시다. $B + (-C) = \{-2, -1, 0, 1\}$, $B + (-A) = \{-3, -2, -1, 0, 1\}$, $A + (-C) = \{-2, -1, 0, 1, 3\}$입니다. (1)의 왼쪽은 $3 \cdot 4 = 12$이고 오른쪽은 $5 \cdot 5 = 25$입니다.
:::

:::example[등호가 성립하는 예]
$H$가 $G$의 유한한 [[subgroup|부분군]]이고 $A = B = C = H$이면 $H + (-H) = H$이므로(덧셈집합의 (8)의 (i)) (1)의 양쪽이 모두 $|H|^2$입니다.
:::

:::counterexample[곱하는 크기의 자리를 바꾼 예]
(1)의 왼쪽에 곱하는 것은 가운데에 놓인 집합의 크기 $|A|$입니다. 이것을 $|B|$로 바꾸면 거짓일 수 있습니다. $\mathbb{Z}$에서 $A = \{0\}$, $B = \{0, 1\}$, $C = \{0, 2\}$이면 $B + (-C) = \{-2, -1, 0, 1\}$이므로 $|B|\,|B + (-C)| = 8$이지만, $|B + (-A)|\,|A + (-C)| = 2 \cdot 2 = 4$입니다.
:::

## 확인 질문

:::check[$|A| = |B| = 20$이고 $|A + B| = 50$이면 $A$의 원소끼리의 차는 많아야 몇 개인가요?]
(3)의 (i)에 의해 $20 \cdot |A + (-A)| \le 50^2 = 2500$이므로 $|A + (-A)| \le 125$입니다. 덧셈집합의 (4)만 쓰면 $|A + (-A)| \le 400$까지만 알 수 있습니다.
:::

:::check[(1)에서 $A$가 원소 하나인 집합이면 무엇을 말하나요?]
$A = \{a\}$이면 $B + (-A)$와 $A + (-C)$는 $B$와 $-C$의 평행이동이므로 크기가 $|B|$와 $|C|$입니다. (1)은 $|B + (-C)| \le |B|\,|C|$가 되고, 이것은 덧셈집합의 (4)에 이미 있는 어림입니다.
:::
