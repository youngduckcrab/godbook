---
title: 회전 지수의 예
title_en: Examples of Rotation Indices
aliases: [원과 타원의 회전 지수, 8자 곡선의 회전 지수, 리마송의 회전 지수, rotation index of a circle, rotation index of a figure eight, rotation index of a limaçon]
kind: proposition
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "회전 지수를 계산하는 두 판정을 세운다. 속도를 복소수로 옮긴 값이 exp(i(2πmt/L + α)) 와 실수부가 양수인 주기함수의 곱이면 회전 지수는 m 이고, 단위 접벡터가 어떤 한 방향을 가리키지 않으면 회전 지수는 0 이다. 이것으로 원을 n 바퀴 도는 곡선은 n, 타원은 1, 8자 곡선은 0, 리마송은 2 임을 보인다. 리마송은 부호 곡률이 늘 양수인데도 회전 지수가 2 이다."
requires: [interval, polar-form, addition-law-of-complex-exponential, derivative-of-complex-valued-function, real-number-arithmetic, absolute-value, real-function-space, cosine-and-sine, derivatives-of-cosine-and-sine, trigonometric-addition-formulas, periodicity-of-trigonometric-functions, rules-for-higher-derivatives-of-real-functions, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-exponential-function, principal-logarithm, continuity-of-complex-operations, circle-from-interval, covering-map, exponential-covering-of-circle, curves-and-mean-value-inequality, k-times-continuously-differentiable-curve, regular-curve, periodic-curve, circle-curve, examples-of-curvature, plane-and-complex-plane, signed-curvature, angle-function-of-plane-curve, rotation-index]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "6 Signed curvature, C Total signed curvature, Exercise 6.4, p.57, plane-curves.tex:206–227; Exercise 6.6, p.59, plane-curves.tex:320–335; 풀이 p.191, sol-new.tex:829–877"
    checked: original
    note: "출처 Exercise 6.6 은 (a) 전부호곡률이 0 인 매끄러운 닫힌 평면 곡선, (b) 전부호곡률과 전곡률이 모두 10π 인 곡선, (c) 전부호곡률이 2π 이고 전곡률이 4π 인 곡선을 그리게 하고, 풀이(p.191)는 그림으로 답한다. (a)의 그림은 8자 모양의 곡선이고 (b)의 그림은 고리가 다섯 개인 곡선이다. (5)의 8자 곡선은 (a)와 같은 모양에서 회전 지수 0 을 식으로 계산한 것이고, (6)의 리마송은 (b)처럼 부호 곡률이 0 이상인 채 고리를 가져 회전 지수가 1 보다 큰 곡선이다(고리가 하나이고 회전 지수는 2). 출처 Exercise 6.4 의 풀이(p.191)는 트로코이드의 속도 γ′_a 가 원을 따라 돈다는 것을 관찰해 전부호곡률을 구한다. (1)의 판정은 같은 발상을 속도를 복소수로 옮긴 식으로 적은 것이고, (4)의 타원과 (6)의 리마송의 속도도 원을 도는 항과 그보다 짧은 항의 합으로 적힌다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(각 함수의 미분가능성 증명 통독). 출처 번호 하나를 원문과 대조해 고치고 경계 경우 설명 문장을 보완"
updated: 2026-12-16
---

:::statement
$\mathbb{R}^2$, 사상 $\varpi$, 원 $\mathbb{T}$, $e : \mathbb{R} \to \mathbb{T}$는 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 것이고, 주 로그 $\operatorname{Log}$와 그 정의역 $\Omega$는 [[principal-logarithm|주 로그]]의 것이다. $L$-주기 곡선과 단순 $L$-주기 곡선은 [[periodic-curve|주기 곡선]], 정칙 곡선과 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]], 부호 곡률 $k_\gamma$는 [[signed-curvature|부호 곡률]], 각 함수는 [[angle-function-of-plane-curve|평면 곡선의 각 함수]], 회전 지수는 [[rotation-index|회전 지수]]의 것이다. 원 곡선 $\tilde{c}_{p,r}$는 [[circle-curve|원 곡선]]의 것이다.

