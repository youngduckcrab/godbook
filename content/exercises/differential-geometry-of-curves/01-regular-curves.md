---
written_by: Claude
status: reviewed
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "4 Polygonal lines, F Generalized curvature, Exercise 4.12, p.46, poly.tex:394–400; Semisolutions 4.12, p.190, sol-new.tex:667–672"
    note: "문제 'exp(t)(cos t, sin t) 를 호의 길이로 다시 매기기'의 곡선은 출처 Exercise 4.12 의 풀이 힌트가 예를 찾을 곳으로 드는 logarithmic spirals 의 하나이다. 출처의 질문은 일반화한 전곡률이 유계가 아닌데 길이가 유한한 곡선을 만드는 것이고, 이 문제는 그 곡선의 호의 길이 함수와 다시 매긴 곡선의 가속도를 구한다."
added: 2026-12-16
---

:::exercise[속력이 3(1 + t²) 인 평면 곡선]
$t$에서의 값이 $\gamma(t) = (3t^2,\ 3t - t^3)$인 곡선 $\gamma : \mathbb{R} \to \mathbb{R}^2$를 생각한다.

1. $\gamma$가 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고, 속력이 $\lVert \gamma'(t) \rVert = 3(1 + t^2)$임을 보이고, 단위 접벡터 $\mathbf{t}_\gamma(t)$를 구하라.
2. $0$에서 잰 호의 길이 함수 $s_{\gamma, 0}$을 구하고, $\gamma|_{[-1, 1]}$의 길이를 구하라.
3. $\gamma(-\sqrt{3}) = \gamma(\sqrt{3})$임을 보여라. 정칙 곡선이 단사일 필요는 없다.
4. $\beta = \gamma \circ s_{\gamma, 0}^{-1}$을 $\gamma$를 $0$에서 호의 길이로 다시 매긴 곡선이라 하자. 모든 실수 $t$에서 $\lVert \beta''(s_{\gamma, 0}(t)) \rVert$를 $t$의 식으로 구하라.
:::

:::solution
**1.** 성분 $3t^2$와 $3t - t^3$은 다항식이므로 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (2)와 (3)(항등함수의 곱과 상수배, 합)에 의해 모든 $k$에서 $k$번 연속미분가능하다. 따라서 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 정의에 의해 $\gamma$는 모든 $k$에서 $k$번 연속미분가능하고 $\gamma'(t) = (6t,\ 3 - 3t^2)$이다. [[norm-in-inner-product-space|내적공간의 노름]]의 (8)에 의해
$$
\begin{aligned}
\lVert \gamma'(t) \rVert^2 &= 36t^2 + 9(1 - t^2)^2 \\
&= 9(1 + 2t^2 + t^4) \\
&= 9(1 + t^2)^2
\end{aligned}
$$
이고, $0 \le 3(1 + t^2)$이므로 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\lVert \gamma'(t) \rVert = 3(1 + t^2)$이다. 이 값은 양수이므로 $\gamma'(t) \ne 0_{\mathbb{R}^2}$이고 $\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]]의 뜻으로 정칙 곡선이다. 정의에 의해
$$
\mathbf{t}_\gamma(t) = \Bigl(\frac{2t}{1 + t^2},\ \frac{1 - t^2}{1 + t^2}\Bigr)
$$
이다.

**2.** $s = s_{\gamma, 0}$으로 쓴다. [[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]]의 (1)의 (i)에 의해 $s$는 미분가능하고 $s'(t) = 3 + 3t^2$, $s(0) = 0$이다. $t$에서의 값이 $3t + t^3$인 함수도 도함수가 $3 + 3t^2$이고 $0$에서의 값이 $0$이므로, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (2)에 의해 두 함수의 차는 상수이고 그 상수는 $0$이다. 곧
$$
s_{\gamma, 0}(t) = 3t + t^3
$$
이다. 같은 항목의 (1)의 (iii)에 의해
$$
\begin{aligned}
\ell(\gamma|_{[-1, 1]}) &= s(1) - s(-1) \\
&= 4 - (-4) = 8
\end{aligned}
$$
이다.

