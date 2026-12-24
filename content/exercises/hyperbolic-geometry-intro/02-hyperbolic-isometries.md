---
written_by: Claude
status: reviewed
sources:
  - ref: shifrin-differential-geometry
    loc: "3.2 An Introduction to Hyperbolic Geometry, Exercises 3.2 의 15, p.100"
  - ref: martelli-geometric-topology
    loc: "4.2.1 Isometries that commute or generate discrete groups, Lemma 4.2.1, p.115"
added: 2026-12-24
---

:::exercise[다섯 등거리사상의 종류]
$\mathfrak{H}$의 점 $z$에서의 값이 다음과 같은 다섯 함수가 있다.
$$
\begin{aligned}
f_1(z) &= \frac{3z - 5}{2z - 3}, & f_2(z) &= \frac{4z - 9}{z - 2}, \\
f_3(z) &= \frac{11z - 9}{3z - 1}, & f_4(z) &= \frac{3\overline{z} - 8}{\overline{z} - 3}, \\
f_5(z) &= \frac{13\overline{z} - 15}{5\overline{z} - 7}
\end{aligned}
$$

1. 다섯이 모두 쌍곡 등거리사상임을 보이고, 타원형, 포물형, 쌍곡형, 쌍곡 반사, 미끄럼 반사 가운데 어느 것인지 정하라.
2. 고정점이 있으면 구하고, 쌍곡형과 미끄럼 반사이면 축과 이동 길이를, 포물형이면 고정하는 이상점을 구하라.
:::

:::solution
**(1)** 다섯 행렬의 행렬식은 차례로
$$
\begin{gathered}
-9 + 10 = 1, \quad -8 + 9 = 1, \\
-11 + 27 = 16, \quad -9 + 8 = -1, \\
-91 + 75 = -16
\end{gathered}
$$
이다. [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]]의 (1)에 의해 앞의 셋은 $h_A$ 꼴, 뒤의 둘은 $\overline{h}_M$ 꼴의 쌍곡 등거리사상이다. 행렬식을 $1$이나 $-1$로 맞추려고 셋째와 다섯째 행렬을 $4$로 나누면 대각합은 차례로
$$
0, \quad 2, \quad \frac{5}{2}, \quad 0, \quad \frac{3}{2}
$$
이다. [[classification-of-hyperbolic-isometries|대각합과 고정점에 의한 분류]]의 정의에 의해 $f_1$은 타원형, $f_2$는 포물형, $f_3$은 쌍곡형이다. [[orientation-reversing-isometries|켤레가 드는 등거리사상]]의 (1)과 (2)에 의해 $f_4$는 쌍곡 반사, $f_5$는 미끄럼 반사이다.

**(2)** $f_1$의 고정점은 대각합과 고정점에 의한 분류의 (1)의 (i)에 의해 $\tfrac{6}{4} + i\tfrac{2}{4} = \tfrac{3 + i}{2}$이다.

$f_2$가 고정하는 이상점은 $z^2 - 6z + 9 = 0$에서 $\jmath(3)$이다.

$f_3$이 고정하는 이상점은 $3z^2 - 12z + 9 = 0$에서 $\jmath(1)$과 $\jmath(3)$이므로 축은 $|z - 2| = 1$이다. [[axis-and-translation-length|쌍곡형 등거리사상의 축과 이동 길이]]의 (1)에 의해 이동 길이 $l$은 $2\cosh\tfrac{l}{2} = \tfrac{5}{2}$를 만족하고, $\cosh(\ln 2) = \tfrac{5}{4}$이므로 $l = 2\ln 2$이다.

$f_4(z) = z$는 $|z|^2 - 3z - 3\overline{z} + 8 = 0$, 곧 $|z|^2 - 6\operatorname{Re} z + 8 = 0$이다. 따라서 $f_4$는 $|z - 3| = 1$에 대한 쌍곡 반사이고 이 쌍곡 직선의 점이 모두 고정점이다.

