---
title: 켤레가 드는 등거리사상
title_en: Isometries Involving Complex Conjugation
aliases: [미끄럼 반사, 쌍곡 미끄럼 반사, glide reflection, orientation-reversing isometry]
kind: theorem
field: geometry
msc: ["51M10", "30F35"]
level: undergrad
summary: "식에 켤레가 드는 쌍곡 등거리사상은 쌍곡 반사이거나 미끄럼 반사이다. 행렬의 대각합이 0이면 반사이고 아니면 미끄럼 반사이다. 미끄럼 반사는 축에 대한 반사와 축을 따라 미는 쌍곡형 등거리사상의 합성으로 하나로 적힌다. 이로써 항등함수가 아닌 등거리사상이 다섯 종류로 나뉜다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, complex-number, complex-conjugate, modulus-of-complex-number, exponential-function, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, function-composition, group, power-in-a-group, distance-to-a-set, trace, half-plane-automorphisms, hyperbolic-distance, hyperbolic-line, hyperbolic-segments-and-rays, isometries-of-the-half-plane, hyperbolic-reflection, products-of-hyperbolic-reflections, classification-of-hyperbolic-isometries, elliptic-and-parabolic-isometries, axis-and-translation-length]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "2.3.2 Möbius transformations of H², Proposition 2.3.4, p.65–66"
    checked: original
    note: "출처는 켤레가 드는 등거리사상이 (az̄ + b)/(cz̄ + d) 이고 a, b, c, d 가 실수이며 ad − bc = −1 인 꼴이라는 것을 진술한다. 이 항목은 그 행렬의 대각합으로 두 종류를 가른다."
  - ref: martelli-geometric-topology
    loc: "2.2.6 Elliptic, parabolic, and hyperbolic isometries, Proposition 2.2.5, p.62; 2.2.7 Horospheres, Proposition 2.2.8 (3), p.63, Corollary 2.2.9 (3), p.64"
    checked: original
    note: "출처의 elliptic, parabolic, hyperbolic 은 켤레가 드는 것도 포함한다. 차원이 2 일 때 2.2.8 (3)의 식 λ(Ax, t) 에서 A = −1 인 것이 (2)의 미끄럼 반사이고, 2.2.9 (3)은 변위가 축에서 가장 작다는 것이다. (4)의 표에서 출처의 elliptic 은 타원형과 쌍곡 반사, hyperbolic 은 쌍곡형과 미끄럼 반사를 합한 것이다."
  - ref: petrunin-euclidean-plane
    loc: "5 Perpendicular lines, E Direct and indirect motions, 5.12 Proposition, p.41"
    checked: original
    note: "출처는 등거리사상이 모든 각의 부호를 지키거나 모두 바꾼다는 것을 보이고 앞의 것을 direct, 뒤의 것을 indirect 라 부른다. 켤레가 드는 등거리사상은 출처의 indirect 에 해당한다. 이 항목은 각의 부호를 쓰지 않는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], 쌍곡 직선과 이상점은 [[hyperbolic-line|쌍곡 직선]], 거리 매개는 [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]], $\operatorname{Isom}(\mathfrak{H})$와 $\overline{h}_M$ 꼴은 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]], 쌍곡 반사 $\operatorname{Ref}_L$은 [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]], 타원형·포물형·쌍곡형 등거리사상은 [[classification-of-hyperbolic-isometries|대각합과 고정점에 의한 분류]], 쌍곡형 등거리사상의 축과 이동 길이, 직선까지의 거리 $\operatorname{dist}(z, L)$은 [[axis-and-translation-length|쌍곡형 등거리사상의 축과 이동 길이]]의 것이다. $M$은 성분이 실수이고 $\det M = -1$인 $2 \times 2$ 행렬이며 $f = \overline{h}_M$이다. $M$은 $f$로 $-1$배를 빼고 정해지므로 $|\operatorname{tr} M|$은 $f$로 정해진다.

다음이 성립한다.

