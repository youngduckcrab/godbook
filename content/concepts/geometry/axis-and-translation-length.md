---
title: 쌍곡형 등거리사상의 축과 이동 길이
title_en: Axis and Translation Length of an Isometry of Hyperbolic Type
aliases: [쌍곡형 등거리사상의 축, 이동 길이, axis of a hyperbolic isometry, translation length]
kind: theorem
field: geometry
msc: ["51M10", "30F35"]
level: undergrad
summary: "쌍곡형 등거리사상은 고정하는 두 이상점을 잇는 쌍곡 직선을 따라 모든 점을 같은 거리만큼 민다. 그 직선을 축, 그 거리를 이동 길이라 한다. 이동 길이는 대각합으로 계산되고, 축 밖의 점은 축까지의 거리로 정해지는 만큼 더 멀리 움직이며, 일차분수변환에 의한 켤레를 이동 길이 하나가 가른다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, complex-number, modulus-of-complex-number, exponential-function, laws-of-exponential-function, natural-logarithm, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, function-composition, group, group-homomorphism, power-in-a-group, distance-to-a-set, trace, extended-complex-plane, half-plane-automorphisms, hyperbolic-distance, hyperbolic-isometry, hyperbolic-line, hyperbolic-segments-and-rays, isometries-of-the-half-plane, hyperbolic-reflection, classification-of-hyperbolic-isometries]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "2.2.6 Elliptic, parabolic, and hyperbolic isometries, p.62; 2.2.7 Horospheres, Proposition 2.2.8, p.63–64, Corollary 2.2.9, p.64"
    checked: original
    note: "출처는 고정하는 두 이상점을 잇는 직선을 axis 라 부르고, 등거리사상이 그 위에서 평행이동으로 작용한다는 것, 반공간에서 고정점이 0 과 ∞ 일 때의 식 λ(Ax, t), 점과 그 상의 거리의 하한이 양수이고 축 위에서 이루어진다는 것을 아무 차원에서 증명한다. 차원이 2 이고 뒤집지 않는 경우가 (1)과 (3)이다. 출처는 minimum displacement 의 최소를 축에 수직인 초평면 사이의 거리로 얻고, 이 항목은 변위를 식으로 계산한다."
  - ref: martelli-geometric-topology
    loc: "2.3.3 Isometries of H², Proposition 2.3.9, p.67; 2.4.3 Convex combinations, Proposition 2.4.6, p.70"
    checked: original
    note: "2.3.9 는 대각합의 절댓값이 2 보다 큰 것이 hyperbolic 이라는 판정이고, 2.4.6 은 hyperbolic 의 거듭제곱이 hyperbolic 이라는 것이다. (1)의 대각합의 식과 (5)는 이 두 명제에 이동 길이의 값을 붙인 꼴이다."
  - ref: petrunin-euclidean-plane
    loc: "5 Perpendicular lines, C Uniqueness of a perpendicular, 5.6 Theorem, p.38–39; F The perpendicular is shortest, 5.13 Lemma, p.41–42"
    checked: original
    note: "출처는 유클리드 평면과 쌍곡평면에 함께 통하는 공리에서, 점에서 직선에 내린 수선이 하나이고 그 발이 직선 위의 점 가운데 가장 가까운 단 하나의 점이라는 것을 보인다. (2)의 첫 문장에 해당한다. 이 항목은 수직이라는 말 없이 거리의 식으로 그 점을 구한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], 쌍곡 직선과 이상점, 허수축은 [[hyperbolic-line|쌍곡 직선]], $\jmath(z) = [z : 1]$은 [[extended-complex-plane|확장된 복소평면]], 거리 매개는 [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]], $\operatorname{Isom}(\mathfrak{H})$와 $h_A$ 꼴은 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]], 쌍곡 반사 $\operatorname{Ref}_K$는 [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]], 쌍곡형 등거리사상은 [[classification-of-hyperbolic-isometries|대각합과 고정점에 의한 분류]]의 것이다. 점 $z$와 집합 $K$ 사이의 거리 $\operatorname{dist}(z, K)$는 $\mathfrak{H}$에 쌍곡 거리를 준 거리공간에서의 [[distance-to-a-set|점과 집합 사이의 거리]]이다.

