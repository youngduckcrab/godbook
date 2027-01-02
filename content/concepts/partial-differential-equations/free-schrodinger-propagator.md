---
title: 자유 입자의 전파핵과 분산 어림
title_en: The Free Propagator and the Dispersive Estimate
aliases: [자유 전파핵, 슈뢰딩거 핵, 분산 어림, 복소 가우스 함수의 푸리에 변환, free propagator, Schrödinger kernel, dispersive estimate, Fourier transform of a complex Gaussian]
kind: theorem
field: partial-differential-equations
msc: ["35Q41", "35A08", "35B40"]
level: grad
summary: 자유 슈뢰딩거 방정식의 해를 처음값과 진동하는 핵의 적분으로 적는다. 핵의 크기에서 해의 최댓값이 시간의 n/2 제곱에 반비례해 줄어든다는 분산 어림이 나오고, 해를 위상과 푸리에 변환과 늘이기로 나누는 공식과, 좁은 곳에서 출발한 해가 곧바로 어디서도 사라지지 않는다는 것을 증명한다.
requires: [free-schrodinger-equation, complex-l2-and-sobolev-spaces, multiplication-by-unbounded-functions-in-l2, fourier-transform-on-l2-of-rn, fourier-transform-on-rn, fourier-transform-and-derivatives-on-rn, fourier-inversion-on-rn, rapidly-decreasing-functions-on-rn, complex-valued-integrals-over-open-sets, parameter-integrals-over-open-sets, oscillatory-integral-with-an-endpoint-singularity, principal-logarithm, change-of-variables-in-l2, uniqueness-of-power-series-coefficients, square-integrable-functions-on-an-open-set, derivative-of-complex-exponential]
proof: full
sources:
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[25.2] 절, 식 (25.4)–(25.11), pp. 118–119"
    checked: original
    note: "출처는 한 변수이고 질량이 1 인 핵 (2πit)^{-1/2} exp(i(x − x₀)²/(2t)) 을 형식적인 가우스 적분으로 구하고, 식 (25.10)–(25.11)에서 프레넬 적분으로 핵의 적분이 1 임을 보인다. 앞의 것은 (2)에서 n = 1 인 경우이고 뒤의 것은 (6)의 둘째 문장에 해당한다. 적분이 절대수렴하지 않는 것을 다루는 극한과 n 변수의 경우를 포함한 증명은 이 사이트에서 썼다."
  - ref: simon-kato-work-on-quantum-mechanics
    loc: "16절, 식 (16.27) (p.160)"
    checked: original
    note: "퍼텐셜이 있을 때의 L^p 분산 어림을 적으며 퍼텐셜이 0 인 경우를 본보기로 든다. 그 식에서 퍼텐셜이 0 이고 p = 1 인 것이 (3)이다. 상수는 밝히지 않는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
기호는 [[free-schrodinger-equation|자유 슈뢰딩거 방정식을 푸리에 변환으로 풀기]]의 것이고 $U_0$은 그 항목의 유니터리 군이다. $\operatorname{Log}$는 [[principal-logarithm|주 로그]]이다. 실수부가 양수인 복소수 $z$에 대하여 $z^{-n/2} = \exp(-\frac n2\operatorname{Log} z)$로 쓰고, $0$이 아닌 실수 $t$에 대하여
$$
(2\pi it)^{-n/2} = (2\pi|t|)^{-n/2}e^{-i\pi n\operatorname{sgn}(t)/4}
$$
로 쓴다. $\operatorname{sgn}(t)$는 $t > 0$이면 $1$, $t < 0$이면 $-1$이다. $t \ne 0$일 때 $x \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
K_t(x) &= (2\pi it)^{-n/2}e^{i\lVert x \rVert^2/(2t)}, \\
e_t(x) &= e^{i\lVert x \rVert^2/(2t)}
\end{aligned}
$$
로 둔다. $K_t$를 **자유 전파핵**(free propagator)이라 한다.

