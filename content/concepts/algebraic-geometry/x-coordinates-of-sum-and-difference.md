---
title: 합과 차의 x좌표
title_en: The x-Coordinates of the Sum and the Difference
aliases: [합과 차의 x좌표의 공식, x좌표의 비, x-coordinates of P + Q and P - Q, addition and subtraction map on x-coordinates]
kind: proposition
field: algebraic-geometry
msc: ["11G05", "14H52"]
level: undergrad
proof: full
summary: 타원곡선의 두 점 P, Q 에 대하여 P + Q 와 P − Q 의 x좌표의 합과 곱을 P 와 Q 의 x좌표만으로 적는다. x좌표를 분자와 분모의 쌍으로 적고 무한원점에는 (1, 0) 을 대응시키면, 같은 식이 모든 두 점에서 0 이 아닌 배수를 빼고 성립한다. 분자와 분모를 유일 인수분해 정역의 서로소인 원소로 잡았을 때의 꼴도 증명한다.
requires: [field, elliptic-curve, points-of-an-elliptic-curve, slope-of-chord-or-tangent, addition-on-elliptic-curve, group-law-on-elliptic-curve, doubling-formula, unique-factorization-domain, divisibility-in-integral-domains, uniqueness-when-irreducibles-are-prime, universal-property-of-field-of-fractions, integral-domain, rational-numbers-field]
sources:
  - ref: li-mordell-weil
    loc: "2.4절 Heights on Elliptic Curves, Theorem 2.4.1 의 증명 (p.27–28); 2.2절 The Descent Procedure and Height Function on Q, Lemma 2.2.1 (a) 의 증명 (p.17), (b) 의 증명 (p.18)"
    checked: original
    note: "(2)의 두 식이 p.27 에 증명 없이 있다(출처는 분모를 (x₁ + x₂)² − 4x₁x₂ 로 적는다). 출처는 두 점의 x좌표 [α₁, β₁], [α₂, β₂] 에 [β₁β₂, α₁β₂ + α₂β₁, α₁α₂] 를 대응시키고, 합과 차의 세쌍이 처음 두 점의 세쌍의 이차식이라는 그림으로 (4)를 말한다. 두 점이 𝓞 이 아니라고 두고 시작하며, 두 점의 x좌표가 같은 경우는 따로 말하지 않는다. 그 이차식의 둘째 성분은 p.27 에 2u(At + v) 로, p.28 에 2u(At + v) + 4Bt² 으로 적혀 있고, (4)의 V 와 맞는 것은 뒤의 것이다. (4)에서 U, V, W 가 모두 0 인 일이 없다는 것은 출처가 p.28 에서 그 세 이차식에 자명하지 않은 공통근이 없음을 보이는 것에 해당한다. (3)의 두 성분은 p.18 의 동차다항식 F(X, Z), G(X, Z) 의 값이다. p.17 에는 합 하나의 x좌표를 두 점의 x좌표와 yy₀ 로 적은 식이 있고, y₀ 의 부호를 바꾼 것과 더하면 (2)의 첫째 식이 된다. (5), (6)은 이 항목이 뒤의 계산에 쓰려고 더했다."
  - ref: mathlib4-elliptic-curves
    loc: "정의 addSubMap, AddSubMap.lean:45–51; 정의 sym2x, AddSubMap.lean:145–154; 정리 addSubMap_sym2x_some_some, AddSubMap.lean:205–213; 정리 sym2x_add_sub_eq_addSubMap_sym2x, AddSubMap.lean:244–266"
    checked: original
    note: "(4)의 진술이 마지막 정리와 같은 말이다. 출처의 sym2x 는 두 점의 x좌표의 비에서 만든 세쌍 (ff′, fg′ + f′g, gg′) 이고, 정리는 P + Q 와 P − Q 의 세쌍의 0 이 아닌 배수가 P 와 Q 의 세쌍에 addSubMap 을 쓴 값과 같다고 말한다. 일반 바이어슈트라스 방정식의 꼴이고, y² = x³ + ax + b 에서는 b₂ = 0, b₄ = 2a, b₆ = 4b, b₈ = −a² 이라 세 성분이 차례로 이 항목의 W, V, U 이다. 출처의 증명은 P = Q, P = −Q, 하나가 무한원점, 나머지로 경우를 나누고, 마지막 경우의 계산은 기호 계산 명령에 맡긴다. 이 항목은 (2)에서 그 계산을 손으로 한다. 파일 머리의 주석은 이 사상을 높이의 어림에 쓰려 한다고 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$가 표수가 $2$도 $3$도 아닌 [[field|체]]이고 $(a, b)$가 $F$ 위의 [[elliptic-curve|타원곡선]]이라 하자. 원소 앞의 정수와 분수는 그 항목의 표기이고, $E_{a,b}(F)$, $\mathbf{o}$, 좌표를 갖는 점, $-P$는 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것, 덧셈과 $2 \cdot P$, $P - Q$는 [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 군에서의 것이다.

