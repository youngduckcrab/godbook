---
title: 체비쇼프 함수 ψ 의 라플라스 변환
title_en: The Laplace Transform of the Chebyshev Function ψ
aliases: [ψ(exp(t))exp(−st) 의 적분, 계단함수의 라플라스 변환과 디리클레 급수, Laplace transform of the Chebyshev function]
kind: theorem
field: number-theory
msc: ["11N05", "44A10", "11M06"]
level: undergrad
summary: "f(t) = ψ(exp(t))exp(−t) − 1 은 [0, ∞) 에서 국소 적분가능하고 |f(t)| ≤ 1 + ln 4 이다. 모든 T > 0 과 복소수 s 에서 ψ(exp(t))exp(−st) 의 0 부터 T 까지의 적분에 s 를 곱한 것은 exp(T) 이하인 n 에 걸친 Λ(n)n^{−s} 의 합에서 ψ(exp(T))exp(−sT) 를 뺀 수이다. 따라서 Re s > 1 이면 이 적분은 T 가 커질 때 폰 망골트 함수의 디리클레 급수를 s 로 나눈 수에 다가가고, Re z > 0 이면 f 의 잘린 라플라스 변환은 제타 함수의 로그 도함수로 쓴 수에 다가간다."
requires: [chebyshev-psi, von-mangoldt-function, floor-function, natural-logarithm, exponential-function, complex-exponential-function, complex-power-of-a-positive-real, unbounded-interval-notation, improper-integral, integral-of-complex-valued-function, truncated-laplace-transform, complex-finite-sum, complex-series, complex-number, complex-field, modulus-of-complex-number, logarithmic-derivative-of-zeta, properties-of-integral-of-complex-valued-function, monotone-implies-integrable, composition-of-continuous-functions, continuous-implies-integrable, product-is-integrable, linearity-of-the-integral, fundamental-theorem-for-complex-valued-functions, changing-finitely-many-values, convergence-of-complex-sequences, limits-of-exponential-logarithm-and-powers, addition-law-of-complex-exponential, laws-of-exponential-function, complex-triangle-inequality, mertens-first-theorem]
proof: full
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "9절 Laplace Transforms, Theorem 9.1 (p. 15), Theorem 9.3 과 그 증명 (pp. 15–16); 11절 An Improper Integral, Lemma 11.1 의 증명의 첫 부분 (p. 21), Remark 11.4 (p. 22)"
    checked: original
    note: "출처의 Theorem 9.3 은 ϑ 에 대한 것이다. Re s > 1 에서 소수 위의 급수 Φ(s) = Σ (log p)/p^s 를 s 로 나눈 것이 0 부터 ∞ 까지의 ϑ(e^t)e^{−st} 의 적분이라고 진술한다. 이 항목은 ϑ 와 Φ 대신 ψ 와 폰 망골트 함수의 디리클레 급수로 쓴다. 출처는 ϑ(n) − ϑ(n − 1) 을 넣은 급수를 부분합으로 바꾸고, n^{−s} − (n + 1)^{−s} 를 n 부터 n + 1 까지의 적분으로 쓴 뒤 치환 x = e^t 를 해서 Re s > 2 에서 등식을 얻고, 양쪽이 Re s > 1 에서 정칙이라는 것과 일치 정리('identity principle')로 넓힌다. 이 항목은 T 를 정해 두고 계단함수를 유한 개의 조각의 합으로 써서 진술 (2)를 얻으므로 Re s > 2 를 거치지 않고 일치 정리와 치환을 쓰지 않는다. 출처의 f(t) = ϑ(e^t)e^{−t} − 1 과 어림 |f(t)| ≤ 4 는 Lemma 11.1 의 증명에 있고, 진술 (1)은 그것을 ψ 로 옮긴 것이다. 출처는 [0, a] 에서 조각마다 연속이라고 적고 이 항목은 국소 적분가능을 단조성으로 보인다. 진술 (4)는 같은 증명의 식 변형, 곧 0 부터 ∞ 까지의 f(t)e^{−zt} 의 적분이 Φ(z + 1)/(z + 1) − 1/z 라는 것을 잘린 적분의 말로 적은 것이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
