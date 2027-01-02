---
title: 헬름홀츠 방정식의 평균값 성질
title_en: Mean Value Property for the Helmholtz Equation
aliases: [헬름홀츠 방정식의 구면 평균, 최대 원리의 실패, mean value property for the Helmholtz equation, failure of the maximum principle]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35B05", "35B50"]
level: grad
summary: 헬름홀츠 방정식의 해를 구면 위에서 평균하면 중심의 값에 반지름만의 함수를 곱한 것이 된다. 이것으로 실수값 해가 정해진 반지름의 구면마다 영점을 갖는다는 것, 최대 원리가 성립하지 않는다는 것, 흡수가 있는 3차원 전체 공간에서 유계인 해가 0뿐이라는 것을 보인다.
requires: [open-set-in-metric-space, spherical-mean-in-rn, open-ball, bessel-function, zeros-of-bessel-functions, divergence-theorem-on-balls-in-rn, derivative-of-complex-valued-function, bessel-differential-equation, intermediate-value-theorem]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in Rⁿ 장, Existence of the Solution 절의 Higher Odd Dimensional Spaces 소절, wave_equ_Rn.tex:468–485, 575–625; Separation of Variables 절의 Polar, Cylindrical and Spherical Coordinates 소절, wave_equ_Rn.tex:1446–1599"
    checked: original
    note: "함수의 구면 평균이 만족하는 미분방정식(라플라시안과 반지름 방향의 미분의 관계)은 출처의 명제이다. 출처는 그것을 파동방정식에 쓴다. 둘째 위치의 원판의 예는 반지름만의 함수로 F″ + F′/r + k²F = 0 을 풀어 원점에서 유계인 해가 J₀(kr) 의 상수배라고 적으며, n = 2 일 때 (3)의 함수와 같은 대상이다. 헬름홀츠 방정식에 쓴 (1)과 거기서 나오는 (2), (3), (4)의 증명은 이 사이트에서 썼다."
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[26.5] The Green function via direct diagonalization 절, 식 (26.22)–(26.23) p.126"
    checked: original
    note: "평면파 exp(ikr cos θ) 를 모든 방향에서 평균하면 1, 2, 3 차원에서 차례로 cos(kr), J₀(kr), sin(kr)/(kr) 이라고 적는다. 중심이 원점인 평면파에서 (1)이 주는 값과 같고, 예시 '평면파로 확인하기'와 예시 '한 차원에서는'의 비율과 같은 대상이다. 출처는 계산을 적지 않는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 $2$ 또는 $3$, $\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 [[open-set-in-metric-space|열린집합]]이다. $\mathsf{m}$은 [[spherical-mean-in-rn|구면 위의 평균]]이고, 복소수값 함수의 평균은 실수부와 허수부의 평균으로 정한다. $C(x, r)$은 [[open-ball|닫힌 공]]이다. 복소수 $\kappa$와 $0$ 이상인 실수 $r$에 대하여
$$
\begin{aligned}
S_\kappa(r) &= \frac{\exp(i\kappa r) - \exp(-i\kappa r)}{2i\kappa r} \\
&\qquad (\kappa r \ne 0), \\
S_\kappa(r) &= 1 \quad (\kappa r = 0)
\end{aligned}
$$
로 둔다. $\kappa$가 실수이고 $\kappa r \ne 0$이면 $S_\kappa(r) = \dfrac{\sin(\kappa r)}{\kappa r}$이다. $\operatorname{J}_0$은 [[bessel-function|베셀 함수]], $j_{0,1}$은 그 [[zeros-of-bessel-functions|첫째 양의 영점]]이다. 다음이 성립한다.

1. (**평균값 성질**) $u : \Omega \to \mathbb{C}$가 두 번 연속미분가능하고 $x \in \Omega$, $r \ge 0$이며 $C(x, r) \subseteq \Omega$라 하자.
   - (i) $n = 3$이고 $\kappa$가 복소수이며 $\Omega$에서 $\operatorname{lap} u + \kappa^2u = 0$이면
     $$
     \mathsf{m}\bigl(u(x + r\omega)\bigr) = S_\kappa(r)\,u(x)
     $$
     이다.
   - (ii) $n = 2$이고 $k > 0$이며 $\Omega$에서 $\operatorname{lap} u + k^2u = 0$이면
     $$
     \begin{aligned}
     &\mathsf{m}\bigl(u(x + r\omega)\bigr) \\
     &\quad = \operatorname{J}_0(kr)\,u(x)
     \end{aligned}
     $$
     이다.
