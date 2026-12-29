---
title: 정다면체의 유형은 다섯 가지뿐이다
title_en: There Are Only Five Types of Regular Polyhedra
aliases: [정다면체의 유형의 분류, 정다면체의 꼭짓점과 모서리와 면의 개수, types of regular polyhedra, Schläfli symbols of the Platonic solids]
kind: theorem
field: geometry
msc: ["52B15", "51M20"]
level: undergrad
summary: "정다면체의 유형은 {3, 3}, {3, 4}, {4, 3}, {3, 5}, {5, 3} 가운데 하나이고, 유형이 꼭짓점, 모서리, 면의 개수와 회전군을 정한다는 것을 유한 회전군의 회전극의 등식에서 끌어낸다. 각의 합이나 오일러의 공식을 쓰지 않는다."
requires: [regular-polyhedron, faces-of-a-convex-polyhedron, finite-rotation-group-examples, tetrahedral-rotation-group, octahedral-rotation-group, icosahedral-rotation-group, classification-of-finite-rotation-groups, flags-of-a-regular-polyhedron, poles-of-a-rotation-group, pole-equation, uniqueness-of-polyhedral-rotation-groups, symmetry-group-of-a-figure]
proof: full
sources:
  - ref: banica-invitation-to-finite-groups
    loc: "7 Low dimensions, 7b. Platonic solids, Theorem 7.10, p.160–161; Proposition 7.12, p.164; Theorem 7.13, p.165"
    checked: original
    note: "출처는 정다면체가 다섯이라는 것을 한 꼭짓점에 모이는 면의 각의 합으로 설명하고(Theorem 7.10), 오일러의 공식으로 다시 설명한다(Theorem 7.13). 꼭짓점, 면, 모서리의 개수의 표도 있다(p.161). Proposition 7.12 는 (3)의 등식을 모든 볼록다면체에 대하여 적는다. 정육각형은 쓸 수 없고 정오각형은 한 꼭짓점에 셋이 모이는 경우만 남는다는 예시 '오각형과 육각형'의 내용은 Theorem 7.10 의 증명 (1)에, 정육면체와 정팔면체의 개수가 서로 바뀐다는 것은 같은 증명의 (3)에 있다. 여기의 증명은 회전극의 등식에서 끌어낸 것으로 출처의 것과 다르다."
  - ref: martelli-geometric-topology
    loc: "3 Hyperbolic manifolds, 3.3.3 Regular tessellations, p.87"
    checked: original
    note: "출처는 다섯 정다면체를 기호 {3, 3}, {3, 4}, {3, 5}, {4, 3}, {5, 3} 으로 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
정다면체와 유형 $\{p, q\}$는 [[regular-polyhedron|정다면체]]의 것이고($p$는 면의 꼭짓점의 개수, $q$는 꼭짓점을 품는 면의 개수), 꼭짓점, 모서리, 면의 개수를 $n_0$, $n_1$, $n_2$로 쓴다. $K$의 중심은 [[faces-of-a-convex-polyhedron|볼록다면체의 꼭짓점, 모서리, 면]]의 (9)의 것이고, $\operatorname{Fig}^{+}$는 [[finite-rotation-group-examples|회전 대칭군]], $\mathrm{Ts}$, $\mathrm{Os}$, $\mathrm{Is}$는 [[tetrahedral-rotation-group|정사면체 회전군]], [[octahedral-rotation-group|정팔면체 회전군]], [[icosahedral-rotation-group|정이십면체 회전군]], $L^{\circ}$는 [[classification-of-finite-rotation-groups|유한 회전군의 분류]]의 것이다.

1. (**유형**) $K$가 정다면체이면 $K$의 유형과 $n_0$, $n_1$, $n_2$는 다음 다섯 줄 가운데 하나이다.

   | 유형 $\{p, q\}$ | $n_0$ | $n_1$ | $n_2$ | $L$ |
   |---|---|---|---|---|
   | $\{3, 3\}$ | $4$ | $6$ | $4$ | $\mathrm{Ts}$ |
   | $\{3, 4\}$ | $6$ | $12$ | $8$ | $\mathrm{Os}$ |
   | $\{4, 3\}$ | $8$ | $12$ | $6$ | $\mathrm{Os}$ |
   | $\{3, 5\}$ | $12$ | $30$ | $20$ | $\mathrm{Is}$ |
   | $\{5, 3\}$ | $20$ | $30$ | $12$ | $\mathrm{Is}$ |

