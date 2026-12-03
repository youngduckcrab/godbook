---
title: 페예르 핵
title_en: Fejér Kernel
aliases: [페예르 커널, K_N, Fejér kernel, Fejer kernel]
kind: definition
field: harmonic-analysis
msc: ["42A24"]
level: undergrad
summary: "자연수 N 에 대하여 디리클레 핵 D_0, …, D_{N−1} 의 평균인 실함수 K_N 을 페예르 핵이라 한다. ι(K_N(t)) 가 −(N − 1) 부터 N − 1 까지의 (1 − |n|/N)exp(int) 의 합이라는 것, K_N 이 연속인 짝 2π-주기함수라는 것, N(sin(t/2))²K_N(t) = (sin(Nt/2))² 와 그 몫의 꼴, 0 ≤ K_N ≤ N, 한 주기의 평균이 1 이라는 것, 0 < δ ≤ π 이고 δ ≤ |t| ≤ π 이면 K_N(t) ≤ 36/(Nδ²) 이라는 것을 진술한다."
requires: [mathematical-induction, real-number-arithmetic, order-properties-of-reals, absolute-value, archimedean-property, real-valued-function, linearity-and-order-of-finite-sums, telescoping-sum, series-indexed-from-zero, continuous-function, continuity-agrees-with-analysis, riemann-integral, additivity-of-the-integral, complex-number, complex-field, addition-law-of-complex-exponential, continuity-of-complex-operations, integral-of-complex-valued-function, cosine-and-sine, trigonometric-addition-formulas, definition-of-pi, periodicity-of-trigonometric-functions, periodic-function, integral-of-periodic-function, integral-of-translated-and-reflected-function, symmetric-finite-sum, trigonometric-polynomial, orthogonality-of-complex-exponentials, dirichlet-kernel]
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.7절 The Stone–Weierstrass theorem, 11.7.1소절 Weierstrass approximation, Theorem 11.7.1 의 증명 (pp.179–181); 11.8절 Fourier series, 11.8.4소절 The Dirichlet kernel and approximate delta functions (pp.200–201)"
    checked: original
    note: "페예르라는 이름과 K_N 의 정의는 출처에 없다(이 책과 Lebl, Basic Analysis I, Notes on Diffy Qs 에서 'Fej', 'Ces[aà]ro', '[Kk]ernel', 'averag' 로 찾았고, 'kernel' 은 이 책에서 Dirichlet kernel 의 자리에만 나온다). Theorem 11.7.1 의 증명은 q_n(x) = c_n(1 − x²)ⁿ 을 [−1, 1] 위의 적분이 1 이 되게 잡고(p.179), 'approximate delta functions' 라 부르며(p.180), 0 < δ < 1 이고 δ ≤ |x| ≤ 1 이면 q_n(x) ≤ n(1 − δ²)ⁿ 으로 0 에서 떨어진 곳의 값이 작다는 것을 보이고, q_n 이 짝이라는 것과 [−1, 1] 에서 q_n(t) ≥ 0 이라는 것을 쓴다(p.181). (2)의 짝, (4)의 0 이상, (5)의 평균 1, (6)의 꼬리 어림은 q_n 의 이 네 성질을 K_N 에 대해 적은 것이고, q_n 은 다항식이며 ι∘K_N 은 삼각다항식이다. 11.8.4소절은 D_N 도 근사 델타 함수라 하면서 'these functions have all these oscillations away from zero' 라고 적는다(p.201). D_N 과 달리 K_N 은 0 이상이다. 반례 '디리클레 핵의 꼬리'는 같은 쪽의 'The oscillations on the side do not go away' 와 같은 사실을 |D_N(π)| = 1 로 본 것이다."
  - ref: lebl-basic-analysis
    loc: "2.6절 More on series, 2.6.6소절 Exercises, Exercise 2.6.11 앞의 문단 (p.111)"
    checked: original
    note: "출처는 급수의 부분합 s_n 의 평균 (s_1 + s_2 + ⋯ + s_n)/n 의 극한으로 'Cesàro summable' 을 정의한다(p.111). K_N 은 디리클레 핵 D_0, …, D_{N−1} 의 평균이고, 이 항목의 (1)의 계수 1 − |n|/N 은 그 평균을 계수마다 계산한 것이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 출처 메모와 수치를 표본 확인했다."