1. (**쌍곡 반사인 경우**) 다음 네 조건은 서로 동치이다.
   - (i) $f$는 어떤 쌍곡 직선에 대한 쌍곡 반사이다.
   - (ii) $f$는 $\mathfrak{H}$에 고정점을 갖는다.
   - (iii) $f \circ f$는 항등함수이다.
   - (iv) $\operatorname{tr} M = 0$이다.
2. (**미끄럼 반사**) $\operatorname{tr} M \ne 0$이면, 쌍곡 직선 $L$과 축이 $L$인 쌍곡형 등거리사상 $g$가 있어
   $$
   f = \operatorname{Ref}_L \circ g = g \circ \operatorname{Ref}_L
   $$
   이고, 이런 $L$과 $g$는 하나뿐이다. 이때 $f$를 **미끄럼 반사**(glide reflection), $L$을 그 **축**, $g$의 이동 길이 $l$을 $f$의 **이동 길이**라 한다. $f \circ f$는 축이 $L$이고 이동 길이가 $2l$인 쌍곡형 등거리사상이고
   $$
   2\sinh\frac{l}{2} = |\operatorname{tr} M|
   $$
   이다. $L$의 어떤 거리 매개 $\sigma$에 대하여 모든 실수 $t$에서 $f(\sigma(t)) = \sigma(t + l)$이다. $f$가 고정하는 이상점은 $L$의 이상점 둘뿐이고, 쌍곡 직선 $K$에 대하여 $f(K) = K$인 것은 정확히 $K = L$일 때이다. 거꾸로 $L$이 쌍곡 직선이고 $g$가 축이 $L$인 쌍곡형 등거리사상이면 $\operatorname{Ref}_L \circ g$는 미끄럼 반사이다.
3. (미끄럼 반사의 변위) $f$가 축이 $L$이고 이동 길이가 $l$인 미끄럼 반사이고 $z \in \mathfrak{H}$, $\delta = \operatorname{dist}(z, L)$이면
   $$
   \begin{aligned}
   &\Bigl(\sinh\frac{d_{\mathfrak{H}}(z, f(z))}{2}\Bigr)^2 \\
   &\quad = \Bigl(\sinh\frac{l}{2}\Bigr)^2 \\
   &\qquad + \Bigl(\cosh\frac{l}{2}\Bigr)^2(\sinh\delta)^2
   \end{aligned}
   $$
   이다. 따라서 $d_{\mathfrak{H}}(z, f(z)) \ge l$이고, 등호가 성립하는 것은 정확히 $z \in L$일 때이다.
4. (**모든 등거리사상의 종류**) 항등함수가 아닌 $k \in \operatorname{Isom}(\mathfrak{H})$는 타원형, 포물형, 쌍곡형, 쌍곡 반사, 미끄럼 반사 가운데 정확히 하나이다. $\mathfrak{H}$ 안의 고정점 전체의 집합은 타원형이면 한 점, 쌍곡 반사이면 쌍곡 직선이고, 나머지 셋에서는 공집합이다.
5. (켤레와 거듭제곱) $f$가 축이 $L$이고 이동 길이가 $l$인 미끄럼 반사라 하자. $k \in \operatorname{Isom}(\mathfrak{H})$이면 $k \circ f \circ k^{-1}$은 축이 $k(L)$이고 이동 길이가 $l$인 미끄럼 반사이다. $n$이 $0$이 아닌 정수이면 $f^n$은 $n$이 짝수일 때 쌍곡형, 홀수일 때 미끄럼 반사이고, 어느 때나 축은 $L$, 이동 길이는 $|n|l$이다. 특히 $f$의 위수는 무한하다.
:::

