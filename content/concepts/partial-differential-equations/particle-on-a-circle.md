---
title: 원 위의 입자
title_en: A Particle on a Circle
aliases: [고리 위의 입자, 주기 경계조건의 슈뢰딩거 방정식, 비틀린 주기 조건, 아로노프–봄 고리, particle on a ring, twisted periodic boundary condition, Aharonov–Bohm ring]
kind: proposition
field: partial-differential-equations
msc: ["35Q41", "81Q05", "42A16"]
level: grad
summary: "한 바퀴 돌면 정해진 위상이 곱해진다는 조건 아래에서 원 위의 자유 입자를 푼다. 에너지 준위가 위상에 따라 움직이는 것, 겹치는 준위와 확률흐름을 구하고, 직선 위의 해를 감아 원 위의 해를 얻으며, 원의 핵을 급수로 적으면 어디에서도 수렴하지 않는 것을 보인다."
requires: [unitary-groups-and-their-generators, complex-l2-and-sobolev-spaces, orthonormal-basis-of-a-hilbert-space, decay-of-fourier-coefficients, free-schrodinger-equation, schrodinger-equation-and-probability-current, complex-valued-integrals-over-open-sets, weierstrass-m-test, free-schrodinger-propagator]
proof: full
sources:
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[9.8] 절 (p.50); [10.6] Definition of currents (p.55); [10.10]의 clean ring 문단 (p.57); [45.1] The Aharonov-Bohm geometry, 식 (45.1)–(45.5) (pp.219–220); [45.2] 식 (45.15)와 그 뒤의 문단 (p.221)"
    checked: original
    note: "출처는 둘레 L 인 고리에서 주기 조건을 두고 H = (1/2m)(p − eΦ/(cL))² 의 고윳값 (45.5)를 적는다. 함수에 위상을 곱해 일차항을 없애면 해밀토니언은 −½∂² 이 되고 대신 조건이 비틀린다. L = 2π, m = 1 이고 eΦ/c = −θ 일 때가 (2)이다. 자속이 단위의 정수배만큼 바뀌면 스펙트럼이 되풀이된다는 p.219 의 말은 (1)의 (iii)에 해당한다. 흐름이 에너지를 자속으로 미분한 것이라는 (2)의 (iii)은 [10.6]의 정의와 맞는다. p.57 은 돌리기와 뒤집기의 대칭에서 준위가 둘씩 겹치는 까닭을 설명한다. 반례 '고리를 한 곳에서 막으면 자속은 아무 일도 하지 않는다'는 열린 사슬에서는 벡터 퍼텐셜을 없앨 수 있다는 [9.8]과 같은 발상이고, 투과율이 0 일 때 무한히 깊은 우물이 된다는 p.221 과 같은 대상이다. (1)의 정의역 판정과 (3), (4)의 증명은 이 사이트에서 썼다."
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 2, One dimension 1. Circle (p.15)"
    checked: original
    note: "주기 조건을 둔 원의 고유함수 e^{ijx} 와 고윳값 j² 이 있다. θ = 0 인 경우이고, 출처의 고윳값은 −d²/dx² 의 것이므로 여기의 에너지의 두 배이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\theta \in \mathbb{R}$이다. 둘레가 $2\pi$인 원을 길이 $2\pi$인 구간의 두 끝을 붙인 것으로 보고, 한 바퀴 돌면 $e^{i\theta}$이 곱해지는 함수를 다룬다. $H = \mathbf{L}^2((0, 2\pi); \mathbb{C})$이고, $k \in \mathbb{Z}$마다
$$
\begin{aligned}
\kappa_k &= k + \frac{\theta}{2\pi}, \\
w_k(x) &= \frac{1}{\sqrt{2\pi}}e^{i\kappa_kx}
\end{aligned}
$$
로 둔다. $\theta = 0$이면 보통의 주기 조건이다. $w_k$를 $(0, 2\pi)$로 제한한 것도 $w_k$로 쓴다. 다음이 성립한다.

