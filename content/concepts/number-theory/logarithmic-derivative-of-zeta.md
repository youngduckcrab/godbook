---
title: 제타 함수의 로그 도함수
title_en: Logarithmic Derivative of the Zeta Function
aliases: [폰 망골트 함수의 디리클레 급수, 제타 함수의 도함수를 제타 함수로 나눈 것, logarithmic derivative of the Riemann zeta function]
kind: theorem
field: number-theory
msc: ["11M06", "11A25"]
level: undergrad
summary: "실수부가 1 보다 큰 모든 s 에서 제타 함수의 도함수를 제타 함수로 나누고 부호를 바꾼 것은 폰 망골트 함수의 디리클레 급수의 합과 같다. 실수부는 코사인이 곱해진 실수 급수로 적히고, 절댓값은 s 의 실수부에서의 값 이하이다."
requires: [arithmetic-function, dirichlet-convolution, von-mangoldt-function, dirichlet-series, product-of-dirichlet-series, riemann-zeta-function, zeta-times-mobius-series, natural-logarithm, real-power, complex-number, complex-field, complex-power-of-a-positive-real, cosine-and-sine, complex-series, sum-of-a-series, prime-number]
proof: full
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "8절 Theorem 8.2 의 증명의 앞부분, 식 (8.3)과 그 다음 계산, pp.13–14; 5절 Lemma 5.1 의 식 (5.4), p.10, Lemma 5.5, p.11"
    checked: original
    note: "출처는 오일러 곱에 로그를 취한 log ζ(s) = −Σ_p log(1 − p^{−s}) 를 항별로 미분해 −ζ′(s)/ζ(s) = Σ_p (log p)p^{−s}/(1 − p^{−s}) = Σ_p (log p)/p^s + Σ_p (log p)/(p^s(p^s − 1)) 를 얻는다. 소수의 거듭제곱을 한꺼번에 모으면 (2)의 오른쪽이다. 출처는 폰 망골트 함수를 쓰지 않는다고 밝히고(p.2) 앞의 합 Φ(s) = Σ_p (log p)/p^s 를 쓴다. 이 항목은 log ζ 를 정하지 않고 디리클레 곱 Λ ∗ 𝟏 = ln 에서 (2)를 얻는다. 반례 '소수에서의 항만 더한 급수'의 급수가 출처의 Φ(s) 이다. Lemma 5.5 의 log |ζ(s)| = Σ c_n cos(t log n)/n^σ 는 (3)과 같은 꼴이고, 식 (5.4)의 c_n 에 ln n 을 곱하면 Λ(n) 이다."
  - ref: hol-light-prime-number-theorem
    loc: "'The logarithmic derivative of the zeta function' 부분, pnt.ml:856–1036"
    checked: original
    note: "출처도 로그의 급수를 항별로 미분하는 길로 −ζ′/ζ 를 소수에 걸친 급수로 쓴다. 제목의 말이 이 항목 이름의 근거이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
폰 망골트 함수 $\Lambda$와, 자연수 $n$에서 값이 $\ln n$인 산술함수 $\ln$은 [[von-mangoldt-function|폰 망골트 함수]]의 것이다. 디리클레 급수는 [[dirichlet-series|디리클레 급수]], 제타 함수 $\zeta$는 [[riemann-zeta-function|리만 제타 함수]]의 것이다. $\operatorname{Re}$는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 코사인은 [[cosine-and-sine|코사인과 사인]]의 것이다. $s$를 $1 < \operatorname{Re} s$인 복소수라 하자. [[zeta-times-mobius-series|제타 함수의 역수]]의 (2)에 의해 $\zeta(s) \ne 0$이므로 $\zeta'(s)/\zeta(s)$가 정해진다. 이것을 $\zeta$의 $s$에서의 **로그 도함수**(logarithmic derivative)라 한다. 이 이름은 $\zeta(s)$의 로그를 정한다는 뜻이 아니다. 다음이 성립한다.

