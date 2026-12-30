---
title: 삼차곡면의 예
title_en: Examples of Cubic Surfaces
aliases: [페르마 삼차곡면, 클렙슈 삼차곡면, 삼차곡선 위의 원뿔, 매끄럽지 않은 삼차곡면의 직선, Fermat cubic surface, Clebsch cubic surface, singular cubic surfaces]
kind: proposition
field: algebraic-geometry
msc: ["14J26", "14J17", "14N05"]
level: undergrad
summary: 삼차곡면 네 가지의 직선을 살펴본다. 세제곱의 합으로 주어진 페르마 곡면에서는 스물일곱 직선을 모두 식으로 적을 수 있다. 클렙슈 곡면은 표수가 3 이나 5 일 때만 매끄럽지 않다. 매끄럽지 않은 곡면에서는 직선이 셋뿐일 수도 있고 무한히 많을 수도 있다.
requires: [algebraically-closed-field, characteristic-of-a-ring, polynomial-ring-in-several-variables, properties-of-polynomial-rings-in-several-variables, unique-factorization-domain, total-degree-and-homogeneous-polynomials, smooth-projective-hypersurface, projective-algebraic-set, projective-space-over-a-field, twenty-seven-lines, formal-partial-derivatives, multiple-roots-and-derivative, frobenius-map, finite-set, plane-algebraic-curve, line-and-plane-curve, intersections-in-projective-space, lines-in-the-projective-plane, polynomials-vanishing-everywhere-in-several-variables, lines-meeting-a-line-on-a-cubic-surface]
proof: full
sources:
  - ref: kollar-rational-and-nonrational-varieties
    loc: "Exercise 13 의 풀이 (p.55–56), Exercise 10 의 풀이의 끝 (p.53)"
    checked: original
    note: "출처는 네 부정원의 세제곱에 계수를 붙여 더한 곡면의 식을 둘씩 묶어 일차식의 곱 둘의 합으로 쓰고 직선을 찾는다. (1)은 계수가 모두 1 인 경우이다. 이 항목은 표수를 밝히고, 적은 직선이 서로 다르다는 것과 이것이 전부라는 것을 스물일곱 직선의 정리로 확인한다. (3)의 곡면은 p.53 의 X₀ⁿ − X₁X₂⋯X_n 에서 n = 3 인 것과 부호와 부정원의 이름만 다르다. 출처는 그 초곡면에서 점 [1 : 1 : ⋯ : 1] 을 지나는 원뿔곡선이 유한 개임을 독자에게 맡긴다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $S = k[X, Y, Z, W]$가 부정원이 넷인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. $\operatorname{char} k$는 [[characteristic-of-a-ring|환의 표수]], 매끄럽다는 말은 [[smooth-projective-hypersurface|매끄러운 사영 초곡면]], $\mathbf{Z}_{\mathbb{P}}$는 [[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]], 직선은 [[projective-space-over-a-field|체 위의 사영공간]]의 것이다. $F \in S$가 $0$이 아닌 $3$차 [[total-degree-and-homogeneous-polynomials|동차다항식]]일 때 $\mathbf{Z}_{\mathbb{P}}(F)$에 포함되는 $\mathbb{P}^3(k)$의 직선을 $F$의 직선이라 부른다.