added: 2026-12-03
---

:::statement
디리클레 핵 $D_k$와 그 번호는 [[dirichlet-kernel|디리클레 핵]]의 것이다. $0$부터 번호가 붙은 실수의 합 $\sum_{k=0}^{N-1}$은 [[series-indexed-from-zero|0부터 번호가 붙은 수열]]의 것이고, 값으로 정한 실함수는 [[real-valued-function]]의 (1)의 것이다. 코사인과 사인, 값의 거듭제곱을 괄호를 쳐서 쓰는 약속은 [[cosine-and-sine|코사인과 사인]]의 것이고, $a\mathbb{Z}$는 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 것이다. 복소수, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-number]]와 [[complex-field]], 복소 지수함수 $\exp$는 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]], 양쪽 유한 합은 [[symmetric-finite-sum|양쪽 유한 합]], 삼각다항식과 그것을 나타내는 계수, $int$는 [[trigonometric-polynomial|삼각다항식]], 주기함수는 [[periodic-function]], 실함수의 적분은 [[riemann-integral]]의 것이다.

**페예르 핵.** $N$을 자연수라 하자. 모든 실수 $t$에서
$$
K_N(t) = \frac{1}{N}\sum_{k=0}^{N-1} D_k(t)
$$
로 정한 함수 $K_N : \mathbb{R} \to \mathbb{R}$를 $N$번째 **페예르 핵**(Fejér kernel)이라 한다. 곧 $K_N(t)$는 $D_0(t), \dots, D_{N-1}(t)$의 평균이다. 기호 $K_N$은 이 함수만 뜻하고, 완전그래프 $K_n$과는 관계가 없다.

다음이 성립한다. 아래에서 $N$은 자연수이다.

1. (지수의 합) 모든 실수 $t$에서
   $$
   \begin{aligned}
   &\sum_{k=0}^{N-1} \iota(D_k(t)) \\
   &\quad = \sum_{n=-(N-1)}^{N-1} (N - |n|) \\
   &\qquad\quad \cdot \exp(int)
   \end{aligned}
   $$
   이고
   $$
   \begin{aligned}
   &\iota(K_N(t)) \\
   &\quad = \sum_{n=-(N-1)}^{N-1} \Bigl(1 - \frac{|n|}{N}\Bigr) \\
   &\qquad\quad \cdot \exp(int)
   \end{aligned}
   $$
   이다. 따라서 $\iota \circ K_N$은 $c_n = 1 - |n|/N$인 계수 $c_{-(N-1)}, \dots, c_{N-1}$이 나타내는 차수가 $N - 1$ 이하인 삼각다항식이고, $c_0 = 1$이다.
2. (기본 성질) $K_N$은 연속인 $2\pi$-주기함수이고 짝이다. 곧 모든 실수 $t$에서 $K_N(-t) = K_N(t)$이다. $K_1$은 값이 $1$인 상수함수이다.
3. (사인의 제곱을 곱한 꼴) 모든 실수 $t$에서
   $$
   \begin{aligned}
   &N\bigl(\sin(t/2)\bigr)^2 K_N(t) \\
   &\quad = \bigl(\sin(Nt/2)\bigr)^2
   \end{aligned}
   $$
   이다. 따라서 $t \notin 2\pi\mathbb{Z}$이면
   $$
   K_N(t) = \frac{\bigl(\sin(Nt/2)\bigr)^2}{N\bigl(\sin(t/2)\bigr)^2}
   $$
   이고, $t \in 2\pi\mathbb{Z}$이면 $K_N(t) = N$이다.
4. (부호와 크기) 모든 실수 $t$에서 $0 \le K_N(t) \le N$이다.
5. (적분) $K_N$은 모든 닫힌구간에서 적분가능하고
   $$
   \frac{1}{2\pi} \int_{-\pi}^{\pi} K_N = 1
   $$
   이다. 또 $\int_{-\pi}^{0} K_N = \int_{0}^{\pi} K_N = \pi$이고, 곧 $\frac{1}{2\pi}\int_0^\pi K_N = \frac{1}{2}$이다. 모든 실수 $a$에서 $\int_a^{a + 2\pi} K_N = 2\pi$이다.