다음이 성립한다. $t$는 $0$이 아닌 실수이다.

1. (**복소 가우스 함수의 푸리에 변환**) $\operatorname{Re} z > 0$이면 $x$에서의 값이 $e^{-\pi z\lVert x \rVert^2}$인 함수는 $\mathcal{S}(\mathbb{R}^n)$의 원소이고
   $$
   \mathsf{F}\bigl(e^{-\pi z\lVert x \rVert^2}\bigr)(\xi) = z^{-n/2}e^{-\pi\lVert \xi \rVert^2/z}
   $$
   이다.
2. (**핵으로 적은 해**) $f \in \mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$가 절대적분가능하면
   $$
   q(x) = \int_{\mathbb{R}^n}K_t(x - y)f(y)\,dy
   $$
   로 정한 $q$는 연속이고 $\mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$에 들며 $U_0(t)Jf = Jq$이다.
3. (**분산 어림**) (2)에서 모든 $x$에 대하여
   $$
   |q(x)| \le (2\pi|t|)^{-n/2}\int_{\mathbb{R}^n}|f|
   $$
   이다.
4. (**인수분해**) 모든 $g \in \mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$에 대하여
   $$
   \mathcal{D}_tJg = J\Bigl((2\pi it)^{-n/2}g\Bigl(\frac{x}{2\pi t}\Bigr)\Bigr)
   $$
   인 연속 사상 $\mathcal{D}_t : \mathbf{L}^2(\mathbb{R}^n; \mathbb{C}) \to \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$가 정확히 하나 있고, 그것은 전사인 유니터리 사상이다. 또
   $$
   U_0(t) = \mathsf{M}_{e_t}\,\mathcal{D}_t\,\mathbf{F}\,\mathsf{M}_{e_t}
   $$
   이다. (2)의 $f$에서는 모든 $x$에서
   $$
   \begin{aligned}
   &q(x) = (2\pi it)^{-n/2}\,e_t(x) \\
   &\quad \cdot \mathsf{F}(e_tf)\Bigl(\frac{x}{2\pi t}\Bigr)
   \end{aligned}
   $$
   이다.
5. (**곧바로 모든 곳에 퍼진다**) $f \in C_c(\mathbb{R}^n; \mathbb{C})$이고 $f \ne 0$이면, (2)의 $q$는 공집합이 아닌 어떤 열린집합에서도 영함수가 아니다.
6. (**핵의 적분**) $\int_{\mathbb{R}^n}|K_t|$는 유한하지 않다. 그러나 $R$이 커질 때 $\int_{(-R, R)^n}K_t$는 $1$로 수렴한다.
:::

:::english
Notation is that of the entry on solving the free Schrödinger equation by the Fourier transform, and $U_0$ is the unitary group of that entry. $\operatorname{Log}$ is the principal logarithm. For a complex number $z$ with positive real part we write $z^{-n/2} = \exp(-\frac n2\operatorname{Log} z)$, and for a nonzero real number $t$ we write $(2\pi it)^{-n/2} = (2\pi|t|)^{-n/2}e^{-i\pi n\operatorname{sgn}(t)/4}$, where $\operatorname{sgn}(t)$ is $1$ for $t > 0$ and $-1$ for $t < 0$. For $t \ne 0$ and $x \in \mathbb{R}^n$ put
$$
\begin{aligned}
K_t(x) &= (2\pi it)^{-n/2}e^{i\lVert x \rVert^2/(2t)}, \\
e_t(x) &= e^{i\lVert x \rVert^2/(2t)} .
\end{aligned}
$$
We call $K_t$ the **free propagator**.

The following hold, where $t$ is a nonzero real number.

1. (The Fourier transform of a complex Gaussian) If $\operatorname{Re} z > 0$, the function with value $e^{-\pi z\lVert x \rVert^2}$ at $x$ belongs to $\mathcal{S}(\mathbb{R}^n)$ and
   $$
   \mathsf{F}\bigl(e^{-\pi z\lVert x \rVert^2}\bigr)(\xi) = z^{-n/2}e^{-\pi\lVert \xi \rVert^2/z}.
   $$