1. (페르마 곡면) $F = X^3 + Y^3 + Z^3 + W^3$이라 하자. $\operatorname{char} k \ne 3$이면 $F$는 매끄럽고 $k$에는 $\omega^3 = 1$인 $\omega$가 정확히 셋 있다. $F$의 직선은 정확히, $\omega^3 = {\omega'}^3 = 1$인 $\omega$, $\omega'$에 대한
   $$
   \begin{aligned}
   &X + \omega Y = Z + \omega' W = 0, \\
   &X + \omega Z = Y + \omega' W = 0, \\
   &X + \omega W = Y + \omega' Z = 0
   \end{aligned}
   $$
   의 $27$개이다. $\operatorname{char} k = 3$이면 $F = (X + Y + Z + W)^3$이고 $F$는 매끄럽지 않다.
2. (클렙슈 곡면) $F = X^3 + Y^3 + Z^3 + W^3 - (X + Y + Z + W)^3$이라 하자. $\operatorname{char} k = 3$이면 $F = 0$이다. $\operatorname{char} k \ne 3$이면 $F \ne 0$이고, $F$가 매끄러운 것은 정확히 $\operatorname{char} k \ne 5$일 때이다. $\operatorname{char} k = 5$이면 $[1 : 1 : 1 : 1]$에서 $F$와 모든 편도함수가 $0$이다.
3. (직선이 셋뿐인 곡면) $F = XYZ - W^3$은 매끄럽지 않고, $F$의 직선은 정확히 $X = W = 0$, $Y = W = 0$, $Z = W = 0$의 셋이다.
4. (원뿔) $f \in k[X, Y, Z]$가 기약인 $3$차 동차다항식, 곧 기약인 [[plane-algebraic-curve|대수곡선]]이라 하고 $F = f(X, Y, Z) \in S$라 하자. $F$는 매끄럽지 않다. $F$의 직선은 정확히, $f(a, b, c) = 0$인 $[a : b : c] \in \mathbb{P}^2(k)$에 대하여 $[0 : 0 : 0 : 1]$과 $[a : b : c : 0]$을 지나는 직선이고, 무한히 많다.
:::

:::english
Let $k$ be an algebraically closed field and let $S = k[X, Y, Z, W]$ be a polynomial ring in four variables. Here $\operatorname{char} k$ is the characteristic of a ring, smooth is as in smooth projective hypersurfaces, $\mathbf{Z}_{\mathbb{P}}$ is as in projective algebraic sets and the Zariski topology, and lines are as in projective space over a field. For a nonzero homogeneous polynomial $F \in S$ of degree $3$, a line of $\mathbb{P}^3(k)$ contained in $\mathbf{Z}_{\mathbb{P}}(F)$ is called a line of $F$.

1. (The Fermat surface) Let $F = X^3 + Y^3 + Z^3 + W^3$. If $\operatorname{char} k \ne 3$, then $F$ is smooth and there are exactly three $\omega$ in $k$ with $\omega^3 = 1$. The lines of $F$ are exactly the $27$ lines
   $$
   \begin{aligned}
   &X + \omega Y = Z + \omega' W = 0, \\
   &X + \omega Z = Y + \omega' W = 0, \\
   &X + \omega W = Y + \omega' Z = 0
   \end{aligned}
   $$
   for $\omega$, $\omega'$ with $\omega^3 = {\omega'}^3 = 1$. If $\operatorname{char} k = 3$, then $F = (X + Y + Z + W)^3$ and $F$ is not smooth.
2. (The Clebsch surface) Let $F = X^3 + Y^3 + Z^3 + W^3 - (X + Y + Z + W)^3$. If $\operatorname{char} k = 3$, then $F = 0$. If $\operatorname{char} k \ne 3$, then $F \ne 0$, and $F$ is smooth if and only if $\operatorname{char} k \ne 5$. If $\operatorname{char} k = 5$, then $F$ and all its partial derivatives are $0$ at $[1 : 1 : 1 : 1]$.
3. (A surface with only three lines) $F = XYZ - W^3$ is not smooth, and the lines of $F$ are exactly the three lines $X = W = 0$, $Y = W = 0$ and $Z = W = 0$.
4. (Cones) Let $f \in k[X, Y, Z]$ be an irreducible homogeneous polynomial of degree $3$, that is, an irreducible plane algebraic curve, and let $F = f(X, Y, Z) \in S$. Then $F$ is not smooth. The lines of $F$ are exactly the lines through $[0 : 0 : 0 : 1]$ and $[a : b : c : 0]$ for $[a : b : c] \in \mathbb{P}^2(k)$ with $f(a, b, c) = 0$, and there are infinitely many of them.
:::

## 직관

[[twenty-seven-lines|스물일곱 직선의 정리]]는 직선이 몇 개인지 알려 주지만 어디에 있는지는 말하지 않습니다. 식이 대칭이면 직선을 손으로 찾을 수 있습니다. 세제곱의 합은 둘씩 묶으면 $X^3 + Y^3$과 $Z^3 + W^3$이 저마다 일차식 셋의 곱으로 갈라지므로, 양쪽에서 일차식을 하나씩 $0$으로 두면 직선이 나옵니다. 이렇게 $27$개를 찾으면 더 찾지 않아도 됩니다. 정리가 그것이 전부라고 말해 주기 때문입니다.

매끄럽다는 조건이 왜 필요한지도 예로 보입니다. $XYZ = W^3$에는 직선이 셋뿐이고, 원뿔에는 무한히 많습니다. 특이한 점이 생기면 직선의 수가 줄 수도 있고 늘 수도 있습니다.

같은 식이라도 체의 표수에 따라 성질이 바뀝니다. 클렙슈 곡면의 식은 정수 계수이고, 표수 $5$에서만 특이한 점을 갖고 표수 $3$에서는 아예 사라집니다.

