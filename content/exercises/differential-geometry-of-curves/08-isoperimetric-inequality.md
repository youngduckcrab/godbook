---
written_by: Claude
status: reviewed
sources:
  - ref: samarakkody-isoperimetric-formalization
    loc: "6.4 Coordinate Functions and Reparametrization (pp.18–19); 7.2.2 Reparametrization (p.21) — 문제 '주기가 L 인 함수의 비르팅거 부등식'에서 시간 축을 늘인 함수 v(x) = u(Lx/(2π)) 로 옮기는 발상은, 출처가 좌표함수를 f(θ) = x(Lθ/(2π)) 로 다시 매기고 치환 t = Lθ/(2π) 로 넓이 공식을 옮기는 것과 같다. 출처는 이 치환을 넓이의 식에 쓰고, 이 문제는 비르팅거 부등식 자체를 주기 L 로 옮긴다."
added: 2026-12-16
---

:::exercise[극좌표 곡선의 부호 있는 넓이]
$r : \mathbb{R} \to \mathbb{R}$가 $1$번 연속미분가능하고 $2\pi$-주기인 함수라 하자. $u(t) = (\cos t, \sin t)$로 두고, $t$에서의 값이 $\gamma(t) = r(t)\,u(t)$인 곡선 $\gamma : \mathbb{R} \to \mathbb{R}^2$를 생각한다.

1. $\gamma$가 $1$번 연속미분가능한 $2\pi$-주기 곡선이고, 모든 $t$에서 $\gamma_1(t)\,\gamma_2'(t) - \gamma_2(t)\,\gamma_1'(t) = r(t)^2$임을 보여라. 따라서 다음이 성립한다.
   $$
   A_{2\pi}(\gamma) = \frac{1}{2}\int_{-\pi}^{\pi} r(t)^2\,dt
   $$
2. $r(t) = 2 + \cos t$일 때와 $r(t) = 1 + 2\cos t$일 때 $A_{2\pi}(\gamma)$를 구하라.
3. $r(t) = \cos t$일 때 $\gamma(t) = \tilde{c}_{p,1/2}(2t)$임을 보여라. 여기서 $p = (\tfrac{1}{2}, 0)$이다. 이것으로 $A_{2\pi}(\gamma)$를 구하고, 1의 식으로 구한 값과 같은지 확인하라.
:::

