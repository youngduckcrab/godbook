---
title: 멜러 핵과 조화진동자의 전파핵
title_en: The Mehler Kernel and the Propagator of the Harmonic Oscillator
aliases: [멜러 공식, 렌즈 변환, 조화진동자의 전파핵, Mehler formula, lens transform, harmonic oscillator propagator]
kind: theorem
field: partial-differential-equations
msc: ["81Q05", "35J10", "33C45", "35K08"]
level: grad
summary: 에르미트 함수의 곱을 거듭제곱으로 무게를 주어 더한 급수를 가우스 함수 하나로 적고, 여기서 조화진동자의 해를 적분 하나로 쓰는 전파핵을 얻는다. 자유 입자의 해를 조화진동자의 해로 바꾸는 렌즈 변환과, 사분의 일 주기마다 푸리에 변환이 나타나고 반 주기마다 파동이 다시 모이는 것을 증명한다.
requires: [quantum-harmonic-oscillator, hermite-functions, hermite-polynomials, generating-functions-of-laguerre-and-hermite-polynomials, gaussian-integral-examples, free-schrodinger-equation, free-schrodinger-propagator, schrodinger-equation-and-probability-current, fourier-transform-on-l2-of-rn, identity-theorem, principal-logarithm]
proof: full
sources:
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[25.2] The Propagator for a free particle (p.118), 식 (25.6)–(25.7), [25.4] (pp.120–121)"
    checked: original
    note: "출처는 질량과 진동수를 둔 채로 조화진동자의 전파핵 (25.7)을 적는다. 증명은 그 자리에 없고, 이차식인 해밀토니언에서 준고전 어림이 정확하다는 것과 그 방법으로 조화진동자의 식을 이끌어 낼 수 있다는 말이 p.121 에 있다. sin 이 음수일 때 제곱근의 어느 값을 쓰는지는 이 항목의 (3)에서 따로 정했다. (1)–(6)의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\eta_n$은 [[hermite-functions|에르미트 함수]]이고, $e_n$, $A$, 유니터리 군 $U$는 [[quantum-harmonic-oscillator|양자 조화진동자]]의 것이다. $\mathbf{L}^2 = \mathbf{L}^2(\mathbb{R}; \mathbb{C})$이고 $J$, $\mathbf{F}$는 [[fourier-transform-on-l2-of-rn|𝐋²(ℝⁿ) 의 푸리에 변환]]의 것이다. $|r| < 1$인 복소수 $r$에 대하여 $\operatorname{Re}(1 - r^2) > 0$이므로 $(1 - r^2)^{-1/2} = \exp(-\frac12\operatorname{Log}(1 - r^2))$로 쓰고([[principal-logarithm|로그의 주된 가지]]), $x, y \in \mathbb{R}$에 대하여
$$
\begin{aligned}
&M_r(x, y) = \pi^{-1/2}(1 - r^2)^{-1/2} \\
&\ \cdot \exp\Bigl(-\frac{(1 + r^2)(x^2 + y^2) - 4rxy}{2(1 - r^2)}\Bigr)
\end{aligned}
$$
로 둔다. $M_r$를 **멜러 핵**(Mehler kernel)이라 한다. $t$가 실수이고 $\sin t \ne 0$이면 $\sin t$의 부호를 $\sigma$로 쓰고
$$
\begin{aligned}
&G_t(x, y) = (2\pi|\sin t|)^{-1/2}e^{-i\pi\sigma/4} \\
&\ \cdot \exp\Bigl(\frac{i\bigl((x^2 + y^2)\cos t - 2xy\bigr)}{2\sin t}\Bigr)
\end{aligned}
$$
로 둔다.

다음이 성립한다.

1. (**멜러 공식**) 모든 $n$과 $x$에서 $|\eta_n(x)| \le (n + \frac12)^{1/4}$이고, $|r| < 1$인 모든 복소수 $r$와 $x, y \in \mathbb{R}$에서
   $$
   \sum_{n=0}^{\infty}r^n\eta_n(x)\eta_n(y) = M_r(x, y)
   $$
   이다. 급수는 절대수렴하고 $|M_r(x, y)| \le \pi^{-1/2}|1 - r^2|^{-1/2}$이다.