2. (The solution as an integral against the kernel) If $f \in \mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$ is absolutely integrable, the function
   $$
   q(x) = \int_{\mathbb{R}^n}K_t(x - y)f(y)\,dy
   $$
   is continuous, belongs to $\mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$, and $U_0(t)Jf = Jq$.
3. (The dispersive estimate) In (2), for every $x$,
   $$
   |q(x)| \le (2\pi|t|)^{-n/2}\int_{\mathbb{R}^n}|f| .
   $$
4. (Factorisation) There is exactly one continuous map $\mathcal{D}_t : \mathbf{L}^2(\mathbb{R}^n; \mathbb{C}) \to \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$ with $\mathcal{D}_tJg = J\bigl((2\pi it)^{-n/2}g\bigl(\frac{x}{2\pi t}\bigr)\bigr)$ for all $g \in \mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$, and it is a surjective unitary map. Moreover
   $$
   U_0(t) = \mathsf{M}_{e_t}\,\mathcal{D}_t\,\mathbf{F}\,\mathsf{M}_{e_t} .
   $$
   For $f$ as in (2) we have, for every $x$,
   $$
   \begin{aligned}
   &q(x) = (2\pi it)^{-n/2}\,e_t(x) \\
   &\quad \cdot \mathsf{F}(e_tf)\Bigl(\frac{x}{2\pi t}\Bigr) .
   \end{aligned}
   $$
5. (Instant spreading) If $f \in C_c(\mathbb{R}^n; \mathbb{C})$ and $f \ne 0$, the function $q$ of (2) is not the zero function on any nonempty open set.
6. (The integral of the kernel) The integral $\int_{\mathbb{R}^n}|K_t|$ is not finite. However, $\int_{(-R, R)^n}K_t$ converges to $1$ as $R$ grows.
:::

## 직관

열핵은 어디서나 양수이고 멀리서 빠르게 작아졌습니다. $K_t$의 절댓값은 모든 곳에서 $(2\pi|t|)^{-n/2}$로 같습니다. 한 점에서 출발한 입자는 모든 운동량을 골고루 갖고 있어서, 시각 $t$에는 어디에나 같은 크기로 퍼져 있다고 읽을 수 있습니다. 위치를 가려 주는 것은 크기가 아니라 위상 $\lVert x - y \rVert^2/(2t)$입니다. 이것은 시간 $t$ 동안 $y$에서 $x$로 곧게 간 고전 입자의 운동에너지에 시간을 곱한 양입니다.

분산 어림은 해의 높이가 낮아진다는 말이고, 넓이 $\int|u|^2$은 그대로이므로 그만큼 옆으로 퍼진다는 말입니다. 차원이 높을수록 퍼질 방향이 많아 더 빨리 낮아집니다. 이 어림은 처음값의 $\int|f|$로 나중의 최댓값을 누르는 것이지, 해의 높이가 처음부터 계속 줄어든다는 말은 아닙니다. 처음의 위상을 잘 맞추면 한동안 모였다가 퍼집니다.

인수분해 (4)는 해를 네 단계로 나눕니다. 위상을 곱하고, 푸리에 변환하고, $2\pi t$배로 늘이고, 다시 위상을 곱합니다. $t$가 아주 크면 첫 단계의 위상은 거의 $1$이므로, 나중의 모양은 처음값의 푸리에 변환을 늘인 것이 됩니다.

## 증명

:::idea
$e^{-2\pi^2it\lVert \xi \rVert^2}$은 절대적분가능하지 않아 바로 역변환할 수 없다. 대신 $e^{-2\pi^2(\varepsilon + it)\lVert \xi \rVert^2}$을 곱하면 (1)로 핵을 정확히 계산할 수 있다. 그런 다음 $\varepsilon$을 $0$으로 보낸다. 핵의 크기가 $\varepsilon$에 상관없이 $(2\pi|t|)^{-n/2}$ 이하라는 것이 극한을 허락하고, 그것이 곧 분산 어림이다.
:::

