---
title: 푸리에 급수가 발산하는 연속함수
title_en: Continuous Functions with Divergent Fourier Series
aliases: [한 점에서 발산하는 푸리에 급수, 디리클레 핵의 절댓값의 적분, 부분합이 유계가 아닌 연속함수, divergence of Fourier series, continuous function whose Fourier series diverges at a point]
kind: theorem
field: functional-analysis
msc: ["42A20", "42A16", "46B20", "46E15"]
level: undergrad
summary: 연속인 2π-주기함수 전체는 고른 노름으로 가분 바나흐 공간이다. 정해진 점에서 푸리에 급수의 부분합을 재는 범함수의 노름은 디리클레 핵의 절댓값의 평균이고, 조화급수의 부분합의 상수배 이상이므로 유계가 아니다. 고른 유계 원리에 의해 그 점에서 푸리에 급수가 발산하는 연속함수가 조밀하게 있다. 점의 수열 하나를 정하면 그 모든 점에서 한꺼번에 발산하는 연속함수도 있다.
requires: [normed-space, banach-space, space-of-bounded-functions-is-banach, space-of-continuous-maps, separable-normed-space, bounded-linear-operator, space-of-bounded-operators, baire-category-theorem, uniform-boundedness-principle, linear-maps-over-a-field, bounded-sequence-in-metric-space, open-set-in-metric-space, closure-in-a-metric-space, dense-subset, interior-and-closure, complex-field, modulus-of-complex-number, continuity-of-complex-operations, integral-of-complex-valued-function, properties-of-integral-of-complex-valued-function, periodic-function, trigonometric-polynomial, density-of-trigonometric-polynomials, fourier-coefficients, fourier-partial-sums, dirichlet-kernel, fourier-partial-sum-as-integral, even-and-odd-functions, dirichlet-convergence-theorem, fejer-mean, fejer-theorem, mean-square-convergence, integral-inner-product, derivative-of-complex-valued-function, riemann-integral, continuous-implies-integrable, linearity-of-the-integral, monotonicity-of-the-integral, additivity-of-the-integral, fundamental-theorem-of-calculus-first-form, chain-rule, cosine-and-sine, derivatives-of-cosine-and-sine, periodicity-of-trigonometric-functions, trigonometric-values-and-pi-estimates, definition-of-pi, finite-sum-of-reals, symmetric-finite-sum, harmonic-series-diverges, pairing-of-natural-numbers, rationals-are-countable]
proof: full
sources:
  - ref: laugesen-harmonic-analysis
    loc: "8장 Fourier series: convergence at a point, Theorem 8.2 와 그 증명, Another proof (pp.48–49)"
    checked: original
    note: "Theorem 8.2 는 t = 0 에서 부분합이 유계가 아닌 연속함수가 있다는 것이다((4)). 증명은 f 를 S_n(f)(0) 으로 보내는 범함수의 노름이 디리클레 핵의 L¹ 노름과 같다는 것을 보이고((2)) 고른 유계 원리를 쓴다. 출처는 노름의 아래 어림에 디리클레 핵의 부호를 따르다가 근의 가까이에서만 고친 연속함수를 쓰고, (2)의 증명은 D_N/(|D_N| + ε) 을 써서 근을 따로 다루지 않는다. 디리클레 핵의 L¹ 노름이 무한대로 간다는 것은 출처가 다른 책의 연습문제를 가리킨다. (3)의 증명은 이 항목에서 썼다. Another proof 는 구체적으로 만든 함수가 t 의 조밀한 집합에서 발산한다는 것을 다른 책에서 인용한다. (6)은 점의 수열마다의 꼴이고 베어 범주 정리로 증명한다."
  - ref: laugesen-harmonic-analysis
    loc: "2장 Fourier series: summability in norm, Example 2.2 (p.16); 9장 Fourier series: norm convergence, Theorem 9.1, Example 9.3 (pp.53–55)"
    checked: original
    note: "Example 2.2 는 디리클레 핵의 L¹ 노름이 log n 의 상수배처럼 커진다는 것을 읽는 사람에게 연습으로 맡긴다. Example 9.3 은 부분합을 연속함수에서 연속함수로 가는 작용소로 본 노름도 같은 수라는 것이고, Theorem 9.1 의 (b)로 부분합의 고른 노름이 유계가 아닌 연속함수를 얻는다. 출처는 이것이 8장의 결과에서도 나온다고 적는다. (5)의 (iii)이 그 길이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
