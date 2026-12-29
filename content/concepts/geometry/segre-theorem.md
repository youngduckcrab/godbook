---
title: 세그레의 정리
title_en: Segre's Theorem on Ovals
aliases: [세그레 정리, 오벌은 이차곡선, Segre's theorem, ovals are conics]
kind: theorem
field: geometry
msc: ["51E21", "51E15"]
level: undergrad
summary: 원소의 개수가 홀수인 유한체 위의 사영평면에서 오벌은 특이점이 없는 이차곡선의 점 전체와 같다. 어느 세 점도 한 직선에 있지 않다는 조건만으로 이차식이 정해진다. 오벌끼리는 사영변환으로 옮겨진다.
proof: full
requires: [set-operations, number-of-elements-is-unique, subset-of-finite-set, field, characteristic-of-a-ring, polynomial-ring-in-several-variables, projective-plane-over-a-field, lines-in-the-projective-plane, projective-transformation, homogenization, plane-algebraic-curve, formal-partial-derivatives, multiplicity-of-a-point-on-a-curve, parametrization-of-a-conic, classification-of-conics, five-points-determine-a-conic, arc-in-a-projective-plane, tangents-of-an-oval, conics-are-ovals, lemma-of-tangents]
sources:
  - ref: browne-dougherty-o-cathain-segre-theorem
    loc: "3절 The main theorem, Theorem 16과 그 증명, p.11–12; Remark 17, p.12; 1절의 Corollary 11과 그 뒤의 문단, p.7"
    checked: original
    note: "Theorem 16 은 표수가 홀수인 유한 사영평면에서 점이 가장 많은 oval(maximal oval)의 점이 이차식을 만족한다는 것이고, (2)의 중심 부분이다. 세 점을 좌표점으로, 세 접선을 두 좌표의 합이 0 인 직선으로 맞춘 뒤 넷째 점에서의 접선을 접선 보조정리로 정하는 길은 같다. 출처는 넷째 점과 좌표점 둘로 된 세 삼각형에 데자르그 정리를 써서 접선의 계수에 관한 세 등식을 얻는다. 이 항목은 그 가운데 두 등식을 접선 보조정리의 (3)에서 바로 얻어 쓰고, 셋째 등식은 쓰지 않는다. 표수가 홀수라는 가정은 출처에서도 마지막 식 2b₃(c₁c₂ + c₂c₃ + c₃c₁) = 0 에서 2 를 없앨 때 쓰인다(p.12). Remark 17 은 이차곡선이 모두 사영 동치라고 적는다. p.7 은 이차곡선이 가장 큰 oval 이라는 Corollary 11 의 역이 세그레의 정리라고 적는다. (3)은 세 점을 정해 옮길 수 있다는 것까지 진술한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 원소가 $q$개인 유한한 [[field|체]]이고 **$q$가 홀수**라 하자. [[conics-are-ovals|이차곡선으로 된 오벌]]의 (1)에 의해 $k$의 [[characteristic-of-a-ring|표수]]는 $2$가 아니다. $S = k[X, Y, Z]$는 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이다. $\mathbb{P}^2(k)$의 오벌은 [[arc-in-a-projective-plane|유한 사영평면의 아크와 오벌]]의 것, 곧 어느 세 점도 한 직선 위에 있지 않은 $q + 1$개의 점의 집합이다. 이차곡선은 [[parametrization-of-a-conic|기약 이차곡선의 매개화]], 그 대칭행렬과 계수 $\operatorname{rank} A$는 [[classification-of-conics|이차곡선의 분류]], $\mathbf{Z}_{\mathbb{P}}(C)$는 [[plane-algebraic-curve|사영평면의 대수곡선]], $MP$와 $MK$는 [[projective-transformation|사영변환]]의 것이다. $C_1 = XY + YZ + ZX$라 하고, $e_1, e_2, e_3$은 $k^3$의 표준기저이다. 다음이 성립한다.

1. (정규형) $K$가 $\mathbb{P}^2(k)$의 오벌이고 $P_1, P_2, P_3$이 $K$의 서로 다른 세 점이면, $M[e_i] = P_i$($i = 1, 2, 3$)이고 $K = M\mathbf{Z}_{\mathbb{P}}(C_1)$인 $M \in GL_3(k)$가 있다.
2. (세그레의 정리) $\mathbb{P}^2(k)$의 부분집합 $K$가 오벌인 것은 정확히 $K = \mathbf{Z}_{\mathbb{P}}(C)$이고 대칭행렬 $A$가 $\operatorname{rank} A = 3$인 이차곡선 $C$가 있을 때이다. $K$가 오벌이면 $K = \mathbf{Z}_{\mathbb{P}}(C)$인 이차곡선 $C$는 상수배를 빼고 하나뿐이다.
3. (오벌끼리 옮기기) $K$와 $K'$이 $\mathbb{P}^2(k)$의 오벌이고, $P_1, P_2, P_3$이 $K$의 서로 다른 세 점, $P_1', P_2', P_3'$이 $K'$의 서로 다른 세 점이면, $MK = K'$이고 $MP_i = P_i'$($i = 1, 2, 3$)인 $M \in GL_3(k)$가 있다.
:::

:::english
Let $k$ be a finite field with $q$ elements, and assume that **$q$ is odd**. Then the characteristic of $k$ is not $2$. An oval of $\mathbb{P}^2(k)$ is a set of $q + 1$ points no three of which lie on a line. Let $C_1 = XY + YZ + ZX$, and let $e_1, e_2, e_3$ be the standard basis of $k^3$. The following hold.

1. (Normal form) If $K$ is an oval of $\mathbb{P}^2(k)$ and $P_1, P_2, P_3$ are three distinct points of $K$, there is $M \in GL_3(k)$ with $M[e_i] = P_i$ for $i = 1, 2, 3$ and $K = M\mathbf{Z}_{\mathbb{P}}(C_1)$.
2. (**Segre's theorem**) A subset $K$ of $\mathbb{P}^2(k)$ is an oval if and only if $K = \mathbf{Z}_{\mathbb{P}}(C)$ for some conic $C$ whose symmetric matrix $A$ satisfies $\operatorname{rank} A = 3$. If $K$ is an oval, the conic $C$ with $K = \mathbf{Z}_{\mathbb{P}}(C)$ is unique up to a nonzero scalar multiple.
3. (Moving ovals to ovals) If $K$ and $K'$ are ovals of $\mathbb{P}^2(k)$, $P_1, P_2, P_3$ are three distinct points of $K$, and $P_1', P_2', P_3'$ are three distinct points of $K'$, there is $M \in GL_3(k)$ with $MK = K'$ and $MP_i = P_i'$ for $i = 1, 2, 3$.
:::

## 직관

오벌의 정의에는 식이 없습니다. 점 $q + 1$개를 어느 셋도 한 직선에 놓이지 않게 골랐을 뿐입니다. 그런데 $q$가 홀수이면 그렇게 고른 점들은 반드시 이차식 하나의 해 전체가 됩니다. 실수 평면에서는 이런 일이 없습니다. 볼록하고 매끄러운 닫힌곡선은 타원이 아닌 것도 얼마든지 있습니다. 유한 평면에서 다른 점은 $q + 1$이 홀수 위수에서 가능한 가장 큰 개수라는 것입니다. 자리가 꽉 차 있어 조금도 움직일 틈이 없습니다.

꽉 찼다는 사실을 식으로 바꾸는 것이 [[lemma-of-tangents|접선 보조정리]]입니다. 오벌의 세 점을 좌표점에 놓고 배율을 맞추면 세 접선은 $y + z = 0$, $z + x = 0$, $x + y = 0$이 됩니다. 이제 넷째 점 $c$를 아무 데나 잡고, $c$에서의 접선을 모르는 식 $b_1x + b_2y + b_3z = 0$으로 둡니다. 보조정리를 두 번 쓰면 세 계수의 비가 $c$로 적힙니다. 그런데 접선은 $c$ 자신을 지납니다. 이 당연한 말을 적으면
$$
2(c_1c_2 + c_2c_3 + c_3c_1) = 0
$$
이 나옵니다. 어느 넷째 점이든 같은 이차식을 만족한다는 뜻입니다.

앞에 붙은 $2$가 $q$가 홀수라는 가정이 쓰이는 자리입니다. 표수가 $2$이면 이 등식은 $0 = 0$이라 아무것도 말해 주지 않습니다.

## 증명

:::idea
세 점을 좌표점으로 옮기고 대각행렬로 세 접선을 맞춘다. 나머지 점 $c$에서의 접선의 계수를 접선 보조정리로 구한 뒤, 접선이 $c$를 지난다는 식을 쓰면 $c$가 $C_1$ 위에 있다. 점의 개수가 같으므로 오벌은 $C_1$의 점 전체이다.
:::

:::hint
$[e_1]$, $[e_2]$, $[e_3]$에서의 접선의 식 $Y - a_1Z$, $Z - a_2X$, $X - a_3Y$에 대각행렬을 합성해 $Y + Z$, $Z + X$, $X + Y$의 상수배로 만들어 보세요. $a_1a_2a_3 = -1$이 필요합니다.
:::

:::hint
세 점 $[e_1], [e_2], [c]$와 세 점 $[e_2], [e_3], [c]$에 접선 보조정리의 (3)을 쓰세요.
:::

:::proof
**$C_1$에 관한 준비.** $C_1$의 대칭행렬을 $A_1$이라 하자. $A_1$의 대각성분은 $0$이고 나머지 성분은 $2^{-1}$이다. $p \in k^3$이 $A_1p = 0$을 만족하면 $p_2 + p_3 = p_1 + p_3 = p_1 + p_2 = 0$이고
$$
\begin{aligned}
2p_1 &= (p_1 + p_2) + (p_1 + p_3) \\
&\qquad - (p_2 + p_3) = 0
\end{aligned}
$$
이다. $2 \ne 0$이므로 $p_1 = 0$이고 $p_2 = p_3 = 0$이다. 이차곡선의 분류의 (1)의 (iv)에 의해 $C_1$은 특이점이 없고, (3)에 의해 $\operatorname{rank} A_1 = 3$이다. 이차곡선으로 된 오벌의 (2)에 의해 $\mathbf{Z}_{\mathbb{P}}(C_1)$은 오벌이고 원소가 $q + 1$개이다.

**(1)의 증명.** $K$가 아크이므로 $P_1$, $P_2$, $P_3$은 한 직선 위에 있지 않다. 사영변환의 (4)의 (i)에 의해 $M_0[e_i] = P_i$인 $M_0 \in GL_3(k)$가 있다. 아크와 오벌의 (5)에 의해 $K_0 = M_0^{-1}K$는 $[e_1]$, $[e_2]$, $[e_3]$을 포함하는 오벌이다. 접선 보조정리의 (2)에 의해 이 세 점에서 $K_0$의 접선의 식은 차례로 $Y - a_1Z$, $Z - a_2X$, $X - a_3Y$이고 $a_1, a_2, a_3 \in k^{\times}$은 $a_1a_2a_3 = -1$을 만족한다.

대각성분이 차례로 $1$, $a_1a_2$, $-a_2$이고 나머지 성분이 $0$인 행렬을 $D$라 하자. 대각성분이 모두 $0$이 아니므로 그 역원을 대각성분으로 하는 대각행렬이 $D$의 역행렬이고, $D \in GL_3(k)$이며 $D[e_i] = [e_i]$이다. $K_1 = D^{-1}K_0$이라 하자. $K_1$은 $[e_1]$, $[e_2]$, $[e_3]$을 포함하는 오벌이고, 아크와 오벌의 (5)와 대수곡선의 (6)에 의해 이 세 점에서 $K_1$의 접선의 식은 $K_0$의 접선의 식에 $D$를 합성한 것이다. $D$를 합성하면 $X$, $Y$, $Z$가 차례로 $X$, $a_1a_2Y$, $-a_2Z$로 바뀌므로 그 식은
$$
\begin{aligned}
a_1a_2Y + a_1a_2Z &= a_1a_2(Y + Z), \\
-a_2Z - a_2X &= -a_2(Z + X), \\
X - a_1a_2a_3Y &= X + Y
\end{aligned}
$$
이다. 따라서 $[e_1]$, $[e_2]$, $[e_3]$에서 $K_1$의 접선의 식으로 $Y + Z$, $Z + X$, $X + Y$를 잡을 수 있다.

$[c]$, $c = (c_1, c_2, c_3)$이 $K_1$의 점이고 $[e_1]$, $[e_2]$, $[e_3]$이 아니라 하자. $[c]$에서 $K_1$의 접선의 식을 $B = b_1X + b_2Y + b_3Z$라 하면 $B(e_i) = b_i$이다. 접선 보조정리의 (3)을 세 점 $[e_1]$, $[e_2]$, $[c]$와 식 $Y + Z$, $Z + X$, $B$에 쓰면
$$
(c_1 + c_3)\,b_1 = (c_2 + c_3)\,b_2
$$
이고, 세 점 $[e_2]$, $[e_3]$, $[c]$와 식 $Z + X$, $X + Y$, $B$에 쓰면
$$
(c_1 + c_2)\,b_2 = (c_1 + c_3)\,b_3
$$
이다. 또 같은 (3)에 의해 $b_2 \ne 0$이고, $c$에서의 $Z + X$의 값 $c_1 + c_3$도 $0$이 아니다. $s = b_2(c_1 + c_3)^{-1}$이라 하면 $s \ne 0$이고 두 등식에서
$$
\begin{gathered}
b_1 = s(c_2 + c_3),\quad b_2 = s(c_1 + c_3), \\
b_3 = s(c_1 + c_2)
\end{gathered}
$$
이다. $[c]$에서의 접선은 $[c]$를 지나므로 $B(c) = 0$이고
$$
\begin{aligned}
0 &= s\bigl((c_2 + c_3)c_1 + (c_1 + c_3)c_2 \\
&\qquad + (c_1 + c_2)c_3\bigr) \\
&= 2s(c_1c_2 + c_2c_3 + c_3c_1)
\end{aligned}
$$
이다. $k$의 표수가 $2$가 아니므로 $2s \ne 0$이고 $C_1(c) = 0$이다. $C_1(e_i) = 0$이므로 $K_1 \subseteq \mathbf{Z}_{\mathbb{P}}(C_1)$이다. 두 집합의 원소는 모두 $q + 1$개이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 $K_1 = \mathbf{Z}_{\mathbb{P}}(C_1)$이다. $M = M_0D$라 하면 $M[e_i] = M_0[e_i] = P_i$이고 $K = M_0K_0 = M_0DK_1 = M\mathbf{Z}_{\mathbb{P}}(C_1)$이다.

**(2)의 증명.** $K = \mathbf{Z}_{\mathbb{P}}(C)$이고 $\operatorname{rank} A = 3$이면 이차곡선으로 된 오벌의 (2)에 의해 $K$는 오벌이다. 거꾸로 $K$가 오벌이면 $|K| = q + 1 \ge 4$이므로 $K$에서 서로 다른 세 점을 잡아 (1)의 $M$을 얻는다. $C = C_1 \circ M^{-1}$이라 하면 대수곡선의 (6)에 의해 $\mathbf{Z}_{\mathbb{P}}(C) = M\mathbf{Z}_{\mathbb{P}}(C_1) = K$이고, 이차곡선의 분류의 (1)의 (iii)에 의해 $C$의 대칭행렬의 계수는 $\operatorname{rank} A_1 = 3$이다.

이제 $C$가 $K = \mathbf{Z}_{\mathbb{P}}(C)$인 아무 이차곡선이라 하고, 위의 $M$에 대하여 $C' = C \circ M$이라 하자. $\mathbf{Z}_{\mathbb{P}}(C') = M^{-1}K = \mathbf{Z}_{\mathbb{P}}(C_1)$이다. $C'$이 $[e_1]$, $[e_2]$, $[e_3]$을 지나므로 $X^2$, $Y^2$, $Z^2$의 계수는 $0$이고
$$
C' = fYZ + gXZ + hXY
$$
이다($f, g, h \in k$). 이차곡선으로 된 오벌의 (3)을 $C'$과 $C_1$에 쓰면, $[e_i]$에서 $C'$의 접선과 $C_1$의 접선은 모두 오벌 $\mathbf{Z}_{\mathbb{P}}(C_1)$의 접선이므로 같다. [[formal-partial-derivatives|형식적 편도함수]]의 값을 넣은 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]]의 (6)의 (i)에 의해 $C'$의 접선의 식은 $[e_1]$에서 $hY + gZ$, $[e_2]$에서 $hX + fZ$이고, $C_1$의 접선의 식은 $Y + Z$, $X + Z$이다. 같은 직선의 식은 서로 상수배이므로 $h = g$이고 $h = f$이다. 따라서 $C' = fC_1$이고 $C = C' \circ M^{-1} = f(C_1 \circ M^{-1})$이다. $C \ne 0$이므로 $f \ne 0$이다. 곧 $C$는 $C_1 \circ M^{-1}$의 상수배이다.