1. (**군과 경계조건**)
   - (i) $\{Jw_k : k \in \mathbb{Z}\}$는 $H$의 정규직교 기저이고
     $$
     \begin{aligned}
     &U^\theta(t)u \\
     &\ = \sum_{k \in \mathbb{Z}}e^{-i\kappa_k^2t/2}\langle u, Jw_k \rangle Jw_k
     \end{aligned}
     $$
     는 $H$의 유니터리 군이다. 그 생성작용소를 $A^\theta$이라 하면 $A^\theta Jw_k = \frac12\kappa_k^2Jw_k$이다.
   - (ii) $f : \mathbb{R} \to \mathbb{C}$가 두 번 연속미분가능하고 $Jf$가 $f$를 $(0, 2\pi)$로 제한한 것이 주는 $H$의 원소라 하자. $Jf \in D(A^\theta)$인 것은 정확히
     $$
     \begin{aligned}
     f(2\pi) &= e^{i\theta}f(0), \\
     f'(2\pi) &= e^{i\theta}f'(0)
     \end{aligned}
     $$
     일 때이고, 그때 $A^\theta Jf = -\frac12Jf''$이다.
   - (iii) $U^{\theta + 2\pi} = U^\theta$이다.

2. (**준위와 흐름**) $E_k(\theta) = \dfrac12\Bigl(k + \dfrac{\theta}{2\pi}\Bigr)^2$으로 쓴다.
   - (i) 가장 낮은 에너지는 $\frac{\theta}{2\pi}$에서 가장 가까운 정수까지의 거리의 제곱의 절반이다.
   - (ii) $\frac{\theta}{\pi}$가 정수가 아니면 $E_k(\theta)$들은 모두 다르다. $\frac{\theta}{2\pi}$가 정수이면 값 $0$은 한 번, 다른 값은 꼭 두 번 나온다. $\frac{\theta}{\pi}$가 홀수이면 모든 값이 꼭 두 번 나온다.
   - (iii) 정상상태 $w_k$의 확률흐름은 자리에 상관없이
     $$
     \mathfrak{j}_{w_k} = \frac{\kappa_k}{2\pi} = \frac{dE_k}{d\theta}
     $$
     이다.

3. (**직선의 해를 감는다**) $f \in C_c^\infty(\mathbb{R}; \mathbb{C})$이고 $u : \mathbb{R}^2 \to \mathbb{C}$가 처음값이 $f$인 [[free-schrodinger-equation|자유 슈뢰딩거 방정식을 푸리에 변환으로 풀기]]의 (2)의 (i)의 해라 하자. 급수
   $$
   \begin{aligned}
   &P(x, t) \\
   &\ = \sum_{m \in \mathbb{Z}}e^{-i\theta m}u(x + 2\pi m, t)
   \end{aligned}
   $$
   는 $\mathbb{R}$의 유계 구간 둘의 곱마다 그 위에서 고르게 절대수렴하고, $P(x + 2\pi, t) = e^{i\theta}P(x, t)$이며, 모든 $t$에서
   $$
   JP(\cdot, t) = U^\theta(t)JP(\cdot, 0)
   $$
   이다. 또 $\langle JP(\cdot, t), Jw_k \rangle = \frac{1}{\sqrt{2\pi}}\,\mathsf{F}f\bigl(\frac{\kappa_k}{2\pi}\bigr)e^{-i\kappa_k^2t/2}$이다.

4. (**핵의 급수는 수렴하지 않는다**) $x, t \in \mathbb{R}$가 무엇이든, $N$번째 항이
   $$
   \sum_{k=-N}^{N}e^{i\kappa_kx - i\kappa_k^2t/2}
   $$
   인 수열은 수렴하지 않는다.
:::

:::english
Let $\theta \in \mathbb{R}$, $H = \mathbf{L}^2((0, 2\pi); \mathbb{C})$, and for $k \in \mathbb{Z}$ put $\kappa_k = k + \frac{\theta}{2\pi}$ and $w_k(x) = \frac{1}{\sqrt{2\pi}}e^{i\kappa_kx}$. We regard the circle of length $2\pi$ as an interval with its ends glued and consider functions that are multiplied by $e^{i\theta}$ after one turn; $\theta = 0$ is the ordinary periodic condition.