복소수, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이다. $2\pi$-주기함수는 [[periodic-function|주기함수]], 적분가능한 $2\pi$-주기함수와 푸리에 계수 $\hat{f}(n)$은 [[fourier-coefficients|푸리에 계수]], 부분합 $s_N(f; x)$와 푸리에 급수의 수렴·발산은 [[fourier-partial-sums|푸리에 급수의 부분합]], 삼각다항식은 [[trigonometric-polynomial|삼각다항식]], 디리클레 핵 $D_N$은 [[dirichlet-kernel|디리클레 핵]]의 것이다. 스칼라가 $\mathbb{C}$인 [[normed-space|노름공간]]과 [[banach-space|바나흐 공간]]만 다루고, 고른 노름 $\lVert \cdot \rVert_\infty$와 $C_b(\mathbb{R}, \mathbb{C})$는 [[space-of-bounded-functions-is-banach|유계 함수의 공간]]의 것이다. 0부터 번호가 붙은 복소수열 $(z_N)_{N \ge 0}$이 유계인 것은 정확히 모든 $N$에서 $|z_N| \le B$인 실수 $B$가 있을 때이다.

**두 기호.** 연속인 $2\pi$-주기함수 $\mathbb{R} \to \mathbb{C}$ 전체의 집합을 $C_{2\pi}$로 쓰고, $0$ 이상인 정수 $N$에 대하여
$$
L_N = \frac{1}{2\pi} \int_{-\pi}^{\pi} |D_N|
$$
으로 둔다. $D_N$은 연속인 실함수이므로 이 적분이 있다. $C_{2\pi}$와 $L_N$은 이 항목에서만 쓴다.

다음이 성립한다. $x_0$은 실수이다.

1. (공간) $C_{2\pi}$는 $C_b(\mathbb{R}, \mathbb{C})$의 닫힌 부분공간이고, 고른 노름으로 가분 바나흐 공간이다. 삼각다항식 전체는 $C_{2\pi}$에서 조밀하다.
2. (부분합을 재는 범함수) $0$ 이상인 정수 $N$과 $f \in C_{2\pi}$에 대하여 $\Lambda_N f = s_N(f; x_0)$이라 하면 $\Lambda_N \in \mathscr{L}(C_{2\pi}, \mathbb{C})$이고
   $$
   \lVert \Lambda_N \rVert_{\mathrm{op}} = L_N
   $$
   이다. 이 수는 $x_0$에 따라 달라지지 않는다.
3. (노름의 아래 어림) 모든 자연수 $N$에서
   $$
   L_N \ge \frac{4}{\pi^2} \sum_{k=1}^{N} \frac{1}{k}
   $$
   이다. 따라서 모든 실수 $C$에 대하여 자연수 $N_0$이 있어 $N \ge N_0$인 모든 정수 $N$에서 $L_N > C$이다.
4. (**푸리에 급수가 발산하는 연속함수**) $(s_N(f; x_0))_{N \ge 0}$이 유계가 아닌 $f \in C_{2\pi}$ 전체의 집합을 $E$라 하자. $E$는 $C_{2\pi}$에서 조밀하고, 특히 공집합이 아니다. $f \in E$의 푸리에 급수는 $x_0$에서 발산한다.
5. ($E$의 함수의 성질) $f \in E$라 하자.
   - (i) $\operatorname{Re} f$와 $\operatorname{Im} f$를 $\iota$로 옮긴 두 함수 가운데 적어도 하나는 $E$에 속한다. 따라서 $E$에는 실숫값인 함수가 있다.
   - (ii) $f$는 $x_0$에서 미분가능하지 않다.
   - (iii) $f$의 푸리에 급수는 $\mathbb{R}$ 위에서 어떤 함수로도 고르게 수렴하지 않고, $\bigl(\sum_{n=-N}^{N} |\hat{f}(n)|\bigr)_{N \ge 0}$은 유계가 아니다.
   - (iv) 그래도 [[fejer-mean|페예르 평균]] $\sigma_N(f; x)$는 $f$로 고르게 수렴한다.
