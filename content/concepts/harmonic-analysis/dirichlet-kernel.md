---
title: 디리클레 핵
title_en: Dirichlet Kernel
aliases: [디리클레 커널, D_N, Dirichlet kernel]
kind: definition
field: harmonic-analysis
msc: ["42A05", "42A20"]
level: undergrad
summary: "0 이상인 정수 N 에 대하여 실수 t 에서의 값이 1 + 2(cos t + cos 2t + ⋯ + cos Nt) 인 실함수 D_N 을 디리클레 핵이라 한다. ι(D_N(t)) 가 −N 부터 N 까지의 exp(int) 의 합이라는 것, D_N 이 연속인 짝 2π-주기함수이고 |D_N| ≤ 2N + 1 이라는 것, 한 주기 위의 적분이 2π 이고 [0, π] 위의 적분이 π 라는 것, sin(t/2)D_N(t) = sin((N + 1/2)t) 와 t 가 2π 의 정수배가 아닐 때의 몫 꼴, 0 < |t| ≤ π 에서 |sin(t/2)| ≥ |t|/6 을 진술한다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, real-valued-function, finite-sum-of-reals, linearity-and-order-of-finite-sums, telescoping-sum, continuous-function, continuity-agrees-with-analysis, riemann-integral, additivity-of-the-integral, complex-number, complex-field, complex-finite-sum, addition-law-of-complex-exponential, continuity-of-complex-operations, integral-of-complex-valued-function, cosine-and-sine, trigonometric-addition-formulas, definition-of-pi, periodicity-of-trigonometric-functions, derivatives-of-cosine-and-sine, periodic-function, integral-of-periodic-function, integral-of-translated-and-reflected-function, symmetric-finite-sum, trigonometric-polynomial, orthogonality-of-complex-exponentials]
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.4소절 The Dirichlet kernel and approximate delta functions (pp.200–201); 11.8.5소절 Localization, Theorem 11.8.10 의 증명 (pp.202–203)"
    checked: original
    note: "출처는 디리클레 핵을 D_N(x) := Σ_{n=−N}^{N} e^{inx} 로 정의하고, sin(x/2) ≠ 0 인 x 에서 D_N(x) = sin((N + 1/2)x)/sin(x/2) 라 한 뒤 (e^{ix} − 1)D_N(x) = e^{i(N+1)x} − e^{−iNx} 에 e^{−ix/2} 를 곱해 보인다(p.200). 이 항목은 D_N 을 1 + 2Σ_{n=1}^{N} cos(nt) 인 실함수로 정의하고 (1)에서 출처의 지수 꼴과 같음을 보이며, (4)의 sin(t/2)D_N(t) = sin((N + 1/2)t) 는 복소수의 곱 대신 실수의 망원 합으로 증명한다. 출처는 왼쪽이 ℝ 에서 연속이므로 오른쪽이 ℝ 전체로 연속으로 연장된다고 적고, sin(x/2) = 0 인 점에서의 값은 적지 않는다. (5)가 그 값 2N + 1 을 적는다. 출처는 그림 11.12(p.201)에 N = 5, 20 의 D_N 을 그리고, 가운데 봉우리는 N 과 함께 높아지고 옆의 봉우리는 작게 남는다고, D_N 은 근사 델타 함수이지만 'oscillations away from zero' 를 가진다고 적는다(p.201). Theorem 11.8.10 의 증명은 '모든 N 에서 (1/2π)∫_{−π}^{π} D_N = 1' 을 근거를 적지 않고 쓰고(p.202), sin((N + 1/2)t) = cos(t/2)sin(Nt) + sin(t/2)cos(Nt) 를 쓴다(p.203). 앞의 것이 (3)이고 뒤의 것이 (4)의 둘째 식이다. 같은 증명은 sin θ = θ + h(θ), h(θ)/θ → 0 으로 (f(x − t) − f(x))/sin(t/2) 가 0 근처에서 유계라고 한다(p.202). (6)은 그 자리에 쓸 수 있는 어림 |sin(t/2)| ≥ |t|/6 을 수로 적은 것이다. 예시 '가운데 봉우리와 바깥의 어림'은 그림 11.12 뒤의 문장(가운데 봉우리는 N 과 함께 높아지고 옆의 봉우리는 작게 남는다, p.201)과 같은 내용을 D_10(0) = 21 과 N 에 기대지 않는 어림 6/|t| 로 적은 것이고, 반례 't = π 에서의 값'은 같은 쪽의 'oscillations away from zero' 를 한 점의 음수 값으로 본 것이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 출처 메모와 수치를 표본 확인했다."