2. (**렌즈 변환**) 자유 입자의 해를 조화진동자의 해로 바꾸는 방법이다. $|t| < \frac\pi2$에서만 쓸 수 있다.
   - (i) $d$가 자연수이고 $v$가 $\mathbb{R}^{d+1}$에서 [[schrodinger-equation-and-probability-current|자유 슈뢰딩거 방정식]]의 해이면
     $$
     \begin{aligned}
     &u(x, t) = (\cos t)^{-d/2} \\
     &\ \cdot e^{-\frac i2\lVert x \rVert^2\tan t}\,v\Bigl(\frac{x}{\cos t}, \tan t\Bigr)
     \end{aligned}
     $$
     는 $|t| < \frac\pi2$에서 퍼텐셜이 $\frac12\lVert x \rVert^2$인 슈뢰딩거 방정식의 해이고 $u(x, 0) = v(x, 0)$이다.
   - (ii) $|t| < \frac\pi2$이고 $c = \cos t$라 하자. $T_cJf = J(c^{-1/2}f(x/c))$인 유니터리 사상을 $T_c$로 쓰면 [[free-schrodinger-equation|자유 슈뢰딩거 군]] $U_0$에 대하여
     $$
     \begin{aligned}
     U(t) &= \mathsf{M}_{\exp(-\frac i2x^2\tan t)} \\
     &\quad \cdot T_c\,U_0(\tan t)
     \end{aligned}
     $$
     이다.
3. (**전파핵**) $0 < |t| < \pi$이고 $f \in \mathcal{R}^2(\mathbb{R}; \mathbb{C})$가 절대적분가능하면
   $$
   q(x) = \int_{\mathbb{R}}G_t(x, y)f(y)\,dy
   $$
   로 정한 $q$는 연속이고 $U(t)Jf = Jq$이다.
4. (**사분의 일 주기와 반 주기**) $\mathbf{G}$가 $f \in \mathcal{S}(\mathbb{R})$에서 $\mathbf{G}Jf = J\bigl((2\pi)^{-1/2}\mathsf{F}f(\frac{x}{2\pi})\bigr)$인 유니터리 사상이고 $R$이 $RJf = J(f(-x))$인 것이라 하면
   $$
   \begin{aligned}
   U(\tfrac\pi2) &= e^{-i\pi/4}\mathbf{G}, \\
   U(\pi) &= -iR
   \end{aligned}
   $$
   이다.
5. (**분산 어림**) $\sin t \ne 0$이고 $f$가 (3)과 같으면 $U(t)Jf$를 주는 연속함수의 절댓값은 $(2\pi|\sin t|)^{-1/2}\int_{\mathbb{R}}|f|$ 이하이다.
6. (**열핵**) $t > 0$이고 $f \in \mathcal{R}^2(\mathbb{R}; \mathbb{C})$이면 $\sum_ne^{-(n + \frac12)t}\langle Jf, e_n \rangle e_n$은 연속함수
   $$
   \begin{aligned}
   &\int_{\mathbb{R}}(2\pi\sinh t)^{-1/2} \\
   &\ \cdot e^{-\frac{(x^2 + y^2)\cosh t - 2xy}{2\sinh t}}f(y)\,dy
   \end{aligned}
   $$
   가 주는 원소이다.
:::

:::english
Let $\eta_n$ be the Hermite functions and $U$ the unitary group of the harmonic oscillator $A$. For complex $|r| < 1$ let $M_r(x, y) = (\pi(1 - r^2))^{-1/2}\exp\bigl(-\frac{(1 + r^2)(x^2 + y^2) - 4rxy}{2(1 - r^2)}\bigr)$ (principal branch), and for $\sin t \ne 0$ with sign $\sigma$ let $G_t(x, y) = (2\pi|\sin t|)^{-1/2}e^{-i\pi\sigma/4}\exp\bigl(\frac{i((x^2 + y^2)\cos t - 2xy)}{2\sin t}\bigr)$.