$f_5$가 고정하는 이상점은 실수 $t$에 대한 $5t^2 - 20t + 15 = 0$에서 $\jmath(1)$과 $\jmath(3)$이다. 켤레가 드는 등거리사상의 (2)에 의해 축은 $|z - 2| = 1$이고, 이동 길이 $l$은 $2\sinh\tfrac{l}{2} = \tfrac{3}{2}$를 만족한다. $\sinh(\ln 2) = \tfrac{3}{4}$이므로 $l = 2\ln 2$이다. $f_2$, $f_3$, $f_5$에는 $\mathfrak{H}$ 안의 고정점이 없다.
:::

:::exercise[밀려나는 단위 반원]
양의 실수 $t$에 대하여 $K$를 쌍곡 직선 $|z| = 1$, $L_t$를 쌍곡 직선 $|z - t| = 1$이라 하고 $f_t = \operatorname{Ref}_K \circ \operatorname{Ref}_{L_t}$로 둔다.

1. $f_t = h_A$인 $A \in SL_2(\mathbb{R})$에서 $|\operatorname{tr} A| = |t^2 - 2|$임을 보여라.
2. $f_t$의 종류를 $t$에 따라 정하라. 타원형이면 고정점을 구하라.
3. $t = 1$, $\sqrt{2}$, $\sqrt{3}$일 때 $f_t$의 위수를 구하라.
4. $f_3$의 이동 길이가 $4\operatorname{arcosh}\dfrac{3}{2}$임을 보여라.
:::

:::solution
**(1)** $K$와 $L_t$의 계수는 $(1, 0, -1)$과 $(1, -2t, t^2 - 1)$이다. [[classification-of-hyperbolic-isometries|대각합과 고정점에 의한 분류]]의 (4)에서 $D_1 = D_2 = 4$이고
$$
E = -2(t^2 - 1) + 2 = 4 - 2t^2
$$
이므로 $|\operatorname{tr} A| = \tfrac{2|4 - 2t^2|}{4} = |t^2 - 2|$이다.

**(2)** $t > 0$이므로 $K \ne L_t$이고, (1)에 의해 $|t^2 - 2| < 2$인 $0 < t < 2$에서 타원형, $t = 2$에서 포물형, $t > 2$에서 쌍곡형이다. 타원형일 때 고정점은 같은 항목의 (4)의 (i)에 의해 $K$와 $L_t$가 만나는 점이다. 두 식을 빼면 $\operatorname{Re} z = \tfrac{t}{2}$이므로
$$
\frac{t}{2} + i\,\sqrt{1 - \frac{t^2}{4}}
$$
이다.

**(3)** 고정점에서의 미분계수를 $\mu$라 하면 [[elliptic-and-parabolic-isometries|타원형과 포물형 등거리사상]]의 (1)에 의해 $|\mu| = 1$이고 $2\operatorname{Re}\mu = (t^2 - 2)^2 - 2$이다. $t = \sqrt{2}$이면 $\operatorname{Re}\mu = -1$이어서 $\mu = -1$이다. $t = 1$이거나 $t = \sqrt{3}$이면 $\operatorname{Re}\mu = -\tfrac{1}{2}$이므로 $\mu^2 + \mu + 1 = 0$이고, $\mu \ne 1$, $\mu^3 = 1$이다. 같은 항목의 (4)에 의해 위수는 $t = \sqrt{2}$일 때 $2$, $t = 1$과 $t = \sqrt{3}$일 때 $3$이다.

**(4)** (1)에 의해 $|\operatorname{tr} A| = 7$이고, [[axis-and-translation-length|쌍곡형 등거리사상의 축과 이동 길이]]의 (1)에 의해 이동 길이 $l$은 $\cosh\tfrac{l}{2} = \tfrac{7}{2}$를 만족한다. $x = \operatorname{arcosh}\tfrac{3}{2}$이면 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (6)에 의해 $\cosh(2x) = 2 \cdot \tfrac{9}{4} - 1 = \tfrac{7}{2}$이므로 $\tfrac{l}{2} = 2x$이다.
:::

:::exercise[세 반사의 차례 바꾸기]
$a$가 양의 실수이고 $K$, $L$, $C$가 차례로 쌍곡 직선 $\operatorname{Re} z = 0$, $\operatorname{Re} z = a$, $|z| = 1$이라 하자.