added: 2026-12-03
updated: 2027-01-01
---

:::statement
코사인과 사인은 [[cosine-and-sine|코사인과 사인]], 원주율 $\pi$는 [[definition-of-pi|원주율]], 실수 $a$에 대한 $a\mathbb{Z} = \{ak : k \in \mathbb{Z}\}$는 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 것이다. 실수의 유한 합 $\sum_{n=1}^{N}$과 빈 합은 [[finite-sum-of-reals|실수의 유한 합]], 값으로 정한 실함수는 [[real-valued-function]]의 (1)의 것이다. 복소수와 $i$는 [[complex-number]], 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 복소 지수함수 $\exp$는 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]], 양쪽 유한 합 $\sum_{n=-N}^{N}$은 [[symmetric-finite-sum|양쪽 유한 합]], 삼각다항식과 그것을 나타내는 계수, 정수 $n$과 실수 $t$에 대한 $int$는 [[trigonometric-polynomial|삼각다항식]], 주기함수는 [[periodic-function]], 실함수의 적분은 [[riemann-integral]]의 것이다.

**디리클레 핵.** $N$을 $0$ 이상인 정수라 하자. 모든 실수 $t$에서
$$
D_N(t) = 1 + 2\sum_{n=1}^{N} \cos(nt)
$$
로 정한 함수 $D_N : \mathbb{R} \to \mathbb{R}$를 $N$번째 **디리클레 핵**(Dirichlet kernel)이라 한다. $N = 0$이면 합이 빈 합이므로 $D_0$은 값이 $1$인 상수함수이다. 기호 $D_N$은 이 함수만 뜻하고, 이면체군 $D_n$과는 관계가 없다.

다음이 성립한다. 아래에서 $N$은 $0$ 이상인 정수이다.

1. (지수의 합) 모든 실수 $t$에서
   $$
   \iota(D_N(t)) = \sum_{n=-N}^{N} \exp(int)
   $$
   이다. 따라서 $\iota \circ D_N$은 $-N \le n \le N$인 모든 $n$에서 $c_n = 1$인 계수가 나타내는 차수가 $N$ 이하인 삼각다항식이다.
2. (기본 성질)
   - (i) $D_N$은 연속인 $2\pi$-주기함수이고 짝이다. 곧 모든 실수 $t$에서 $D_N(-t) = D_N(t)$이다.
   - (ii) 모든 실수 $t$에서 $|D_N(t)| \le 2N + 1$이다.
   - (iii) 모든 실수 $t$에서 $D_{N+1}(t) = D_N(t) + 2\cos((N + 1)t)$이다.
3. (적분) $D_N$은 모든 닫힌구간에서 적분가능하고
   $$
   \frac{1}{2\pi} \int_{-\pi}^{\pi} D_N = 1
   $$
   이다. 또 $\int_{-\pi}^{0} D_N = \int_{0}^{\pi} D_N = \pi$이고, 곧 $\frac{1}{2\pi}\int_0^\pi D_N = \frac{1}{2}$이다. 모든 실수 $a$에서 $\int_a^{a + 2\pi} D_N = 2\pi$이다.
4. (사인을 곱한 꼴) 모든 실수 $t$에서
   $$
   \begin{aligned}
   &\sin(t/2)\,D_N(t) \\
   &\quad = \sin\bigl((N + \tfrac{1}{2})t\bigr)
   \end{aligned}
   $$
   이고,
   $$
   \begin{aligned}
   &\sin\bigl((N + \tfrac{1}{2})t\bigr) \\
   &\quad = \sin(Nt)\cos(t/2) \\
   &\qquad + \cos(Nt)\sin(t/2)
   \end{aligned}
   $$
   이다.
