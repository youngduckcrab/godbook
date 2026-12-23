---
title: 파포스 정리
title_en: Pappus's Theorem
aliases: [파포스의 정리, 파푸스 정리, Pappus theorem, Pappus's hexagon theorem]
kind: theorem
field: algebraic-geometry
msc: ["51A30", "14N05"]
level: undergrad
summary: 사영평면의 두 직선 위에 점을 셋씩 잡고 엇갈리게 이으면 세 교점이 한 직선 위에 놓인다. 네 점을 표준 자리로 옮기면 여섯 점의 좌표가 두 원소로 적히고, 세 교점의 좌표를 끝까지 계산해 확인할 수 있다.
requires: [field, projective-plane-over-a-field, lines-in-the-projective-plane, projective-transformation, four-points-in-general-position]
proof: full
sources:
  - ref: hefferon-linear-algebra
    loc: "4장의 Topic: Projective Geometry, 연습문제 (Pappus's Theorem), src/det/projplane.tex:748–914"
    checked: original
    note: "출처는 실수 위에서 세 교점을 같은 방식으로 짝지어 정하고, 네 점 보조정리로 좌표를 잡아 단계별로 증명하게 한다. 답은 한 직선의 두 점과 다른 직선의 한 점과 교점 하나를 표준 자리에 두고, 매개변수 셋의 곱이 1 이라는 것을 이끌어 낸다. 이 항목은 두 직선에서 두 점씩을 표준 자리에 두고 매개변수 둘로 계산한다."
  - ref: traves-converse-pascal
    loc: "1절 Introduction, Theorem 1 과 그 뒤의 문단, p.2"
    checked: original
    note: "출처는 이 자리에서 증명을 적지 않고, 점들의 자리에 관한 조건은 따로 적지 않는다. '역사와 맥락'의 내용은 이 문단에서 온 것이다."
  - ref: ciliberto-miranda-pascal
    loc: "Theorem 1 의 증명 뒤의 문단, p.3"
    checked: original
    note: "출처는 파스칼 정리의 증명에 나온 등식이 파포스 정리도 준다고 적는다. 이 항목은 그 등식을 쓰지 않고 좌표로 계산한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]라 하자. $\mathbb{P}^2(k)$와 점은 [[projective-plane-over-a-field|체 위의 사영평면]]의 것이고, 직선, 직선 $PQ$, "한 직선 위에 있다", "한 점을 지난다"는 [[lines-in-the-projective-plane|사영평면의 직선]]의 것이다.

1. (파포스 정리) $\ell$과 $m$이 $\mathbb{P}^2(k)$의 서로 다른 두 직선이고 $I$가 그 교점이라 하자. $A_1, A_2, A_3$은 $\ell$ 위의 서로 다른 세 점이고 $B_1, B_2, B_3$은 $m$ 위의 서로 다른 세 점이며, 여섯 점은 모두 $I$와 다르다고 하자. 그러면 두 직선 $A_1B_2$와 $A_2B_1$, 두 직선 $A_1B_3$과 $A_3B_1$, 두 직선 $A_2B_3$과 $A_3B_2$는 각각 서로 다르다. 이 세 쌍의 교점을 차례로 $C_3$, $C_2$, $C_1$이라 하면, $C_1, C_2, C_3$은 서로 다르고 한 직선 위에 있다.
2. (좌표) (1)의 가정 아래, $s, t \in k - \{0, 1\}$이 있어, 어떤 사영변환이 $A_1, A_2, B_1, B_2, A_3, B_3$을 차례로 $[1 : 0 : 0]$, $[0 : 1 : 0]$, $[0 : 0 : 1]$, $[1 : 1 : 1]$, $[1 : s : 0]$, $[1 : 1 : t]$로 옮긴다. 이 사영변환은 $C_3$, $C_2$, $C_1$을 차례로 $[0 : 1 : 1]$, $[1 : s : st]$, $[1 : s + t - st : t]$로 옮긴다.
3. (점과 직선을 맞바꾼 꼴) $P$와 $Q$가 서로 다른 두 점이고 $n$이 직선 $PQ$라 하자. $a_1, a_2, a_3$은 $P$를 지나는 서로 다른 세 직선이고 $b_1, b_2, b_3$은 $Q$를 지나는 서로 다른 세 직선이며, 여섯 직선은 모두 $n$과 다르다고 하자. $a_i$와 $b_j$의 교점을 $D_{ij}$라 하자. 그러면 $D_{12} \ne D_{21}$, $D_{13} \ne D_{31}$, $D_{23} \ne D_{32}$이고, 세 직선 $D_{12}D_{21}$, $D_{13}D_{31}$, $D_{23}D_{32}$는 서로 다르고 한 점을 지난다.
:::

:::english
Let $k$ be a field. The set $\mathbb{P}^2(k)$ and points are those of the entry on the projective plane over a field, and lines, the line $PQ$, "lie on one line" and "pass through one point" are those of the entry on lines in the projective plane.

1. (Pappus's theorem) Let $\ell$ and $m$ be two distinct lines of $\mathbb{P}^2(k)$ and let $I$ be their intersection point. Let $A_1, A_2, A_3$ be three distinct points on $\ell$ and $B_1, B_2, B_3$ three distinct points on $m$, all six points being different from $I$. Then the two lines $A_1B_2$ and $A_2B_1$ are different, and so are the two lines $A_1B_3$ and $A_3B_1$ and the two lines $A_2B_3$ and $A_3B_2$. If $C_3$, $C_2$, $C_1$ are the intersection points of these three pairs in this order, then $C_1, C_2, C_3$ are distinct and lie on one line.
2. (Coordinates) Under the assumptions of (1), there are $s, t \in k - \{0, 1\}$ such that some projective transformation carries $A_1, A_2, B_1, B_2, A_3, B_3$ to $[1 : 0 : 0]$, $[0 : 1 : 0]$, $[0 : 0 : 1]$, $[1 : 1 : 1]$, $[1 : s : 0]$, $[1 : 1 : t]$ in this order. This projective transformation carries $C_3$, $C_2$, $C_1$ to $[0 : 1 : 1]$, $[1 : s : st]$, $[1 : s + t - st : t]$ in this order.
3. (The form with points and lines interchanged) Let $P$ and $Q$ be two distinct points and let $n$ be the line $PQ$. Let $a_1, a_2, a_3$ be three distinct lines passing through $P$ and $b_1, b_2, b_3$ three distinct lines passing through $Q$, all six lines being different from $n$. Let $D_{ij}$ be the intersection point of $a_i$ and $b_j$. Then $D_{12} \ne D_{21}$, $D_{13} \ne D_{31}$, $D_{23} \ne D_{32}$, and the three lines $D_{12}D_{21}$, $D_{13}D_{31}$, $D_{23}D_{32}$ are distinct and pass through one point.
:::

## 직관

신발 끈을 묶듯이 두 줄의 구멍을 엇갈려 꿰어 봅시다. 왼쪽 줄의 첫째 구멍은 오른쪽 줄의 둘째 구멍과, 왼쪽 줄의 둘째 구멍은 오른쪽 줄의 첫째 구멍과 이으면 두 끈이 엇갈리는 자리가 하나 생깁니다. 구멍이 셋씩이면 이런 자리가 세 곳 생깁니다. 파포스 정리는 구멍의 간격이 아무리 들쭉날쭉해도 끈이 엇갈리는 세 자리가 한 직선 위에 놓인다고 말합니다.

길이도 각도 나오지 않고, 점을 잇고 직선을 만나게 하는 일만 나옵니다. 그래서 사영변환으로 여섯 점을 옮겨도 가정과 결론이 그대로입니다. 두 직선에서 두 점씩, 모두 네 점을 좌표가 $0$과 $1$뿐인 자리로 옮기면 남는 자유는 $A_3$의 자리 $s$와 $B_3$의 자리 $t$뿐이고, 남은 일은 직선 여섯 개의 식을 쓰고 교점을 구하는 것입니다. 마지막에는 $C_1$과 $C_2$의 대표의 차가 $C_3$의 대표의 상수배가 됩니다.

## 증명

:::idea
$A_1, A_2, B_1, B_2$ 가운데 어느 셋도 한 직선 위에 있지 않으므로 표준 자리로 옮긴다. 그 뒤에는 교점 셋의 좌표를 구해 한 대표가 나머지 두 대표의 일차결합임을 본다.
:::

:::hint
네 점을 옮긴 뒤 직선 $\ell$과 $m$의 식은 무엇입니까? $A_3$이 $A_1$, $A_2$, $I$와 다르다는 것은 $s$에 관한 어떤 조건입니까?
:::

:::hint
$C_1$과 $C_2$의 대표를 첫째 좌표가 $1$이 되게 잡고 빼 보십시오.
:::

:::proof
**(1), (2)** 두 직선 $\ell$과 $m$의 교점은 $I$뿐이므로 $B_1$과 $B_2$는 $\ell$ 위에 있지 않고 $A_1$과 $A_2$는 $m$ 위에 있지 않다. $A_1$과 $A_2$를 지나는 직선은 $\ell$뿐이고 $B_1$과 $B_2$를 지나는 직선은 $m$뿐이므로, $A_1, A_2, B_1, B_2$ 가운데 어느 셋도 한 직선 위에 있지 않다. [[four-points-in-general-position|네 점을 옮기는 사영변환]]의 (4)와 (1)에 의해 이 네 점을 차례로 $[1 : 0 : 0]$, $[0 : 1 : 0]$, $[0 : 0 : 1]$, $[1 : 1 : 1]$로 옮기는 사영변환이 있다. [[projective-transformation|사영변환]]의 (1)과 (3)에 의해 사영변환은 전단사이고, 두 점을 지나는 직선을 옮긴 두 점을 지나는 직선으로, 두 직선의 교점을 옮긴 두 직선의 교점으로 옮기며, 점들이 한 직선 위에 있는지도 바꾸지 않는다. 그러므로 옮긴 점과 직선을 원래의 글자로 부르고, 옮긴 자리에서 증명하면 된다.

**여섯 점.** $\ell$은 $[1 : 0 : 0]$과 $[0 : 1 : 0]$을 지나므로 직선 $z = 0$이고, $m$은 $[0 : 0 : 1]$과 $[1 : 1 : 1]$을 지나므로 직선 $x = y$이다. 교점은 $I = [1 : 1 : 0]$이다. $\ell$의 점 가운데 $A_2 = [0 : 1 : 0]$이 아닌 것은 첫째 좌표가 $0$이 아니므로 $A_3 = [1 : s : 0]$인 $s \in k$가 있다. $A_3 \ne A_1$이므로 $s \ne 0$이고 $A_3 \ne I$이므로 $s \ne 1$이다. $m$의 점 가운데 $B_1 = [0 : 0 : 1]$이 아닌 것은 첫째 좌표가 $0$이 아니므로 $B_3 = [1 : 1 : t]$인 $t \in k$가 있다. $B_3 \ne I$이므로 $t \ne 0$이고 $B_3 \ne B_2$이므로 $t \ne 1$이다.

**여섯 직선.** 다음 식이 두 점의 좌표를 넣어 확인된다.

- 직선 $A_1B_2$는 $y = z$이고, 직선 $A_2B_1$은 $x = 0$이다.
- 직선 $A_1B_3$은 $z = ty$이고, 직선 $A_3B_1$은 $y = sx$이다.
- 직선 $A_2B_3$은 $z = tx$이고, 직선 $A_3B_2$는 $sx - y + (1 - s)z = 0$이다.

각 줄의 두 직선의 계수를 차례로 적으면 $(0, 1, -1)$과 $(1, 0, 0)$, $(0, t, -1)$과 $(s, -1, 0)$, $(t, 0, -1)$과 $(s, -1, 1 - s)$이다. 첫 줄과 둘째 줄에서는 한쪽의 첫째 좌표만 $0$이고, 셋째 줄에서는 한쪽의 둘째 좌표만 $0$이므로, 어느 줄에서도 둘은 서로 상수배가 아니다. [[lines-in-the-projective-plane|사영평면의 직선]]의 (1)의 (i)에 의해 세 쌍은 각각 서로 다른 직선이다.

**세 교점.** 첫 줄에서 $x = 0$, $y = z$이므로 $C_3 = [0 : 1 : 1]$이다. 둘째 줄에서 $x = 1$로 두면 $y = s$, $z = ts$이므로 $C_2 = [1 : s : st]$이다. 셋째 줄에서 $x = 1$로 두면 $z = t$이고
$$
\begin{aligned}
y &= s + (1 - s)t \\
&= s + t - st
\end{aligned}
$$
이므로 $C_1 = [1 : s + t - st : t]$이다. 이로써 (2)가 증명되었다.

**결론.** $c_1 = (1, s + t - st, t)$, $c_2 = (1, s, st)$, $c_3 = (0, 1, 1)$이라 하면
$$
\begin{aligned}
c_1 - c_2 &= (0, t - st, t - st) \\
&= t(1 - s)c_3
\end{aligned}
$$
이다. $t \ne 0$이고 $s \ne 1$이므로 $t(1 - s) \ne 0$이고 $c_1 \ne c_2$이다. $c_1$과 $c_2$는 첫째 좌표가 모두 $1$이므로 $C_1 \ne C_2$이고, $C_3$은 첫째 좌표가 $0$이므로 $C_1$, $C_2$와 다르다. $c_1 = c_2 + t(1 - s)c_3$이므로 사영평면의 직선의 (4)의 (i)에 의해 $C_1$은 직선 $C_2C_3$ 위에 있다.

**(3)** $\delta$를 사영평면의 직선의 (6)의 전단사라 하자. $\delta(A_i) = a_i$, $\delta(B_i) = b_i$, $\delta(I) = n$인 점 $A_i$, $B_i$, $I$를 잡고 $\ell = \delta(P)$, $m = \delta(Q)$라 하자. 같은 (6)의 (i)에 의해 $A_i$와 $I$는 $\ell$ 위에, $B_i$와 $I$는 $m$ 위에 있다. $P \ne Q$이므로 $\ell \ne m$이고 $I$는 그 교점이다. $\delta$가 단사이므로 $A_1, A_2, A_3$은 서로 다르고 $B_1, B_2, B_3$도 서로 다르며 여섯 점은 모두 $I$와 다르다. 따라서 (1)을 쓸 수 있다. (6)의 (iii)에 의해 직선 $A_iB_j$는 $\delta(D_{ij})$이다. (1)에 의해 직선 $A_1B_2$와 $A_2B_1$이 서로 다르므로 $D_{12} \ne D_{21}$이고, 다시 (6)의 (iii)에 의해 직선 $D_{12}D_{21}$은 $\delta(C_3)$이다. 같은 까닭으로 $D_{13} \ne D_{31}$, $D_{23} \ne D_{32}$이고 직선 $D_{13}D_{31}$은 $\delta(C_2)$, 직선 $D_{23}D_{32}$는 $\delta(C_1)$이다. $C_1, C_2, C_3$은 서로 다르고 한 직선 위에 있으므로, (6)의 (ii)에 의해 세 직선 $\delta(C_1)$, $\delta(C_2)$, $\delta(C_3)$은 서로 다르고 한 점을 지난다.
:::

## 예시와 반례

:::example[평행한 두 직선 위의 여섯 점]
$\mathbb{P}^2(\mathbb{R})$의 좌표평면에서 직선 $y = 0$ 위에 $A_1 = (0, 0)$, $A_2 = (1, 0)$, $A_3 = (3, 0)$을, 직선 $y = 1$ 위에 $B_1 = (0, 1)$, $B_2 = (2, 1)$, $B_3 = (3, 1)$을 잡습니다. 두 직선의 교점은 무한원점 $[1 : 0 : 0]$이므로 여섯 점과 다릅니다.

- 직선 $A_1B_2$는 $x = 2y$, 직선 $A_2B_1$은 $x + y = 1$이고 $C_3 = (\tfrac{2}{3}, \tfrac{1}{3})$입니다.
- 직선 $A_1B_3$은 $x = 3y$, 직선 $A_3B_1$은 $x + 3y = 3$이고 $C_2 = (\tfrac{3}{2}, \tfrac{1}{2})$입니다.
- 직선 $A_2B_3$은 $x - 2y = 1$, 직선 $A_3B_2$는 $x + y = 3$이고 $C_1 = (\tfrac{7}{3}, \tfrac{2}{3})$입니다.

세 교점은 모두 직선 $x - 5y + 1 = 0$ 위에 있습니다.
:::

:::example[원소가 두 개나 세 개인 체에서]
$k = \mathbb{Z}_2$이면 직선마다 점이 셋이므로 $\ell$ 위에서 $I$와 다른 점은 둘뿐입니다. 가정을 만족하는 여섯 점이 없으므로 (1)은 할 말이 없습니다. (2)에서 $k - \{0, 1\}$이 공집합인 것과 맞습니다. $k = \mathbb{Z}_3$이면 $s$와 $t$는 모두 $[2]$이고, 사영변환으로 옮긴 뒤의 여섯 점은 한 가지뿐입니다. 이때 원소를 $0$, $1$, $2$로 줄여 쓰면 $C_3 = [0 : 1 : 1]$, $C_2 = [1 : 2 : 1]$, $C_1 = [1 : 0 : 2]$이고 셋은 모두 직선 $x + 2y + z = 0$ 위에 있습니다.
:::

:::counterexample[둘째 직선에서 벗어난 점 하나]
첫 예에서 $B_3$만 $(3, 2)$로 바꾸면 $B_1$, $B_2$, $B_3$은 한 직선 위에 있지 않습니다. $C_3$은 그대로 $(\tfrac{2}{3}, \tfrac{1}{3})$입니다. 직선 $A_1B_3$은 $2x = 3y$이고 $x + 3y = 3$과 만나는 점은 $C_2 = (1, \tfrac{2}{3})$입니다. 직선 $A_2B_3$은 $x - y = 1$이고 $x + y = 3$과 만나는 점은 $C_1 = (2, 1)$입니다. $C_3$과 $C_2$를 잇는 직선의 기울기는 $1$이고 $C_2$와 $C_1$을 잇는 직선의 기울기는 $\tfrac{1}{3}$이므로 세 점은 한 직선 위에 있지 않습니다.
:::

## 역사와 맥락

이 정리는 4세기의 것이고, 파포스의 책 『시나고게』(Synagogue)에 나옵니다. 1639년에 블레즈 파스칼이 두 직선을 원뿔을 자른 곡선 하나로 바꾸어 이 정리를 넓혔습니다. 다비트 힐베르트는 파포스 정리가 길이의 곱셈에서 순서를 바꾸어도 된다는 것과 같은 말임을 알아보았습니다.

## 확인 질문

:::check[$A_1 = I$여도 된다고 하면 (1)은 어떻게 됩니까? 나머지 다섯 점은 서로 다르고 $I$와도 다르다고 합시다.]
세 교점이 서로 다르다는 결론이 깨집니다. $A_1 = I$이면 직선 $A_1B_2$와 $A_1B_3$은 모두 $m$입니다. 직선 $A_2B_1$과 $A_3B_1$은 $m$과 $B_1$에서 만나므로 $C_3 = C_2 = B_1$입니다. 세 점이 한 직선 위에 있기는 하지만, 두 점을 지나는 직선이 있다는 것 이상을 말하지 않습니다.
:::

:::check[증명의 계산에서 $k$의 곱셈이 $st = ts$를 만족한다는 것은 어디에 쓰였습니까?]
$C_2$의 셋째 좌표와 $C_1$의 둘째 좌표에서 쓰였습니다. 직선의 식에 넣어 나오는 값은 각각 $ts$와 $s + (1 - s)t = s + t - st$입니다. 두 값에 든 곱의 순서가 다르고, 이 둘을 같은 것으로 보아야 $c_1 - c_2$의 둘째 좌표 $t - st$와 셋째 좌표 $t - ts$가 같아집니다.
:::