1. $f = \operatorname{Ref}_C \circ \operatorname{Ref}_L \circ \operatorname{Ref}_K$가 미끄럼 반사임을 보이고 축과 이동 길이를 구하라.
2. $g = \operatorname{Ref}_L \circ \operatorname{Ref}_C \circ \operatorname{Ref}_K$에 대해서도 같은 일을 하라.
3. 세 쌍곡 직선 $L_1$, $L_2$, $L_3$이 한 이상점을 함께 가지면 $\operatorname{Ref}_{L_1} \circ \operatorname{Ref}_{L_2} \circ \operatorname{Ref}_{L_3}$은 쌍곡 반사임을 보여라.
:::

:::solution
**(1)** [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]]의 (1)에 의해 $\operatorname{Ref}_K(z) = -\overline{z}$, $\operatorname{Ref}_L(z) = 2a - \overline{z}$, $\operatorname{Ref}_C(z) = 1/\overline{z}$이다. $\operatorname{Ref}_L(\operatorname{Ref}_K(z)) = z + 2a$이므로
$$
f(z) = \frac{1}{\overline{z} + 2a}
$$
이다. 이것은 $M = \begin{pmatrix} 0 & 1 \\ 1 & 2a \end{pmatrix}$에 대한 $\overline{h}_M$이고 $\det M = -1$, $\operatorname{tr} M = 2a \ne 0$이다. [[orientation-reversing-isometries|켤레가 드는 등거리사상]]의 (2)에 의해 $f$는 미끄럼 반사이고, 이동 길이 $l$은 $2\sinh\tfrac{l}{2} = 2a$에서 $2\operatorname{arsinh} a$이다. 축의 이상점은 $f$가 고정하는 이상점이다. $\jmath(x)$($x$는 실수)가 고정되는 것은 $x^2 + 2ax - 1 = 0$일 때이므로 축은
$$
|z + a| = \sqrt{a^2 + 1}
$$
이다.

**(2)** $\operatorname{Ref}_C(\operatorname{Ref}_K(z)) = -1/z$이므로
$$
g(z) = 2a + \frac{1}{\overline{z}}
$$
이다. 이것은 $M' = \begin{pmatrix} 2a & 1 \\ 1 & 0 \end{pmatrix}$에 대한 $\overline{h}_{M'}$이고 $\det M' = -1$, $\operatorname{tr} M' = 2a$이다. 그러므로 $g$도 이동 길이가 $2\operatorname{arsinh} a$인 미끄럼 반사이다. 고정하는 이상점은 $x^2 - 2ax - 1 = 0$에서 나오고 축은 $|z - a| = \sqrt{a^2 + 1}$이다.

**(3)** 함께 갖는 이상점을 $P$라 하고, $P$를 지나는 쌍곡 직선 하나를 허수축으로 옮긴다. [[hyperbolic-line|쌍곡 직선]]의 (6)의 (i)과 (iii)에 의해 그 직선을 허수축으로 옮기는 $h_B$가 있고, 이때 $P$는 $[1 : 0]$이나 $\jmath(0)$으로 간다. $\jmath(0)$으로 가면 $z$를 $-1/z$로 보내는 사상을 이어서 $[1 : 0]$으로 가게 한다. 이렇게 얻은 등거리사상을 $k$라 하면 쌍곡 직선 $k(L_j)$는 모두 $[1 : 0]$을 이상점으로 가지므로, 쌍곡 직선의 (5)의 (i)에 의해 $\operatorname{Re} z = x_j$ 꼴이다. 쌍곡 반사와 수직이등분선의 (3)에 의해 $k \circ \operatorname{Ref}_{L_j} \circ k^{-1} = \operatorname{Ref}_{k(L_j)}$이므로, 세 반사의 합성을 $k$로 켤레한 것의 $z$에서의 값은
$$
\begin{aligned}
&2x_1 - \overline{\bigl(2x_2 - \overline{(2x_3 - \overline{z})}\bigr)} \\
&\quad = 2(x_1 - x_2 + x_3) - \overline{z}
\end{aligned}
$$
이다. 이것은 $\operatorname{Re} z = x_1 - x_2 + x_3$에 대한 쌍곡 반사이다. 같은 (3)에 의해 쌍곡 반사를 $k^{-1}$로 켤레한 것도 쌍곡 반사이다.
:::