**x좌표의 비.** $P \in E_{a,b}(F)$이고 $f, g \in F$라 하자. $(f, g)$가 $P$의 **$x$좌표의 비**(ratio for the $x$-coordinate)인 것은 정확히 다음 둘 가운데 하나일 때이다.

- $P = \mathbf{o}$이고 $f \ne 0$, $g = 0$이다.
- $P = (x, y)$가 좌표를 갖는 점이고 $g \ne 0$, $f = xg$이다.

두 경우 모두 $(f, g) \ne (0, 0)$이다.

**세 식.** $f, g, f', g' \in F$에 대하여
$$
\begin{aligned}
U &= (fg' - f'g)^2, \\
V &= 2(ff' + agg')(fg' + f'g) \\
&\qquad + 4bg^2g'^2, \\
W &= (ff' - agg')^2 \\
&\qquad - 4bgg'(fg' + f'g)
\end{aligned}
$$
로 둔다.

1. ($x$좌표의 비의 성질) $P, Q \in E_{a,b}(F)$라 하자.
   - (i) $(1, 0)$은 $\mathbf{o}$의 $x$좌표의 비이고, $P = (x, y)$가 좌표를 갖는 점이면 $(x, 1)$은 $P$의 $x$좌표의 비이다.
   - (ii) $(f, g)$가 $P$의 $x$좌표의 비라 하자. $f_1, g_1 \in F$에 대하여 $(f_1, g_1)$이 $P$의 $x$좌표의 비인 것은 정확히 $f_1 = tf$, $g_1 = tg$인 $t \in F$, $t \ne 0$이 있을 때이다.
   - (iii) $P$의 $x$좌표의 비 하나가 $Q$의 $x$좌표의 비이기도 한 것은 정확히 $Q = P$이거나 $Q = -P$일 때이다.
2. (합과 곱) $P = (x_1, y_1)$, $Q = (x_2, y_2)$가 좌표를 갖는 점이고 $x_1 \ne x_2$라 하자. 그러면 $P + Q$와 $P - Q$는 좌표를 갖는 점이고, 그 $x$좌표를 각각 $x_+$, $x_-$라 하면
   $$
   \begin{aligned}
   &x_+ + x_- \\
   &\ = \frac{2(x_1x_2 + a)(x_1 + x_2) + 4b}{(x_1 - x_2)^2}, \\[1ex]
   &x_+ \, x_- \\
   &\ = \frac{(x_1x_2 - a)^2 - 4b(x_1 + x_2)}{(x_1 - x_2)^2}
   \end{aligned}
   $$
   이다.
3. (두 배 한 점의 비) $P \in E_{a,b}(F)$이고 $(f, g)$가 $P$의 $x$좌표의 비이면, $P = \mathbf{o}$이거나 $2 \cdot P = \mathbf{o}$일 때를 포함하여
   $$
   \begin{aligned}
   \bigl(\, &f^4 - 2af^2g^2 \\
   &\quad - 8bfg^3 + a^2g^4, \\
   &4g(f^3 + afg^2 + bg^3) \,\bigr)
   \end{aligned}
   $$
   는 $2 \cdot P$의 $x$좌표의 비이다.
4. (합과 차의 비) $P, Q \in E_{a,b}(F)$가 아무 두 점이고 $(f, g)$, $(f', g')$, $(A, B)$, $(C, D)$가 차례로 $P$, $Q$, $P + Q$, $P - Q$의 $x$좌표의 비라 하자. 그러면
   $$
   \begin{aligned}
   BD &= cU, \\
   AD + BC &= cV, \\
   AC &= cW
   \end{aligned}
   $$
   인 $c \in F$, $c \ne 0$이 정확히 하나 있다. $U$, $V$, $W$가 모두 $0$인 일은 없고, $BD$, $AD + BC$, $AC$가 모두 $0$인 일도 없다.
5. (계수를 줄인 꼴) $d \in F$, $d \ne 0$이고 $a_0, b_0 \in F$가 $a = d^2a_0$, $b = d^3b_0$을 만족한다고 하자. $P, Q \in E_{a,b}(F)$이고 $(df, g)$, $(df', g')$, $(dA, B)$, $(dC, D)$가 차례로 $P$, $Q$, $P + Q$, $P - Q$의 $x$좌표의 비이면, $U$, $V$, $W$의 식에서 $a$, $b$를 $a_0$, $b_0$으로 바꾼 것에 대하여 (4)의 결론이 성립한다.
6. (서로소인 비) $R$이 [[unique-factorization-domain|유일 인수분해 정역]]이고 $(F, j)$가 [[universal-property-of-field-of-fractions|분수체의 보편 성질]]의 (4)의 뜻으로 $R$의 분수체 꼴의 쌍이라 하자. $A$, $B$, $C$, $D$, $U$, $V$, $W$가 $R$의 원소이고, $A$와 $B$를 모두 나누는 [[divisibility-in-integral-domains|기약원]]이 $R$에 없으며 $C$와 $D$를 모두 나누는 기약원도 $R$에 없다고 하자.
   - (i) $BD$, $AD + BC$, $AC$를 모두 나누는 기약원은 $R$에 없다.
   - (ii) $c \in F$, $c \ne 0$이 $j(BD) = c\,j(U)$, $j(AD + BC) = c\,j(V)$, $j(AC) = c\,j(W)$를 만족하면, $k \ne 0$인 $k \in R$가 있어
     $$
     \begin{aligned}
     U &= kBD, \\
     V &= k(AD + BC), \\
     W &= kAC
     \end{aligned}
     $$
     이다.
   - (iii) (ii)에서 $U$, $V$, $W$를 모두 나누는 기약원이 $R$에 없으면 $k$는 $R$의 가역원이다.
