---
title: 쌍곡 반사와 수직이등분선
title_en: Hyperbolic Reflections and Perpendicular Bisectors
aliases: [쌍곡 반사, 쌍곡 수직이등분선, hyperbolic reflection, hyperbolic perpendicular bisector]
kind: theorem
field: geometry
msc: ["51M10", "51F15"]
level: undergrad
summary: "쌍곡 직선마다 그 직선의 점만 고정하는 쌍곡 등거리사상이 항등함수 말고 정확히 하나 있다. 이것을 그 직선에 대한 쌍곡 반사라 하고 직선의 계수로 식을 적는다. 서로 다른 두 점에서 같은 거리에 있는 점 전체는 쌍곡 직선이고, 그 직선에 대한 반사가 두 점을 맞바꾼다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-number, complex-conjugate, modulus-of-complex-number, function-composition, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, hyperbolic-distance, hyperbolic-isometry, hyperbolic-line, hyperbolic-segments-and-rays, isometries-of-the-half-plane]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "12 Hyperbolic plane, C Auxiliary statements, 12.6 Lemma, p.94, 12.7 Main observation, p.94–95"
    checked: original
    note: "출처는 원판 모형에서 단위원과 직교하는 원에 대한 반전(직선이면 반사)이 h-distance 와 h-line 을 보존한다는 것을 보인다. 이 항목의 쌍곡 반사를 원판에서 본 것이다. 12.6 은 원판의 중심과 다른 점을 맞바꾸는 반전을 그 반지름과 함께 적는데, (5)에서 한 점이 원판의 중심인 경우이다."
  - ref: petrunin-euclidean-plane
    loc: "5 Perpendicular lines, B Perpendicular bisector, 5.2 Theorem, p.37–38, 5.3 Exercise, 5.5 Exercise, p.38; D Reflection across a line, 5.8 Proposition, p.39, 5.10 Corollary, p.40"
    checked: original
    note: "출처는 유클리드 평면과 쌍곡평면에 함께 통하는 공리에서, 두 점에서 같은 거리에 있는 점 전체가 수직이등분선이라는 것(5.2), 어느 점에 더 가까운지가 직선의 어느 쪽인지로 정해진다는 것(5.3), 반사가 등거리사상이라는 것(5.10)을 다룬다. (5), (6), (1)에 해당한다. 출처는 수직인 직선으로 정의하고, 이 항목은 거리로 정의한다. 5.5 는 등거리사상의 고정점이, 그 사상으로 움직이는 점과 그 상의 수직이등분선 위에 있다는 연습문제이다."
  - ref: martelli-geometric-topology
    loc: "2.1.4 Reflections, Exercise 2.1.10, Proposition 2.1.11 의 증명, p.48; 2.1.10 Isometries of the conformal models, Proposition 2.1.29 의 증명, p.57; 2.3.2 Möbius transformations of H², Proposition 2.3.6, p.66"
    checked: original
    note: "출처는 쌍곡면 모형에서 부분공간에 대한 반사를 정의하고 그 고정점 전체가 그 부분공간이라는 연습문제를 둔다. 2.3.6 의 앞 문장은 실수축과 직교하는 원이나 직선에 대한 반전과 반사가 상반평면을 보존한다는 것이다. (1)의 두 식이 이 반사와 반전이다. 2.1.29 의 증명은 초평면을 점마다 고정하고 항등함수가 아닌 등거리사상이 그 반사 하나뿐이라는 것을 쓰고, 차원이 2 이면 (2)의 첫 문장이다. 2.1.11 의 증명은 두 점을 잇는 선분에 중점에서 직교하는 초평면의 반사로 한 점을 다른 점으로 보내는데, (5)의 직선이고 마지막 확인 질문과 같은 물음이다."
  - ref: shifrin-differential-geometry
    loc: "Exercises 3.2 의 9, p.98"
    checked: original
    note: "직선 u = 0 에 대한 반사가 r(z) = −z̄ 임을 보이고 그것으로 아무 직선에 대한 반사의 꼴을 구하라는 연습문제이다. (3)의 식으로 구할 수 있고, 이 항목은 직선의 계수로 바로 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], 쌍곡 직선과 그 계수 $(a, b, c)$, 허수축, 이상점은 [[hyperbolic-line|쌍곡 직선]], $\operatorname{ref}_0(z) = -\overline{z}$는 [[hyperbolic-isometry|쌍곡 등거리사상]], $\operatorname{Isom}(\mathfrak{H})$와 $\overline{h}_M$, 등거리사상이 이상점을 고정한다는 말은 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]]의 것이다.

