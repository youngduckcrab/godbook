---
written_by: Claude
status: reviewed
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "15 Geodesics, A Definition, Exercise 15.5, p.124, geodesics-new.tex:63–67"
    note: "문제 '평면과 법벡터가 함께 주는 측지 곡률 0'은 출처 Exercise 15.5 와 발상이 겹친다. 출처는 평면에 대해 거울대칭인 곡면과 그 평면이 만나는 곡선이 측지선임을 보이게 하고, 이 문제는 거울대칭 대신 '곡선이 평면에 놓이고 단위 법벡터가 그 평면에 평행하다'는 조건에서 측지 곡률이 0 임을 보이게 한다."
  - ref: petrunin-curves-and-surfaces
    loc: "10 Curvatures, B Principal curvatures, Exercise 10.1, p.93, surfaces-curvature.tex:120–124"
    note: "문제 '포물면의 대각선 위의 로드리그 판정'의 곡선은 포물면을 그 거울대칭면 y₁ = y₂ 로 자른 곡선이고, 출처 Exercise 10.1 은 거울대칭면과 곡면이 만나는 곡선이 곡률선임을 보이게 한다. 이 문제는 같은 결론을 로드리그 판정으로 직접 계산해 얻는다."
added: 2026-12-20
---

아래에서 $\mathbf{y} : \mathbb{R}^2 \to \mathbb{R}^3$은 $h(p) = p_1^2 + p_2^2$의 그래프 매개화, 곧 $\mathbf{y}(p) = (p_1,\ p_2,\ p_1^2 + p_2^2)$인 포물면이다([[examples-of-gauss-curvature|가우스 곡률의 예]]의 (2)의 것). $h$는 다항함수이므로 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (1)에 의해 $\mathbf{y}$는 모든 $k$에서 $k$번 연속미분가능한 정칙 매개 곡면이고, 같은 번호와 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (5)의 (i)에 의해
$$
\begin{aligned}
\partial_1 \mathbf{y}(p) &= (1,\ 0,\ 2p_1), \\
\partial_2 \mathbf{y}(p) &= (0,\ 1,\ 2p_2), \\
\nu_{\mathbf{y}}(p) &= \frac{(-2p_1,\ -2p_2,\ 1)}{\sqrt{1 + 4p_1^2 + 4p_2^2}}
\end{aligned}
$$
이다. 이 파일의 문제들은 이 사실을 따로 밝히지 않고 쓴다.

:::exercise[포물면 위의 평행한 포물선]
$c(t) = (t, 1)$로 정한 곡선 $c : \mathbb{R} \to \mathbb{R}^2$와 $\gamma = \mathbf{y} \circ c$를 생각한다. $m(t) = \sqrt{5 + 4t^2}$로 둔다.

1. 모든 $t$에서 법곡률과 측지 곡률이
   $$
   \begin{aligned}
   \kappa_{\mathrm{n}}^{\mathbf{y}}[c](t) &= \frac{2}{(1 + 4t^2)\,m(t)}, \\
   \kappa_{\mathrm{g}}^{\mathbf{y}}[c](t) &= \frac{4}{(1 + 4t^2)^{3/2}\,m(t)}
   \end{aligned}
   $$
   임을 보여라.
2. $\gamma$의 곡률 $\kappa_\gamma(t)$를 외적으로 구하고, $\kappa_\gamma(t)^2 = \kappa_{\mathrm{g}}^2 + \kappa_{\mathrm{n}}^2$이 성립함을 직접 확인하라.
:::