:::

:::english
Let $F$ be a field whose characteristic is neither $2$ nor $3$, and let $(a, b)$ be an elliptic curve over $F$.

**Ratios for the x-coordinate.** Let $P \in E_{a,b}(F)$ and $f, g \in F$. We call $(f, g)$ a **ratio for the $x$-coordinate** of $P$ exactly when one of the following holds.

- $P = \mathbf{o}$, $f \ne 0$ and $g = 0$.
- $P = (x, y)$ is a point with coordinates, $g \ne 0$ and $f = xg$.

In both cases $(f, g) \ne (0, 0)$.

**Three expressions.** For $f, g, f', g' \in F$ put
$$
\begin{aligned}
U &= (fg' - f'g)^2, \\
V &= 2(ff' + agg')(fg' + f'g) \\
&\qquad + 4bg^2g'^2, \\
W &= (ff' - agg')^2 \\
&\qquad - 4bgg'(fg' + f'g).
\end{aligned}
$$

1. (Properties of ratios) Let $P, Q \in E_{a,b}(F)$.
   - (i) $(1, 0)$ is a ratio for the $x$-coordinate of $\mathbf{o}$, and if $P = (x, y)$ has coordinates, then $(x, 1)$ is a ratio for the $x$-coordinate of $P$.
   - (ii) Let $(f, g)$ be a ratio for the $x$-coordinate of $P$. For $f_1, g_1 \in F$, the pair $(f_1, g_1)$ is a ratio for the $x$-coordinate of $P$ exactly when $f_1 = tf$ and $g_1 = tg$ for some $t \in F$ with $t \ne 0$.
   - (iii) Some ratio for the $x$-coordinate of $P$ is also one for $Q$ exactly when $Q = P$ or $Q = -P$.
2. (Sum and product) Let $P = (x_1, y_1)$ and $Q = (x_2, y_2)$ be points with coordinates and $x_1 \ne x_2$. Then $P + Q$ and $P - Q$ have coordinates, and their $x$-coordinates $x_+$ and $x_-$ satisfy
   $$
   \begin{aligned}
   &x_+ + x_- \\
   &\ = \frac{2(x_1x_2 + a)(x_1 + x_2) + 4b}{(x_1 - x_2)^2}, \\[1ex]
   &x_+ \, x_- \\
   &\ = \frac{(x_1x_2 - a)^2 - 4b(x_1 + x_2)}{(x_1 - x_2)^2}.
   \end{aligned}
   $$
3. (Ratio for the double) If $P \in E_{a,b}(F)$ and $(f, g)$ is a ratio for the $x$-coordinate of $P$, then, also when $P = \mathbf{o}$ or $2 \cdot P = \mathbf{o}$,
   $$
   \begin{aligned}
   \bigl(\, &f^4 - 2af^2g^2 \\
   &\quad - 8bfg^3 + a^2g^4, \\
   &4g(f^3 + afg^2 + bg^3) \,\bigr)
   \end{aligned}
   $$
   is a ratio for the $x$-coordinate of $2 \cdot P$.
4. (Ratios for the sum and the difference) Let $P, Q \in E_{a,b}(F)$ be any two points, and let $(f, g)$, $(f', g')$, $(A, B)$, $(C, D)$ be ratios for the $x$-coordinates of $P$, $Q$, $P + Q$, $P - Q$ respectively. Then there is exactly one $c \in F$ with $c \ne 0$ and
   $$
   \begin{aligned}
   BD &= cU, \\
   AD + BC &= cV, \\
   AC &= cW.
   \end{aligned}
   $$
   $U$, $V$, $W$ are not all $0$, and $BD$, $AD + BC$, $AC$ are not all $0$.