:::solution
**1.** [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $u$는 연속미분가능하고 $u'(t) = (-\sin t, \cos t)$이며, [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (7)에 의해 이것은 $Ju(t)$이다. [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (2)의 (i)에 의해 $\gamma = ru$는 $1$번 연속미분가능하고, (2)의 (iv)의 곱의 법칙에 의해 $\gamma' = r'u + rJu$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (4)에 의해 $\cos$, $\sin$은 $2\pi$-주기이고 $r$도 $2\pi$-주기이므로 $\gamma(t + 2\pi) = \gamma(t)$이다.

[[signed-area-of-periodic-curve|주기 곡선의 부호 있는 넓이]]의 (1)에 의해 $\gamma_1\gamma_2' - \gamma_2\gamma_1' = \langle J\gamma, \gamma' \rangle$이다. ℝ² 와 ℂ 의 (6)의 (i)에 의해 $u(t)$, $Ju(t)$는 정규직교이므로
$$
\begin{aligned}
\langle J\gamma, \gamma' \rangle &= \langle rJu,\ r'u + rJu \rangle \\
&= rr'\langle Ju, u \rangle + r^2\langle Ju, Ju \rangle \\
&= r^2
\end{aligned}
$$
이다. 부호 있는 넓이의 (1)에서 $a = -\pi$로 두면 문제의 식이 나온다.

**2.** [[orthogonality-of-complex-exponentials|복소 지수함수의 직교성]]의 (6)의 (i)에 의해 $\int_{-\pi}^{\pi} 1\,dt = 2\pi$, $\int_{-\pi}^{\pi}\cos t\,dt = 0$, $\int_{-\pi}^{\pi}\cos^2 t\,dt = \pi$이다. [[linearity-of-the-integral|적분의 선형성]]과 1에 의해 $r = 2 + \cos t$이면
$$
\begin{aligned}
A_{2\pi}(\gamma) &= \tfrac{1}{2}\int_{-\pi}^{\pi}(4 + 4\cos t \\
&\qquad + \cos^2 t)\,dt \\
&= \tfrac{1}{2}(8\pi + \pi) = \tfrac{9\pi}{2}
\end{aligned}
$$
이고, $r = 1 + 2\cos t$이면
$$
\begin{aligned}
A_{2\pi}(\gamma) &= \tfrac{1}{2}\int_{-\pi}^{\pi}(1 + 4\cos t \\
&\qquad + 4\cos^2 t)\,dt \\
&= \tfrac{1}{2}(2\pi + 4\pi) = 3\pi
\end{aligned}
$$
이다. 둘째 곡선에서는 $r(t) < 0$인 $t$도 있지만 1의 식은 $r$의 부호를 묻지 않는다.

**3.** [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)의 배각 공식에 의해 $\cos^2 t = \tfrac{1}{2} + \tfrac{1}{2}\cos(2t)$이고 $\cos t\sin t = \tfrac{1}{2}\sin(2t)$이므로
$$
\begin{aligned}
\gamma(t) &= \bigl(\tfrac{1}{2} + \tfrac{1}{2}\cos(2t),\ \tfrac{1}{2}\sin(2t)\bigr) \\
&= \tilde{c}_{p,1/2}(2t)
\end{aligned}
$$
이다([[circle-curve|원 곡선]]의 정의). 부호 있는 넓이의 (5)에서 $m = 2$, 반지름 $\tfrac{1}{2}$로 두면 $A_{2\pi}(\gamma) = 2\pi \cdot \tfrac{1}{4} = \tfrac{\pi}{2}$이다. 1의 식으로는 $\tfrac{1}{2}\int_{-\pi}^{\pi}\cos^2 t\,dt = \tfrac{\pi}{2}$이므로 두 값이 같다. 곡선은 반지름 $\tfrac{1}{2}$인 원을 한 주기 동안 두 바퀴 돌고, 넓이도 한 바퀴의 두 배이다.
:::

:::exercise[계수로 쓰는 삼각다항식 곡선의 부호 있는 넓이]
$N$이 $0$ 이상인 정수이고 $p$가 복소수 $c_{-N}, \dots, c_N$이 나타내는 차수가 $N$ 이하인 [[trigonometric-polynomial|삼각다항식]]이라 하자. $\varpi$가 전단사이므로 모든 실수 $t$에서 $\varpi(\gamma(t)) = p(t)$인 곡선 $\gamma : \mathbb{R} \to \mathbb{R}^2$가 하나 있다.

1. $\gamma$가 $1$번 연속미분가능한 $2\pi$-주기 곡선임을 보여라.
2. 다음을 보여라. 오른쪽은 실수의 양쪽 유한 합이다.
   $$
   A_{2\pi}(\gamma) = \pi\sum_{n=-N}^{N} n\,|c_n|^2
   $$
3. $p(t)$가 $\exp(it) + \tfrac{1}{2}\exp(-it)$, $\exp(2it) + \exp(-it)$, $2\exp(it) + \exp(2it)$일 때 $A_{2\pi}(\gamma)$를 구하라.
:::

:::solution
**1.** [[trigonometric-polynomial|삼각다항식]]의 (5)에 의해 $p$는 $2\pi$-주기이고 연속미분가능하며, $p'$은 $inc_n$이 나타내는 차수가 $N$ 이하인 삼각다항식이다. [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (8)의 (i)에 의해 $\gamma$는 연속미분가능하고 $\varpi(\gamma'(t)) = p'(t)$이며, [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (1)의 (i)에 의해 $1$번 연속미분가능하다. $\varpi(\gamma(t + 2\pi)) = p(t + 2\pi) = p(t) = \varpi(\gamma(t))$이고 ℝ² 와 ℂ 의 (1)에 의해 $\varpi$는 단사이므로 $\gamma(t + 2\pi) = \gamma(t)$이다.

