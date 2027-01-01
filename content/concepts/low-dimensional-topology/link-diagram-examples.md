---
title: 다이어그램의 예
title_en: Examples of Link Diagrams
aliases: [오른손 세잎매듭, 8자 매듭, 호프 연환, 가상 세잎매듭, 가상 호프 연환, right-handed trefoil, figure-eight knot, Hopf link, virtual trefoil, virtual Hopf link]
kind: proposition
field: low-dimensional-topology
msc: ["57K10", "57K12"]
level: undergrad
summary: 이 강의에서 되풀이해 쓰는 다섯 다이어그램을 코드로 정한다. 오른손 세잎매듭과 8자 매듭과 가상 세잎매듭은 성분이 하나이고, 호프 연환과 가상 호프 연환은 성분이 둘이며, 다섯은 서로 동형이 아니다.
requires: [set, function, injective-surjective-bijective, inverse-function, number-of-elements-is-unique, symmetric-group, orbits-of-a-permutation, link-diagram]
proof: full
sources:
  - ref: kauffman-knot-diagrammatics
    loc: "3.3절의 Gauss diagram 문단과 Figure 30, p. 36 (텍스트 1185–1225줄)"
    checked: original
    note: "세잎매듭의 코드 '(o1+)(u2+)(o3+)(u1+)(o2+)(u3+)' 는 출처의 것과 같다. 출처는 이것을 'the positive trefoil diagram' 이라 부른다. Figure 30 의 아래쪽은 교차점이 넷인 매듭의 그림과 가우스 다이어그램이고, 원을 따라 읽은 이름과 위아래의 차례가 이 항목의 8자 매듭 코드와 같다. 부호는 그렇지 않다. 그림에서는 1과 2가 양, 3과 4가 음이고 이 항목에서는 그 반대이다."
  - ref: goussarov-polyak-viro-virtual-knots
    loc: "Figure 1, p. 1; Figure 2, p. 2; Figure 7, p. 6; 1.7, p. 7"
    checked: original
    note: "Figure 1 은 8자 매듭의 그림과 가우스 다이어그램이다. 가상(virtual)은 출처가 평면의 그림에서 나오지 않아도 되는 자료를 부르는 말이다(1.2절, p. 2). Figure 7 은 부호가 모두 양인 교차점 넷의 가상 매듭으로 이 항목의 가상 세잎매듭과 다르다. 1.7절은 성분이 둘인 연환에서 위로 지나는 성분에 따라 연결수가 두 가지라고 적는데, 가상 호프 연환은 그 차이가 가장 간단히 나타나는 자료이다. Figure 1 에서도 부호는 1과 2가 양, 3과 4가 음이다. Figure 2 는 실제 교차점 셋과 가상 교차점 하나가 있는 가상 매듭의 그림과 가우스 다이어그램이다."
  - ref: przytycki-3-coloring
    loc: "Definition 0.1, p. 1; Example 0.4, p. 2"
    checked: original
    note: "Example 0.4 는 교차점이 둘인 호프 연환의 두 그림을 'the right-handed Hopf link' 와 'the left-handed Hopf link' 라 부른다. 이 항목의 호프 연환은 두 부호가 모두 1 인 앞의 것이다. '겹친 두 원에서 읽은 호프 연환' 블록은 그 그림을 두 원의 식으로 적고 부호를 Definition 0.1 의 관례로 읽은 것이다."
  - ref: boden-virtual-knot-groups
    loc: "Figure 2, p. 4"
    checked: original
    note: "그림의 이름은 'The virtual trefoil and its Gauss diagram.' 이다. 두 화살이 엇갈리고 머리끼리 이웃하는 것은 이 항목의 가상 세잎매듭과 같고, 부호는 출처에서는 둘 다 음, 이 항목에서는 둘 다 양이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-23
---

:::statement
다이어그램 $(C, \varepsilon, \nu, k)$, 교차점, 통과 $c_o$, $c_u$, 성분의 수, 매듭 다이어그램, 코드, 동형은 [[link-diagram|연환 다이어그램]]의 것이다. 교차점의 이름은 정수 $1, 2, 3, 4$이다. 다음 다섯 코드가 정하는 다이어그램에 이름을 붙인다. 다섯 모두 $k = 0$이다.

- **오른손 세잎매듭**(right-handed trefoil)의 다이어그램: O1+ U2+ O3+ U1+ O2+ U3+
- **8자 매듭**(figure-eight knot)의 다이어그램: O1− U2− O3+ U4+ O2− U1− O4+ U3+
- **호프 연환**(Hopf link)의 다이어그램: (O1+ U2+)(O2+ U1+)
- **가상 세잎매듭**(virtual trefoil)의 다이어그램: O1+ O2+ U1+ U2+
- **가상 호프 연환**(virtual Hopf link)의 다이어그램: (O1+)(U1+)