5. (Reduced coefficients) Let $d \in F$, $d \ne 0$, and let $a_0, b_0 \in F$ satisfy $a = d^2a_0$ and $b = d^3b_0$. Let $P, Q \in E_{a,b}(F)$. If $(df, g)$, $(df', g')$, $(dA, B)$, $(dC, D)$ are ratios for the $x$-coordinates of $P$, $Q$, $P + Q$, $P - Q$ respectively, then the conclusion of (4) holds with $a$, $b$ replaced by $a_0$, $b_0$ in the expressions $U$, $V$, $W$.
6. (Coprime ratios) Let $R$ be a unique factorization domain and let $(F, j)$ be a field of fractions of $R$, where $j : R \to F$ is the embedding. Let $A$, $B$, $C$, $D$, $U$, $V$, $W$ be elements of $R$ such that no irreducible element of $R$ divides both $A$ and $B$, and none divides both $C$ and $D$.
   - (i) No irreducible element of $R$ divides all of $BD$, $AD + BC$, $AC$.
   - (ii) If $c \in F$, $c \ne 0$, satisfies $j(BD) = c\,j(U)$, $j(AD + BC) = c\,j(V)$ and $j(AC) = c\,j(W)$, then there is $k \in R$ with $k \ne 0$ and
     $$
     \begin{aligned}
     U &= kBD, \\
     V &= k(AD + BC), \\
     W &= kAC.
     \end{aligned}
     $$
   - (iii) If, in (ii), no irreducible element of $R$ divides all of $U$, $V$, $W$, then $k$ is a unit of $R$.
:::

## 직관

두 점의 $x$좌표만 알고 합의 $x$좌표를 알 수 있을까요? 대개는 알 수 없습니다. $x$좌표는 점의 부호를 잊어버리므로, 답이 $x_+$일 수도 $x_-$일 수도 있기 때문입니다. 그 대신 두 후보를 한꺼번에 보면 사정이 달라집니다. $Q$의 부호를 바꾸면 $x_+$와 $x_-$가 서로 자리를 바꾸므로 합 $x_+ + x_-$와 곱 $x_+x_-$는 그대로이고, 이 둘은 $x_1$, $x_2$의 식으로 적힙니다. 이차방정식의 두 근을 근의 합과 곱으로 다루는 것과 같습니다.

(2)의 분수식에는 쓸 수 없는 경우가 많습니다. $x_1 = x_2$이면 분모가 $0$이고, $P$나 $Q$가 $\mathbf{o}$이면 $x$좌표가 없습니다. 그래서 $x$좌표를 분수로 적고 분자와 분모를 따로 들고 다닙니다. $\mathbf{o}$는 분모가 $0$인 비 $(1, 0)$으로 둡니다. $BD$, $AD + BC$, $AC$는 두 분수 $\frac{A}{B}$, $\frac{C}{D}$의 공통분모, 합의 분자, 곱의 분자입니다. (4)는 이렇게 적으면 예외가 모두 사라진다고 말합니다.

분수는 위아래에 같은 수를 곱해도 같으므로 (4)의 등식은 배수 $c$를 빼고만 맞습니다. 정수나 다항식으로 약분을 끝낸 분수를 쓰면 이 배수를 다스릴 수 있습니다. 그것이 (6)입니다. $U$, $V$, $W$에 공약수가 남을 수는 있어도 $BD$, $AD + BC$, $AC$에는 남지 않으므로, 정수로 적었을 때 뒤의 세 수의 절댓값은 앞의 세 수의 절댓값보다 크지 않습니다.

## 증명

:::idea
(2)는 두 기울기의 제곱의 합과 곱을 계산하고 $y_1^2$, $y_2^2$을 곡선의 방정식으로 없앤다. (4)는 비를 바꾸어도 결론이 그대로임을 먼저 보인 뒤, 하나가 $\mathbf{o}$인 경우, $x$좌표가 다른 경우, $x$좌표가 같은 경우를 편한 비로 확인한다. (6)은 유일 인수분해 정역의 기약원이 소원이라는 것을 쓴다.
:::

:::hint
$s = x_1 + x_2$, $p = x_1x_2$로 두면 $(x_1 - x_2)^2 = s^2 - 4p$이다. 두 기울기의 곱에서는 $y_1^2 - y_2^2$이 나온다. 이것은 $x_1 - x_2$로 나누어진다.
:::

:::proof
아래에서 "점 항목"은 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]을 뜻하고, 짧게 "비"라고 하면 $x$좌표의 비를 뜻한다.

**1의 증명.** (i)은 정의에 넣어 보면 된다.

(ii) $P = \mathbf{o}$이면 $f \ne 0$, $g = 0$이다. $f_1 = tf$, $g_1 = tg$이고 $t \ne 0$이면 $f_1 \ne 0$, $g_1 = 0$이므로 비이다. 거꾸로 $(f_1, g_1)$이 비이면 $f_1 \ne 0$, $g_1 = 0$이므로 $t = \frac{f_1}{f}$로 두면 된다. $P = (x, y)$이면 $g \ne 0$, $f = xg$이다. $f_1 = tf$, $g_1 = tg$, $t \ne 0$이면 $g_1 \ne 0$이고 $f_1 = txg = xg_1$이므로 비이다. 거꾸로 $(f_1, g_1)$이 비이면 $t = \frac{g_1}{g} \ne 0$에 대하여 $g_1 = tg$, $f_1 = xg_1 = txg = tf$이다.