6. (꼬리) $\delta$가 $0 < \delta \le \pi$인 실수이고 $t$가 $\delta \le |t| \le \pi$인 실수이면
   $$
   K_N(t) \le \frac{36}{N\delta^2}
   $$
   이다.
:::

:::english
The Dirichlet kernels $D_k$ and their numbered items are those of the entry on the Dirichlet kernel. Sums of reals indexed from zero $\sum_{k=0}^{N-1}$ are those of the entry on sequences indexed from zero, and real functions defined by their values are those of item (1) of the entry on real-valued functions. Cosine and sine, and the convention of writing powers of values with parentheses, are those of the entry on cosine and sine, and $a\mathbb{Z}$ is that of the entry on periodicity of the trigonometric functions. Complex numbers, the function $\iota$, and the convention for writing real numbers in place of complex numbers are those of the entries on complex numbers and on the complex field; the complex exponential $\exp$ is that of the entry on the addition law of the complex exponential, symmetric finite sums are those of the entry on symmetric finite sums, trigonometric polynomials, the coefficients representing them, and $int$ are those of the entry on trigonometric polynomials, periodic functions are those of the entry on periodic functions, and integrals of real functions are those of the entry on the Riemann integral.

**Fejér kernel.** Let $N$ be a natural number. The function $K_N : \mathbb{R} \to \mathbb{R}$ defined for every real number $t$ by
$$
K_N(t) = \frac{1}{N}\sum_{k=0}^{N-1} D_k(t)
$$
is called the $N$th **Fejér kernel**. That is, $K_N(t)$ is the average of $D_0(t), \dots, D_{N-1}(t)$. The symbol $K_N$ means only this function and has nothing to do with the complete graph $K_n$.

The following hold. Below, $N$ is a natural number.

1. (Sum of exponentials) For every real number $t$,
   $$
   \begin{aligned}
   &\sum_{k=0}^{N-1} \iota(D_k(t)) \\
   &\quad = \sum_{n=-(N-1)}^{N-1} (N - |n|) \\
   &\qquad\quad \cdot \exp(int)
   \end{aligned}
   $$
   and
   $$
   \begin{aligned}
   &\iota(K_N(t)) \\
   &\quad = \sum_{n=-(N-1)}^{N-1} \Bigl(1 - \frac{|n|}{N}\Bigr) \\
   &\qquad\quad \cdot \exp(int).
   \end{aligned}
   $$
   Hence $\iota \circ K_N$ is the trigonometric polynomial of degree at most $N - 1$ represented by the coefficients $c_{-(N-1)}, \dots, c_{N-1}$ with $c_n = 1 - |n|/N$, and $c_0 = 1$.
2. (Basic properties) $K_N$ is a continuous $2\pi$-periodic function, and it is even: $K_N(-t) = K_N(t)$ for every real number $t$. $K_1$ is the constant function with value $1$.
3. (Multiplying by the square of a sine) For every real number $t$,
   $$
   \begin{aligned}
   &N\bigl(\sin(t/2)\bigr)^2 K_N(t) \\
   &\quad = \bigl(\sin(Nt/2)\bigr)^2.
   \end{aligned}
   $$
   Hence if $t \notin 2\pi\mathbb{Z}$, then
   $$
   K_N(t) = \frac{\bigl(\sin(Nt/2)\bigr)^2}{N\bigl(\sin(t/2)\bigr)^2},
   $$
   and if $t \in 2\pi\mathbb{Z}$, then $K_N(t) = N$.
4. (Sign and size) $0 \le K_N(t) \le N$ for every real number $t$.
5. (Integrals) $K_N$ is integrable on every closed interval, and
   $$
   \frac{1}{2\pi} \int_{-\pi}^{\pi} K_N = 1.
   $$
   Moreover $\int_{-\pi}^{0} K_N = \int_{0}^{\pi} K_N = \pi$, that is, $\frac{1}{2\pi}\int_0^\pi K_N = \frac{1}{2}$. For every real number $a$, $\int_a^{a + 2\pi} K_N = 2\pi$.