다음이 성립한다.

1. (다이어그램이다) 다섯 코드에는 나오는 이름마다 위 통과와 아래 통과가 꼭 한 번씩 나오고 두 곳의 부호가 같다. 따라서 다섯은 각각 다이어그램 하나를 정한다.
2. (성분) 오른손 세잎매듭, 8자 매듭, 가상 세잎매듭의 다이어그램은 매듭 다이어그램이다. 호프 연환과 가상 호프 연환의 다이어그램은 성분의 수가 $2$이다.
3. (다섯은 서로 다르다) 다섯 다이어그램 가운데 어느 둘도 동형이 아니다.
4. (성분을 맞바꾸는 이름 바꾸기) 호프 연환의 다이어그램에서 $1$과 $2$를 맞바꾸는 함수는 자기 자신으로의 동형이고, 두 성분을 맞바꾼다. 가상 호프 연환의 다이어그램에서 자기 자신으로의 동형은 항등함수뿐이고, 이것은 두 성분을 맞바꾸지 않는다.
:::

:::english
Diagrams $(C, \varepsilon, \nu, k)$, crossings, the passes $c_o$, $c_u$, the number of components, knot diagrams, codes and isomorphisms are as in the entry on link diagrams. The names of crossings are the integers $1, 2, 3, 4$. We name the diagrams given by the following five codes. In all five, $k = 0$.

- the diagram of the **right-handed trefoil**: O1+ U2+ O3+ U1+ O2+ U3+
- the diagram of the **figure-eight knot**: O1− U2− O3+ U4+ O2− U1− O4+ U3+
- the diagram of the **Hopf link**: (O1+ U2+)(O2+ U1+)
- the diagram of the **virtual trefoil**: O1+ O2+ U1+ U2+
- the diagram of the **virtual Hopf link**: (O1+)(U1+)

The following hold.

1. (They are diagrams) In each of the five codes, every name that occurs has its over-pass and its under-pass occurring exactly once, with the same sign at both places. So each of the five determines one diagram.
2. (Components) The diagrams of the right-handed trefoil, the figure-eight knot and the virtual trefoil are knot diagrams. The diagrams of the Hopf link and the virtual Hopf link have $2$ components.
3. (The five are different) No two of the five diagrams are isomorphic.
4. (Renamings that exchange components) For the diagram of the Hopf link, the function exchanging $1$ and $2$ is an isomorphism to itself, and it exchanges the two components. For the diagram of the virtual Hopf link, the only isomorphism to itself is the identity function, and it does not exchange the two components.
:::

## 직관

세잎매듭은 끈을 한 번 묶고 두 끝을 이은 모양입니다. 코드를 보면 위, 아래, 위, 아래가 번갈아 나옵니다. 8자 매듭의 코드도 위아래가 번갈아 나오지만 부호가 섞여 있습니다. 두 개는 $1$, 두 개는 $-1$입니다. 호프 연환은 고리 두 개를 서로 건 모양이고, 두 고리가 만나는 곳이 두 군데입니다.

이름에 "가상"이 붙은 두 다이어그램은 평면에 그대로 그리려고 하면 막히는 자료입니다. 가상 호프 연환에서는 두 성분이 교차점 하나에서만 만납니다. 평면에서 닫힌 두 곡선이 가로질러 만난다면, 한쪽 곡선의 안으로 들어간 만큼 밖으로 나와야 하므로 만나는 곳이 한 군데일 수 없을 것 같습니다. 이것은 짐작을 돕는 말이지 증명이 아닙니다. 이 강의에서는 이런 자료도 다이어그램이고, 다루는 방법도 같습니다.

코드에서 성분의 수를 읽는 일은 쉽습니다. 괄호의 개수입니다. 두 코드가 동형인 다이어그램을 정하는지를 알아보는 일은 조금 더 번거롭습니다. 읽기 시작하는 통과를 옮기고 이름을 바꾸는 모든 방법을 생각해야 하기 때문입니다. 그래서 (3)의 증명은 이름을 바꾸어도 변하지 않는 수를 견줍니다.

:::figure{name="link-diagram-examples" alt="방향이 있는 다섯 다이어그램. 위에 오른손 세잎매듭과 가상 세잎매듭, 가운데에 호프 연환과 가상 호프 연환, 아래에 8자 매듭이 있고, 저마다 교차점 번호와 코드가 적혀 있다. 가상 다이어그램에는 번호 없는 엇갈림이 하나씩 동그라미로 표시되어 있다."}
다섯 코드를 그림으로 그린 것입니다. 교차점에서 끊어진 가닥이 아래로 지나는 가닥입니다. 동그라미를 친 곳은 평면에 그리다 보니 생긴 엇갈림일 뿐 교차점이 아니어서, 번호가 없고 코드에도 나오지 않습니다.
:::