1. (**Mehler formula**) $|\eta_n| \le (n + \frac12)^{1/4}$ and $\sum r^n\eta_n(x)\eta_n(y) = M_r(x, y)$, absolutely convergent, with $|M_r| \le \pi^{-1/2}|1 - r^2|^{-1/2}$.
2. (**Lens transform**) If $v$ solves the free equation on $\mathbb{R}^{d+1}$, then $u(x, t) = (\cos t)^{-d/2}e^{-\frac i2\lVert x \rVert^2\tan t}v(x/\cos t, \tan t)$ solves the oscillator equation for $|t| < \frac\pi2$ with the same initial value. On $\mathbf{L}^2(\mathbb{R}; \mathbb{C})$ this reads $U(t) = \mathsf{M}_{\exp(-\frac i2x^2\tan t)}T_{\cos t}U_0(\tan t)$.
3. (**Propagator**) For $0 < |t| < \pi$ and $f$ square integrable and absolutely integrable, $U(t)Jf$ is given by the continuous function $\int G_t(x, y)f(y)\,dy$.
4. (**Quarter and half period**) $U(\frac\pi2) = e^{-i\pi/4}\mathbf{G}$ with $\mathbf{G}$ the rescaled Fourier transform, and $U(\pi) = -iR$ with $R$ the reflection.
5. (**Dispersive bound**) $|U(t)f| \le (2\pi|\sin t|)^{-1/2}\int|f|$ when $\sin t \ne 0$.
6. (**Heat kernel**) For $t > 0$ the operator $e^{-tA}$ has kernel $(2\pi\sinh t)^{-1/2}\exp\bigl(-\frac{(x^2 + y^2)\cosh t - 2xy}{2\sinh t}\bigr)$.
:::

## 직관

조화진동자의 해는 준위마다 위상을 돌려 더한 급수입니다. 준위가 같은 간격이므로 위상은 $r = e^{-it}$의 거듭제곱이고, 급수는 $\sum r^n\eta_n(x)\eta_n(y)$라는 거듭제곱급수가 됩니다. 멜러 공식은 이 급수의 합이 가우스 함수 하나라는 놀라운 사실입니다.

전파핵 $G_t$가 말하는 것은 렌즈와 같습니다. 한 점에서 나온 빛이 볼록렌즈를 지나면 퍼졌다가 다시 한 점에 모입니다. 용수철에 매인 구슬도, 같은 점에서 어떤 속도로 떠나든 반 주기 뒤에는 모두 반대쪽의 같은 점에 도착합니다. $t = \pi$에서 분모의 $\sin t$가 $0$이 되는 것이 이 모임입니다. $U(\pi)$는 파동을 좌우로 뒤집기만 합니다.

그 사이의 $t = \frac\pi2$에서는 처음의 속도가 도착하는 자리를 정합니다. 그래서 그때의 자리의 분포는 처음의 운동량의 분포이고, 식으로는 푸리에 변환입니다.

## 증명

:::idea
(1)은 생성함수를 써서 $M_r(\cdot, y)$의 에르미트 계수가 $r^n\eta_n(y)$임을 보인다. (3)은 $r = \rho e^{-it}$로 놓고 $\rho$를 $1$로 보낸다. (2)의 (ii)와 (4)는 두 핵을 견준다.
:::

:::hint
$M_r$의 지수는 $-\frac14\Bigl(\frac{1 - r}{1 + r}(x + y)^2 + \frac{1 + r}{1 - r}(x - y)^2\Bigr)$로도 쓸 수 있다. 두 계수의 실수부는 양수이다.
:::

:::hint
(2)의 (i)은 미분하여 확인한다. $1 + \tan^2t = \cos^{-2}t$를 쓴다.
:::