체비쇼프 함수 $\psi$는 [[chebyshev-psi|체비쇼프 함수 ψ]], 폰 망골트 함수 $\Lambda$는 [[von-mangoldt-function|폰 망골트 함수]], 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다. $\ln$은 [[natural-logarithm|자연로그]], 실수의 지수함수는 [[exponential-function|지수함수]], 복소 지수함수는 [[complex-exponential-function|복소 지수함수]], 자연수 $n$의 복소 거듭제곱 $n^{-s}$은 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 것이다. $[0, \infty)$는 [[unbounded-interval-notation|유계가 아닌 구간의 기호]], 국소 적분가능은 [[improper-integral|이상적분]], 복소수값 함수의 적분은 [[integral-of-complex-valued-function|복소수값 함수의 적분]], 잘린 라플라스 변환은 [[truncated-laplace-transform|잘린 라플라스 변환]]의 것이다. 복소수의 유한 합은 [[complex-finite-sum|복소수의 유한 합]], 복소 급수의 합은 [[complex-series|복소 급수]]의 것이다. $\operatorname{Re}$는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다.

$$
f(t) = \psi(\exp(t))\exp(-t) - 1
$$
로 실함수 $f : [0, \infty) \to \mathbb{R}$를 정한다. 다음이 성립한다.

1. (국소 적분가능과 유계) $t$에서의 값이 $\psi(\exp(t))$인 함수 $[0, \infty) \to \mathbb{R}$는 단조증가이고, $f$는 $[0, \infty)$에서 국소 적분가능하다. $[0, \infty)$의 모든 $t$에서 $-1 \le f(t) \le 1 + \ln 4$이고, 따라서 $|f(t)| \le 1 + \ln 4$이다.
2. (**$T$까지의 적분**) $T$가 양의 실수이고 $s$가 복소수이면, $t$에서의 값이 $\psi(\exp(t))\exp(-st)$인 함수는 $[0, T]$에서 적분가능하고
   $$
   \begin{aligned}
   &s\int_0^T \psi(\exp(t))\exp(-st)\,dt \\
   &\quad = \sum_{n=1}^{\lfloor \exp(T) \rfloor} \Lambda(n)\,n^{-s} \\
   &\qquad - \psi(\exp(T))\exp(-sT)
   \end{aligned}
   $$
   이다.
3. (**디리클레 급수와의 관계**) $\operatorname{Re} s > 1$인 모든 복소수 $s$와 모든 양의 실수 $\varepsilon$에 대하여 실수 $K$가 있어, $0 < T$이고 $K < T$인 모든 실수 $T$에서
   $$
   \begin{aligned}
   &\Bigl| \int_0^T \psi(\exp(t))\exp(-st)\,dt \\
   &\qquad - \frac{1}{s}\sum_{n=1}^{\infty} \Lambda(n)\,n^{-s} \Bigr| < \varepsilon
   \end{aligned}
   $$
   이다.
4. (**$f$의 잘린 라플라스 변환**) $g_T$를 $f$의 $T$에서 잘린 라플라스 변환, 곧 $g_T(z) = \int_0^T f(t)\exp(-zt)\,dt$라 하자. $\operatorname{Re} z > 0$인 모든 복소수 $z$와 모든 양의 실수 $\varepsilon$에 대하여 실수 $K$가 있어, $0 < T$이고 $K < T$인 모든 실수 $T$에서
   $$
   \begin{aligned}
   &\Bigl| g_T(z) - \Bigl( \frac{1}{1 + z} \\
   &\qquad \cdot \sum_{n=1}^{\infty} \Lambda(n)\,n^{-(1 + z)} \\
   &\qquad - \frac{1}{z} \Bigr) \Bigr| < \varepsilon
   \end{aligned}
   $$
   이다.

(3)과 (4)의 급수는 [[logarithmic-derivative-of-zeta|제타 함수의 로그 도함수]]의 (1)에 의해 수렴하고, 그 합은 같은 항목의 (2)에 의해 차례로 $-\zeta'(s)/\zeta(s)$, $-\zeta'(1 + z)/\zeta(1 + z)$이다. (2)와 (3)의 적분은 복소수값 함수의 적분이다.
:::

