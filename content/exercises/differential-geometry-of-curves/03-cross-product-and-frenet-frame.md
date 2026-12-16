---
written_by: Claude
status: reviewed
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "3 Curvature, B Curvature, Exercise 3.3, p.29, curve-curvature-new.tex:42–49; Semisolutions 3.3, p.188, sol-new.tex:403–405"
    note: "문제 '늘이고 줄인 곡선의 열률'은 출처 Exercise 3.3(양수 λ 로 늘인 곡선 λ·γ 의 곡률은 γ 의 곡률을 λ 로 나눈 것)과 같은 발상을 열률에 쓴 것이다. 출처는 곡률만 다루고 λ > 0 이며, 풀이 힌트는 단위 속력 매개화 α(t) = γ_λ(t/λ) 와 연쇄 법칙을 쓰라고 한다. 이 문제는 λ ≠ 0 의 열률을 행렬식의 식으로 구하며, λ < 0 이면 부호가 바뀐다."
added: 2026-12-16
---

:::exercise[외적을 두 번 하기]
$x$, $y$, $z \in \mathbb{R}^3$이라 하자.

1. $x \times (y \times z) = \langle x, z \rangle\,y - \langle x, y \rangle\,z$임을 보여라.
2. $x \times (y \times z) + y \times (z \times x) + z \times (x \times y) = 0$임을 보여라.
3. $\lVert x \rVert = 1$이고 $\langle x, y \rangle = 0$이면 $x \times (x \times y) = -y$임을 보여라. 이것을 $\gamma$의 프레네 틀에 쓰면 $\mathbf{t}_\gamma \times (\mathbf{t}_\gamma \times \mathbf{n}_\gamma)$는 무엇인가?
:::

:::solution
**1.** $w = y \times z$로 두고 $(j, p, q)$가 $(1, 2, 3)$, $(2, 3, 1)$, $(3, 1, 2)$ 가운데 하나라 하자. 그러면 $(q, j, p)$와 $(p, q, j)$도 이 세 순서쌍 가운데 하나이므로, [[cross-product|외적]]의 정의에서
$$
\begin{aligned}
w_q &= y_j z_p - y_p z_j, \\
w_p &= y_q z_j - y_j z_q
\end{aligned}
$$
이다. 따라서 $x \times w$의 $j$번째 성분은
$$
\begin{aligned}
&x_p w_q - x_q w_p \\
&= x_p(y_j z_p - y_p z_j) \\
&\quad - x_q(y_q z_j - y_j z_q) \\
&= y_j(x_p z_p + x_q z_q) \\
&\quad - z_j(x_p y_p + x_q y_q)
\end{aligned}
$$
이다. [[standard-inner-product|ℝⁿ 의 표준내적]]의 정의에 의해 $x_p z_p + x_q z_q = \langle x, z \rangle - x_j z_j$이고 $x_p y_p + x_q y_q = \langle x, y \rangle - x_j y_j$이므로, 이 값은
$$
\begin{aligned}
&y_j\langle x, z \rangle - y_j x_j z_j - z_j\langle x, y \rangle + z_j x_j y_j \\
&= \langle x, z \rangle\,y_j - \langle x, y \rangle\,z_j
\end{aligned}
$$
이다. $j$가 $1$, $2$, $3$ 모두에서 이렇게 되므로 등식이 성립한다.

**2.** 1을 세 항에 쓰면
$$
\begin{aligned}
x \times (y \times z) &= \langle x, z \rangle y - \langle x, y \rangle z, \\
y \times (z \times x) &= \langle y, x \rangle z - \langle y, z \rangle x, \\
z \times (x \times y) &= \langle z, y \rangle x - \langle z, x \rangle y
\end{aligned}
$$
이다. 표준내적은 대칭이므로([[standard-inner-product|ℝⁿ 의 표준내적]]의 (1)) 세 식을 더하면 $y$, $z$, $x$의 계수가 모두 $0$이 되어 합은 $0$이다.

**3.** 1에서 $y$ 자리에 $x$, $z$ 자리에 $y$를 넣으면 $x \times (x \times y) = \langle x, y \rangle x - \langle x, x \rangle y = 0 - 1 \cdot y = -y$이다([[norm-in-inner-product-space|내적공간의 노름]]의 (2)에 의해 $\langle x, x \rangle = \lVert x \rVert^2 = 1$).