## 증명

:::idea
(1)은 직선 $27$개를 적고 서로 다르다는 것만 보이면 된다. (2)는 편도함수의 공통 영점을 찾는 것이다. (3)은 직선 위에서 네 좌표가 일차식이 되므로 일차식 셋의 곱이 일차식의 세제곱일 때를 따지는 것이고, (4)는 직선을 평면으로 비추는 것이다.
:::

:::hint
(2)에서 $s = x + y + z + w$라 하면 편도함수가 모두 $0$이라는 것은 네 좌표의 제곱이 모두 $s^2$과 같다는 뜻입니다. $s = 1$로 두고 네 좌표를 더해 보세요.
:::

:::hint
(3)에서 직선 위의 점을 $ub + vb'$으로 쓰면 네 좌표는 $u$와 $v$의 일차식입니다. 일차식 셋의 곱이 일차식의 세제곱이면 유일 인수분해는 무엇을 말하나요?
:::

:::proof
**(1)** $\operatorname{char} k \ne 3$이라 하자. [[smooth-projective-hypersurface|매끄러운 사영 초곡면]]의 (6)에 의해 $F$는 매끄럽다. $T^3 - 1 \in k[T]$의 도함수는 $3T^2$이고 $T^3 - 1$의 근은 $0$이 아니므로, 이 다항식에는 중근이 없다([[multiple-roots-and-derivative|중근과 도함수]]의 (1)). $k$가 대수적으로 닫혀 있으므로 $T^3 - 1$은 일차식 셋의 곱이고, 근은 정확히 셋이다.