## 증명

:::idea
성분의 수는 괄호의 개수이다. 동형이면 교차점의 수, 성분의 수, 그리고 제자리에 머무는 통과의 유무가 같다는 것으로 다섯을 가른다.
:::

:::hint
교차점의 수는 차례로 $3$, $4$, $2$, $2$, $1$입니다. 교차점의 수가 같은 두 다이어그램에서는 성분의 수를 견줍니다.
:::

:::proof
**(1)** 코드마다 나오는 이름과 통과를 세면 된다. 세잎매듭의 코드에는 $1_o, 2_u, 3_o, 1_u, 2_o, 3_u$가, 8자 매듭의 코드에는 $1_o, 2_u, 3_o, 4_u, 2_o, 1_u, 4_o, 3_u$가, 호프 연환의 코드에는 $1_o, 2_u, 2_o, 1_u$가, 가상 세잎매듭의 코드에는 $1_o, 2_o, 1_u, 2_u$가, 가상 호프 연환의 코드에는 $1_o, 1_u$가 한 번씩 나온다. 부호는 8자 매듭에서 1과 2가 두 곳 모두 −, 3과 4가 두 곳 모두 +이고, 나머지 네 코드에서는 모두 +이다. 각 통과에 코드에서 그다음에 적힌 통과(괄호의 마지막 통과에는 그 괄호의 첫 통과)를 대응시키는 함수 $\nu$는, 모든 통과가 꼭 한 번 "그다음에 적힌 통과"가 되므로 전단사이다. $C \ne \emptyset$이므로 $k = 0$이어도 된다. 따라서 다이어그램이 하나 정해지고, 하나뿐이라는 것은 [[link-diagram|연환 다이어그램]]의 2이다.

**(2)** 괄호 하나에 적힌 통과 전체는 $\nu$를 거듭 적용해 서로 옮겨지고 괄호 밖으로 나가지 않으므로 $\nu$의 [[orbits-of-a-permutation|궤도]] 하나이다. 따라서 궤도의 개수는 괄호의 개수이고, $k = 0$이므로 이것이 성분의 수이다.

**(3)** 연환 다이어그램의 3의 (ii)에 의해 동형인 두 다이어그램은 교차점의 수와 성분의 수가 같다. 교차점의 수는 세잎매듭 $3$, 8자 매듭 $4$, 호프 연환 $2$, 가상 세잎매듭 $2$, 가상 호프 연환 $1$이다. 같은 것은 호프 연환과 가상 세잎매듭뿐인데, 성분의 수가 $2$와 $1$로 다르다.

**(4)** 호프 연환에서 $h(1) = 2$, $h(2) = 1$이라 하자. 부호가 모두 $1$이므로 부호의 조건은 성립한다. $\nu(1_o) = 2_u$, $\nu(2_u) = 1_o$, $\nu(2_o) = 1_u$, $\nu(1_u) = 2_o$이고
$$
\begin{aligned}
\nu(\hat h(1_o)) &= \nu(2_o) = 1_u = \hat h(\nu(1_o)), \\
\nu(\hat h(2_u)) &= \nu(1_u) = 2_o = \hat h(\nu(2_u)), \\
\nu(\hat h(2_o)) &= \nu(1_o) = 2_u = \hat h(\nu(2_o)), \\
\nu(\hat h(1_u)) &= \nu(2_u) = 1_o = \hat h(\nu(1_u))
\end{aligned}
$$
이므로 $h$는 동형이다. $\hat h(\{1_o, 2_u\}) = \{2_o, 1_u\}$이므로 두 성분을 맞바꾼다. 가상 호프 연환에서는 $C = \{1\}$이므로 $C$에서 $C$로의 전단사가 항등함수뿐이고, 그때 $\hat h$는 두 성분 $\{1_o\}$, $\{1_u\}$를 각각 자기 자신으로 보낸다.
:::

## 예시와 반례

:::example[식으로 적은 곡선에서 읽은 세잎매듭]
세잎매듭의 코드가 어디서 나왔는지 그림 대신 식으로 확인해 봅시다. $t$가 $0$에서 $2\pi$까지 갈 때, 평면에서 원점으로부터의 거리가 $2 + \cos 3t$이고 동쪽에서 잰 각이 $2t$인 점이 움직이는 곡선을 생각합니다. 높이는 $-\sin 3t$로 둡니다.