1. (**Group and boundary condition**)
   - (i) $\{Jw_k : k \in \mathbb{Z}\}$ is an orthonormal basis of $H$ and $U^\theta(t)u = \sum_ke^{-i\kappa_k^2t/2}\langle u, Jw_k \rangle Jw_k$ is a unitary group. Its generator $A^\theta$ satisfies $A^\theta Jw_k = \frac12\kappa_k^2Jw_k$.
   - (ii) Let $f : \mathbb{R} \to \mathbb{C}$ be twice continuously differentiable and let $Jf$ be the element of $H$ given by its restriction to $(0, 2\pi)$. Then $Jf \in D(A^\theta)$ exactly when $f(2\pi) = e^{i\theta}f(0)$ and $f'(2\pi) = e^{i\theta}f'(0)$, and in that case $A^\theta Jf = -\frac12Jf''$.
   - (iii) $U^{\theta + 2\pi} = U^\theta$.

2. (**Levels and current**) Write $E_k(\theta) = \frac12\bigl(k + \frac{\theta}{2\pi}\bigr)^2$.
   - (i) The lowest energy is half the square of the distance from $\frac{\theta}{2\pi}$ to the nearest integer.
   - (ii) If $\frac\theta\pi$ is not an integer, the $E_k(\theta)$ are all different. If $\frac{\theta}{2\pi}$ is an integer, the value $0$ occurs once and every other value exactly twice. If $\frac\theta\pi$ is odd, every value occurs exactly twice.
   - (iii) The probability current of the stationary state $w_k$ is the constant $\mathfrak{j}_{w_k} = \frac{\kappa_k}{2\pi} = \frac{dE_k}{d\theta}$.

3. (**Wrapping the solution on the line**) Let $f \in C_c^\infty(\mathbb{R}; \mathbb{C})$ and let $u : \mathbb{R}^2 \to \mathbb{C}$ be the smooth solution of the free equation with initial value $f$. The series $P(x, t) = \sum_{m \in \mathbb{Z}}e^{-i\theta m}u(x + 2\pi m, t)$ converges absolutely and uniformly on every product of two bounded intervals, $P(x + 2\pi, t) = e^{i\theta}P(x, t)$, and $JP(\cdot, t) = U^\theta(t)JP(\cdot, 0)$ for all $t$. Moreover $\langle JP(\cdot, t), Jw_k \rangle = \frac{1}{\sqrt{2\pi}}\,\mathsf{F}f\bigl(\frac{\kappa_k}{2\pi}\bigr)e^{-i\kappa_k^2t/2}$.

4. (**The series for the kernel does not converge**) For all $x, t \in \mathbb{R}$ the sequence whose $N$th term is $\sum_{k=-N}^{N}e^{i\kappa_kx - i\kappa_k^2t/2}$ does not converge.
:::

## 직관

원 위의 파동은 한 바퀴 돌아 자기 자신과 이어져야 합니다. 주기 조건이면 둘레에 파장이 정수 번 들어가야 하므로 파수는 정수입니다. 한 바퀴에 위상 $e^{i\theta}$이 더 붙으면 허용된 파수가 모두 $\theta/2\pi$만큼 밀립니다. 에너지는 밀린 파수의 제곱의 절반입니다. $\theta$를 $0$에서 $2\pi$까지 늘이면 준위 하나하나는 움직이지만 전체 목록은 처음으로 돌아옵니다.

이 위상은 고리 한가운데를 지나는 자기장이 만듭니다. $u(x) = e^{i\theta x/(2\pi)}v(x)$로 두면 $v$는 보통의 주기 조건을 만족하고, 에너지는 $\frac12\bigl(-i\partial_1 + \frac{\theta}{2\pi}\bigr)^2$이 됩니다. 더해진 수가 자기장의 벡터 퍼텐셜에 해당합니다. 입자가 지나는 고리 위에는 자기장이 없어도 에너지가 달라집니다. 이것을 아로노프–봄 효과라 합니다.

$\theta = 0$일 때 준위가 둘씩 겹치는 것은 같은 빠르기로 왼쪽으로 도는 것과 오른쪽으로 도는 것의 에너지가 같기 때문입니다. $k = 0$은 돌지 않으므로 짝이 없습니다.

(3)은 긴 실을 원통에 감는 그림입니다. 직선 위에서 퍼져 나간 파동이 원에서는 몇 바퀴를 돌아 제자리에서 겹칩니다. 둘이 겹칠 때 확률이 아니라 값이 더해지므로 간섭이 생깁니다.

## 증명