:::english
The hyperbolic distance $d_{\mathfrak{H}}$, hyperbolic lines, ideal points, parametrizations by distance, $\operatorname{Isom}(\mathfrak{H})$, isometries of the form $\overline{h}_M$, hyperbolic reflections $\operatorname{Ref}_L$, elliptic and parabolic isometries and isometries of hyperbolic type, their axes and translation lengths, and the distance $\operatorname{dist}(z, L)$ to a line are those of their entries. $M$ is a real $2 \times 2$ matrix with $\det M = -1$, and $f = \overline{h}_M$. Since $M$ is determined by $f$ up to multiplication by $-1$, $|\operatorname{tr} M|$ is determined by $f$.

The following hold.

1. (**The case of a reflection**) The following four conditions are equivalent.
   - (i) $f$ is the hyperbolic reflection in some hyperbolic line.
   - (ii) $f$ has a fixed point in $\mathfrak{H}$.
   - (iii) $f \circ f$ is the identity.
   - (iv) $\operatorname{tr} M = 0$.
2. (**Glide reflections**) If $\operatorname{tr} M \ne 0$, there are a hyperbolic line $L$ and an isometry $g$ of hyperbolic type with axis $L$ such that
   $$
   f = \operatorname{Ref}_L \circ g = g \circ \operatorname{Ref}_L,
   $$
   and such $L$ and $g$ are unique. We then call $f$ a **glide reflection**, $L$ its **axis**, and the translation length $l$ of $g$ the **translation length** of $f$. The composition $f \circ f$ is an isometry of hyperbolic type with axis $L$ and translation length $2l$, and
   $$
   2\sinh\frac{l}{2} = |\operatorname{tr} M|.
   $$
   For some parametrization $\sigma$ of $L$ by distance, $f(\sigma(t)) = \sigma(t + l)$ for all real $t$. The only ideal points fixed by $f$ are the two ideal points of $L$, and for a hyperbolic line $K$ we have $f(K) = K$ if and only if $K = L$. Conversely, if $L$ is a hyperbolic line and $g$ is an isometry of hyperbolic type with axis $L$, then $\operatorname{Ref}_L \circ g$ is a glide reflection.
3. (Displacement of a glide reflection) If $f$ is a glide reflection with axis $L$ and translation length $l$, $z \in \mathfrak{H}$ and $\delta = \operatorname{dist}(z, L)$, then
   $$
   \begin{aligned}
   &\Bigl(\sinh\frac{d_{\mathfrak{H}}(z, f(z))}{2}\Bigr)^2 \\
   &\quad = \Bigl(\sinh\frac{l}{2}\Bigr)^2 \\
   &\qquad + \Bigl(\cosh\frac{l}{2}\Bigr)^2(\sinh\delta)^2.
   \end{aligned}
   $$
   Hence $d_{\mathfrak{H}}(z, f(z)) \ge l$, with equality if and only if $z \in L$.
4. (**The kinds of all isometries**) Every $k \in \operatorname{Isom}(\mathfrak{H})$ other than the identity is exactly one of the following: elliptic, parabolic, of hyperbolic type, a hyperbolic reflection, a glide reflection. The set of all fixed points in $\mathfrak{H}$ is a single point for an elliptic isometry, a hyperbolic line for a hyperbolic reflection, and empty in the other three cases.
5. (Conjugates and powers) Let $f$ be a glide reflection with axis $L$ and translation length $l$. If $k \in \operatorname{Isom}(\mathfrak{H})$, then $k \circ f \circ k^{-1}$ is a glide reflection with axis $k(L)$ and translation length $l$. If $n$ is a nonzero integer, then $f^n$ is of hyperbolic type for even $n$ and a glide reflection for odd $n$, and in both cases the axis is $L$ and the translation length is $|n|l$. In particular $f$ has infinite order.
:::

## 직관

눈 위에 찍힌 발자국을 떠올려 봅시다. 왼발 자국을 오른발 자국에 겹치려면 걷는 방향으로 밀면서 가운데 줄에 대해 뒤집어야 합니다. 이것이 미끄럼 반사입니다. 두 번 되풀이하면 왼발 자국은 다음 왼발 자국에 겹치고, 뒤집기는 없어지고 밀기만 남습니다.