거리가 늘 $1$ 이상이므로, 다른 시각 $t$와 $t'$에 같은 점을 지나려면 각 $2t$와 $2t'$이 한 바퀴만큼 달라야 합니다. 곧 $t' = t + \pi$입니다. 이때 $\cos 3t' = -\cos 3t$이므로 거리가 같으려면 $\cos 3t = 0$입니다. 따라서 엇갈리는 곳은 거리 $2$, 각 $\pi$, $\frac{5\pi}{3}$, $\frac{\pi}{3}$의 세 점이고, 차례로 1, 2, 3이라 부릅니다.

$t = \frac{\pi}{2}$에서 출발해 여섯 시각의 높이를 적으면 다음과 같습니다.

| 시각 $t$ | $\frac{\pi}{2}$ | $\frac{5\pi}{6}$ | $\frac{7\pi}{6}$ | $\frac{3\pi}{2}$ | $\frac{11\pi}{6}$ | $\frac{13\pi}{6}$ |
|---|---|---|---|---|---|---|
| 교차점 | 1 | 2 | 3 | 1 | 2 | 3 |
| 높이 | $1$ | $-1$ | $1$ | $-1$ | $1$ | $-1$ |

높이가 $1$이면 위로, $-1$이면 아래로 지나므로 O1 U2 O3 U1 O2 U3입니다. 부호도 읽을 수 있습니다. 높이가 $1$인 시각에는 $\sin 3t = -1$이어서 거리가 늘어나는 중이고, 높이가 $-1$인 시각에는 거리가 줄어드는 중입니다. 두 경우 모두 시계 반대 방향으로 돕니다. 위 가닥은 바깥쪽으로, 아래 가닥은 안쪽으로 기울어 있으므로 위 가닥을 시계 반대 방향으로 $180$도보다 작은 각만큼 돌리면 아래 가닥의 방향이 됩니다. 따라서 세 부호가 모두 +입니다.
:::

:::example[겹친 두 원에서 읽은 호프 연환]
평면에 중심이 $(0, 0)$인 원 $A$와 중심이 $(1, 0)$인 원 $B$를 반지름 $1$로 그리고 둘 다 시계 반대 방향으로 걷습니다. 두 원은 위쪽 점 $(\frac{1}{2}, \frac{\sqrt{3}}{2})$과 아래쪽 점 $(\frac{1}{2}, -\frac{\sqrt{3}}{2})$에서 만납니다. 위쪽 점을 1이라 하고 거기서는 $A$가 위로, 아래쪽 점을 2라 하고 거기서는 $B$가 위로 지난다고 합시다.

$A$를 따라 걸으면 1을 위로, 2를 아래로 지나고, $B$를 따라 걸으면 2를 위로, 1을 아래로 지납니다. 위쪽 점에서 $A$는 북서쪽으로, $B$는 남서쪽으로 가므로 $A$의 방향을 시계 반대 방향으로 조금 돌리면 $B$의 방향이 됩니다. 아래쪽 점에서는 $B$가 남동쪽으로, $A$가 북동쪽으로 가므로 $B$의 방향을 시계 반대 방향으로 조금 돌리면 $A$의 방향입니다. 그래서 두 부호가 모두 +이고 코드는 (O1+ U2+)(O2+ U1+)입니다.
:::

:::counterexample[위아래의 차례만으로는 다이어그램이 정해지지 않는다]
8자 매듭의 코드에서 부호를 모두 +로 바꾼 O1+ U2+ O3+ U4+ O2+ U1+ O4+ U3+도 다이어그램 하나를 정합니다. 동형은 부호를 지키는데, 8자 매듭의 다이어그램에는 부호가 $-1$인 교차점이 있고 이 다이어그램에는 없습니다. 따라서 두 다이어그램은 동형이 아닙니다. 코드에서 부호를 빼고 위아래만 적으면 두 다이어그램을 구별하지 못합니다.
:::

## 확인 질문

:::check[가상 세잎매듭에서 통과를 하나씩 따라가기]
가상 세잎매듭의 다이어그램에서 $\nu^3(1_o)$는 무엇인가요? $1_u$로 들어오는 변은 무엇인가요?

**답.** $1_o \to 2_o \to 1_u \to 2_u$이므로 $\nu^3(1_o) = 2_u$입니다. $\nu(2_o) = 1_u$이므로 $1_u$로 들어오는 변은 $2_o$입니다.
:::

:::check[세잎매듭에서 두 이름만 맞바꾸면]
오른손 세잎매듭의 다이어그램에서 $1$과 $2$를 맞바꾸고 $3$을 그대로 두는 함수는 자기 자신으로의 동형인가요?

**답.** 아닙니다. 이름을 바꾼 코드는 O2+ U1+ O3+ U2+ O1+ U3+입니다. 여기서 $1_o$의 다음 통과는 $3_u$인데, 원래의 다이어그램에서는 $2_u$입니다. 이름을 바꾼 결과는 원래와 동형인 다이어그램이지만 원래와 같은 다이어그램은 아닙니다.
:::
