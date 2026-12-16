---
title: 원, 나선, 사이클로이드와 삼차 포물선
title_en: The Circle, the Helix, the Cycloid and the Cubic Parabola
aliases: [나선, 원기둥 나선, 사이클로이드, 삼차 포물선, helix, circular helix, cycloid, cubic parabola]
kind: proposition
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "원 곡선 c̃_{p,r} 을 0 에서 호의 길이로 다시 매긴 곡선은 u 에서의 값이 c̃_{p,r}(u/r) 인 2πr-주기 단위 속력 곡선이고 가속도의 노름은 늘 1/r 이다. a > 0 일 때 나선 𝔥_{a,b}(t) = (a cos t, a sin t, bt) 는 속력이 늘 √(a² + b²) 인 정칙 곡선이고, 호의 길이로 다시 매긴 곡선은 𝔥_{a,b}(u/√(a² + b²)) 이며 가속도의 노름은 늘 a/(a² + b²) 이다. b = 0 이면 2π-주기 곡선이고 b ≠ 0 이면 단사이다. 사이클로이드 (t − sin t, 1 − cos t) 는 모든 k 에서 k번 연속미분가능하지만 도함수가 0 이 되는 점이 정확히 2πℤ 이고, 같은 삼차 포물선을 그리는 (t, t³) 와 (t³, t⁹) 가운데 앞의 것만 정칙 곡선이다."
requires: [interval, real-valued-function, power-of-a-real-number, nth-root, derivative-rules, derivative-of-power, standard-inner-product, norm-in-inner-product-space, cosine-and-sine, derivatives-of-cosine-and-sine, periodicity-of-trigonometric-functions, oriented-integral, curves-and-mean-value-inequality, circle-curve, rules-for-higher-derivatives-of-real-functions, k-times-continuously-differentiable-curve, regular-curve, periodic-curve, regular-reparametrization, arc-length-parametrization-of-regular-curve, unit-speed-curve-acceleration]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "1 Definitions, C Parametrized curves, p.12, curves.tex:136–138; D Smooth curves, Exercise 1.6 와 Exercise 1.7, p.13, curves.tex:196–222; 2 Length, D Arc-length parametrization, Exercise 2.12, p.20, length-new.tex:260–264; 3 Curvature, E Total curvature, Exercise 3.9, p.31, curve-curvature-new.tex:159–163; Semisolutions 1.6, 1.7, p.185, sol-new.tex:63–66, 68–70; Semisolutions 2.12, p.187, sol-new.tex:249–256"
    checked: original
    note: "출처 Exercise 2.12 는 helix γ_{a,b}(t) = (a·cos t, a·sin t, b·t) 를 호의 길이로 다시 매기라고 한다. (2)의 나선 𝔥_{a,b} 는 같은 식이고(이 항목은 a > 0 으로 둔다), (2)의 (ii)가 그 답이다. 출처의 Semisolutions 2.12 는 a ≠ 0 이거나 b ≠ 0 이어야 한다고 적고 |γ′(t)| ≡ √(a² + b²) 를 보이라고 한 뒤 's = t/√(a² + b²) is an arc-length parameter', 'substitute s·√(a² + b²) for t' 라고 적는다. 이 항목의 계산으로는 호의 길이 함수가 s_{𝔥,0}(t) = √(a² + b²)·t 이고 t = u/√(a² + b²) 를 넣는다((2)의 (ii)). 출처 Exercise 3.9 는 같은 helix 의 곡률과 tangent indicatrix, [0, 2π] 위의 전곡률을 구하라고 한다. (2)의 (i)의 단위 접벡터와 (iii)의 가속도의 노름 a/(a² + b²) 은 그 계산의 일부와 같다. 출처 Exercise 1.6 은 γ_ℓ(t) = (t + ℓ·sin t, ℓ·cos t) 가 smooth, regular, simple 인 ℓ 을 묻는다. (3)의 사이클로이드는 γ_{−1} 을 (0, 1) 만큼 평행이동한 곡선이고, (3)의 (ii)는 ℓ = −1 일 때 regular 가 아님을 보이는 계산과 같다. 출처 Exercise 1.7 은 삼차 포물선 y = x³ 의 smooth 이지만 regular 가 아닌 매개화를 찾으라고 한다. (4)의 (ii)의 (t³, t⁹) 가 그런 매개화이다. 해답 쪽(p.185)은 't ↦ (t, t³) is smooth and regular' 라고 적고 한 점에서 속력이 0 이 되도록 고치라고 한다. (4)의 (i)이 앞의 문장이고 (4)의 (ii), (iii)이 그 고침이다. 해답 쪽은 Exercise 1.6 에 대해 regular 를 보이려면 γ′_ℓ ≠ 0 을 확인하라고 적는다. (1)의 원은 출처가 C 절(p.12)에서 단위원을 2π-주기 매개화 γ(t) = (cos t, sin t) 로 나타내는 예에 중심과 반지름을 더한 것이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 단원 글의 거짓 문장 하나와 근거 없던 반례 문장을 고치고 출처 Semisolutions 2.12 의 오식을 메모에 적음"