[[frenet-frame|프레네 틀]]의 (1)에 의해 $\mathbf{t}_\gamma(t)$는 단위벡터이고 $\mathbf{n}_\gamma(t)$와 수직이므로 $\mathbf{t}_\gamma \times (\mathbf{t}_\gamma \times \mathbf{n}_\gamma) = -\mathbf{n}_\gamma$이다. 같은 항목의 (1)의 표로 계산해도 $\mathbf{t}_\gamma \times \mathbf{b}_\gamma = -\mathbf{n}_\gamma$로 같다. 한편 $(\mathbf{t}_\gamma \times \mathbf{t}_\gamma) \times \mathbf{n}_\gamma = 0$이므로([[cross-product|외적]]의 (1)의 (ii), (iii)), 괄호를 옮기면 값이 바뀐다.
:::

:::exercise[원뿔 위를 도는 곡선]
$t$에서의 값이 $\gamma(t) = \exp(t)\,(\cos t,\ \sin t,\ 1)$인 곡선 $\gamma : \mathbb{R} \to \mathbb{R}^3$을 생각한다. $\gamma$의 상은 원뿔 $\{x : x_1^2 + x_2^2 = x_3^2\}$ 위에 있다.

1. $\gamma$가 $3$번 연속미분가능한 정칙 곡선이고 속력이 $\sqrt{3}\exp(t)$임을 보여라.
2. $\gamma'(t) \times \gamma''(t)$를 구하고 $\kappa_\gamma(t) = \sqrt{2}/(3\exp(t))$임을 보여라.
3. $\tau_\gamma(t) = 1/(3\exp(t))$임을 보여라.
4. $e_3 = (0, 0, 1)$이라 하자. $\langle \mathbf{t}_\gamma(t), e_3 \rangle$와 $\langle \mathbf{b}_\gamma(t), e_3 \rangle$가 $t$에 무관함을 보여라.
:::

