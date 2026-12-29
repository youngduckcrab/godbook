---
title: 루자 거리
title_en: Ruzsa Distance
aliases: [두 집합의 루자 거리, Ruzsa distance]
kind: definition
field: combinatorics
msc: ["11B13", "11B30"]
level: undergrad
summary: 아벨군의 공집합이 아닌 두 유한집합 A, B 에 대하여 A 와 −B 의 덧셈집합의 크기를 두 집합의 크기의 곱의 제곱근으로 나눈 것의 로그를 루자 거리라 한다. 음수가 아니고 대칭이며 삼각부등식을 만족하지만, 값이 0 인 것은 두 집합이 같은 부분군의 잉여류일 때라는 것을 증명한다.
requires: [group, sumset, natural-logarithm, square-root-exists, finite-set, left-coset, ruzsa-triangle-inequality, laws-of-logarithm, stabilizer-of-a-set, integers-modulo-n]
sources:
  - ref: sanders-structure-of-set-addition
    loc: "3. Plünnecke's inequality, Lemma 3.4 뒤의 문단, p. 9"
    checked: original
    note: "출처는 루자의 삼각부등식을 군의 집합들 위의 어떤 유사거리(pseudo-metric)의 삼각부등식으로 볼 수 있고 그것을 루자 거리(Ruzsa distance)라 부른다고 적은 뒤 정의는 다른 책으로 미룬다. 따라서 정의의 식은 이 출처에서 가져온 것이 아니다. 이 항목의 (5)가 보이듯 자기 자신과의 값이 0 이 아닐 수 있으므로, 이 사이트는 유사거리라는 말을 쓰지 않는다."
  - ref: afp-additive-combinatorics
    loc: "Pluennecke_Ruzsa_Inequality.thy:371–372 (Ruzsa_distance), 374–403 (Ruzsa_triangle_ineq2)"
    checked: original
    note: "형식 정의는 |A − B|/(√|A|·√|B|) 자체이고 로그를 취하지 않는다. 그래서 삼각부등식이 곱의 꼴이다. 이 항목의 d(A, B) 는 그 수의 자연로그이고, 곱의 꼴이 합의 꼴 (3)이 된다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 덧셈 표기로 쓰는 [[group|아벨군]]이라 하자. 덧셈집합 $A + B$와 $-A$, 평행이동 $x + A$는 [[sumset|덧셈집합]]의 것이고, $\ln$은 [[natural-logarithm|자연로그]], $\sqrt{\ }$는 [[square-root-exists|제곱근]]이다.

**정의.** $A$, $B$가 $G$의 공집합이 아닌 [[finite-set|유한]] 부분집합일 때
$$
d(A, B) = \ln\left(\frac{|A + (-B)|}{\sqrt{|A|\,|B|}}\right)
$$
를 $A$와 $B$의 **루자 거리**(Ruzsa distance)라 한다. $A + (-B)$는 공집합이 아니므로 로그 안의 수는 양수이다. 이름은 거리이지만, 거리공간의 거리의 조건을 모두 만족하지는 않는다((5)).

다음이 성립한다. 아래에서 $A$, $B$, $C$는 $G$의 공집합이 아닌 유한 부분집합이고 $x, y \in G$이다.

1. (범위) $0 \le d(A, B) \le \tfrac{1}{2}\ln(|A|\,|B|)$이다.
2. (대칭과 평행이동) $d(A, B) = d(B, A) = d(-A, -B)$이고 $d(x + A, y + B) = d(A, B)$이다.
3. (삼각부등식) $d(B, C) \le d(B, A) + d(A, C)$이다.
4. (한 집합에서 얻는 값)
   - (i) $d(A, A) = \ln\dfrac{|A + (-A)|}{|A|}$이고 $d(A, -A) = \ln\dfrac{|A + A|}{|A|}$이다.
   - (ii) $d(A, A) \le 2\,d(A, -A)$이다.
5. (값이 $0$일 때) $d(A, B) = 0$인 것은 정확히 $A$와 $B$가 $G$의 같은 부분군의 [[left-coset|잉여류]]일 때이다. 특히 $d(A, A) = 0$인 것은 정확히 $A$가 $G$의 어떤 부분군의 잉여류일 때이다.
:::

:::english
Let $G$ be an abelian group written additively. The sumset $A + B$, the set $-A$ and the translate $x + A$ are as in the entry on sumsets, $\ln$ is the natural logarithm and $\sqrt{\ }$ is the square root.