5. (몫의 꼴) 실수 $t$에서 $\sin(t/2) \ne 0$인 것은 정확히 $t \notin 2\pi\mathbb{Z}$일 때이다. $t \notin 2\pi\mathbb{Z}$이면
   $$
   D_N(t) = \frac{\sin\bigl((N + \tfrac{1}{2})t\bigr)}{\sin(t/2)}
   $$
   이고, $t \in 2\pi\mathbb{Z}$이면 $D_N(t) = 2N + 1$이다.
6. (분모의 어림) $0 < |t| \le \pi$인 실수 $t$에서 $|\sin(t/2)| \ge |t|/6 > 0$이다.
:::

:::english
Cosine and sine are those of the entry on cosine and sine, $\pi$ is that of the entry on the definition of $\pi$, and for a real number $a$, $a\mathbb{Z} = \{ak : k \in \mathbb{Z}\}$ is that of the entry on periodicity of the trigonometric functions. Real finite sums $\sum_{n=1}^{N}$ and the empty sum are those of the entry on finite sums of reals, and real functions defined by their values are those of item (1) of the entry on real-valued functions. Complex numbers and $i$ are those of the entry on complex numbers, the function $\iota$ and the convention for writing real numbers in place of complex numbers are those of the entry on the complex field, the complex exponential $\exp$ is that of the entry on the addition law of the complex exponential, the symmetric finite sum $\sum_{n=-N}^{N}$ is that of the entry on symmetric finite sums, trigonometric polynomials, the coefficients representing them, and $int$ for an integer $n$ and a real number $t$ are those of the entry on trigonometric polynomials, periodic functions are those of the entry on periodic functions, and integrals of real functions are those of the entry on the Riemann integral.

**Dirichlet kernel.** Let $N$ be an integer with $N \ge 0$. The function $D_N : \mathbb{R} \to \mathbb{R}$ defined for every real number $t$ by
$$
D_N(t) = 1 + 2\sum_{n=1}^{N} \cos(nt)
$$
is called the $N$th **Dirichlet kernel**. If $N = 0$, the sum is empty, so $D_0$ is the constant function with value $1$. The symbol $D_N$ means only this function and has nothing to do with the dihedral group $D_n$.

The following hold. Below, $N$ is an integer with $N \ge 0$.

1. (Sum of exponentials) For every real number $t$,
   $$
   \iota(D_N(t)) = \sum_{n=-N}^{N} \exp(int).
   $$
   Hence $\iota \circ D_N$ is the trigonometric polynomial of degree at most $N$ represented by the coefficients with $c_n = 1$ for all $n$ with $-N \le n \le N$.
2. (Basic properties)
   - (i) $D_N$ is a continuous $2\pi$-periodic function, and it is even: $D_N(-t) = D_N(t)$ for every real number $t$.
   - (ii) $|D_N(t)| \le 2N + 1$ for every real number $t$.
   - (iii) $D_{N+1}(t) = D_N(t) + 2\cos((N + 1)t)$ for every real number $t$.
3. (Integrals) $D_N$ is integrable on every closed interval, and
   $$
   \frac{1}{2\pi} \int_{-\pi}^{\pi} D_N = 1.
   $$
   Moreover $\int_{-\pi}^{0} D_N = \int_{0}^{\pi} D_N = \pi$, that is, $\frac{1}{2\pi}\int_0^\pi D_N = \frac{1}{2}$. For every real number $a$, $\int_a^{a + 2\pi} D_N = 2\pi$.
4. (Multiplying by a sine) For every real number $t$,
   $$
   \begin{aligned}
   &\sin(t/2)\,D_N(t) \\
   &\quad = \sin\bigl((N + \tfrac{1}{2})t\bigr),
   \end{aligned}
   $$
   and
   $$
   \begin{aligned}
   &\sin\bigl((N + \tfrac{1}{2})t\bigr) \\
   &\quad = \sin(Nt)\cos(t/2) \\
   &\qquad + \cos(Nt)\sin(t/2).
   \end{aligned}
   $$
5. (Quotient form) For a real number $t$, $\sin(t/2) \ne 0$ exactly when $t \notin 2\pi\mathbb{Z}$. If $t \notin 2\pi\mathbb{Z}$, then
   $$
   D_N(t) = \frac{\sin\bigl((N + \tfrac{1}{2})t\bigr)}{\sin(t/2)},
   $$
   and if $t \in 2\pi\mathbb{Z}$, then $D_N(t) = 2N + 1$.