6. (Tail) If $\delta$ is a real number with $0 < \delta \le \pi$ and $t$ is a real number with $\delta \le |t| \le \pi$, then
   $$
   K_N(t) \le \frac{36}{N\delta^2}.
   $$
:::

## 직관

디리클레 핵 $D_k$는 $\exp(int)$를 $|n| \le k$에서 계수 $1$로 더한 것이므로, $D_0, \dots, D_{N-1}$을 모두 더하면 $\exp(int)$는 $|n| \le k$인 $k$의 개수, 곧 $k = |n|, \dots, N - 1$의 $N - |n|$번 더해집니다. (1)은 이 셈이고, $N$으로 나누면 계수가 $1 - |n|/N$이 됩니다. 계수가 $n = 0$에서 $1$이고 $|n|$이 커질수록 일정하게 줄어 $|n| = N$에서 $0$이 되는 모양입니다.

$D_N$과 가장 다른 점은 (4)의 $K_N \ge 0$입니다. $D_N$은 음수 값도 갖지만, 그 평균은 (3)에서 보듯 제곱의 몫이 되어 음수가 되지 않습니다. 정리하면 $K_N$은 $0$ 이상이고(4), 한 주기의 평균이 $1$이며(5), $0$에서 떨어진 곳에서는 $N$이 커지면 $0$에 가까운 값만 가집니다(6). 이런 함수를 무게로 삼아 $t$에서의 값이 $g(t)$인 함수의 평균 $\frac{1}{2\pi}\int_{-\pi}^{\pi} g(t)K_N(t)\,dt$를 내면, 무게가 $t = 0$ 근처에 모이므로 $N$이 클 때 이 평균은 주로 $0$ 근처의 $g$의 값으로 정해집니다.

(6)의 상수 $36$은 [[dirichlet-kernel|디리클레 핵]]의 (6)의 $|\sin(t/2)| \ge |t|/6$에서 옵니다. 더 좋은 상수도 있지만, 이 어림에서 중요한 것은 $\delta$를 고정하면 $N$이 커질 때 오른쪽이 $0$으로 간다는 것이고, 상수의 크기는 그 사실을 바꾸지 않습니다. 다만 어림은 $\delta$가 작을수록 나빠집니다. $K_N(0) = N$이므로, $t = 0$을 포함하는 범위에서는 어떤 상수 $C$로도 $K_N(t) \le C/N$ 꼴의 어림이 모든 $N$에서 성립할 수 없습니다($N^2 > C$이면 $K_N(0) > C/N$).

## 증명

:::idea
(1)은 $N$에 대한 귀납으로 $D_N$을 더할 때마다 $|n| \le N$인 모든 계수가 $1$씩 늘어난다는 것을 보인다. (3)은 디리클레 핵의 $\sin(t/2)D_k(t) = \sin((k + \frac{1}{2})t)$에 $2\sin(t/2)$를 곱해 코사인 둘의 차로 바꾸고 망원 합을 쓴다. 나머지는 (1)과 (3)에서 나온다.
:::

:::hint
(1)의 귀납에서 $|n| = N$인 항의 계수 $N - |n|$은 $0$입니다. 그래서 $N$번째 단계의 합을 범위 $|n| \le N$으로 넓혀도 값이 같고, 거기에 $D_N$의 계수 $1$을 더하면 $(N + 1) - |n|$이 됩니다.
:::

:::proof
"D (n)"은 [[dirichlet-kernel]]의 번호, "양쪽 합 (n)"은 [[symmetric-finite-sum]]의 번호, "0부터의 합 (n)"은 [[series-indexed-from-zero]]의 번호이다. 실수 $t$를 하나 고정하고 $A_N = \sum_{k=0}^{N-1} D_k(t)$로 둔다. 그러면 $K_N(t) = A_N/N$이다.

**1의 증명.** [[complex-finite-sum]]의 (8)과 (6)에 의해 첫 식의 왼쪽은 $\iota(A_N)$이다. 그래서 $\iota(A_N) = \sum_{n=-(N-1)}^{N-1} (N - |n|)\exp(int)$를 $N$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $N = 1$이면 0부터의 합 (1)에 의해 $A_1 = D_0(t) = 1$이고, 오른쪽은 양쪽 합 (1)에 의해 $(1 - 0)\exp(i\,\iota(0)\,\iota(t)) = \exp(0) = 1$이다([[addition-law-of-complex-exponential|덧셈 법칙]]의 (3)).