**축.** $f$가 쌍곡형 등거리사상일 때, $f$가 고정하는 두 이상점을 이상점으로 갖는 하나뿐인 쌍곡 직선을 $f$의 **축**(axis)이라 한다.

다음이 성립한다. 아래에서 $f = h_A$($A \in SL_2(\mathbb{R})$)는 쌍곡형 등거리사상이고 $L$은 그 축이다. $K$는 쌍곡 직선이고 $z \in \mathfrak{H}$이다.

1. (**이동 길이**) $L$의 거리 매개 $\sigma$와 실수 $l > 0$이 있어 모든 실수 $t$에서
   $$
   f(\sigma(t)) = \sigma(t + l)
   $$
   이다. $l$은 $f$로 하나로 정해지고, 모든 $z \in L$에서 $d_{\mathfrak{H}}(z, f(z)) = l$이다. $l$을 $f$의 **이동 길이**(translation length)라 한다. $f(L) = L$이고
   $$
   2\cosh\frac{l}{2} = |\operatorname{tr} A|
   $$
   이다. $\lambda > 1$이고 $f(z) = \lambda^2z$이면 축은 허수축이고 $l = 2\ln\lambda$이다.
2. (**직선까지의 거리**) $d_{\mathfrak{H}}(z, u) = \operatorname{dist}(z, K)$인 $u \in K$는 정확히 하나이다. $K$가 허수축이면 그 점은 $i|z|$이고
   $$
   \begin{aligned}
   \cosh\operatorname{dist}(z, K) &= \frac{|z|}{\operatorname{Im} z}, \\
   \sinh\operatorname{dist}(z, K) &= \frac{|\operatorname{Re} z|}{\operatorname{Im} z}
   \end{aligned}
   $$
   이다. $g \in \operatorname{Isom}(\mathfrak{H})$이면 $\operatorname{dist}(g(z), g(K)) = \operatorname{dist}(z, K)$이다.
3. (**변위**) $f$의 이동 길이를 $l$이라 하면
   $$
   \begin{aligned}
   &\sinh\frac{d_{\mathfrak{H}}(z, f(z))}{2} \\
   &\quad = \cosh\operatorname{dist}(z, L)\,\sinh\frac{l}{2}
   \end{aligned}
   $$
   이다. 따라서 $d_{\mathfrak{H}}(z, f(z)) \ge l$이고, 등호가 성립하는 것은 정확히 $z \in L$일 때이다.