:::english
The Chebyshev function $\psi$, the von Mangoldt function $\Lambda$ and the floor $\lfloor x \rfloor$ are those of their own entries. $\ln$ is the natural logarithm; the real and the complex exponential functions, and the complex power $n^{-s}$ of a natural number $n$, are those of their own entries. $[0, \infty)$ is as in the entry on notation for unbounded intervals; local integrability is as in the entry on improper integrals, integrals of complex-valued functions as in the entry on them, and the truncated Laplace transform as in its entry. Finite sums of complex numbers and sums of complex series are those of the entries on them. $\operatorname{Re}$, the convention of writing a real number in place of a complex number, and the absolute value are those of the entries on complex numbers, the field of complex numbers and the modulus.

Define a real-valued function $f : [0, \infty) \to \mathbb{R}$ by
$$
f(t) = \psi(\exp(t))\exp(-t) - 1.
$$
The following hold.

1. (Local integrability and boundedness) The function $[0, \infty) \to \mathbb{R}$ whose value at $t$ is $\psi(\exp(t))$ is increasing (in the weak sense), and $f$ is locally integrable on $[0, \infty)$. For every $t$ in $[0, \infty)$ we have $-1 \le f(t) \le 1 + \ln 4$, and hence $|f(t)| \le 1 + \ln 4$.
2. (**The integral up to $T$**) If $T$ is a positive real number and $s$ is a complex number, then the function whose value at $t$ is $\psi(\exp(t))\exp(-st)$ is integrable on $[0, T]$ and
   $$
   \begin{aligned}
   &s\int_0^T \psi(\exp(t))\exp(-st)\,dt \\
   &\quad = \sum_{n=1}^{\lfloor \exp(T) \rfloor} \Lambda(n)\,n^{-s} \\
   &\qquad - \psi(\exp(T))\exp(-sT).
   \end{aligned}
   $$
3. (**Relation to the Dirichlet series**) For every complex number $s$ with $\operatorname{Re} s > 1$ and every positive real number $\varepsilon$ there is a real number $K$ such that, for every real number $T$ with $0 < T$ and $K < T$,
   $$
   \begin{aligned}
   &\Bigl| \int_0^T \psi(\exp(t))\exp(-st)\,dt \\
   &\qquad - \frac{1}{s}\sum_{n=1}^{\infty} \Lambda(n)\,n^{-s} \Bigr| < \varepsilon.
   \end{aligned}
   $$
4. (**The truncated Laplace transform of $f$**) Let $g_T$ be the Laplace transform of $f$ truncated at $T$, that is, $g_T(z) = \int_0^T f(t)\exp(-zt)\,dt$. For every complex number $z$ with $\operatorname{Re} z > 0$ and every positive real number $\varepsilon$ there is a real number $K$ such that, for every real number $T$ with $0 < T$ and $K < T$,
   $$
   \begin{aligned}
   &\Bigl| g_T(z) - \Bigl( \frac{1}{1 + z} \\
   &\qquad \cdot \sum_{n=1}^{\infty} \Lambda(n)\,n^{-(1 + z)} \\
   &\qquad - \frac{1}{z} \Bigr) \Bigr| < \varepsilon.
   \end{aligned}
   $$

The series in (3) and (4) converge by (1) of the entry on the logarithmic derivative of the zeta function, and by (2) of that entry their sums are $-\zeta'(s)/\zeta(s)$ and $-\zeta'(1 + z)/\zeta(1 + z)$ respectively. The integrals in (2) and (3) are integrals of complex-valued functions.
:::

## 직관

$\psi$는 계단함수입니다. 소수의 거듭제곱 $n$을 지날 때마다 $\Lambda(n)$만큼 올라가고 그 사이에서는 움직이지 않습니다. $x = \exp(t)$로 시간을 바꾸어도 계단은 그대로이고, 올라가는 자리만 $t = \ln n$으로 옮겨집니다.