$N$에서 성립한다고 하자. 0부터의 합 (2)에 의해 $A_{N+1} = A_N + D_N(t)$이고, [[complex-field]]의 (2)에 의해 $\iota(A_{N+1}) = \iota(A_N) + \iota(D_N(t))$이다. $|n| \le N$인 정수 $n$마다 $z_n = (N - |n|)\exp(int)$로 두면 $|n| = N$에서 $z_n = 0$이므로, 양쪽 합 (6)과 귀납 가정에 의해 $\iota(A_N) = \sum_{n=-N}^{N} z_n$이다. D (1)에 의해 $\iota(D_N(t)) = \sum_{n=-N}^{N} \exp(int)$이므로, 양쪽 합 (3)에 의해
$$
\begin{aligned}
&\iota(A_{N+1}) \\
&\quad = \sum_{n=-N}^{N} (N + 1 - |n|)\exp(int)
\end{aligned}
$$
이고, 이것이 $N + 1$에서의 식이다.

둘째 식은 $\iota(K_N(t)) = \iota(1/N)\,\iota(A_N)$([[complex-field]]의 (2))에 첫 식과 양쪽 합 (3)의 복소수배를 쓰고 $(1/N)(N - |n|) = 1 - |n|/N$을 쓴 것이다. $t$가 아무 실수이므로, 삼각다항식의 정의에 의해 $\iota \circ K_N$은 진술의 계수가 나타내는 삼각다항식이고 $c_0 = 1 - 0 = 1$이다.

**2의 증명.** (1)과 [[trigonometric-polynomial]]의 (5)에 의해 $\iota \circ K_N$은 연속인 $2\pi$-주기함수이다. [[periodic-function]]의 (1)에 의해 $K_N$은 $2\pi$-주기이다. [[complex-field]]의 (4)에 의해 $\operatorname{Re}(\iota \circ K_N) = K_N$이므로, [[continuity-of-complex-operations]]의 (1)을 $Z = \mathbb{R}$에 쓰고 [[continuity-agrees-with-analysis]]의 (3)을 쓰면 $K_N$은 [[continuous-function|연속함수]]이다. D (2)의 (i)에 의해 $0 \le k \le N - 1$에서 $D_k(-t) = D_k(t)$이므로 $A_N$을 $-t$에서 계산한 합은 항마다 같고, 따라서 $K_N(-t) = K_N(t)$이다. $K_1(t) = A_1 = 1$이다.

**3의 증명.** $0 \le k \le N - 1$이라 하자. D (4)에 의해 $\sin(t/2)D_k(t) = \sin((k + \frac{1}{2})t)$이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)와 (1)을 $x = (k + \frac{1}{2})t$, $y = t/2$에 쓰면
$$
\begin{aligned}
&\cos(x - y) - \cos(x + y) \\
&\quad = 2\sin x \sin y
\end{aligned}
$$
이고, $x - y = kt$, $x + y = (k + 1)t$이므로
$$
\begin{aligned}
&2\bigl(\sin(t/2)\bigr)^2 D_k(t) \\
&\quad = 2\sin(t/2)\sin\bigl((k + \tfrac{1}{2})t\bigr) \\
&\quad = \cos(kt) - \cos((k + 1)t)
\end{aligned}
$$
이다. $0 \le j \le N$에서 $c_j = \cos(jt)$로 두자. 0부터의 합의 정의와 (5)의 선형성, [[telescoping-sum|망원 합]]의 (2)에 의해
$$
\begin{aligned}
&2\bigl(\sin(t/2)\bigr)^2 A_N \\
&\quad = \sum_{k=0}^{N-1} (c_k - c_{k+1}) \\
&\quad = \sum_{j=1}^{N} (c_{j-1} - c_j) \\
&\quad = c_0 - c_N = 1 - \cos(Nt)
\end{aligned}
$$
이다. 여기서 $c_0 = \cos 0 = 1$은 [[cosine-and-sine]]의 (2)이다. 덧셈정리 (3)을 $x = Nt/2$에 쓰면 $\cos(Nt) = 1 - 2(\sin(Nt/2))^2$이므로 $2(\sin(t/2))^2 A_N = 2(\sin(Nt/2))^2$이다. $A_N = N K_N(t)$이므로 양변을 $2$로 나누면 첫 식이다.