4. (지키는 직선) $f(K) = K$인 것은 정확히 $K = L$일 때이다.
5. (거듭제곱) $k$가 $0$이 아닌 정수이면 $f^k$은 축이 $L$이고 이동 길이가 $|k|l$인 쌍곡형 등거리사상이다. 특히 $f$의 위수는 무한하다.
6. (**켤레**) $g \in \operatorname{Isom}(\mathfrak{H})$이면 $g \circ f \circ g^{-1}$은 축이 $g(L)$이고 이동 길이가 $f$와 같은 쌍곡형 등거리사상이다. 두 쌍곡형 등거리사상 $f$, $f'$에 대하여 $f' = h_B \circ f \circ h_B^{-1}$인 $B \in SL_2(\mathbb{R})$가 있는 것은 정확히 두 이동 길이가 같을 때이다.
7. (**직선을 따라 밀기**) $\sigma$가 $K$의 거리 매개이고 $s$가 실수이면, 모든 실수 $t$에서 $g_s(\sigma(t)) = \sigma(t + s)$인 $h_A$ 꼴의 $g_s$가 정확히 하나 있다. 모든 실수 $s$, $s'$에서 $g_s \circ g_{s'} = g_{s + s'}$이고, $g_0$은 항등함수이며, $s \ne 0$이면 $g_s$는 축이 $K$이고 이동 길이가 $|s|$인 쌍곡형 등거리사상이다. $K$의 두 이상점을 모두 고정하는 $h_A$ 꼴의 등거리사상은 정확히 $g_s$($s$는 실수)들이고, $g_s \circ \operatorname{Ref}_K = \operatorname{Ref}_K \circ g_s$이다.
:::

:::english
The hyperbolic distance $d_{\mathfrak{H}}$, hyperbolic lines, ideal points, the imaginary axis, $\jmath(z) = [z : 1]$, parametrizations by distance, $\operatorname{Isom}(\mathfrak{H})$, isometries of the form $h_A$, the hyperbolic reflection $\operatorname{Ref}_K$ and isometries of hyperbolic type are those of their entries. The distance $\operatorname{dist}(z, K)$ between a point $z$ and a set $K$ is taken in the metric space $\mathfrak{H}$ with the hyperbolic distance.

**Axis.** If $f$ is an isometry of hyperbolic type, the unique hyperbolic line whose ideal points are the two ideal points fixed by $f$ is called the **axis** of $f$.

The following hold. Below, $f = h_A$ ($A \in SL_2(\mathbb{R})$) is an isometry of hyperbolic type and $L$ is its axis. $K$ is a hyperbolic line and $z \in \mathfrak{H}$.

1. (**Translation length**) There are a parametrization $\sigma$ of $L$ by distance and a real number $l > 0$ such that for all real $t$
   $$
   f(\sigma(t)) = \sigma(t + l).
   $$
   The number $l$ is determined by $f$, and $d_{\mathfrak{H}}(z, f(z)) = l$ for all $z \in L$. We call $l$ the **translation length** of $f$. We have $f(L) = L$ and
   $$
   2\cosh\frac{l}{2} = |\operatorname{tr} A|.
   $$
   If $\lambda > 1$ and $f(z) = \lambda^2z$, the axis is the imaginary axis and $l = 2\ln\lambda$.
2. (**Distance to a line**) There is exactly one $u \in K$ with $d_{\mathfrak{H}}(z, u) = \operatorname{dist}(z, K)$. If $K$ is the imaginary axis, this point is $i|z|$ and
   $$
   \begin{aligned}
   \cosh\operatorname{dist}(z, K) &= \frac{|z|}{\operatorname{Im} z}, \\
   \sinh\operatorname{dist}(z, K) &= \frac{|\operatorname{Re} z|}{\operatorname{Im} z}.
   \end{aligned}
   $$
   If $g \in \operatorname{Isom}(\mathfrak{H})$, then $\operatorname{dist}(g(z), g(K)) = \operatorname{dist}(z, K)$.
3. (**Displacement**) If $l$ is the translation length of $f$, then
   $$
   \begin{aligned}
   &\sinh\frac{d_{\mathfrak{H}}(z, f(z))}{2} \\
   &\quad = \cosh\operatorname{dist}(z, L)\,\sinh\frac{l}{2}.
   \end{aligned}
   $$
   Hence $d_{\mathfrak{H}}(z, f(z)) \ge l$, with equality if and only if $z \in L$.
4. (Lines preserved) $f(K) = K$ if and only if $K = L$.
5. (Powers) If $k$ is a nonzero integer, then $f^k$ is an isometry of hyperbolic type with axis $L$ and translation length $|k|l$. In particular $f$ has infinite order.
6. (**Conjugates**) If $g \in \operatorname{Isom}(\mathfrak{H})$, then $g \circ f \circ g^{-1}$ is an isometry of hyperbolic type with axis $g(L)$ and the same translation length as $f$. For two isometries $f$, $f'$ of hyperbolic type there is $B \in SL_2(\mathbb{R})$ with $f' = h_B \circ f \circ h_B^{-1}$ if and only if their translation lengths are equal.
7. (**Translations along a line**) If $\sigma$ is a parametrization of $K$ by distance and $s$ is real, there is exactly one $g_s$ of the form $h_A$ with $g_s(\sigma(t)) = \sigma(t + s)$ for all real $t$. For all real $s$, $s'$ we have $g_s \circ g_{s'} = g_{s + s'}$, $g_0$ is the identity, and if $s \ne 0$, then $g_s$ is an isometry of hyperbolic type with axis $K$ and translation length $|s|$. The isometries of the form $h_A$ that fix both ideal points of $K$ are exactly the $g_s$ with $s$ real, and $g_s \circ \operatorname{Ref}_K = \operatorname{Ref}_K \circ g_s$.
:::

## 직관

$z$를 $4z$로 보내는 사상을 보면 허수축 위의 점은 허수축을 따라 위로 올라갑니다. 어느 점에서 시작하든 옮겨 간 쌍곡 거리는 $\ln 4$로 같습니다. 쌍곡형 등거리사상은 모두 이 사상을 다른 자리에 옮겨 놓은 것이므로, 저마다 이렇게 곧게 밀리는 직선이 하나씩 있습니다. 그것이 축입니다.

축에서 벗어난 점은 더 멀리 움직입니다. 유클리드 평면의 평행이동은 모든 점을 같은 거리만큼 옮기지만, 여기서는 축에서 멀어질수록 움직이는 거리가 커집니다. 그래서 점이 움직인 거리를 재어 보면 어디가 축인지 알 수 있고, 그 최솟값이 이동 길이입니다.

대각합과 이동 길이의 관계 $2\cosh(l/2) = |\operatorname{tr} A|$는 행렬에서 기하를 읽는 식입니다. 대각합의 절댓값이 $2$에 가까우면 조금 밀고, 크면 멀리 밉니다.

## 증명

:::idea
표준 꼴 $\lambda^2z$에서 모두 계산한 뒤 켤레로 옮긴다. 지키는 직선은 이상점을 고정하거나 맞바꾸므로 $f$를 두 번 한 것이 고정하는 이상점을 본다.
:::

:::hint[직선까지의 거리]
$\cosh d_{\mathfrak{H}}(z, ia) = \dfrac{|z|^2 + a^2}{2a\operatorname{Im} z}$에서 $a$를 바꾸어 가장 작은 값을 찾으세요. $|z|^2 + a^2 \ge 2a|z|$입니다.
:::

:::hint[변위]
$f(z) = \mu z$이면 $\sinh$의 식에 $|z - \mu z| = (\mu - 1)|z|$를 넣고 (2)와 견주세요.
:::

:::proof
"거리 (2)"는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], "분류 (3)"은 [[classification-of-hyperbolic-isometries|대각합과 고정점에 의한 분류]], "선분 (1)"은 [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]], "전체 (6)"은 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]], "직선 (5)"는 [[hyperbolic-line|쌍곡 직선]]의 번호이다. 두 이상점을 갖는 쌍곡 직선이 하나뿐이라는 것은 직선 (5)의 (ii)이다.