2. (**회전군**) $K$가 정다면체이고 중심이 $0$이면 $\operatorname{Fig}^{+}(Q(K)) = L^{\circ}$인 $Q \in \operatorname{SO}(3)$이 있다. 여기서 $L$은 (1)의 표에서 $K$의 유형의 줄에 있는 군이다.
3. (**개수의 관계**) $K$가 정다면체이면 $n_0 - n_1 + n_2 = 2$이다.
:::

:::english
Regular polyhedra and the type $\{p, q\}$ are as in the item on regular polyhedra ($p$ is the number of vertices of a face, $q$ the number of faces containing a vertex), and the numbers of vertices, edges and faces are written $n_0$, $n_1$, $n_2$. The centre of $K$ is that of (9) in the item on vertices, edges and faces of a convex polyhedron, $\operatorname{Fig}^{+}$ is the group of rotational symmetries, $\mathrm{Ts}$, $\mathrm{Os}$, $\mathrm{Is}$ are the tetrahedral, octahedral and icosahedral rotation groups, and $L^{\circ}$ is as in the classification of finite rotation groups.

1. (**Types**) If $K$ is a regular polyhedron, its type and $n_0$, $n_1$, $n_2$ are given by one of the following five rows: $\{3, 3\}$ with $4, 6, 4$ and $L = \mathrm{Ts}$; $\{3, 4\}$ with $6, 12, 8$ and $L = \mathrm{Os}$; $\{4, 3\}$ with $8, 12, 6$ and $L = \mathrm{Os}$; $\{3, 5\}$ with $12, 30, 20$ and $L = \mathrm{Is}$; $\{5, 3\}$ with $20, 30, 12$ and $L = \mathrm{Is}$.
2. (**Rotation group**) If $K$ is a regular polyhedron with centre $0$, there is $Q \in \operatorname{SO}(3)$ with $\operatorname{Fig}^{+}(Q(K)) = L^{\circ}$, where $L$ is the group in the row of the type of $K$ in the table of (1).
3. (**A relation between the counts**) If $K$ is a regular polyhedron, then $n_0 - n_1 + n_2 = 2$.
:::

## 직관

정다면체가 몇 개인지 묻는 물음을 회전군의 물음으로 바꾸었습니다. 정다면체의 회전축은 꼭짓점, 모서리의 중점, 면의 중심을 지나고, 그 축으로 돌릴 수 있는 회전의 개수가 $q$, $2$, $p$입니다. 그런데 회전극의 위수로 나올 수 있는 세 수의 묶음은 이미 모두 구해 두었습니다. 그 가운데 $2$가 하나이고 나머지 둘이 $3$ 이상인 것은 $(2, 3, 3)$, $(2, 3, 4)$, $(2, 3, 5)$뿐입니다. $p$와 $q$에 두 수를 나누어 주는 방법까지 세면 다섯입니다.

학교에서는 꼭짓점에 모이는 각의 합이 360도보다 작다는 것으로 같은 결론을 얻습니다. 정삼각형은 셋, 넷, 다섯까지, 정사각형과 정오각형은 셋까지만 모일 수 있습니다. 두 방법은 같은 다섯 가지를 줍니다. 각의 방법을 쓰려면 각의 합이 360도보다 작다는 것을 따로 증명해야 하지만, 여기의 방법은 앞에서 한 회전군의 분류를 다시 쓸 뿐입니다.

## 증명

:::idea
정다면체의 회전극의 형은 $2$, $p$, $q$를 늘어놓은 것이다. 회전극의 등식의 풀이와 견준다.
:::

:::hint[(3)]
$n_0 = 2n_1/q$, $n_2 = 2n_1/p$를 회전극의 등식 $2(1 - \tfrac1N) = (1 - \tfrac12) + (1 - \tfrac1p) + (1 - \tfrac1q)$, $N = 2n_1$에 넣어 보라.
:::

:::proof
$K$를 정다면체라 하자. 평행이동은 유형과 개수를 바꾸지 않으므로(정다면체의 (3), (4)) 중심이 $0$이라 해도 된다. [[flags-of-a-regular-polyhedron|정다면체의 깃발과 회전군]]의 (2)와 (5)에 의해 $\operatorname{Fig}^{+}(K) = G^{\circ}$이고 $|G| = 2n_1$이며, $G$의 회전극의 형은 $2$, $p$, $q$를 작은 것부터 적은 것이다.