:::solution
**1.** $c$는 성분이 다항함수인 정칙 곡선이고 $\gamma(t) = (t,\ 1,\ t^2 + 1)$이므로
$$
\begin{aligned}
\gamma'(t) &= (1,\ 0,\ 2t), \\
\gamma''(t) &= (0,\ 0,\ 2), \\
\lVert \gamma'(t) \rVert^2 &= 1 + 4t^2
\end{aligned}
$$
이다. $c(t) = (t, 1)$에서 $\nu_{\mathbf{y}}(c(t)) = m(t)^{-1}(-2t,\ -2,\ 1)$이므로, [[normal-and-geodesic-curvature|법곡률과 측지 곡률]]의 정의에 의해
$$
\begin{aligned}
\kappa_{\mathrm{n}}^{\mathbf{y}}[c](t) &= \frac{\langle (0, 0, 2),\ \nu_{\mathbf{y}}(c(t)) \rangle}{1 + 4t^2} \\
&= \frac{2}{(1 + 4t^2)\,m(t)}
\end{aligned}
$$
이다. 측지 곡률은 같은 항목의 (4)로 구한다. 행렬 $[\nu_{\mathbf{y}}(c(t)) \;\; \gamma'(t) \;\; \gamma''(t)]$의 셋째 열은 $(0, 0, 2)$이므로 셋째 열로 전개하면
$$
\begin{aligned}
&\det\,[\nu_{\mathbf{y}}(c(t)) \;\; \gamma'(t) \;\; \gamma''(t)] \\
&\quad = 2 \cdot \frac{1}{m(t)} \det \begin{pmatrix} -2t & 1 \\ -2 & 0 \end{pmatrix} \\
&\quad = \frac{4}{m(t)}
\end{aligned}
$$
이고, 이것을 $\lVert \gamma'(t) \rVert^3 = (1 + 4t^2)^{3/2}$로 나누면 측지 곡률의 식이 나온다.

**2.** $\gamma'(t) \times \gamma''(t) = (0 \cdot 2 - 2t \cdot 0,\ 2t \cdot 0 - 1 \cdot 2,\ 0) = (0,\ -2,\ 0)$이므로 [[torsion-of-a-curve|열률]]의 (2)에 의해
$$
\kappa_\gamma(t) = \frac{2}{(1 + 4t^2)^{3/2}}
$$
이다. 한편 1의 두 값에서
$$
\begin{aligned}
&\kappa_{\mathrm{g}}^2 + \kappa_{\mathrm{n}}^2 \\
&\quad = \frac{16 + 4(1 + 4t^2)}{(1 + 4t^2)^3\,m(t)^2} \\
&\quad = \frac{4(5 + 4t^2)}{(1 + 4t^2)^3\,(5 + 4t^2)} \\
&\quad = \frac{4}{(1 + 4t^2)^3}
\end{aligned}
$$
이고 이것은 $\kappa_\gamma(t)^2$이다. [[normal-and-geodesic-curvature|법곡률과 측지 곡률]]의 (3)과 맞는다. $t = 0$에서 두 곡률은 $2/\sqrt{5}$와 $4/\sqrt{5}$이고 곡률은 $2$이다.
:::

:::exercise[포물면의 점 (1, 0) 에서 대각 방향의 법곡률]
$p = (1, 0)$이고 $c(t) = (1 + t,\ t)$($t \in \mathbb{R}$)라 하자.

1. $p$에서의 $E$, $F$, $G$, $L$, $M$, $N$을 구하고, $\kappa_{\mathrm{n}}^{\mathbf{y}}[c](0) = 2/(3\sqrt{5})$임을 보여라.
2. $p$에서의 주곡률 $k_{\mathbf{y},1}(p)$, $k_{\mathbf{y},2}(p)$와 각각에 속하는 주방향을 구하라.
3. 2의 주방향으로 법곡률의 오일러 공식을 써서 1의 값을 다시 얻고, $K_{\mathbf{y}}(p)$와 $H_{\mathbf{y}}(p)$를 구하라.
:::

:::solution
**1.** $\partial_1 \mathbf{y}(p) = (1, 0, 2)$, $\partial_2 \mathbf{y}(p) = (0, 1, 0)$이므로 [[first-fundamental-form|제1 기본 형식]]의 정의에 의해 $E = 5$, $F = 0$, $G = 1$이다. [[second-fundamental-form|제2 기본 형식]]의 (7)의 (i)에서 $s = \sqrt{1 + 4 + 0} = \sqrt{5}$이고 $h$의 헤세 행렬이 대각성분이 $2$, $2$인 대각행렬이므로 $L = N = 2/\sqrt{5}$, $M = 0$이다. $c'(0) = (1, 1)$이므로 [[normal-curvature-and-shape-operator|법곡률은 방향에만 의존한다]]의 (1)의 좌표 꼴에 의해
$$
\begin{aligned}
\kappa_{\mathrm{n}}^{\mathbf{y}}[c](0) &= \frac{L + N}{E + G} \\
&= \frac{4/\sqrt{5}}{6} = \frac{2}{3\sqrt{5}}
\end{aligned}
$$
이다.

**2.** $F = M = 0$이므로 [[lines-of-curvature-and-asymptotic-directions|곡률선과 점근 방향]]의 (6)의 (i)에 의해 $5^{-1/2}\partial_1 \mathbf{y}(p)$는 $L/E = 2/(5\sqrt{5})$에, $\partial_2 \mathbf{y}(p)$는 $N/G = 2/\sqrt{5}$에 속하는 주방향이다. $2/(5\sqrt{5}) < 2/\sqrt{5}$이므로 [[principal-curvatures|주곡률과 주방향]]의 (1)에 의해
$$
\begin{aligned}
k_{\mathbf{y},1}(p) &= \frac{2}{5\sqrt{5}}, \\
k_{\mathbf{y},2}(p) &= \frac{2}{\sqrt{5}}
\end{aligned}
$$
이고, $b_1 = 5^{-1/2}(1, 0, 2)$와 $b_2 = (0, 1, 0)$이 각각에 속하는 주방향이다. 둘은 수직인 단위벡터이다.

**3.** $\gamma = \mathbf{y} \circ c$로 두면 $\gamma'(0) = \partial_1 \mathbf{y}(p) + \partial_2 \mathbf{y}(p) = (1, 1, 2)$이고 $\mathbf{t}_\gamma(0) = 6^{-1/2}(1, 1, 2)$이다. $\langle \mathbf{t}_\gamma(0), b_1 \rangle = 5/\sqrt{30}$, $\langle \mathbf{t}_\gamma(0), b_2 \rangle = 1/\sqrt{6}$이고 두 수의 제곱의 합은 $5/6 + 1/6 = 1$이다. [[euler-formula-for-normal-curvature|법곡률의 오일러 공식]]의 (1)에 의해 $\mathbf{t}_\gamma(0) = \cos\theta\, b_1 + \sin\theta\, b_2$인 실수 $\theta$가 있고, 위의 내적에서 $\cos^2\theta = 5/6$, $\sin^2\theta = 1/6$이다. 같은 항목의 (2)에 의해
$$
\begin{aligned}
\kappa_{\mathrm{n}}^{\mathbf{y}}[c](0) &= \frac{2}{5\sqrt{5}} \cdot \frac{5}{6} + \frac{2}{\sqrt{5}} \cdot \frac{1}{6} \\
&= \frac{4}{6\sqrt{5}} = \frac{2}{3\sqrt{5}}
\end{aligned}
$$
이고 1의 값과 같다. [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (1)에 의해
$$
\begin{aligned}
K_{\mathbf{y}}(p) &= \frac{2}{5\sqrt{5}} \cdot \frac{2}{\sqrt{5}} = \frac{4}{25}, \\
H_{\mathbf{y}}(p) &= \frac{1}{2}\Bigl(\frac{2}{5\sqrt{5}} + \frac{10}{5\sqrt{5}}\Bigr) = \frac{6}{5\sqrt{5}}
\end{aligned}
$$
이다. [[examples-of-gauss-curvature|가우스 곡률의 예]]의 (2)에 $\rho = 1$을 넣은 $4/25$, $2 \cdot 3/5^{3/2}$과 같다.
:::

:::exercise[평면과 법벡터가 함께 주는 측지 곡률 0]
$U$가 $\mathbb{R}^2$의 열린집합이고 $\mathbf{x} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 정칙 매개 곡면이며, $J$가 구간이고 $c : J \to \mathbb{R}^2$가 값이 모두 $U$에 있는 $2$번 연속미분가능한 정칙 곡선이라 하자. $\gamma = \mathbf{x} \circ c$로 둔다. $a \in \mathbb{R}^3$과 $\lVert m \rVert = 1$인 $m \in \mathbb{R}^3$이 있어 모든 $t \in J$에서
$$
\begin{aligned}
\langle \gamma(t) - a,\ m \rangle &= 0, \\
\langle \nu_{\mathbf{x}}(c(t)),\ m \rangle &= 0
\end{aligned}
$$
이라 하자. 곧 $\gamma$는 $m$에 수직인 평면에 놓이고, 단위 법벡터는 그 평면에 평행하다.

1. 모든 $t \in J$에서 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t) = 0$임을 보여라.
2. 포물면 $\mathbf{y}$와 $c(t) = (t, 0)$($t \in \mathbb{R}$)이 이 가정을 만족함을 보이고, $\kappa_{\mathrm{n}}^{\mathbf{y}}[c](t)$를 구하라.
:::

:::solution
**1.** $\langle \gamma(t) - a, m \rangle$은 $\gamma$의 성분의 일차결합에 상수를 더한 것이므로, 모든 $t$에서 $0$인 이 함수를 두 번 미분하면 $\langle \gamma'(t), m \rangle = 0$이고 $\langle \gamma''(t), m \rangle = 0$이다. $t \in J$를 고정하고 $u = \mathbf{t}_\gamma(t)$, $w = \nu_{\mathbf{x}}(c(t))$로 두자. [[darboux-frame|다르부 틀]]의 (1)에 의해 $u$, $w \times u$, $w$는 정규직교 기저이고
$$
\begin{aligned}
m ={}& \langle m, u \rangle\,u + \langle m, w \times u \rangle\,(w \times u) \\
&+ \langle m, w \rangle\,w
\end{aligned}
$$
이다. 가정과 위의 식에서 $\langle m, u \rangle = \lVert \gamma'(t) \rVert^{-1}\langle m, \gamma'(t) \rangle = 0$이고 $\langle m, w \rangle = 0$이므로 $m = \langle m, w \times u \rangle\,(w \times u)$이다. 양변의 노름을 비교하면 $|\langle m, w \times u \rangle| = 1$이므로 $w \times u = \varepsilon m$인 $\varepsilon \in \{1, -1\}$이 있다($\varepsilon$은 $t$마다 다를 수 있다). 따라서
$$
\begin{aligned}
\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t) &= \frac{\langle \gamma''(t),\ w \times u \rangle}{\lVert \gamma'(t) \rVert^2} \\
&= \frac{\varepsilon\,\langle \gamma''(t),\ m \rangle}{\lVert \gamma'(t) \rVert^2} = 0
\end{aligned}
$$
이다.

**2.** $\gamma(t) = \mathbf{y}(t, 0) = (t,\ 0,\ t^2)$이고 $\nu_{\mathbf{y}}(t, 0) = (1 + 4t^2)^{-1/2}(-2t,\ 0,\ 1)$이므로, $a = 0_{\mathbb{R}^3}$, $m = (0, 1, 0)$으로 두면 두 내적이 모두 $0$이다. 1에 의해 측지 곡률은 늘 $0$이다. $\gamma'(t) = (1, 0, 2t)$, $\gamma''(t) = (0, 0, 2)$이므로
$$
\begin{aligned}
\kappa_{\mathrm{n}}^{\mathbf{y}}[c](t) &= \frac{2\,(1 + 4t^2)^{-1/2}}{1 + 4t^2} \\
&= \frac{2}{(1 + 4t^2)^{3/2}}
\end{aligned}
$$
이다. [[normal-and-geodesic-curvature|법곡률과 측지 곡률]]의 (3)에 의해 이것의 절댓값이 $\gamma$의 곡률이다.
:::

:::exercise[포물면의 대각선 위의 로드리그 판정]
$c(t) = (t, t)$($t \in \mathbb{R}$)이고 $\gamma = \mathbf{y} \circ c$라 하자.

1. 모든 $t$에서 $(\nu_{\mathbf{y}} \circ c)'(t) = -2(1 + 8t^2)^{-3/2}\,\gamma'(t)$임을 보이고, $c$가 $\mathbf{y}$의 곡률선임을 보여라.
2. 1의 수 $\lambda(t) = 2(1 + 8t^2)^{-3/2}$가 $\kappa_{\mathrm{n}}^{\mathbf{y}}[c](t)$와 같음을 정의로 확인하라.
3. $t \ne 0$이면 $\lambda(t) = k_{\mathbf{y},1}(c(t)) < k_{\mathbf{y},2}(c(t))$이고, $t = 0$이면 두 주곡률이 모두 $\lambda(0) = 2$임을 보여라.
:::

:::solution
**1.** $w(t) = (1 + 8t^2)^{-1/2}$로 두면 $\nu_{\mathbf{y}}(c(t)) = w(t)\,(-2t,\ -2t,\ 1)$이고 $w'(t) = -8t\,(1 + 8t^2)^{-3/2}$이다. 곱의 법칙으로
$$
\begin{aligned}
&(\nu_{\mathbf{y}} \circ c)'(t) \\
&= w'(t)(-2t, -2t, 1) \\
&\qquad + w(t)(-2, -2, 0) \\
&= (1 + 8t^2)^{-3/2}\bigl(-8t(-2t, -2t, 1) \\
&\qquad + (1 + 8t^2)(-2, -2, 0)\bigr) \\
&= (1 + 8t^2)^{-3/2}(-2,\ -2,\ -8t)
\end{aligned}
$$
이고, $\gamma'(t) = (1, 1, 4t)$이므로 이것은 $-2(1 + 8t^2)^{-3/2}\gamma'(t)$이다. [[lines-of-curvature-and-asymptotic-directions|곡률선과 점근 방향]]의 (3)에 의해 $c$는 곡률선이다.

**2.** $\gamma''(t) = (0, 0, 4)$, $\lVert \gamma'(t) \rVert^2 = 2 + 16t^2 = 2(1 + 8t^2)$이므로
$$
\begin{aligned}
\kappa_{\mathrm{n}}^{\mathbf{y}}[c](t) &= \frac{4\,w(t)}{2(1 + 8t^2)} \\
&= \frac{2}{(1 + 8t^2)^{3/2}} = \lambda(t)
\end{aligned}
$$
이다. [[lines-of-curvature-and-asymptotic-directions|곡률선과 점근 방향]]의 (3)의 마지막 문장과 맞는다.

**3.** 같은 항목의 (3)에 의해 $\lambda(t)$는 $c(t)$에서의 주곡률 가운데 하나이다. $\rho^2 = \lVert c(t) \rVert^2 = 2t^2$이므로 [[examples-of-gauss-curvature|가우스 곡률의 예]]의 (2)에 의해 $K_{\mathbf{y}}(c(t)) = 4(1 + 8t^2)^{-2}$이다. [[principal-curvatures|주곡률과 주방향]]의 (2)와 [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (1)에 의해 두 주곡률의 곱이 $K_{\mathbf{y}}(c(t))$이고 $\lambda(t) > 0$이므로, 다른 주곡률은
$$
\begin{aligned}
\frac{K_{\mathbf{y}}(c(t))}{\lambda(t)} &= \frac{4(1 + 8t^2)^{3/2}}{2(1 + 8t^2)^2} \\
&= \frac{2}{(1 + 8t^2)^{1/2}}
\end{aligned}
$$
이다. $t \ne 0$이면 $1 + 8t^2 > 1$이므로 $\lambda(t) < 2(1 + 8t^2)^{-1/2}$이고, 따라서 $\lambda(t)$가 작은 쪽 $k_{\mathbf{y},1}(c(t))$이다. $t = 0$이면 두 값이 모두 $2$이다. 원점은 포물면의 하나뿐인 배꼽점이다(같은 예의 (2)).
:::

:::exercise[원숭이 안장의 두 점에서 점근 방향]
$\mathbf{z} : \mathbb{R}^2 \to \mathbb{R}^3$을 $g(p) = p_1^3 - 3p_1p_2^2$의 그래프 매개화, 곧 [[examples-of-gauss-curvature|가우스 곡률의 예]]의 (3)의 원숭이 안장이라 하자(그 항목은 이것을 $\mathbf{y}$라 부르지만 이 문제에서는 포물면과 구별해 $\mathbf{z}$라 쓴다).

1. $p = (1, 0)$에서 점근 방향을 모두 구하고, 서로 다른 두 직선을 이루는 점근 방향 사이의 각의 코사인이 $9/11$임을 보여라.
2. 1의 점에서 주곡률을 구하고, [[lines-of-curvature-and-asymptotic-directions|곡률선과 점근 방향]]의 (2)의 (ii)의 $\langle a_+, a_- \rangle = 2H_{\mathbf{z}}(p)/(k_2 - k_1)$을 확인하라.
3. $q = (0, 1)$에서 두 점근 방향이 서로 수직임을 보이고, 이것으로 $H_{\mathbf{z}}(q) = 0$임을 보여라.
:::

:::solution
$g$의 편도함수는 $\partial_1 g = 3p_1^2 - 3p_2^2$, $\partial_2 g = -6p_1p_2$, $\partial_1\partial_1 g = 6p_1$, $\partial_2\partial_1 g = -6p_2$, $\partial_2\partial_2 g = -6p_1$이다.

**1.** $p = (1, 0)$에서 $\partial_1 \mathbf{z}(p) = (1, 0, 3)$, $\partial_2 \mathbf{z}(p) = (0, 1, 0)$이고, [[second-fundamental-form|제2 기본 형식]]의 (7)의 (i)에서 $s = \sqrt{10}$, 헤세 행렬은 대각성분이 $6$, $-6$인 대각행렬이므로 $L = 6/\sqrt{10}$, $M = 0$, $N = -6/\sqrt{10}$이다. [[lines-of-curvature-and-asymptotic-directions|곡률선과 점근 방향]]의 (1)의 (i)에 의해 $h \ne 0_{\mathbb{R}^2}$에서 $D\mathbf{z}(p)h$가 점근 방향인 것은 정확히 $6(h_1^2 - h_2^2)/\sqrt{10} = 0$, 곧 $h_2 = \pm h_1$일 때이다. 따라서 점근 방향은 정확히 $0$이 아닌 실수 $a$에 대한
$$
\begin{aligned}
&a\,(1,\ 1,\ 3), \\
&a\,(1,\ -1,\ 3)
\end{aligned}
$$
이다. $\langle (1, 1, 3), (1, -1, 3) \rangle = 9$이고 두 벡터의 길이가 모두 $\sqrt{11}$이므로 사이의 각의 코사인은 $9/11$이다. 두 점근 방향은 수직이 아니다.

**2.** $E = 10$, $F = 0$, $G = 1$, $M = 0$이므로 같은 항목의 (6)의 (i)에 의해 $\partial_2 \mathbf{z}(p)$는 $N/G = -6/\sqrt{10}$에, $10^{-1/2}\partial_1 \mathbf{z}(p)$는 $L/E = 6/(10\sqrt{10})$에 속하는 주방향이다. [[principal-curvatures|주곡률과 주방향]]의 (1)에 의해 $k_1 = -6/\sqrt{10}$, $k_2 = 6/(10\sqrt{10})$이고, $b_1 = (0, 1, 0)$, $b_2 = 10^{-1/2}(1, 0, 3)$이다. 그러면 $k_2 - k_1 = 66/(10\sqrt{10})$이고
$$
\begin{aligned}
\alpha &= \sqrt{\frac{k_2}{k_2 - k_1}} = \frac{1}{\sqrt{11}}, \\
\beta &= \sqrt{\frac{-k_1}{k_2 - k_1}} = \sqrt{\frac{10}{11}}
\end{aligned}
$$
이므로 $a_+ = \alpha b_1 + \beta b_2 = 11^{-1/2}(1, 1, 3)$, $a_- = \alpha b_1 - \beta b_2 = 11^{-1/2}(-1, 1, -3)$이고 $\langle a_+, a_- \rangle = -9/11$이다. 한편
$$
\begin{aligned}
2H_{\mathbf{z}}(p) &= k_1 + k_2 = \frac{-60 + 6}{10\sqrt{10}}, \\
\frac{2H_{\mathbf{z}}(p)}{k_2 - k_1} &= \frac{-54}{66} = -\frac{9}{11}
\end{aligned}
$$
이므로 두 값이 같다. 1의 두 직선은 $a_+$와 $-a_-$가 주는 직선이다. 또 $K_{\mathbf{z}}(p) = k_1k_2 = -36/100 = -9/25$이고, [[examples-of-gauss-curvature|가우스 곡률의 예]]의 (3)에 $\rho = 1$을 넣은 $-36/10^2$과 같다.

**3.** $q = (0, 1)$에서 $\partial_1 \mathbf{z}(q) = (1, 0, -3)$, $\partial_2 \mathbf{z}(q) = (0, 1, 0)$이고 헤세 행렬은 대각성분이 $0$, 비대각성분이 $-6$이므로 $L = N = 0$, $M = -6/\sqrt{10}$이다. (1)의 (i)의 조건은 $2Mh_1h_2 = 0$, 곧 $h_1 = 0$이거나 $h_2 = 0$이므로 $\partial_1 \mathbf{z}(q)$와 $\partial_2 \mathbf{z}(q)$가 점근 방향이고, $\langle (1, 0, -3), (0, 1, 0) \rangle = 0$이다. [[sum-of-normal-curvatures|수직인 두 방향의 법곡률의 합]]의 (3)의 (ii)에 의해 $H_{\mathbf{z}}(q) = 0$이다. [[examples-of-gauss-curvature|가우스 곡률의 예]]의 (1)의 평균 곡률 공식에 $a = \partial_1\partial_1 g(q) = 0$, $c = \partial_2\partial_2 g(q) = 0$, $h_2 = \partial_2 g(q) = 0$을 넣어도 $0$이 나온다. $K_{\mathbf{z}}(q) = -9/25 < 0$이므로 $q$는 평면점이 아니다.
:::

:::exercise[평면에 놓였지만 법벡터가 기운 포물선]
'포물면 위의 평행한 포물선' 문제의 곡선 $c(t) = (t, 1)$과 $\gamma = \mathbf{y} \circ c$를 다시 본다. $\gamma$는 평면 $\{y \in \mathbb{R}^3 : y_2 = 1\}$에 놓인다.

1. '평면과 법벡터가 함께 주는 측지 곡률 0' 문제의 둘째 가정 $\langle \nu_{\mathbf{y}}(c(t)), m \rangle = 0$이 어떤 $t$에서도 성립하지 않고, 측지 곡률이 어떤 $t$에서도 $0$이 아님을 보여라. 곧 그 문제에서 둘째 가정을 뺄 수 없다.
2. $(\nu_{\mathbf{y}} \circ c)'(1)$이 $\gamma'(1)$의 실수배가 아님을 보이고, $c$가 $\mathbf{y}$의 곡률선이 아님을 보여라.
:::

:::solution
**1.** $\gamma(t) = (t, 1, t^2 + 1)$이므로 $a = (0, 1, 0)$, $m = (0, 1, 0)$으로 두면 $\langle \gamma(t) - a, m \rangle = 0$이다. 평면 $y_2 = 1$의 단위 법벡터는 $\pm m$뿐이다. $\nu_{\mathbf{y}}(c(t)) = (5 + 4t^2)^{-1/2}(-2t, -2, 1)$이므로
$$
\langle \nu_{\mathbf{y}}(c(t)),\ m \rangle = \frac{-2}{\sqrt{5 + 4t^2}} \ne 0
$$
이다. 측지 곡률은 [[normal-and-geodesic-curvature|법곡률과 측지 곡률]]의 (4)로 구한다. 셋째 열 $\gamma''(t) = (0, 0, 2)$로 전개하면
$$
\begin{aligned}
&\det\,[\nu_{\mathbf{y}}(c(t)) \;\; \gamma'(t) \;\; \gamma''(t)] \\
&\quad = \frac{2}{\sqrt{5 + 4t^2}} \det \begin{pmatrix} -2t & 1 \\ -2 & 0 \end{pmatrix} \\
&\quad = \frac{4}{\sqrt{5 + 4t^2}}
\end{aligned}
$$
이고, 이것이 $\kappa_{\mathrm{g}}^{\mathbf{y}}[c](t)\,\lVert \gamma'(t) \rVert^3$이므로 측지 곡률은 늘 양수이다.

**2.** $w(t) = (5 + 4t^2)^{-1/2}$로 두면 $w(1) = 1/3$이고 $w'(t) = -4t(5 + 4t^2)^{-3/2}$에서 $w'(1) = -4/27$이다. 곱의 법칙으로
$$
\begin{aligned}
(\nu_{\mathbf{y}} \circ c)'(1) &= w'(1)(-2, -2, 1) \\
&\qquad + w(1)(-2, 0, 0) \\
&= \Bigl(-\frac{10}{27},\ \frac{8}{27},\ -\frac{4}{27}\Bigr)
\end{aligned}
$$
이다. $\gamma'(1) = (1, 0, 2)$의 실수배는 둘째 성분이 $0$인데 이 벡터의 둘째 성분은 $8/27$이므로 실수배가 아니다. [[lines-of-curvature-and-asymptotic-directions|곡률선과 점근 방향]]의 (3)에 의해 곡률선이라면 $t = 1$에서도 $(\nu_{\mathbf{y}} \circ c)'(1) = -\lambda\,\gamma'(1)$인 실수 $\lambda$가 있어야 하므로 $c$는 곡률선이 아니다.
:::
