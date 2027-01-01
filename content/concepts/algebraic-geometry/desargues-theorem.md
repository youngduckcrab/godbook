---
title: 데자르그 정리
title_en: Desargues's Theorem
aliases: [데자르그의 정리, Desargues theorem, Desargues's theorem]
kind: theorem
field: algebraic-geometry
msc: ["51A30", "14N05"]
level: undergrad
summary: 사영평면의 두 삼각형에서 대응하는 꼭짓점을 이은 세 직선이 한 점을 지나면 대응하는 변의 세 교점은 한 직선 위에 있다. 대표를 잘 고르면 교점이 대표의 차로 나타나고, 거꾸로의 방향은 쌍대성으로 얻는다.
requires: [field, vector-space-over-a-field, span-and-independence-over-a-field, projective-plane-over-a-field, lines-in-the-projective-plane]
proof: full
sources:
  - ref: hefferon-linear-algebra
    loc: "4장의 Topic: Projective Geometry, src/det/projplane.tex:380–406(진술), :438–513(증명), :515–527(유클리드 평면에서)"
    checked: original
    note: "출처는 실수 위의 두 삼각형에 대하여 (1)을 말로 진술한다. 증명은 한 삼각형의 세 꼭짓점과 O 의 좌표를 (1, 0, 0), (0, 1, 0), (0, 0, 1), (1, 1, 1) 로 두고 세 교점의 좌표를 구한 뒤 그 합이 0 이라는 것으로 끝낸다. 이 항목은 좌표를 두지 않고 대표를 o = aᵢ + bᵢ 가 되게 골라 같은 결론을 얻으며, 네 점 가운데 어느 셋도 한 직선 위에 있지 않다는 조건을 쓰지 않는다. 출처는 정리의 이름을 'Desargue's Theorem' 으로 적는다. 예시 '교점이 모두 무한원점인 경우'와 닮은 말로, 출처는 유클리드 평면으로 옮길 때 O 가 무한원점인 경우를 따로 다루어야 한다고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]라 하자. $\mathbb{P}^2(k)$와 점, 대표는 [[projective-plane-over-a-field|체 위의 사영평면]]의 것이고, 직선, 직선 $PQ$, "한 직선 위에 있다", "한 점을 지난다"는 [[lines-in-the-projective-plane|사영평면의 직선]]의 것이다. 아래에서 $i$와 $j$는 $\{1, 2, 3\}$의 서로 다른 원소이다.

$A_1, A_2, A_3, B_1, B_2, B_3$이 $\mathbb{P}^2(k)$의 점이고 다음을 만족한다고 하자.

- (가) $A_1, A_2, A_3$은 한 직선 위에 있지 않고, $B_1, B_2, B_3$은 서로 다르다.
- (나) $i = 1, 2, 3$에서 $A_i \ne B_i$이다.
- (다) 모든 $i$, $j$에서 직선 $A_iA_j$와 직선 $B_iB_j$는 서로 다르다.

직선 $A_iA_j$와 직선 $B_iB_j$의 교점을 $C_{ij}$라 하자. $C_{ij} = C_{ji}$이다.

1. (데자르그 정리) $O$가 여섯 점 $A_1, A_2, A_3, B_1, B_2, B_3$ 가운데 어느 것과도 다른 점이고, 세 직선 $A_1B_1$, $A_2B_2$, $A_3B_3$이 모두 $O$를 지난다고 하자. 그러면 $C_{12}, C_{13}, C_{23}$은 서로 다르고 한 직선 위에 있다.
2. (교점의 대표) (1)의 가정 아래, $O$의 대표 $o$와 $A_i$의 대표 $a_i$와 $B_i$의 대표 $b_i$를 $i = 1, 2, 3$에서 $o = a_i + b_i$가 되게 잡을 수 있다. 이런 대표에서는 $a_i - a_j = b_j - b_i \ne 0$이고 $C_{ij} = [a_i - a_j]$이다.
3. (거꾸로) $B_1, B_2, B_3$도 한 직선 위에 있지 않다고 하자. 여섯 직선 $A_1A_2$, $A_1A_3$, $A_2A_3$, $B_1B_2$, $B_1B_3$, $B_2B_3$ 가운데 어느 것과도 다른 직선 $m$이 있어 $C_{12}, C_{13}, C_{23}$이 모두 $m$ 위에 있으면, 세 직선 $A_1B_1$, $A_2B_2$, $A_3B_3$은 서로 다르고 한 점을 지난다.
:::

:::english
Let $k$ be a field. The set $\mathbb{P}^2(k)$, points and representatives are those of the entry on the projective plane over a field, and lines, the line $PQ$, "lie on one line" and "pass through one point" are those of the entry on lines in the projective plane. Below, $i$ and $j$ are distinct elements of $\{1, 2, 3\}$.

Let $A_1, A_2, A_3, B_1, B_2, B_3$ be points of $\mathbb{P}^2(k)$ satisfying the following.

- (a) $A_1, A_2, A_3$ do not lie on one line, and $B_1, B_2, B_3$ are distinct.
- (b) $A_i \ne B_i$ for $i = 1, 2, 3$.
- (c) For all $i$, $j$, the line $A_iA_j$ and the line $B_iB_j$ are different.

Let $C_{ij}$ be the intersection point of the line $A_iA_j$ and the line $B_iB_j$. We have $C_{ij} = C_{ji}$.

1. (Desargues's theorem) Let $O$ be a point different from each of the six points $A_1, A_2, A_3, B_1, B_2, B_3$, and suppose that the three lines $A_1B_1$, $A_2B_2$, $A_3B_3$ all pass through $O$. Then $C_{12}, C_{13}, C_{23}$ are distinct and lie on one line.
2. (Representatives of the intersection points) Under the assumptions of (1), one can choose a representative $o$ of $O$, representatives $a_i$ of $A_i$ and representatives $b_i$ of $B_i$ such that $o = a_i + b_i$ for $i = 1, 2, 3$. For such representatives, $a_i - a_j = b_j - b_i \ne 0$ and $C_{ij} = [a_i - a_j]$.
3. (Converse) Suppose that $B_1, B_2, B_3$ do not lie on one line either. If there is a line $m$, different from each of the six lines $A_1A_2$, $A_1A_3$, $A_2A_3$, $B_1B_2$, $B_1B_3$, $B_2B_3$, such that $C_{12}, C_{13}, C_{23}$ all lie on $m$, then the three lines $A_1B_1$, $A_2B_2$, $A_3B_3$ are distinct and pass through one point.
:::

## 직관

손전등으로 유리판에 그린 삼각형을 벽에 비춘다고 합시다. 손전등이 $O$, 유리판의 삼각형이 $A_1A_2A_3$, 벽의 그림자가 $B_1B_2B_3$입니다. 유리판의 변을 늘린 직선과 그 그림자를 늘린 직선은 유리판과 벽이 만나는 모서리 위에서 만납니다. 유리판 위의 직선과 벽 위의 직선이 함께 가질 수 있는 점은 모서리에만 있기 때문입니다. 그래서 세 교점은 모서리라는 한 직선 위에 놓입니다. 이 장면을 한 장의 사진으로 찍은 것이 평면의 데자르그 정리입니다.

이 그림은 공간을 빌린 설명이고, 아래의 증명은 평면 안에서 끝납니다. $O$와 $A_i$와 $B_i$가 한 직선 위에 있으므로 대표의 길이를 맞추어 $o = a_i + b_i$로 쓸 수 있습니다. 그러면 $a_1 - a_2$는 $b_2 - b_1$과 같은 벡터여서 두 변에 모두 속합니다. 세 교점은 $a_1 - a_2$, $a_2 - a_3$, $a_3 - a_1$이고 셋을 더하면 $0$입니다.

:::figure{name="desargues-theorem" alt="점 O에서 나온 세 직선 위에 삼각형 A₁A₂A₃과 B₁B₂B₃의 꼭짓점이 하나씩 있다. 대응하는 변을 늘인 직선의 세 교점이 굵은 직선 하나 위에 놓여 있다."}
$B_2$와 $B_3$을 $O$를 지나는 직선 위에서 옮겨도 점선으로 늘인 대응변의 세 교점은 한 직선 위에 있습니다. $t = -1$, $u = 3$이 아래 첫 예시이고, $t = 2$, $u = 2$이면 세 교점이 모두 무한원점입니다. 좌표는 반올림한 값입니다.
:::

## 증명

:::idea
(2)의 대표를 잡으면 (1)은 $(a_1 - a_2) + (a_2 - a_3) + (a_3 - a_1) = 0$이라는 등식이다. (3)은 점과 직선을 맞바꾸는 전단사 $\delta$로 (1)에 옮긴다.
:::

:::hint
$O$, $A_i$, $B_i$가 서로 다르고 한 직선 위에 있으면 $O$의 대표 $o$는 $A_i$와 $B_i$의 대표의 일차결합입니다. 두 계수는 왜 모두 $0$이 아닙니까?
:::

:::hint
(3)에서는 삼각형의 세 변을 점으로, 직선 $m$을 점 $O$로 바꾸어 생각하십시오.
:::

:::proof
**(2)** $O$의 대표 $o$를 하나 정한다. $A_i \ne B_i$이고 $O$는 직선 $A_iB_i$ 위에 있으므로 [[lines-in-the-projective-plane|사영평면의 직선]]의 (4)의 (i)에 의해 $A_i$의 대표 $a$와 $B_i$의 대표 $b$, 그리고 $(s, t) \ne (0, 0)$이 있어 $[o] = [sa + tb]$이다. $s$와 $t$에 같은 수를 곱하여 $o = sa + tb$라 해도 된다. $s = 0$이면 $O = B_i$이고 $t = 0$이면 $O = A_i$이므로 $s \ne 0$이고 $t \ne 0$이다. $a_i = sa$, $b_i = tb$라 하면 $a_i$와 $b_i$는 $A_i$와 $B_i$의 대표이고 $o = a_i + b_i$이다.

이제 $o = a_i + b_i$ $(i = 1, 2, 3)$인 대표들을 아무렇게나 잡았다고 하자. $a_i + b_i = a_j + b_j$이므로 $a_i - a_j = b_j - b_i$이다. $A_i \ne A_j$이므로 $a_i, a_j$는 일차독립이고 $a_i - a_j \ne 0$이다. 사영평면의 직선의 (4)의 (i)에 의해 $[a_i - a_j]$는 직선 $A_iA_j$ 위에 있고, 이것은 $[b_j - b_i]$와 같으므로 직선 $B_iB_j$ 위에도 있다. (다)에 의해 두 직선은 서로 다르므로 $[a_i - a_j]$는 두 직선의 하나뿐인 교점 $C_{ij}$이다.

**(1)** (2)의 대표를 잡는다. $A_1, A_2, A_3$이 한 직선 위에 있지 않으므로 사영평면의 직선의 (5)의 (i)에 의해 $a_1, a_2, a_3$은 일차독립이다. $s(a_1 - a_2) + t(a_2 - a_3) = 0$이면 $sa_1 + (t - s)a_2 - ta_3 = 0$이므로 $s = t = 0$이다. 따라서 $a_1 - a_2$와 $a_2 - a_3$은 일차독립이고 $C_{12} \ne C_{23}$이다. $1$, $2$, $3$의 자리를 바꾸어 같은 말을 하면 $C_{12}, C_{13}, C_{23}$은 서로 다르다. 또
$$
a_1 - a_3 = (a_1 - a_2) + (a_2 - a_3)
$$
이므로 사영평면의 직선의 (4)의 (i)에 의해 $C_{13}$은 직선 $C_{12}C_{23}$ 위에 있다.

**(3)** $\delta$를 사영평면의 직선의 (6)의 전단사라 하자. $\{i, j, l\} = \{1, 2, 3\}$일 때 점 $A_l'$, $B_l'$, $O'$을
$$
\begin{aligned}
\delta(A_l') &= \text{직선 } A_iA_j, \\
\delta(B_l') &= \text{직선 } B_iB_j, \\
\delta(O') &= m
\end{aligned}
$$
으로 정한다. 이 점들이 (1)의 가정을 만족하는지 본다.

- $A_1, A_2, A_3$이 한 직선 위에 있지 않으므로 직선 $A_1A_2$와 $A_1A_3$은 서로 다르고 교점은 $A_1$이며, $A_1$은 직선 $A_2A_3$ 위에 있지 않다. 따라서 세 직선 $\delta(A_1')$, $\delta(A_2')$, $\delta(A_3')$은 한 점을 지나지 않고, 같은 항목의 (6)의 (ii)에 의해 $A_1', A_2', A_3'$은 한 직선 위에 있지 않다. $B_1', B_2', B_3'$도 그러하고, 특히 서로 다르다. 이것이 (가)이다.
- (다)에 의해 $A_l' \ne B_l'$이다. 이것이 (나)이다.
- $\{i, j, l\} = \{1, 2, 3\}$이면 $\delta(A_i')$과 $\delta(A_j')$은 $A_l$을 지나는 서로 다른 두 직선이므로 (6)의 (iii)에 의해 직선 $A_i'A_j'$은 $\delta(A_l)$이다. 같은 까닭으로 직선 $B_i'B_j'$은 $\delta(B_l)$이다. $A_l \ne B_l$이므로 두 직선은 서로 다르다. 이것이 (다)이다.
- $m$이 여섯 직선과 다르므로 $O'$은 여섯 점과 다르다. 세 직선 $m$, $\delta(A_l')$, $\delta(B_l')$은 $C_{ij}$를 지나므로 (6)의 (ii)에 의해 $O'$, $A_l'$, $B_l'$은 한 직선 위에 있다. 곧 직선 $A_l'B_l'$은 $O'$을 지난다.

(1)에 의해 두 직선 $\delta(A_l)$, $\delta(B_l)$의 교점을 $X_l$이라 하면 $X_1, X_2, X_3$은 서로 다르고 한 직선 위에 있다. (6)의 (iii)에 의해 $\delta(X_l)$은 직선 $A_lB_l$이다. $\delta$는 단사이므로 세 직선 $A_1B_1$, $A_2B_2$, $A_3B_3$은 서로 다르고, (6)의 (ii)에 의해 한 점을 지난다.
:::

## 예시와 반례

:::example[좌표평면에서 확인하기]
$\mathbb{P}^2(\mathbb{R})$에서 좌표평면의 점을 $(x, y)$로 적습니다. $O = (0, 0)$, $A_1 = (1, 0)$, $A_2 = (0, 1)$, $A_3 = (1, 1)$, $B_1 = (2, 0)$, $B_2 = (0, 3)$, $B_3 = (-1, -1)$이라 합시다. $B_i$는 $O$와 $A_i$를 잇는 직선 위에 있습니다.

- 직선 $A_1A_2$는 $x + y = 1$, 직선 $B_1B_2$는 $3x + 2y = 6$이고 교점은 $C_{12} = (4, -3)$입니다.
- 직선 $A_1A_3$은 $x = 1$, 직선 $B_1B_3$은 $x - 3y = 2$이고 교점은 $C_{13} = (1, -\tfrac{1}{3})$입니다.
- 직선 $A_2A_3$은 $y = 1$, 직선 $B_2B_3$은 $4x - y = -3$이고 교점은 $C_{23} = (-\tfrac{1}{2}, 1)$입니다.

세 교점은 모두 직선 $8x + 9y = 5$ 위에 있습니다.
:::

:::example[교점이 모두 무한원점인 경우]
같은 $O$, $A_1$, $A_2$, $A_3$에서 $B_i$를 $A_i$의 두 배, 곧 $(2, 0)$, $(0, 2)$, $(2, 2)$로 잡으면 대응하는 변이 서로 평행합니다. 세 교점은 $[-1 : 1 : 0]$, $[0 : 1 : 0]$, $[1 : 0 : 0]$으로 모두 무한원점이고, 이들이 놓인 한 직선은 무한원직선 $z = 0$입니다. 좌표평면만 보면 "교점이 한 직선 위에 있다"고 말할 수 없던 경우가 사영평면에서는 같은 정리에 들어옵니다.
:::

:::example[원소가 두 개인 체에서]
$k = \mathbb{Z}_2$이면 직선마다 점이 셋이므로 $O$, $A_i$를 지나는 직선의 나머지 한 점이 $B_i$입니다. 점마다 대표가 하나이고 $b_i = o + a_i$입니다. (다)에서 $O$는 직선 $A_iA_j$ 위에 있지 않습니다. 그렇지 않으면 두 직선이 같아지기 때문입니다. 그래서 $O$는 어느 변 위에도 없고, $o = a_1 + a_2 + a_3$일 수밖에 없습니다. 이때 $b_1 + b_2 + b_3 = 0$이 되어 $B_1$, $B_2$, $B_3$은 한 직선 위에 있습니다. (1)은 이런 경우도 허락합니다. 세 교점이 놓인 직선은 $B_1$, $B_2$, $B_3$의 직선입니다.
:::

:::counterexample[세 직선이 한 점을 지나지 않는 두 삼각형]
첫 예에서 $B_3$만 $(-1, -2)$로 바꾸어 봅시다. 직선 $A_1B_1$과 $A_2B_2$는 $(0, 0)$에서 만나지만, $(1, 1)$과 $(-1, -2)$를 지나는 직선 $3x - 2y = 1$은 $(0, 0)$을 지나지 않습니다. 교점은 $C_{12} = (4, -3)$, $C_{13} = (1, -\tfrac{2}{3})$, $C_{23} = (-\tfrac{2}{5}, 1)$입니다. $C_{12}$와 $C_{13}$을 잇는 직선의 기울기는 $-\tfrac{7}{9}$이고 $C_{13}$과 $C_{23}$을 잇는 직선의 기울기는 $-\tfrac{25}{21}$이므로 세 교점은 한 직선 위에 있지 않습니다.
:::

## 확인 질문

:::check[(1)의 증명에서 $A_1, A_2, A_3$이 한 직선 위에 있지 않다는 가정은 어디에 쓰입니까?]
$C_{12}$, $C_{13}$, $C_{23}$이 서로 다르다는 것에 쓰입니다. $a_1, a_2, a_3$이 일차독립이어서 $a_1 - a_2$와 $a_2 - a_3$도 일차독립입니다. $C_{13}$의 대표가 다른 두 교점의 대표의 합이라는 등식에는 이 가정이 필요 없습니다.
:::

:::check[(다)를 빼면 (1)의 진술에서 무엇이 뜻을 잃습니까?]
$C_{ij}$입니다. 직선 $A_iA_j$와 $B_iB_j$가 같으면 두 직선의 교집합은 점 하나가 아니라 직선 전체입니다. $O$가 직선 $A_iA_j$ 위에 있으면 $B_i$와 $B_j$도 그 직선 위에 있게 되어 바로 이런 일이 생깁니다.
:::