:::exercise[$f$를 두 번 한 거리로 알아보는 쌍곡형]
$f$가 $h_A$ 꼴의 쌍곡 등거리사상이고 항등함수가 아니라 하자. $z \in \mathfrak{H}$에 대하여 $d_1 = d_{\mathfrak{H}}(z, f(z))$, $d_2 = d_{\mathfrak{H}}(z, f(f(z)))$로 쓴다.

1. $f$가 쌍곡형이면, $d_2 = 2d_1$인 것은 정확히 $z$가 $f$의 축의 점일 때임을 보여라.
2. $f$가 포물형이면 $d_2 = 2d_1$인 $z$가 없음을 보여라.
3. $f$가 타원형이면 $d_2 = 2d_1$인 $z$는 $f$의 고정점뿐임을 보여라.
4. $f$가 쌍곡형인 것은 정확히, 어떤 $z \in \mathfrak{H}$에서 $z \ne f(z)$이고 $f(z)$가 $z$와 $f(f(z))$의 쌍곡 중점일 때임을 보여라.
:::

:::solution
$\sinh$가 순증가이므로 $d_2 = 2d_1$은 $\sinh\tfrac{d_2}{2} = \sinh d_1 = 2\sinh\tfrac{d_1}{2}\cosh\tfrac{d_1}{2}$과 같은 말이다([[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (6)).

**(1)** $f$의 이동 길이를 $l$, 축을 $L$, $C = \cosh\operatorname{dist}(z, L)$이라 하자. [[axis-and-translation-length|쌍곡형 등거리사상의 축과 이동 길이]]의 (5)에 의해 $f \circ f$는 축이 $L$이고 이동 길이가 $2l$이다. 같은 항목의 (3)을 두 번 쓰면
$$
\begin{aligned}
\sinh\frac{d_1}{2} &= C\sinh\frac{l}{2}, \\
\sinh\frac{d_2}{2} &= C\sinh l \\
&= 2C\sinh\frac{l}{2}\cosh\frac{l}{2}
\end{aligned}
$$
이다. $C\sinh\tfrac{l}{2} > 0$이므로 $d_2 = 2d_1$은 $\cosh\tfrac{d_1}{2} = \cosh\tfrac{l}{2}$, 곧 $d_1 = l$과 같은 말이고, 같은 (3)에 의해 이것은 $z \in L$과 같은 말이다.

**(2)** [[classification-of-hyperbolic-isometries|대각합과 고정점에 의한 분류]]의 (3)의 (ii)에 의해 $k = h_B$가 있어 $k \circ f \circ k^{-1}$의 값은 언제나 $z + 1$이거나 언제나 $z - 1$이다. $k$는 거리를 보존하므로 $z$를 $k(z)$로 바꾸면 $f(z) = z \pm 1$이라고 해도 된다. $y = \operatorname{Im} z$라 하면 [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (6)에 의해
$$
\sinh\frac{d_1}{2} = \frac{1}{2y}, \quad \sinh\frac{d_2}{2} = \frac{1}{y}
$$
이다. $d_1 > 0$이므로 $\cosh\tfrac{d_1}{2} > 1$이고 $\sinh\tfrac{d_2}{2} = 2\sinh\tfrac{d_1}{2} < \sinh d_1$이다. 곧 $d_2 < 2d_1$이다.

**(3)** $p$가 고정점, $\lambda = f'(p)$, $s = \sinh d_{\mathfrak{H}}(z, p)$라 하자. [[elliptic-and-parabolic-isometries|타원형과 포물형 등거리사상]]의 (3)에 의해 $\sinh\tfrac{d_1}{2} = \tfrac{1}{2}|1 - \lambda|s$이다. 또
$$
\begin{aligned}
\sinh\frac{d_2}{2} &= \frac{|1 - \lambda^2|}{2}\,s \\
&= |1 + \lambda|\sinh\frac{d_1}{2}
\end{aligned}
$$
이다. $f \circ f$가 타원형이면 같은 항목의 (4)와 (3)에서, $f \circ f$가 항등함수이면 $\lambda^2 = 1$이고 $d_2 = 0$이므로 그렇다. $z \ne p$이면 $\sinh\tfrac{d_1}{2} > 0$이고 $|1 + \lambda| \le 2 < 2\cosh\tfrac{d_1}{2}$이므로 $d_2 < 2d_1$이다. $z = p$이면 $d_1 = d_2 = 0$이다.

**(4)** $d_{\mathfrak{H}}(f(z), f(f(z))) = d_1$이므로, [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]]의 (3)에 의해 $f(z)$가 $z$와 $f(f(z))$의 쌍곡 중점인 것은 정확히 $d_2 = 2d_1$일 때이다. $z \ne f(z)$이고 $d_2 = 2d_1$인 $z$가 있으면 (2)와 (3)에 의해 $f$는 포물형도 타원형도 아니므로 쌍곡형이다. 거꾸로 $f$가 쌍곡형이면 축의 점 $z$가 (1)에 의해 그런 점이다.
:::

:::exercise[쌍곡형과 교환되는 등거리사상]
$f$가 축이 $L$인 쌍곡형 등거리사상이고 $g \in \operatorname{Isom}(\mathfrak{H})$라 하자. $L$의 거리 매개 $\sigma$를 하나 정하고, 실수 $s$에 대한 $g_s$를 [[axis-and-translation-length|쌍곡형 등거리사상의 축과 이동 길이]]의 (7)의 것이라 하자.

1. $f \circ g = g \circ f$인 것은 정확히 어떤 실수 $s$에 대하여 $g = g_s$이거나 $g = \operatorname{Ref}_L \circ g_s$일 때임을 보여라.
2. 두 쌍곡형 등거리사상이 교환되는 것은 정확히 두 축이 같을 때임을 보여라.
3. 두 타원형 등거리사상이 교환되는 것은 정확히 두 고정점이 같을 때임을 보여라.
4. $p \in L$이고 $g$가 $p$를 고정하며 $g'(p) = -1$인 타원형이면, $g(L) = L$이지만 $g$와 $f$는 교환되지 않음을 보여라.
:::

:::solution
**(1)** $f$의 이동 길이를 $l$이라 하자. 축과 이동 길이의 (7)에 의해 $f$는 $g_l$이거나 $g_{-l}$이다. $g_s \circ g_{s'} = g_{s + s'}$이고 $g_s$와 $\operatorname{Ref}_L$은 교환되므로, $g_s$와 $\operatorname{Ref}_L \circ g_s$는 $f$와 교환된다.

거꾸로 $f \circ g = g \circ f$이면 $g \circ f \circ g^{-1} = f$이고, 같은 항목의 (6)에 의해 그 축은 $g(L)$이므로 $g(L) = L$이다. $g \circ \sigma$는 $L$의 거리 매개이므로 [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]]의 (1)의 (ii)에 의해, 실수 $s$와 $\varepsilon \in \{1, -1\}$이 있어 모든 실수 $t$에서 $g(\sigma(t)) = \sigma(s + \varepsilon t)$이다. $f = g_{l'}$($l' = l$이거나 $l' = -l$)이라 하면
$$
\begin{aligned}
f(g(\sigma(0))) &= \sigma(s + l'), \\
g(f(\sigma(0))) &= \sigma(s + \varepsilon l')
\end{aligned}
$$
이고 $l' \ne 0$이므로 $\varepsilon = 1$이다. 그러면 $g \circ g_s^{-1}$은 $L$의 모든 점을 고정하므로 [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]]의 (2)에 의해 항등함수이거나 $\operatorname{Ref}_L$이다.

**(2)** $f$와 $g$가 쌍곡형이고 교환되면 (1)의 증명에서 $g(L) = L$이다. 축과 이동 길이의 (4)에 의해 $L$은 $g$의 축이다. 거꾸로 두 축이 모두 $L$이면 같은 항목의 (7)에 의해 둘은 $g_s$ 꼴이고 교환된다.

**(3)** 타원형 $h$, $k$의 고정점을 $p$, $q$라 하자. $h \circ k = k \circ h$이면 $h(k(p)) = k(h(p)) = k(p)$이므로 $k(p)$는 $h$의 고정점이다. [[classification-of-hyperbolic-isometries|대각합과 고정점에 의한 분류]]의 (1)에 의해 고정점은 하나뿐이므로 $k(p) = p$이고, 다시 같은 까닭으로 $p = q$이다. 거꾸로 $p = q$이면, [[elliptic-and-parabolic-isometries|타원형과 포물형 등거리사상]]의 (2)에 의해 $p$를 고정하는 $h_A$ 꼴 전체의 군은 $\mathbb{T}$와 동형이고 $\mathbb{T}$는 아벨군이므로 둘은 교환된다.

**(4)** 타원형과 포물형 등거리사상의 (5)에 의해 $g(L) = L$이다. $g$가 $f$와 교환된다면 (1)에 의해 $g = g_s$이거나 $g = \operatorname{Ref}_L \circ g_s$이다. $g$는 $h_A$ 꼴이고 $\operatorname{Ref}_L \circ g_s$는 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]]의 (3)에 의해 $h_A$ 꼴이 아니므로 $g = g_s$이다. 그러나 $g_s$는 항등함수이거나 쌍곡형이므로 타원형인 $g$와 다르다.
:::

:::exercise[모든 점을 조금씩만 옮기는 등거리사상]
$f \in \operatorname{Isom}(\mathfrak{H})$이고, 실수 $\rho$가 있어 $\mathfrak{H}$의 모든 $z$에서 $d_{\mathfrak{H}}(z, f(z)) \le \rho$라 하자.

1. $f$는 항등함수임을 보여라.
2. $\operatorname{Isom}(\mathfrak{H})$의 두 원소 $f$, $g$에 대하여 집합 $\{d_{\mathfrak{H}}(f(z), g(z)) : z \in \mathfrak{H}\}$가 위로 유계이면 $f = g$임을 보여라.
3. 유클리드 평면에서 거리를 보존하는 함수에 대해서는 (1)에 해당하는 말이 거짓임을 보여라.
:::

:::solution
**(1)** $f$가 항등함수가 아니라 하자. [[orientation-reversing-isometries|켤레가 드는 등거리사상]]의 (4)에 의해 $f$는 다섯 종류 가운데 하나이다. 어느 경우에나 $d_{\mathfrak{H}}(z, f(z))$가 위로 유계가 아님을 보이면 된다.

먼저 쌍곡 직선 $L$마다 $\operatorname{dist}(z, L)$이 위로 유계가 아님을 확인하자. [[axis-and-translation-length|쌍곡형 등거리사상의 축과 이동 길이]]의 (2)에 의해 등거리사상으로 옮겨 $L$이 허수축이라고 해도 되고, 그때 $\sinh\operatorname{dist}(z, L) = |\operatorname{Re} z|/\operatorname{Im} z$는 얼마든지 커진다.

- $f$가 타원형이고 $p$가 고정점, $\lambda = f'(p)$이면 [[elliptic-and-parabolic-isometries|타원형과 포물형 등거리사상]]의 (3)에 의해 $\sinh\tfrac{1}{2}d_{\mathfrak{H}}(z, f(z)) = \tfrac{1}{2}|1 - \lambda|\sinh d_{\mathfrak{H}}(z, p)$이다. $\lambda \ne 1$이고 $d_{\mathfrak{H}}(z, p)$는 [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]]의 (4)에 의해 얼마든지 커진다.
- $f$가 포물형이면 타원형과 포물형 등거리사상의 (6)에 의해 $d_{\mathfrak{H}}(z, f(z))$의 값 전체는 양의 실수 전체이다.
- $f$가 쌍곡형이면 축과 이동 길이의 (3)에서, 미끄럼 반사이면 켤레가 드는 등거리사상의 (3)에서, $d_{\mathfrak{H}}(z, f(z))$는 축까지의 거리와 함께 얼마든지 커진다.
- $f = \operatorname{Ref}_L$이면 [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]]의 (3)에 의해 $L$이 허수축이라고 해도 된다. [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (6)에 의해
  $$
  d_{\mathfrak{H}}(z, -\overline{z}) = 2\operatorname{arsinh}\frac{|\operatorname{Re} z|}{\operatorname{Im} z}
  $$
  이고 이것도 위로 유계가 아니다.

**(2)** [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]]의 (3)에 의해 $g^{-1} \circ f \in \operatorname{Isom}(\mathfrak{H})$이고 $d_{\mathfrak{H}}(z, g^{-1}(f(z))) = d_{\mathfrak{H}}(g(z), f(z))$이다. (1)에 의해 $g^{-1} \circ f$는 항등함수이다.

**(3)** $\mathbb{C}$에서 $z$를 $z + 1$로 보내는 함수는 유클리드 거리를 보존하고 모든 점을 거리 $1$만큼 옮기지만 항등함수가 아니다.
:::

:::exercise[이동 길이가 같은 두 쌍곡형의 합성]
$f(z) = 4z$라 하고, $0$ 이상인 정수 $n$에 대하여
$$
\begin{aligned}
X &= \begin{pmatrix} 5/4 & 3/4 \\ 3/4 & 5/4 \end{pmatrix}, \\
T_n &= \begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}
\end{aligned}
$$
로 두고 $g_n = h_{T_nXT_n^{-1}}$이라 하자.

