---
title: 고유함수 전개의 방법
title_en: The Eigenfunction Method for Waves
aliases: [파동방정식의 고유함수 전개, 파동방정식의 변수분리, 정상파 전개, 원형 막의 반지름 진동, eigenfunction expansion for the wave equation, normal mode expansion, separation of variables for waves]
kind: method
field: partial-differential-equations
msc: ["35L05", "35L20", "35P10"]
level: grad
summary: 유계 영역의 파동방정식을 라플라시안의 고유함수로 전개해 시각만의 상미분방정식들로 나누는 절차를 적는다. 계수가 만족하는 방정식을 모든 매끄러운 영역에서 증명하고, 원형 막의 반지름 진동과 외력을 받는 상자를 끝까지 푼다. 외력의 진동수가 고유진동수와 같으면 진폭이 시각에 비례해 커진다.
requires: [wave-equation-in-several-dimensions, energy-method-for-the-wave-equation, fourier-method-for-the-wave-equation, duhamel-principle-for-the-wave-equation, standing-waves-in-a-box, vibrating-circular-membrane, laplacian-eigenvalues-on-a-disc, zeros-of-bessel-functions, bessel-function, bessel-generating-function, bessel-recurrence-relations, orthogonality-of-bessel-functions, fourier-bessel-expansion, radial-waves, termwise-partial-differentiation-of-series, uniform-convergence-and-integral, dirichlet-eigenvalues-of-a-bounded-open-set, bounded-domain-with-smooth-boundary, divergence-theorem-on-smooth-domains, parameter-integrals-over-open-sets]
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in Rⁿ 장, Separation of Variables 절, Polar, Cylindrical and Spherical Coordinates 소절의 원판 예, wave_equ_Rn.tex:1446–1632"
    checked: original
    note: "반지름이 R 인 원판에서 자료가 중심까지의 거리에만 따르는 디리클레 문제를 J₀ 의 급수로 풀고 계수의 식을 적는다. (2)의 급수와 계수가 그것이고 이 사이트는 R = 1 로 둔다. 급수가 해라는 것의 증명은 이 사이트에서 썼다."
  - ref: jakobsen-introduction-to-pdes
    loc: "10.4절 The finite Fourier transform, 식 (357)–(380) (pp.147–150); 10.4.1절 Hyperbolic equations, 식 (381)–(388) (pp.151–152)"
    checked: original
    note: "해를 고유함수로 전개해 계수마다의 상미분방정식 (377)과 그 풀이 (379)를 얻는다. 경계값이 0 이고 밀도가 1 이면 (1)과 같은 식이다. 10.4.1절은 고유함수 하나에 sin ωt 를 곱한 외력의 해 (387)과, ω 가 그 고유진동수로 갈 때의 극한 (388)을 적고 공명이라 부른다. (3)은 외력이 코사인인 같은 계산이다. 출처는 급수의 수렴을 증명하지 않는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수, $c$는 양의 실수이고 $\Omega \subseteq \mathbb{R}^n$은 공집합이 아닌 유계 열린집합이다. 점 $(x, t)$, $\partial_t$, $\operatorname{lap}$, 해와 초깃값은 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]], 경계까지 이어지는 해의 집합 $\mathcal{W}_\infty(\Omega)$는 [[energy-method-for-the-wave-equation|파동방정식의 에너지 방법]]의 것이다. 초깃값이 $f$, $g$이고 경계에서 $u = 0$이며
$$
\partial_t\partial_tu = c^2\operatorname{lap} u + h
$$
인 $u$를 찾는다.

**쓸 수 있는 때.** 영역이 유계이고, 경계조건이 동차이며 시각에 따르지 않고, 그 경계조건을 만족하는 라플라시안의 고유함수를 알 때이다. 상자와 원판이 그렇다.

**절차.**