$t \notin 2\pi\mathbb{Z}$이면 D (5)에 의해 $\sin(t/2) \ne 0$이므로 $N(\sin(t/2))^2 \ne 0$이고, 그것으로 나누면 몫의 꼴이다. $t \in 2\pi\mathbb{Z}$이면 D (5)에 의해 $D_k(t) = 2k + 1$이다. $\sum_{k=0}^{N-1}(2k + 1) = N^2$을 $N$에 대한 귀납으로 보인다. $N = 1$이면 0부터의 합 (1)에 의해 합은 $1 = 1^2$이고, $N$에서 성립하면 0부터의 합 (2)에 의해 $N + 1$에서의 합은 $N^2 + (2N + 1) = (N + 1)^2$이다. 따라서 $K_N(t) = N^2/N = N$이다.

**4의 증명.** $t \notin 2\pi\mathbb{Z}$이면 $\sin(t/2) \ne 0$이므로 [[order-properties-of-reals]]의 (5)에 의해 $(\sin(t/2))^2 > 0$이고 $(\sin(Nt/2))^2 \ge 0$이므로 (3)의 몫은 $0$ 이상이다. $t \in 2\pi\mathbb{Z}$이면 $K_N(t) = N > 0$이다. 위쪽은, D (2)의 (ii)에 의해 $D_k(t) \le |D_k(t)| \le 2k + 1$이므로([[absolute-value]]의 (6)) 0부터의 합 (6)과 (3)의 증명의 $\sum_{k=0}^{N-1}(2k + 1) = N^2$에 의해 $A_N \le N^2$이고, $K_N(t) = A_N/N \le N$이다.