:::proof
**1의 증명.** $\eta_n$은 급감소함수이므로 $\eta_n(x)^2 = 2\int_{-\infty}^x\eta_n\eta_n' = -2\int_x^\infty\eta_n\eta_n'$이다. 둘을 더하면 $\eta_n(x)^2 \le \int_{\mathbb{R}}|\eta_n\eta_n'| \le \lVert J\eta_n' \rVert$이고, [[hermite-functions|에르미트 함수]]의 (1), (2)에 의해 $\lVert J\eta_n' \rVert^2 = \frac{n + (n + 1)}{2} = n + \frac12$이다. 따라서 어림이 성립하고 급수는 절대수렴한다.

먼저 $r$가 실수라 하자. $y$를 고정하고 $g(x) = M_r(x, y)$라 하면 $g$는 연속이고 제곱적분가능하다. $z$를 실수라 하자. [[generating-functions-of-laguerre-and-hermite-polynomials|생성함수]]의 (1)에 의해
$$
\sum_{n=0}^{\infty}\frac{z^n}{n!}\operatorname{Hr}_n(x)e^{-x^2/2} = e^{2xz - z^2 - x^2/2}
$$
이다. 왼쪽 항들의 $\mathbf{L}^2$ 노름의 합은 유한하고([[hermite-polynomials|에르미트 다항식]]의 (6)), 유계인 구간마다 고르게 수렴하므로(생성함수의 (5)) 이 급수는 $\mathbf{L}^2$에서도 같은 함수로 수렴한다. $g$와 내적하면
$$
\begin{aligned}
&\sum_{n=0}^{\infty}\frac{z^n}{n!}\int_{\mathbb{R}}g(x)\operatorname{Hr}_n(x)e^{-x^2/2}dx \\
&\quad = \int_{\mathbb{R}}g(x)e^{2xz - z^2 - x^2/2}dx
\end{aligned}
$$
이다. 오른쪽에서 $x^2$의 계수를 모으면 $-\frac{1}{1 - r^2}$, $x$의 계수를 모으면 $\frac{2ry}{1 - r^2} + 2z$이다. 제곱을 완성하여([[gaussian-integral-examples|가우스 적분으로 구하는 적분]]의 (1)) 적분하면 앞의 상수가 지워지고, 지수는
$$
\begin{aligned}
&-\frac{(1 + r^2)y^2}{2(1 - r^2)} - z^2 \\
&\quad + (1 - r^2)\Bigl(\frac{ry}{1 - r^2} + z\Bigr)^2 \\
&= 2ryz - r^2z^2 - \frac{y^2}{2}
\end{aligned}
$$
이다. 곧 오른쪽은 $\sum_n\frac{(rz)^n}{n!}\operatorname{Hr}_n(y)e^{-y^2/2}$이다. 모든 실수 $z$에서 같으므로 $z^n$의 계수가 같다. $\eta_n$의 상수를 곱하면 $\int g\eta_n = r^n\eta_n(y)$이다.

에르미트 함수의 (5)에 의해 $\sum_{n \le N}r^n\eta_n(y)\eta_n$은 $\mathbf{L}^2$에서 $g$로 수렴한다. 이 합은 고르게도 수렴하고 그 극한은 연속이므로, 극한은 모든 $x$에서 $g(x)$이다.

$r$가 복소수일 때는 $x$, $y$를 고정한다. 양쪽은 $|r| < 1$에서 $r$의 정칙함수이고 $(-1, 1)$에서 같으므로 [[identity-theorem|일치 정리]]의 (2)에 의해 같다.

힌트의 식은 통분하여 확인한다. $\operatorname{Re}\frac{1 + r}{1 - r} = \frac{1 - |r|^2}{|1 - r|^2} > 0$이고 그 역수의 실수부도 양수이므로 지수의 실수부는 $0$ 이하이다.