**1의 증명.** 분류 (3)의 (iii)에 의해 $k = h_B \circ f \circ h_B^{-1}$의 $z$에서의 값이 $\lambda^2z$인 $B \in SL_2(\mathbb{R})$와 $\lambda > 1$이 있고 $|\operatorname{tr} A| = \lambda + \lambda^{-1}$이다. $k$는 $\jmath(0)$과 $[1 : 0]$을 고정하므로 축은 허수축이다. 분류 (2)와 전체 (6)에 의해 $h_B(L)$은 허수축이다. $l = 2\ln\lambda > 0$으로 두고 $\sigma(t) = h_B^{-1}(i\exp(t))$로 두면, 선분 (1)의 (i)과 $h_B$가 거리를 보존한다는 것에 의해 $\sigma$는 $L$의 거리 매개이고
$$
\begin{aligned}
f(\sigma(t)) &= h_B^{-1}(\lambda^2i\exp(t)) \\
&= \sigma(t + l)
\end{aligned}
$$
이다. 따라서 $f(L) = L$이고, $z = \sigma(t)$이면 $d_{\mathfrak{H}}(z, f(z)) = |l| = l$이다. 이 값은 매개를 고르는 것과 무관하므로 $l$은 하나로 정해진다. 끝으로 $2\cosh(l/2) = \exp(\ln\lambda) + \exp(-\ln\lambda) = \lambda + \lambda^{-1}$이다.