6. (여러 점에서 한꺼번에) $(t_j)$가 실수열이면, 모든 자연수 $j$에서 $(s_N(f; t_j))_{N \ge 0}$이 유계가 아닌 $f \in C_{2\pi}$ 전체의 집합은 $C_{2\pi}$에서 조밀하다. 특히 모든 유리수에서 푸리에 급수가 발산하는 연속인 $2\pi$-주기함수가 있다.
:::

:::english
Complex numbers, the function $\iota$ and the convention for writing real numbers in place of complex numbers are as in the entry on the field of complex numbers. $2\pi$-periodic functions are as in the entry on periodic functions, integrable $2\pi$-periodic functions and the Fourier coefficients $\hat{f}(n)$ as in the entry on Fourier coefficients, the partial sums $s_N(f; x)$ and convergence and divergence of Fourier series as in the entry on partial sums of Fourier series, trigonometric polynomials as in the entry on them, and the Dirichlet kernel $D_N$ as in the entry on the Dirichlet kernel. All normed spaces and Banach spaces here have scalars $\mathbb{C}$, and the uniform norm $\lVert \cdot \rVert_\infty$ and $C_b(\mathbb{R}, \mathbb{C})$ are as in the entry on spaces of bounded functions. A sequence of complex numbers $(z_N)_{N \ge 0}$ indexed from $0$ is bounded exactly when there is a real number $B$ with $|z_N| \le B$ for every $N$.

**Two symbols.** Write $C_{2\pi}$ for the set of all continuous $2\pi$-periodic functions $\mathbb{R} \to \mathbb{C}$, and for an integer $N \ge 0$ put
$$
L_N = \frac{1}{2\pi} \int_{-\pi}^{\pi} |D_N|.
$$
The integral exists because $D_N$ is a continuous real-valued function. The symbols $C_{2\pi}$ and $L_N$ are used only in this entry.

The following hold. Here $x_0$ is a real number.

1. (The space) $C_{2\pi}$ is a closed subspace of $C_b(\mathbb{R}, \mathbb{C})$ and is a separable Banach space with the uniform norm. The trigonometric polynomials are dense in $C_{2\pi}$.
2. (The functionals measuring partial sums) For an integer $N \ge 0$ and $f \in C_{2\pi}$ put $\Lambda_N f = s_N(f; x_0)$. Then $\Lambda_N \in \mathscr{L}(C_{2\pi}, \mathbb{C})$ and
   $$
   \lVert \Lambda_N \rVert_{\mathrm{op}} = L_N.
   $$
   This number does not depend on $x_0$.
3. (A lower estimate for the norms) For every natural number $N$,
   $$
   L_N \ge \frac{4}{\pi^2} \sum_{k=1}^{N} \frac{1}{k}.
   $$
   Hence for every real number $C$ there is a natural number $N_0$ such that $L_N > C$ for every integer $N \ge N_0$.
4. (**Continuous functions with divergent Fourier series**) Let $E$ be the set of all $f \in C_{2\pi}$ for which $(s_N(f; x_0))_{N \ge 0}$ is not bounded. Then $E$ is dense in $C_{2\pi}$, and in particular it is not empty. The Fourier series of every $f \in E$ diverges at $x_0$.
5. (Properties of the functions in $E$) Let $f \in E$.
   - (i) At least one of the two functions obtained from $\operatorname{Re} f$ and $\operatorname{Im} f$ by applying $\iota$ belongs to $E$. Hence $E$ contains a real-valued function.
   - (ii) $f$ is not differentiable at $x_0$.
   - (iii) The Fourier series of $f$ does not converge uniformly on $\mathbb{R}$ to any function, and $\bigl(\sum_{n=-N}^{N} |\hat{f}(n)|\bigr)_{N \ge 0}$ is not bounded.
   - (iv) Nevertheless the Fejér means $\sigma_N(f; x)$ converge uniformly to $f$.