**쌍곡 반사.** $L$이 계수가 $(a, b, c)$인 쌍곡 직선일 때
$$
\begin{aligned}
M &= \begin{pmatrix} -b & -2c \\ 2a & b \end{pmatrix}, \\
\operatorname{Ref}_L(z) &= \overline{h}_M(z) \\
&= -\frac{b\overline{z} + 2c}{2a\overline{z} + b}
\end{aligned}
$$
로 정한다. $\det M = -(b^2 - 4ac) < 0$이고, 계수에 $0$이 아닌 실수를 곱하면 $M$도 그만큼 곱해지므로 이 함수는 $L$의 계수를 고르는 것과 무관하다. $\operatorname{Ref}_L : \mathfrak{H} \to \mathfrak{H}$를 $L$에 대한 **쌍곡 반사**(hyperbolic reflection)라 한다.

다음이 성립한다. 아래에서 $L$, $L'$은 쌍곡 직선이고 $P$, $Q$, $z$, $w$는 $\mathfrak{H}$의 점이다.

1. (**식과 고정점**) $\operatorname{Ref}_L$은 $\overline{h}_M$ 꼴의 쌍곡 등거리사상이고 $\operatorname{Ref}_L \circ \operatorname{Ref}_L$은 항등함수이다. $\operatorname{Ref}_L(z) = z$인 것은 정확히 $z \in L$일 때이고, $\operatorname{Ref}_L$이 고정하는 이상점은 정확히 $L$의 이상점 둘이다. $x_0$, $m$이 실수이고 $R$이 양의 실수일 때, $L$이 $\operatorname{Re} z = x_0$이면
   $$
   \operatorname{Ref}_L(z) = 2x_0 - \overline{z}
   $$
   이고, $L$이 $|z - m| = R$이면
   $$
   \operatorname{Ref}_L(z) = m + \frac{R^2}{\overline{z} - m}
   $$
   이다. 특히 $L$이 허수축이면 $\operatorname{Ref}_L = \operatorname{ref}_0$이다.