**2의 증명.** $K$가 허수축일 때를 본다. $a > 0$이면 거리 (1)에 의해
$$
\begin{aligned}
\cosh d_{\mathfrak{H}}(z, ia) &= \frac{|z|^2 + a^2}{2a\operatorname{Im} z} \\
&= \frac{|z|}{\operatorname{Im} z} + \frac{(|z| - a)^2}{2a\operatorname{Im} z}
\end{aligned}
$$
이다. 오른쪽은 $a = |z|$일 때만 가장 작고 그 값은 $|z|/\operatorname{Im} z$이다. [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (1)에 의해 $d_{\mathfrak{H}}(z, ia)$도 $a = |z|$일 때만 가장 작으므로 앞의 두 문장이 성립한다. $\operatorname{dist}(z, K) \ge 0$이고 $(\sinh x)^2 = (\cosh x)^2 - 1$이므로([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (2)) $\sinh$의 식이 나온다. $g \in \operatorname{Isom}(\mathfrak{H})$는 전단사이고 거리를 보존하므로 $\{d_{\mathfrak{H}}(g(z), v) : v \in g(K)\} = \{d_{\mathfrak{H}}(z, u) : u \in K\}$이고, 하한이 같으며 하한을 이루는 점은 $g$로 옮겨진다. 직선 (6)의 (iii)에 의해 모든 쌍곡 직선은 어떤 $h_B$에 의해 허수축으로 가므로 일반의 $K$에서도 가장 가까운 점이 하나이다.

**3의 증명.** (1)의 증명의 $h_B$로 옮기면, (2)에 의해 양변이 변하지 않으므로 $f(z) = \mu z$, $\mu = \lambda^2 = \exp(l)$인 경우만 보면 된다. 거리 (2)에 의해
$$
\begin{aligned}
&\sinh\frac{d_{\mathfrak{H}}(z, \mu z)}{2} \\
&\quad = \frac{(\mu - 1)|z|}{2\sqrt{\mu}\operatorname{Im} z} \\
&\quad = \frac{|z|}{\operatorname{Im} z}\cdot\frac{\lambda - \lambda^{-1}}{2}
\end{aligned}
$$
이고, 뒤의 인수는 $\sinh(l/2)$이다. 앞의 인수는 (2)이다. $\sinh(l/2) > 0$이고 $\cosh\operatorname{dist}(z, L) \ge 1$이며 등호는 $\operatorname{dist}(z, L) = 0$일 때, 곧 (2)에 의해 $z \in L$일 때만 성립한다. $\sinh$는 순증가이므로 결론이 나온다.

**5의 증명.** (1)의 증명의 표기로 $h_B \circ f^k \circ h_B^{-1}$은 $z$를 $\lambda^{2k}z$로 보낸다. $k \ne 0$이면 이것은 $\jmath(0)$과 $[1 : 0]$만을 이상점으로 고정하는 쌍곡형이다(대각합이 $\lambda^k + \lambda^{-k} > 2$이다). 분류 (2)에 의해 $f^k$은 쌍곡형이고 고정하는 이상점이 $f$와 같으므로 축이 $L$이다. $f^k(\sigma(t)) = \sigma(t + kl)$이므로 (1)에 의해 이동 길이는 $|k|l$이다.

**4의 증명.** $f(L) = L$은 (1)이다. $f(K) = K$이면 전체 (6)의 (ii)에 의해 $f_{\partial}$는 $K$의 두 이상점을 서로 옮기므로 $f^2$은 둘을 모두 고정한다. (5)에 의해 $f^2$이 고정하는 두 이상점은 $L$의 이상점이므로 $K = L$이다.

**6의 증명.** $f' = g \circ f \circ g^{-1}$은 분류 (2)에 의해 쌍곡형이고 고정하는 이상점은 $f$의 것을 $g_{\partial}$로 옮긴 것이므로, 전체 (6)의 (ii)에 의해 축은 $g(L)$이다. $z \in L$이면 $d_{\mathfrak{H}}(g(z), f'(g(z))) = d_{\mathfrak{H}}(g(z), g(f(z))) = d_{\mathfrak{H}}(z, f(z))$이므로 이동 길이가 같다. 거꾸로 이동 길이가 둘 다 $l$이면, (1)의 증명에 의해 둘은 각각 어떤 $h_B$에 의한 켤레가 $z$를 $\exp(l)z$로 보내는 같은 사상이다. 켤레를 이어 하면 된다.

**7의 증명.** 직선 (6)의 (iii)에 의해 $h_B(K)$가 허수축인 $B \in SL_2(\mathbb{R})$가 있다. $h_B \circ \sigma$는 허수축의 거리 매개이므로 선분 (1)의 (i), (ii)에 의해 $1$이거나 $-1$인 $\varepsilon$과 실수 $t_0$이 있어 $h_B(\sigma(t)) = i\exp(t_0 + \varepsilon t)$이다. $z$를 $\exp(\varepsilon s)z$로 보내는 사상을 $k_s$라 하고 $g_s = h_B^{-1} \circ k_s \circ h_B$로 두면
$$
\begin{aligned}
h_B(g_s(\sigma(t))) &= i\exp(t_0 + \varepsilon(t + s)) \\
&= h_B(\sigma(t + s))
\end{aligned}
$$
이다. 두 점에서의 값을 정하면 $h_A$ 꼴은 하나이므로(전체 (5)의 (i)) $g_s$는 하나뿐이다. $g_s \circ g_{s'}$과 $g_{s+s'}$은 $K$ 위에서 같으므로 같다. $s \ne 0$이면 $k_s$는 $\jmath(0)$과 $[1 : 0]$만을 고정하는 쌍곡형이므로 $g_s$의 축은 $K$이고, (1)에 의해 이동 길이는 $d_{\mathfrak{H}}(\sigma(0), \sigma(s)) = |s|$이다. $h$가 $K$의 두 이상점을 고정하는 $h_A$ 꼴이면 $h_B \circ h \circ h_B^{-1}$은 $\jmath(0)$과 $[1 : 0]$을 고정하므로 행렬이 대각행렬이고, $z$에서의 값이 $\mu z$($\mu > 0$)이므로 $s = \varepsilon\ln\mu$인 $k_s$이다. 끝으로 $g_s(K) = K$이므로 [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]]의 (3)에 의해 $\operatorname{Ref}_K$와 교환된다.
:::