6. (Many points at once) If $(t_j)$ is a sequence of real numbers, then the set of all $f \in C_{2\pi}$ such that $(s_N(f; t_j))_{N \ge 0}$ is not bounded for every natural number $j$ is dense in $C_{2\pi}$. In particular there is a continuous $2\pi$-periodic function whose Fourier series diverges at every rational number.
:::

## 직관

연속함수의 푸리에 급수는 원래 함수로 돌아올까요? 함수가 그 점에서 미분가능하면 그렇습니다([[dirichlet-convergence-theorem|디리클레의 수렴 정리]]). 부분합을 그대로 쓰지 않고 평균을 내면 연속이기만 해도 됩니다([[fejer-theorem|페예르 정리]]). 그런데 부분합을 그대로 쓰면서 연속만 가정하면 안 됩니다. 이 항목이 그것을 보입니다.

발산하는 함수를 직접 만들어 보일 수도 있지만 여기서는 만들지 않습니다. 대신 "$x_0$에서 $N$번째 부분합의 값을 읽는다"는 일을 함수 하나하나에 수를 대응시키는 유계 범함수로 봅니다. 고른 유계 원리에 의하면, 이 범함수들의 노름이 유계가 아니라는 것만 확인하면 됩니다. 함수를 찾는 문제가 적분 하나의 크기를 재는 문제로 바뀝니다.

그 적분이 $L_N$입니다. $D_N$ 자체의 평균은 언제나 $1$이지만, $N \ge 1$이면 $D_N$이 양수와 음수를 오가며 진동하므로 절댓값의 평균은 더 큽니다. $D_N$의 $k$번째 물결은 높이가 대략 $N/k$에 비례하고 폭이 대략 $1/N$에 비례하므로 넓이는 $1/k$에 비례합니다. 그것을 모두 더하면 조화급수의 부분합이 나옵니다. 부호를 $D_N$과 맞춘 함수에서는 이 넓이들이 서로 지우지 않고 모두 쌓입니다.

$E$가 조밀하다는 것은 이런 함수가 드문 예외가 아니라는 말입니다. 아무 연속인 주기함수나 눈에 보이지 않을 만큼만 고치면 $x_0$에서 푸리에 급수가 발산하게 만들 수 있습니다.

## 증명

:::idea
부분합은 디리클레 핵을 곱한 적분이므로 범함수의 노름은 $|D_N|$의 평균이다. 이것을 $\sin((N + \tfrac{1}{2})t)$의 근으로 나눈 구간마다 어림하면 조화급수의 부분합이 나온다. 나머지는 고른 유계 원리이다.
:::

:::hint
(2)에서 노름에 가까운 값을 주는 함수는 $D_N$의 부호를 닮아야 한다. $u$가 $0$에 가까울 때도 연속인 $u/(|u| + \varepsilon)$을 보라.
:::

:::hint
(3)에서 $\sin(t/2)\,D_N(t) = \sin((N + \tfrac{1}{2})t)$이고 $|\sin(t/2)| \le t/2$이다.
:::

:::hint
(6)에서 $|s_N(f; t_j)| \le m$이 모든 $N$에서 성립하는 $f$의 집합은 닫혀 있다. 이 집합은 공을 포함할 수 있는가?
:::