**(3)의 증명.** (1)에 의해 $M_1[e_i] = P_i$, $K = M_1\mathbf{Z}_{\mathbb{P}}(C_1)$인 $M_1$과 $M_2[e_i] = P_i'$, $K' = M_2\mathbf{Z}_{\mathbb{P}}(C_1)$인 $M_2$가 있다. $M = M_2M_1^{-1}$이라 하면 사영변환의 (1)에 의해 $MP_i = M_2[e_i] = P_i'$이고 $MK = M_2\mathbf{Z}_{\mathbb{P}}(C_1) = K'$이다.
:::

## 예시와 반례

:::example[원소가 세 개인 체의 X² + Y² + Z²]
$k = \mathbb{Z}_3$에서 $C = X^2 + Y^2 + Z^2$을 봅시다. $0$이 아닌 원소의 제곱은 $1$이므로 $C$ 위의 점은 세 좌표가 모두 $0$이 아닌 네 점 $[1 : 1 : 1]$, $[1 : 1 : -1]$, $[1 : -1 : 1]$, $[1 : -1 : -1]$입니다. 앞의 세 점의 대표를 $(-1, -1, -1)$, $(1, 1, -1)$, $(1, -1, 1)$로 잡아 열로 놓은 행렬을 $M$이라 하면
$$
\begin{aligned}
C \circ M = {}&(-X + Y + Z)^2 \\
&+ (-X + Y - Z)^2 \\
&+ (-X - Y + Z)^2
\end{aligned}
$$
입니다. 제곱항의 계수는 $3 = 0$이고 $XY$, $XZ$, $YZ$의 계수는 모두 $-2 = 1$이므로 $C \circ M = XY + YZ + ZX$입니다. (1)의 정규형이고, 오벌의 넷째 점은 $M[1 : 1 : 1] = [1 : -1 : -1]$입니다.
:::