1. (절대수렴) $1 < c$인 모든 실수 $c$에서 $\sum \Lambda(n)\,n^{-c}$이 수렴하고, $\Lambda$의 디리클레 급수는 $s$에서 절대수렴한다.
2. (**로그 도함수의 급수**)
   $$
   -\frac{\zeta'(s)}{\zeta(s)} = \sum_{n=1}^{\infty} \Lambda(n)\,n^{-s}
   $$
   이다.
3. (실수부) $u$, $t$가 실수이고 $s = u + it$이면, $n$번째 항이 $\Lambda(n)\,n^{-u} \cos(t \ln n)$인 실수열의 급수는 수렴하고
   $$
   \begin{aligned}
   &\operatorname{Re}\Bigl( -\frac{\zeta'(s)}{\zeta(s)} \Bigr) \\
   &\quad = \sum_{n=1}^{\infty} \Lambda(n)\,n^{-u} \cos(t \ln n)
   \end{aligned}
   $$
   이다.
4. (절댓값) $u = \operatorname{Re} s$이면 $-\zeta'(u)/\zeta(u)$는 양의 실수이고
   $$
   \Bigl| \frac{\zeta'(s)}{\zeta(s)} \Bigr| \le -\frac{\zeta'(u)}{\zeta(u)}
   $$
   이다.
:::

:::english
The von Mangoldt function $\Lambda$ and the arithmetic function $\ln$, whose value at a natural number $n$ is $\ln n$, are those of the entry on the von Mangoldt function. Dirichlet series and the zeta function $\zeta$ are those of their own entries. $\operatorname{Re}$ and the convention of writing a real number in place of a complex number are those of the entries on complex numbers, and the cosine is that of the entry on cosine and sine. Let $s$ be a complex number with $1 < \operatorname{Re} s$. By (2) of the entry on the reciprocal of the zeta function, $\zeta(s) \ne 0$, so $\zeta'(s)/\zeta(s)$ is defined. It is called the **logarithmic derivative** of $\zeta$ at $s$. The name does not mean that a logarithm of $\zeta(s)$ is being defined. The following hold.

1. (Absolute convergence) $\sum \Lambda(n)\,n^{-c}$ converges for every real $c$ with $1 < c$, and the Dirichlet series of $\Lambda$ converges absolutely at $s$.
2. (**Series for the logarithmic derivative**)
   $$
   -\frac{\zeta'(s)}{\zeta(s)} = \sum_{n=1}^{\infty} \Lambda(n)\,n^{-s}.
   $$
3. (Real part) If $u$, $t$ are real numbers and $s = u + it$, then the series of the real sequence whose $n$th term is $\Lambda(n)\,n^{-u} \cos(t \ln n)$ converges and
   $$
   \begin{aligned}
   &\operatorname{Re}\Bigl( -\frac{\zeta'(s)}{\zeta(s)} \Bigr) \\
   &\quad = \sum_{n=1}^{\infty} \Lambda(n)\,n^{-u} \cos(t \ln n).
   \end{aligned}
   $$
4. (Modulus) If $u = \operatorname{Re} s$, then $-\zeta'(u)/\zeta(u)$ is a positive real number and
   $$
   \Bigl| \frac{\zeta'(s)}{\zeta(s)} \Bigr| \le -\frac{\zeta'(u)}{\zeta(u)}.
   $$
:::

## 직관

$\ln n$은 $n$을 소수의 거듭제곱으로 나누어 적었을 때 나오는 $\ln p$들의 합입니다. 이것을 디리클레 곱으로 적은 것이 $\Lambda \ast \mathbf{1} = \ln$입니다. 디리클레 급수의 말로 옮기면 $\Lambda$의 급수의 합에 $\zeta(s)$를 곱한 것이 $\ln$의 급수의 합입니다. 그런데 $\zeta$를 항별로 미분하면 $n^{-s}$마다 $-\ln n$이 나오므로, $\ln$의 급수의 합은 $-\zeta'(s)$입니다. $\zeta(s)$로 나누면 (2)입니다.

왼쪽은 정칙함수 $\zeta$에 관한 것이고 오른쪽의 계수는 소수의 거듭제곱에서만 $0$이 아닙니다. 그래서 $\zeta$의 성질을 소수에 관한 말로 옮길 때 이 등식을 씁니다.

(3)에서 계수 $\Lambda(n)\,n^{-u}$은 $0$ 이상이고 $s$의 허수부 $t$는 코사인 안에만 들어갑니다. 같은 $u$에서 $t$를 바꾸어 얻은 급수들은 계수가 같으므로, 코사인 사이의 부등식이 있으면 항마다 $\Lambda(n)\,n^{-u}$을 곱해 더할 수 있습니다.

## 증명

"급수 (n)"은 [[dirichlet-series|디리클레 급수]]의, "망골트 (n)"은 [[von-mangoldt-function|폰 망골트 함수]]의 번호입니다.

:::idea
망골트 (2)의 $\Lambda \ast \mathbf{1} = \ln$에 [[product-of-dirichlet-series|디리클레 급수의 곱]]을 쓰고, $\ln$의 디리클레 급수의 합이 $-\zeta'(s)$이라는 것과 비교한다.
:::

:::proof
**1의 증명.** 망골트 (1)의 (ii)에 의해 모든 자연수 $n$에서 $0 \le \Lambda(n) \le \ln n$이므로 급수 (4)를 $g = \Lambda$로 쓴다.

**2의 증명.** $c = \operatorname{Re} s$로 두면 $1 < c$이고, (1)과 [[riemann-zeta-function|리만 제타 함수]]의 (1)에 의해 $\sum |\Lambda(n)|\,n^{-c}$과 $\sum |\mathbf{1}(n)|\,n^{-c}$이 수렴한다. [[product-of-dirichlet-series|디리클레 급수의 곱]]의 (2)를 $f = \Lambda$, $g = \mathbf{1}$로 쓰고 망골트 (2)의 $\Lambda \ast \mathbf{1} = \ln$을 쓰면
$$
\begin{aligned}
&\Bigl( \sum_{n=1}^{\infty} \Lambda(n)\,n^{-s} \Bigr)\,\zeta(s) \\
&\quad = \sum_{n=1}^{\infty} (\ln n)\,n^{-s} \\
&\quad = -\zeta'(s)
\end{aligned}
$$
이다. 마지막 등식은 [[riemann-zeta-function|리만 제타 함수]]의 (1)이다. $\zeta(s) \ne 0$이므로 양변을 $\zeta(s)$로 나눈다.

**3의 증명.** [[complex-power-of-a-positive-real]]의 (4)에 의해 $\operatorname{Re} n^{-s} = n^{-u} \cos(t \ln n)$이고 $\Lambda(n)$은 실수이므로, $\Lambda(n)\,n^{-s}$의 실수부는 $\Lambda(n)\,n^{-u} \cos(t \ln n)$이다. (1)에 의해 $\Lambda(n)\,n^{-s}$의 급수가 수렴하므로 [[complex-series]]의 (2)에 의해 실수부의 급수가 수렴하고 그 합은 (2)의 양변의 실수부이다.

**4의 증명.** (2)를 $\iota(u)$에서 쓰고 급수 (6)의 (i)을 쓰면 $-\zeta'(u)/\zeta(u) = \sum_{n=1}^{\infty} \Lambda(n)\,n^{-u}$이고 오른쪽은 실수이다. 모든 항이 $0$ 이상이고 둘째 항 $(\ln 2)\,2^{-u}$이 양수이므로, [[sum-of-a-series]]의 (4)의 (ii)에 의해 합은 양수이다. 급수 (1)을 $f = \Lambda$, $c = u$로 쓰면 (2)의 오른쪽의 절댓값은 $\sum_{n=1}^{\infty} \Lambda(n)\,n^{-u}$ 이하이다. $\blacksquare$
:::

## 예시와 반례

:::example[$s = 2$에서 처음 몇 항]
$n \le 9$에서 $\Lambda(n) \ne 0$인 $n$은 $2, 3, 4, 5, 7, 8, 9$입니다. 거기까지의 합은
$$
\begin{aligned}
&\tfrac{\ln 2}{4} + \tfrac{\ln 3}{9} + \tfrac{\ln 2}{16} + \tfrac{\ln 5}{25} \\
&\quad + \tfrac{\ln 7}{49} + \tfrac{\ln 2}{64} + \tfrac{\ln 3}{81} \\
&\quad = 0.4671\ldots
\end{aligned}
$$
입니다. $\zeta'(2) = -0.9375\ldots$, $\zeta(2) = 1.6449\ldots$이므로 $-\zeta'(2)/\zeta(2) = 0.5699\ldots$이고, $100$번째 항까지의 부분합은 $0.5595\ldots$입니다.
:::

:::counterexample[소수에서의 항만 더한 급수]
$n$이 소수이면 $g(n) = \ln n$, 아니면 $g(n) = 0$으로 정한 산술함수 $g$의 디리클레 급수를 생각합시다. $0 \le g(n) \le \Lambda(n)$이고 $g(4) = 0 < \ln 2 = \Lambda(4)$이므로, $s = 2$에서 두 합의 차는 $(\ln 2)/16$ 이상입니다. 계산하면 $g$ 쪽의 합은 $0.4930\ldots$, $\Lambda$ 쪽의 합은 $0.5699\ldots$입니다. (2)에서 $\Lambda$를 $g$로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[$n = 1$인 항은 (2)와 그 증명에서 어떻게 되는가?]
$\Lambda(1) = 0$이고 $\ln 1 = 0$이므로 $\Lambda$의 급수에서도 $\ln$의 급수에서도 첫 항은 $0$입니다. $\zeta(s)$의 첫 항 $1$은 $s$에 상관없는 상수라 미분하면 사라지는 것과 맞습니다.
:::

:::check[(3)에서 $t = 0$이면 무엇이 되는가?]
$\cos 0 = 1$이므로 $-\zeta'(u)/\zeta(u) = \sum_{n=1}^{\infty} \Lambda(n)\,n^{-u}$입니다. (4)의 첫 문장의 증명에 나오는 식입니다. $t \ne 0$이면 코사인이 음수인 $n$이 있을 수 있어 실수부가 이 값보다 작아질 수 있습니다.
:::