:::proof
**(1).** 주기함수의 (6)에 의해 $C_{2\pi}$의 함수는 유계이므로 $C_{2\pi} \subseteq C_b(\mathbb{R}, \mathbb{C})$이다. 상수함수 $0$이 $C_{2\pi}$에 속하고, 연속함수의 합과 상수배는 연속이며 $2\pi$-주기도 지켜지므로(주기함수의 (3)) $C_{2\pi}$는 부분공간이다. $f \in C_b(\mathbb{R}, \mathbb{C})$이고 $f \notin C_{2\pi}$이면 $f(x + 2\pi) \ne f(x)$인 실수 $x$가 있다. $\delta = \frac{1}{2}|f(x + 2\pi) - f(x)|$라 하자. $\lVert g - f \rVert_\infty < \delta$이면
$$
\begin{aligned}
&|g(x + 2\pi) - g(x)| \\
&\quad \ge |f(x + 2\pi) - f(x)| \\
&\qquad - 2\lVert g - f \rVert_\infty > 0
\end{aligned}
$$
이므로 $g \notin C_{2\pi}$이다. 따라서 $C_{2\pi}$는 닫힌집합이다. $\mathbb{C}$는 바나흐 공간이므로 유계 함수의 공간의 (4)와 바나흐 공간의 (3)의 (i)에 의해 $C_{2\pi}$는 바나흐 공간이다.

$f \in C_{2\pi}$이고 $\varepsilon$이 양의 실수이면 [[density-of-trigonometric-polynomials|삼각다항식의 조밀성]]의 (1)에 의해 모든 $x$에서 $|f(x) - P(x)| < \varepsilon/2$인 삼각다항식 $P$가 있다. 유계 함수의 공간의 (1)의 (iv)에 의해 $\lVert f - P \rVert_\infty \le \varepsilon/2 < \varepsilon$이다. 삼각다항식은 $C_{2\pi}$에 속하므로 $C_{2\pi}$에서 조밀하다. 정수 $n$에 대하여 $x$에서의 값이 $\exp(inx)$인 함수를 $n = 0, 1, -1, 2, -2, \dots$의 차례로 늘어놓은 수열을 $(v_k)$라 하면, 차수가 $M$ 이하인 삼각다항식은 $v_1, \dots, v_{2M+1}$의 일차결합이다. [[separable-normed-space|가분 거리공간과 가분 노름공간]]의 (7)에 의해 $C_{2\pi}$는 가분이다.