다음이 성립한다. (1)과 (2)에서 $L$은 양의 실수이고 $\gamma : \mathbb{R} \to \mathbb{R}^2$는 연속미분가능한 $L$-주기 정칙 곡선이다.

1. (판정: 원을 도는 인수) 정수 $m$, 실수 $\alpha$와 연속함수 $w : \mathbb{R} \to \mathbb{C}$가 있어, 모든 실수 $t$에서 $w(t + L) = w(t)$이고 $0 < \operatorname{Re} w(t)$이며
   $$
   \begin{aligned}
   &\varpi\bigl(\gamma'(t)\bigr) \\
   &\quad = \exp\!\Bigl(i\Bigl(\frac{2\pi m t}{L} + \alpha\Bigr)\Bigr)\, w(t)
   \end{aligned}
   $$
   라 하자. 그러면 $t$에서의 값이 $\dfrac{2\pi m t}{L} + \alpha + \operatorname{Im} \operatorname{Log} w(t)$인 함수는 $\gamma$의 각 함수이고, 주기 $L$에 대한 $\gamma$의 회전 지수는 $m$이다.
2. (판정: 피하는 방향) $\mathbb{R}^2$의 단위벡터 $v$로서 모든 실수 $t$에서 $\mathbf{t}_\gamma(t) \ne v$인 것이 있으면, 주기 $L$에 대한 $\gamma$의 회전 지수는 $0$이다.
3. (원을 여러 바퀴) $p \in \mathbb{R}^2$, $r > 0$이고 $n$이 $0$이 아닌 정수라 하자. $t$에서의 값이 $\tilde{c}_{p,r}(nt)$인 곡선 $\mathbb{R} \to \mathbb{R}^2$는 모든 $k$에서 $k$번 연속미분가능한 $2\pi$-주기 정칙 곡선이고, 주기 $2\pi$에 대한 회전 지수는 $n$이다. 특히 $\tilde{c}_{p,r}$의 회전 지수는 $1$이고, $t$에서의 값이 $\tilde{c}_{p,r}(-t)$인 곡선의 회전 지수는 $-1$이다.
4. (타원) $a$, $b$가 양수이고 $\gamma(t) = (a\cos t, b\sin t)$라 하자. $\gamma$는 모든 $k$에서 $k$번 연속미분가능한 $2\pi$-주기 정칙 곡선이고, 모든 실수 $t$에서
   $$
   \begin{aligned}
   &k_\gamma(t) \\
   &\quad = \frac{ab}{\bigl(a^2\sin^2 t + b^2\cos^2 t\bigr)^{3/2}}
   \end{aligned}
   $$
   이고 $0 < k_\gamma(t)$이며, 주기 $2\pi$에 대한 회전 지수는 $1$이다.
5. (8자 곡선) $\gamma(t) = (\sin 2t, \sin t)$라 하자. $\gamma$는 모든 $k$에서 $k$번 연속미분가능한 $2\pi$-주기 정칙 곡선이고, 모든 실수 $t$에서 $\mathbf{t}_\gamma(t) \ne (1, 0)$이므로 주기 $2\pi$에 대한 회전 지수는 $0$이다. 모든 $t$에서
   $$
   k_\gamma(t) = \frac{\sin t\,\bigl(6 - 4\sin^2 t\bigr)}{\bigl(\cos^2 t + 4\cos^2 2t\bigr)^{3/2}}
   $$
   이므로 $0 < t < \pi$에서 $0 < k_\gamma(t)$이고 $\pi < t < 2\pi$에서 $k_\gamma(t) < 0$이다. $\gamma(0) = \gamma(\pi)$이므로 $\gamma$는 단순 $2\pi$-주기 곡선이 아니다.
6. (리마송) $\gamma(t) = \bigl((1 + 2\cos t)\cos t,\ (1 + 2\cos t)\sin t\bigr)$라 하자. $\gamma$는 모든 $k$에서 $k$번 연속미분가능한 $2\pi$-주기 정칙 곡선이고,
   $$
   \begin{aligned}
   \varpi\bigl(\gamma(t)\bigr) &= 1 + \exp(it) \\
   &\quad + \exp(2it)
   \end{aligned}
   $$
   이며, 모든 실수 $t$에서
   $$
   k_\gamma(t) = \frac{9 + 6\cos t}{(5 + 4\cos t)^{3/2}}
   $$
   이고 $5/9 \le k_\gamma(t) \le 3$이다. 주기 $2\pi$에 대한 회전 지수는 $2$이다. $\gamma(2\pi/3) = \gamma(4\pi/3) = 0_{\mathbb{R}^2}$이므로 $\gamma$는 단순 $2\pi$-주기 곡선이 아니다.
:::

:::english
Let $\gamma : \mathbb{R} \to \mathbb{R}^2$ be a continuously differentiable $L$-periodic regular curve.

1. (Criterion) If $\varpi(\gamma'(t)) = \exp(i(2\pi mt/L + \alpha))\, w(t)$ with an integer $m$, a real $\alpha$ and a continuous $L$-periodic $w : \mathbb{R} \to \mathbb{C}$ with $\operatorname{Re} w > 0$, then $2\pi mt/L + \alpha + \operatorname{Im} \operatorname{Log} w(t)$ is an angle function and the rotation index is $m$.
2. (Criterion) If $\mathbf{t}_\gamma$ never takes some unit vector $v$ as a value, the rotation index is $0$.
3. The circle traversed $n$ times, $t \mapsto \tilde{c}_{p,r}(nt)$ ($n \ne 0$), has rotation index $n$ for the period $2\pi$; in particular the circle has $1$ and the reversed circle $-1$.
4. The ellipse $(a\cos t, b\sin t)$ has positive signed curvature $ab/(a^2\sin^2 t + b^2\cos^2 t)^{3/2}$ and rotation index $1$.
5. The figure eight $(\sin 2t, \sin t)$ is regular, its unit tangent never equals $(1, 0)$, so its rotation index is $0$; its signed curvature is $\sin t\,(6 - 4\sin^2 t)/(\cos^2 t + 4\cos^2 2t)^{3/2}$, positive on $(0, \pi)$ and negative on $(\pi, 2\pi)$; it is not simple.
6. The limaçon $((1 + 2\cos t)\cos t, (1 + 2\cos t)\sin t)$, with $\varpi(\gamma(t)) = 1 + e^{it} + e^{2it}$, has signed curvature $(9 + 6\cos t)/(5 + 4\cos t)^{3/2} \in [5/9, 3]$ and rotation index $2$; it passes through the origin at $t = 2\pi/3$ and $t = 4\pi/3$, so it is not simple.
:::

## 직관

회전 지수는 속도 벡터의 방향이 한 주기 동안 원점 둘레를 몇 바퀴 도는지입니다. 속도를 복소수로 옮겨 $\exp(i(\text{일정한 빠르기로 도는 각}))$과 "실수부가 늘 양수인 것"의 곱으로 쓸 수 있으면, 뒤의 인수는 오른쪽 반평면에 머물러 한 바퀴도 돌 수 없으므로 바퀴 수는 앞의 인수가 정합니다((1)). 타원과 리마송의 속도가 그렇게 적힙니다. 한편 진행 방향이 어떤 한 방향을 한 번도 가리키지 않으면, 원 위에 구멍이 하나 뚫려 있는 셈이라 방향이 원을 한 바퀴 돌 수 없고 회전 지수는 $0$입니다((2)). 8자 곡선은 오른쪽을 똑바로 향하는 순간이 없습니다.

리마송은 안쪽에 작은 고리가 있는 곡선입니다. 늘 왼쪽으로 돌지만 바깥 고리를 도는 동안 한 바퀴, 안쪽 고리를 도는 동안 또 한 바퀴를 돌아 회전 지수가 $2$입니다. 부호 곡률이 늘 양수라는 것만으로는 회전 지수가 $1$이라고 할 수 없다는 것을 이 곡선이 보여 줍니다([[rotation-index|회전 지수]]의 (7)은 $1$ 이상이라는 것까지만 말합니다).

## 증명

:::proof
"평면 (n)"은 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]], "로그 (n)"은 [[principal-logarithm|주 로그]], "각 함수 (n)"은 [[angle-function-of-plane-curve|평면 곡선의 각 함수]], "주기 (n)"은 [[periodic-curve|주기 곡선]], "부호 곡률 (n)"은 [[signed-curvature|부호 곡률]]의 번호이다.