식에 켤레가 드는 등거리사상은 모두 거울이거나 이런 발자국입니다. 두 번 해 보면 가려집니다. 두 번 해서 제자리로 오면 거울이고, 아니면 두 번 한 것이 쌍곡형이며 그 축이 발자국의 가운데 줄입니다. 원래 사상은 그 축을 자신으로 옮기므로, 축에서 뒤집은 것을 되돌리면 축을 따라 미는 사상만 남습니다.

이제 항등함수가 아닌 등거리사상은 다섯 종류로 모두 나뉩니다. 고정점의 모양이 한 점이면 타원형, 직선이면 반사이고, 고정점이 없으면 나머지 셋입니다.

## 증명

:::idea
$f \circ f$는 행렬이 $M^2 = (\operatorname{tr} M)M + I_2$인 $h_A$ 꼴이다. $\operatorname{tr} M \ne 0$이면 이것은 쌍곡형이고, $f$와 교환되므로 $f$가 그 축을 지킨다.
:::

:::hint[두 번 하기]
$M = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$, $ad - bc = -1$에서 $M^2$의 대각합이 $(a + d)^2 + 2$임을 확인하세요.
:::

:::hint[축 찾기]
$f$는 $f \circ f$와 교환됩니다. $f \circ (f \circ f) \circ f^{-1} = f \circ f$의 양쪽의 축을 견주세요.
:::

:::proof
"전체 (2)"는 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]], "반사 (3)"은 [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]], "축 (4)"는 [[axis-and-translation-length|쌍곡형 등거리사상의 축과 이동 길이]]의 번호이다. $\tau = \operatorname{tr} M$으로 두자. $ad - bc = -1$이므로
$$
\begin{aligned}
M^2 &= \begin{pmatrix} a^2 + bc & b(a + d) \\ c(a + d) & d^2 + bc \end{pmatrix} \\
&= \tau M + I_2
\end{aligned}
$$
이다. $a^2 + bc = a^2 + ad + 1$이고 $d^2 + bc = d^2 + ad + 1$이기 때문이다. 전체 (2)에 의해 $f \circ f = h_{M^2}$이고, $\det M^2 = 1$, $\operatorname{tr} M^2 = \tau^2 + 2$이다.

**1의 증명.** (i)이면 반사 (1)에 의해 (iii)이다. (iii)이면 아무 점 $z$를 잡는다. $f(z) = z$이면 (ii)이다. 아니면 $f$는 $z$와 $f(z)$를 맞바꾸므로 둘의 쌍곡 중점을 고정한다([[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]]의 (3)). 따라서 (ii)이다. (ii)이면 [[products-of-hyperbolic-reflections|등거리사상은 반사 셋 이하의 합성이다]]의 (3)의 (i)에 의해 (i)이다. (iv)이면 $M^2 = I_2$이므로 (iii)이다. (iii)이면 $h_{M^2}$이 항등함수이므로 $M^2$은 $I_2$이거나 $-I_2$이고, 대각합 $\tau^2 + 2$가 양수이므로 $M^2 = I_2$이고 $\tau^2 + 2 = 2$, 곧 (iv)이다.

**2의 증명.** $\tau \ne 0$이면 $\operatorname{tr} M^2 > 2$이므로 $f^2$은 쌍곡형이다. 그 축을 $L$이라 하자. $f \circ f^2 \circ f^{-1} = f^2$이므로 축 (6)에 의해 $f(L) = L$이다. $g = \operatorname{Ref}_L \circ f$로 두면 전체 (3)에 의해 $h_A$ 꼴이고, 반사 (1)에 의해 $f = \operatorname{Ref}_L \circ g$이다. 반사 (3)에 의해 $f$와 $\operatorname{Ref}_L$이 교환되므로 $g$도 $\operatorname{Ref}_L$과 교환되고
$$
g^2 = \operatorname{Ref}_L^2 \circ f^2 = f^2
$$
이다. $g^2$이 쌍곡형이므로 $g$는 항등함수가 아니다. $g$가 타원형이면 $g^2$은 $\mathfrak{H}$에 고정점이 있고, 포물형이면 $g^2$은 [[elliptic-and-parabolic-isometries|타원형과 포물형 등거리사상]]의 (7)에 의해 포물형이므로, $g$는 쌍곡형이다. 축 (5)에 의해 $g$의 축은 $g^2 = f^2$의 축 $L$이고, $f^2$의 이동 길이는 $2l$이다.