6. (Estimate of the denominator) For a real number $t$ with $0 < |t| \le \pi$, $|\sin(t/2)| \ge |t|/6 > 0$.
:::

## 직관

디리클레 핵은 $\exp(int)$를 $n = -N$부터 $N$까지 계수 $1$로 모두 더한 삼각다항식입니다. $\exp(int)$와 $\exp(-int)$를 짝지으면 $2\cos(nt)$가 되므로 이 합은 실수이고, 그래서 처음부터 실함수로 정의했습니다. (1)이 두 꼴이 같다는 것입니다.

$t = 0$에서는 모든 코사인이 $1$이라 $D_N(0) = 2N + 1$이고, 이것이 (2)의 (ii)의 어림이 등호가 되는 곳입니다. 한편 (3)에 의해 한 주기의 평균은 $N$과 관계없이 늘 $1$입니다. (5)와 (6)을 합치면 $0 < |t| \le \pi$에서 $|D_N(t)| \le 1/|\sin(t/2)| \le 6/|t|$이므로, $0$이 아닌 점에서의 값은 $N$에 기대지 않는 수 $6/|t|$로 눌립니다. 그래서 $N$이 크면 $2N + 1$에 가까운 큰 값은 $0$ 근처에서만 나옵니다.

다만 $D_N$의 값이 모두 $0$ 이상인 것은 아닙니다. 아래 반례처럼 $N$이 홀수이면 $D_N(\pi) = -1$입니다.

(4)의 식은 출처가 복소수의 곱으로 얻는 것을 실수만으로 얻습니다. $2\sin(t/2)\cos(nt)$가 $\sin((n + \frac{1}{2})t) - \sin((n - \frac{1}{2})t)$이므로, $n = 1$부터 $N$까지 더하면 가운데 항들이 서로 지워집니다.

:::figure{name="dirichlet-kernel" alt="N이 4인 디리클레 핵의 그래프. 0에서 높이 9인 봉우리가 있고 양옆으로 0의 위아래를 오르내린다. 0 위의 넓이는 파랑, 아래의 넓이는 주황으로 칠했고, 그래프는 점선 두 벌 사이에 있다."}
$[-\pi, \pi]$에서 그린 $D_N$입니다. $N$을 키우면 가운데 봉우리가 높이 $2N + 1$로 솟고 폭은 좁아지지만, 파란 넓이에서 주황 넓이를 뺀 값은 언제나 $2\pi$입니다. $0$에서 떨어진 곳의 값은 $N$과 관계없는 점선 $\pm 1/|\sin(t/2)|$ 사이에 있습니다.
:::

## 증명

:::idea
(1)은 양쪽 유한 합의 정의에서 $\exp(int) + \exp(-int) = 2\cos(nt)$를 쓴다. 연속, 주기, 적분은 (1)로 삼각다항식의 사실을 옮긴다. (4)는 덧셈정리로 $2\sin(t/2)\cos(nt)$를 사인 둘의 차로 바꾸어 망원 합을 쓰고, (6)은 $0 < s \le 2$에서의 어림 $s/3 \le \sin s$를 $s = |t|/2$에 쓴다.
:::

:::hint
(4)에서는 $c_k = \sin((k + \frac{1}{2})t)$로 두면 $2\sin(t/2)\cos(nt) = c_n - c_{n-1}$이 됩니다. $c_0 = \sin(t/2)$라는 것이 상수항 $1$을 맞춰 줍니다.
:::

:::proof
"합 (n)"은 [[linearity-and-order-of-finite-sums]]의 번호, "덧셈정리 (n)"은 [[trigonometric-addition-formulas]]의 번호, "주기성 (n)"은 [[periodicity-of-trigonometric-functions]]의 번호이다.

