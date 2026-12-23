---
title: 다이어그램의 동치
title_en: Equivalence of Link Diagrams
aliases: [동치인 다이어그램, 자명한 매듭 다이어그램, 매듭의 동치, equivalent link diagrams, trivial knot diagram, unknot diagram]
kind: theorem
field: low-dimensional-topology
msc: ["57K10", "57K12"]
level: undergrad
summary: 이름 바꾸기와 세 가지 라이데마이스터 움직임, 그리고 그것을 거꾸로 한 조작을 유한 번 이어 서로 옮길 수 있는 두 다이어그램을 동치라고 정의한다. 동치인 다이어그램은 성분의 수가 같고, 교차점의 수는 다를 수 있다.
requires: [set, equivalence-relation, function, finite-set, mathematical-induction, prime-number, well-ordering-principle, link-diagram, link-diagram-examples, deleting-passes, reidemeister-moves]
proof: full
sources:
  - ref: goussarov-polyak-viro-virtual-knots
    loc: "1.2–1.3, pp. 2–4; Theorem 1.A, p. 4"
    checked: original
    note: "출처는 3쪽에서 가상 매듭을, 라이데마이스터 움직임과 가상 움직임으로 오갈 수 있는 가상 매듭 다이어그램끼리 묶은 동치류로 정한다. 4쪽의 Theorem 1.A 는 가우스 다이어그램이 가상 매듭 다이어그램을 가상 움직임을 빼고 정한다고 진술하고, 이어서 가상 매듭을 가우스 다이어그램의 움직임으로 묶은 동치류로 보아도 된다고 적는다. 이 항목의 동치는 가우스 다이어그램 쪽의 정의를 성분이 여럿인 자료에 그대로 쓴 것이다."
  - ref: kauffman-knot-diagrammatics
    loc: "7절, p. 67 (텍스트 2393–2400줄); 2절, p. 2 (텍스트 74–80줄)"
    checked: original
    note: "출처는 7절에서 가상 동치가 'the equivalence relation generated on the collection of oriented Gauss codes modulo an abstract set of Reidemeister moves on the codes' 와 같다고 적는다. 2절은 평면의 그림에 대한 라이데마이스터 정리를 진술한다. 이 항목은 그 정리를 진술하거나 쓰지 않는다."
  - ref: boden-virtual-knot-groups
    loc: "1절, p. 4"
    checked: original
    note: "출처는 라이데마이스터 움직임의 열로 이어지는 두 가우스 다이어그램을 'virtually isotopic' 이라 하고, 가상 연환을 그 동치류로 정할 수 있다고 적는다. 성분이 여럿인 경우까지 한 번에 말하는 점이 이 항목의 동치와 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
다이어그램, 성분의 수, 매듭 다이어그램, $\bigcirc$, 동형은 [[link-diagram|연환 다이어그램]]의 것이고, R1, R2, R3은 [[reidemeister-moves|라이데마이스터 움직임]]의 것이다.

**동치.** $D$, $E$가 다이어그램이라 하자. 정수 $n \ge 0$과 다이어그램의 열 $D_0, D_1, \dots, D_n$이 있어 $D_0 = D$, $D_n = E$이고, $1 \le i \le n$인 모든 $i$에서 다음 셋 가운데 하나가 성립하면 $D$와 $E$가 **동치**(equivalent)라 하고 $D \sim E$로 쓴다.

- (가) $D_{i-1}$과 $D_i$가 동형이다.
- (나) $D_{i-1}$에서 R1, R2, R3 가운데 하나로 $D_i$를 얻는다.
- (다) $D_i$에서 R1, R2, R3 가운데 하나로 $D_{i-1}$을 얻는다.

(다)로 가는 것을 움직임을 **거꾸로** 한다고 말한다. $\bigcirc$와 동치인 다이어그램을 **자명한 매듭 다이어그램**이라 한다.

$C$가 어떤 유한집합이어도 되므로 다이어그램 전체를 모은 집합을 만들지 않는다. 다음은 다이어그램마다 성립하는 문장이다.

1. (동치관계의 세 성질) 모든 다이어그램 $D$, $E$, $F$에서 $D \sim D$이고, $D \sim E$이면 $E \sim D$이며, $D \sim E$이고 $E \sim F$이면 $D \sim F$이다.
2. (성분의 수) $D \sim E$이면 $D$와 $E$의 성분의 수가 같다. 특히 매듭 다이어그램과 동치인 다이어그램은 매듭 다이어그램이고, 자명한 매듭 다이어그램은 매듭 다이어그램이다.
3. (교차점 없는 다이어그램) $j \ge 1$, $k \ge 1$이 정수일 때, 교차점이 없고 교차점 없는 원이 각각 $j$개, $k$개인 두 다이어그램이 동치인 것은 정확히 $j = k$일 때이다.
4. (교차점이 하나 이하인 매듭) 교차점이 하나 이하인 매듭 다이어그램은 자명한 매듭 다이어그램이다.
:::