updated: 2026-12-16
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 코사인과 사인은 [[cosine-and-sine|코사인과 사인]], $2\pi\mathbb{Z}$는 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 것이고, 원 곡선 $\tilde{c}_{p,r}$은 [[circle-curve|원 곡선]]의 것이다. 곡선과 그 도함수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이고, $k$번 연속미분가능한 곡선과 $\gamma''$은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], 정칙 곡선과 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]], $L$-주기 곡선은 [[periodic-curve|주기 곡선]]의 것이다. 다시 매긴 곡선은 [[regular-reparametrization|정칙 곡선의 다시 매기기]], 단위 속력 곡선, $s_{\gamma, t_0}$, "$t_0$에서 호의 길이로 다시 매긴 곡선"은 [[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]], 가속도는 [[unit-speed-curve-acceleration|단위 속력 곡선의 가속도는 속도에 수직이다]]의 것이다.

**나선.** $a$가 양수이고 $b$가 실수일 때, 곡선 $\mathfrak{h}_{a,b} : \mathbb{R} \to \mathbb{R}^3$을
$$
\mathfrak{h}_{a,b}(t) = (a\cos t,\ a\sin t,\ bt)
$$
로 정하고 **나선**(helix)이라 한다. 아래에서 $c = \sqrt{a^2 + b^2}$으로 둔다.

**사이클로이드와 삼차 포물선.** $t$에서의 값이 $(t - \sin t,\ 1 - \cos t)$인 곡선 $\mathbb{R} \to \mathbb{R}^2$를 **사이클로이드**(cycloid)라 하고, 집합 $\{(x, x^3) : x \in \mathbb{R}\} \subseteq \mathbb{R}^2$를 **삼차 포물선**(cubic parabola)이라 한다.

다음이 성립한다. 아래에서 $k$는 자연수이다.

1. (원) $p \in \mathbb{R}^2$이고 $r$가 양수라 하자.
   - (i) $\tilde{c}_{p,r}$은 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고 속력은 늘 $r$이며, 단순 $2\pi$-주기 곡선이고 한 주기의 길이는 $2\pi r$이다.
   - (ii) $s_{\tilde{c}_{p,r}, 0}(t) = rt$이고, $\tilde{c}_{p,r}$을 $0$에서 호의 길이로 다시 매긴 곡선 $\beta : \mathbb{R} \to \mathbb{R}^2$는 $\beta(u) = \tilde{c}_{p,r}(u/r)$인 곡선이다. $\beta$는 모든 $k$에서 $k$번 연속미분가능한 단위 속력 곡선이고, $2\pi r$-주기 곡선이며, 한 주기의 길이는 $2\pi r$이다.
   - (iii) 모든 실수 $u$에서 $\beta''(u) = -r^{-1}(\cos(u/r),\ \sin(u/r))$이고 $\lVert \beta''(u) \rVert = 1/r$이다.
2. (나선) $a$가 양수이고 $b$가 실수라 하자.
   - (i) $\mathfrak{h}_{a,b}$는 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이다. 모든 실수 $t$에서
     $$
     \begin{aligned}
     &\mathfrak{h}_{a,b}'(t) \\
     &\quad = (-a\sin t,\ a\cos t,\ b), \\
     &\mathfrak{h}_{a,b}''(t) \\
     &\quad = (-a\cos t,\ -a\sin t,\ 0)
     \end{aligned}
     $$
     이고, 속력은 늘 $c$, $\mathbf{t}_{\mathfrak{h}_{a,b}}(t) = c^{-1}\mathfrak{h}_{a,b}'(t)$이며, $\langle \mathfrak{h}_{a,b}'(t), \mathfrak{h}_{a,b}''(t) \rangle = 0$이다.
   - (ii) $s_{\mathfrak{h}_{a,b}, 0}(t) = ct$이고, $\mathfrak{h}_{a,b}$를 $0$에서 호의 길이로 다시 매긴 곡선 $\beta : \mathbb{R} \to \mathbb{R}^3$은 $\beta(u) = \mathfrak{h}_{a,b}(u/c)$인 곡선이다.
   - (iii) 모든 실수 $u$에서 $\beta''(u) = c^{-2}\,\mathfrak{h}_{a,b}''(u/c)$이고 $\lVert \beta''(u) \rVert = a/(a^2 + b^2)$이다.
   - (iv) $b = 0$이면 $\mathfrak{h}_{a,0}$은 $2\pi$-주기 곡선이다. $b \ne 0$이면 $\mathfrak{h}_{a,b}$는 단사이고, 어떤 양수 $L$에 대해서도 $L$-주기 곡선이 아니다.