**1과 2의 증명.** $N = 2n_1$로 두면 $N$과 회전극의 형은 [[poles-of-a-rotation-group|유한 회전군의 회전극]]의 (3)의 등식을 만족하므로 [[pole-equation|회전극의 등식의 풀이]]의 다섯 줄 가운데 하나이다. 형의 길이가 $3$이므로 (i)은 아니다. $p$와 $q$는 $3$ 이상이어서 형에 $2$가 한 번만 나오므로 (ii)도 아니다. 남는 것은 $(2, 3, 3)$, $N = 12$와 $(2, 3, 4)$, $N = 24$와 $(2, 3, 5)$, $N = 60$이다. 따라서 $n_1$은 $6$, $12$, $30$이고, $p$와 $q$는 차례로 $3$과 $3$, $3$과 $4$, $3$과 $5$를 어떤 순서로 적은 것이다. $n_0 = 2n_1/q$, $n_2 = 2n_1/p$이므로(정다면체의 깃발과 회전군의 (4)) 표의 다섯 줄을 얻는다.

[[uniqueness-of-polyhedral-rotation-groups|정다면체 회전군의 유일성]]에 의해 $QGQ^{-1} = L$인 $Q \in \operatorname{SO}(3)$이 있고, $L$은 형이 $(2, 3, 3)$, $(2, 3, 4)$, $(2, 3, 5)$일 때 차례로 $\mathrm{Ts}$, $\mathrm{Os}$, $\mathrm{Is}$이다. [[symmetry-group-of-a-figure|도형의 대칭변환군]]의 (2)에 의해 $\operatorname{Fig}^{+}(Q(K)) = (QGQ^{-1})^{\circ} = L^{\circ}$이다.

**3의 증명.** 회전극의 등식에서 $N = 2n_1$이므로
$$
2 - \frac{1}{n_1} = 3 - \frac12 - \frac1p - \frac1q
$$
이다. 양변에 $2n_1$을 곱하면 $4n_1 - 2 = 5n_1 - n_2 - n_0$이고, 정리하면 $n_0 - n_1 + n_2 = 2$이다.
:::

## 예시와 반례

:::example[정육면체와 정팔면체]
정육면체의 면은 정사각형이고 꼭짓점마다 셋씩 모이므로 유형은 $\{4, 3\}$입니다. 표에서 꼭짓점은 $8$, 모서리는 $12$, 면은 $6$입니다. $\{3, 4\}$는 정팔면체의 유형이고 꼭짓점과 면의 개수가 서로 바뀌어 있습니다. 두 줄의 회전군은 똑같이 $\mathrm{Os}$입니다.
:::

:::example[오각형과 육각형]
정육각형으로 이루어진 정다면체는 없습니다. $p = 6$인 줄이 표에 없기 때문입니다. 정오각형은 한 꼭짓점에 셋이 모이는 것만 가능합니다. 축구공은 정오각형과 정육각형으로 이루어져 있지만, 면이 두 종류이므로 정다면체가 아닙니다.
:::

:::counterexample[개수의 관계만으로는 정다면체가 되지 않는다]
정삼각기둥은 꼭짓점 $6$, 모서리 $9$, 면 $5$로 $6 - 9 + 5 = 2$를 만족하지만 정다면체가 아닙니다. (3)의 거꾸로는 성립하지 않습니다.
:::

## 확인 질문

:::check[표에는 유형이 다섯 있는데 회전군은 셋뿐인 까닭은 무엇인가?]
회전극의 형은 $2$, $p$, $q$를 순서 없이 줄 뿐이어서 $p$와 $q$ 가운데 어느 것이 면의 것이고 어느 것이 꼭짓점의 것인지 가리지 않습니다. $p \ne q$이면 한 회전군에 유형이 둘 붙고, $p = q = 3$이면 하나만 붙습니다.
:::

:::check[이 정리만으로 정다면체가 다섯 개 있다고 말할 수 있는가?]
없습니다. 유형이 이 다섯 밖으로 나가지 않는다는 것만 말합니다. 다섯 유형의 정다면체가 실제로 있는지, 한 유형에 모양이 다른 정다면체가 둘 이상 있는지는 따로 답해야 합니다.
:::