:::idea
기저는 주기함수의 푸리에 급수에 $e^{i\theta x/(2\pi)}$을 곱해 얻는다. 정의역은 부분적분의 경계항으로 읽는다. 감은 해는 계수를 계산하면 원 위의 해의 계수와 같다.
:::

:::hint
(3)에서는 $y = x + 2\pi m$으로 바꾸면 $e^{-i\theta m}e^{-i\kappa_kx} = e^{-i\kappa_ky}$이다.
:::

:::proof
$e^{2\pi i\kappa_k} = e^{i\theta}$이고 $w_k' = i\kappa_kw_k$라는 것을 거듭 쓴다.

**1의 (i)의 증명.** $\int_0^{2\pi}w_k\overline{w_l}\,dx = \frac{1}{2\pi}\int_0^{2\pi}e^{i(k-l)x}dx$는 $k = l$이면 $1$, 아니면 $0$이다. $g \in C_c^\infty((0, 2\pi); \mathbb{C})$라 하자. $(0, 2\pi)$에서 $e^{-i\theta x/(2\pi)}g(x)$인 함수를 $2\pi$-주기로 늘이면 매끄럽다. [[decay-of-fourier-coefficients|계수의 감소와 매끄러움]]의 (4)에 의해 그 푸리에 급수는 고르게 수렴한다. $e^{i\theta x/(2\pi)}$을 곱하면 $w_k$의 유한 일차결합들이 $(0, 2\pi)$에서 $g$로 고르게 수렴하고, 따라서 $H$에서도 $Jg$로 수렴한다. 이런 $Jg$들은 $H$에서 조밀하므로([[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 (5)의 (ii)) $\{Jw_k\}$는 [[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]]이다. 나머지는 [[unitary-groups-and-their-generators|유니터리 군과 생성작용소]]의 (6)의 (iii)이다.

**1의 (ii)의 증명.** $a = e^{-i\theta}f'(2\pi) - f'(0)$, $b = e^{-i\theta}f(2\pi) - f(0)$이라 하자. 부분적분을 두 번 하면
$$
\begin{aligned}
&\int_0^{2\pi}f''\,\overline{w_k}\,dx \\
&\ = \frac{1}{\sqrt{2\pi}}(a + i\kappa_kb) \\
&\qquad - \kappa_k^2\int_0^{2\pi}f\,\overline{w_k}\,dx
\end{aligned}
$$
이다. $a = b = 0$이면 $\frac12\kappa_k^2\langle Jf, Jw_k \rangle = \langle -\frac12Jf'', Jw_k \rangle$이고, 이 수들의 절댓값의 제곱의 합은 유한하므로 $Jf \in D(A^\theta)$이고 $A^\theta Jf = -\frac12Jf''$이다.

거꾸로 $Jf \in D(A^\theta)$라 하고 $h = A^\theta Jf$로 둔다. $\varphi \in C_c^\infty((0, 2\pi); \mathbb{C})$를 밖에서 $0$으로 늘인 함수는 두 조건을 만족하므로 $J\varphi \in D(A^\theta)$이고 $A^\theta J\varphi = -\frac12J\varphi''$이다. $A^\theta$는 대칭이므로([[unitary-groups-and-their-generators|유니터리 군과 생성작용소]]의 (2)의 (i))
$$
\begin{aligned}
\langle h, J\varphi \rangle &= -\frac12\int_0^{2\pi}f\,\overline{\varphi''}\,dx \\
&= -\frac12\int_0^{2\pi}f''\,\overline{\varphi}\,dx
\end{aligned}
$$
이고, $J\varphi$들이 조밀하므로 $h = -\frac12Jf''$이다. 그런데 $\langle h, Jw_k \rangle = \frac12\kappa_k^2\langle Jf, Jw_k \rangle$이므로 위의 부분적분에서 모든 $k$에 대하여 $a + i\kappa_kb = 0$이다. $k = 0$과 $k = 1$의 식을 빼면 $b = 0$이고 $a = 0$이다.

**1의 (iii)의 증명.** $\theta$를 $\theta + 2\pi$로 바꾸면 $\kappa_k$가 $\kappa_{k+1}$이 된다. 기저와 그에 붙은 수의 목록이 번호만 바뀐다.

**2의 증명.** (i)은 정의에서 바로 나온다. (ii) $k \ne l$이고 $E_k(\theta) = E_l(\theta)$인 것은 정확히 $\kappa_k = -\kappa_l$, 곧 $k + l = -\frac\theta\pi$일 때이다. $\frac\theta\pi$가 정수가 아니면 그런 짝이 없다. 정수이면 $k$의 짝은 $-\frac\theta\pi - k$ 하나이고, 이것이 $k$ 자신인 것은 $\kappa_k = 0$일 때, 곧 $\frac{\theta}{2\pi}$가 정수이고 $k = -\frac{\theta}{2\pi}$일 때뿐이다. (iii) $\overline{w_k}w_k' = i\kappa_k|w_k|^2 = \frac{i\kappa_k}{2\pi}$의 허수부를 읽는다. $E_k = \frac12\kappa_k^2$이고 $\frac{d\kappa_k}{d\theta} = \frac{1}{2\pi}$이다.

**3의 증명.** $T > 0$이라 하자. 먼저 $|t| \le T$인 모든 $t$와 모든 $x$에서
$$
|u(x, t)| \le \frac{C}{1 + x^2}
$$
인 실수 $C$가 있음을 보인다. $g_t(\xi) = \mathsf{F}f(\xi)e^{-2\pi^2it\xi^2}$이라 하면 $u(x, t) = \int_{\mathbb{R}}g_t(\xi)e^{2\pi ix\xi}d\xi$이다. $\mathsf{F}f \in \mathcal{S}(\mathbb{R})$이고 $g_t''$은 $\mathsf{F}f$와 그 이계까지의 도함수에 $t$와 $\xi$의 다항식을 곱해 더한 것과 $e^{-2\pi^2it\xi^2}$의 곱이므로, $|t| \le T$이면 $|g_t|$와 $|g_t''|$은 $t$와 상관없는 수 $C'$에 대하여 $\frac{C'}{1 + \xi^2}$ 이하이다. 부분적분을 두 번 하면 $-4\pi^2x^2u(x, t) = \int_{\mathbb{R}}g_t''(\xi)e^{2\pi ix\xi}d\xi$이므로 $(1 + x^2)|u(x, t)|$가 유계이다.

$|x| \le R$이고 $2\pi|m| \ge 2R$이면 $|x + 2\pi m| \ge \pi|m|$이므로 급수의 $m$번째 항은 $\frac{C}{1 + \pi^2m^2}$ 이하이다. [[weierstrass-m-test|바이어슈트라스 M 판정법]]에 의해 $|x| \le R$, $|t| \le T$에서 고르게 절대수렴한다. $m$을 하나 밀면 $P(x + 2\pi, t) = e^{i\theta}P(x, t)$이다. 고르게 수렴하므로 항마다 적분할 수 있고
$$
\begin{aligned}
&\int_0^{2\pi}P(x, t)e^{-i\kappa_kx}dx \\
&\ = \sum_{m \in \mathbb{Z}}\int_{2\pi m}^{2\pi(m+1)}u(y, t)e^{-i\kappa_ky}dy \\
&\ = \int_{\mathbb{R}}u(y, t)e^{-i\kappa_ky}dy \\
&\ = g_t\Bigl(\frac{\kappa_k}{2\pi}\Bigr) \\
&\ = \mathsf{F}f\Bigl(\frac{\kappa_k}{2\pi}\Bigr)e^{-i\kappa_k^2t/2}
\end{aligned}
$$
이다. 첫 등호에서는 $y = x + 2\pi m$으로 바꾸고 $e^{2\pi i\kappa_km} = e^{i\theta m}$을 썼다. 셋째 등호는 $\mathsf{F}u(\cdot, t) = g_t$이다. $\sqrt{2\pi}$로 나눈 것이 $\langle JP(\cdot, t), Jw_k \rangle$이고, 이것은 $t = 0$일 때의 값에 $e^{-i\kappa_k^2t/2}$을 곱한 것이므로 $U^\theta(t)JP(\cdot, 0)$의 계수와 같다.

**4의 증명.** $N \ge 1$일 때 $N$번째 항에서 $N - 1$번째 항을 뺀 것은 $k = N$과 $k = -N$의 두 항의 합이다. $\kappa_N - \kappa_{-N} = 2N$이고 $\kappa_N^2 - \kappa_{-N}^2 = \frac{2N\theta}{\pi}$이므로 그 절댓값은 $\alpha = x - \frac{\theta t}{2\pi}$에 대하여 $2|\cos N\alpha|$이다. 수열이 수렴하면 $\cos N\alpha$가 $0$으로 가야 하는데, 그러면 $\cos2N\alpha = 2\cos^2N\alpha - 1$이 $-1$로 가므로 모순이다.
:::

## 예시와 반례

:::example[자속이 고리에 흐르게 하는 전류]
$\theta = \frac\pi2$이면 준위는 $\frac12\bigl(k + \frac14\bigr)^2$이므로 작은 것부터 $\frac{1}{32}, \frac{9}{32}, \frac{25}{32}, \dots$입니다. 가장 낮은 상태 $k = 0$의 흐름은 $\frac{1}{8\pi} = 0.0398$로 $0$이 아닙니다. 아무도 밀지 않는데도 가장 낮은 에너지의 입자가 계속 돕니다.

단위를 되돌려 봅시다. 고리의 반지름을 $r$이라 하면 시간의 단위는 $mr^2/\hbar$입니다. 전자이고 $r = 1$ μm이면 전자는 한 점을 매초 $4.6 \times 10^6$번 지나고, 전류로는 약 $7.4 \times 10^{-13}$ A입니다.
:::

:::example[두 준위를 겹치면 봉우리가 돈다]
$\theta = 0$이고 처음 상태가 $\frac{1}{\sqrt2}(w_0 + w_1)$이라 합시다. 시각 $t$의 확률밀도는 $\frac{1}{2\pi}\bigl(1 + \cos(x - \frac t2)\bigr)$입니다. 봉우리가 빠르기 $\frac12$로 돌아 시각 $4\pi$마다 한 바퀴를 마칩니다. 두 상태의 에너지 차 $\frac12$을 파수의 차 $1$로 나눈 것이 봉우리의 빠르기입니다.
:::

:::counterexample[고리를 한 곳에서 막으면 자속은 아무 일도 하지 않는다]
고리의 한 점에 넘을 수 없는 벽을 세우면 조건은 $f(0) = f(2\pi) = 0$으로 바뀝니다. $f$에 $e^{i\theta x/(2\pi)}$을 곱해도 이 조건은 그대로이므로 자속을 모두 지울 수 있고, 준위는 $\theta$에 상관없이 길이 $2\pi$인 상자의 $\frac{k^2}{8}$입니다. 준위가 $\theta$에 따라 움직이려면 입자가 한 바퀴를 돌 수 있어야 합니다.
:::

:::counterexample[처음에 한 바퀴 안에만 있으면 잠깐은 직선 위의 입자와 같다]
$\theta = 0$이고 $f \ne 0$의 서포트가 $(0, 2\pi)$ 안에 있다고 합시다. 시각이 아무리 짧아도 $(0, 2\pi)$에서 $P(\cdot, t)$와 $u(\cdot, t)$는 같지 않습니다. 같다면 $\int_0^{2\pi}|u|^2dx = \int_0^{2\pi}|P|^2dx = \int_{\mathbb{R}}|f|^2dx = \int_{\mathbb{R}}|u|^2dx$여서 $u(\cdot, t)$가 $(0, 2\pi)$ 밖에서 $0$이어야 하는데, [[free-schrodinger-propagator|자유 입자의 전파핵과 분산 어림]]의 (5)에 의해 $t \ne 0$이면 그럴 수 없습니다. 차이가 작을 수는 있어도 $0$은 아닙니다.
:::

## 확인 질문

:::check[$\theta = 0$일 때 $f(x) = x$는 $(0, 2\pi)$에서 매끄럽다. $Jf$는 $D(A^0)$에 드는가?]
들지 않습니다. $f(2\pi) = 2\pi$이고 $f(0) = 0$이어서 (1)의 (ii)의 첫 조건이 깨집니다. 원 위에서 보면 이 함수는 한 점에서 $2\pi$만큼 뛰어 있습니다.
:::

:::check[$\theta = \pi$일 때 가장 낮은 에너지와 그 상태의 수는?]
$\frac12 \cdot \frac14 = \frac18$이고 $k = 0$과 $k = -1$의 두 상태가 있습니다. 파수는 $\frac12$과 $-\frac12$이고 흐름은 $\pm\frac{1}{4\pi}$로 반대입니다.
:::