1. $g_n$이 쌍곡형이고 이동 길이가 $f$와 같은 $2\ln 2$이며 축이 $|z - n| = 1$임을 보여라.
2. $f \circ g_n$이 쌍곡형임을 보이고 그 이동 길이 $l_n$에 대하여 $2\cosh\dfrac{l_n}{2} = \dfrac{25 + 9n}{8}$임을 보여라.
3. 두 쌍곡형의 합성의 이동 길이는 두 이동 길이로 정해지는 어떤 수 이하라고 말할 수 있는가?
4. 이동 길이가 $f$와 같은 쌍곡형 $k$ 가운데 $f \circ k$가 포물형인 것을 하나 찾아라.
:::

:::solution
**(1)** $\det X = \tfrac{25 - 9}{16} = 1$이고 $\operatorname{tr} X = \tfrac{5}{2}$이므로 $h_X$는 쌍곡형이다. [[axis-and-translation-length|쌍곡형 등거리사상의 축과 이동 길이]]의 (1)에 의해 이동 길이 $l$은 $\cosh\tfrac{l}{2} = \tfrac{5}{4}$, 곧 $l = 2\ln 2$이다. $f$의 이동 길이도 같은 (1)에 의해 $2\ln 2$이다. $h_X$가 고정하는 이상점은 $\tfrac{3}{4}z^2 = \tfrac{3}{4}$에서 $\jmath(1)$, $\jmath(-1)$이므로 축은 $|z| = 1$이다. $h_{T_n}(z) = z + n$이고 $g_n = h_{T_n} \circ h_X \circ h_{T_n}^{-1}$이므로, 같은 항목의 (6)에 의해 $g_n$은 이동 길이가 $2\ln 2$이고 축이 $|z - n| = 1$인 쌍곡형이다.