:::solution
$E = \exp(t)$, $c = \cos t$, $s = \sin t$로 줄여 쓴다. [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $c^2 + s^2 = 1$이다.

**1.** [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1), (2)와 [[exponential-function|지수함수]]의 (3)에 의해 성분은 모든 $k$에서 $k$번 연속미분가능하다. [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (2)의 (iv)($(u\eta)' = u'\eta + u\eta'$)를 거듭 쓰면
$$
\begin{aligned}
\gamma'(t) &= E\,(c - s,\ s + c,\ 1), \\
\gamma''(t) &= E\,(-2s,\ 2c,\ 1), \\
\gamma'''(t) &= E\,(-2s - 2c,\ 2c - 2s,\ 1)
\end{aligned}
$$
이다. $(c - s)^2 + (s + c)^2 = 2(c^2 + s^2) = 2$이므로 $\lVert \gamma'(t) \rVert^2 = 3E^2$이고, $0 < E$([[exponential-function|지수함수]]의 (1))이므로 [[norm-in-inner-product-space|내적공간의 노름]]의 (2)에 의해 $\lVert \gamma'(t) \rVert = \sqrt{3}E > 0$이다. 따라서 $\gamma$는 정칙 곡선이다.

**2.** [[cross-product|외적]]의 정의에 의해
$$
\begin{aligned}
&\gamma'(t) \times \gamma''(t) \\
&= E^2\bigl((s + c) - 2c,\ -2s - (c - s), \\
&\qquad\ 2c(c - s) + 2s(s + c)\bigr) \\
&= E^2\bigl(s - c,\ -s - c,\ 2\bigr)
\end{aligned}
$$
이다. 그 노름의 제곱은 $E^4\bigl((s - c)^2 + (s + c)^2 + 4\bigr) = 6E^4$이다. [[torsion-of-a-curve|열률]]의 (2)에 의해
$$
\kappa_\gamma(t) = \frac{\sqrt{6}E^2}{(\sqrt{3}E)^3} = \frac{\sqrt{6}}{3\sqrt{3}\,E} = \frac{\sqrt{2}}{3E}
$$
이다. 이 값은 양수이므로 $\gamma$에 열률이 정의된다.

**3.** [[cross-product|외적]]의 (2)에 의해 $\det[\gamma' \; \gamma'' \; \gamma'''] = \langle \gamma' \times \gamma'', \gamma''' \rangle$이고, $t$에서 이 값은
$$
\begin{aligned}
&E^3\bigl((s - c)(-2s - 2c) \\
&\qquad + (-s - c)(2c - 2s) + 2\bigr) \\
&= E^3\bigl(-2(s^2 - c^2) \\
&\qquad + 2(s^2 - c^2) + 2\bigr) = 2E^3
\end{aligned}
$$
이다. [[torsion-of-a-curve|열률]]의 (3)에 의해 $\tau_\gamma(t) = 2E^3/(6E^4) = 1/(3E)$이다.

**4.** $\langle \gamma'(t), e_3 \rangle = E$이므로 $\langle \mathbf{t}_\gamma(t), e_3 \rangle = E/(\sqrt{3}E) = 1/\sqrt{3}$이다. [[torsion-of-a-curve|열률]]의 (3)의 첫째 식과 2에 의해 $\mathbf{b}_\gamma(t) = \tfrac{1}{\sqrt{6}}(s - c,\ -s - c,\ 2)$이므로 $\langle \mathbf{b}_\gamma(t), e_3 \rangle = 2/\sqrt{6} = \sqrt{6}/3$이다. 둘 다 $t$에 무관하다.

곡률과 열률은 둘 다 $\exp(t)$에 반비례하고, 그 비 $\tau_\gamma/\kappa_\gamma = 1/\sqrt{2}$는 상수이다. 4의 단위 접벡터가 한 방향과 이루는 내적이 상수라는 성질과 이 비가 상수라는 성질의 관계는 4단원의 랑크레 정리가 다룬다.
:::

:::exercise[늘이고 줄인 곡선의 열률]
$I$가 구간이고 $\gamma : I \to \mathbb{R}^3$이 $3$번 연속미분가능한 정칙 곡선이며 모든 $t \in I$에서 $0 < \kappa_\gamma(t)$라 하자. $\lambda$가 $0$이 아닌 실수이다.

1. $\lambda\gamma$가 $3$번 연속미분가능한 정칙 곡선이고 곡률이 늘 양수이며, 모든 $t \in I$에서 $\tau_{\lambda\gamma}(t) = \tau_\gamma(t)/\lambda$임을 보여라.
2. $a$가 양수, $b$가 실수일 때 $2\mathfrak{h}_{a,b} = \mathfrak{h}_{2a,2b}$임을 보이고, 나선의 열률로 1을 확인하라.
:::

:::solution
**1.** [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (2)의 (i), (iv)를 거듭 쓰면 $\lambda\gamma$는 $3$번 연속미분가능하고 $j = 1, 2, 3$에서 $(\lambda\gamma)^{(j)} = \lambda\gamma^{(j)}$이다. [[curvature-under-reparametrization-and-rigid-motion|다시 매기기와 강체 운동에서 곡률]]의 (3)에 의해 $\lambda\gamma$는 정칙 곡선이고 $\kappa_{\lambda\gamma} = \kappa_\gamma/|\lambda| > 0$이므로 $\tau_{\lambda\gamma}$가 정의된다.

[[cross-product|외적]]의 (1)의 (i)에 의해 $\lambda\gamma' \times \lambda\gamma'' = \lambda^2(\gamma' \times \gamma'')$이다. 같은 항목의 (2)와 내적의 선형성에 의해
$$
\begin{aligned}
&\det[\lambda\gamma' \; \lambda\gamma'' \; \lambda\gamma'''] \\
&= \langle \lambda^2(\gamma' \times \gamma''),\ \lambda\gamma''' \rangle \\
&= \lambda^3 \det[\gamma' \; \gamma'' \; \gamma''']
\end{aligned}
$$
이고, [[norm-in-inner-product-space|내적공간의 노름]]의 (3)에 의해 $\lVert \lambda^2(\gamma' \times \gamma'') \rVert^2 = \lambda^4\lVert \gamma' \times \gamma'' \rVert^2$이다(값은 모두 $t$에서의 값이다). [[torsion-of-a-curve|열률]]의 (3)의 열률 식에 넣으면
$$
\tau_{\lambda\gamma}(t) = \frac{\lambda^3}{\lambda^4}\,\tau_\gamma(t) = \frac{\tau_\gamma(t)}{\lambda}
$$
이다.

$\lambda < 0$이면 열률의 부호가 바뀐다. $\lambda = -1$이면 $-\gamma$는 직교행렬 부분이 $-I_3$인 강체 운동으로 옮긴 곡선이고 $\det(-I_3) = -1$이므로([[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (5)의 (ii)), 이것은 [[torsion-of-a-curve|열률]]의 (6)과도 맞는다. 곡률은 $|\lambda|$로 나뉘지만 열률은 부호까지 $\lambda$로 나뉜다.

**2.** $2\mathfrak{h}_{a,b}(t) = (2a\cos t,\ 2a\sin t,\ 2bt) = \mathfrak{h}_{2a,2b}(t)$이다. $c = \sqrt{a^2 + b^2}$로 두면 [[examples-of-frenet-frame|프레네 틀의 예]]의 (1)에 의해 $\tau_{\mathfrak{h}_{a,b}} = b/c^2$이고, 같은 (1)을 $2a$, $2b$에 쓰면($\sqrt{4a^2 + 4b^2} = 2c$)
$$
\tau_{\mathfrak{h}_{2a,2b}} = \frac{2b}{4c^2} = \frac{1}{2} \cdot \frac{b}{c^2}
$$
이다. 이것은 1에서 $\lambda = 2$로 둔 $\tau_{\mathfrak{h}_{a,b}}/2$와 같다.
:::

:::exercise[𝐭 와 𝐧 이 펼치는 평면이 늘 한 점을 지나는 곡선]
$I$가 구간이고 $\gamma : I \to \mathbb{R}^3$이 $3$번 연속미분가능한 정칙 곡선이며 모든 $t \in I$에서 $0 < \kappa_\gamma(t)$라 하자. $p \in \mathbb{R}^3$이고, 모든 $t \in I$에서
$$
\langle \gamma(t) - p,\ \mathbf{b}_\gamma(t) \rangle = 0
$$
이라 하자. 곧 각 $t$에서 $\gamma(t)$를 지나고 $\mathbf{t}_\gamma(t)$, $\mathbf{n}_\gamma(t)$가 펼치는 평면이 $p$를 지난다.

1. 모든 $t \in I$에서 $\tau_\gamma(t)\,\langle \gamma(t) - p,\ \mathbf{n}_\gamma(t) \rangle = 0$임을 보여라.
2. 모든 $t \in I$에서 $\tau_\gamma(t) = 0$임을 보이고, $\gamma$의 상이 $p$를 지나는 한 평면 위에 있음을 보여라.
:::

:::solution
$v = \lVert \gamma' \rVert$로 줄여 쓴다. [[frenet-frame|프레네 틀]]의 (3)에 의해 $\mathbf{n}_\gamma$와 $\mathbf{b}_\gamma$는 연속미분가능한 곡선이다.

**1.** $t$에서의 값이 $\langle \gamma(t) - p, \mathbf{b}_\gamma(t) \rangle$인 실함수는 늘 $0$이므로 그 도함수도 늘 $0$이다. [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (2)의 (iv)로 미분하면
$$
0 = \langle \gamma'(t), \mathbf{b}_\gamma(t) \rangle + \langle \gamma(t) - p,\ \mathbf{b}_\gamma'(t) \rangle
$$
이다. [[regular-curve|정칙 곡선과 단위 접벡터]]의 (1)의 (i)과 [[frenet-frame|프레네 틀]]의 (1)(정규직교)에 의해 첫째 항은 $v(t)\langle \mathbf{t}_\gamma(t), \mathbf{b}_\gamma(t) \rangle = 0$이다. [[frenet-serret-formulas|프레네–세레 공식]]의 (1)에 의해 $\mathbf{b}_\gamma'(t) = -v(t)\tau_\gamma(t)\,\mathbf{n}_\gamma(t)$이므로
$$
0 = -v(t)\,\tau_\gamma(t)\,\langle \gamma(t) - p,\ \mathbf{n}_\gamma(t) \rangle
$$
이고, $v(t) > 0$이므로 1이 성립한다.

**2.** 어떤 $t_0 \in I$에서 $\tau_\gamma(t_0) \ne 0$이라 하자. [[torsion-of-a-curve|열률]]의 (4)에 의해 $\tau_\gamma$는 연속이므로, 양수 $\delta$가 있어 구간 $J = \{t \in I : |t - t_0| < \delta\}$의 모든 원소에서 $\tau_\gamma \ne 0$이다($I$가 구간이므로 $J$는 서로 다른 두 원소를 갖는다). 1에 의해 $J$에서 $\langle \gamma - p, \mathbf{n}_\gamma \rangle = 0$이다. 이것을 $J$에서 1과 같이 미분하면, $\langle \gamma', \mathbf{n}_\gamma \rangle = v\langle \mathbf{t}_\gamma, \mathbf{n}_\gamma \rangle = 0$이고 프레네–세레 공식에 의해 $\mathbf{n}_\gamma' = -v\kappa_\gamma\mathbf{t}_\gamma + v\tau_\gamma\mathbf{b}_\gamma$이므로, $J$의 모든 $t$에서
$$
\begin{aligned}
0 &= -v\kappa_\gamma\,\langle \gamma - p, \mathbf{t}_\gamma \rangle \\
&\quad + v\tau_\gamma\,\langle \gamma - p, \mathbf{b}_\gamma \rangle \\
&= -v\kappa_\gamma\,\langle \gamma - p, \mathbf{t}_\gamma \rangle
\end{aligned}
$$
이다. $v\kappa_\gamma > 0$이므로 $J$에서 $\langle \gamma - p, \mathbf{t}_\gamma \rangle = 0$이다. 그러면 $\gamma(t) - p$와 $\mathbf{t}_\gamma(t)$, $\mathbf{n}_\gamma(t)$, $\mathbf{b}_\gamma(t)$의 내적이 모두 $0$이므로, [[frenet-frame|프레네 틀]]의 (1)의 전개식에 의해 $J$에서 $\gamma(t) = p$이다. 그러면 $\gamma|_J$는 상수 곡선이어서 도함수가 $0_{\mathbb{R}^3}$인데([[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (4)), [[regular-curve|정칙 곡선과 단위 접벡터]]의 (1)의 (ii)에 의해 $\gamma|_J$는 정칙 곡선이다. 이 모순에서 모든 $t$에서 $\tau_\gamma(t) = 0$이다.

[[torsion-zero-iff-planar|열률이 늘 0 인 것과 한 평면 위에 놓이는 것]]의 (1)의 (가) ⇒ (나)에 의해 $\mathbf{b}_\gamma$는 값이 하나인 곡선이다. 그 값을 $w$라 하면 $\lVert w \rVert = 1$이고, 가정에서 모든 $t$에서 $\langle \gamma(t) - p, w \rangle = 0$, 곧 $\langle \gamma(t), w \rangle = \langle p, w \rangle$이다. 따라서 $\gamma$의 상은 $p$를 지나고 $w$에 수직인 평면 $\{x : \langle x - p, w \rangle = 0\}$ 위에 있다.
:::

:::exercise[열률의 차수가 세 단계 낮아지는 곡선]
$x$에서의 값이 $f(x) = x^3|x|$인 $f : \mathbb{R} \to \mathbb{R}$와 $t$에서의 값이 $\gamma(t) = (t,\ t^2,\ f(t))$인 곡선 $\gamma : \mathbb{R} \to \mathbb{R}^3$을 생각한다.

1. $f$가 $3$번 연속미분가능하고 $f'(x) = 4x^2|x|$, $f''(x) = 12x|x|$, $f'''(x) = 24|x|$임을 보여라. $\gamma$가 $3$번 연속미분가능한 정칙 곡선임을 보여라.
2. $\gamma'(t) \times \gamma''(t) = (16t^2|t|,\ -12t|t|,\ 2)$임을 보이고, $\gamma$의 곡률이 늘 양수임을 보여라.
3. $\tau_\gamma(t) = 12|t|/(64t^6 + 36t^4 + 1)$임을 보이고, $\tau_\gamma$가 $0$에서 미분가능하지 않음을 보여라. [[torsion-of-a-curve|열률]]의 (4)에서 "$k - 3$번"을 "$k - 2$번"으로 바꿀 수 있는가?
:::

:::solution
**1.** $0 < x$의 근방에서 $f$는 $x^4$이고 $x < 0$의 근방에서 $-x^4$이므로, [[derivative|미분계수와 도함수]]의 정의에 의해 $0$이 아닌 $x$에서 $f'(x)$, $f''(x)$, $f'''(x)$는 차례로 $\pm 4x^3$, $\pm 12x^2$, $\pm 24x$(부호는 $x$의 부호)이고, 이것은 $4x^2|x|$, $12x|x|$, $24|x|$와 같다. $x = 0$에서는 $h \ne 0$일 때
$$
\begin{gathered}
\frac{f(h)}{h} = h^2|h|, \quad \frac{f'(h)}{h} = 4h|h|, \\
\frac{f''(h)}{h} = 12|h|
\end{gathered}
$$
의 절댓값이 $h \to 0$에서 $0$으로 가므로 $f'(0) = f''(0) = f'''(0) = 0$이다. $24|x|$는 연속이므로 $f$는 $3$번 연속미분가능하다. 다른 두 성분은 다항식이므로 $\gamma$는 $3$번 연속미분가능하고
$$
\begin{aligned}
\gamma'(t) &= (1,\ 2t,\ 4t^2|t|), \\
\gamma''(t) &= (0,\ 2,\ 12t|t|), \\
\gamma'''(t) &= (0,\ 0,\ 24|t|)
\end{aligned}
$$
이다. 첫째 성분이 늘 $1$이므로 $\gamma'(t) \ne 0_{\mathbb{R}^3}$이고 $\gamma$는 정칙 곡선이다.

**2.** [[cross-product|외적]]의 정의에 의해
$$
\begin{aligned}
\gamma' \times \gamma'' = \bigl(&2t \cdot 12t|t| - 4t^2|t| \cdot 2, \\
&4t^2|t| \cdot 0 - 1 \cdot 12t|t|, \\
&1 \cdot 2 - 2t \cdot 0\bigr) \\
= \bigl(&16t^2|t|,\ -12t|t|,\ 2\bigr)
\end{aligned}
$$
이다. 셋째 성분이 $2$이므로 이 벡터는 $0_{\mathbb{R}^3}$이 아니고, [[torsion-of-a-curve|열률]]의 (2)에 의해 $\kappa_\gamma(t) > 0$이다.

**3.** $(t^2|t|)^2 = t^6$, $(t|t|)^2 = t^4$이므로 $\lVert \gamma' \times \gamma'' \rVert^2 = 256t^6 + 144t^4 + 4$이다. [[cross-product|외적]]의 (2)에 의해 $\det[\gamma' \; \gamma'' \; \gamma'''] = \langle \gamma' \times \gamma'', \gamma''' \rangle = 2 \cdot 24|t| = 48|t|$이다. [[torsion-of-a-curve|열률]]의 (3)에 의해
$$
\begin{aligned}
\tau_\gamma(t) &= \frac{48|t|}{256t^6 + 144t^4 + 4} \\
&= \frac{12|t|}{64t^6 + 36t^4 + 1}
\end{aligned}
$$
이다. $h \ne 0$이면
$$
\begin{aligned}
&\frac{\tau_\gamma(h) - \tau_\gamma(0)}{h} \\
&= \frac{12|h|}{h} \cdot \frac{1}{64h^6 + 36h^4 + 1}
\end{aligned}
$$
이고, $h \to 0$에서 둘째 인수는 $1$로 가므로 이 값은 $h > 0$ 쪽에서 $12$에, $h < 0$ 쪽에서 $-12$에 가까워진다. 극한이 없으므로 $\tau_\gamma$는 $0$에서 미분가능하지 않다.

바꿀 수 없다. $\gamma$는 $k = 3$인 곡선이고, (4)는 $\tau_\gamma$가 $0$번 연속미분가능, 곧 연속이라고 말한다. "$k - 2$번"이면 $\tau_\gamma$가 연속미분가능해야 하는데 이 곡선에서는 그렇지 않다. 열률의 식에 $\gamma'''$이 들어가므로 $\gamma$를 미분할 수 있는 횟수에서 셋이 줄어든다.
:::