**(1).** $\theta(t) = 2\pi mt/L + \alpha + \operatorname{Im} \operatorname{Log} w(t)$로 두자. 로그 (1)의 (i)에 의해 $w(t) \in \Omega$이므로 값이 정해지고, $\operatorname{Log}$와 $w$가 연속이므로 $\theta$는 연속이다. 로그 (3)에 의해 $\operatorname{Im} \operatorname{Log} w(t) \in \arg w(t)$이므로, [[polar-form|극형식과 편각]]의 정의에 의해 $w(t) = |w(t)|\exp(i\operatorname{Im} \operatorname{Log} w(t))$이다. 따라서 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]에 의해
$$
\varpi(\gamma'(t)) = |w(t)|\exp(i\theta(t))
$$
이다. [[cosine-and-sine|코사인과 사인]]의 (1), (4)에 의해 실수 $x$에서 $|\exp(ix)| = 1$이므로, [[modulus-of-complex-number]]의 (3)과 평면 (3)의 (i)에 의해 $\lVert \gamma'(t) \rVert = |\varpi(\gamma'(t))| = |w(t)|$이므로, 평면 (2)에 의해 $\varpi(\mathbf{t}_\gamma(t)) = \varpi(\gamma'(t))/|w(t)| = \exp(i\theta(t))$이고, 각 함수 (1)의 둘째 문장에 의해 $\mathbf{t}_\gamma(t) = (\cos\theta(t), \sin\theta(t))$이다. 따라서 $\theta$는 각 함수이다. $w(t + L) = w(t)$이므로 $\theta(t + L) - \theta(t) = 2\pi m$이고, 회전 지수는 $m$이다.

**(2).** 평면 (7)에 의해 $v = (\cos\phi, \sin\phi)$인 실수 $\phi$가 있다. $\tau = \phi/(2\pi) + 1/2$로 두면 $e(\tau) = \exp(i\phi)\exp(i\pi) = -\varpi(v)$이므로([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)) $-e(\tau) = \varpi(v)$이다. $u = \varpi \circ \mathbf{t}_\gamma$로 두면 평면 (1)에 의해 $\varpi$가 단사이므로 모든 $t$에서 $u(t) \ne -e(\tau)$이다. [[exponential-covering-of-circle|e 는 피복 사상이다]]의 (1)의 (ii)에 의해 $\psi_\tau \circ u : \mathbb{R} \to \mathbb{R}$는 연속이고 $e \circ \psi_\tau \circ u = u$이므로 $u$의 들어올림이며, 각 함수 (1)에 의해 $\theta = 2\pi\,\psi_\tau \circ u$는 $\gamma$의 각 함수이다. 주기 (2)에 의해 $\mathbf{t}_\gamma$는 $L$-주기이므로 $\theta(t + L) = \theta(t)$이고, 회전 지수는 $0$이다.

**(3).** $\eta(t) = \tilde{c}_{p,r}(nt)$로 두면 $\eta(t) = (p_1 + r\cos nt,\ p_2 + r\sin nt)$이다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (2)와 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (1)의 (iv), (2), (5)에 의해 성분 함수가 모든 $k$에서 $k$번 연속미분가능하므로 $\eta$도 그렇다. $\eta'(t) = (-nr\sin nt,\ nr\cos nt)$이고 노름이 $|n|r > 0$이므로 정칙 곡선이며, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 $2\pi$-주기 곡선이다. $\varpi(\eta'(t)) = nr(-\sin nt + i\cos nt) = nr\, i\exp(int) = \exp(i(nt + \pi/2))\,nr$이다. $0 < n$이면 (1)을 $m = n$, $\alpha = \pi/2$, $w \equiv nr$로, $n < 0$이면 $\exp(i\pi) = -1$을 써서 $m = n$, $\alpha = 3\pi/2$, $w \equiv |n|r$로 쓰면 회전 지수는 $n$이다. $n = 1$과 $n = -1$이 마지막 문장이다.