2. (**영점**) $k > 0$이고 $n = 3$이면 $r_0 = \frac{\pi}{k}$, $n = 2$이면 $r_0 = \frac{j_{0,1}}{k}$라 하자. $u : \Omega \to \mathbb{R}$가 $\operatorname{lap} u + k^2u = 0$의 해이고 $C(x, r_0) \subseteq \Omega$이면, $\lVert y - x \rVert = r_0$이고 $u(y) = 0$인 점 $y$가 있다.
3. (**최대 원리가 성립하지 않는다**) $k > 0$일 때 $x \in \mathbb{R}^n$에서
   $$
   \begin{aligned}
   g(x) &= S_k(\lVert x \rVert) \quad (n = 3), \\
   g(x) &= \operatorname{J}_0(k\lVert x \rVert) \quad (n = 2)
   \end{aligned}
   $$
   로 정한 $g : \mathbb{R}^n \to \mathbb{R}$는 매끄럽고 $\mathbb{R}^n$에서 $\operatorname{lap} g + k^2g = 0$이다. $g(0) = 1$이고 $x \ne 0$이면 $|g(x)| < 1$이다. $r_0$이 (2)의 것이면 $g$는 $\lVert x \rVert < r_0$에서 양수이고 $\lVert x \rVert = r_0$에서 $0$이다.
4. (**흡수가 있을 때의 유일성**) $n = 3$이고 $\operatorname{Im}\kappa > 0$이며 $u : \mathbb{R}^3 \to \mathbb{C}$가 $\operatorname{lap} u + \kappa^2u = 0$의 유계인 해이면 $u = 0$이다.
:::

:::english
Let $n$ be $2$ or $3$ and $\Omega$ a nonempty open subset of $\mathbb{R}^n$. Let $\mathsf{m}$ be the mean over the sphere (for complex-valued functions, the means of the real and imaginary parts) and $C(x, r)$ the closed ball. For complex $\kappa$ and real $r \ge 0$ put
$$
\begin{aligned}
S_\kappa(r) &= \frac{\exp(i\kappa r) - \exp(-i\kappa r)}{2i\kappa r} \\
&\qquad (\kappa r \ne 0), \\
S_\kappa(r) &= 1 \quad (\kappa r = 0),
\end{aligned}
$$
so that $S_\kappa(r) = \dfrac{\sin(\kappa r)}{\kappa r}$ for real $\kappa$ with $\kappa r \ne 0$. Let $\operatorname{J}_0$ be the Bessel function and $j_{0,1}$ its first positive zero.

1. (**Mean value property**) Let $u : \Omega \to \mathbb{C}$ be twice continuously differentiable, $x \in \Omega$, $r \ge 0$ and $C(x, r) \subseteq \Omega$.
   - (i) If $n = 3$, $\kappa$ is complex and $\operatorname{lap} u + \kappa^2u = 0$ in $\Omega$, then
     $$
     \mathsf{m}\bigl(u(x + r\omega)\bigr) = S_\kappa(r)\,u(x).
     $$
   - (ii) If $n = 2$, $k > 0$ and $\operatorname{lap} u + k^2u = 0$ in $\Omega$, then
     $$
     \begin{aligned}
     &\mathsf{m}\bigl(u(x + r\omega)\bigr) \\
     &\quad = \operatorname{J}_0(kr)\,u(x).
     \end{aligned}
     $$
2. (**Zeros**) Let $k > 0$, and $r_0 = \frac{\pi}{k}$ if $n = 3$, $r_0 = \frac{j_{0,1}}{k}$ if $n = 2$. If $u : \Omega \to \mathbb{R}$ solves $\operatorname{lap} u + k^2u = 0$ and $C(x, r_0) \subseteq \Omega$, then there is a point $y$ with $\lVert y - x \rVert = r_0$ and $u(y) = 0$.
3. (**The maximum principle fails**) For $k > 0$ the function $g : \mathbb{R}^n \to \mathbb{R}$,
   $$
   \begin{aligned}
   g(x) &= S_k(\lVert x \rVert) \quad (n = 3), \\
   g(x) &= \operatorname{J}_0(k\lVert x \rVert) \quad (n = 2),
   \end{aligned}
   $$
   is smooth and solves $\operatorname{lap} g + k^2g = 0$ in $\mathbb{R}^n$. We have $g(0) = 1$ and $|g(x)| < 1$ for $x \ne 0$. With $r_0$ as in (2), $g$ is positive for $\lVert x \rVert < r_0$ and $0$ for $\lVert x \rVert = r_0$.