:::example[q = 3에서 넷째 점을 지나는 이차곡선]
$\mathbb{Z}_3$ 위에서 $[e_1]$, $[e_2]$, $[e_3]$, $[1 : 1 : 1]$을 지나는 이차곡선은 $fYZ + gXZ + hXY$이고 $f + g + h = 0$인 것입니다. $f = g = h$이거나, 셋 가운데 하나가 $0$이고 나머지 둘이 $1$과 $-1$입니다. 뒤의 경우는 예컨대 $X(Z - Y)$처럼 두 직선이고, 점이 네 개보다 많습니다. 네 점만으로는 네 점을 지나는 이차곡선이 하나로 정해지지 않지만, 점 전체가 이 네 점과 같은 이차곡선은 상수배를 빼고 $XY + YZ + ZX$ 하나입니다. (2)의 뒷부분이 $q = 3$에서 말하는 것이 이것입니다.
:::

:::counterexample[점이 q − 1개인 아크]
오벌이 아닌 아크는 이차곡선 위에 있지 않을 수 있습니다. $\mathbb{P}^2(\mathbb{Z}_7)$의 여섯 점 $[1 : 0 : 0]$, $[0 : 1 : 0]$, $[0 : 0 : 1]$, $[1 : 1 : 1]$, $[1 : 2 : 3]$, $[1 : 3 : 4]$는 어느 셋도 한 직선 위에 있지 않습니다. 앞의 세 점을 지나는 이차곡선 $fYZ + gXZ + hXY$가 넷째와 다섯째 점을 지나려면 $f + g + h = 0$이고 $6f + 3g + 2h = 0$이어야 합니다. 첫 식으로 $h$를 없애면 $4f + g = 0$이므로 $g = 3f$이고 $h = 3f$입니다. $YZ + 3XZ + 3XY$에 $(1, 3, 4)$를 넣으면 $12 + 12 + 9 = 33 = 5 \ne 0$이므로 여섯 점을 모두 지나는 이차곡선은 없습니다. 꽉 찬 아크라는 가정은 접선이 점마다 하나라는 데와 접선 보조정리에서 쓰입니다.
:::