3. (사이클로이드) $\gamma(t) = (t - \sin t,\ 1 - \cos t)$로 정한 $\gamma : \mathbb{R} \to \mathbb{R}^2$에 대하여
   - (i) $\gamma$는 모든 $k$에서 $k$번 연속미분가능하고, 모든 실수 $t$에서 $\gamma'(t) = (1 - \cos t,\ \sin t)$, $\lVert \gamma'(t) \rVert^2 = 2 - 2\cos t$이다.
   - (ii) $\gamma'(t) = 0_{\mathbb{R}^2}$인 것은 정확히 $t \in 2\pi\mathbb{Z}$일 때이다. 따라서 $\gamma$는 정칙 곡선이 아니다.
   - (iii) $J$가 구간이고 $J \cap 2\pi\mathbb{Z} = \varnothing$이면 $\gamma|_J$는 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이다. 예를 들어 정수 $m$에 대하여 $J = (2\pi m, 2\pi(m + 1))$이 그렇다.
4. (삼차 포물선)
   - (i) $\gamma(t) = (t, t^3)$으로 정한 $\gamma : \mathbb{R} \to \mathbb{R}^2$는 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고, 그 상은 삼차 포물선이다.
   - (ii) $\eta(t) = (t^3, t^9)$로 정한 $\eta : \mathbb{R} \to \mathbb{R}^2$는 모든 $k$에서 $k$번 연속미분가능하고 상은 삼차 포물선이지만, $\eta'(0) = 0_{\mathbb{R}^2}$이므로 정칙 곡선이 아니다.
   - (iii) $q(t) = t^3$으로 정한 $q : \mathbb{R} \to \mathbb{R}$는 전단사이고 모든 $k$에서 $k$번 연속미분가능하며 $\eta = \gamma \circ q$이다. $q'(0) = 0$이므로 $q$는 가역 다시 매기기가 아니다.
:::

:::english
1. (Circle) $\tilde{c}_{p,r}$ has speed $r$; its arc-length reparametrization from $0$ is the curve with value $\tilde{c}_{p,r}(u/r)$ at $u$, a $2\pi r$-periodic unit-speed curve whose acceleration has norm $1/r$.
2. (Helix) For $a > 0$, the helix $\mathfrak{h}_{a,b}(t) = (a\cos t, a\sin t, bt)$ is regular with constant speed $c = \sqrt{a^2 + b^2}$, $\langle \mathfrak{h}', \mathfrak{h}'' \rangle = 0$, its arc-length reparametrization from $0$ is the curve with value $\mathfrak{h}_{a,b}(u/c)$ at $u$, and its acceleration has norm $a/(a^2 + b^2)$. It is $2\pi$-periodic if $b = 0$ and injective if $b \ne 0$.
3. (Cycloid) $(t - \sin t, 1 - \cos t)$ is $k$ times continuously differentiable for every $k$, and its derivative vanishes exactly on $2\pi\mathbb{Z}$; it is regular on every interval avoiding $2\pi\mathbb{Z}$.
4. (Cubic parabola) $(t, t^3)$ is regular, while $(t^3, t^9) = (t, t^3) \circ q$ with $q(t) = t^3$ has the same image but vanishing velocity at $0$; $q$ is a bijection but not an invertible reparametrization.
:::

## 직관