**(4).** 성분 함수가 모든 $k$에서 $k$번 연속미분가능하다는 것과 $2\pi$-주기는 (3)과 같고, 정칙과 부호 곡률의 분모는 [[examples-of-curvature|원, 나선, 그래프와 타원의 곡률]]의 (4)에서 온다. $\gamma'(t) = (-a\sin t,\ b\cos t)$, $\gamma''(t) = (-a\cos t,\ -b\sin t)$이므로
$$
\begin{aligned}
\det M_\gamma(t) &= (-a\sin t)(-b\sin t) \\
&\quad - (b\cos t)(-a\cos t) \\
&= ab
\end{aligned}
$$
이고 $\lVert \gamma'(t) \rVert^2 = a^2\sin^2 t + b^2\cos^2 t$이다. 정의에 넣으면 $k_\gamma$의 식이고 양수이다. 회전 지수는 $z = \exp(it)$로 쓸 때
$$
\begin{aligned}
\varpi(\gamma'(t)) &= -a\sin t + i\,b\cos t \\
&= i z \Bigl(\frac{a + b}{2} + \frac{b - a}{2}\,\overline{z}^{\,2}\Bigr)
\end{aligned}
$$
에서 온다. 오른쪽을 [[cosine-and-sine|코사인과 사인]]의 오일러 공식으로 전개하면 $iz = -\sin t + i\cos t$, $iz\overline{z}^{\,2} = i\overline{z} = \sin t + i\cos t$이므로 실수부는 $-\tfrac{a+b}{2}\sin t + \tfrac{b-a}{2}\sin t = -a\sin t$, 허수부는 $\tfrac{a+b}{2}\cos t + \tfrac{b-a}{2}\cos t = b\cos t$이다. $w(t) = \tfrac{a+b}{2} + \tfrac{b-a}{2}\exp(-2it)$는 연속이고 $2\pi$-주기이며
$$
\begin{aligned}
\operatorname{Re} w(t) &= \frac{a + b}{2} + \frac{b - a}{2}\cos 2t \\
&\ge \frac{a + b}{2} - \frac{|b - a|}{2} > 0
\end{aligned}
$$
이다(마지막 값은 $a$와 $b$ 가운데 작은 것). $iz = \exp(i(t + \pi/2))$이므로 (1)을 $m = 1$, $\alpha = \pi/2$에 쓰면 회전 지수는 $1$이다.

**(5).** 매끄러움과 $2\pi$-주기는 (3)과 같다. $\gamma'(t) = (2\cos 2t,\ \cos t)$이다. $\cos t = 0$이면 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 $\cos 2t = 2\cos^2 t - 1 = -1$이므로 $\gamma'(t) \ne 0_{\mathbb{R}^2}$이고, $\gamma$는 정칙 곡선이다. $\mathbf{t}_\gamma(t) = (1, 0)$이라면 둘째 성분에서 $\cos t = 0$이고 첫째 성분에서 $0 < 2\cos 2t$인데, 앞에서 $\cos 2t = -1$이므로 그럴 수 없다. (2)에 의해 회전 지수는 $0$이다. $\gamma''(t) = (-4\sin 2t,\ -\sin t)$이고 배각 공식 $\sin 2t = 2\sin t\cos t$, $\cos 2t = 1 - 2\sin^2 t$를 쓰면
$$
\begin{aligned}
\det M_\gamma(t) &= -2\cos 2t\sin t \\
&\quad + 4\cos t\sin 2t \\
&= \sin t\,\bigl(-2 + 4\sin^2 t \\
&\qquad + 8\cos^2 t\bigr) \\
&= \sin t\,\bigl(6 - 4\sin^2 t\bigr)
\end{aligned}
$$
이다. $6 - 4\sin^2 t \ge 2$이므로 $k_\gamma(t)$의 부호는 $\sin t$의 부호이다. $\gamma(0) = \gamma(\pi) = 0_{\mathbb{R}^2}$이고 $\pi - 0 \notin 2\pi\mathbb{Z}$이므로 주기 (6)의 (i)에 의해 단순 $2\pi$-주기 곡선이 아니다.

**(6).** 매끄러움과 $2\pi$-주기는 (3)과 같다. $z = \exp(it)$로 쓰면 오일러 공식에 의해 $\varpi(\gamma(t)) = (1 + 2\cos t)z = (1 + z + \overline{z})z = z + z^2 + 1$이다($z\overline{z} = 1$). [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]과 평면 (8)의 (i)에 의해
$$
\begin{aligned}
\varpi(\gamma'(t)) &= iz + 2iz^2 = iz^2\,(2 + \overline{z}) \\
&= \exp\bigl(i(2t + \pi/2)\bigr) \\
&\qquad \cdot (2 + \exp(-it))
\end{aligned}
$$
이다. $w(t) = 2 + \exp(-it)$는 연속이고 $2\pi$-주기이며 $\operatorname{Re} w(t) = 2 + \cos t \ge 1$이므로 $\gamma'(t) \ne 0_{\mathbb{R}^2}$이고, (1)에 의해 회전 지수는 $2$이다. 속력은 $|w(t)|$이고 $|w(t)|^2 = (2 + \cos t)^2 + \sin^2 t = 5 + 4\cos t$이다. 부호 곡률은 부호 곡률 (2)의 (i)과 평면 (5)의 (v)에 의해 $\det M_\gamma = \operatorname{Im}\bigl(\overline{\varpi(\gamma')}\,\varpi(\gamma'')\bigr)$로 계산한다. $\varpi(\gamma''(t)) = -z - 4z^2$이므로
$$
\begin{aligned}
&\overline{\varpi(\gamma')}\,\varpi(\gamma'') \\
&\quad = (-i\overline{z} - 2i\overline{z}^{\,2})(-z - 4z^2) \\
&\quad = i(1 + 4z + 2\overline{z} + 8)
\end{aligned}
$$
이고, 그 허수부는 $9 + 4\cos t + 2\cos t = 9 + 6\cos t$이다. 따라서 $k_\gamma(t) = (9 + 6\cos t)/(5 + 4\cos t)^{3/2}$이다.

$x = \cos t \in [-1, 1]$로 두고 $g(x) = (9 + 6x)(5 + 4x)^{-3/2}$의 도함수를 구하면
$$
\begin{aligned}
g'(x) &= \frac{6(5 + 4x) - 6(9 + 6x)}{(5 + 4x)^{5/2}} \\
&= \frac{-24 - 12x}{(5 + 4x)^{5/2}} < 0
\end{aligned}
$$
이므로 $g$는 $[-1, 1]$에서 순감소이고 $g(1) = 15/27 = 5/9 \le g(x) \le g(-1) = 3$이다. 끝으로 $\cos(2\pi/3) = \cos(4\pi/3) = -1/2$이므로 $1 + 2\cos t = 0$이 되어 $\gamma(2\pi/3) = \gamma(4\pi/3) = 0_{\mathbb{R}^2}$이고, $4\pi/3 - 2\pi/3 \notin 2\pi\mathbb{Z}$이므로 주기 (6)의 (i)에 의해 단순이 아니다. $\blacksquare$
:::

## 예시와 반례

:::example[적분으로 확인하는 리마송의 회전 지수]
[[rotation-index|회전 지수]]의 (4)에 의해 회전 지수의 $2\pi$배는 한 주기에서 $\lVert \gamma' \rVert\, k_\gamma$의 적분입니다. 리마송에서는 $\lVert \gamma'(t) \rVert\, k_\gamma(t) = (9 + 6\cos t)/(5 + 4\cos t)$이므로
$$
\int_0^{2\pi} \frac{9 + 6\cos t}{5 + 4\cos t}\,dt = 4\pi
$$
이어야 합니다. 실제로 $\dfrac{9 + 6\cos t}{5 + 4\cos t} = \dfrac{3}{2} + \dfrac{3/2}{5 + 4\cos t}$이고 $\int_0^{2\pi} \dfrac{dt}{5 + 4\cos t} = \dfrac{2\pi}{3}$이므로 $3\pi + \pi = 4\pi$입니다. 뒤의 적분은 이 강의의 도구로 계산하지 않고 값만 맞춰 봅니다. 회전 지수는 (6)에서 적분 없이 이미 구했습니다.
:::

:::counterexample[원점을 두 번 지나도 회전 지수는 다를 수 있다]
(5)의 8자 곡선과 (6)의 리마송은 둘 다 한 주기 안에서 원점을 두 번 지나 단순이 아니지만, 회전 지수는 $0$과 $2$로 다릅니다. 8자 곡선은 위쪽 고리를 왼쪽으로 돌고 아래쪽 고리를 오른쪽으로 돌아 방향의 회전이 서로 지워지고, 리마송은 두 고리를 모두 왼쪽으로 돕니다. 그래서 "단순이 아니다"는 것만으로는 회전 지수를 알 수 없습니다. 거꾸로 단순 주기 곡선의 회전 지수가 $1$이나 $-1$이라는 것이 6단원의 회전 지수 정리입니다.
:::

## 확인 질문

:::check[(1)의 판정에서 $\operatorname{Re} w > 0$ 대신 "$w(t) \ne 0$"만 가정하면 결론이 맞는가?]
맞지 않습니다. 예를 들어 (6)의 리마송은 $\varpi(\gamma'(t)) = \exp(i(2t + \pi/2))\,w(t)$이고, 같은 식을 $\exp(i(t + \pi/2)) \cdot \exp(it)w(t)$로 쓰면 $\tilde w(t) = \exp(it)(2 + \exp(-it)) = 2\exp(it) + 1$은 $0$이 되지 않는 연속인 $2\pi$-주기함수이지만, 회전 지수는 $1$이 아니라 $2$입니다. $\tilde w$의 실수부 $2\cos t + 1$은 음수가 되기도 하여 $\tilde w$가 원점 둘레를 한 바퀴 돌고, 그 바퀴가 회전 지수에 더해집니다. $\operatorname{Re} w > 0$은 $w$가 원점을 감지 못하게 하는 조건입니다.
:::

:::check[(5)의 8자 곡선의 회전 지수를 대칭으로 다시 구할 수 있는가?]
있습니다. 모든 $t$에서 $\gamma(t + \pi) = (\sin 2t, -\sin t)$이므로 $t$에서의 값이 $\gamma(t + \pi)$인 곡선은 $\gamma$를 가로축에 대해 뒤집은 곡선, 곧 $f(x) = Rx$($R$은 대각성분이 $1$, $-1$인 직교행렬, $\det R = -1$)로 옮긴 $f \circ \gamma$입니다. 회전 지수를 $m$이라 하면 [[rotation-index|회전 지수]]의 (6)의 (ii)에 의해 왼쪽의 회전 지수는 $m$이고 (6)의 (iii)에 의해 오른쪽은 $-m$이므로 $m = -m$, 곧 $m = 0$입니다.
:::