**3의 증명.** $c_n = \langle Jf, e_n \rangle$이라 하자. $0 < \rho < 1$에 대하여 $r = \rho e^{-it}$라 하고
$$
\begin{aligned}
q_\rho(x) &= \sum_{n=0}^{\infty}\rho^ne^{-i(n + \frac12)t}c_n\eta_n(x) \\
&= e^{-it/2}\int_{\mathbb{R}}M_r(x, y)f(y)\,dy
\end{aligned}
$$
라 하자. 둘째 등식에서 합과 적분을 바꾼 것은 $\sum_n\rho^n(n + \frac12)^{1/2}\int|f| < \infty$이기 때문이다. 급수는 고르게, 또 $\mathbf{L}^2$에서 수렴하므로 $Jq_\rho = \sum_n\rho^ne^{-i(n + \frac12)t}c_ne_n$이고
$$
\begin{aligned}
&\lVert Jq_\rho - U(t)Jf \rVert^2 \\
&\quad = \sum_n(1 - \rho^n)^2|c_n|^2
\end{aligned}
$$
은 $\rho \to 1$일 때 $0$으로 간다.

$0 < |t| < \pi$이므로 $1 - e^{-2it} \ne 0$이고 그 실수부 $1 - \cos 2t$는 양수이다. 따라서 $\rho \to 1$일 때 $M_r(x, y)$는 $x$, $y$가 유계인 곳에서 고르게 $r = e^{-it}$를 넣은 식으로 수렴하고, $\rho$가 $1$에 가까우면 $|M_r|$는 (1)에 의해 $\rho$와 상관없는 수로 눌린다. $f$가 절대적분가능하므로 $q_\rho$는 유계인 구간마다 고르게
$$
q(x) = e^{-it/2}\int_{\mathbb{R}}M_{e^{-it}}(x, y)f(y)\,dy
$$
로 수렴한다. 그러므로 $q$는 연속이고 유계인 구간마다 $U(t)Jf$와 같은 원소를 주어 $U(t)Jf = Jq$이다(𝐋²(ℝⁿ) 의 푸리에 변환의 (2)의 (iv)).

$e^{-it/2}M_{e^{-it}} = G_t$임을 보이자. $0 < t < \pi$이면 $1 - e^{-2it} = 2\sin t \cdot e^{i(\frac\pi2 - t)}$이고 $\frac\pi2 - t \in (-\frac\pi2, \frac\pi2)$이므로
$$
(1 - e^{-2it})^{-1/2} = (2\sin t)^{-1/2}e^{-\frac{i\pi}{4} + \frac{it}{2}}
$$
이다. 또
$$
\begin{aligned}
\frac{1 + e^{-2it}}{1 - e^{-2it}} &= -i\frac{\cos t}{\sin t}, \\
\frac{e^{-it}}{1 - e^{-2it}} &= \frac{-i}{2\sin t}
\end{aligned}
$$
이므로 지수도 맞는다. $-\pi < t < 0$이면 양쪽은 $-t$일 때의 켤레이다.

**2의 (i)의 증명.** $c = \cos t$, $\tau = \tan t$라 하고 $u = Pv(y, \tau)$, $y = \frac xc$, $P = c^{-d/2}e^{-\frac i2\lVert x \rVert^2\tau}$로 쓰자. $c^{-1}$의 도함수는 $\frac\tau c$, $\tau$의 도함수는 $c^{-2}$이므로
$$
\begin{aligned}
\frac{\partial_tu}{P} &= \frac{d\tau}{2}v - \frac{i\lVert x \rVert^2}{2c^2}v \\
&\quad + \frac\tau c\langle x, \operatorname{grad}v \rangle + \frac{1}{c^2}\partial_\tau v, \\
\frac{\operatorname{lap}u}{P} &= -id\tau v - \tau^2\lVert x \rVert^2v \\
&\quad - \frac{2i\tau}{c}\langle x, \operatorname{grad}v \rangle + \frac{1}{c^2}\operatorname{lap}v
\end{aligned}
$$
이다. $\langle x, \operatorname{grad}v \rangle = \sum_jx_j\partial_jv$이다. 따라서 $i\partial_tu + \frac12\operatorname{lap}u - \frac12\lVert x \rVert^2u$를 $P$로 나누면 $d\tau$의 항과 $\operatorname{grad}v$의 항이 지워지고
$$
\begin{aligned}
&\frac{\lVert x \rVert^2}{2}\bigl(c^{-2} - \tau^2 - 1\bigr)v \\
&\quad + \frac{1}{c^2}\Bigl(i\partial_\tau v + \frac12\operatorname{lap}v\Bigr) = 0
\end{aligned}
$$
이다.