**1의 증명.** 실수 $t$를 고정한다. 양쪽 유한 합의 정의에 의해
$$
\begin{aligned}
&\sum_{n=-N}^{N} \exp(int) \\
&\quad = \exp(i\,\iota(0)\,\iota(t)) \\
&\qquad + \sum_{k=1}^{N} \bigl(\exp(ikt) + \exp(-ikt)\bigr)
\end{aligned}
$$
이다. $i\,\iota(0)\,\iota(t) = 0$이고 [[addition-law-of-complex-exponential|덧셈 법칙]]의 (3)을 $n = 0$에 쓰면 $\exp(0) = 1$이므로 첫 항은 $1$이다. [[trigonometric-polynomial|삼각다항식]]의 (2)의 (ii)에 의해 $1 \le k \le N$에서 $\exp(ikt) + \exp(-ikt) = 2\cos(kt)$, 곧 $\iota(2\cos(kt))$이다. [[complex-finite-sum]]의 (1)의 뒤 문장(항마다 같으면 합도 같다)과 (6)에 의해 둘째 합은 $\iota\bigl(\sum_{k=1}^{N} 2\cos(kt)\bigr)$이고, 합 (1)에 의해 이것은 $\iota\bigl(2\sum_{k=1}^{N}\cos(kt)\bigr)$이다. [[complex-field]]의 (2)에 의해 $\iota(1) + \iota(x) = \iota(1 + x)$이므로 전체는 $\iota(D_N(t))$이다. 이것은 모든 $|n| \le N$에서 $c_n = 1$인 계수의 합 $\sum_{n=-N}^{N} 1 \cdot \exp(int)$이므로, 삼각다항식의 정의에 의해 뒤 문장이 성립한다.

**2의 증명.** (i) (1)과 [[trigonometric-polynomial]]의 (5)에 의해 $\iota \circ D_N$은 연속인 $2\pi$-주기함수이다. [[periodic-function]]의 (1)에 의해 $D_N$은 $2\pi$-주기이다. [[complex-field]]의 (4)에 의해 $\operatorname{Re}(\iota(x)) = x$이므로 $\operatorname{Re}(\iota \circ D_N) = D_N$이고, [[continuity-of-complex-operations]]의 (1)을 $Z = \mathbb{R}$에 쓰면 $D_N$은 위상의 뜻으로 연속이며, [[continuity-agrees-with-analysis]]의 (3)에 의해 [[continuous-function|연속함수]]의 뜻으로도 연속이다. 짝인 것은, [[cosine-and-sine]]의 (3)에 의해 $\cos(n(-t)) = \cos(-(nt)) = \cos(nt)$이므로 $D_N(-t)$와 $D_N(t)$의 합이 항마다 같기 때문이다([[finite-sum-of-reals]]의 (4)).

(ii) [[cosine-and-sine]]의 (4)에 의해 $|\cos(nt)| \le 1$이다. [[triangle-inequality|삼각부등식]]의 (1), [[absolute-value]]의 (4), 합 (5)와 (4)에 의해
$$
\begin{aligned}
|D_N(t)| &\le 1 + 2\sum_{n=1}^{N} |\cos(nt)| \\
&\le 1 + 2N
\end{aligned}
$$
이다.

(iii) [[finite-sum-of-reals]]의 (3)에 의해 $\sum_{n=1}^{N+1}\cos(nt) = \sum_{n=1}^{N}\cos(nt) + \cos((N + 1)t)$이고, 양변에 $2$를 곱해 $1$을 더하면 된다.