:::counterexample[표수가 2일 때 사라지는 식]
$q$가 짝수이면 (1)의 증명의 마지막 식은 $0 = 0$입니다. 이때 $y + z = 0$, $z + x = 0$, $x + y = 0$은 모두 $[1 : 1 : 1]$을 지나고, $[c]$에서의 접선의 식으로 얻은 $(c_2 + c_3)X + (c_1 + c_3)Y + (c_1 + c_2)Z$도 $[1 : 1 : 1]$을 지납니다. 증명이 준 정보는 접선이 한 점에서 만난다는 [[tangents-of-an-oval|오벌의 접선과 중심점]]의 (2)뿐이고, $c$에 관한 조건은 남지 않습니다.
:::

## 확인 질문

:::check[$q$가 홀수일 때 $\mathbb{P}^2(k)$의 서로 다른 두 오벌이 함께 갖는 점은 많아야 몇 개입니까?]
많아야 네 개입니다. 두 오벌이 다섯 점을 함께 가지면, 이 다섯 점은 어느 셋도 한 직선 위에 있지 않으므로 [[five-points-determine-a-conic|다섯 점을 지나는 이차곡선]]의 (2)에 의해 다섯 점을 지나는 이차곡선은 하나뿐입니다. (2)에 의해 두 오벌은 저마다 이차곡선의 점 전체이므로 같은 오벌입니다. $q = 3$이면 오벌의 점이 네 개뿐이므로 서로 다른 두 오벌이 함께 갖는 점은 많아야 셋입니다.
:::

:::check[(1)의 증명에서 $c_1 + c_3 \ne 0$인 까닭은 무엇입니까?]
$c_1 + c_3$은 $[e_2]$에서의 접선 $z + x = 0$의 식에 $c$를 넣은 값입니다. $0$이면 이 접선이 오벌의 다른 점 $[c]$를 지나게 되어 접선이라는 것에 어긋납니다. $c_2 + c_3$과 $c_1 + c_2$도 같은 까닭으로 $0$이 아닙니다.
:::