(iii) $Q = P$이면 분명하다. 비의 정의는 $y$좌표를 쓰지 않고, $-P$는 $P = \mathbf{o}$이면 $\mathbf{o}$, 아니면 $P$와 $x$좌표가 같은 점이므로 $P$와 $-P$의 비는 같다. 거꾸로 $(f, g)$가 $P$와 $Q$의 비라 하자. $g = 0$이면 $P = Q = \mathbf{o}$이다. $g \ne 0$이면 두 점은 모두 좌표를 갖고 $x$좌표가 $\frac{f}{g}$로 같으므로 점 항목의 (2)에 의해 $Q = P$이거나 $Q = -P$이다.

**2의 증명.** $x_1 \ne x_2$이므로 점 항목의 (2)에 의해 $Q \ne -P$이고 $-Q \ne -P$이다. $-Q = (x_2, -y_2)$이다. [[addition-on-elliptic-curve|타원곡선의 덧셈]]의 (다)에 의해 $P + Q$와 $P - Q = P + (-Q)$는 좌표를 갖는 점이고, [[slope-of-chord-or-tangent|기울기]]
$$
\begin{aligned}
\lambda &= \lambda(P, Q) = \frac{y_2 - y_1}{x_2 - x_1}, \\[1ex]
\mu &= \lambda(P, -Q) = \frac{-y_2 - y_1}{x_2 - x_1}
\end{aligned}
$$
에 대하여 $x_+ = \lambda^2 - x_1 - x_2$, $x_- = \mu^2 - x_1 - x_2$이다. 다음과 같이 둔다.
$$
\begin{aligned}
s &= x_1 + x_2, \\
p &= x_1x_2, \\
\Delta &= (x_1 - x_2)^2 = s^2 - 4p
\end{aligned}
$$

*기울기의 제곱의 합.* $(y_2 - y_1)^2 + (-y_2 - y_1)^2 = 2(y_1^2 + y_2^2)$이다. $x_1^3 + x_2^3 = s^3 - 3ps$이므로 곡선의 방정식에 의해
$$
\begin{aligned}
y_1^2 + y_2^2 &= x_1^3 + x_2^3 + a(x_1 + x_2) + 2b \\
&= s^3 - 3ps + as + 2b
\end{aligned}
$$
이다. 오른쪽을 $S$라 하면 $\lambda^2 + \mu^2 = \frac{2S}{\Delta}$이다.

*기울기의 곱.* $(y_2 - y_1)(-y_2 - y_1) = y_1^2 - y_2^2$이고
$$
\begin{aligned}
y_1^2 - y_2^2 &= x_1^3 - x_2^3 + a(x_1 - x_2) \\
&= (x_1 - x_2) \\
&\quad \cdot (x_1^2 + x_1x_2 + x_2^2 + a)
\end{aligned}
$$
이다. $x_1^2 + x_1x_2 + x_2^2 = s^2 - p$이므로 $T = s^2 - p + a$라 하면 $\lambda\mu = \frac{(x_1 - x_2)T}{\Delta}$이고, 제곱하면 $\lambda^2\mu^2 = \frac{\Delta T^2}{\Delta^2} = \frac{T^2}{\Delta}$이다.

*합.* $x_+ + x_- = \lambda^2 + \mu^2 - 2s = \frac{2(S - s\Delta)}{\Delta}$이고
$$
\begin{aligned}
S - s\Delta &= s^3 - 3ps + as + 2b \\
&\quad - s^3 + 4ps \\
&= ps + as + 2b \\
&= (p + a)s + 2b
\end{aligned}
$$
이므로 $x_+ + x_- = \frac{2(p + a)s + 4b}{\Delta}$이다.

*곱.* $x_+x_- = (\lambda^2 - s)(\mu^2 - s) = \lambda^2\mu^2 - s(\lambda^2 + \mu^2) + s^2$이므로
$$
x_+x_- = \frac{T^2 - 2sS + s^2\Delta}{\Delta}
$$
이다. 분자를 계산한다. $T = s^2 + (a - p)$이므로
$$
\begin{aligned}
T^2 &= s^4 + 2(a - p)s^2 + (a - p)^2, \\
2sS &= 2s^4 - 6ps^2 \\
&\quad + 2as^2 + 4bs, \\
s^2\Delta &= s^4 - 4ps^2
\end{aligned}
$$
이다. $T^2 - 2sS + s^2\Delta$에서 $s^4$의 계수는 $1 - 2 + 1 = 0$, $ps^2$의 계수는 $-2 + 6 - 4 = 0$, $as^2$의 계수는 $2 - 2 = 0$이고 남는 것은 $(a - p)^2 - 4bs$이다. $(a - p)^2 = (p - a)^2$이므로 (2)의 둘째 등식을 얻는다.

**3의 증명.** 진술의 쌍을 $(f_2, g_2)$라 하자. $P = \mathbf{o}$이면 $f \ne 0$, $g = 0$이므로 $(f_2, g_2) = (f^4, 0)$이고 $f^4 \ne 0$이다. $2 \cdot \mathbf{o} = \mathbf{o}$이므로 이것은 $2 \cdot P$의 비이다.