**2의 (ii)의 증명.** $t = 0$이면 분명하다. $0 < |t| < \frac\pi2$이고 $f \in C_c^\infty(\mathbb{R}; \mathbb{C})$라 하자. $\tan t$의 부호는 $\sigma$이다. [[free-schrodinger-propagator|자유 입자의 전파핵과 분산 어림]]의 (2)에 의해 오른쪽의 $Jf$에서의 값은 핵이
$$
\begin{aligned}
&c^{-1/2}(2\pi|\tan t|)^{-1/2}e^{-i\pi\sigma/4} \\
&\ \cdot \exp\Bigl(-\frac i2x^2\tan t + \frac{i(x/c - y)^2}{2\tan t}\Bigr)
\end{aligned}
$$
인 적분이 준다. $c|\tan t| = |\sin t|$이고, 지수에서 $x^2$의 계수는
$$
\begin{aligned}
&\frac i2\Bigl(\frac{1}{\cos t\sin t} - \frac{\sin t}{\cos t}\Bigr) = \frac{i\cos t}{2\sin t}
\end{aligned}
$$
이며 $xy$의 계수는 $-\frac{i}{\sin t}$, $y^2$의 계수는 $\frac{i\cos t}{2\sin t}$이다. 곧 이 핵은 $G_t$이므로 (3)에 의해 양쪽은 $Jf$에서 같다. 이런 $Jf$는 조밀하고 양쪽은 유니터리 사상이므로 같다.

**4의 증명.** $G_{\pi/2}(x, y) = (2\pi)^{-1/2}e^{-i\pi/4}e^{-ixy}$이므로 $f \in \mathcal{S}(\mathbb{R})$에서 첫째 식은 (3)이다. $\mathbf{G}$가 유니터리 사상인 것은 플랑셰렐의 등식과 변수를 바꾸는 것에서 나오고, $\mathcal{S}(\mathbb{R})$의 원소가 주는 것은 조밀하다. $\eta_n(-x) = (-1)^n\eta_n(x)$이므로 $Re_n = (-1)^ne_n$이고, $U(\pi)e_n = e^{-i\pi(n + \frac12)}e_n = -i(-1)^ne_n$이다.

**5의 증명.** $0 < |t| < \pi$이면 (3)에서 $|G_t| = (2\pi|\sin t|)^{-1/2}$이기 때문이다. 일반의 $t$는 $t = s + k\pi$($k$는 정수, $0 < s < \pi$)로 쓴다. $U(t) = U(s)U(\pi)^k$이고 (4)에 의해 $U(\pi)^kJf$는 $f(\pm x)$에 절댓값이 $1$인 상수를 곱한 함수가 준다.

**6의 증명.** $r = e^{-t}$로 놓고 (3)의 첫 부분처럼 계산한다. 이번에는 극한을 보낼 일이 없다. $y$의 함수 $M_r(x, y)$가 제곱적분가능하고 (1)의 급수가 $y$의 함수로 $\mathbf{L}^2$에서 수렴하므로 $f$가 절대적분가능하지 않아도 된다. $1 - e^{-2t} = 2e^{-t}\sinh t$, $1 + e^{-2t} = 2e^{-t}\cosh t$를 넣으면 적은 식이다.
:::