**Definition.** For nonempty finite subsets $A$, $B$ of $G$,
$$
d(A, B) = \ln\left(\frac{|A + (-B)|}{\sqrt{|A|\,|B|}}\right)
$$
is called the **Ruzsa distance** between $A$ and $B$. Since $A + (-B)$ is not empty, the number inside the logarithm is positive. In spite of its name it does not satisfy all the conditions for the distance of a metric space (see (5)).

The following hold. Below, $A$, $B$, $C$ are nonempty finite subsets of $G$ and $x, y \in G$.

1. (Range) $0 \le d(A, B) \le \tfrac{1}{2}\ln(|A|\,|B|)$.
2. (Symmetry and translates) $d(A, B) = d(B, A) = d(-A, -B)$ and $d(x + A, y + B) = d(A, B)$.
3. (Triangle inequality) $d(B, C) \le d(B, A) + d(A, C)$.
4. (Values from one set)
   - (i) $d(A, A) = \ln\dfrac{|A + (-A)|}{|A|}$ and $d(A, -A) = \ln\dfrac{|A + A|}{|A|}$.
   - (ii) $d(A, A) \le 2\,d(A, -A)$.
5. (When the value is $0$) $d(A, B) = 0$ exactly when $A$ and $B$ are cosets of the same subgroup of $G$. In particular $d(A, A) = 0$ exactly when $A$ is a coset of some subgroup of $G$.
:::

## 직관

두 집합이 얼마나 "같은 결을 따라 놓여 있는가"를 재는 수입니다. $A$의 원소에서 $B$의 원소를 뺀 것들이 많이 겹치면 $A + (-B)$가 작고 $d(A, B)$도 작습니다. 겹치는 것이 하나도 없으면 $|A + (-B)| = |A|\,|B|$이고, 이때 $d(A, B)$는 (1)의 위쪽 끝이 됩니다.

크기를 $\sqrt{|A|\,|B|}$로 나누는 까닭은 두 집합의 크기를 공평하게 다루기 위해서입니다. 로그를 취하면 [[ruzsa-triangle-inequality|루자 삼각부등식]]의 곱이 합으로 바뀌어, 도시 $B$에서 $A$를 거쳐 $C$로 가는 길이 곧장 가는 길보다 짧지 않다는 꼴의 부등식 (3)이 됩니다.

비유가 어긋나는 곳도 있습니다. 거리공간에서는 한 점에서 자기 자신까지의 거리가 $0$이고, 거리가 $0$이면 같은 점입니다. 루자 거리는 둘 다 만족하지 않습니다. 어떤 집합에서 자기 자신까지의 값 $d(A, A)$는 $A$가 부분군의 잉여류에서 얼마나 벗어났는지를 재고, 평행이동만 다른 두 잉여류 사이의 값은 $0$입니다.

## 성질의 증명

:::proof
$q(A, B) = |A + (-B)| / \sqrt{|A|\,|B|}$로 쓰면 $d(A, B) = \ln q(A, B)$이다. $A$와 $B$는 공집합이 아니므로 $|A|$, $|B|$는 $1$ 이상이다.

**(1)** $m = \max\{|A|, |B|\}$이라 하자. 덧셈집합의 (4)와 (3)의 (iii)에 의해 $m \le |A + (-B)| \le |A|\,|B|$이다. $|A|\,|B| \le m \cdot m$이므로 $\sqrt{|A|\,|B|} \le m$이다(제곱근의 존재의 (2)). 따라서 $1 \le q(A, B)$이고, $|A|\,|B| = \sqrt{|A|\,|B|}\,\sqrt{|A|\,|B|}$이므로 $q(A, B) \le \sqrt{|A|\,|B|}$이다. 자연로그의 (1)과 (3)에 의해 $0 \le d(A, B) \le \ln\sqrt{|A|\,|B|}$이고, [[laws-of-logarithm|로그의 성질]]의 (4)에 의해 오른쪽은 $\frac{1}{2}\ln(|A|\,|B|)$이다.

**(2)** 덧셈집합의 (1)의 (iii)에 의해 $B + (-A) = -(A + (-B))$이고 $(-A) + (-(-B)) = -(A + (-B))$이다. 또 덧셈집합의 (3)의 (i)에 의해 $(x + A) + (-(y + B)) = (x - y) + (A + (-B))$이다. 덧셈집합의 (3)의 (iii)에 의해 부호를 바꾸거나 평행이동해도 원소의 개수는 그대로이므로 분자와 분모가 모두 변하지 않는다.

**(3)** 루자 삼각부등식의 (1)의 양변을 양수 $|A|\sqrt{|B|\,|C|}$로 나누면, $|A| = \sqrt{|A|}\sqrt{|A|}$이고 제곱근은 곱과 바꿀 수 있으므로
$$
q(B, C) \le q(B, A)\,q(A, C)
$$
이다. 자연로그의 (3)과 로그의 성질의 (1)에 의해 $d(B, C) \le d(B, A) + d(A, C)$이다.