:::hint
(1)은 $n = 1$이면 된다. $g(\xi) = \int e^{-\pi zx^2 - 2\pi ix\xi}\,dx$가 만족하는 일계 상미분방정식을 찾아라.
:::

:::hint
(5)에서는 (4)를 써서 문제를 바꾸어라. 콤팩트 집합 밖에서 $0$인 연속함수의 푸리에 변환을 직선 위에서만 보면 어떤 함수인가?
:::

:::proof
**1의 증명.** $n = 1$이라 하자. $h(x) = e^{-\pi zx^2}$의 도함수는 모두 $h$에 다항식을 곱한 것이고 $|h(x)| = e^{-\pi(\operatorname{Re} z)x^2}$이므로 $h \in \mathcal{S}(\mathbb{R})$이다. $g = \mathsf{F}h$라 하자. $h'(x) = -2\pi zx\,h(x)$를 변환하자. [[fourier-transform-and-derivatives-on-rn|ℝⁿ 의 푸리에 변환과 미분]]의 (4)에 의해 왼쪽은 $2\pi i\xi g(\xi)$이고, $g' = \mathsf{F}(-2\pi ixh(x))$이므로 오른쪽은 $-2\pi z\cdot\frac{i}{2\pi}g'(\xi) = -izg'(\xi)$이다. 따라서
$$
g'(\xi) = -\frac{2\pi\xi}{z}\,g(\xi)
$$
이고, $g(\xi)e^{\pi\xi^2/z}$의 도함수는 $0$이므로 $g(\xi) = g(0)e^{-\pi\xi^2/z}$이다. $x^2 = s$로 바꾸면
$$
\begin{aligned}
g(0) &= 2\int_0^\infty e^{-\pi zx^2}dx \\
&= \int_0^\infty s^{-1/2}e^{-\pi zs}\,ds \\
&= \Gamma(\tfrac12)\exp\bigl(-\tfrac12\operatorname{Log}(\pi z)\bigr) \\
&= z^{-1/2}
\end{aligned}
$$
이다. 셋째 등식은 [[oscillatory-integral-with-an-endpoint-singularity|끝점에 특이점이 있는 진동 적분]]의 (1)이고, 마지막 등식에는 $\Gamma(\frac12) = \sqrt\pi$와 $\operatorname{Log}(\pi z) = \log\pi + \operatorname{Log} z$를 썼다.

일반의 $n$에서 $e^{-\pi z\lVert x \rVert^2} = \prod_je^{-\pi zx_j^2}$이 $\mathcal{S}(\mathbb{R}^n)$에 드는 것은 위와 같고, [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]]의 (4)를 거듭 쓰면 변환은 $\prod_jz^{-1/2}e^{-\pi\xi_j^2/z}$이다.

**2와 3의 증명.** $|K_t| = (2\pi|t|)^{-n/2}$이므로 $K_t(x - y)f(y)$는 $y$에 대하여 절대적분가능하고 (3)이 성립하며, [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (1)에 의해 $q$는 연속이다.

$\varepsilon > 0$이고 $z = 2\pi(\varepsilon + it)$, $m_\varepsilon(\xi) = e^{-\pi z\lVert \xi \rVert^2}$이라 하자. $\mathsf{F}f$는 연속이고 유계이므로 $m_\varepsilon\mathsf{F}f$는 절대적분가능하고 제곱적분가능하다. [[fourier-transform-on-l2-of-rn|𝐋²(ℝⁿ) 의 푸리에 변환]]의 (2)에 의해 $m_\varepsilon(\mathsf{D})Jf = Jq_\varepsilon$이고
$$
q_\varepsilon(x) = \int_{\mathbb{R}^n}\mathsf{F}f(\xi)\,m_\varepsilon(\xi)e^{2\pi i\langle x, \xi \rangle}\,d\xi
$$
이다. $\xi$의 함수 $m_\varepsilon(\xi)e^{2\pi i\langle x, \xi \rangle}$의 $y$에서의 푸리에 변환은 (1)과 [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]]의 (2)에 의해 $z^{-n/2}e^{-\pi\lVert y - x \rVert^2/z}$이므로, 곱셈 공식([[fourier-inversion-on-rn|ℝⁿ 의 푸리에 반전 공식]]의 (1))에서
$$
q_\varepsilon(x) = \int_{\mathbb{R}^n}z^{-n/2}e^{-\pi\lVert x - y \rVert^2/z}f(y)\,dy
$$
이다. $\operatorname{Re}(1/z) > 0$이고 $|z| \ge 2\pi|t|$이므로 여기의 핵의 절댓값은 $(2\pi|t|)^{-n/2}$ 이하이다.