4. (**Uniqueness with absorption**) If $n = 3$, $\operatorname{Im}\kappa > 0$ and $u : \mathbb{R}^3 \to \mathbb{C}$ is a bounded solution of $\operatorname{lap} u + \kappa^2u = 0$, then $u = 0$.
:::

## 직관

조화함수는 구면 위의 평균이 중심의 값과 같습니다. 헬름홀츠 방정식의 해는 구면 위에서 오르내리므로 평균을 내면 서로 지워지는 부분이 생기고, 반지름이 커지면 평균의 부호가 중심의 값과 반대가 되기도 합니다. 그러나 평균과 중심의 값의 비율은 해의 모양과 상관없이 $k$와 반지름만으로 정해집니다. 이 비율이 $3$차원에서는 $\frac{\sin(kr)}{kr}$, 평면에서는 $\operatorname{J}_0(kr)$입니다.

비율이 처음으로 $0$이 되는 반지름이 $3$차원에서 파장의 절반입니다. 그 구면에서는 평균이 $0$이므로 실수값 해는 양수만이거나 음수만일 수 없습니다. 실수값 해는 어디를 잡아도 거기서 파장의 절반 안팎만큼 떨어진 곳에 영점을 가진다는 뜻입니다. 평면에서는 그 거리가 파장의 약 $0.38$배입니다.

같은 반지름에서 더 중요한 일이 일어납니다. (3)의 함수는 그 공의 경계에서 $0$인데 안에서 $0$이 아닙니다. 경계의 값을 모두 알아도 안의 해가 정해지지 않는 것입니다. 공의 반지름을 키워 갈 때 파장과 견줄 만한 크기에서 이런 일이 생깁니다.

$\kappa$에 양의 허수부가 있으면 비율이 반지름에 따라 지수함수로 커집니다. 유계인 해의 평균은 커질 수 없으므로 중심의 값이 $0$이어야 합니다.

## 증명

:::idea
$M(r) = \mathsf{m}(u(x + r\omega))$는 다르부 방정식에 의해 $M'' + \frac{n-1}{r}M' + \kappa^2M = 0$을 만족한다. $0$에서 유계인 해는 상수배를 빼면 하나이고, 그 상수는 $M(0) = u(x)$이다.
:::

:::hint
$n = 3$이면 $rM$은 상수 계수 방정식 $y'' + \kappa^2y = 0$의 해이다.
:::

:::hint
(3)에서는 평면파 $\exp(ik\langle x, \omega \rangle)$을 방향 $\omega$에 대하여 평균한 함수를 먼저 생각한다.
:::

:::proof
**(1).** $r = 0$이면 두 식은 $u(x) = u(x)$이다. $r = r_1 > 0$이라 하고 $0 \le r \le r_1$에서 $M(r) = \mathsf{m}(u(x + r\omega))$로 두자. [[divergence-theorem-on-balls-in-rn|구면 평균의 다르부 방정식]]의 (4)를 실수부와 허수부에 쓰면, $M$은 $[0, r_1]$을 품는 열린구간에서 두 번 연속미분가능하고 $M(0) = u(x)$이며 $0 < r \le r_1$에서
$$
\begin{aligned}
&M'' + \frac{n - 1}{r}M' \\
&\ = \mathsf{m}\bigl((\operatorname{lap} u)(x + r\omega)\bigr) \\
&\ = -\kappa^2M
\end{aligned}
$$
이다($n = 2$이면 $\kappa = k$).