$P = (x, y)$이면 $f = xg$, $g \ne 0$이다. [[doubling-formula|배점 공식]]의 다항식의 값을 $\psi(x) = x^4 - 2ax^2 - 8bx + a^2$이라 하고 $x^3 + ax + b = y^2$을 쓰면
$$
\begin{aligned}
f_2 &= g^4\psi(x), \\
g_2 &= 4g^4(x^3 + ax + b) \\
&= 4g^4y^2
\end{aligned}
$$
이다. $y \ne 0$이면 $g_2 \ne 0$이고, 배점 공식의 (1)에 의해 $2 \cdot P$는 $x$좌표가 $\frac{\psi(x)}{4y^2} = \frac{f_2}{g_2}$인 점이므로 $(f_2, g_2)$는 그 비이다. $y = 0$이면 $g_2 = 0$이고, 배점 공식의 (2)에 의해 $2 \cdot P = \mathbf{o}$이며 (4)에 의해 $\psi(x) \ne 0$이므로 $f_2 \ne 0$이다. 따라서 $(f_2, g_2)$는 $\mathbf{o}$의 비이다.

**4의 증명.** 진술의 등식을 만족하는 $c \ne 0$이 있으면 "모두 $0$"에 관한 두 문장은 서로 동치이다. 먼저 $BD$, $AD + BC$, $AC$가 모두 $0$일 수 없음을 보인다. $BD = 0$이므로 $B = 0$이거나 $D = 0$이다. $B = 0$이면 $A \ne 0$이고, $AC = 0$에서 $C = 0$, 따라서 $D \ne 0$이다. 그러면 $AD + BC = AD \ne 0$이다. $D = 0$이면 $C \ne 0$이고, $AC = 0$에서 $A = 0$, 따라서 $B \ne 0$이고 $AD + BC = BC \ne 0$이다. 그러므로 $c$가 있으면 $U$, $V$, $W$도 모두 $0$은 아니고, $0$이 아닌 것 하나로 나누어 $c$가 하나로 정해진다. 이제 $c$가 있음을 보인다.