$\varepsilon$을 $0$으로 보내자. $z$는 $2\pi it$로, $\operatorname{Log} z$는 $\log(2\pi|t|) + \frac{i\pi}{2}\operatorname{sgn}(t)$로, $-\pi/z$는 $\frac{i}{2t}$로 가므로, 핵은 $\lVert x - y \rVert \le \rho$에서 고르게 $K_t(x - y)$로 수렴한다. $\lVert x \rVert \le r$인 $x$에 대하여 적분을 $\lVert y \rVert \le R$인 부분과 나머지로 나누면, 나머지의 차는 $2(2\pi|t|)^{-n/2}\int_{\lVert y \rVert > R}|f|$ 이하이다. $R$을 크게 잡은 뒤 $\varepsilon$을 작게 하면 $q_\varepsilon$은 $\lVert x \rVert \le r$에서 고르게 $q$로 수렴한다.

한편 $m_\varepsilon$은 절댓값이 $1$ 이하이고 콤팩트 집합에서 고르게 $e^{-2\pi^2it\lVert \xi \rVert^2}$으로 수렴하므로, [[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]]의 (5)에 의해 $Jq_\varepsilon = m_\varepsilon(\mathsf{D})Jf$는 $U_0(t)Jf$로 수렴한다. $B$가 원점이 중심인 열린 공이면 $\int_B|q|^2 = \lim\int_B|q_\varepsilon|^2 \le \lVert Jf \rVert^2$이므로 $q \in \mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$이다. $\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$이면
$$
\begin{aligned}
\langle Jq, J\varphi \rangle &= \int q\overline{\varphi} = \lim\int q_\varepsilon\overline{\varphi} \\
&= \langle U_0(t)Jf, J\varphi \rangle
\end{aligned}
$$
이다. [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 (5)의 (iii)에 의해 $Jq = U_0(t)Jf$이다.

**4의 증명.** $T(x) = x/(2\pi t)$는 $\mathbb{R}^n$의 미분동형이고 $|\det DT| = (2\pi|t|)^{-n}$이다. [[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 (1)의 $S_T$를 복소수로 늘이고([[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 (2)) 절댓값이 $1$인 수 $e^{-i\pi n\operatorname{sgn}(t)/4}$을 곱한 것이 $\mathcal{D}_t$이다. $J$의 상이 조밀하므로 하나뿐이다.

(2)의 $f$에서 $\lVert x - y \rVert^2 = \lVert x \rVert^2 - 2\langle x, y \rangle + \lVert y \rVert^2$이고 $-\frac{i}{t}\langle x, y \rangle = -2\pi i\langle y, \frac{x}{2\pi t} \rangle$이므로
$$
\begin{aligned}
q(x) &= (2\pi it)^{-n/2}e_t(x) \\
&\quad \cdot \int e_t(y)f(y)e^{-2\pi i\langle y, x/(2\pi t) \rangle}\,dy
\end{aligned}
$$
이고, 적분은 $\mathsf{F}(e_tf)$의 $x/(2\pi t)$에서의 값이다. 따라서 $f \in C_c(\mathbb{R}^n; \mathbb{C})$이면 $U_0(t)Jf = \mathsf{M}_{e_t}\mathcal{D}_t\mathbf{F}\mathsf{M}_{e_t}Jf$이다. 두 쪽이 모두 연속이고 $JC_c(\mathbb{R}^n; \mathbb{C})$가 조밀하므로 모든 원소에서 같다.

**5의 증명.** $q$가 공집합이 아닌 열린집합에서 $0$이면 (4)에 의해 $g = e_tf \in C_c(\mathbb{R}^n; \mathbb{C})$의 변환 $\mathsf{F}g$도 공집합이 아닌 어떤 열린집합 $W$에서 $0$이다. $\xi_0 \in W$, $\eta \in \mathbb{R}^n$이라 하고 실수 $s$에 대하여 $\phi(s) = \mathsf{F}g(\xi_0 + s\eta)$라 하자. $g$가 $0$이 아닌 점이 모두 드는 공에서 $|\langle y, \eta \rangle|$가 유계이므로 지수함수의 급수는 그 공에서 고르게 수렴하고
$$
\begin{aligned}
\phi(s) &= \sum_{k=0}^{\infty}c_ks^k, \\
c_k &= \frac{1}{k!}\int g(y)e^{-2\pi i\langle y, \xi_0 \rangle} \\
&\qquad \cdot (-2\pi i\langle y, \eta \rangle)^k\,dy
\end{aligned}
$$
가 모든 $s$에서 성립한다. $|s|$가 작으면 $\phi(s) = 0$이므로, 실수부와 허수부에 [[uniqueness-of-power-series-coefficients|멱급수의 계수는 하나로 정해진다]]의 (3)을 쓰면 모든 $c_k$가 $0$이고 $\mathsf{F}g(\xi_0 + \eta) = \phi(1) = 0$이다. $\eta$는 마음대로이므로 $\mathsf{F}g = 0$이고, $g$가 연속이므로 $g = 0$이다([[fourier-inversion-on-rn|ℝⁿ 의 푸리에 반전 공식]]의 (4)). $e_t$는 $0$이 되지 않으므로 $f = 0$이다.

**6의 증명.** $|K_t|$는 양의 상수이므로 적분이 유한하지 않다. $K_t$는 $(2\pi it)^{-1/2}e^{ix_j^2/(2t)}$의 곱이므로
$$
\begin{aligned}
&\int_{(-R, R)^n}K_t \\
&\ = \Bigl((2\pi it)^{-1/2}\int_{-R}^{R}e^{iy^2/(2t)}dy\Bigr)^n
\end{aligned}
$$
이다. [[oscillatory-integral-with-an-endpoint-singularity|끝점에 특이점이 있는 진동 적분]]의 (4)에서 $x = \frac{1}{2|t|}$, $\sigma = \operatorname{sgn}(t)$로 두면 $R$이 커질 때 적분은 $\sqrt{2\pi|t|}\,e^{i\pi\operatorname{sgn}(t)/4}$으로 수렴하고, 괄호 안은 $1$로 수렴한다.
:::

## 예시와 반례

:::example[상자 모양의 처음값이 퍼진 뒤의 모양]
$n = 1$이고 $a > 0$이며 $f$가 $[-a, a]$에서 $1$, 그 밖에서 $0$이라 합시다. (4)에서 $|e_t(y) - 1| \le y^2/(2|t|)$이므로 $\mathsf{F}(e_tf)$와 $\mathsf{F}f$의 차는 모든 점에서 $\int_{-a}^{a}\frac{y^2}{2|t|}dy = \frac{a^3}{3|t|}$ 이하입니다. $\mathsf{F}f(\xi) = \frac{\sin 2\pi a\xi}{\pi\xi}$이므로
$$
\begin{aligned}
&\Bigl|\,|q(x)| - \frac{2a}{\sqrt{2\pi|t|}}\Bigl|\frac{\sin(ax/t)}{ax/t}\Bigr|\,\Bigr| \\
&\quad \le \frac{a^3}{3|t|\sqrt{2\pi|t|}}
\end{aligned}
$$
입니다. $a = 1$이고 $t = 10$이면 가운데의 높이는 $0.2523$에서 $0.0042$를 벗어나지 않고, 첫 골짜기는 $x = \pi t/a \approx 31.4$ 가까이에 있습니다. 좁은 상자(작은 $a$)일수록 넓게 퍼집니다. 틈을 지난 빛의 회절 무늬와 같은 모양입니다.
:::

:::example[모였다가 퍼지는 처음값]
$T > 0$이고 위의 $f$에 위상을 곱한 $f_T(y) = e^{-iy^2/(2T)}f(y)$에서 출발합시다. 시각 $T$에는 $e_Tf_T = f$이므로 (4)에서
$$
|q(0)| = \frac{1}{\sqrt{2\pi T}}\int_{-a}^{a}dy = \frac{2a}{\sqrt{2\pi T}}
$$
입니다. 이것은 분산 어림의 오른쪽과 같으므로 그 상수를 줄일 수 없습니다. $T < 2a^2/\pi$이면 이 값은 $1$보다 큽니다. 처음에 높이가 $1$이던 해가 시각 $T$에 더 높아진 것입니다. 분산 어림은 큰 시각의 어림이고, 해의 높이가 늘 줄어든다는 말이 아닙니다.
:::

:::counterexample[유한한 시간에 도달하는 먼 곳]
$f \in C_c(\mathbb{R}; \mathbb{C})$가 $[-1, 1]$ 밖에서 $0$이고 영함수가 아니라 합시다. (5)에 의해 시각이 아무리 작아도 $x = 10^6$ 둘레의 어떤 구간에서도 $q$는 영함수가 아닙니다. 파동방정식에서는 시각 $t$에 $|x| > 1 + ct$인 곳이 모두 $0$이었습니다. 슈뢰딩거 방정식에는 그런 속도의 한계가 없습니다. 운동량이 큰 몫이 아무리 작아도 있고, 운동량이 클수록 빨리 가기 때문입니다.
:::

:::counterexample[절대적분가능하지 않은 처음값]
$n = 1$이고 $v(x) = e^{-ix^2/2}(1 + |x|)^{-3/4}$이라 합시다. $|v|^2 = (1 + |x|)^{-3/2}$의 적분은 유한하지만 $\int|v|$는 유한하지 않습니다. 시각 $1$에 $x = 0$에서 (2)의 식을 쓰면 위상이 지워져 $(2\pi i)^{-1/2}\int(1 + |y|)^{-3/4}dy$가 되고 이것은 발산합니다. $U_0(1)Jv$는 $\mathbf{L}^2$의 원소로 멀쩡히 있지만, 핵의 적분으로 점마다 적을 수는 없습니다. 이때도 (4)의 인수분해는 성립합니다.
:::

## 확인 질문

:::check[3차원에서 시각이 네 배가 되면 분산 어림의 오른쪽은 몇 배가 되는가?]
$4^{-3/2} = 1/8$배입니다. 확률밀도 $|q|^2$의 어림은 $1/64$배입니다. 길이가 시간에 비례해 늘어나 부피가 $64$배가 되는 것과 맞습니다.
:::

:::check[$U_0(t)U_0(-t)Jf = Jf$를 핵으로 적은 식은 왜 조심해야 하는가?]
$K_t$와 $K_{-t}$는 절대적분가능하지 않아서, 두 적분을 이어 쓴 뒤 순서를 바꾸는 계산이 정당화되지 않기 때문입니다. 등식 자체는 [[free-schrodinger-equation|자유 슈뢰딩거 방정식을 푸리에 변환으로 풀기]]의 (1)의 유니터리 군의 성질에서 나옵니다.
:::
