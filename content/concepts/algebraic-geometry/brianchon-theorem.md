---
title: 브리앙숑 정리와 그 역
title_en: Brianchon's Theorem and Its Converse
aliases: [브리앙숑의 정리, Brianchon theorem, hexagon circumscribed about a conic]
kind: theorem
field: algebraic-geometry
msc: ["51N15", "14N05"]
level: undergrad
summary: 표수가 2 가 아닌 체 위에서 기약 이차곡선의 여섯 접선으로 만든 육각형의 마주 보는 꼭짓점을 이은 세 직선은 한 점을 지난다. 파스칼 정리의 점과 직선을 극선으로 맞바꾼 것이다. 거꾸로 어느 셋도 한 점을 지나지 않는 여섯 직선에서 세 직선이 한 점을 지나면 여섯 직선은 이차곡선에 접한다.
requires: [field, characteristic-of-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-field, projective-plane-over-a-field, lines-in-the-projective-plane, plane-algebraic-curve, multiplicity-of-a-point-on-a-curve, parametrization-of-a-conic, classification-of-conics, five-points-determine-a-conic, pascal-theorem, polar-line]
proof: full
sources:
  - ref: traves-converse-pascal
    loc: "5절 Further Reading and Exercises, Exercise 16의 3 (c)와 각주 5, p.23"
    checked: original
    note: "출처는 기약 이차곡선의 접선의 쌍대가 다시 기약 이차곡선 위의 점이 된다는 것을 적고, 파스칼 정리의 쌍대를 취해 이 정리를 보이라는 문제를 낸다. 출처의 철자는 'Briançon' 이다. 진술 (1)은 그 문제의 정리이고, 고정한 내적 대신 이차곡선 자신이 정하는 극선으로 증명한다. '역사와 맥락'은 각주 5 에서 온 것이다. 진술 (2)는 접선의 쌍대가 이차곡선을 이룬다는 말을 대칭행렬의 역행렬로 적은 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 [[characteristic-of-a-ring|표수]]가 $2$가 아니라 하자. $\mathbb{P}^2(k)$는 [[projective-plane-over-a-field|체 위의 사영평면]], 직선 $\ell_u$와 직선 $PQ$는 [[lines-in-the-projective-plane|사영평면의 직선]], 기약과 "위에 있다"는 [[plane-algebraic-curve|사영평면의 대수곡선]], 접선은 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]], 이차곡선은 [[parametrization-of-a-conic|기약 이차곡선의 매개화]], 대칭행렬은 [[classification-of-conics|이차곡선의 분류]], 극선 $\delta_C(P)$는 [[polar-line|이차곡선이 정하는 극선]]의 것이다. 번호에 수를 더하는 약속, $\ell_i$, $Q_j$는 [[pascal-theorem|파스칼 정리와 그 역]]의 것이다.

1. (브리앙숑 정리) $C$가 기약 이차곡선이고 $P_1, \dots, P_6$이 $C$ 위의 서로 다른 여섯 점이라 하자. $P_i$에서 $C$의 접선을 $t_i$라 하면 $t_i \ne t_{i+1}$이고, 두 직선의 교점을 $V_i$라 하자. 그러면 $C$의 대칭행렬의 계수는 $3$이고 다음이 성립한다.
   - (i) $\delta_C(V_i)$는 직선 $\ell_i = P_iP_{i+1}$이고 $V_1, \dots, V_6$은 서로 다르다.
   - (ii) $j = 1, 2, 3$에 대하여 직선 $V_jV_{j+3}$은 $\delta_C(Q_j)$이다. 세 직선 $V_1V_4$, $V_2V_5$, $V_3V_6$은 서로 다르고 한 점을 지난다. 그 점은 극선이 $Q_1, Q_2, Q_3$을 지나는 직선인 점이다.
2. (접선일 조건) $C$가 이차곡선이고 그 대칭행렬 $A$의 계수가 $3$이라 하자. $u \in k^3$, $u \ne 0$일 때 직선 $\ell_u$가 $C$ 위의 어떤 점에서 $C$의 접선인 것은 정확히 $u^TA^{-1}u = 0$일 때이다. 이때 그 점은 $[A^{-1}u]$이다.
3. (브리앙숑 정리의 역) $t_1, \dots, t_6$이 서로 다른 여섯 직선이고 어느 셋도 한 점을 지나지 않는다고 하자. $t_7 = t_1$로 쓰고 $t_i$와 $t_{i+1}$의 교점을 $V_i$라 하면 $V_1, \dots, V_6$은 서로 다르다. 세 직선 $V_1V_4$, $V_2V_5$, $V_3V_6$이 모두 지나는 점이 있으면, $t_1, \dots, t_6$이 각각 $C$ 위의 어떤 점에서 $C$의 접선인 기약 이차곡선 $C$가 있다.
:::