*비를 바꾸기.* 네 점의 비를 다른 비로 바꾸어도 "그런 $c$가 있다"는 결론은 그대로이다. (1)(ii)에 의해 새 비는 $(tf, tg)$, $(t'f', t'g')$, $(vA, vB)$, $(wC, wD)$ 꼴이고 $t$, $t'$, $v$, $w$는 $0$이 아니다. $U$, $V$, $W$의 각 항에는 $f$, $g$ 가운데 것이 두 번, $f'$, $g'$ 가운데 것이 두 번 곱해져 있으므로 $U$, $V$, $W$는 모두 $t^2t'^2$배가 된다. $BD$, $AD + BC$, $AC$는 모두 $vw$배가 된다. 따라서 $c$를 $\frac{vwc}{t^2t'^2}$로 바꾸면 된다. 그러므로 네 점 각각에서 편한 비 하나로만 확인하면 된다.

*경우 1. $Q = \mathbf{o}$.* $P + Q = P - Q = P$이다. $(f, g)$를 $P$의 비라 하고 $(f', g') = (1, 0)$, $(A, B) = (C, D) = (f, g)$로 둔다. $fg' - f'g = -g$, $fg' + f'g = g$, $ff' + agg' = ff' - agg' = f$, $gg' = 0$이므로
$$
\begin{aligned}
U &= g^2 = BD, \\
V &= 2fg = AD + BC, \\
W &= f^2 = AC
\end{aligned}
$$
이다. $c = 1$이다.

*경우 2. $P = \mathbf{o}$이고 $Q \ne \mathbf{o}$.* $P + Q = Q$이고 $P - Q = -Q$이다. $(f', g')$을 $Q$의 비라 하면 (1)(iii)에 의해 $-Q$의 비이기도 하다. $(f, g) = (1, 0)$, $(A, B) = (C, D) = (f', g')$으로 둔다. $fg' - f'g = g'$, $fg' + f'g = g'$, $ff' + agg' = ff' - agg' = f'$, $gg' = 0$이므로 $U = g'^2 = BD$, $V = 2f'g' = AD + BC$, $W = f'^2 = AC$이다. $c = 1$이다.

*경우 3. $P = (x_1, y_1)$, $Q = (x_2, y_2)$이고 $x_1 \ne x_2$.* $(f, g) = (x_1, 1)$, $(f', g') = (x_2, 1)$로 두고, (2)에 의해 $P + Q$와 $P - Q$는 좌표를 갖는 점이므로 $(A, B) = (x_+, 1)$, $(C, D) = (x_-, 1)$로 둔다. 그러면
$$
\begin{aligned}
U &= (x_1 - x_2)^2, \\
V &= 2(x_1x_2 + a)(x_1 + x_2) + 4b, \\
W &= (x_1x_2 - a)^2 - 4b(x_1 + x_2)
\end{aligned}
$$
이고 $U \ne 0$이다. $BD = 1$, $AD + BC = x_+ + x_-$, $AC = x_+x_-$이므로 (2)에 의해 $c = \frac{1}{U}$로 두면 된다.

*경우 4. $P$, $Q$가 $x$좌표가 같은 점.* 점 항목의 (2)에 의해 $Q = P$이거나 $Q = -P$이다. $Q = P$이면 $P + Q = 2 \cdot P$, $P - Q = \mathbf{o}$이고, $Q = -P$이면 $P + Q = \mathbf{o}$, $P - Q = 2 \cdot P$이다. 곧 둘 가운데 하나는 $2 \cdot P$이고 다른 하나는 $\mathbf{o}$이다. $(A, B)$와 $(C, D)$를 맞바꾸어도 $BD$, $AD + BC$, $AC$는 그대로이므로 $(A, B)$가 $2 \cdot P$의 비이고 $(C, D) = (1, 0)$이라 해도 된다. $P$의 $x$좌표를 $x$라 하고 $(f, g) = (f', g') = (x, 1)$로 둔다. $U = 0$이고
$$
\begin{aligned}
V &= 2(x^2 + a) \cdot 2x + 4b \\
&= 4(x^3 + ax + b), \\
W &= (x^2 - a)^2 - 8bx \\
&= x^4 - 2ax^2 - 8bx + a^2
\end{aligned}
$$
이다. (3)을 $(f, g) = (x, 1)$에 쓰면 $(W, V)$는 $2 \cdot P$의 비이므로 $(A, B) = (W, V)$로 둘 수 있다. $BD = 0 = U$, $AD + BC = B = V$, $AC = A = W$이다. $c = 1$이다. 이 경우는 $2 \cdot P = \mathbf{o}$일 때를 포함한다.

모든 두 점이 네 경우 가운데 하나에 든다.

**5의 증명.** $f$, $f'$, $a$, $b$ 자리에 $df$, $df'$, $d^2a_0$, $d^3b_0$을 넣은 $U$, $V$, $W$의 값을 $U_1$, $V_1$, $W_1$이라 하고, $f$, $f'$, $a_0$, $b_0$을 넣은 값을 $U_0$, $V_0$, $W_0$이라 하자.
$$
\begin{aligned}
df \cdot g' \pm df' \cdot g &= d(fg' \pm f'g), \\
df \cdot df' \pm d^2a_0gg' &= d^2(ff' \pm a_0gg')
\end{aligned}
$$
이므로 $U_1 = d^2U_0$, $V_1 = d^3V_0$, $W_1 = d^4W_0$이다. $(dA, B)$, $(dC, D)$에 (4)를 쓰면 $c_1 \ne 0$이 있어
$$
\begin{aligned}
BD &= c_1d^2U_0, \\
d(AD + BC) &= c_1d^3V_0, \\
d^2AC &= c_1d^4W_0
\end{aligned}
$$
이다. 둘째 식을 $d$로, 셋째 식을 $d^2$으로 나누면 $c = c_1d^2$에 대하여 $BD = cU_0$, $AD + BC = cV_0$, $AC = cW_0$이다. $c \ne 0$이고 $BD$, $d(AD + BC)$, $d^2AC$가 모두 $0$은 아니므로 $BD$, $AD + BC$, $AC$도, 따라서 $U_0$, $V_0$, $W_0$도 모두 $0$은 아니다. $c$는 $0$이 아닌 것 하나로 정해지므로 하나뿐이다.

**6의 증명.** [[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (2)에 의해 $R$의 기약원은 모두 소원이다. 곧 기약원 $q$가 곱 $uv$를 나누면 $q \mid u$이거나 $q \mid v$이다.

(i) 기약원 $q$가 $BD$, $AD + BC$, $AC$를 모두 나눈다고 하자. $q \mid BD$이므로 $q \mid B$이거나 $q \mid D$이다. $q \mid B$라 하자. $A$와 $B$를 모두 나누는 기약원이 없으므로 $q \nmid A$이다. $q \mid AC$에서 $q \mid C$이고, $q \mid BC$이므로 $q \mid (AD + BC) - BC = AD$, 따라서 $q \mid D$이다. $q$가 $C$와 $D$를 모두 나누므로 가정에 어긋난다. $q \mid D$이면 $A$, $B$와 $C$, $D$의 역할을 바꾸어 같은 논법을 쓴다.

(ii) $c \in F$이고 $c \ne 0$이므로 $c = j(m)j(l)^{-1}$이고 $m \ne 0$, $l \ne 0$인 $m, l \in R$가 있다. $j$는 단사인 환 준동형이므로 $R$에서
$$
\begin{aligned}
lBD &= mU, \\
l(AD + BC) &= mV, \\
lAC &= mW
\end{aligned}
$$
이다. 이 세 등식을 만족하고 $m \ne 0$, $l \ne 0$인 $m, l \in R$의 쌍 가운데 $m$의 [[unique-factorization-domain|길이]]가 가장 작은 것을 잡는다(길이는 $0$ 이상인 정수이다). $m$이 가역원임을 보인다. 아니라면 유일 인수분해 정역의 (3)에 의해 $q \mid m$인 기약원 $q$가 있고 $m = qm'$이다. $q$는 $lBD$, $l(AD + BC)$, $lAC$를 모두 나눈다. $q \nmid l$이면 $q$가 $BD$, $AD + BC$, $AC$를 모두 나누어 (i)에 어긋난다. 따라서 $l = ql'$이고, [[integral-domain|정역]] $R$에서 $q \ne 0$을 소거하면 쌍 $(m', l')$도 세 등식을 만족한다. $m' \ne 0$, $l' \ne 0$이고 유일 인수분해 정역의 (2)(iv)에 의해 $m'$의 길이는 $m$의 길이보다 작으므로 $m$을 잡은 방법에 어긋난다. 그러므로 $m$은 가역원이고, $k = m^{-1}l$로 두면 $k \ne 0$이며 세 등식에서 $U = kBD$, $V = k(AD + BC)$, $W = kAC$이다.

(iii) $k$가 가역원이 아니면 $q \mid k$인 기약원 $q$가 있고, (ii)의 등식에 의해 $q$는 $U$, $V$, $W$를 모두 나눈다. 이것은 가정에 어긋난다.
:::

## 예시와 반례

:::example[두 점의 합과 차에서 확인하기]
[[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 타원곡선 $y^2 = x^3 - 7x + 10$의 점 $P = (1, 2)$, $Q = (2, 2)$를 봅시다. $a = -7$, $b = 10$이고 $x_1x_2 = 2$, $x_1 + x_2 = 3$이므로
$$
\begin{aligned}
x_+ + x_- &= 2 \cdot (-5) \cdot 3 + 40 \\
&= 10, \\
x_+x_- &= 81 - 120 = -39
\end{aligned}
$$
입니다. 합이 $10$이고 곱이 $-39$인 두 수는 $-3$과 $13$입니다. 직접 더하면 $P + Q$의 기울기는 $0$이라 $x_+ = -3$이고, $P - Q$의 기울기는 $\frac{-2 - 2}{2 - 1} = -4$라 $x_- = 16 - 3 = 13$입니다.
:::

:::example[약분한 비와 배수 k]
같은 곡선에서 $P = Q = (-1, 4)$로 두면 $x$좌표의 비는 $(f, g) = (f', g') = (-1, 1)$입니다. $U = 0$, $V = 4 \cdot 16 = 64$, $W = 1 + 14 + 80 + 49 = 144$입니다. 접선의 기울기가 $\frac{3 - 7}{8} = -\frac{1}{2}$이므로 $2 \cdot P$의 $x$좌표는 $\frac{1}{4} + 2 = \frac{9}{4}$이고, 약분한 비 $(A, B) = (9, 4)$와 $(C, D) = (1, 0)$에서 $BD = 0$, $AD + BC = 4$, $AC = 9$입니다. (6)을 $R = \mathbb{Z}$에 쓴 정수 $k$는 $16$입니다.
:::

:::counterexample[합의 x좌표 하나만 묻는 것]
$P + Q$의 $x$좌표가 $P$와 $Q$의 $x$좌표만으로 늘 정해지는 것은 아닙니다. 첫 예시에서 $Q$를 $-Q = (2, -2)$로 바꾸면 두 $x$좌표는 $1$과 $2$로 그대로인데 합의 $x$좌표는 $-3$에서 $13$으로 바뀝니다.
:::

## 확인 질문

:::check[타원곡선 $y^2 = x^3 + 1$의 $\mathbb{Q}$ 위의 점 $P = (2, 3)$, $Q = (-1, 0)$에서 $x_+$와 $x_-$를 구하라.]
$a = 0$, $b = 1$, $x_1x_2 = -2$, $x_1 + x_2 = 1$이고 분모는 $9$입니다. $x_+ + x_- = \frac{-4 + 4}{9} = 0$, $x_+x_- = \frac{4 - 4}{9} = 0$이므로 둘 다 $0$입니다. $Q = -Q$이므로 $P + Q = P - Q$이고, 두 $x$좌표가 같은 것은 당연합니다.
:::

:::check[$P$의 $x$좌표의 비가 $(f, g)$이고 $Q = (e, 0)$이 위수가 2인 점이면 $U$, $V$, $W$는 어떤 관계를 만족하는가?]
$Q = -Q$이므로 $P + Q = P - Q$이고 $(A, B) = (C, D)$로 둘 수 있습니다. 그러면 $BD = B^2$, $AD + BC = 2AB$, $AC = A^2$이므로 $(AD + BC)^2 = 4(BD)(AC)$이고, (4)에 의해 $V^2 = 4UW$입니다.
:::