- 1단계. 경계의 값이 $0$이 아니면 그 값을 갖는 함수를 빼서 $0$으로 만든다. 뺀 함수는 외력과 초깃값으로 옮겨 간다.
- 2단계. $-\operatorname{lap}\Phi = \lambda\Phi$이고 경계에서 $\Phi = 0$인 고유함수 $\Phi$를 모두 찾는다. 서로 직교하게 고른다.
- 3단계. $f$, $g$, $h(\cdot, t)$를 고유함수의 급수로 적는다. 계수는 고유함수와의 적분이다.
- 4단계. 고유함수마다 계수 $T(t)$의 방정식 $T'' + c^2\lambda T = \eta(t)$를 푼다. 답은 아래 (1)이다.
- 5단계. $\sum T(t)\Phi(x)$를 적고, 두 번 미분한 급수가 수렴하는지 계수의 크기로 확인한다.
- 6단계. 얻은 함수가 해이고 초깃값과 경계조건이 맞는다는 것을 확인한다. 에너지 방법에 의해 답은 그것뿐이다.

**쓸 수 없는 때.** 영역이 유계가 아니면 고유함수의 급수로 모자랄 수 있다. 전체 공간이 그렇다. 경계조건의 계수가 시각에 따라 바뀌면 고유함수도 바뀌어 4단계의 방정식들이 나뉘지 않는다. 고유함수를 식으로 모르면 (1)은 여전히 참이지만 답을 식으로 적을 수 없다. 시각이 짧을 때 파동의 앞머리가 어디까지 왔는지는 급수에서 바로 읽히지 않는다.

다음이 성립한다. $j_k = j_{0,k}$는 [[bessel-function|베셀 함수]] $\operatorname{J}_0$의 $k$번째 양의 [[zeros-of-bessel-functions|영점]]이다.

1. (**계수의 방정식**) $\Omega$의 [[bounded-domain-with-smooth-boundary|경계가 매끄럽고]], $\Phi : \overline{\Omega} \to \mathbb{R}$가 $\overline{\Omega}$까지 연속미분가능하며 $\Omega$에서 두 번 연속미분가능하고, $\Omega$에서 $-\operatorname{lap}\Phi = \lambda\Phi$, $\partial\Omega$에서 $\Phi = 0$이며 $\lambda > 0$이라 하자. $u \in \mathcal{W}_\infty(\Omega)$가 $\partial\Omega$에서 $0$이고 외력 $h$가 $\overline{\Omega} \times [0, \infty)$의 연속함수로 넓혀진다고 하자. 초깃값을 $f$, $g$라 하고
   $$
   \begin{aligned}
   T(t) &= \int_\Omega u(x, t)\Phi(x)\,dx, \\
   \eta(t) &= \int_\Omega h(x, t)\Phi(x)\,dx
   \end{aligned}
   $$
   로 두면, $T$는 $(0, \infty)$에서 $T'' + c^2\lambda T = \eta$를 만족하고 $\omega = c\sqrt{\lambda}$일 때 모든 $t \ge 0$에서
   $$
   \begin{aligned}
   &T(t) = \cos\omega t\int_\Omega f\Phi \\
   &\ + \frac{\sin\omega t}{\omega}\int_\Omega g\Phi \\
   &\ + \frac{1}{\omega}\int_0^t \sin(\omega(t - s))\,\eta(s)\,ds
   \end{aligned}
   $$
   이다.