$\omega^3 = {\omega'}^3 = 1$이라 하자. 직선 $X + \omega Y = Z + \omega' W = 0$의 점은 $[-\omega y : y : -\omega' w : w]$이고, 거기서 $F$의 값은
$$
\begin{aligned}
&-\omega^3y^3 + y^3 \\
&\quad - {\omega'}^3w^3 + w^3 = 0
\end{aligned}
$$
이다. $F$는 부정원의 순서를 바꾸어도 변하지 않으므로 나머지 두 꼴의 직선도 $F$의 직선이다.

이 직선들은 서로 다르다. 직선 $X + \omega Y = Z + \omega' W = 0$에는 $[-\omega : 1 : 0 : 0]$과 $[0 : 0 : -\omega' : 1]$이 있다. 이 직선의 점 가운데 $Z = W = 0$인 것은 앞의 점뿐이고 $X = Y = 0$인 것은 뒤의 점뿐이므로, 직선이 $\omega$와 $\omega'$을 정한다. 둘째 꼴의 직선 $X + \omega_1 Z = Y + \omega_1' W = 0$에서 $Z = W = 0$이면 $X = Y = 0$이므로 $[-\omega : 1 : 0 : 0]$은 둘째 꼴의 직선에 있지 않고, 셋째 꼴에서도 같다. 부정원의 순서를 바꾸면 둘째 꼴과 셋째 꼴도 서로 다르다는 것을 얻는다. 그러므로 적은 직선은 서로 다른 $3 \cdot 9 = 27$개이고, [[twenty-seven-lines|매끄러운 삼차곡면의 스물일곱 직선]]의 (1)에 의해 이것이 $F$의 직선 전부이다.

$\operatorname{char} k = 3$이면 $\operatorname{char} S = 3$이므로(환의 표수의 (5)의 (ii)) [[frobenius-map|프로베니우스 사상]]의 (1)에 의해 $F = (X + Y + Z + W)^3$이다. 편도함수는 모두 $0$이므로 $F$의 영점마다 $F$와 모든 편도함수가 $0$이고, $F$는 매끄럽지 않다.

**(2)** $\operatorname{char} k = 3$이면 (1)에 의해 $F = 0$이다. $\operatorname{char} k \ne 3$이라 하자. $X^2Y$의 계수가 $-3 \ne 0$이므로 $F \ne 0$이다. $v = (x_1, x_2, x_3, x_4) \in k^4 - \{0\}$이고 $s = x_1 + x_2 + x_3 + x_4$이면 [[formal-partial-derivatives|형식적 편도함수]]의 (1), (2), (4)의 (ii)에 의해
$$
\partial_jF(v) = 3(x_j^2 - s^2)
$$
이다. 모든 $j$에서 이 값이 $0$이라 하자. 그러면 모든 $j$에서 $x_j^2 = s^2$이다. $s = 0$이면 $v = 0$이 되므로 $s \ne 0$이고, $v$를 $s^{-1}v$로 바꾸어 $s = 1$이라 해도 된다. 이때 $x_j$는 $1$이거나 $-1$이다. $-1$인 것의 개수를 $r$이라 하면 $1 = s = 4 - 2r$, 곧 $k$에서 $2r - 3 = 0$이다. $r = 0, 1, 2, 3, 4$에서 정수 $2r - 3$은 $-3, -1, 1, 3, 5$이므로, $\operatorname{char} k$는 $3$이거나 $5$이다([[characteristic-of-a-ring|환의 표수]]의 (1)). 따라서 $\operatorname{char} k$가 $3$도 $5$도 아니면 편도함수의 공통 영점이 없고 $F$는 매끄럽다. $\operatorname{char} k = 5$이면 $v = (1, 1, 1, 1)$에서 $F(v) = 4 - 64 = -60 = 0$이고 $\partial_jF(v) = 3(1 - 16) = -45 = 0$이므로 $F$는 매끄럽지 않다.

**(3)** $F$의 편도함수는 $YZ$, $XZ$, $XY$, $-3W^2$이고, $[1 : 0 : 0 : 0]$에서 $F$와 이 넷이 모두 $0$이므로 $F$는 매끄럽지 않다. 적은 세 직선 위에서 $F$는 $0$이고 세 직선은 서로 다르다.

거꾸로 $\mathbb{P}(L)$이 $F$의 직선이고 $b, b'$이 $L$의 기저라 하자. $Ub + Vb'$의 네 성분을 $x, y, z, w \in k[U, V]$라 하면 이들은 $1$차 동차다항식이거나 $0$이다. $xyz - w^3$은 $k^2$의 모든 점에서 $0$이므로 영다항식이다([[polynomials-vanishing-everywhere-in-several-variables|모든 점에서 0인 다항식]]의 (3)). 곧 $xyz = w^3$이다. $w = 0$이면 $x, y, z$ 가운데 하나가 $0$이다. $x = 0$이라 하면 $L$은 첫째와 넷째 좌표가 $0$인 벡터의 $2$차원 부분공간에 포함되고, 차원이 같으므로 그것과 같다. 곧 $\mathbb{P}(L)$은 $X = W = 0$이다. $y = 0$이나 $z = 0$일 때도 같다.

$w \ne 0$이라 하자. $x, y, z$는 $0$이 아닌 $1$차식이고, $1$차 동차다항식은 $k[U, V]$의 기약원이다. $k[U, V]$는 [[unique-factorization-domain|유일 인수분해 정역]]이므로([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (5)) $xyz = w^3$에서 $x, y, z$는 모두 $w$의 상수배이다. $w(u, v) = 0$인 $(u, v) \ne (0, 0)$을 잡으면 $ub + vb'$의 네 성분이 모두 $0$이고, $b, b'$이 일차독립이라는 것에 어긋난다. 따라서 이 경우는 없다.

**(4)** $f$의 편도함수는 $2$차 동차다항식이거나 $0$이고 $\partial_WF = 0$이므로, $[0 : 0 : 0 : 1]$에서 $F$와 모든 편도함수가 $0$이다. 그래서 $F$는 매끄럽지 않다.

$e = (0, 0, 0, 1)$이라 하고, $v \in k^4$의 앞의 세 성분으로 된 벡터를 $\bar{v} \in k^3$이라 하자. $F(v) = f(\bar{v})$이다. $f(a, b, c) = 0$이면 $s(a, b, c, 0) + te$에서 $F$의 값은 $s^3f(a, b, c) = 0$이므로 진술에 적은 직선은 $F$의 직선이다. 거꾸로 $\mathbb{P}(L)$이 $F$의 직선이라 하자.

- $e \in L$이면 $L$의 기저 $e, v$를 잡고 $v$에 $e$의 상수배를 더해 넷째 성분을 $0$으로 만들 수 있다. $\bar{v} \ne 0$이고 $f(\bar{v}) = F(v) = 0$이므로 $\mathbb{P}(L)$은 진술의 직선이다.
- $e \notin L$이면 $v$를 $\bar{v}$로 보내는 선형사상은 $L$에서 단사이고, 그 상 $L'$은 $k^3$의 $2$차원 부분공간이다. $f$는 $\mathbb{P}^2(k)$의 직선 $\mathbb{P}(L')$ 위에서 $0$이므로 [[line-and-plane-curve|직선과 곡선의 교점]]의 (3)에 의해 이 직선의 식이 $f$를 나눈다. $f$가 $3$차인 기약원이라는 것에 어긋난다. 이 경우는 없다.

남은 것은 $\mathbf{Z}_{\mathbb{P}}(f) \subseteq \mathbb{P}^2(k)$가 무한집합이라는 것이다. $k$는 [[finite-set|무한집합]]이고 $f \ne 0$이므로 $f(P) \ne 0$인 점 $P \in \mathbb{P}^2(k)$가 있다. $P$를 지나는 직선은 무한히 많고([[lines-in-the-projective-plane|사영평면의 직선]]의 (7)의 (ii)), 저마다 $f$의 영점을 갖는다([[intersections-in-projective-space|사영공간에서의 교집합]]의 (3)). 서로 다른 두 직선은 $P$에서만 만나고 $P$는 $f$의 영점이 아니므로 이 영점들은 서로 다르다. 서로 다른 $[a : b : c]$는 서로 다른 직선을 주므로 $F$의 직선은 무한히 많다.
:::

## 예시와 반례

:::example[클렙슈 곡면에서 바로 보이는 열다섯 직선]
$\operatorname{char} k$가 $3$도 $5$도 아니라고 합시다. (2)의 곡면에서 $V = -(X + Y + Z + W)$로 쓰면 곡면은 다섯 수의 합과 세제곱의 합이 모두 $0$인 점의 집합입니다. 다섯 가운데 하나를 $0$으로 두고 나머지 넷을 둘씩 짝지어 더한 것을 $0$으로 두면 합도 세제곱의 합도 $0$입니다. 하나를 고르는 방법이 다섯, 넷을 짝짓는 방법이 셋이므로 이런 직선은 $15$개입니다. 직선 위에서 언제나 $0$인 좌표는 처음에 $0$으로 둔 하나뿐이고 합이 언제나 $0$인 짝도 처음에 고른 둘뿐이어서, 이 $15$개는 서로 다릅니다. 예를 들어 $X + Y = Z + W = 0$이 그 하나입니다. 남은 $12$개는 이렇게 묶어서 나오지 않습니다.
:::

:::example[기약 삼차식으로 만든 원뿔]
$\operatorname{char} k \ne 3$이고 $f = X^3 + Y^3 + Z^3$이면 매끄러운 사영 초곡면의 (6)과 (2)의 (i)에 의해 $f$는 기약이므로 (4)를 쓸 수 있습니다. 평면곡선으로서는 매끄러운 $f$가 공간의 원뿔로서는 꼭짓점 $[0 : 0 : 0 : 1]$에서 매끄럽지 않습니다. 매끄럽다는 말은 식만이 아니라 부정원이 몇 개인 환에서 보는지에 따라 달라집니다.
:::

:::counterexample[직선이 정확히 27개라는 결론은 매끄러움 없이는 거짓이다]
(3)의 곡면은 직선이 셋이고 (4)의 곡면은 무한히 많습니다. 둘 다 [[twenty-seven-lines|스물일곱 직선의 정리]]의 가정 가운데 매끄러움만 어깁니다. 직선이 적어도 하나 있다는 것은 두 곡면에서도 참입니다.
:::

:::counterexample[매끄럽지 않아도 세 직선 평면은 있을 수 있다]
(3)의 곡면을 평면 $W = 0$으로 자르면 $XYZ = 0$, 곧 서로 다른 세 직선입니다. 그런데 직선 $X = W = 0$을 포함하고 곡면을 서로 다른 세 직선으로 자르는 평면은 이것 하나뿐입니다. 그런 평면이 또 있으면 이 셋이 아닌 직선이 있어야 하기 때문입니다. 매끄러운 곡면에서는 이런 평면이 [[lines-meeting-a-line-on-a-cubic-surface|직선마다 다섯]] 있었습니다.
:::

## 확인 질문

:::check[페르마 곡면의 27개를 찾은 뒤에 다른 직선이 없다는 것은 어떻게 알았나?]
직선을 하나하나 배제하지 않았습니다. $F$가 매끄러우므로 직선은 정확히 $27$개이고, 서로 다른 $27$개를 적었으니 남은 것이 없습니다. 개수를 아는 정리가 목록이 완전하다는 것을 확인해 줍니다.
:::

:::check[표수 2 에서도 클렙슈 곡면은 매끄러운가?]
그렇습니다. 표수 $2$에서는 $1 = -1$이므로 $s = 1$로 두면 네 좌표가 모두 $1$이고, 합은 $4 = 0$이어서 $s = 1$과 맞지 않습니다. 증명에서 $2r - 3$은 언제나 홀수이므로 표수 $2$에서 $0$이 되지 않습니다.
:::