원과 나선은 빠르기가 일정한 곡선이어서 호의 길이로 다시 매기기가 매개변수를 상수배하는 것으로 끝납니다. 나선은 원을 따라 돌면서 위로 일정하게 올라가므로, 위에서 내려다본 운동의 빠르기 $a$와 올라가는 빠르기 $|b|$가 직각으로 합쳐져 빠르기 $\sqrt{a^2 + b^2}$이 됩니다. 단위 속력으로 다시 매기면 가속도는 원의 중심축을 향하고 크기는 $a/(a^2 + b^2)$입니다. $b = 0$이면 반지름 $a$인 원의 $1/a$이고, $|b|$가 커질수록 작아집니다.

사이클로이드는 반지름 $1$인 바퀴가 미끄러지지 않고 굴러갈 때 바퀴 위 한 점이 그리는 곡선입니다. 그 점이 바닥에 닿는 순간($t \in 2\pi\mathbb{Z}$)에는 바퀴의 굴러가는 빠르기와 도는 빠르기가 상쇄되어 속도가 $0$이 되고, 그림에는 뾰족한 점이 보입니다. 삼차 포물선의 예는 그림이 매끄러워도 매개화가 멈추는 점이 있을 수 있다는 것을 보여 줍니다. 정칙 곡선인지는 그림이 아니라 매개화가 정합니다.

## 증명

:::idea
성분마다 미분해 속도를 구하고, 속력이 $0$이 되는 점을 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]으로 찾는다. 속력이 상수이면 호의 길이 함수는 상수배이고, 가속도는 [[unit-speed-curve-acceleration|단위 속력 곡선의 가속도는 속도에 수직이다]]의 (2)로 구한다.
:::