2. (**원형 막의 반지름 진동**) $n = 2$이고 $\Omega = B(0, 1)$, $h = 0$이라 하자. 실수열 $(\alpha_k)$, $(\beta_k)$에 대하여 $j_k^2|\alpha_k|$의 급수와 $j_k|\beta_k|$의 급수가 수렴하면
   $$
   \begin{aligned}
   u(x, t) &= \sum_{k=1}^{\infty} \Bigl(\alpha_k\cos cj_kt \\
   &\quad + \frac{\beta_k}{cj_k}\sin cj_kt\Bigr) \\
   &\quad \cdot \operatorname{J}_0(j_k\lVert x \rVert)
   \end{aligned}
   $$
   는 $\mathbb{R}^2 \times \mathbb{R}$에서 파동방정식의 해이고, $\lVert x \rVert = 1$이면 $u(x, t) = 0$이다. 그 초깃값은 $r = \lVert x \rVert$의 함수 $\varphi(r) = \sum_k \alpha_k\operatorname{J}_0(j_kr)$와 $\gamma(r) = \sum_k \beta_k\operatorname{J}_0(j_kr)$이고
   $$
   \begin{aligned}
   \alpha_k &= \frac{2}{\operatorname{J}_1(j_k)^2} \\
   &\quad \cdot \int_0^1 r\,\varphi(r)\operatorname{J}_0(j_kr)\,dr
   \end{aligned}
   $$
   이며 $\beta_k$는 $\varphi$를 $\gamma$로 바꾼 것이다. 같은 초깃값을 갖고 원에서 $0$인 $\mathcal{W}_\infty(\Omega)$의 원소는 $u$의 제한뿐이다.
3. (**외력과 공명**) $\Omega$, $\Phi$, $\lambda$와 $\omega = c\sqrt{\lambda}$가 (1)과 같고 $\nu \ge 0$이며 $h(x, t) = \cos(\nu t)\,\Phi(x)$라 하자. 초깃값이 $0$이고 경계에서 $0$인 $\mathcal{W}_\infty(\Omega)$의 해는 정확히 하나이고, 그것은 $u(x, t) = T(t)\Phi(x)$이다. 여기서
   $$
   \begin{aligned}
   T(t) &= \frac{\cos\nu t - \cos\omega t}{\omega^2 - \nu^2} \\
   &\qquad (\nu \ne \omega), \\
   T(t) &= \frac{t\sin\omega t}{2\omega} \quad (\nu = \omega)
   \end{aligned}
   $$
   이다. $\nu \ne \omega$이면 $T$는 유계이고, $\nu = \omega$이면 유계가 아니다.
:::

:::english
Let $n$ be a natural number, $c > 0$, and $\Omega \subseteq \mathbb{R}^n$ a nonempty bounded open set. We look for $u$ with initial data $f$, $g$, with $u = 0$ on the boundary, and $\partial_t\partial_tu = c^2\operatorname{lap} u + h$.

**When it applies.** The domain is bounded, the boundary condition is homogeneous and independent of time, and the eigenfunctions of the Laplacian satisfying it are known, as for boxes and discs.

**Procedure.**

- Step 1. If the boundary values are not $0$, subtract a function with those values. It moves into the forcing and the initial data.
- Step 2. Find all eigenfunctions $\Phi$, $-\operatorname{lap}\Phi = \lambda\Phi$ with $\Phi = 0$ on the boundary, chosen orthogonal to each other.
- Step 3. Write $f$, $g$, $h(\cdot, t)$ as series of eigenfunctions. The coefficients are integrals against the eigenfunctions.
- Step 4. For each eigenfunction solve $T'' + c^2\lambda T = \eta(t)$ for the coefficient $T(t)$. The answer is (1).
- Step 5. Write down $\sum T(t)\Phi(x)$ and check from the size of the coefficients that the twice differentiated series converges.
- Step 6. Verify that the function is a solution with the right initial and boundary values. By the energy method it is the only answer.

**When it does not apply.** On unbounded domains series of eigenfunctions may not be enough. The whole space is an example. If the coefficients of the boundary condition change with time, so do the eigenfunctions, and the equations of step 4 do not decouple. If the eigenfunctions are not known explicitly, (1) remains true but the answer cannot be written out. For short times the position of the wave front cannot be read directly from the series.

Let $j_k = j_{0,k}$ be the $k$-th positive zero of the Bessel function $\operatorname{J}_0$.