**2.** [[signed-area-of-periodic-curve|주기 곡선의 부호 있는 넓이]]의 (1)과 ℝ² 와 ℂ 의 (5)의 (v)에 의해
$$
\begin{aligned}
\gamma_1\gamma_2' - \gamma_2\gamma_1' &= \langle J\gamma, \gamma' \rangle \\
&= \operatorname{Im}\bigl(\overline{p(t)}\,p'(t)\bigr)
\end{aligned}
$$
이고, 같은 (1)에서 $a = -\pi$로 두면 $A_{2\pi}(\gamma)$는 이 함수의 $[-\pi, \pi]$ 위의 적분의 절반이다. [[orthogonality-of-complex-exponentials|복소 지수함수의 직교성]]의 (3)을 $p'$과 $p$에 쓰면
$$
\begin{aligned}
\frac{1}{2\pi}\int_{-\pi}^{\pi} p'(t)\,\overline{p(t)}\,dt &= \sum_{n=-N}^{N} (inc_n)\,\overline{c_n} \\
&= i\sum_{n=-N}^{N} n\,|c_n|^2
\end{aligned}
$$
이다. 마지막 등호는 $c_n\overline{c_n} = |c_n|^2$과 [[symmetric-finite-sum|양쪽 유한 합]]의 (3), (2)이다. 이 합을 $S$로 쓰면 $S$는 실수이다. [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (1)에 의해 허수부의 적분은 적분의 허수부이므로
$$
\int_{-\pi}^{\pi} \operatorname{Im}\bigl(\overline{p}\,p'\bigr) = \operatorname{Im}(2\pi i S) = 2\pi S
$$
이고, $A_{2\pi}(\gamma) = \pi S$이다.

**3.** 2에 의해 세 넓이는 차례로 $\pi\bigl(1 - \tfrac{1}{4}\bigr) = \tfrac{3\pi}{4}$, $\pi(2 - 1) = \pi$, $\pi(4 + 2) = 6\pi$이다. 셋째 것은 $c_1 = 2$, $c_2 = 1$이어서 $\pi(1 \cdot 4 + 2 \cdot 1)$이다. 첫째 곡선은 $\gamma(t) = (\tfrac{3}{2}\cos t, \tfrac{1}{2}\sin t)$이어서, 가로 반지름 $\tfrac{3}{2}$, 세로 반지름 $\tfrac{1}{2}$인 타원의 넓이 $\pi \cdot \tfrac{3}{2} \cdot \tfrac{1}{2}$와 같은 값이다. 둘째 곡선은 6단원 연습문제 '주기를 줄일 수 없는 회전 지수 2 인 곡선'의 곡선이다. 진동수 $n$인 성분이 넓이에 $\pi n|c_n|^2$를 보태고, 음의 진동수는 빼는 쪽으로 보탠다.
:::

:::exercise[주기가 L 인 함수의 비르팅거 부등식]
$L$이 양의 실수이고 $u : \mathbb{R} \to \mathbb{R}$가 연속미분가능하고 $L$-주기인 함수이며 $\int_0^L u = 0$이라 하자.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &\int_0^L u(y)^2\,dy \\
   &\quad \le \Bigl(\frac{L}{2\pi}\Bigr)^2\int_0^L u'(y)^2\,dy
   \end{aligned}
   $$
2. 1이 등호인 것은 정확히 실수 $\alpha$, $\beta$가 있어 모든 실수 $y$에서 $u(y) = \alpha\cos(2\pi y/L) + \beta\sin(2\pi y/L)$일 때임을 보여라.
3. $L = 1$, $u(y) = \sin(2\pi y) + \sin(4\pi y)$에서 1의 양변을 계산하라.
:::

:::solution
$m = L/(2\pi)$로 두고, $x$에서의 값이 $v(x) = u(mx)$인 함수 $v : \mathbb{R} \to \mathbb{R}$를 생각한다.

**1.** [[chain-rule|연쇄 법칙]]의 (2)에 의해 $v$는 미분가능하고 $v'(x) = m\,u'(mx)$이며, [[composition-of-continuous-functions|연속함수의 합성]]의 (2)에 의해 $v'$은 연속이므로 $v$는 연속미분가능하다. $v(x + 2\pi) = u(mx + L) = u(mx) = v(x)$이므로 $v$는 $2\pi$-주기이다.

$f$가 $u$, $u^2$, $u'^2$ 가운데 하나이면 $f$는 연속이고, [[change-of-variables|치환적분]]의 (3)에서 $k = 0$으로 두면 $\int_0^{2\pi} m\,f(mx)\,dx = \int_0^L f$이다. 따라서
$$
\begin{aligned}
\int_0^{2\pi} v &= \frac{1}{m}\int_0^L u = 0, \\
\int_0^{2\pi} v^2 &= \frac{1}{m}\int_0^L u^2, \\
\int_0^{2\pi} v'^2 &= m^2 \cdot \frac{1}{m}\int_0^L u'^2 \\
&= m\int_0^L u'^2
\end{aligned}
$$
이다. [[wirtinger-inequality|비르팅거 부등식]]의 (2)를 $v$에 $a = 0$으로 쓰면 $\frac{1}{m}\int_0^L u^2 \le m\int_0^L u'^2$이고, 양변에 $m > 0$을 곱하면 1이다.

**2.** 위의 계산에 의해 1이 등호인 것은 정확히 $v$에 대한 비르팅거 부등식의 (2)가 $a = 0$에서 등호일 때이고, 같은 항목의 (3)에 의해 이것은 실수 $\alpha$, $\beta$가 있어 모든 $x$에서 $v(x) = \alpha\cos x + \beta\sin x$인 것과 같다. 그러면 모든 $y$에서 $u(y) = v(y/m) = \alpha\cos(2\pi y/L) + \beta\sin(2\pi y/L)$이다. 거꾸로 $u$가 이 꼴이면 $v(x) = u(mx) = \alpha\cos x + \beta\sin x$이므로 같은 (3)의 (다)가 성립하고, 1은 등호이다.

**3.** $m = 1/(2\pi)$이고 $v(x) = \sin x + \sin(2x)$, $v'(x) = \cos x + 2\cos(2x)$이다. [[integral-of-periodic-function|주기함수의 적분]]의 (5)에 의해 $v$, $v^2$, $v'^2$의 $[0, 2\pi]$ 위의 적분은 $[-\pi, \pi]$ 위의 적분과 같고, [[orthogonality-of-complex-exponentials|복소 지수함수의 직교성]]의 (6)의 (i)에 의해 $\int_0^{2\pi} v = 0$, $\int_0^{2\pi} v^2 = \pi + \pi = 2\pi$, $\int_0^{2\pi} v'^2 = \pi + 4\pi = 5\pi$이다. 1의 세 등식에 의해 $\int_0^1 u = 0$이고
$$
\begin{aligned}
\int_0^1 u^2 &= m \cdot 2\pi = 1, \\
\int_0^1 u'^2 &= \frac{1}{m} \cdot 5\pi = 10\pi^2
\end{aligned}
$$
이다. 오른쪽은 $\frac{1}{4\pi^2}\cdot 10\pi^2 = \frac{5}{2}$이고 $1 \le \frac{5}{2}$이다. $\sin(4\pi y)$ 성분이 있어 2의 꼴이 아니고, 등호가 아니다.
:::

:::exercise[속력이 1 이하인 곡선의 부호 있는 넓이]
$\gamma : \mathbb{R} \to \mathbb{R}^2$가 $1$번 연속미분가능한 $2\pi$-주기 정칙 곡선이고 모든 실수 $t$에서 $\lVert \gamma'(t) \rVert \le 1$이라 하자.

1. $\gamma$의 한 주기의 길이 $\ell$이 $2\pi$ 이하이고 $A_{2\pi}(\gamma) \le \pi$임을 보여라.
2. $A_{2\pi}(\gamma) = \pi$인 것은 정확히 $p \in \mathbb{R}^2$와 실수 $\varphi$가 있어 모든 실수 $t$에서 $\gamma(t) = \tilde{c}_{p,1}(t + \varphi)$일 때임을 보여라.
3. $o = (0, 0)$이고 $\gamma(t) = \tilde{c}_{o,1/2}(2t)$이면 모든 $t$에서 $\lVert \gamma'(t) \rVert = 1$이지만 $A_{2\pi}(\gamma) < \pi$임을 보여라.
:::

:::solution
[[circle-curve|원 곡선]]의 (1)의 (i)에 의해 $\tilde{c}_{p,r}'(t) = (-r\sin t, r\cos t)$이고, [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 그 노름은 $r$이다.

**1.** [[periodic-curve|주기 곡선]]의 (3)의 (ii)에서 $a = -\pi$로 두면 $\ell = \int_{-\pi}^{\pi}\lVert \gamma' \rVert$이다. [[monotonicity-of-the-integral|적분의 단조성]]의 (3)과 [[orthogonality-of-complex-exponentials|복소 지수함수의 직교성]]의 (6)의 (i)의 $\int_{-\pi}^{\pi} 1 = 2\pi$에 의해 $\ell \le 2\pi$이다. 주기 곡선의 (4)의 (i)에 의해 $0 < \ell$이므로 $\ell^2 \le 4\pi^2$이다. [[isoperimetric-inequality|등주 부등식]]의 (1)에 의해 $4\pi A_{2\pi}(\gamma) \le \ell^2 \le 4\pi^2$이고, $A_{2\pi}(\gamma) \le \pi$이다.

**2.** ($\Leftarrow$) $\gamma(t) = \tilde{c}_{p,1}(t + \varphi)$이면 [[signed-area-of-periodic-curve|주기 곡선의 부호 있는 넓이]]의 (4)의 끝 문장과 (5)에 의해 $A_{2\pi}(\gamma) = A_{2\pi}(\tilde{c}_{p,1}) = \pi$이다. (같은 (4)의 끝 문장과 (5)에 의해 이 곡선은 $1$번 연속미분가능한 $2\pi$-주기 곡선이고, [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (3)에 의해 $\gamma'(t) = \tilde{c}_{p,1}'(t + \varphi)$이어서 속력이 늘 $1$이므로 정칙 곡선이고 문제의 가정을 만족한다.)

($\Rightarrow$) $A_{2\pi}(\gamma) = \pi$이면 1의 부등식 $4\pi^2 = 4\pi A_{2\pi}(\gamma) \le \ell^2 \le 4\pi^2$이 모두 등호이므로 $\ell^2 = 4\pi A_{2\pi}(\gamma)$이고 $\ell = 2\pi$이다. 등주 부등식의 (2)에 의해 그 (다)가 성립한다. 곧 $p \in \mathbb{R}^2$, 양수 $r'$, $1$번 연속미분가능한 $g$가 있어 모든 $t$에서 $0 < g'(t)$, $g(t + 2\pi) = g(t) + 2\pi$, $\gamma(t) = \tilde{c}_{p,r'}(g(t))$이고, 같은 (2)의 끝 문장에 의해 $r' = \ell/(2\pi) = 1$이다. k번 연속미분가능한 곡선의 (3)에 의해 $\gamma'(t) = g'(t)\,\tilde{c}_{p,1}'(g(t))$이므로 $\lVert \gamma'(t) \rVert = g'(t)$이고, 가정에서 $g'(t) \le 1$이다.

[[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해 $\int_{-\pi}^{\pi} g' = g(\pi) - g(-\pi) = 2\pi$이므로 $\int_{-\pi}^{\pi}(1 - g') = 0$이다. $1 - g'$은 연속이고 $0$ 이상이므로 [[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (5)에 의해 $[-\pi, \pi]$에서 $g' = 1$이다. $g(t + 2\pi) = g(t) + 2\pi$의 양변을 미분하면([[chain-rule|연쇄 법칙]]의 (2)) $g'$은 $2\pi$-주기이므로, [[periodic-function|주기함수]]의 (4)의 (i)과 (2)에 의해 모든 실수에서 $g' = 1$이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (2)에 의해 실수 $\varphi$가 있어 $g(t) = t + \varphi$이고, $\gamma(t) = \tilde{c}_{p,1}(t + \varphi)$이다.

**3.** k번 연속미분가능한 곡선의 (3)에 의해 $\gamma'(t) = 2\tilde{c}_{o,1/2}'(2t)$이므로 $\lVert \gamma'(t) \rVert = 2 \cdot \tfrac{1}{2} = 1$이다. 부호 있는 넓이의 (5)에 의해 $\gamma$는 $1$번 연속미분가능한 $2\pi$-주기 곡선이고, 속력이 $0$이 아니므로 정칙 곡선이다. 같은 (5)에서 $m = 2$로 두면 $A_{2\pi}(\gamma) = 2\pi \cdot \tfrac{1}{4} = \tfrac{\pi}{2} < \pi$이다. 속력이 늘 $1$이어도 원을 두 바퀴 돌면 2의 꼴이 아니다. 이 곡선의 한 주기의 길이는 $2\pi$이지만, 1의 부등식 가운데 등주 부등식 쪽이 등호가 아니다.
:::

:::exercise[주기가 아닌 함수에서 깨지는 비르팅거 부등식]
$u(x) = x - \pi$로 정한 함수 $u : \mathbb{R} \to \mathbb{R}$를 생각한다.

1. $u$가 연속미분가능하고 $\int_0^{2\pi} u = 0$이지만 $\int_0^{2\pi} u^2 > \int_0^{2\pi} u'^2$임을 보여라.
2. $[0, 2\pi)$에서 $u$와 같은 값을 갖는 연속인 $2\pi$-주기함수 $\mathbb{R} \to \mathbb{R}$는 없음을 보여라.
:::

:::solution
**1.** $u$는 일차함수이므로 연속미분가능하고 $u' = 1$이다. $x$에서의 값이 $(x - \pi)^2/2$, $(x - \pi)^3/3$인 함수의 도함수는 각각 $x - \pi$, $(x - \pi)^2$이므로, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해
$$
\begin{aligned}
\int_0^{2\pi} u &= \tfrac{\pi^2}{2} - \tfrac{\pi^2}{2} = 0, \\
\int_0^{2\pi} u^2 &= \tfrac{\pi^3}{3} + \tfrac{\pi^3}{3} = \tfrac{2\pi^3}{3}, \\
\int_0^{2\pi} u'^2 &= 2\pi
\end{aligned}
$$
이다. [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)에 의해 $3 < \pi$이므로 $\pi^2 > 3$이고 $\tfrac{2\pi^3}{3} > 2\pi$이다.

**2.** $v$가 그런 함수라 하자. $v$는 $2\pi$-주기이므로 $v(2\pi) = v(0) = u(0) = -\pi$이다. 한편 $0 \le x < 2\pi$에서 $v(x) = x - \pi$이다. $\varepsilon = \pi$로 두자. 어떤 $\delta > 0$을 잡아도 $x = 2\pi - \min(\delta, \pi)/2$는 $|x - 2\pi| < \delta$이고 $\tfrac{3\pi}{2} \le x < 2\pi$이므로 $|v(x) - v(2\pi)| = |x - \pi + \pi| = x > \pi$이다. 따라서 $v$는 $2\pi$에서 [[continuous-function|연속함수]]의 정의를 만족하지 않는다.

따라서 [[wirtinger-inequality|비르팅거 부등식]]의 (2)는 이 $u$에 쓸 수 없고, 1이 보이듯 $2\pi$-주기라는 가정을 빼면 결론도 성립하지 않는다. 평균이 $0$이라는 것만으로는 모자라고, 양 끝 $u(0) = -\pi$와 $u(2\pi) = \pi$가 다른 것이 문제이다.
:::