**(2).** $\Lambda_N$은 푸리에 급수의 부분합의 (2)에 의해 선형이다. [[fourier-partial-sum-as-integral|부분합의 적분 표현]]의 (1)에 의해
$$
\Lambda_N f = \frac{1}{2\pi} \int_{-\pi}^{\pi} f(x_0 - t)\,D_N(t)\,dt
$$
이고, 모든 $t$에서 $|f(x_0 - t)D_N(t)| \le \lVert f \rVert_\infty |D_N(t)|$이므로 $|\Lambda_N f| \le L_N \lVert f \rVert_\infty$이다([[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (3)과 적분의 비교). 따라서 $\Lambda_N$은 유계이고 $\lVert \Lambda_N \rVert_{\mathrm{op}} \le L_N$이다.

$\varepsilon$을 양의 실수라 하고 실수 $t$에서 $g(t) = D_N(t)\,(|D_N(t)| + \varepsilon)^{-1}$이라 하자. $g$는 연속인 $2\pi$-주기 실함수이고 $|g(t)| \le 1$이다. $f(t) = \iota(g(x_0 - t))$라 하면 $f \in C_{2\pi}$이고 $\lVert f \rVert_\infty \le 1$이며 $f(x_0 - t) = \iota(g(t))$이다. 실수 $u \ge 0$에서
$$
\frac{u^2}{u + \varepsilon} = u - \varepsilon + \frac{\varepsilon^2}{u + \varepsilon} \ge u - \varepsilon
$$
이므로 $u = |D_N(t)|$로 두면
$$
\begin{aligned}
\Lambda_N f &= \frac{1}{2\pi} \int_{-\pi}^{\pi} \frac{D_N(t)^2}{|D_N(t)| + \varepsilon}\,dt \\
&\ge \frac{1}{2\pi} \int_{-\pi}^{\pi} (|D_N(t)| - \varepsilon)\,dt \\
&= L_N - \varepsilon
\end{aligned}
$$
이다. 여기서 $\Lambda_N f$는 실수인 복소수이고 부등식은 그 실수에 대한 것이다. 따라서 모든 양의 실수 $\varepsilon$에서 $\lVert \Lambda_N \rVert_{\mathrm{op}} \ge L_N - \varepsilon$이고, $\lVert \Lambda_N \rVert_{\mathrm{op}} \ge L_N$이다.

**(3).** $c = N + \tfrac{1}{2}$이라 하고 $0 \le k \le N$인 정수 $k$에 대하여 $a_k = k\pi/c$라 하자. $0 = a_0 < a_1 < \dots < a_N < \pi$이다.

$1 \le k \le N$이고 $a_{k-1} \le t \le a_k$라 하자. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (3)에 의해 $|\sin(t/2)| \le t/2 \le a_k/2$이므로 디리클레 핵의 (4)에 의해
$$
\begin{aligned}
|\sin(ct)| &= |\sin(t/2)|\,|D_N(t)| \\
&\le \frac{a_k}{2}\,|D_N(t)|
\end{aligned}
$$
이다. $t = 0$일 때도 성립한다. 한편 $t$에서의 값이 $-c^{-1}\cos(ct)$인 함수의 도함수는 $\sin(ct)$이므로 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해
$$
\begin{aligned}
&\int_{a_{k-1}}^{a_k} |\sin(ct)|\,dt \\
&\quad \ge \Bigl| \int_{a_{k-1}}^{a_k} \sin(ct)\,dt \Bigr| \\
&\quad = \frac{1}{c}\,\bigl|\cos((k-1)\pi) - \cos(k\pi)\bigr| \\
&\quad = \frac{2}{c}
\end{aligned}
$$
이다. 마지막 등식은 $\cos((k-1)\pi) = -\cos(k\pi)$이고 $|\cos(k\pi)| = 1$이기 때문이다([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)와 (5), [[cosine-and-sine|코사인과 사인]]의 (4)). 두 부등식에서
$$
\int_{a_{k-1}}^{a_k} |D_N| \ge \frac{2}{a_k} \cdot \frac{2}{c} = \frac{4}{k\pi}
$$
를 얻는다. $k = 1, \dots, N$에 대하여 더하고 $[a_N, \pi]$에서 $|D_N| \ge 0$이라는 것을 쓰면([[additivity-of-the-integral|적분의 구간 덧셈]]의 (3)) $\int_0^\pi |D_N| \ge \frac{4}{\pi} \sum_{k=1}^{N} \frac{1}{k}$이다. $|D_N|$은 짝함수이므로 [[even-and-odd-functions|짝함수와 홀함수]]의 (3)에 의해 $L_N = \frac{1}{\pi} \int_0^\pi |D_N|$이고, 구하는 부등식이 나온다.

[[harmonic-series-diverges|조화급수의 발산]]의 (3)에 의해 오른쪽의 합은 $N$에 대하여 단조증가이고 위로 유계가 아니므로 마지막 문장이 성립한다.

**(4).** (1), (2), (3)에 의해 [[uniform-boundedness-principle|고른 유계 원리]]의 (3)을 $X = C_{2\pi}$, $\mathcal{F} = \{\Lambda_N : N \ge 0\}$에 쓸 수 있다. 모든 실수 $M$에 대하여 $|\Lambda_N f| > M$인 $N$이 있는 $f$가 정확히 $E$의 원소이므로 $E$는 조밀하다. 수렴하는 복소수열은 유계이므로([[bounded-sequence-in-metric-space|거리공간의 유계인 수열]]의 (3)) $f \in E$의 푸리에 급수는 $x_0$에서 수렴하지 않는다.

**(5).** (i) $f_1$, $f_2$를 $\operatorname{Re} f$, $\operatorname{Im} f$를 $\iota$로 옮긴 함수라 하자. 둘 다 $C_{2\pi}$에 속하고 $f = f_1 + i f_2$이므로 푸리에 급수의 부분합의 (2)에 의해 $s_N(f; x_0) = s_N(f_1; x_0) + i\,s_N(f_2; x_0)$이다. 오른쪽의 두 수열이 모두 유계이면 왼쪽도 유계이므로, $f_1$이나 $f_2$는 $E$에 속한다.

(ii) $f$가 $x_0$에서 미분가능하면 디리클레의 수렴 정리의 (4)에 의해 푸리에 급수가 $x_0$에서 수렴한다. 이것은 (4)에 어긋난다.

(iii) $\mathbb{R}$ 위에서 고르게 수렴하면 푸리에 급수의 부분합의 (5)에 의해 $x_0$에서 수렴하므로 (4)에 어긋난다. 또 $|\exp(inx_0)| = 1$이므로 [[symmetric-finite-sum|양쪽 유한 합]]의 (4)의 (iii)에 의해 $|s_N(f; x_0)| \le \sum_{n=-N}^{N} |\hat{f}(n)|$이다. 오른쪽이 유계이면 왼쪽도 유계이다.

(iv) 페예르 정리의 (1)이다.

**(6).** 자연수 $j$, $m$에 대하여
$$
\begin{aligned}
A_{j,m} = \{f \in C_{2\pi} :\ &\text{모든 } N \ge 0 \text{에서} \\
&|s_N(f; t_j)| \le m\}
\end{aligned}
$$
이라 하자. $N$을 고정하면 $f$를 $s_N(f; t_j)$로 보내는 사상은 $x_0 = t_j$로 둔 (2)에 의해 연속이다. 그래서 $f \notin A_{j,m}$이면 $|s_N(f; t_j)| > m$인 $N$이 있고, $f$에 충분히 가까운 $g$에서도 $|s_N(g; t_j)| > m$이다. 따라서 $A_{j,m}$은 닫힌집합이다.

$A_{j,m}$의 내부는 공집합이다. 그렇지 않으면 $B(g, \rho) \subseteq A_{j,m}$인 $g \in C_{2\pi}$와 실수 $\rho > 0$이 있다. $x_0 = t_j$로 둔 (2)의 범함수들에 고른 유계 원리의 (1)을 쓰면 모든 $N$에서 $L_N \le m/\rho$이고, 이것은 (3)에 어긋난다.

[[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 (1)의 두 함수 $\kappa_1$, $\kappa_2$로 $n$번째 항이 $A_{\kappa_1(n), \kappa_2(n)}$인 수열을 만들면 모든 $A_{j,m}$이 이 수열에 나온다. $C_{2\pi}$는 가분인 완비 거리공간이므로 [[baire-category-theorem|베어 범주 정리]]의 (3)에 의해 어느 $A_{j,m}$에도 들지 않는 $f$ 전체의 집합은 조밀하다. 이것이 모든 $j$에서 $(s_N(f; t_j))_{N \ge 0}$이 유계가 아닌 $f$ 전체의 집합이다.

[[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]의 (5)에 의해 모든 유리수를 항으로 갖는 실수열 $(t_j)$가 있다. $C_{2\pi} \ne \emptyset$이므로 앞의 결론에서 마지막 문장이 나온다.
:::

## 예시와 반례

:::example[$N = 1$일 때의 노름]
$D_1(t) = 1 + 2\cos t$는 $0 \le t \le 2\pi/3$에서 $0$ 이상이고 $2\pi/3 \le t \le \pi$에서 $0$ 이하입니다. 따라서
$$
\begin{aligned}
\int_0^\pi |D_1| &= \Bigl(\frac{2\pi}{3} + \sqrt{3}\Bigr) \\
&\quad + \Bigl(\sqrt{3} - \frac{\pi}{3}\Bigr) \\
&= \frac{\pi}{3} + 2\sqrt{3}
\end{aligned}
$$
이고 $L_1 = \frac{1}{3} + \frac{2\sqrt{3}}{\pi}$은 약 $1.436$입니다. (3)의 오른쪽은 $4/\pi^2$, 곧 약 $0.405$입니다. $L_N$은 느리게 커집니다. 수치로 계산하면 $L_5$는 약 $1.961$, $L_{10}$은 약 $2.223$, $L_{20}$은 약 $2.494$입니다.
:::

:::example[부호를 맞춘 삼각함수]
$f(t) = \cos t$이면 $s_1(f; 0) = 1$이고 $\lVert f \rVert_\infty = 1$입니다. $f(t) = \cos t - \frac{1}{6}\cos(3t)$이면 $s_1(f; 0) = 1$은 그대로이지만 $\lVert f \rVert_\infty$는 $\frac{\sqrt{3}}{2}$로 줄어듭니다. 부분합이 버리는 높은 진동수의 항으로 함수의 봉우리를 깎을 수 있기 때문입니다. 두 값의 비 $\frac{2}{\sqrt{3}}$은 약 $1.155$이고, (2)에 의해 이런 비는 $L_1$을 넘지 않습니다.
:::

:::counterexample[페예르 평균에는 같은 논법을 쓸 수 없다]
$f$를 $\sigma_N(f; x_0)$으로 보내는 $C_{2\pi}$ 위의 범함수도 유계입니다. 그런데 페예르 평균의 (6)에 의해 $|\sigma_N(f; x_0)| \le \lVert f \rVert_\infty$이므로 이 범함수들의 노름은 $1$ 이하입니다. 고른 유계 원리의 (3)의 가정이 성립하지 않고, 결론도 성립하지 않습니다. 모든 $f \in C_{2\pi}$에서 $\sigma_N(f; x_0)$은 $f(x_0)$으로 수렴합니다.
:::

:::counterexample[E 의 여집합도 조밀하다]
삼각다항식의 부분합은 어느 번호부터 그 삼각다항식과 같으므로([[fourier-partial-sums|푸리에 급수의 부분합]]의 (1)) 삼각다항식은 $E$에 속하지 않습니다. (1)에 의해 삼각다항식은 조밀합니다. 그래서 $C_{2\pi}$의 모든 열린 공에는 $x_0$에서 푸리에 급수가 수렴하는 함수와 발산하는 함수가 함께 있습니다. $E$는 조밀하지만 열린집합이 아닙니다.
:::

## 확인 질문

:::check[모든 $x$에서 $|f(x) - \cos x| < 10^{-6}$인 연속인 $2\pi$-주기함수 $f$의 푸리에 급수는 $x_0$에서 수렴하는가?]
그렇지 않을 수 있습니다. (4)에 의해 $E$는 조밀하므로 $x$에서의 값이 $\cos x$인 함수를 중심으로 하고 반지름이 $10^{-6}$인 공에 $E$의 원소가 있습니다. 함숫값이 가깝다는 것만으로는 부분합을 어림할 수 없습니다. $f$와의 차가 작아도 $N$번째 부분합의 차는 그 $L_N$배 가까이 커질 수 있습니다.
:::

:::check[$f \in E$의 부분합은 평균제곱으로도 $f$에 가까워지지 않는가?]
평균제곱으로는 가까워집니다. [[mean-square-convergence|평균제곱 수렴]]의 (1)은 적분가능한 모든 $2\pi$-주기함수에 대한 정리입니다. $\|f(x) - s_N(f; x)\|_2$가 $0$으로 수렴해도 한 점 $x_0$에서의 값은 유계가 아닐 수 있습니다. 한 점의 값은 적분에 보이지 않습니다.
:::

:::check[$f$와 $g$가 $E$에 속하면 $f + g$도 $E$에 속하는가? $g$가 $C_{2\pi}$의 원소이지만 $E$에 속하지 않으면 어떤가?]
앞의 것은 그렇지 않을 수 있습니다. $f \in E$이면 $-f \in E$이지만 둘의 합 $0$은 $E$에 속하지 않습니다. 뒤의 것은 언제나 $E$에 속합니다. $(s_N(f + g; x_0))$과 $(s_N(g; x_0))$이 모두 유계이면 둘의 차인 $(s_N(f; x_0))$도 유계이기 때문입니다.
:::