**3.** $(\pm\sqrt{3})^2 = 3$이고 $(\pm\sqrt{3})^3 = \pm 3\sqrt{3}$이므로 $\gamma(\pm\sqrt{3}) = (9,\ \pm 3\sqrt{3} \mp 3\sqrt{3}) = (9, 0)$이다. 따라서 $\gamma(-\sqrt{3}) = \gamma(\sqrt{3})$이고 $\gamma$는 단사가 아니다. 1에 의해 $\gamma$는 정칙 곡선이므로, 정칙 곡선이라는 조건은 단사를 주지 않는다.

**4.** 1의 $\mathbf{t}_\gamma$의 두 성분을 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (5)(몫의 법칙)로 미분하면
$$
\begin{aligned}
\Bigl(\frac{2t}{1 + t^2}\Bigr)' &= \frac{2(1 + t^2) - 2t \cdot 2t}{(1 + t^2)^2} \\
&= \frac{2(1 - t^2)}{(1 + t^2)^2}, \\
\Bigl(\frac{1 - t^2}{1 + t^2}\Bigr)' &= \frac{-2t(1 + t^2)}{(1 + t^2)^2} \\
&\quad - \frac{(1 - t^2)2t}{(1 + t^2)^2} \\
&= \frac{-4t}{(1 + t^2)^2}
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
\lVert \mathbf{t}_\gamma'(t) \rVert^2 &= \frac{4(1 - t^2)^2 + 16t^2}{(1 + t^2)^4} \\
&= \frac{4(1 + t^2)^2}{(1 + t^2)^4} = \frac{4}{(1 + t^2)^2}
\end{aligned}
$$
이고 $\lVert \mathbf{t}_\gamma'(t) \rVert = 2/(1 + t^2)$이다. 1에 의해 $\gamma$는 $2$번 연속미분가능한 정칙 곡선이므로 [[unit-speed-curve-acceleration|단위 속력 곡선의 가속도는 속도에 수직이다]]의 (3)을 $u = s_{\gamma, 0}(t)$에 쓸 수 있고
$$
\begin{aligned}
\lVert \beta''(s_{\gamma, 0}(t)) \rVert &= \frac{\lVert \mathbf{t}_\gamma'(t) \rVert}{\lVert \gamma'(t) \rVert} \\
&= \frac{2}{3(1 + t^2)^2}
\end{aligned}
$$
이다. 이 값은 $t = 0$에서 가장 크고($2/3$), $|t|$가 커질수록 작아진다.
:::

:::exercise[exp(t)(cos t, sin t) 를 호의 길이로 다시 매기기]
$t$에서의 값이 $\gamma(t) = \exp(t)\,(\cos t,\ \sin t)$인 곡선 $\gamma : \mathbb{R} \to \mathbb{R}^2$를 생각한다.

1. $\gamma$가 $2$번 연속미분가능한 정칙 곡선이고 속력이 $\sqrt{2}\exp(t)$임을 보이고, $\mathbf{t}_\gamma(t)$를 구하라.
2. $s_{\gamma, 0}(t) = \sqrt{2}\,(\exp(t) - 1)$임을 보이고, 그 상 $J = s_{\gamma, 0}(\mathbb{R})$와 역함수 $h = s_{\gamma, 0}^{-1} : J \to \mathbb{R}$를 구하라.
3. $\beta = \gamma \circ h$일 때 모든 $u \in J$에서 $\lVert \beta''(u) \rVert = 1/(\sqrt{2} + u)$임을 보여라.
:::