**5의 증명.** (1)에 의해 $p = \iota \circ K_N$은 $c_0 = 1$인 계수가 나타내는 삼각다항식이다. [[orthogonality-of-complex-exponentials|복소 지수함수의 직교 관계]]의 (2)를 $m = 0$에 쓰면, $\exp(-i\,\iota(0)\,\iota(x)) = \exp(0) = 1$이므로 $p$는 모든 닫힌구간에서 적분가능하고 $\frac{1}{2\pi}\int_{-\pi}^{\pi} p = 1$이다. [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (2)를 $K_N$의 닫힌구간 $[a, b]$로의 제한에 쓰면 $K_N$은 $[a, b]$에서 적분가능하고 $\int_a^b p = \iota\bigl(\int_a^b K_N\bigr)$이다. $\iota$가 단사이므로([[complex-field]]의 (2)) $\int_{-\pi}^{\pi} K_N = 2\pi$이다.

[[additivity-of-the-integral|적분의 구간 덧셈]]의 (1)과 (5)에 의해 $\int_{-\pi}^{\pi} K_N = \int_{-\pi}^{0} K_N + \int_0^\pi K_N$이다. [[integral-of-translated-and-reflected-function|옮기고 뒤집은 함수의 적분]]의 (4)의 실함수판을 $h = K_N$, $a = 0$, $b = \pi$에 쓰면 $t$에서의 값이 $K_N(-t)$인 함수의 $[-\pi, 0]$ 위의 적분은 $\int_0^\pi K_N$이고, (2)에 의해 이 함수는 $K_N$ 자신이다([[real-valued-function]]의 (2)). 따라서 $\int_{-\pi}^{0} K_N = \int_0^\pi K_N$이고, 합이 $2\pi$이므로 각각 $\pi$이다. 마지막 식은 [[integral-of-periodic-function|주기함수의 적분]]의 (5)에서 실함수 $K_N$에 (1)을 쓴 것이다.

**6의 증명.** $\delta \le |t|$이고 $0 < \delta$이므로 $0 < |t| \le \pi$이다. D (6)에 의해 $|\sin(t/2)| \ge |t|/6 \ge \delta/6 > 0$이다. 따라서 $\sin(t/2) \ne 0$이고 D (5)에 의해 $t \notin 2\pi\mathbb{Z}$이므로 (3)의 몫의 꼴을 쓸 수 있다. [[absolute-value]]의 (5)와 [[order-properties-of-reals]]의 (7)에 의해 $(\sin(t/2))^2 = |\sin(t/2)|^2 \ge (\delta/6)^2 = \delta^2/36 > 0$이다. [[cosine-and-sine]]의 (4)에 의해 $(\sin(Nt/2))^2 \le (\cos(Nt/2))^2 + (\sin(Nt/2))^2 = 1$이다. 따라서
$$
K_N(t) \le \frac{1}{N \cdot \delta^2/36} = \frac{36}{N\delta^2}
$$
이다.
:::

## 예시와 반례

:::example[N = 2 일 때]
$K_2(t) = \frac{1}{2}(D_0(t) + D_1(t)) = \frac{1}{2}(1 + 1 + 2\cos t) = 1 + \cos t$입니다. (1)의 계수는 $c_0 = 1$, $c_{\pm 1} = 1 - 1/2 = 1/2$이고, 실제로 $1 + \frac{1}{2}\exp(it) + \frac{1}{2}\exp(-it) = 1 + \cos t$입니다.

(3)을 확인하면, 배각 공식으로 $1 + \cos t = 2(\cos(t/2))^2$이므로
$$
\begin{aligned}
&2\bigl(\sin(t/2)\bigr)^2(1 + \cos t) \\
&\quad = \bigl(2\sin(t/2)\cos(t/2)\bigr)^2 \\
&\quad = (\sin t)^2
\end{aligned}
$$
입니다. $\cos t \ge -1$이므로 $0 \le K_2(t) \le 2$이고, 가장 큰 값 $2$는 $t = 0$에서, 가장 작은 값 $0$은 $t = \pi$에서 나옵니다.
:::

:::counterexample[디리클레 핵의 꼬리]
(6)과 같은 꼴의 어림이 $|D_N|$에는 없습니다. 실수 $C$를 아무렇게나 잡아도 $|D_N(\pi)| \le C/(N\pi^2)$이 모든 자연수 $N$에서 성립할 수는 없습니다. [[dirichlet-kernel|디리클레 핵]]의 (5)를 $t = \pi$에 쓰면 $\sin(\pi/2) = 1$이므로 $D_N(\pi) = \sin(N\pi + \pi/2)$이고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 이것은 $\cos(N\pi)$입니다. $N = 2m + 1$이 홀수이면 같은 번호에 의해 $\cos(\pi + 2\pi m) = \cos\pi = -1$입니다. [[archimedean-property|아르키메데스 성질]]로 $M > C/\pi^2$인 자연수 $M$을 잡아 $N = 2M + 1$로 두면 $C/(N\pi^2) < 1 = |D_N(\pi)|$입니다. 반면 $K_N(\pi) = (\sin(N\pi/2))^2/N \le 1/N$은 $N$이 커지면 $0$으로 갑니다.
:::

## 확인 질문

:::check[$K_3(\pi/2)$의 값은?]
정의에 의해 $K_3(t) = \frac{1}{3}(D_0(t) + D_1(t) + D_2(t)) = \frac{1}{3}(3 + 4\cos t + 2\cos(2t))$입니다. $t = \pi/2$에서 $\cos(\pi/2) = 0$이고 $\cos\pi = -1$이므로 $K_3(\pi/2) = \frac{1}{3}(3 + 0 - 2) = \frac{1}{3}$입니다. (1)의 계수로 보아도 $1 + \frac{4}{3}\cos t + \frac{2}{3}\cos(2t)$이고, $c_{\pm 1} = 1 - 1/3 = 2/3$, $c_{\pm 2} = 1 - 2/3 = 1/3$과 맞습니다.
:::

:::check[$N = 1$일 때 (6)은 무엇을 말하는가?]
$K_1$은 값이 $1$인 상수함수이므로 (6)은 $0 < \delta \le \pi$에서 $1 \le 36/\delta^2$이라는 것입니다. [[definition-of-pi|원주율]]의 (4)에 의해 $\delta \le \pi < 4$이므로 $\delta^2 < 16$이고 $36/\delta^2 > 36/16 > 1$이어서 참이지만, 아무 정보도 주지 않습니다. 어림은 $N$이 커져야 쓸모가 있습니다.
:::