**3의 증명.** (1)에 의해 $p = \iota \circ D_N$은 $c_0 = 1$인 계수가 나타내는 삼각다항식이다. [[orthogonality-of-complex-exponentials|복소 지수함수의 직교 관계]]의 (2)를 $m = 0$에 쓰면, $\exp(-i\,\iota(0)\,\iota(x)) = \exp(0) = 1$이므로 $p$는 모든 닫힌구간에서 적분가능하고 $\frac{1}{2\pi}\int_{-\pi}^{\pi} p = c_0 = 1$이다. [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (2)를 $D_N$의 닫힌구간 $[a, b]$로의 제한에 쓰면 $D_N$은 $[a, b]$에서 적분가능하고 $\int_a^b p = \iota\bigl(\int_a^b D_N\bigr)$이다. 따라서 $\iota\bigl(\int_{-\pi}^{\pi} D_N\bigr) = 2\pi = \iota(2\pi)$이고, $\iota$가 단사이므로([[complex-field]]의 (2)) $\int_{-\pi}^{\pi} D_N = 2\pi$이다.

[[additivity-of-the-integral|적분의 구간 덧셈]]의 (1)과 (5)에 의해 $\int_{-\pi}^{\pi} D_N = \int_{-\pi}^{0} D_N + \int_0^\pi D_N$이다. [[integral-of-translated-and-reflected-function|옮기고 뒤집은 함수의 적분]]의 (4)의 실함수판을 $h = D_N$, $a = 0$, $b = \pi$에 쓰면 $t$에서의 값이 $D_N(-t)$인 함수는 $[-\pi, 0]$에서 적분가능하고 그 적분은 $\int_0^\pi D_N$이다. (2)의 (i)에 의해 이 함수는 $D_N$ 자신이므로([[real-valued-function]]의 (2)) $\int_{-\pi}^{0} D_N = \int_0^\pi D_N$이고, 둘의 합이 $2\pi$이므로 각각 $\pi$이다. 마지막 식은 [[integral-of-periodic-function|주기함수의 적분]]의 (5)에서 실함수 $D_N$에 (1)을 쓴 것이다.

**4의 증명.** 실수 $t$를 고정하고, $0 \le k \le N$인 정수 $k$마다 $c_k = \sin((k + \frac{1}{2})t)$로 둔다. $1 \le n \le N$이면 덧셈정리 (1)과 (2)를 $x = nt$, $y = t/2$에 써서
$$
\begin{aligned}
&\sin(nt + t/2) - \sin(nt - t/2) \\
&\quad = 2\cos(nt)\sin(t/2)
\end{aligned}
$$
이다. $nt + t/2 = (n + \frac{1}{2})t$이고 $nt - t/2 = ((n - 1) + \frac{1}{2})t$이므로 이것은 $2\sin(t/2)\cos(nt) = c_n - c_{n-1}$이다. 합 (1)과 [[telescoping-sum|망원 합]]의 (1)에 의해
$$
\begin{aligned}
&2\sin(t/2)\sum_{n=1}^{N}\cos(nt) \\
&\quad = \sum_{n=1}^{N}(c_n - c_{n-1}) \\
&\quad = c_N - c_0
\end{aligned}
$$
이다($N = 0$이면 양쪽이 모두 $0$이다). $c_0 = \sin(t/2)$이므로
$$
\begin{aligned}
&\sin(t/2)\,D_N(t) \\
&\quad = \sin(t/2) + (c_N - c_0) \\
&\quad = c_N
\end{aligned}
$$
이고, 이것이 첫 식이다. 둘째 식은 덧셈정리 (1)을 $x = Nt$, $y = t/2$에 쓴 것이다.

**5의 증명.** 주기성 (5)에 의해 $\sin(t/2) = 0$인 것은 정확히 어떤 정수 $k$에서 $t/2 = \pi k$, 곧 $t = 2\pi k$일 때이다. $t \notin 2\pi\mathbb{Z}$이면 $\sin(t/2) \ne 0$이므로 (4)의 첫 식의 양변을 $\sin(t/2)$로 나누면 된다. $t = 2\pi k$이면 $1 \le n \le N$에서 $nt = 0 + 2\pi(nk)$이므로 주기성 (2)와 [[cosine-and-sine]]의 (2)에 의해 $\cos(nt) = \cos 0 = 1$이고, 합 (2)에 의해 $D_N(t) = 1 + 2N$이다.

**6의 증명.** 먼저 $0 < t \le \pi$라 하자. [[definition-of-pi|원주율]]의 (4)에 의해 $\pi < 4$이므로 $0 < t/2 \le \pi/2 < 2$이다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (4)의 (iv)를 $x = t/2$에 쓰면 $t/6 = (t/2)/3 \le \sin(t/2)$이고, $t/6 > 0$이므로 $|\sin(t/2)| = \sin(t/2) \ge t/6 = |t|/6 > 0$이다. $-\pi \le t < 0$이면 $0 < -t \le \pi$이고, [[cosine-and-sine]]의 (3)에 의해 $\sin(t/2) = -\sin(-t/2)$이므로 [[absolute-value]]의 (3)과 앞의 경우에 의해 $|\sin(t/2)| = |\sin(-t/2)| \ge |-t|/6 = |t|/6 > 0$이다.
:::

## 예시와 반례

:::example[N = 1 일 때]
$D_1(t) = 1 + 2\cos t$입니다. (1)의 꼴로는 $\exp(-it) + 1 + \exp(it)$입니다. (4)를 직접 확인하면, $2\sin(t/2)\cos t = \sin(3t/2) - \sin(t/2)$이므로 $\sin(t/2)(1 + 2\cos t) = \sin(3t/2)$입니다.

(5)를 $t = 2\pi/3$에 쓰면 $2\pi/3 \notin 2\pi\mathbb{Z}$이고 분자가 $\sin(\pi) = 0$이므로($\pi \in \pi\mathbb{Z}$, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)) $D_1(2\pi/3) = 0$입니다. 곧 $\cos(2\pi/3) = -1/2$입니다. 적분은 (3)대로 $\int_{-\pi}^{\pi}(1 + 2\cos t)\,dt = 2\pi$입니다.
:::