2. (**하나뿐이다**) $f \in \operatorname{Isom}(\mathfrak{H})$가 $L$의 서로 다른 두 점을 고정하면 $f$는 항등함수이거나 $\operatorname{Ref}_L$이다. $\operatorname{Ref}_L = \operatorname{Ref}_{L'}$인 것은 $L = L'$일 때뿐이다.
3. (**옮기기**) $f \in \operatorname{Isom}(\mathfrak{H})$이면
   $$
   f \circ \operatorname{Ref}_L \circ f^{-1} = \operatorname{Ref}_{f(L)}
   $$
   이다. 따라서 $f \circ \operatorname{Ref}_L = \operatorname{Ref}_L \circ f$인 것은 정확히 $f(L) = L$일 때이다.
4. (두 점까지의 거리) $p$, $q$가 $L$의 서로 다른 두 점일 때, $d_{\mathfrak{H}}(z, p) = d_{\mathfrak{H}}(w, p)$이고 $d_{\mathfrak{H}}(z, q) = d_{\mathfrak{H}}(w, q)$인 것은 정확히 $w = z$이거나 $w = \operatorname{Ref}_L(z)$일 때이다.
5. (**수직이등분선**) $P \ne Q$이고 $P = p_1 + ip_2$, $Q = q_1 + iq_2$($p_1$, $p_2$, $q_1$, $q_2$는 실수)이면
   $$
   \{z \in \mathfrak{H} : d_{\mathfrak{H}}(z, P) = d_{\mathfrak{H}}(z, Q)\}
   $$
   는 계수가
   $$
   \begin{aligned}
   a &= \frac{1}{p_2} - \frac{1}{q_2}, \\
   b &= -2\Bigl(\frac{p_1}{p_2} - \frac{q_1}{q_2}\Bigr), \\
   c &= \frac{|P|^2}{p_2} - \frac{|Q|^2}{q_2}
   \end{aligned}
   $$
   인 쌍곡 직선이고, $b^2 - 4ac = 8(\cosh d_{\mathfrak{H}}(P, Q) - 1)$이다. 이 쌍곡 직선을 $P$와 $Q$의 **쌍곡 수직이등분선**(perpendicular bisector)이라 한다. 이것은 $P$와 $Q$의 쌍곡 중점을 지나고 $P$와 $Q$를 지나지 않는다. $L$이 $P$와 $Q$의 쌍곡 수직이등분선인 것은 정확히 $\operatorname{Ref}_L(P) = Q$일 때이다. 따라서 $P \notin L$이면 $L$은 $P$와 $\operatorname{Ref}_L(P)$의 쌍곡 수직이등분선이다.
6. (더 가까운 쪽) (5)의 $a$, $b$, $c$에 대하여 $d_{\mathfrak{H}}(z, P) < d_{\mathfrak{H}}(z, Q)$인 것은 정확히
   $$
   a|z|^2 + b\operatorname{Re} z + c < 0
   $$
   일 때이다.

"수직"은 이름의 일부이고, 이 항목은 두 쌍곡 직선이 이루는 각을 정하지 않는다.
:::

:::english
The hyperbolic distance $d_{\mathfrak{H}}$, hyperbolic lines and their coefficients $(a, b, c)$, the imaginary axis, ideal points, $\operatorname{ref}_0(z) = -\overline{z}$, $\operatorname{Isom}(\mathfrak{H})$, $\overline{h}_M$ and the phrase "an isometry fixes an ideal point" are those of their entries.

**Hyperbolic reflection.** If $L$ is the hyperbolic line with coefficients $(a, b, c)$, put
$$
\begin{aligned}
M &= \begin{pmatrix} -b & -2c \\ 2a & b \end{pmatrix}, \\
\operatorname{Ref}_L(z) &= \overline{h}_M(z) \\
&= -\frac{b\overline{z} + 2c}{2a\overline{z} + b}.
\end{aligned}
$$
Here $\det M = -(b^2 - 4ac) < 0$, and multiplying the coefficients by a nonzero real number multiplies $M$ by the same number, so this function does not depend on the choice of coefficients of $L$. We call $\operatorname{Ref}_L : \mathfrak{H} \to \mathfrak{H}$ the **hyperbolic reflection** in $L$.

The following hold. Below, $L$, $L'$ are hyperbolic lines and $P$, $Q$, $z$, $w$ are points of $\mathfrak{H}$.

1. (**Formula and fixed points**) $\operatorname{Ref}_L$ is a hyperbolic isometry of the form $\overline{h}_M$ and $\operatorname{Ref}_L \circ \operatorname{Ref}_L$ is the identity. $\operatorname{Ref}_L(z) = z$ if and only if $z \in L$, and the ideal points fixed by $\operatorname{Ref}_L$ are exactly the two ideal points of $L$. Let $x_0$, $m$ be real and $R$ a positive real number. If $L$ is $\operatorname{Re} z = x_0$, then
   $$
   \operatorname{Ref}_L(z) = 2x_0 - \overline{z},
   $$
   and if $L$ is $|z - m| = R$, then
   $$
   \operatorname{Ref}_L(z) = m + \frac{R^2}{\overline{z} - m}.
   $$
   In particular $\operatorname{Ref}_L = \operatorname{ref}_0$ if $L$ is the imaginary axis.
2. (**Uniqueness**) If $f \in \operatorname{Isom}(\mathfrak{H})$ fixes two distinct points of $L$, then $f$ is the identity or $\operatorname{Ref}_L$. $\operatorname{Ref}_L = \operatorname{Ref}_{L'}$ only if $L = L'$.
3. (**Transport**) If $f \in \operatorname{Isom}(\mathfrak{H})$, then
   $$
   f \circ \operatorname{Ref}_L \circ f^{-1} = \operatorname{Ref}_{f(L)}.
   $$
   Hence $f \circ \operatorname{Ref}_L = \operatorname{Ref}_L \circ f$ if and only if $f(L) = L$.
4. (Distances to two points) If $p$, $q$ are two distinct points of $L$, then $d_{\mathfrak{H}}(z, p) = d_{\mathfrak{H}}(w, p)$ and $d_{\mathfrak{H}}(z, q) = d_{\mathfrak{H}}(w, q)$ if and only if $w = z$ or $w = \operatorname{Ref}_L(z)$.
5. (**Perpendicular bisector**) If $P \ne Q$ and $P = p_1 + ip_2$, $Q = q_1 + iq_2$ with real $p_1$, $p_2$, $q_1$, $q_2$, then
   $$
   \{z \in \mathfrak{H} : d_{\mathfrak{H}}(z, P) = d_{\mathfrak{H}}(z, Q)\}
   $$
   is the hyperbolic line with coefficients
   $$
   \begin{aligned}
   a &= \frac{1}{p_2} - \frac{1}{q_2}, \\
   b &= -2\Bigl(\frac{p_1}{p_2} - \frac{q_1}{q_2}\Bigr), \\
   c &= \frac{|P|^2}{p_2} - \frac{|Q|^2}{q_2},
   \end{aligned}
   $$
   and $b^2 - 4ac = 8(\cosh d_{\mathfrak{H}}(P, Q) - 1)$. We call it the **hyperbolic perpendicular bisector** of $P$ and $Q$. It passes through the hyperbolic midpoint of $P$ and $Q$ and does not pass through $P$ or $Q$. $L$ is the hyperbolic perpendicular bisector of $P$ and $Q$ if and only if $\operatorname{Ref}_L(P) = Q$. Hence, if $P \notin L$, then $L$ is the hyperbolic perpendicular bisector of $P$ and $\operatorname{Ref}_L(P)$.
6. (The nearer side) With $a$, $b$, $c$ as in (5), $d_{\mathfrak{H}}(z, P) < d_{\mathfrak{H}}(z, Q)$ if and only if
   $$
   a|z|^2 + b\operatorname{Re} z + c < 0.
   $$

"Perpendicular" is part of the name; this entry does not define the angle between two hyperbolic lines.
:::

## 직관

거울은 거울 위의 점을 그대로 두고 나머지를 반대쪽으로 넘깁니다. 상반평면에서 허수축을 거울로 삼은 것이 $\operatorname{ref}_0$입니다. 다른 쌍곡 직선을 거울로 삼으려면, 그 직선을 등거리사상으로 허수축에 옮기고 뒤집은 다음 되돌리면 됩니다. (3)이 바로 이 말입니다. 세로 직선이면 눈에 보이는 좌우 대칭이고, 반원이면 원의 안과 밖을 맞바꾸는 반전입니다. 중심이 $m$이고 반지름이 $R$인 반원에서 $z$와 그 상은 $m$에서 같은 방향에 있고, $m$까지의 유클리드 거리의 곱이 $R^2$입니다.

두 점에서 같은 거리에 있는 점을 모으면 직선이 된다는 사실은 유클리드 평면에서 익숙합니다. 쌍곡 거리에서도 $\cosh$의 식을 놓고 분모를 정리하면 $|z|^2$과 $\operatorname{Re} z$의 일차식이 되어 쌍곡 직선이 나옵니다. 그 식의 부호는 어느 점에 더 가까운지를 말해 줍니다. 두 점을 맞바꾸는 거울은 이 직선 하나뿐입니다.

## 증명

:::idea
$\operatorname{Ref}_L(z) = z$를 풀면 $L$의 방정식이 그대로 나온다. 두 점을 고정하는 등거리사상이 둘뿐이라는 것에서 유일성과 (3)이 나오고, (4)는 허수축의 경우를 옮긴 것이다. 두 점을 맞바꾼다는 것은 (4)를 수직이등분선 위의 두 점에 쓴 것이다.
:::

:::hint[고정점]
$z = -(b\overline{z} + 2c)/(2a\overline{z} + b)$의 분모를 넘기고 $z + \overline{z} = 2\operatorname{Re} z$를 쓰세요.
:::

:::hint[맞바꾸기]
$P$와 $Q$에서 같은 거리에 있는 점을 둘 잡으면, $P$와 $Q$는 그 두 점까지의 거리가 서로 같습니다.
:::

:::proof
"전체 (5)"는 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]], "직선 (6)"은 [[hyperbolic-line|쌍곡 직선]], "거리 (1)"은 [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 번호이다.

**1의 증명.** 전체 (1)에 의해 $\operatorname{Ref}_L$은 $\overline{h}_M$ 꼴의 쌍곡 등거리사상이다.
$$
M^2 = (b^2 - 4ac)I_2
$$
이므로 전체 (2)에 의해 두 번 합성하면 항등함수이다. $\operatorname{Ref}_L(z) = z$는 $z(2a\overline{z} + b) + b\overline{z} + 2c = 0$, 곧 $2(a|z|^2 + b\operatorname{Re} z + c) = 0$과 같은 말이고, 이것은 $z \in L$이라는 뜻이다. $s$, $t$가 둘 다 $0$은 아닌 실수일 때 $M[s : t] = [-bs - 2ct : 2as + bt]$가 $[s : t]$와 같은 것은 정확히 $(-bs - 2ct)t = (2as + bt)s$일 때, 곧 $as^2 + bst + ct^2 = 0$일 때이다. 이것은 $[s : t]$가 $L$의 이상점이라는 뜻이고, 직선 (5)에 의해 이상점은 정확히 둘이다. 직선 (1)에 의해 $\operatorname{Re} z = x_0$의 계수는 $(0, 1, -x_0)$이므로 식은 $-(\overline{z} - 2x_0)$이고, $|z - m| = R$의 계수는 $(1, -2m, m^2 - R^2)$이므로
$$
\begin{aligned}
&-\frac{-2m\overline{z} + 2(m^2 - R^2)}{2\overline{z} - 2m} \\
&\quad = \frac{m(\overline{z} - m) + R^2}{\overline{z} - m}
\end{aligned}
$$
이다. $x_0 = 0$이면 $\operatorname{ref}_0$이다.

**2의 증명.** $f$가 $L$의 서로 다른 두 점 $p$, $q$를 고정한다고 하자. 전체 (5)의 (i)에 의해 $p$와 $q$를 고정하는 쌍곡 등거리사상은 정확히 둘이다. 항등함수와 $\operatorname{Ref}_L$은 그런 것이고, 앞의 것은 $h_A$ 꼴, 뒤의 것은 $\overline{h}_M$ 꼴이어서 서로 다르다. 따라서 $f$는 둘 가운데 하나이다. $\operatorname{Ref}_L = \operatorname{Ref}_{L'}$이면 고정점 전체가 같으므로 (1)에 의해 $L = L'$이다.

**3의 증명.** $f(L)$은 쌍곡 직선이다(전체 (6)). $f \circ \operatorname{Ref}_L \circ f^{-1}$은 $f(L)$의 모든 점을 고정하고, $\operatorname{Ref}_L$이 항등함수가 아니므로 항등함수가 아니다. 쌍곡 직선은 무한집합이므로 (2)에 의해 $\operatorname{Ref}_{f(L)}$이다. $f \circ \operatorname{Ref}_L = \operatorname{Ref}_L \circ f$는 $\operatorname{Ref}_{f(L)} = \operatorname{Ref}_L$과 같은 말이고, (2)에 의해 $f(L) = L$과 같은 말이다.

**4의 증명.** 직선 (6)의 (iii)에 의해 $h_B(L)$이 허수축인 $B \in SL_2(\mathbb{R})$가 있다. $h_B(p) = is$, $h_B(q) = it$로 두면 $s \ne t$이다. $h_B$는 거리를 보존하므로 두 등식은 $h_B(z)$, $h_B(w)$와 $is$, $it$에 대한 등식이고, 전체 (4)에 의해 $h_B(w)$가 $h_B(z)$이거나 $\operatorname{ref}_0(h_B(z))$라는 말이다. (1)과 (3)에 의해 $h_B^{-1} \circ \operatorname{ref}_0 \circ h_B = \operatorname{Ref}_L$이므로 결론이 나온다.

**6과 5의 식의 증명.** $\cosh$는 $0$ 이상인 실수에서 순증가이므로([[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (1)) 거리 (1)에 의해 $d_{\mathfrak{H}}(z, P) < d_{\mathfrak{H}}(z, Q)$는
$$
\begin{aligned}
&\frac{|z|^2 + |P|^2 - 2p_1\operatorname{Re} z}{p_2} \\
&\quad < \frac{|z|^2 + |Q|^2 - 2q_1\operatorname{Re} z}{q_2}
\end{aligned}
$$
와 같은 말이고, 왼쪽으로 옮기면 $a|z|^2 + b\operatorname{Re} z + c < 0$이다. 부등호를 등호로 바꾸어도 같으므로 (5)의 집합은 $a|z|^2 + b\operatorname{Re} z + c = 0$인 $z \in \mathfrak{H}$ 전체이다. 또
$$
\begin{aligned}
&\tfrac14(b^2 - 4ac) \\
&\quad = \frac{p_1^2 - |P|^2}{p_2^2} + \frac{q_1^2 - |Q|^2}{q_2^2} \\
&\qquad + \frac{|P|^2 + |Q|^2 - 2p_1q_1}{p_2q_2} \\
&\quad = -2 + 2\cosh d_{\mathfrak{H}}(P, Q)
\end{aligned}
$$
이다. $P \ne Q$이면 $d_{\mathfrak{H}}(P, Q) > 0$이고 $\cosh d_{\mathfrak{H}}(P, Q) > 1$이므로 $b^2 - 4ac > 0$이고, 이 집합은 쌍곡 직선이다.

**5의 나머지의 증명.** 이 쌍곡 직선을 $B$라 하자. 쌍곡 중점은 $P$와 $Q$에서 같은 거리에 있으므로([[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]]의 (3)) $B$에 들고, $d_{\mathfrak{H}}(P, P) = 0 < d_{\mathfrak{H}}(P, Q)$이므로 $P$와 $Q$는 $B$에 들지 않는다. $p$, $q$가 $B$의 서로 다른 두 점이면 $d_{\mathfrak{H}}(P, p) = d_{\mathfrak{H}}(Q, p)$이고 $d_{\mathfrak{H}}(P, q) = d_{\mathfrak{H}}(Q, q)$이므로, (4)에 의해 $Q$는 $P$이거나 $\operatorname{Ref}_B(P)$이다. $P \ne Q$이므로 $\operatorname{Ref}_B(P) = Q$이다. 거꾸로 $\operatorname{Ref}_L(P) = Q$이면 $L$의 모든 점 $z$에서
$$
\begin{aligned}
d_{\mathfrak{H}}(z, P) &= d_{\mathfrak{H}}(\operatorname{Ref}_L(z), \operatorname{Ref}_L(P)) \\
&= d_{\mathfrak{H}}(z, Q)
\end{aligned}
$$
이므로 $L \subseteq B$이다. $L$은 무한집합이고 서로 다른 두 점을 지나는 쌍곡 직선은 하나이므로(직선 (3)) $L = B$이다. $P \notin L$이면 (1)에 의해 $\operatorname{Ref}_L(P) \ne P$이므로 마지막 문장이 나온다.
:::

## 예시와 반례

:::example[반원에 대한 반사의 계산]
$L$이 $|z - 1| = 2$이면 $\operatorname{Ref}_L(z) = 1 + \dfrac{4}{\overline{z} - 1}$입니다. $z = 1 + i$이면 $\overline{z} - 1 = -i$이고 $4/(-i) = 4i$이므로 $\operatorname{Ref}_L(1 + i) = 1 + 4i$입니다. 두 점의 실수부는 $1$로 같고, 중심까지의 유클리드 거리는 $1$과 $4$여서 곱이 $2^2$입니다. $1 + 2i$는 두 점의 쌍곡 중점이고 $L$의 점입니다.
:::

:::example[높이가 같은 두 점과 다른 두 점]
$P = i$, $Q = 2 + i$이면 $a = 0$, $b = -2(0 - 2) = 4$, $c = 1 - 5 = -4$이므로 쌍곡 수직이등분선은 $\operatorname{Re} z = 1$입니다. $b^2 - 4ac = 16$이고 $\cosh d_{\mathfrak{H}}(P, Q) = 1 + 4/2 = 3$이므로 $8(3 - 1) = 16$과 맞습니다. $P = i$, $Q = 4i$이면 $a = 3/4$, $b = 0$, $c = 1 - 4 = -3$이고 쌍곡 수직이등분선은 $|z| = 2$입니다. $z = i$를 (6)의 식에 넣으면 $3/4 - 3 < 0$이므로 $i$ 쪽이 $P$에 가까운 쪽입니다.
:::

:::counterexample[유클리드 수직이등분선은 쌍곡 수직이등분선이 아닐 수 있다]
$P = i$, $Q = 4i$의 유클리드 수직이등분선은 $\operatorname{Im} z = 5/2$입니다. 그러나 $d_{\mathfrak{H}}\bigl(\tfrac52 i, i\bigr) = \ln\tfrac52$이고 $d_{\mathfrak{H}}\bigl(\tfrac52 i, 4i\bigr) = \ln\tfrac85$이므로 $\tfrac52 i$는 $4i$에 더 가깝습니다. 앞의 예시에서처럼 높이가 같은 두 점이면 두 수직이등분선의 $\mathfrak{H}$ 안의 부분이 같습니다.
:::

:::counterexample[한 점만 고정하는 등거리사상]
$f(z) = -1/z$는 $i$를 고정하는 쌍곡 등거리사상이고 $f \circ f$는 항등함수입니다. 그러나 $f$가 고정하는 점은 $z^2 = -1$인 $i$ 하나뿐이므로 어느 쌍곡 직선에 대한 쌍곡 반사도 아닙니다. 두 번 하면 제자리로 온다는 것만으로는 반사가 되지 않습니다.
:::

## 확인 질문

:::check[$z$에서의 값이 $1/\overline{z}$인 함수는 어느 직선에 대한 쌍곡 반사인가?]
$|z| = 1$입니다. (1)의 둘째 식에서 $m = 0$, $R = 1$로 둔 것입니다.
:::

:::check[$f \in \operatorname{Isom}(\mathfrak{H})$이고 $f(i) \ne i$이면, $f(i)$를 $i$로 되돌리는 쌍곡 반사가 있는가?]
있습니다. $i$와 $f(i)$의 쌍곡 수직이등분선을 $L$이라 하면 (5)에 의해 $\operatorname{Ref}_L(i) = f(i)$이고, 두 번 하면 항등함수이므로 $\operatorname{Ref}_L(f(i)) = i$입니다. 그런 반사는 하나뿐입니다.
:::