:::english
Diagrams, the number of components, knot diagrams, $\bigcirc$ and isomorphisms are as in the entry on link diagrams, and R1, R2, R3 are the Reidemeister moves.

**Equivalence.** Let $D$ and $E$ be diagrams. If there are an integer $n \ge 0$ and a sequence of diagrams $D_0, D_1, \dots, D_n$ with $D_0 = D$ and $D_n = E$ such that for every $i$ with $1 \le i \le n$ one of the following three holds, then $D$ and $E$ are called **equivalent**, and we write $D \sim E$.

- (a) $D_{i-1}$ and $D_i$ are isomorphic.
- (b) $D_i$ is obtained from $D_{i-1}$ by one of R1, R2, R3.
- (c) $D_{i-1}$ is obtained from $D_i$ by one of R1, R2, R3.

In case (c) we say that a move is made **backwards**. A diagram equivalent to $\bigcirc$ is called a **trivial knot diagram**.

Since $C$ may be any finite set, we do not form a set of all diagrams. The following are statements that hold for each diagram.

1. (The three properties of an equivalence relation) For all diagrams $D$, $E$, $F$: $D \sim D$; if $D \sim E$ then $E \sim D$; and if $D \sim E$ and $E \sim F$ then $D \sim F$.
2. (Number of components) If $D \sim E$, then $D$ and $E$ have the same number of components. In particular, a diagram equivalent to a knot diagram is a knot diagram, and a trivial knot diagram is a knot diagram.
3. (Diagrams without crossings) Let $j \ge 1$ and $k \ge 1$ be integers. The two diagrams without crossings having $j$ and $k$ circles without crossings, respectively, are equivalent exactly when $j = k$.
4. (Knots with at most one crossing) A knot diagram with at most one crossing is a trivial knot diagram.
:::

## 직관

블록 쌓기에 견주면, 세 움직임은 허락된 손동작이고 동치는 허락된 손동작만으로 이 모양을 저 모양으로 바꿀 수 있다는 말입니다. 손동작을 거꾸로 해도 되므로 갈 수 있으면 돌아올 수도 있고, 여러 번 해도 되므로 중간 모양을 거쳐 가도 됩니다. (1)의 세 성질이 이것입니다.

정의에는 "몇 번 안에"라는 말이 없습니다. 교차점이 많은 다이어그램이 풀리는지 알아보려고 움직임을 백 번 해 보았는데 풀리지 않았다면, 백한 번째에 풀릴지도 모릅니다. 게다가 도중에 교차점을 늘려야 할 수도 있습니다. 그래서 두 다이어그램이 동치라는 것은 움직임의 열을 보여 주면 되지만, 동치가 아니라는 것은 이런 시도로 증명되지 않습니다. (2)는 동치가 아님을 보이는 가장 간단한 도구입니다. 성분의 수는 어느 움직임에서도 변하지 않으므로, 성분의 수가 다르면 아무리 여러 번 움직여도 서로 옮길 수 없습니다.

## 증명

:::idea
(1)은 열을 뒤집거나 이어 붙인다. (2)는 열의 한 걸음마다 성분의 수가 그대로라는 것을 모은다. (3)과 (4)는 (2)와 정의에서 곧 나온다.
:::

:::hint
$D_0, \dots, D_n$을 뒤집어 $D_n, \dots, D_0$으로 읽으면 (나)와 (다)가 서로 바뀝니다. (가)는 [[link-diagram|연환 다이어그램]]의 3에 의해 뒤집어도 (가)입니다.
:::

:::proof
**(1)** $n = 0$이고 $D_0 = D$인 열은 조건을 만족하므로 $D \sim D$이다. $D_0, \dots, D_n$이 $D \sim E$를 주는 열이면 $D_n, \dots, D_0$을 생각한다. 이웃한 두 다이어그램 사이에서 (나)는 (다)로, (다)는 (나)로 바뀌고, (가)는 [[link-diagram|연환 다이어그램]]의 3의 (i)에 의해 그대로이다. 따라서 $E \sim D$이다. $D \sim E$를 주는 열 $D_0, \dots, D_n$과 $E \sim F$를 주는 열 $E_0, \dots, E_m$이 있으면 $D_n = E = E_0$이므로 $D_0, \dots, D_n, E_1, \dots, E_m$이 $D \sim F$를 준다.

**(2)** $D_0, \dots, D_n$을 $D \sim E$를 주는 열이라 하자. $1 \le i \le n$에서 $D_{i-1}$과 $D_i$의 성분의 수는 같다. (가)이면 연환 다이어그램의 3의 (ii)에 의해, (나)와 (다)이면 [[reidemeister-moves|라이데마이스터 움직임]]의 1에 의해 그렇다. [[mathematical-induction|귀납법]]에 의해 $D_0$과 $D_n$의 성분의 수가 같다. 매듭 다이어그램은 성분의 수가 $1$인 다이어그램이고 $\bigcirc$의 성분의 수가 $1$이므로 나머지 말이 따른다.