:::counterexample[t = π 에서의 값]
(5)를 $t = \pi$에 쓰면 $\sin(\pi/2) = 1$이므로 $D_N(\pi) = \sin(N\pi + \pi/2)$이고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)의 $\sin(x + \pi/2) = \cos x$에 의해 이것은 $\cos(N\pi)$입니다. 같은 번호의 $\cos(x + \pi) = -\cos x$와 $\cos(x + 2\pi k) = \cos x$를 쓰면 $N$이 짝수이면 $1$, 홀수이면 $-1$입니다.

그래서 $N$이 홀수이면 $D_N(\pi) = -1 < 0$입니다. 디리클레 핵은 한 주기의 평균이 $1$이고 $0$에서 $2N + 1$로 가장 크지만, 값이 모두 $0$ 이상인 함수는 아닙니다.
:::

:::example[가운데 봉우리와 바깥의 어림]
$N = 10$이면 $D_{10}(0) = 21$입니다. 한편 $\pi/2 \le |t| \le \pi$이면 (5)와 (6)에 의해
$$
|D_{10}(t)| \le \frac{1}{|\sin(t/2)|} \le \frac{6}{|t|} \le \frac{12}{\pi}
$$
이고, [[definition-of-pi|원주율]]의 (4)의 $\pi > 2$에 의해 $12/\pi < 6$입니다. 이 어림 $6/|t|$는 $N$에 기대지 않으므로, $N$이 아무리 커도 $\pi/2 \le |t| \le \pi$에서는 $|D_N(t)| < 6$입니다. 그래서 $[-\pi, \pi]$에서 $|D_N(t)| \ge 6$인 점은 모두 $|t| < \pi/2$에 있고, $N \ge 3$이면 $t = 0$이 그런 점입니다($D_N(0) = 2N + 1 \ge 7$).
:::

## 확인 질문

:::check[$D_2(\pi/2)$의 값은?]
정의에 의해 $D_2(\pi/2) = 1 + 2\cos(\pi/2) + 2\cos(\pi)$입니다. [[definition-of-pi|원주율]]의 (1)에 의해 $\cos(\pi/2) = 0$이고 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $\cos\pi = -1$이므로 값은 $1 + 0 - 2 = -1$입니다. (4)로 확인하면 $\sin(\pi/4) \cdot (-1) = \sin(5\pi/4)$이어야 하는데, 같은 항목의 (2)의 $\sin(x + \pi) = -\sin x$에 의해 $\sin(5\pi/4) = -\sin(\pi/4)$이므로 맞습니다.
:::

:::check[$\int_{-\pi}^{\pi} D_N(t)\cos t\,dt$는 얼마인가?]
(1)에 의해 $\iota \circ D_N$의 $1$번째 계수는 $N \ge 1$이면 $1$이고 $N = 0$이면 범위 밖이라 $0$입니다. [[orthogonality-of-complex-exponentials|복소 지수함수의 직교 관계]]의 (2)를 $m = 1$에 쓰면 $\int_{-\pi}^{\pi} \iota(D_N(t))\exp(-it)\,dt$는 $N \ge 1$이면 $2\pi$, $N = 0$이면 $0$입니다. $\exp(-it) = \cos t - i\sin t$이므로 피적분함수의 실수부는 $D_N(t)\cos t$이고, [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (1)에 의해 구하는 적분은 그 실수부, 곧 $N \ge 1$이면 $2\pi$, $N = 0$이면 $0$입니다.
:::