**(2)** 곱을 계산하면
$$
\begin{aligned}
&T_nXT_n^{-1} \\
&\quad = \frac{1}{4}\begin{pmatrix} 5 + 3n & 3 - 3n^2 \\ 3 & 5 - 3n \end{pmatrix}
\end{aligned}
$$
이다. $f$는 $\begin{pmatrix} 2 & 0 \\ 0 & 1/2 \end{pmatrix}$이 주므로 $f \circ g_n$을 주는 행렬의 대각합은
$$
\frac{5 + 3n}{2} + \frac{5 - 3n}{8} = \frac{25 + 9n}{8}
$$
이다. 이 값은 $2$보다 크므로 $f \circ g_n$은 쌍곡형이고, 축과 이동 길이의 (1)에 의해 $2\cosh\tfrac{l_n}{2} = \tfrac{25 + 9n}{8}$이다.

**(3)** 말할 수 없다. $f$와 $g_n$의 이동 길이는 $n$이 무엇이든 $2\ln 2$인데, (2)에 의해 $\cosh\tfrac{l_n}{2}$는 $n$과 함께 얼마든지 커지므로 $l_n$도 그렇다.

**(4)** $k(z) = \tfrac{1}{4}(z + 1)$로 두자. $f(k(z)) = z + 1$은 포물형이다. $k$는 행렬식이 $1$인 $\begin{pmatrix} 1/2 & 1/2 \\ 0 & 2 \end{pmatrix}$가 주고 대각합이 $\tfrac{5}{2}$이므로 이동 길이가 $2\ln 2$인 쌍곡형이다. 이동 길이만으로는 합성의 종류도 정해지지 않는다.
:::