:::english
Let $k$ be a field whose characteristic is not $2$. $\mathbb{P}^2(k)$ is that of the entry on the projective plane over a field; the lines $\ell_u$ and $PQ$ are those of the entry on lines in the projective plane; irreducible curves and "lie on" are those of the entry on algebraic curves in the projective plane; tangent lines are those of the entry on the multiplicity of a point on a curve; conics are those of the entry on the parametrization of an irreducible conic; the symmetric matrix is that of the entry on the classification of conics, and the polar line $\delta_C(P)$ is that of the entry on polar lines. The convention on adding to indices, $\ell_i$ and $Q_j$ are those of the entry on Pascal's theorem.

1. (Brianchon's theorem) Let $C$ be an irreducible conic and $P_1, \dots, P_6$ six distinct points on $C$. Let $t_i$ be the tangent line of $C$ at $P_i$. Then $t_i \ne t_{i+1}$; let $V_i$ be the intersection point of the two lines. The symmetric matrix of $C$ has rank $3$ and the following hold.
   - (i) $\delta_C(V_i)$ is the line $\ell_i = P_iP_{i+1}$, and $V_1, \dots, V_6$ are distinct.
   - (ii) For $j = 1, 2, 3$ the line $V_jV_{j+3}$ is $\delta_C(Q_j)$. The three lines $V_1V_4$, $V_2V_5$, $V_3V_6$ are distinct and pass through one point. That point is the point whose polar line is the line through $Q_1, Q_2, Q_3$.
2. (When a line is a tangent line) Let $C$ be a conic whose symmetric matrix $A$ has rank $3$. For $u \in k^3$, $u \ne 0$, the line $\ell_u$ is the tangent line of $C$ at some point on $C$ exactly when $u^TA^{-1}u = 0$. In this case that point is $[A^{-1}u]$.
3. (Converse of Brianchon's theorem) Let $t_1, \dots, t_6$ be six distinct lines no three of which pass through one point. Write $t_7 = t_1$ and let $V_i$ be the intersection point of $t_i$ and $t_{i+1}$; then $V_1, \dots, V_6$ are distinct. If there is a point through which all three lines $V_1V_4$, $V_2V_5$, $V_3V_6$ pass, then there is an irreducible conic $C$ such that each of $t_1, \dots, t_6$ is the tangent line of $C$ at some point on $C$.
:::

## 직관

파스칼 정리는 곡선 위의 여섯 점에서 시작해 직선을 긋고 교점을 얻습니다. 브리앙숑 정리는 곡선의 여섯 접선에서 시작해 교점을 얻고 직선을 긋습니다. 두 정리는 '점'과 '직선', '두 점을 잇는다'와 '두 직선이 만난다', '한 직선 위에 있다'와 '한 점을 지난다'를 맞바꾼 것입니다.

이 맞바꿈을 극선이 해 줍니다. 곡선 위의 점 $P_i$는 접선 $t_i$로, 두 접선의 교점 $V_i$는 두 접점을 잇는 변 $\ell_i$로, 마주 보는 두 변의 교점 $Q_j$는 마주 보는 두 꼭짓점을 잇는 대각선 $V_jV_{j+3}$으로 바뀝니다. 그러면 $Q_1, Q_2, Q_3$이 한 직선 위에 있다는 말이 세 대각선이 한 점을 지난다는 말이 됩니다.

여섯 점이 서로 다르다는 가정은 이웃한 두 접선이 만나는 점을 하나로 정하고 파스칼 정리를 쓰는 데에 필요합니다. 곡선이 기약이라는 가정은 점마다 접선이 하나씩 있다는 것과 대칭행렬의 계수가 $3$이라는 데에 쓰입니다. 표수가 $2$가 아니라는 가정은 극선을 정하는 데에 쓰이고, 표수가 $2$이면 정리 자체가 뜻을 잃습니다. 아래 반례에서 봅니다. 여섯 점이 있으려면 파스칼 정리의 (2)에 의해 $k$의 원소가 다섯 이상이어야 합니다.

## 증명

:::idea
(1)은 파스칼 정리에 $\delta_C$를 적용한 것이다. (3)에는 아직 이차곡선이 없으므로, 직선의 좌표를 점으로 읽는 전단사 $\delta$로 여섯 직선을 여섯 점으로 바꾸어 파스칼 정리의 역을 쓴다. 얻은 이차곡선의 대칭행렬의 역행렬이 찾는 곡선을 준다.
:::

:::hint
$V_i$는 $P_i$에서의 접선과 $P_{i+1}$에서의 접선 위에 있습니다. $V_i$의 극선은 어떤 두 점을 지납니까?
:::

:::proof
**(1)의 증명.** $A$를 $C$의 대칭행렬이라 하자. $C$는 기약이고 $C$ 위에 점이 둘 이상 있으므로 이차곡선의 분류의 (4)와 (5)에 의해 $\operatorname{rank} A$는 $2$도 $1$도 아니다. 따라서 $\operatorname{rank} A = 3$이고 극선이 정해진다. 이차곡선이 정하는 극선의 (4)에 의해 $t_i = \delta_C(P_i)$이고, 그 항목의 (1)에 의해 $t_1, \dots, t_6$은 서로 다르다.

(i): $V_i$가 $t_i$와 $t_{i+1}$ 위에 있으므로 이차곡선이 정하는 극선의 (3)의 (i)에 의해 $\delta_C(V_i)$는 직선 $P_iP_{i+1}$이다. 파스칼 정리와 그 역의 (1)에 의해 $\ell_1, \dots, \ell_6$은 서로 다르므로 $V_1, \dots, V_6$도 서로 다르다.

(ii): 두 극선 $\delta_C(V_j) = \ell_j$와 $\delta_C(V_{j+3}) = \ell_{j+3}$의 교점이 $Q_j$이므로 이차곡선이 정하는 극선의 (3)의 (i)에 의해 직선 $V_jV_{j+3}$은 $\delta_C(Q_j)$이다. 파스칼 정리와 그 역의 (1)에 의해 $Q_1, Q_2, Q_3$은 서로 다르고 한 직선 위에 있다. 이 직선은 이차곡선이 정하는 극선의 (1)에 의해 어떤 점 $S$의 극선 $\delta_C(S)$이고, 그 항목의 (3)의 (ii)에 의해 세 직선 $\delta_C(Q_j)$는 $S$를 지난다. $\delta_C$는 일대일이므로 세 직선은 서로 다르다.

**(2)의 증명.** $p = A^{-1}u$라 하면 $p \ne 0$이고 $\ell_u = \ell_{Ap} = \delta_C([p])$이다. 이차곡선이 정하는 극선의 (4)에 의해 이 직선이 $C$ 위의 어떤 점에서 $C$의 접선인 것은 정확히 $[p]$가 $C$ 위에 있을 때이고, 그때 그 점은 $[p]$이다. [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (5)에 의해 곱의 전치는 전치의 곱을 순서를 바꾸어 적은 것이다. $A$가 대칭이므로 $A^{-1}$도 대칭이고([[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (5)의 (iv)) $p^TAp = u^TA^{-1}AA^{-1}u = u^TA^{-1}u$이다.

**(3)의 증명.** 사영평면의 직선의 (6)의 전단사 $\delta$에 대하여 $t_i = \delta(R_i)$인 점 $R_i = [r_i]$를 잡는다. $R_1, \dots, R_6$은 서로 다르고, 그 (6)의 (ii)에 의해 어느 셋도 한 직선 위에 있지 않다. 그 (6)의 (iii)에 의해 직선 $R_iR_{i+1}$은 $\delta(V_i)$이다. 파스칼 정리와 그 역의 (3)에 의해 이 여섯 직선은 서로 다르므로 $V_1, \dots, V_6$은 서로 다르다. 직선 $R_jR_{j+1}$과 직선 $R_{j+3}R_{j+4}$의 교점을 $Q'_j$라 하면, 다시 사영평면의 직선의 (6)의 (iii)에 의해 직선 $V_jV_{j+3}$은 $\delta(Q'_j)$이다.

세 직선 $V_jV_{j+3}$이 모두 지나는 점이 있으므로 사영평면의 직선의 (6)의 (ii)에 의해 $Q'_1, Q'_2, Q'_3$은 한 직선 위에 있다. 파스칼 정리와 그 역의 (3)에 의해 $R_1, \dots, R_6$을 모두 지나는 기약 이차곡선 $C'$이 있다. $C'$의 대칭행렬을 $A'$이라 하면 (1)의 증명의 첫머리와 같은 까닭으로 $\operatorname{rank} A' = 3$이다. 대칭행렬 $A'^{-1}$이 정하는 이차곡선을 $C$라 하자. $r_i^TA'r_i = 0$이고 $(A'^{-1})^{-1} = A'$이므로, (2)에 의해 $t_i = \ell_{r_i}$는 $C$ 위의 어떤 점에서 $C$의 접선이다. $A'^{-1}$의 계수가 $3$이므로 이차곡선의 분류의 (3)에 의해 $C$는 기약이다.
:::

## 예시와 반례

:::example[포물선의 여섯 접선]
$\mathbb{Q}$ 위의 포물선 $x = y^2$에서 $y$좌표가 $0, -1, 1, 2, 3, -2$인 여섯 점을 이 차례로 잡습니다. $y$좌표가 $a$인 점의 접선은 $x - 2ay + a^2 = 0$이고, $a$와 $b$에서의 두 접선은 $(ab, \tfrac{a + b}{2})$에서 만납니다. 따라서
$$
\begin{aligned}
V_1 &= (0, -\tfrac{1}{2}), & V_4 &= (6, \tfrac{5}{2}), \\
V_2 &= (-1, 0), & V_5 &= (-6, \tfrac{1}{2}), \\
V_3 &= (2, \tfrac{3}{2}), & V_6 &= (0, -1)
\end{aligned}
$$
입니다. 직선 $V_1V_4$는 $x - 2y = 1$, 직선 $V_2V_5$는 $x + 10y = -1$, 직선 $V_3V_6$은 $5x - 4y = 4$이고, 셋은 모두 $(\tfrac{2}{3}, -\tfrac{1}{6})$을 지납니다. 이 점의 극선은 $3x + y + 2 = 0$이고, 같은 여섯 점에서 파스칼 정리가 주는 직선과 같습니다.
:::

:::counterexample[표수가 2 인 체의 접선]
$k$의 표수가 $2$이면 $XZ - Y^2$의 점 $[s^2 : st : t^2]$에서의 접선은 $t^2x + s^2z = 0$입니다. $y$가 식에 나오지 않으므로 모든 접선이 $[0 : 1 : 0]$을 지납니다. 그래서 서로 다른 여섯 점을 잡아도 $V_1, \dots, V_6$이 모두 $[0 : 1 : 0]$이고, 직선 $V_jV_{j+3}$을 말할 수 없습니다. 파스칼 정리는 이때에도 성립합니다.
:::

:::counterexample[이차곡선에 접하지 않는 여섯 직선]
위의 예에서 $t_1, \dots, t_5$는 그대로 두고 $t_6$만 직선 $x = 1$로 바꿉시다. 여섯 직선 가운데 어느 셋도 한 점을 지나지 않습니다. $V_1, \dots, V_4$는 그대로이고, $t_5$는 $x - 6y + 9 = 0$, $t_1$은 $x = 0$이므로 $V_5 = (1, \tfrac{5}{3})$이고 $V_6$은 무한원점 $[0 : 1 : 0]$입니다. 직선 $V_3V_6$은 $x = 2$, 직선 $V_1V_4$는 $x - 2y = 1$, 직선 $V_2V_5$는 $5x - 6y = -5$입니다. 앞의 둘은 $(2, \tfrac{1}{2})$에서 만나고 $5 \cdot 2 - 6 \cdot \tfrac{1}{2} = 7 \ne -5$이므로 셋은 한 점을 지나지 않습니다. (1)에 의해 이 여섯 직선이 모두 접하는 기약 이차곡선은 없습니다.
:::

## 역사와 맥락

이 정리의 이름은 프랑스의 군사 학교 교수였던 샤를 쥘리앵 브리앙숑(1783–1864)에게서 온 것입니다.

## 확인 질문

:::check[(1)의 세 직선이 지나는 점이 $C$ 위에 있을 수 있습니까?]
있을 수 있습니다. 그 점 $S$가 $C$ 위에 있는 것은 정확히 $Q_1, Q_2, Q_3$을 지나는 직선 $\delta_C(S)$가 $S$에서 $C$의 접선일 때입니다. 예컨대 $\mathbb{Q}$ 위의 포물선 $x = y^2$에서 $y$좌표가 $-4, -1, 1, -2, -3, 3$인 여섯 점을 이 차례로 잡으면, 마주 보는 두 변의 기울기가 서로 같아 $Q_1, Q_2, Q_3$이 모두 무한원점입니다. 무한원직선은 $[1 : 0 : 0]$에서 포물선의 접선이므로 $S = [1 : 0 : 0]$입니다. 세 직선 $V_1V_4$, $V_2V_5$, $V_3V_6$은 차례로 $y = -\tfrac{5}{2}$, $y = 0$, $y = -\tfrac{1}{2}$입니다.
:::

:::check[서로 다른 다섯 직선에 모두 접하는 이차곡선도 정할 수 있습니까?]
어느 셋도 한 점을 지나지 않으면 하나로 정해집니다. 직선 $t_i = \ell_{r_i}$의 좌표로 만든 다섯 점 $[r_i]$는 어느 셋도 한 직선 위에 있지 않으므로 [[five-points-determine-a-conic|다섯 점을 지나는 이차곡선]]의 (2)와 (3)에 의해 이 점들을 지나는 이차곡선 $C'$이 하나 있고, 기약이며 점이 있으므로 대칭행렬 $A'$의 계수가 $3$입니다. (2)에 의해 $\ell_{r_i}$가 모두 접선인, 계수가 $3$인 이차곡선은 대칭행렬이 $A'^{-1}$의 상수배인 것 하나입니다.
:::