:::remark[어느 해법을 골라야 합니까?]
처음 상태가 준위 몇 개의 합이면 급수가 빠릅니다. 처음 상태가 식으로 주어진 함수이고 한 시각의 모양이 필요하면 (3)의 적분을 계산합니다. 자유 입자의 해를 이미 알고 있으면 (2)가 가장 짧습니다. 적분을 새로 하지 않고 대입만 하면 되기 때문입니다. 다만 (2)는 $|t| < \frac\pi2$에서 끝나므로, 더 긴 시간은 (4)의 $U(\frac\pi2)$나 $U(\pi)$를 곱해 옮겨야 합니다.
:::

## 예시와 반례

:::example[렌즈 변환으로 얻는 해]
$v(x, t) = (1 + it)^{-1/2}e^{-\frac{x^2}{2(1 + it)}}$은 자유 방정식의 해입니다. $t$에 $\tan t$를 넣으면 $1 + i\tan t = \frac{e^{it}}{\cos t}$이므로
$$
\begin{aligned}
u(x, t) &= e^{-it/2}\exp\Bigl(-\frac{i x^2\tan t}{2} \\
&\qquad - \frac{x^2e^{-it}}{2\cos t}\Bigr) \\
&= e^{-it/2}e^{-x^2/2}
\end{aligned}
$$
입니다. 퍼지는 파동묶음이 움직이지 않는 바닥 상태로 바뀝니다.
:::

:::example[준위의 합을 핵에서 읽기]
(6)의 핵에서 $y = x$로 놓고 적분하면
$$
\begin{aligned}
&\int_{\mathbb{R}}\frac{e^{-x^2\tanh(t/2)}}{\sqrt{2\pi\sinh t}}\,dx \\
&\quad = \frac{1}{2\sinh(t/2)}
\end{aligned}
$$
입니다. 이것은 $\sum_ne^{-(n + \frac12)t}$의 값과 같습니다. 핵만 알아도 준위의 정보를 얻을 수 있습니다.
:::

:::counterexample[$r = 1$에서는 급수가 수렴하지 않습니다]
$0 < r < 1$에서 $\sum r^n\eta_n(x)^2 = (\pi(1 - r^2))^{-1/2}e^{-x^2\frac{1 - r}{1 + r}}$이고, $r \to 1$일 때 이것은 한없이 커집니다. 따라서 어느 $x$에서도 $\sum\eta_n(x)^2$은 수렴하지 않습니다. (3)을 증명할 때 $r = e^{-it}$를 바로 넣지 않고 $\rho$를 거친 까닭입니다.
:::

:::counterexample[분산 어림은 시간이 가도 나아지지 않습니다]
자유 입자에서는 (5)에 해당하는 한계가 $t \to \infty$에서 $0$으로 갑니다. 여기서는 $t$가 $\pi$의 배수에 가까워질 때마다 한계가 다시 커집니다. 실제로 $U(\pi)$는 좁은 봉우리를 똑같이 좁은 봉우리로 되돌리므로, 더 나은 어림은 있을 수 없습니다.
:::

## 확인 질문

:::check[$U(\frac\pi2)$를 네 번 쓰면 무엇이 됩니까?]
$U(2\pi) = -1$입니다. $\mathbf{G}^4 = 1$이고 $(e^{-i\pi/4})^4 = -1$이라는 것과 맞습니다. 푸리에 변환을 네 번 하면 처음으로 돌아온다는 사실이 여기서는 구슬이 한 바퀴 도는 것으로 보입니다.
:::

:::check[처음 상태가 $f$일 때 $t = \frac\pi2$에서 자리의 확률밀도는 무엇입니까?]
(4)에 의해 $\frac{1}{2\pi}\bigl|\mathsf{F}f(\frac{x}{2\pi})\bigr|^2$입니다. 이것은 처음 상태의 운동량의 확률밀도를 $x$에서 읽은 것입니다. 진동자를 사분의 일 주기 동안 놓아두면 운동량을 자리로 바꾸어 잴 수 있습니다.
:::