:::proof
"규칙 (n)"은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]], "곡선 (n)"은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], "정칙 (n)"은 [[regular-curve|정칙 곡선과 단위 접벡터]], "주기 (n)"은 [[periodic-curve|주기 곡선]], "호 (n)"은 [[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]], "가속도 (n)"은 [[unit-speed-curve-acceleration|단위 속력 곡선의 가속도는 속도에 수직이다]], "삼각 (n)"은 [[cosine-and-sine|코사인과 사인]], "도함수 (n)"은 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]], "노름 (n)"은 [[norm-in-inner-product-space|노름]]의 번호이다. 곡선의 도함수는 성분마다의 도함수이다([[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 정의). 성분 함수의 도함수는 도함수 (1), [[derivative-of-power|거듭제곱 함수의 미분]]의 (1)과 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)으로 구한다. 도함수 (2)에 의해 $\cos$와 $\sin$은 무한 번 미분가능하므로, 규칙 (1)의 (iv), (2), (3)에 의해 $\cos$, $\sin$, 일차함수와 그 상수배·합·곱은 모든 $k$에서 $k$번 연속미분가능하다. 따라서 아래 네 곡선의 성분 함수는 모두 그렇고, 곡선들은 정의에 의해 모든 $k$에서 $k$번 연속미분가능하다.

**(1).** (i)은 정칙 (4)의 (ii)와 주기 (7)이다. (ii) 속력이 상수 $r$이므로 [[oriented-integral]]의 (4)에 의해 $s_{\tilde{c}_{p,r}, 0}(t) = \int_0^t r = rt$이고, 그 상은 $\mathbb{R}$, 역함수 $h$는 $h(u) = u/r$이다. 호 (2)의 (ii)에 의해 $\beta = \tilde{c}_{p,r} \circ h$는 모든 $k$에서 $k$번 연속미분가능한 단위 속력 곡선이다. 주기 (5)의 (iv)를 양수 $1/r$에 쓰면 $\beta$는 $2\pi r$-주기 곡선이고 한 주기의 길이는 $\tilde{c}_{p,r}$의 것, 곧 $2\pi r$이다. (iii) 정칙 (4)의 (ii)에 의해 $\mathbf{t}_{\tilde{c}_{p,r}}(t) = (-\sin t, \cos t)$이므로 도함수 (1)에 의해 $\mathbf{t}_{\tilde{c}_{p,r}}'(t) = (-\cos t, -\sin t)$이다. 가속도 (2)를 $g = h$로 쓰면($h$는 호 (2)의 (i)에 의해 가역 다시 매기기이다) $t = u/r$에서 $\beta''(u) = r^{-1}(-\cos t, -\sin t)$이다. 노름 (8)과 삼각 (4)에 의해 $\lVert (-\cos t, -\sin t) \rVert = 1$이므로 $\lVert \beta''(u) \rVert = 1/r$이다.

**(2).** (i) 성분마다 미분하면 $\mathfrak{h}_{a,b}'$과 $\mathfrak{h}_{a,b}''$의 식이 나온다($\mathfrak{h}_{a,b}'' = (\mathfrak{h}_{a,b}')'$은 곡선 (1)의 (ii)). 노름 (8)과 삼각 (4)에 의해
$$
\begin{aligned}
&\lVert \mathfrak{h}_{a,b}'(t) \rVert^2 \\
&\quad = a^2(\sin t)^2 + a^2(\cos t)^2 + b^2 \\
&\quad = a^2 + b^2
\end{aligned}
$$
이므로 속력은 $c$이고, $0 < a$이므로 $0 < c$이다. 따라서 $\mathfrak{h}_{a,b}$는 정칙 곡선이고 단위 접벡터는 정의에서 $c^{-1}\mathfrak{h}_{a,b}'(t)$이다. 또
$$
\begin{aligned}
&\langle \mathfrak{h}_{a,b}'(t), \mathfrak{h}_{a,b}''(t) \rangle \\
&\quad = a^2 \sin t \cos t - a^2 \cos t \sin t \\
&\qquad + 0 = 0
\end{aligned}
$$
이다. (ii) (1)의 (ii)와 같이 $s_{\mathfrak{h}_{a,b}, 0}(t) = \int_0^t c = ct$이고 그 상은 $\mathbb{R}$, 역함수 $h$는 $h(u) = u/c$이다. (iii) 가속도 (2)를 $g = h$로 쓴다. $t = u/c$에서 (i)에 의해 $\langle \mathbf{t}_{\mathfrak{h}_{a,b}}(t), \mathfrak{h}_{a,b}''(t) \rangle = c^{-1} \cdot 0 = 0$이므로 $\beta''(u) = c^{-2}\mathfrak{h}_{a,b}''(t)$이고, 노름 (3), (8)과 삼각 (4)에 의해 $\lVert \mathfrak{h}_{a,b}''(t) \rVert = a$이므로 $\lVert \beta''(u) \rVert = a/c^2 = a/(a^2 + b^2)$이다. (iv) $b = 0$이면 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (4)에 의해($2\pi \in 2\pi\mathbb{Z}$) 모든 $t$에서 $\cos(t + 2\pi) = \cos t$, $\sin(t + 2\pi) = \sin t$이므로 $\mathfrak{h}_{a,0}(t + 2\pi) = \mathfrak{h}_{a,0}(t)$이다. $b \ne 0$이고 $\mathfrak{h}_{a,b}(t) = \mathfrak{h}_{a,b}(t')$이면 셋째 성분에서 $bt = bt'$이므로 $t = t'$이다. 따라서 양수 $L$에 대하여 $\mathfrak{h}_{a,b}(0 + L) \ne \mathfrak{h}_{a,b}(0)$이고, $\mathfrak{h}_{a,b}$는 $L$-주기 곡선이 아니다.

**(3).** (i) 성분마다 미분하면 $\gamma'(t) = (1 - \cos t, \sin t)$이고, 노름 (8)과 삼각 (4)에 의해
$$
\begin{aligned}
&\lVert \gamma'(t) \rVert^2 \\
&\quad = 1 - 2\cos t + (\cos t)^2 + (\sin t)^2 \\
&\quad = 2 - 2\cos t
\end{aligned}
$$
이다. (ii) $\gamma'(t) = 0_{\mathbb{R}^2}$이면 첫째 성분에서 $\cos t = 1$이므로 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해 $t \in 2\pi\mathbb{Z}$이다. 거꾸로 $t \in 2\pi\mathbb{Z}$이면 같은 (3)에 의해 $\cos t = 1$이고 삼각 (6)에 의해 $\sin t = 0$이므로 $\gamma'(t) = 0_{\mathbb{R}^2}$이다. $0 \in 2\pi\mathbb{Z}$이므로 $\gamma'(0) = 0_{\mathbb{R}^2}$이고 $\gamma$는 정칙 곡선이 아니다. (iii) 곡선 (1)의 (iv)에 의해 $\gamma|_J$는 모든 $k$에서 $k$번 연속미분가능하고 도함수는 $\gamma'|_J$이며, (ii)에 의해 그 값은 $0_{\mathbb{R}^2}$이 아니다. $2\pi m < t < 2\pi(m + 1)$인 $t$는 $2\pi\mathbb{Z}$의 원소가 아니다. 정수 $j$에 대하여 $t = 2\pi j$이면 $m < j < m + 1$이 되어 정수 $j$가 없기 때문이다.

**(4).** (i) [[regular-curve|정칙 곡선과 단위 접벡터]]의 (4)의 (iii)을 모든 $k$에서 $k$번 연속미분가능한 함수 $u(x) = x^3$에 쓴다. 그 상은 정의에서 $\{(x, x^3) : x \in \mathbb{R}\}$이다. (iii) 먼저 $q$가 전단사임을 보인다. $0 \le x$이면 [[nth-root|n제곱근]]의 (1)에 의해 $q(\sqrt[3]{x}) = x$이고, $x < 0$이면 $q(-\sqrt[3]{-x}) = -(-x) = x$이므로 $q$는 전사이다. $q(t) = q(t')$이라 하자. $0 \le t$이면 $0 \le t^3$이고 $t < 0$이면 $t^3 < 0$이므로 $t$와 $t'$은 둘 다 $0$ 이상이거나 둘 다 음수이다. 앞의 경우 $n$제곱근의 (1)의 유일성에 의해 $t = t'$이고, 뒤의 경우 $(-t)^3 = (-t')^3$에 같은 것을 쓰면 $t = t'$이다. [[power-of-a-real-number|실수의 거듭제곱]]의 (2)의 (ii)에 의해 $\gamma(q(t)) = (t^3, (t^3)^3) = (t^3, t^9) = \eta(t)$이다. $q'(t) = 3t^2$이므로 $q'(0) = 0$이고, 가역 다시 매기기의 정의의 (iii)을 만족하지 않는다. (ii) 성분마다 미분하면 $\eta'(t) = (3t^2, 9t^8)$이고 $\eta'(0) = 0_{\mathbb{R}^2}$이다. $\eta = \gamma \circ q$이고 $q$가 전사이므로 $\eta$의 상은 $\gamma$의 상, 곧 삼차 포물선이다. $\blacksquare$
:::

## 예시와 반례

:::example[나선의 한 바퀴의 길이]
$\mathfrak{h}_{a,b}|_{[0, 2\pi]}$의 길이는 [[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]]의 (1)의 (iii)에 의해 $s_{\mathfrak{h}_{a,b}, 0}(2\pi) - s_{\mathfrak{h}_{a,b}, 0}(0) = 2\pi\sqrt{a^2 + b^2}$이다. 예를 들어 $a = 3$, $b = 4$이면 $c = 5$이고 한 바퀴의 길이는 $10\pi$이며, 그동안 높이는 $8\pi$만큼 올라간다. 위에서 내려다본 원의 둘레 $6\pi$와 높이 $8\pi$를 두 변으로 하는 직각삼각형의 빗변 $10\pi$와 같다.
:::

:::counterexample[한 주기로 제한한 사이클로이드는 정칙 곡선이 아니다]
(3)의 사이클로이드를 닫힌구간 $[0, 2\pi]$로 제한한 곡선은 두 끝점 $0$, $2\pi$에서 도함수가 $0_{\mathbb{R}^2}$이므로 정칙 곡선이 아니다. 열린구간 $(0, 2\pi)$로 제한하면 (3)의 (iii)에 의해 정칙 곡선이다. 그 위에서 속력 $\sqrt{2 - 2\cos t}$는 양수이지만 얼마든지 작아진다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (3)에 의해 $2 - 2\cos t = 2|\cos 0 - \cos t| \le 2t$이므로, $0 < t < 2\pi$이면 속력은 $\sqrt{2t}$ 이하이다.
:::

## 확인 질문

:::check[나선에서 $b$를 $-b$로 바꾸면 호의 길이로 다시 매긴 곡선의 가속도의 노름은 바뀌는가?]
바뀌지 않는다. (2)의 (iii)의 값 $a/(a^2 + b^2)$은 $b^2$에만 기댄다. $b \ne 0$이면 셋째 성분이 $bt$에서 $-bt$로 바뀌어 감기는 방향이 거꾸로 되지만, $\mathfrak{h}_{a,b}''$은 셋째 성분이 $0$이라 그대로이다.
:::

:::check[(4)의 (ii)의 $\eta$를 $(0, \infty)$로 제한하면 정칙 곡선인가?]
그렇다. $0 < t$이면 $3t^2 > 0$이므로 $\eta'(t) \ne 0_{\mathbb{R}^2}$이고, [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (1)의 (iv)에 의해 제한의 도함수는 $\eta'$의 제한이다. 도함수가 $0_{\mathbb{R}^2}$이 되는 곳은 $t = 0$ 하나뿐이다.
:::