$n = 3$일 때 $y(r) = rM(r)$로 두면 $y'' = rM'' + 2M' = -\kappa^2y$이고 $y(0) = 0$, $y'(0) = u(x)$이다. $\kappa = 0$이면 $y'' = 0$이므로 $y = u(x)r$이고 $M = u(x)$이다. $\kappa \ne 0$이면 $y_{+} = y' + i\kappa y$와 $y_{-} = y' - i\kappa y$는 $y_{+}' = i\kappa y_{+}$, $y_{-}' = -i\kappa y_{-}$를 만족하고 $r = 0$에서의 값이 모두 $u(x)$이다. $y_{+}\exp(-i\kappa r)$과 $y_{-}\exp(i\kappa r)$의 도함수가 $0$이므로([[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (5)와 (8)) $y_{+} = u(x)\exp(i\kappa r)$, $y_{-} = u(x)\exp(-i\kappa r)$이다. 둘의 차를 $2i\kappa r$로 나누면 (i)이다.

$n = 2$일 때 $M$의 실수부와 허수부는 $(0, r_1)$에서 $(k^2, 0)$의 베셀 방정식의 해이고 유계이다. [[bessel-differential-equation|베셀 방정식]]의 (3)과 (1)에 의해 복소수 $c$가 있어 $0 < r < r_1$에서 $M(r) = c\operatorname{J}_0(kr)$이다. $\operatorname{J}_0$은 $\mathbb{R}$에서 연속이고 $\operatorname{J}_0(0) = 1$이므로(베셀 함수의 (3)) $r \to 0+$에서 $c = u(x)$이고, $r \to r_1$에서 $r_1$에서의 식을 얻는다.

**(2).** $r_0$의 정의와 (1)에 의해 $f(\omega) = u(x + r_0\omega)$는 $\mathsf{m}(f) = 0$인 연속함수이다. $f$에 영점이 없다고 하자. $f$가 양의 값만 갖거나 음의 값만 가지면 구면 위의 평균의 (2)에 의해 $\mathsf{m}(f) \ne 0$이므로, $f(a) > 0 > f(b)$인 단위벡터 $a$, $b$가 있다. $b = -a$이면 $a$, $-a$와 다른 단위벡터 $e$를 골라, $f(e) < 0$이면 $b$를 $e$로, $f(e) > 0$이면 $a$를 $e$로 바꾼다($n \ge 2$이므로 $e$가 있다). 그러면 $b \ne -a$이고, $0 \le t \le 1$에서 $(1 - t)a + tb$는 $0$이 아니다. $t$에서의 값이
$$
f\Bigl(\frac{(1 - t)a + tb}{\lVert (1 - t)a + tb \rVert}\Bigr)
$$
인 연속함수는 $t = 0$에서 양수, $t = 1$에서 음수이므로 [[intermediate-value-theorem|사잇값 정리]]의 (1)에 의해 $0$인 점이 있다. 이것은 모순이다.

**(3).** $x \in \mathbb{R}^n$에서 $G(x) = \mathsf{m}\bigl(\exp(ik\langle x, \omega \rangle)\bigr)$로 두자. 구면 위의 평균의 (5)의 (iii)에 의해 $G$는 매끄럽고 평균과 편미분의 순서를 바꿀 수 있으므로, $\lVert \omega \rVert = 1$에서
$$
\begin{aligned}
\operatorname{lap} G(x) &= \mathsf{m}\bigl(-k^2\exp(ik\langle x, \omega \rangle)\bigr) \\
&= -k^2G(x)
\end{aligned}
$$
이다. $G(0) = 1$이다. $\mathsf{m}$은 회전불변이므로(구면 위의 평균의 (3)) $G(x)$는 $\lVert x \rVert$만으로 정해진다. 따라서 $\lVert x \rVert = r$이면 $G(x) = \mathsf{m}(G(r\omega))$이고, 이것은 (1)에 의해 $n = 3$이면 $S_k(r)$, $n = 2$이면 $\operatorname{J}_0(kr)$이다. 곧 $G = g$이다.

$g$는 실수값이므로 $g(x) = \mathsf{m}(\cos(k\langle x, \omega \rangle))$이고 $|g(x)| \le 1$이다. $g(x) = 1$이면 구면 위의 평균의 (2)를 $1 - \cos(k\langle x, \omega \rangle)$에 써서 모든 $\omega$에서 $\cos(k\langle x, \omega \rangle) = 1$이다. $x \ne 0$이면 $\langle x, \omega \rangle$는 $0$과 $\lVert x \rVert$ 사이의 모든 값을 가지므로 이것은 불가능하다. $g(x) = -1$은 $1 + \cos(k\langle x, \omega \rangle)$에 같은 것을 쓰면 $\langle x, \omega \rangle = 0$인 $\omega$에서 모순이다. 마지막 말은 $n = 3$이면 $0 < t < \pi$에서 $\sin t > 0$이라는 것, $n = 2$이면 베셀 함수의 영점의 (2)의 (ii)에서 나온다.

**(4).** $|u| \le B$이고 $\eta = \operatorname{Im}\kappa > 0$이라 하자. $r > 0$이면
$$
\begin{aligned}
&|\exp(i\kappa r) - \exp(-i\kappa r)| \\
&\ \ge |\exp(-i\kappa r)| - |\exp(i\kappa r)| \\
&\ = \exp(\eta r) - \exp(-\eta r)
\end{aligned}
$$
이다. 실수부와 허수부의 평균의 절댓값은 $B$ 이하이므로 (1)에 의해 모든 $x$에서
$$
\begin{aligned}
&\frac{\exp(\eta r) - \exp(-\eta r)}{2|\kappa|r}\,|u(x)| \\
&\ \le \bigl|\mathsf{m}(u(x + r\omega))\bigr| \le 2B
\end{aligned}
$$
이다. $r \to \infty$일 때 $u(x)$에 곱해진 수는 $\infty$로 발산하므로 $u(x) = 0$이다.
:::

## 예시와 반례

:::example[얼마나 줄어드는가]
$n = 3$에서 반지름이 파장의 $\frac{1}{10}$이면 $kr = \frac{\pi}{5}$이고 비율은 $\frac{\sin(\pi/5)}{\pi/5} \approx 0.935$입니다. 구면의 평균이 중심의 값보다 약 $6.5\%$ 작습니다. 반지름이 파장의 $\frac{1}{100}$이면 $kr = \frac{\pi}{50}$이고 비율은 약 $0.99934$여서 조화함수와 거의 구별되지 않습니다. 파장에 견주어 작은 곳에서는 헬름홀츠 방정식이 라플라스 방정식처럼 보인다는 말의 뜻입니다.
:::

:::example[평면파로 확인하기]
$n = 3$, $k = 1$이고 $u(x) = \cos(x_1)$이라 합시다. $\lVert x \rVert = \pi$인 구면에서 $x_1$은 $-\pi$와 $\pi$ 사이를 고르게 지나므로 평균은 $\frac{1}{2\pi}\int_{-\pi}^{\pi}\cos t\,dt = 0$이고, (1)이 주는 $\frac{\sin\pi}{\pi} = 0$과 같습니다. 실제로 $x_1 = \frac{\pi}{2}$인 점들에서 $u = 0$입니다.
:::

:::example[한 차원에서는]
$n = 1$이면 구면은 두 점이고, $u'' + \kappa^2u = 0$인 $u$에서
$$
\begin{aligned}
&\frac{u(x + r) + u(x - r)}{2} \\
&\quad = \frac{\exp(i\kappa r) + \exp(-i\kappa r)}{2}\,u(x)
\end{aligned}
$$
입니다. $\kappa$가 실수이면 비율은 $\cos(\kappa r)$입니다. 이 식은 (2)와 같은 꼴의 결론을 주지 않습니다. $u(x) = \cos(kx)$의 중심 $0$에서 $r = \frac{\pi}{2k}$이면 두 점에서 모두 $0$이지만, $x = \frac{\pi}{2k}$를 중심으로 잡으면 두 값은 $1$과 $-1$이고 그 구면에는 영점이 없습니다. 두 점으로 된 구면은 이어져 있지 않기 때문입니다.
:::

:::counterexample[복소수값 해에는 영점이 없을 수 있다]
$u(x) = \exp(ikx_1)$은 (2)의 방정식의 해이지만 $|u| = 1$이므로 영점이 없습니다. $\lVert x \rVert = r_0$에서의 평균은 $0$입니다. 복소수의 평균이 $0$이라고 해서 어느 점에서 $0$일 필요는 없습니다. 실수부와 허수부는 저마다 그 구면에서 영점을 갖습니다.
:::

:::counterexample[(4)에서 유계라는 가정을 빼면]
$n = 3$이고 $\kappa = i$이면 방정식은 $\operatorname{lap} u = u$이고 $u(x) = \exp(x_1)$은 $0$이 아닌 해입니다. 유계가 아닐 뿐입니다. 또 $\operatorname{Im}\kappa = 0$이면 유계라도 안 됩니다. 평면파 $\exp(ikx_1)$이 유계인 해입니다.
:::

## 확인 질문

:::check[$n = 3$이고 $C(x, \frac{2\pi}{k}) \subseteq \Omega$이면 반지름이 $\frac{2\pi}{k}$인 구면에도 실수값 해의 영점이 있나요?]
있습니다. $S_k\bigl(\frac{2\pi}{k}\bigr) = \frac{\sin(2\pi)}{2\pi} = 0$이므로 평균이 $0$이고 (2)의 증명이 그대로 통합니다.
:::

:::check[실수값 해가 $u(x) = 0$인 점을 중심으로 하는 구면에서는 무엇을 말할 수 있나요?]
$C(x, r) \subseteq \Omega$인 모든 $r > 0$에서 평균이 $0$이므로 그 구면마다 영점이 있습니다. 그래서 실수값 해의 영점은 외딴 점이 아닙니다.
:::