1. (**The equation for a coefficient**) Let $\Omega$ have smooth boundary, let $\Phi : \overline{\Omega} \to \mathbb{R}$ be continuously differentiable up to $\overline{\Omega}$ and twice continuously differentiable in $\Omega$, with $-\operatorname{lap}\Phi = \lambda\Phi$ in $\Omega$, $\Phi = 0$ on $\partial\Omega$ and $\lambda > 0$. Let $u \in \mathcal{W}_\infty(\Omega)$ be $0$ on $\partial\Omega$ with forcing $h$ extending continuously to $\overline{\Omega} \times [0, \infty)$ and initial data $f$, $g$. Put $T(t) = \int_\Omega u(x, t)\Phi(x)\,dx$ and $\eta(t) = \int_\Omega h(x, t)\Phi(x)\,dx$. Then $T'' + c^2\lambda T = \eta$ on $(0, \infty)$, and with $\omega = c\sqrt{\lambda}$, for all $t \ge 0$, $T(t) = \cos\omega t\int_\Omega f\Phi + \frac{\sin\omega t}{\omega}\int_\Omega g\Phi + \frac{1}{\omega}\int_0^t \sin(\omega(t - s))\,\eta(s)\,ds$.
2. (**Radial vibrations of a circular membrane**) Let $n = 2$, $\Omega = B(0, 1)$, $h = 0$. If the series of $j_k^2|\alpha_k|$ and of $j_k|\beta_k|$ converge, then $u(x, t) = \sum_{k=1}^{\infty} (\alpha_k\cos cj_kt + \frac{\beta_k}{cj_k}\sin cj_kt)\operatorname{J}_0(j_k\lVert x \rVert)$ solves the wave equation on $\mathbb{R}^2 \times \mathbb{R}$ and $u(x, t) = 0$ when $\lVert x \rVert = 1$. Its initial data are the functions $\varphi(r) = \sum_k \alpha_k\operatorname{J}_0(j_kr)$ and $\gamma(r) = \sum_k \beta_k\operatorname{J}_0(j_kr)$ of $r = \lVert x \rVert$, and $\alpha_k = \frac{2}{\operatorname{J}_1(j_k)^2}\int_0^1 r\,\varphi(r)\operatorname{J}_0(j_kr)\,dr$, with $\gamma$ in place of $\varphi$ for $\beta_k$. The restriction of $u$ is the only element of $\mathcal{W}_\infty(\Omega)$ with the same initial data that is $0$ on the circle.
3. (**Forcing and resonance**) Let $\Omega$, $\Phi$, $\lambda$ and $\omega = c\sqrt{\lambda}$ be as in (1), $\nu \ge 0$ and $h(x, t) = \cos(\nu t)\,\Phi(x)$. There is exactly one solution in $\mathcal{W}_\infty(\Omega)$ with initial data $0$ that is $0$ on the boundary, namely $u(x, t) = T(t)\Phi(x)$ with $T(t) = \frac{\cos\nu t - \cos\omega t}{\omega^2 - \nu^2}$ if $\nu \ne \omega$ and $T(t) = \frac{t\sin\omega t}{2\omega}$ if $\nu = \omega$. In the first case $T$ is bounded, in the second it is not.
:::

## 직관

여러 개의 그네가 나란히 매달려 있고, 줄의 길이가 저마다 달라 흔들리는 빠르기도 다르다고 합시다. 서로 묶여 있지 않으므로 그네 하나하나를 따로 보면 됩니다. 북의 가죽은 점들이 모두 이어져 있어 점마다 따로 볼 수 없습니다. 그러나 점 대신 모양을 단위로 삼으면 사정이 그네와 같아집니다. 고유함수라는 특별한 모양으로 떨기 시작하면 그 모양이 그대로 커졌다 작아졌다 하고, 다른 모양으로 옮겨 가지 않습니다.

그래서 문제는 셋으로 나뉩니다. 처음 모양을 특별한 모양들의 합으로 나누고, 그네마다의 운동을 풀고, 다시 더합니다. 가운데 단계는 용수철의 방정식 $T'' + \omega^2T = \eta$입니다. 밖에서 누르는 힘도 모양별로 나뉘어, 힘의 $\Phi$ 성분은 $\Phi$라는 그네만 밉니다.