하나뿐임을 보자. $f = \operatorname{Ref}_K \circ k = k \circ \operatorname{Ref}_K$이고 $k$가 축이 $K$인 쌍곡형이면 $f^2 = k^2$이므로 축 (5)에 의해 $K = L$이고 $k = \operatorname{Ref}_L \circ f = g$이다.

축 (1)을 $f^2 = h_{M^2}$에 쓰면 $2\cosh l = \tau^2 + 2$이고, $\cosh l - 1 = 2(\sinh(l/2))^2$이므로([[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (6)) $4(\sinh(l/2))^2 = \tau^2$이다. 축 (1)의 $g$의 거리 매개 $\sigma$를 쓰면 $f(\sigma(t)) = \operatorname{Ref}_L(\sigma(t + l)) = \sigma(t + l)$이다. $L$의 두 이상점은 $g$와 $\operatorname{Ref}_L$이 모두 고정하므로 $f$가 고정한다. $f$가 고정하는 이상점은 $f^2$도 고정하므로 $L$의 이상점이다. $f(K) = K$이면 $f^2(K) = K$이므로 축 (4)에 의해 $K = L$이다.

거꾸로 $g$가 축이 $L$인 쌍곡형이면 $g(L) = L$이므로 반사 (3)에 의해 $k = \operatorname{Ref}_L \circ g = g \circ \operatorname{Ref}_L$이고, $k$는 $\overline{h}_M$ 꼴이며 $k^2 = g^2$은 항등함수가 아니다. (1)에 의해 그 행렬의 대각합은 $0$이 아니다.

**3의 증명.** 분류의 표준 꼴로 옮긴다. [[classification-of-hyperbolic-isometries|대각합과 고정점에 의한 분류]]의 (3)의 (iii)과 축 (1)에 의해 $h_B \circ g \circ h_B^{-1}$이 $z$를 $\mu z$($\mu = \exp(l)$)로 보내고 $h_B(L)$이 허수축인 $B$가 있다. 반사 (3)에 의해 $h_B \circ f \circ h_B^{-1}$은 $z$를 $-\mu\overline{z}$로 보낸다. 양변은 $h_B$로 옮겨도 변하지 않으므로(축 (2)) $f(z) = -\mu\overline{z}$인 경우를 보면 된다. $z = x + iy$($x$, $y$는 실수)이면 $z + \mu\overline{z} = (1 + \mu)x + i(1 - \mu)y$이고, [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (2)에 의해
$$
\begin{aligned}
&\Bigl(\sinh\frac{d_{\mathfrak{H}}(z, f(z))}{2}\Bigr)^2 \\
&\quad = \frac{(\mu - 1)^2}{4\mu} + \frac{(\mu + 1)^2}{4\mu}\cdot\frac{x^2}{y^2}
\end{aligned}
$$
이다. $\sqrt{\mu} = \exp(l/2)$이므로 두 계수는 $(\sinh(l/2))^2$과 $(\cosh(l/2))^2$이고, 축 (2)에 의해 $x^2/y^2 = (\sinh\delta)^2$이다. $\sinh$는 순증가이고 $\sinh\delta = 0$인 것은 $z \in L$일 때뿐이므로 마지막 문장이 나온다.

**4의 증명.** $k$가 $h_A$ 꼴이면 정의에 의해 앞의 셋 가운데 정확히 하나이고, 고정점은 분류의 (1)이다. $k = \overline{h}_M$이면 (1)과 (2)에 의해 쌍곡 반사이거나 미끄럼 반사이고 둘 다일 수는 없다. 고정점은 반사 (1)과 이 항목의 (1)이다. 두 꼴은 겹치지 않는다(전체 (1)).

**5의 증명.** $f = \operatorname{Ref}_L \circ g$이면 반사 (3)과 축 (6)에 의해
$$
\begin{aligned}
&k \circ f \circ k^{-1} \\
&\quad = \operatorname{Ref}_{k(L)} \circ (k \circ g \circ k^{-1})
\end{aligned}
$$
이고 뒤의 인수는 축이 $k(L)$, 이동 길이가 $l$인 쌍곡형이다. $\operatorname{Ref}_L$과 $g$가 교환되므로 $f^n = \operatorname{Ref}_L^n \circ g^n$이고, $\operatorname{Ref}_L^n$은 $n$이 짝수이면 항등함수, 홀수이면 $\operatorname{Ref}_L$이다. 축 (5)와 (2)의 마지막 문장을 쓴다.
:::

## 예시와 반례

:::example[허수축을 따라가는 미끄럼 반사]
$f(z) = -4\overline{z}$는 $M = \begin{pmatrix} -2 & 0 \\ 0 & 1/2 \end{pmatrix}$이고 $\det M = -1$, $\operatorname{tr} M = -\tfrac32$입니다. 축은 허수축이고 $g(z) = 4z$, $l = 2\ln 2$입니다. $2\sinh(\ln 2) = 2 - \tfrac12 = \tfrac32$로 (2)의 식과 맞습니다. $f(f(z)) = 16z$의 이동 길이는 $\ln 16 = 2l$입니다.
:::

:::example[같은 점의 변위 견주기]
$z = 1 + i$이면 허수축까지의 거리 $\delta$는 $\sinh\delta = 1$입니다. $f(z) = -4\overline{z}$에서 $\sinh(l/2) = \tfrac34$, $\cosh(l/2) = \tfrac54$이므로 (3)의 오른쪽은 $\tfrac{9}{16} + \tfrac{25}{16} = \tfrac{17}{8}$입니다. 직접 계산하면 $f(z) = -4 + 4i$, $|z - f(z)|^2 = 25 + 9 = 34$이고 $34/(4 \cdot 1 \cdot 4) = \tfrac{17}{8}$로 같습니다. 뒤집지 않는 $4z$에서는 이 값이 $2 \cdot \tfrac{9}{16} = \tfrac98$입니다.
:::

:::counterexample[대각합이 0 인데 반사가 아닌 h_A 꼴]
$f(z) = -1/z$의 행렬은 대각합이 $0$이고 $f \circ f$는 항등함수입니다. 그러나 고정점이 $i$ 하나뿐이므로 쌍곡 반사가 아니라 타원형입니다. (1)은 $\det M = -1$인 $\overline{h}_M$에 대한 말입니다.
:::

:::counterexample[교환되지 않는 반사와 밀기]
$L$이 $|z| = 1$이고 $g(z) = 4z$이면 $\operatorname{Ref}_L(g(z)) = \dfrac{1}{4\overline{z}}$이고 $g(\operatorname{Ref}_L(z)) = \dfrac{4}{\overline{z}}$입니다. $g$의 축이 $L$이 아니어서 둘이 다릅니다. 이때의 합성 $1/(4\overline{z})$는 미끄럼 반사가 아니라 $|z| = \tfrac12$에 대한 쌍곡 반사입니다. (2)의 마지막 문장에서 $g$의 축이 $L$이라는 조건을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$\overline{h}_M$ 꼴의 등거리사상이 고정하는 이상점은 몇 개인가?]
언제나 둘입니다. 쌍곡 반사이면 그 직선의 두 이상점이고, 미끄럼 반사이면 축의 두 이상점입니다.
:::

:::check[미끄럼 반사를 세 번 하면 무엇인가?]
(5)에 의해 축이 같고 이동 길이가 세 배인 미끄럼 반사입니다.
:::