계단함수의 적분은 계단을 하나씩 떼어 내면 쉽습니다. 높이 $\Lambda(n)$인 계단은 시각 $\ln n$에 켜져서 $T$까지 켜져 있으므로, 그 몫은 $\Lambda(n)$에 $\ln n$부터 $T$까지의 $\exp(-st)$의 적분을 곱한 것입니다. 그 적분에서 $\exp(-s \ln n) = n^{-s}$이 나옵니다. 디리클레 급수의 항은 계단이 켜진 순간의 흔적인 셈입니다. $T$에서 자른 값 $\exp(-sT)$은 모든 계단에 공통이므로 모으면 $\psi(\exp(T))\exp(-sT)$이 됩니다. $\psi(\exp(T))$은 $\exp(T)$의 상수배 이하이므로, $\operatorname{Re} s > 1$이면 이 나머지는 $0$으로 갑니다.

(2)에는 $s$에 대한 조건이 없습니다. $\operatorname{Re} s > 1$은 $T$를 키울 때 급수가 수렴하고 나머지가 사라지게 하는 데에만 쓰입니다. $f$는 $\psi(\exp(t))$에서 크기를 결정하는 $\exp(t)$를 나누어 내고 $1$을 뺀 것이고, 곱한 $\exp(-t)$가 변수를 $s = 1 + z$로 옮깁니다. 그래서 $s$의 조건 $\operatorname{Re} s > 1$이 $z$의 조건 $\operatorname{Re} z > 0$이 됩니다.

## 증명