그네를 미는 박자가 그네의 박자와 같으면 밀 때마다 조금씩 높이 올라갑니다. (3)의 $\frac{t\sin\omega t}{2\omega}$가 그것입니다. 박자가 조금이라도 어긋나면 어느 때는 돕고 어느 때는 방해해서 높이가 한없이 커지지 않습니다.

## 왜 올바른가

**(1) 계수의 방정식.** $\Omega$는 유계이고 $u$, $\partial_tu$는 $\overline{\Omega} \times [0, \infty)$에서, $\partial_t\partial_tu$는 $\overline{\Omega} \times (0, \infty)$에서 연속이므로 시각의 유계 닫힌구간마다 유계입니다. [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (1)과 (4)에 의해 $T$는 $[0, \infty)$에서 연속미분가능하고 $(0, \infty)$에서 두 번 연속미분가능하며, 적분 안에서 미분할 수 있습니다. 따라서 $t > 0$에서
$$
T'' = c^2\int_\Omega \Phi\operatorname{lap} u + \int_\Omega h\Phi
$$
입니다. $u(\cdot, t)$와 $\Phi$는 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 (4)의 조건을 만족하고 둘 다 경계에서 $0$이므로
$$
\int_\Omega \Phi\operatorname{lap} u = \int_\Omega u\operatorname{lap}\Phi = -\lambda T
$$
입니다. 이것이 방정식입니다. $\eta$는 $[0, \infty)$에서 연속입니다. $t < 0$에서 $\eta(t) = \eta(0)$으로 넓히고, 적은 오른쪽의 식을 $y$라 하면 [[fourier-method-for-the-wave-equation|파동방정식의 푸리에 변환법]]의 (1)에 의해 $y'' + \omega^2y = \eta$, $y(0) = T(0)$, $y'(0) = T'(0)$입니다. $d = T - y$는 $(0, \infty)$에서 $d'' + \omega^2d = 0$이므로 $(d')^2 + \omega^2d^2$의 도함수가 $0$이고, 이 함수는 $[0, \infty)$에서 연속이며 $0$에서 $0$이므로 늘 $0$입니다. 곧 $T = y$입니다. 적분 항은 외력을 출발 시각마다의 처음 속도로 보는 [[duhamel-principle-for-the-wave-equation|뒤아멜 원리]]를 계수 하나에 쓴 것과 같습니다.

**(2) 원형 막.** $\Phi_k(x) = \operatorname{J}_0(j_k\lVert x \rVert)$는 [[laplacian-eigenvalues-on-a-disc|원판 위의 라플라시안의 고윳값]]의 (1)에 의해 $\mathbb{R}^2$에서 매끄럽고 $-\operatorname{lap}\Phi_k = j_k^2\Phi_k$이며 단위원에서 $0$입니다. 도함수의 크기를 봅니다. [[bessel-generating-function|베셀 함수의 생성함수와 베셀 적분]]의 (3)에 의해 모든 정수 $m$과 실수 $s$에서 $|\operatorname{J}_m(s)| \le 1$입니다. [[bessel-recurrence-relations|베셀 함수의 점화식]]의 (3)에서 $\operatorname{J}_0' = -\operatorname{J}_1$이고, $s \ne 0$일 때
$$
\begin{aligned}
\operatorname{J}_0''(s) &= -\tfrac12\bigl(\operatorname{J}_0(s) - \operatorname{J}_2(s)\bigr), \\
\frac{\operatorname{J}_0'(s)}{s} &= -\tfrac12\bigl(\operatorname{J}_0(s) + \operatorname{J}_2(s)\bigr)
\end{aligned}
$$
이므로 셋 다 절댓값이 $1$ 이하입니다. [[radial-waves|3차원의 구면파]]의 (6)의 식에 넣으면 $|\partial_i\Phi_k| \le j_k$, $|\partial_i\partial_l\Phi_k| \le 2j_k^2$입니다. 그러므로 급수의 $k$번째 항과 그 이계 이하의 편도함수의 절댓값은, $c$만으로 정해지는 상수 $C$에 대하여 모두 $C(j_k^2|\alpha_k| + j_k|\beta_k|)$ 이하입니다($j_k > 1$을 썼습니다). [[termwise-partial-differentiation-of-series|급수의 항별 편미분]]의 (5)에 의해 $u$는 두 번 연속미분가능하고 항마다 미분할 수 있으므로 해입니다. 항마다 [[vibrating-circular-membrane|원형 막의 진동]]의 (1)의 해이기도 합니다.

계수의 식은, $\varphi$의 급수가 $[0, 1]$에서 고르게 수렴하므로 $r\operatorname{J}_0(j_lr)$를 곱해 항마다 적분하고([[uniform-convergence-and-integral|고른 수렴과 적분]]) [[orthogonality-of-bessel-functions|베셀 함수의 직교성]]의 (3)을 쓰면 나옵니다. 하나뿐이라는 것은 파동방정식의 에너지 방법의 (2)의 (v)입니다.

**(3) 외력.** (1)의 식에서 초깃값을 $0$, $\eta$를 $\cos\nu t$의 상수배로 두면 적은 $T$가 나오지만, 직접 넣어 보는 것이 빠릅니다. $\nu \ne \omega$이면 $T'' + \omega^2T = \frac{(\omega^2 - \nu^2)\cos\nu t}{\omega^2 - \nu^2} = \cos\nu t$입니다. $\nu = \omega$이면
$$
\begin{aligned}
T'' &= \frac{2\omega\cos\omega t - \omega^2t\sin\omega t}{2\omega} \\
&= \cos\omega t - \omega^2T
\end{aligned}
$$
입니다. 두 경우 모두 $T(0) = T'(0) = 0$입니다. 따라서 $u = T\Phi$는 $\mathcal{W}_\infty(\Omega)$의 원소이고 $\partial_t\partial_tu - c^2\operatorname{lap} u = (T'' + \omega^2T)\Phi = h$입니다. 하나뿐이라는 것은 에너지 방법의 (2)의 (v)입니다. $\nu = \omega$일 때 $\omega t = \frac{\pi}{2} + 2\pi k$에서 $T = \frac{t}{2\omega}$이므로 유계가 아닙니다.

**상자에서.** 상자의 경계는 매끄럽지 않아서 (1)과 (3)을 그대로 쓸 수 없습니다. 대신 유한 개나 잘 수렴하는 급수의 답을 적어 놓고 직접 확인합니다. 급수의 수렴은 [[standing-waves-in-a-box|상자의 정상파]]의 (1), 답이 하나뿐이라는 것은 에너지 방법의 (3)이 맡습니다.

**고유함수는 충분히 많은가.** 2단계에서 고유함수를 빠뜨리면 답이 틀립니다. 모든 유계 열린집합에서 디리클레 고유함수로 정규직교 기저를 만들 수 있다는 것이 [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (1)의 (iii)입니다.

## 예시와 반례

:::example[외력을 받는 상자를 끝까지 풀기]
$\Omega = (0, \pi)^2$, $c = 1$, $f = g = 0$이고 $h(x, t) = \cos(\nu t)\sin x_1\sin 2x_2$라 합시다.

- 1단계. 경계의 값이 이미 $0$입니다.
- 2단계. 고유함수는 $\sin m_1x_1\sin m_2x_2$이고 고윳값은 $m_1^2 + m_2^2$입니다.
- 3단계. $h$에는 $m = (1, 2)$의 성분만 있고 그 계수는 $\cos\nu t$입니다. 다른 계수와 초깃값의 계수는 모두 $0$입니다.
- 4단계. $T'' + 5T = \cos\nu t$, $T(0) = T'(0) = 0$을 풉니다. $\nu = 2$이면 $T = \cos 2t - \cos\sqrt5\,t$이고, $\nu = \sqrt5$이면 $T = \frac{t\sin\sqrt5\,t}{2\sqrt5}$입니다.
- 5단계. 항이 하나뿐이므로 수렴은 볼 것이 없습니다. $u(x, t) = T(t)\sin x_1\sin 2x_2$입니다.
- 6단계. $\partial_t\partial_tu - \operatorname{lap} u = (T'' + 5T)\sin x_1\sin 2x_2 = h$이고 변에서 $u = 0$입니다.

$\nu = 2$이면 모든 점에서 늘 $|u| \le 2$이고, $\nu = \sqrt5$이면 $(\frac{\pi}{2}, \frac{\pi}{4})$에서의 진폭이 $\frac{t}{2\sqrt5}$로 커집니다.
:::

:::example[원형 북의 가운데]
(2)에서 $\alpha_1 = a_1$, $\alpha_2 = a_2$이고 나머지가 모두 $0$이면
$$
\begin{aligned}
u(x, t) &= a_1\cos(cj_1t)\operatorname{J}_0(j_1\lVert x \rVert) \\
&\quad + a_2\cos(cj_2t)\operatorname{J}_0(j_2\lVert x \rVert)
\end{aligned}
$$
이고 $\operatorname{J}_0(0) = 1$이므로 북의 가운데는 $u(0, t) = a_1\cos cj_1t + a_2\cos cj_2t$로 움직입니다. $2.40 < j_1 < 2.41$이고 $5.51 < j_2 < 5.53$이므로 둘째 진동수는 첫째의 $2.28$배에서 $2.31$배 사이입니다. 가운데를 가만히 튕긴 북의 소리가 현악기의 배음과 다르게 들리는 까닭입니다.
:::

:::counterexample[가장자리에서 맞지 않는 자료]
단위원판에서 $f(x) = 1 - \lVert x \rVert^2$, $g = 0$이라 합시다. 원에서 $f = 0$이고, [[fourier-bessel-expansion|푸리에–베셀 전개]]의 (4)에서 $\nu = 0$으로 두면
$$
1 - r^2 = 8\sum_{k=1}^{\infty} \frac{\operatorname{J}_0(j_kr)}{j_k^3\operatorname{J}_1(j_k)}
$$
이므로 3단계까지는 됩니다. 그러나 $\alpha_k = \frac{8}{j_k^3\operatorname{J}_1(j_k)}$에 대한 $j_k^2|\alpha_k|$의 급수는 수렴하지 않습니다. 수렴한다면 항마다 두 번 미분할 수 있어 원 위에서 $\operatorname{lap} f = -\sum_k j_k^2\alpha_k\operatorname{J}_0(j_k) = 0$인데, 실제로는 $\operatorname{lap} f = -4$입니다. 가장자리가 멈춰 있으려면 처음 순간에 $\operatorname{lap} f = 0$이어야 하는데 그렇지 않은 것입니다. 5단계를 건너뛰면 이것을 놓칩니다.
:::

## 확인 질문

:::check[(3)에서 $\nu$가 $\omega$에 아주 가까우면 $T$는 어떻게 됩니까?]
$\nu \ne \omega$이면 유계이지만 상한 $\frac{2}{|\omega^2 - \nu^2|}$가 아주 큽니다. 짧은 시각에는 공명의 $\frac{t\sin\omega t}{2\omega}$와 거의 같게 커지다가, $|\omega - \nu|t$가 $\pi$쯤 되면 줄어들기 시작합니다. 커졌다 작아졌다 하는 맥놀이입니다.
:::

:::check[외력이 $h(x, t) = \cos(\omega_1t)\,\Phi_2(x)$이고 $\omega_1$은 $\Phi_1$의 진동수, $\Phi_2$의 진동수는 $\omega_2 \ne \omega_1$이면 공명이 일어납니까?]
일어나지 않습니다. 힘에는 $\Phi_1$의 성분이 없어 $\Phi_1$의 계수는 $0$에 머물고, $\Phi_2$의 계수는 박자가 어긋난 (3)의 첫 경우입니다. 공명에는 박자와 모양이 모두 맞아야 합니다.
:::