## 예시와 반례

:::example[4 를 곱하는 사상]
$f(z) = 4z$는 $A = \begin{pmatrix} 2 & 0 \\ 0 & 1/2 \end{pmatrix}$가 주고 $\operatorname{tr} A = 5/2$입니다. 축은 허수축이고 $l = 2\ln 2$입니다. $2\cosh(\ln 2) = 2 + \tfrac12$로 (1)의 식과 맞습니다. $z = 1 + i$이면 $\operatorname{dist}(z, L)$의 쌍곡코사인이 $\sqrt{2}$이고 $\sinh(l/2) = \tfrac34$이므로, $d_{\mathfrak{H}}(z, f(z)) = 2\operatorname{arsinh}\dfrac{3\sqrt{2}}{4} \approx 1.847$입니다. 축 위에서의 값 $2\ln 2 \approx 1.386$보다 큽니다.
:::

:::example[축이 반원인 경우]
$A = \begin{pmatrix} 5/3 & 4/3 \\ 4/3 & 5/3 \end{pmatrix}$는 행렬식이 $\tfrac{25 - 16}{9} = 1$, 대각합이 $\tfrac{10}{3}$입니다. $\tfrac43z^2 = \tfrac43$에서 고정하는 이상점은 $\jmath(1)$과 $\jmath(-1)$이고 축은 $|z| = 1$입니다. $\cosh(l/2) = \tfrac53$이고 $\tfrac12\bigl(3 + \tfrac13\bigr) = \tfrac53$이므로 $l = 2\ln 3$입니다.
:::

:::counterexample[직선의 이상점 하나만 고정하는 사상]
$z$를 $z + 1$로 보내는 사상은 허수축의 이상점 $[1 : 0]$을 고정하지만 $\jmath(0)$은 $\jmath(1)$로 보냅니다. 허수축은 $\operatorname{Re} z = 1$로 옮겨지므로 (7)의 $g_s$가 아닙니다. (7)에는 두 이상점을 모두 고정한다는 조건이 필요합니다.
:::

:::counterexample[축이 같아도 두 사상의 이동 길이는 다를 수 있다]
$z$를 $4z$로 보내는 사상과 $9z$로 보내는 사상은 축이 모두 허수축이지만 이동 길이가 $2\ln 2$와 $2\ln 3$으로 다릅니다. 두 사상은 서로 교환되지만 (6)에 의해 서로 켤레가 아닙니다.
:::

## 확인 질문

:::check[$|\operatorname{tr} A| = 6$이고 $\det A = 1$이면 $h_A$의 이동 길이는 얼마인가?]
$\cosh(l/2) = 3$이므로 $l = 2\operatorname{arcosh} 3 = 2\ln(3 + 2\sqrt{2}) \approx 3.525$입니다.
:::

:::check[쌍곡형 등거리사상 $f$와 $f^{-1}$은 $h_B$에 의해 서로 켤레인가?]
그렇습니다. (5)에서 $k = -1$로 두면 $f^{-1}$의 이동 길이가 $f$와 같으므로 (6)에 의해 켤레입니다. $z$를 $\lambda^2z$로 보내는 사상이면 $z$를 $-1/z$로 보내는 사상이 둘을 켤레로 만듭니다.
:::