:::solution
**1.** [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (2)와 [[exponential-function|지수함수]]의 (3)($\exp' = \exp$를 거듭 쓴다)에 의해 $\cos$, $\sin$, $\exp$는 모든 $k$에서 $k$번 연속미분가능하다. $\eta(t) = (\cos t, \sin t)$로 두면 $\gamma = \exp \cdot\, \eta$이므로 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (2)의 (i)에 의해 $\gamma$는 $2$번 연속미분가능하고, 같은 (2)의 (iv)와 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해
$$
\begin{aligned}
\gamma'(t) &= \exp(t)\,\eta(t) + \exp(t)\,\eta'(t) \\
&= \exp(t)\,(\cos t - \sin t, \\
&\qquad\quad \sin t + \cos t)
\end{aligned}
$$
이다. $c = \cos t$, $s = \sin t$로 줄여 쓰면 $(c - s)^2 + (s + c)^2 = 2(c^2 + s^2) = 2$이다([[cosine-and-sine|코사인과 사인]]의 (4)). 따라서 [[norm-in-inner-product-space|내적공간의 노름]]의 (3)과 (8)에 의해 $\lVert \gamma'(t) \rVert = \exp(t)\sqrt{2}$이고, 지수함수의 (1)에 의해 $0 < \exp(t)$이므로 $\gamma$는 정칙 곡선이다. 정의에 의해
$$
\begin{aligned}
\mathbf{t}_\gamma(t) = \tfrac{1}{\sqrt{2}}\,(&\cos t - \sin t, \\
&\sin t + \cos t)
\end{aligned}
$$
이다.

**2.** [[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]]의 (1)의 (i)에 의해 $s_{\gamma, 0}' = \sqrt{2}\exp$이고 $s_{\gamma, 0}(0) = 0$이다. $t$에서의 값이 $\sqrt{2}(\exp(t) - 1)$인 함수도 도함수가 $\sqrt{2}\exp$이고 $0$에서의 값이 $\sqrt{2}(\exp(0) - 1) = 0$이므로([[exponential-function|지수함수]]의 (1), (3)), [[derivative-and-monotonicity|도함수와 증가·감소]]의 (2)에 의해 두 함수는 같다.

$0 < \exp(t)$이므로 $s_{\gamma, 0}(t) > -\sqrt{2}$이다. 거꾸로 $u > -\sqrt{2}$이면 $1 + u/\sqrt{2} > 0$이고, $t = \ln(1 + u/\sqrt{2})$로 두면 [[exponential-function|지수함수]]의 (1)에 의해 $\exp(t) = 1 + u/\sqrt{2}$이므로 $s_{\gamma, 0}(t) = u$이다. 따라서 $J = (-\sqrt{2}, \infty)$이고, $s_{\gamma, 0}$은 단사이므로([[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]]의 (1)의 (i): 순증가)
$$
h(u) = \ln\Bigl(1 + \frac{u}{\sqrt{2}}\Bigr)
$$
이다.

**3.** 1의 $\mathbf{t}_\gamma$를 미분하면 $\mathbf{t}_\gamma'(t) = \tfrac{1}{\sqrt{2}}(-\sin t - \cos t,\ \cos t - \sin t)$이고, 1과 같은 계산으로 $\lVert \mathbf{t}_\gamma'(t) \rVert = 1$이다. [[unit-speed-curve-acceleration|단위 속력 곡선의 가속도는 속도에 수직이다]]의 (3)을 $t = h(u)$에 쓰면
$$
\lVert \beta''(u) \rVert = \frac{\lVert \mathbf{t}_\gamma'(t) \rVert}{\lVert \gamma'(t) \rVert} = \frac{1}{\sqrt{2}\exp(h(u))}
$$
이다. 2에서 $\exp(h(u)) = 1 + u/\sqrt{2}$이므로
$$
\lVert \beta''(u) \rVert = \frac{1}{\sqrt{2} + u}
$$
이다. 이 값은 $u$가 $-\sqrt{2}$에 가까워질수록 한없이 커진다. $\gamma$의 시각 $t$를 작게 할수록 곡선이 원점 둘레를 작게 감기 때문이다.
:::

:::exercise[주기 곡선에서 한 방향과 수직인 접선]
$L$이 양수이고 $\gamma : \mathbb{R} \to \mathbb{R}^n$이 $1$번 연속미분가능한 $L$-주기 곡선이라 하자.

1. 모든 $v \in \mathbb{R}^n$에 대하여 $\langle \gamma'(t), v \rangle = 0$인 $t \in (0, L)$가 있음을 보여라.
2. $\gamma$가 정칙 곡선이면 $\mathbf{t}_\gamma$는 값이 하나인 곡선이 아님을 보여라.
:::

:::solution
**1.** $v$를 값으로 갖는 상수 곡선은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (2)의 (i)에 의해 $1$번 연속미분가능하고, [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (4)에 의해 그 도함수는 늘 $0_{\mathbb{R}^n}$이다. [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (2)의 (ii), (iv)에 의해 실함수 $g = \langle \gamma, v \rangle : \mathbb{R} \to \mathbb{R}$는 연속미분가능하고
$$
\begin{aligned}
g'(t) &= \langle \gamma'(t), v \rangle + \langle \gamma(t), 0_{\mathbb{R}^n} \rangle \\
&= \langle \gamma'(t), v \rangle
\end{aligned}
$$
이다. [[continuously-differentiable|연속미분가능한 함수]]의 (1), (2)에 의해 $g|_{[0, L]}$은 연속이고 $(0, L)$에서 미분가능하며, $\gamma$가 $L$-주기 곡선이므로 $g(L) = \langle \gamma(0 + L), v \rangle = g(0)$이다. [[rolle-theorem|롤의 정리]]에 의해 $g'(t) = 0$, 곧 $\langle \gamma'(t), v \rangle = 0$인 $t \in (0, L)$가 있다.

**2.** 어떤 $u$가 있어 모든 $t$에서 $\mathbf{t}_\gamma(t) = u$라 하자. [[regular-curve|정칙 곡선과 단위 접벡터]]의 (1)의 (i)에 의해 $\lVert u \rVert = 1$이고 $\gamma'(t) = \lVert \gamma'(t) \rVert u$이므로, 모든 $t$에서
$$
\begin{aligned}
\langle \gamma'(t), u \rangle &= \lVert \gamma'(t) \rVert \langle u, u \rangle \\
&= \lVert \gamma'(t) \rVert > 0
\end{aligned}
$$
이다. 이것은 1을 $v = u$에 쓴 결과와 어긋난다. 따라서 $\mathbf{t}_\gamma$는 값이 하나인 곡선이 아니다.

예를 들어 $\mathbb{R}^2$에서 $v = (1, 0)$으로 두면, 정칙인 주기 곡선은 한 주기 안에서 반드시 접선이 세로가 되는 순간을 갖는다.
:::

:::exercise[한 점을 두 번 지나는 2π-주기 곡선]
$t$에서의 값이 $\gamma(t) = (\cos t,\ \sin 2t)$인 곡선 $\gamma : \mathbb{R} \to \mathbb{R}^2$를 생각한다.

1. $\gamma$가 $1$번 연속미분가능한 $2\pi$-주기 정칙 곡선임을 보여라.
2. $\gamma(\pi/2) = \gamma(3\pi/2)$임을 보여라.
3. 어떤 양수 $L$에 대해서도 $\gamma$는 단순 $L$-주기 곡선이 아님을 보여라.
:::

:::solution
**1.** [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (4)에 의해 모든 실수 $x$에서 $\cos(x + 2\pi) = \cos x$이고 $\sin(x + 4\pi) = \sin x$이다($2\pi$와 $4\pi$는 $2\pi\mathbb{Z}$의 원소이다). 따라서 $\gamma(t + 2\pi) = (\cos t,\ \sin(2t + 4\pi)) = \gamma(t)$이고, [[periodic-curve|주기 곡선]]의 정의에 의해 $\gamma$는 $2\pi$-주기 곡선이다.

[[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)과 [[chain-rule|연쇄 법칙]]에 의해 성분은 연속미분가능하고 $\gamma'(t) = (-\sin t,\ 2\cos 2t)$이다. $\gamma'(t) = 0_{\mathbb{R}^2}$이라 하면 $\sin t = 0$이고, [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 $\cos 2t = 1 - 2(\sin t)^2 = 1$이어서 둘째 성분이 $2 \ne 0$이다. 이 모순에서 $\gamma$는 정칙 곡선이다.

**2.** [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $\cos(\pi/2) = \cos(3\pi/2) = 0$이고, 같은 항목의 (5)에 의해 $\sin \pi = \sin 3\pi = 0$이다. 따라서 $\gamma(\pi/2) = \gamma(3\pi/2) = (0, 0)$이다.

**3.** $L$이 양수이고 $\gamma$가 $L$-주기 곡선이라 하자. 그러면 $\gamma(L) = \gamma(0) = (1, 0)$이므로 $\cos L = 1$이고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해 $L \in 2\pi\mathbb{Z}$이다. $L > 0$이므로 $2\pi \le L$이다. 그러면 $0 \le \pi/2 < 3\pi/2 < L$이고 2에 의해 $\gamma(\pi/2) = \gamma(3\pi/2)$이므로, [[periodic-curve|주기 곡선]]의 정의에 의해 $\gamma$는 단순 $L$-주기 곡선이 아니다. $L$-주기 곡선이 아닌 $L$에 대해서는 처음부터 단순 $L$-주기 곡선이 아니다.

$\gamma$의 상은 원점에서 스스로 엇갈리는 8자 모양이다. 원점을 지나는 두 시각 $\pi/2$, $3\pi/2$의 차 $\pi$는 주기가 아니다($\cos(0 + \pi) = -1 \ne \cos 0$).
:::

:::exercise[단위 접벡터의 차수가 한 단계 낮아지는 곡선]
$x$에서의 값이 $u(x) = |x|^3$인 $u : \mathbb{R} \to \mathbb{R}$와 $t$에서의 값이 $\gamma(t) = (t, u(t))$인 곡선 $\gamma : \mathbb{R} \to \mathbb{R}^2$를 생각한다.

1. $u$가 $2$번 연속미분가능하고 $u'(x) = 3x|x|$, $u''(x) = 6|x|$이며, $u''$은 $0$에서 미분가능하지 않음을 보여라. 따라서 $\gamma$는 $2$번 연속미분가능한 정칙 곡선이지만 $3$번 연속미분가능하지 않다.
2. $\mathbf{t}_\gamma$의 둘째 성분 $w$가 연속미분가능하고 $w'(t) = 6|t|\,(1 + 9t^4)^{-3/2}$임을 보여라.
3. $w'$이 $0$에서 미분가능하지 않음을 보이고, [[regular-curve|정칙 곡선과 단위 접벡터]]의 (2)의 (i)의 "$k - 1$번"을 "$k$번"으로 바꿀 수 없음을 설명하라.
:::

:::solution
**1.** $0 < x$이면 $x$의 근방에서 $u$는 $x^3$과 같고, $x < 0$이면 $-x^3$과 같으므로, [[derivative|미분계수와 도함수]]의 정의(미분계수는 근방에서의 값으로 정해진다)에 의해 $u'(x)$는 차례로 $3x^2$, $-3x^2$이고, 둘 다 $3x|x|$이다. $x = 0$에서는 $h \ne 0$일 때
$$
\frac{u(h) - u(0)}{h} = \frac{|h|^3}{h} = h|h|
$$
이고 그 절댓값 $h^2$은 $h \to 0$에서 $0$으로 가므로 $u'(0) = 0 = 3 \cdot 0 \cdot |0|$이다. 같은 방법으로 $0$이 아닌 $x$에서 $u''(x) = 6|x|$이고, $u'(h)/h = 3|h| \to 0$이므로 $u''(0) = 0$이다. $u''(x) = 6|x|$은 연속이므로 $u$는 $2$번 연속미분가능하다. 한편 $h \ne 0$이면
$$
\frac{u''(h) - u''(0)}{h} = \frac{6|h|}{h}
$$
는 $h > 0$이면 $6$, $h < 0$이면 $-6$이어서 $h \to 0$에서 극한이 없다. 따라서 $u''$은 $0$에서 미분가능하지 않고 $u$는 $3$번 연속미분가능하지 않다. [[regular-curve|정칙 곡선과 단위 접벡터]]의 (4)의 (iii)에 의해 $\gamma$는 $2$번 연속미분가능한 정칙 곡선이고 $\gamma'(t) = (1, 3t|t|)$이다. 둘째 성분이 $u$이므로 $\gamma$는 $3$번 연속미분가능하지 않다.

**2.** $(3t|t|)^2 = 9t^4$이므로 $\lVert \gamma'(t) \rVert = \sqrt{1 + 9t^4}$이고
$$
\begin{aligned}
\mathbf{t}_\gamma(t) &= \frac{(1,\ 3t|t|)}{\sqrt{1 + 9t^4}}, \\
w(t) &= 3t|t|\,(1 + 9t^4)^{-1/2}
\end{aligned}
$$
이다. 1의 계산에서 $t$에서의 값이 $3t|t|$인 함수는 $u'$이고 그 도함수는 $6|t|$이다. [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (6)에 의해 $(1 + 9t^4)^{-1/2}$은 연속미분가능하고 도함수는 $-\tfrac{1}{2}(1 + 9t^4)^{-3/2} \cdot 36t^3$이다. 곱의 법칙([[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (4))과 $t|t| \cdot t^3 = t^4|t|$에 의해
$$
\begin{aligned}
w'(t) &= 6|t|(1 + 9t^4)^{-1/2} \\
&\quad - 54t^4|t|(1 + 9t^4)^{-3/2} \\
&= 6|t|(1 + 9t^4)^{-3/2} \\
&\quad \cdot \bigl((1 + 9t^4) - 9t^4\bigr) \\
&= 6|t|\,(1 + 9t^4)^{-3/2}
\end{aligned}
$$
이다. 이 함수는 연속이므로 $w$는 연속미분가능하다. 이것은 [[regular-curve|정칙 곡선과 단위 접벡터]]의 (2)의 (i)($k = 2$이면 $\mathbf{t}_\gamma$는 $1$번 연속미분가능하다)과 맞는다.

**3.** $h \ne 0$이면
$$
\frac{w'(h) - w'(0)}{h} = \frac{6|h|}{h}\,(1 + 9h^4)^{-3/2}
$$
이고, $h \to 0$에서 $(1 + 9h^4)^{-3/2} \to 1$이므로 이 값은 $h > 0$ 쪽에서 $6$에, $h < 0$ 쪽에서 $-6$에 가까워진다. 따라서 극한이 없고 $w'$은 $0$에서 미분가능하지 않다. 곧 $\mathbf{t}_\gamma$는 $2$번 연속미분가능하지 않다.

$\gamma$는 $k = 2$인 경우의 정칙 곡선인데 $\mathbf{t}_\gamma$는 $1$번만 연속미분가능하다. 따라서 (2)의 (i)의 결론을 "$\mathbf{t}_\gamma$는 $k$번 연속미분가능하다"로 바꾸면 이 곡선에서 거짓이다. $\mathbf{t}_\gamma$의 식에 $\gamma'$이 들어가므로 미분할 수 있는 횟수가 하나 줄어든다.
:::