**(3)** 교차점이 없는 다이어그램의 성분의 수는 교차점 없는 원의 개수이다(연환 다이어그램의 1). 두 다이어그램이 동치이면 (2)에 의해 $j = k$이다. $j = k$이면 연환 다이어그램의 4에 의해 두 다이어그램이 같으므로 (1)에 의해 동치이다.

**(4)** 교차점이 없는 매듭 다이어그램은 연환 다이어그램의 4에 의해 $\bigcirc$이다. $D$가 교차점이 $c$ 하나인 매듭 다이어그램이면 $P_C = \{c_o, c_u\}$이고, 궤도가 하나 이상 있으므로 성분의 수 $|\operatorname{Orb}(\nu)| + k$가 $1$이라는 것에서 궤도가 꼭 하나이다. 따라서 $\nu$는 항등치환이 아니고 $\nu(c_o) = c_u$이다. $c$에 R1을 하면 교차점이 없는 다이어그램 $D - \{c\}$를 얻고, 라이데마이스터 움직임의 1에 의해 그 성분의 수는 $1$이다. 곧 $D - \{c\} = \bigcirc$이고 $D \sim \bigcirc$이다.
:::

## 예시와 반례

:::example[교차점이 넷인 자명한 매듭 다이어그램]
O1+ O2− U3+ U1+ U2− O3+ O4+ U4+를 풀어 봅시다. $\nu(4_o) = 4_u$이므로 4에 R1을 해서 O1+ O2− U3+ U1+ U2− O3+를 얻습니다. $\nu(1_o) = 2_o$, $\nu(1_u) = 2_u$이고 1과 2의 부호가 반대이므로 R2로 둘을 지워 U3+ O3+를 얻습니다. 마지막으로 3에 R1을 해서 $\bigcirc$를 얻습니다. 따라서 이 다이어그램은 자명한 매듭 다이어그램입니다.
:::

:::example[세 번째 움직임이 길을 여는 경우]
O1+ O2− U1+ O3− U4+ U3− U2− O4+에서는 R1도 R2도 바로 할 수 없습니다. 그런데 $\nu(1_o) = 2_o$, $\nu(1_u) = 3_o$, $\nu(3_u) = 2_u$이므로 $\alpha = \beta = 1$, $\gamma = -1$입니다. $\alpha\varepsilon_2 = -1 = \beta\varepsilon_3$이고 $\gamma\varepsilon_2 = 1 = \beta\varepsilon_1$이므로 1, 2, 3에 R3을 할 수 있고, 결과는 다음과 같습니다.

> O2− O1+ O3− U1+ U4+ U2− U3− O4+

이제 $\nu(4_o) = 2_o$, $\nu(4_u) = 2_u$이고 4와 2의 부호가 반대이므로 R2로 둘을 지워 O1+ O3− U1+ U3−을 얻고, R2를 한 번 더 해서 $\bigcirc$를 얻습니다. R3은 교차점의 수를 줄이지 않지만, 줄이는 움직임을 할 수 있는 자리를 만들어 줍니다.
:::

:::counterexample[동치여도 교차점의 수는 다를 수 있다]
O1+ U1+의 교차점은 하나이고 $\bigcirc$의 교차점은 없지만 (4)에 의해 둘은 동치입니다. 교차점 없는 원의 개수도 $0$과 $1$로 다릅니다. 동형일 때 같았던 두 수가 동치에서는 달라질 수 있습니다. 성분의 수는 둘 다 $1$입니다.
:::

:::counterexample[성분의 수가 다르면 동치가 아니다]
호프 연환의 다이어그램 (O1+ U2+)(O2+ U1+)과 오른손 세잎매듭의 다이어그램은 성분의 수가 $2$와 $1$이므로([[link-diagram-examples|다이어그램의 예]]의 2) 동치가 아닙니다. 그런데 호프 연환과 $\bigcirc\bigcirc$는 성분의 수가 둘 다 $2$입니다. (2)만으로는 두 다이어그램이 동치인지 아닌지 말할 수 없습니다.
:::

## 확인 질문

:::check[두 가지 길로 풀기]
O1+ O2− U2− U1+을 R1만 써서 풀어 보고, R2를 써서도 풀어 보세요.

**답.** $\nu(2_o) = 2_u$이므로 2에 R1을 하면 O1+ U1+이고, 1에 R1을 하면 $\bigcirc$입니다. 또 $\nu(1_o) = 2_o$, $\nu(2_u) = 1_u$이고 부호가 반대이므로 R2를 한 번 해서 $\bigcirc$를 얻습니다. 같은 두 다이어그램을 잇는 움직임의 열은 하나가 아닙니다.
:::

:::check[부호만 다른 다이어그램]
O1+ U1+과 O1− U1−은 동형인가요? 동치인가요?

**답.** 동형이 아닙니다. 동형은 부호를 지키는데 교차점이 하나씩뿐이고 부호가 다릅니다. 동치이기는 합니다. (4)에 의해 둘 다 $\bigcirc$와 동치이고, (1)에 의해 서로 동치입니다.
:::