**(4)** (i) $\sqrt{|A|\,|A|} = |A|$이고(제곱근의 존재의 (2)), $|-A| = |A|$이며 $A + (-(-A)) = A + A$이다. (ii) (3)에서 $B = C = A$로 두고 $A$ 자리에 $-A$를 넣으면 $d(A, A) \le d(A, -A) + d(-A, A)$이고, (2)에 의해 오른쪽은 $2\,d(A, -A)$이다.

**(5)** 자연로그의 (1)과 (3)에 의해 $d(A, B) = 0$인 것은 $q(A, B) = 1$, 곧 $|A + (-B)| = \sqrt{|A|\,|B|}$인 것과 같다.

이 등식을 가정하고 (1)의 증명의 $m$을 쓰자. $m \le |A + (-B)| = \sqrt{|A|\,|B|} \le m$이므로 $|A + (-B)| = m$이고 $|A|\,|B| = m \cdot m$이다. $|A| \le m$, $|B| \le m$이므로 $|A| = |B| = m$이다. 하나라도 $m$보다 작으면 곱이 $m \cdot m$보다 작기 때문이다. 따라서 $|A + (-B)| = |A| = |-B|$이고, [[stabilizer-of-a-set|집합의 안정자]]의 (3)의 (iii)에 의해 $A$와 $-B$는 같은 부분군 $H$의 잉여류이다. $-B = b + H$이면 $B = (-b) + (-H) = (-b) + H$이므로(덧셈집합의 (3)의 (i), (8)의 (i)) $B$도 $H$의 잉여류이다.

거꾸로 $A = a + H$, $B = b + H$이면 $H$는 유한집합이고 $|A| = |B| = |H|$이다. $A + (-B) = (a - b) + (H + (-H)) = (a - b) + H$이므로 $|A + (-B)| = |H| = \sqrt{|A|\,|B|}$이다. 둘째 문장은 $B = A$인 경우이다.
:::

## 예시와 반례

:::example[한 점까지의 루자 거리]
$x \in G$이면 $A + (-\{x\})$는 $A$의 평행이동이므로 $d(A, \{x\}) = \ln\dfrac{|A|}{\sqrt{|A|}} = \tfrac{1}{2}\ln|A|$입니다. 그래서 (1)의 위쪽 어림은 (3)에서 한 점 $\{x\}$를 거쳐 간 것과 같습니다.
:::

:::example[부분군과 그 안의 부분군]
$\mathbb{Z}_{12}$([[integers-modulo-n|법 12의 정수]])에서 $A = \{[0], [2], [4], [6], [8], [10]\}$, $B = \{[0], [6]\}$이라 합시다. $B \subseteq A$이고 $A$는 부분군이므로 $A + (-B) = A$입니다. 따라서 $d(A, B) = \ln\dfrac{6}{\sqrt{12}} = \ln\sqrt{3}$입니다. 두 집합이 모두 부분군이지만 서로 다른 부분군이어서 값이 $0$이 아닙니다.
:::

:::counterexample[자기 자신까지의 값이 0이 아닌 예]
$\mathbb{Z}$에서 $A = \{0, 1\}$이면 $A + (-A) = \{-1, 0, 1\}$이므로 $d(A, A) = \ln\frac{3}{2} > 0$입니다.
:::

:::counterexample[다른 집합인데 값이 0인 예]
$\mathbb{Z}$에서 $A = \{0\}$, $B = \{5\}$이면 $A \ne B$이지만 $d(A, B) = \ln\frac{1}{1} = 0$입니다. 둘은 부분군 $\{0\}$의 잉여류입니다.
:::

## 확인 질문

:::check[$n$이 자연수이고 $A = \{1, 2, \dots, n\} \subseteq \mathbb{Z}$이면 $d(A, A)$는 얼마이고, $n$이 커지면 얼마를 넘지 않나요?]
$A + (-A) = \{-(n - 1), \dots, n - 1\}$은 원소가 $2n - 1$개이므로 $d(A, A) = \ln\dfrac{2n - 1}{n}$입니다. $\dfrac{2n - 1}{n} = 2 - \dfrac{1}{n} < 2$이므로 모든 $n$에서 $\ln 2$보다 작습니다.
:::

:::check[$d(A, B) = 0$이고 $d(B, C) = 0$이면 $d(A, C) = 0$인가요?]
그렇습니다. (1)과 (3)에 의해 $0 \le d(A, C) \le d(A, B) + d(B, C) = 0$입니다.
:::