아래에서 "적분 (n)"은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의, "성질 (n)"은 [[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의, "체비쇼프 (n)"은 [[chebyshev-psi|체비쇼프 함수 ψ]]의, "거듭제곱 (n)"은 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 번호입니다.

:::idea
$[0, T]$에서 $\psi(\exp(t))$를 $\exp(T)$ 이하인 $n$마다 "$\ln n \le t$이면 $\Lambda(n)$, 아니면 $0$"인 함수의 유한 합으로 쓰고 항마다 적분한다. (3)은 (2)에서 급수의 부분합과 나머지 항을 따로 어림하고, (4)는 (3)을 $s = 1 + z$로 쓴 것에 $\exp(-zt)$의 적분을 뺀 것이다.
:::

:::hint
$n \le \lfloor \exp(t) \rfloor$인 것은 정확히 $\ln n \le t$일 때입니다.
:::

:::hint
$s \ne 0$이면 $\ln n$부터 $T$까지의 $\exp(-st)$의 적분은 $\bigl(n^{-s} - \exp(-sT)\bigr)/s$입니다. $\ln n = T$이면 어떻게 됩니까?
:::

:::hint
(4)에서 $f(t)\exp(-zt) = \psi(\exp(t))\exp(-(1 + z)t) - \exp(-zt)$입니다.
:::

:::proof
**1의 증명.** $0 \le t \le t'$이면 [[exponential-function|지수함수]]의 (2)에 의해 $\exp(t) \le \exp(t')$이고 체비쇼프 (2)에 의해 $\psi(\exp(t)) \le \psi(\exp(t'))$이다. 따라서 $t$에서의 값이 $\psi(\exp(t))$인 함수는 단조증가이고, 이 함수가 어디에서 불연속인지와 상관없이 [[monotone-implies-integrable|단조함수의 적분가능성]]의 (4)에 의해 모든 양의 실수 $c$에서 $[0, c]$에서 적분가능하다. $t$에서의 값이 $\exp(-t)$인 함수는 [[composition-of-continuous-functions|연속함수의 합성]]의 (2)에 의해 연속이고 [[continuous-implies-integrable|연속함수의 적분가능성]]의 (2)에 의해 $[0, c]$에서 적분가능하다. [[product-is-integrable|곱의 적분가능성]]의 (1)과 [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 두 함수의 곱에서 상수함수 $1$을 뺀 $f$는 $[0, c]$에서 적분가능하다. $0$은 $[0, \infty)$의 최솟값이므로 [[improper-integral|이상적분]]의 (1)의 (iv)에 의해 $f$는 국소 적분가능하다.

체비쇼프 (2)와 (5)의 (iii)에 의해 $0 \le \psi(\exp(t)) \le (2 + \ln 4)\exp(t)$이다. 양의 실수 $\exp(-t)$를 곱하면 지수함수의 (5)에 의해 $0 \le \psi(\exp(t))\exp(-t) \le 2 + \ln 4$이고, $1$을 빼면 $-1 \le f(t) \le 1 + \ln 4$이다. $0 < \ln 4$이므로 $|f(t)| \le 1 + \ln 4$이다.

**2의 증명.** $T$를 양의 실수, $s$를 복소수라 하고 $N = \lfloor \exp(T) \rfloor$로 둔다. $1 < \exp(T)$이므로 $N$은 자연수이다. $1 \le n \le N$인 정수 $n$마다 함수 $e_n : [0, T] \to \mathbb{R}$를 $\ln n \le t$이면 $e_n(t) = 1$, $t < \ln n$이면 $e_n(t) = 0$으로 정한다. $n \le N \le \exp(T)$이므로 $0 \le \ln n \le T$이다.

*유한 합으로 쓰기.* $0 \le t \le T$라 하자. $\lfloor \exp(t) \rfloor \le N$이다. [[floor-function|바닥 함수]]의 (1)의 (i)과 지수함수의 (1), (2)에 의해 $1 \le n \le N$인 정수 $n$에 대하여 $n \le \lfloor \exp(t) \rfloor$인 것은 정확히 $n \le \exp(t)$일 때, 곧 $\ln n \le t$일 때이다. 그러므로 $\psi$의 정의의 합에 값이 $0$인 항 $\Lambda(n)e_n(t)$($\lfloor \exp(t) \rfloor < n \le N$)를 더 붙여
$$
\psi(\exp(t)) = \sum_{n=1}^{N} \Lambda(n)\,e_n(t)
$$
로 쓸 수 있다.

*한 항의 적분.* $w(t) = \exp(-st)$로 두면 [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (4)의 (i)과($s = 0$이면 $w$는 값이 $1$인 상수함수이므로 적분 (5)) 적분의 정의에 의해 $\operatorname{Re} w$와 $\operatorname{Im} w$는 $[0, T]$에서 적분가능하다. $e_n$은 단조증가이므로 적분가능하고, 곱의 적분가능성의 (1)에 의해 $e_n \operatorname{Re} w$, $e_n \operatorname{Im} w$도 그렇다. 곧 $e_n w$는 $[0, T]$에서 적분가능하고, 적분 (4)의 (iii)에 의해
$$
\int_0^T e_n w = \int_0^{\ln n} e_n w + \int_{\ln n}^T e_n w
$$
이다. 첫째 적분은 $0$이다. $\ln n = 0$이면 적분 (4)의 (i)에서 나온다. $0 < \ln n$이면 $[0, \ln n]$에서 $e_n w$의 실수부와 허수부는 많아야 한 점 $\ln n$에서만 $0$이 아니므로, [[changing-finitely-many-values|유한 개의 값을 바꾼 함수의 적분]]의 (2)에 의해 적분이 $0$이다. 둘째 적분에서는 $\ln n$과 $T$ 사이에 있는 모든 $t$에서 $e_n(t) = 1$이므로 적분 (6)에 의해 $\int_{\ln n}^T e_n w = \int_{\ln n}^T w$이다.

$s \ne 0$이면 기본정리의 (4)의 (i)을 $c_0 = -s$로 써서
$$
\begin{aligned}
&s\int_0^T e_n w \\
&\quad = s \cdot \frac{\exp(-sT) - \exp(-s \ln n)}{-s} \\
&\quad = n^{-s} - \exp(-sT)
\end{aligned}
$$
이다. $n^{-s} = \exp(-s\ln n)$은 거듭제곱의 정의이다. $\ln n = T$여도 이 식은 양쪽이 $0$으로 성립한다. $s = 0$이면 왼쪽은 $0$이고 오른쪽은 $1 - 1 = 0$이므로 같은 식이 성립한다.

*모으기.* 적분가능한 함수의 상수배와 합에 대한 성질 (1)을 되풀이하면(항의 개수에 대한 귀납) $\psi(\exp(t))\exp(-st)$는 $[0, T]$에서 적분가능하고, [[complex-finite-sum|복소수의 유한 합]]의 (4)에 의해
$$
\begin{aligned}
&s\int_0^T \psi(\exp(t))\exp(-st)\,dt \\
&\quad = \sum_{n=1}^{N} \Lambda(n)\bigl(n^{-s} - \exp(-sT)\bigr) \\
&\quad = \sum_{n=1}^{N} \Lambda(n)\,n^{-s} \\
&\qquad - \Bigl(\sum_{n=1}^{N} \Lambda(n)\Bigr)\exp(-sT)
\end{aligned}
$$
이다. $\psi$의 정의에 의해 $\sum_{n=1}^{N} \Lambda(n) = \psi(\exp(T))$이므로 구하는 식이다.

**3의 증명.** $u = \operatorname{Re} s > 1$이라 하자. $s \ne 0$이다. $S = \sum_{n=1}^{\infty} \Lambda(n)\,n^{-s}$으로 둔다. $\varepsilon$을 양의 실수라 하고 $\eta = |s|\varepsilon/2$로 둔다. 급수의 합의 정의와 [[convergence-of-complex-sequences|복소수열의 수렴]]의 (1)에 의해 자연수 $n_0$이 있어, $n_0 \le N$인 모든 자연수 $N$에서
$$
\Bigl| \sum_{n=1}^{N} \Lambda(n)\,n^{-s} - S \Bigr| < \eta
$$
이다. 또 $0 < u - 1$이므로 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)에 의해 실수 $K_1$이 있어, $K_1 < T$인 모든 실수 $T$에서 $(2 + \ln 4)\exp(-(u - 1)T) < \eta$이다.

$K$를 $\ln n_0$과 $K_1$ 가운데 작지 않은 쪽이라 하고 $0 < T$, $K < T$라 하자. $n_0 < \exp(T)$이므로 $N = \lfloor \exp(T) \rfloor$은 $n_0$ 이상이다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)과 체비쇼프 (5)의 (iii), [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)에 의해
$$
\begin{aligned}
&|\psi(\exp(T))\exp(-sT)| \\
&\quad \le (2 + \ln 4)\exp(T)\exp(-uT) \\
&\quad = (2 + \ln 4)\exp(-(u - 1)T) < \eta
\end{aligned}
$$
이다. (2)의 양쪽을 $s$로 나누고 $S/s$를 빼면, [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)에 의해 (3)의 절댓값은 $(\eta + \eta)/|s| = \varepsilon$보다 작다.

**4의 증명.** $x = \operatorname{Re} z > 0$이라 하자. $z \ne 0$이고 $\operatorname{Re}(1 + z) > 1$이다. (1)에 의해 $g_T$가 정해진다. 복소 지수함수의 덧셈 법칙의 (1)에 의해 $[0, T]$의 모든 $t$에서
$$
\begin{aligned}
&f(t)\exp(-zt) \\
&\quad = \psi(\exp(t))\exp(-(1 + z)t) \\
&\qquad - \exp(-zt)
\end{aligned}
$$
이므로, 성질 (1)과 기본정리의 (4)의 (i)에 의해
$$
\begin{aligned}
&g_T(z) \\
&\quad = \int_0^T \psi(\exp(t)) \\
&\qquad\qquad \cdot \exp(-(1 + z)t)\,dt \\
&\qquad - \frac{1}{z} + \frac{\exp(-zT)}{z}
\end{aligned}
$$
이다. $\varepsilon$을 양의 실수라 하자. (3)을 $s = 1 + z$와 $\varepsilon/2$에 써서 $K_2$를 얻고, 지수·로그·거듭제곱의 극한의 (6)에 의해 $K_3 < T$인 모든 $T$에서 $\exp(-xT)/|z| < \varepsilon/2$인 실수 $K_3$을 잡는다. $|\exp(-zT)| = \exp(-xT)$이므로, $K$를 $K_2$와 $K_3$ 가운데 작지 않은 쪽으로 두면 $0 < T$이고 $K < T$인 모든 실수 $T$에서 (4)의 절댓값은 삼각부등식에 의해 $\varepsilon/2 + \varepsilon/2 = \varepsilon$보다 작다.
:::

## 예시와 반례

:::example[T = ln 4, s = 1 에서 (2)]
$\exp(T) = 4$이고 $\Lambda(2) = \Lambda(4) = \ln 2$, $\Lambda(3) = \ln 3$입니다. $\psi(\exp(t))$는 $t < \ln 2$에서 $0$, $\ln 2 \le t < \ln 3$에서 $\ln 2$, $\ln 3 \le t < \ln 4$에서 $\ln 6$이고, $t = \ln 4$ 한 점에서 $\ln 12$입니다. $\int_\alpha^\beta \exp(-t)\,dt = \exp(-\alpha) - \exp(-\beta)$이므로 적분은
$$
\begin{aligned}
&(\ln 2)\Bigl(\frac{1}{2} - \frac{1}{3}\Bigr) + (\ln 6)\Bigl(\frac{1}{3} - \frac{1}{4}\Bigr) \\
&\quad = \frac{\ln 2}{4} + \frac{\ln 3}{12}
\end{aligned}
$$
입니다. (2)의 오른쪽은
$$
\begin{aligned}
&\frac{\ln 2}{2} + \frac{\ln 3}{3} + \frac{\ln 2}{4} - \frac{\ln 12}{4} \\
&\quad = \frac{\ln 2}{4} + \frac{\ln 3}{12}
\end{aligned}
$$
로 같습니다. 끝점에서만 갖는 값 $\ln 12$는 적분에 영향을 주지 않고, 오른쪽에서는 $n = 4$의 항 $\Lambda(4)\,4^{-1}$과 $\psi(4)\,4^{-1}$ 속의 $\Lambda(4)\,4^{-1}$이 지워집니다.
:::

:::counterexample[(3)에서 Re s > 1 을 빼면: s = 1]
$s = 1$이면 (2)에 의해 $T = \ln N$($N$은 $2$ 이상인 정수)까지의 적분은 $\sum_{n=1}^{N} \Lambda(n)\,n^{-1} - \psi(N)\,N^{-1}$입니다. $\Lambda(p) = \ln p$이고 $\Lambda$의 값은 $0$ 이상이므로 [[mertens-first-theorem|메르텐스의 제1 정리]]의 (4)에 의해 첫째 합은 $\ln N - 3$보다 크고, 둘째 항은 $2 + \ln 4$ 이하입니다. 그래서 적분은 $\ln N - 5 - \ln 4$보다 크고, $N$을 키우면 어떤 실수보다도 커집니다. $T$를 키울 때 적분이 다가가는 수가 없습니다.
:::

## 확인 질문

:::check[$0 < T < \ln 2$이면 (2)의 양쪽은 얼마인가?]
둘 다 $0$입니다. $[0, T]$의 모든 $t$에서 $\exp(t) < 2$이므로 $\psi(\exp(t)) = 0$입니다. 오른쪽의 합에는 $n = 1$의 항 $\Lambda(1) = 0$뿐이고 $\psi(\exp(T)) = 0$입니다. 이 범위에서 $f(t) = -1$이고, $\operatorname{Re} z > 0$이면 $g_T(z) = -\bigl(1 - \exp(-zT)\bigr)/z$입니다.
:::

:::check[$t$에서의 값이 $\psi(\exp(t))$인 함수가 연속이 아닌 $t$는? 그런데도 적분할 수 있는 까닭은?]
$n$이 소수의 거듭제곱일 때의 $t = \ln n$입니다. $t < \ln n$이면 $\exp(t) < n$이어서 $\psi(\exp(t)) \le \psi(n - 1) = \psi(n) - \Lambda(n)$이고 $\Lambda(n) > 0$이므로, 왼쪽에서 다가갈 때의 값들이 $\psi(n)$에서 $\Lambda(n)$ 이상 떨어져 있습니다. 그 밖의 $t$에서는 $t$ 근처(정의역 $[0, \infty)$ 안)에서 값이 바뀌지 않습니다. 증명은 연속을 쓰지 않습니다. 단조함수는 닫힌구간에서 적분가능하다는 것만 씁니다.
:::

:::check[(4)의 $K$를 $z$와 상관없이 고르는 것이 증명에서 나오는가?]
나오지 않습니다. 증명의 $K$는 $\exp(-xT)/|z| < \varepsilon/2$와 (3)의 조건에서 정해지고, $x = \operatorname{Re} z$가 $0$에 가까우면 $T$를 더 크게 해야 합니다. (4)는 $z$와 $\varepsilon$을 먼저 정하고 그다음 $K$를 고르는 진술입니다.
:::
