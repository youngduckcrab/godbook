---
title: 복소 지수함수의 직교성
title_en: Orthogonality of Complex Exponentials
aliases: [exp(inx) 의 직교 관계, 삼각다항식의 계수 되찾기, 삼각다항식의 계수의 유일성, 코사인과 사인의 직교 관계, orthogonality of complex exponentials, orthogonality relations, uniqueness of coefficients of a trigonometric polynomial]
kind: theorem
field: harmonic-analysis
msc: ["42A05"]
level: undergrad
summary: "정수 m, n 에 대하여 (1/2π)∫_{−π}^{π} exp(imx) 와 exp(inx) 의 켤레의 곱의 적분은 m = n 이면 1, 아니면 0 이다. 그래서 삼각다항식의 계수는 (1/2π)∫ p(x)exp(−imx)dx 로 되찾아지고 하나로 정해지며, 두 삼각다항식의 곱의 적분은 계수의 합으로 계산된다. 실숫값인 것은 정확히 c_{−n} 이 c_n 의 켤레일 때이고, 코사인과 사인도 서로 직교한다."
requires: [interval, real-number-arithmetic, finite-sum-of-reals, antiderivative-and-integral-of-power, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-finite-sum, addition-law-of-complex-exponential, cosine-and-sine, periodicity-of-trigonometric-functions, integral-of-complex-valued-function, properties-of-integral-of-complex-valued-function, fundamental-theorem-for-complex-valued-functions, periodic-function, integral-of-periodic-function, complex-valued-products-and-integration-by-parts, symmetric-finite-sum, trigonometric-polynomial]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.1소절 Trigonometric polynomials, Proposition 11.8.1, Proposition 11.8.2 (pp.192–193)"
    checked: original
    note: "출처는 e^{inx} 의 원시함수가 e^{inx}/(in) 이라는 것으로 ∫_{−π}^{π} e^{inx} dx 가 n = 0 이면 2π, 아니면 0 이라 적고(p.192), f(x) = Σ_{n=−N}^{N} c_n e^{inx} 에 대하여 m = −N, …, N 에서 (1/2π)∫_{−π}^{π} f(x)e^{−imx} dx = c_m 을 계산한 뒤 |m| > N 이면 그 적분이 0 이라고 적는다(p.193). (1), (2)가 이것이다. Proposition 11.8.1(p.193)은 삼각다항식이 실숫값인 것이 정확히 c_{−m} 이 c_m 의 켤레일 때라는 것이고, 출처는 한 방향을 계수의 적분 식으로, 다른 방향을 c_{−m}e^{−imx} + c_m e^{imx} 가 실수라는 짝짓기로 증명한다. (5)는 같은 진술이고 증명은 (4)의 유일성과 켤레의 계수로 한다. Proposition 11.8.2(p.193)는 [−π, π] 의 모든 x 에서 Σ c_n e^{inx} = 0 이면 모든 c_n 이 0 이라는 것이고, 출처는 'follows immediately from the integral formula' 라고 증명한다. (4)의 (i)이 이것이다."
  - ref: lebl-diffyqs
    loc: "4.1.3소절 Orthogonality of eigenfunctions, Theorem 4.1.1 (pp.193–194); 4.2.3소절 The trigonometric series (pp.200–201)"
    checked: original
    note: "출처는 고윳값 문제의 서로 다른 고윳값에 대한 고유함수가 직교한다는 Theorem 4.1.1(p.193)을 증명하고, 그것으로 m ≠ n 인 양의 정수에서 ∫_{−π}^{π} sin(mt)sin(nt) dt = 0, ∫_{−π}^{π} cos(mt)cos(nt) dt = 0, ∫_{−π}^{π} sin(nt) dt = ∫_{−π}^{π} cos(nt) dt = 0, 모든 m, n 에서 ∫_{−π}^{π} cos(mt)sin(nt) dt = 0 을 적는다(p.194). 4.2.3소절(p.200)은 n = 1, 2, 3, … 에서 ∫_{−π}^{π} cos(nt)cos(nt) dt = ∫_{−π}^{π} sin(nt)sin(nt) dt = π 와 ∫_{−π}^{π} 1 dt = 2π 를 'by elementary calculus' 로 적고, p.201 에서 a_n = (1/π)∫_{−π}^{π} f(t)cos(nt) dt, b_n = (1/π)∫_{−π}^{π} f(t)sin(nt) dt, a₀ = (1/π)∫_{−π}^{π} f(t) dt 를 적는다. (6)은 이 적분들을 (3)으로 증명하고, 그 (ii)는 삼각다항식에 대해 이 계수 식을 진술한다. 확인 질문 '$\\int_{-\\pi}^{\\pi} (\\cos(3x))^2\\,dx$와 $\\int_{-\\pi}^{\\pi} \\cos(3x)\\cos(5x)\\,dx$는?' 은 p.200 의 식과 p.194 의 식에서 n = 3 과 (m, n) = (3, 5) 로 둔 것이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 출처 메모와 수치를 표본 확인했다."
added: 2026-12-03
---

:::statement
복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 복소 지수함수 $\exp$는 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]], 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이다. 양쪽 유한 합은 [[symmetric-finite-sum|양쪽 유한 합]], 삼각다항식, 그것을 나타내는 계수, 정수 $n$과 실수 $x$에 대한 $inx$는 [[trigonometric-polynomial|삼각다항식]]의 것이다. 복소수값 함수의 적분은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이고, $\int_{-\pi}^{\pi} g(x)\,dx$는 $x$에서의 값이 $g(x)$인 함수의 적분이다. 삼각다항식 $p$가 **실숫값**이라는 것은 모든 실수 $x$에서 $p(x)$가 실수인 복소수([[complex-field]]의 (3))라는 것이다.

다음이 성립한다.

1. (직교 관계) $m$, $n$이 정수이면 모든 실수 $x$에서 $\exp(imx)\,\overline{\exp(inx)} = \exp(i(m - n)x)$이고, $x$에서의 값이 이것인 함수 $\mathbb{R} \to \mathbb{C}$는 모든 닫힌구간에서 적분가능하며
   $$
   \begin{aligned}
   &\frac{1}{2\pi} \int_{-\pi}^{\pi} \exp(imx)\,\overline{\exp(inx)}\,dx \\
   &\quad = \begin{cases} 1 & (m = n), \\ 0 & (m \ne n) \end{cases}
   \end{aligned}
   $$
   이다. 곧 정수 $k$에 대하여 $\int_{-\pi}^{\pi} \exp(ikx)\,dx$는 $k = 0$이면 $2\pi$이고 $k \ne 0$이면 $0$이다. 모든 실수 $a$에서 $\int_{-\pi}^{\pi}$를 $\int_a^{a + 2\pi}$로 바꾸어도 같다.
2. (계수 되찾기) $p$가 $c_{-N}, \dots, c_N$이 나타내는 차수가 $N$ 이하인 삼각다항식이고 $m$이 정수이면, $x$에서의 값이 $p(x)\exp(-imx)$인 함수는 모든 닫힌구간에서 적분가능하고
   $$
   \begin{aligned}
   &\frac{1}{2\pi} \int_{-\pi}^{\pi} p(x) \exp(-imx)\,dx \\
   &\quad = \begin{cases} c_m & (|m| \le N), \\ 0 & (|m| > N) \end{cases}
   \end{aligned}
   $$
   이다. 여기서 $\exp(-imx) = \overline{\exp(imx)}$이다. 특히 $\frac{1}{2\pi} \int_{-\pi}^{\pi} p(x)\,dx = c_0$이다.
3. (곱의 적분) $p$, $q$가 각각 $c_{-N}, \dots, c_N$과 $d_{-N}, \dots, d_N$이 나타내는 차수가 $N$ 이하인 삼각다항식이면
   $$
   \begin{aligned}
   &\frac{1}{2\pi} \int_{-\pi}^{\pi} p(x)\,\overline{q(x)}\,dx \\
   &\quad = \sum_{n=-N}^{N} c_n \overline{d_n}
   \end{aligned}
   $$
   이다. 특히 $x$에서의 값이 $|p(x)|^2$인 실함수에 대하여
   $$
   \frac{1}{2\pi} \int_{-\pi}^{\pi} |p(x)|^2\,dx = \sum_{n=-N}^{N} |c_n|^2
   $$
   이다(양변 모두 실수이다).
4. (계수가 하나로 정해진다)
   - (i) 복소수 $c_{-N}, \dots, c_N$에 대하여 $[-\pi, \pi]$의 모든 $x$에서 $\sum_{n=-N}^{N} c_n \exp(inx) = 0$이면 모든 $n$에서 $c_n = 0$이다.
   - (ii) $c_{-N}, \dots, c_N$과 $d_{-M}, \dots, d_M$이 같은 삼각다항식 $p$를 나타내고 $N \le M$이면, $|n| \le N$에서 $c_n = d_n$이고 $N < |n| \le M$에서 $d_n = 0$이다. 그래서 정수 $n$마다, $p$를 나타내는 계수의 $n$번째 것(나타내는 계수의 범위 밖이면 $0$)은 나타내는 계수를 어떻게 잡든 같다. 이것을 $p$의 **$n$번째 계수**라 하며, 그 값은 (2)의 적분이다.
   - (iii) 두 삼각다항식이 $[-\pi, \pi]$의 모든 점에서 값이 같으면 두 함수는 같다.
5. (실숫값) $p$가 $c_{-N}, \dots, c_N$이 나타내는 차수가 $N$ 이하인 삼각다항식이면, $p$가 실숫값인 것은 정확히 $-N \le n \le N$인 모든 $n$에서 $c_{-n} = \overline{c_n}$일 때이다. 그때 $c_0$은 실수인 복소수이고, $1 \le n \le N$에서 $a_n = 2\operatorname{Re} c_n$, $b_n = -2\operatorname{Im} c_n$, $a_0 = 2c_0$이라 하면 $x$에서의 값이 $a_0/2 + \sum_{n=1}^{N} (a_n\cos(nx) + b_n\sin(nx))$인 실함수 $u$에 대하여 $p = \iota \circ u$이다.
6. (코사인과 사인의 직교 관계)
   - (i) 양의 정수 $m$, $n$에 대하여
     $$
     \begin{aligned}
     &\int_{-\pi}^{\pi} \cos(mx)\cos(nx)\,dx \\
     &\quad = \begin{cases} \pi & (m = n), \\ 0 & (m \ne n), \end{cases} \\
     &\int_{-\pi}^{\pi} \sin(mx)\sin(nx)\,dx \\
     &\quad = \begin{cases} \pi & (m = n), \\ 0 & (m \ne n) \end{cases}
     \end{aligned}
     $$
     이고, $0$ 이상인 정수 $m$, $n$에 대하여 $\int_{-\pi}^{\pi} \cos(mx)\sin(nx)\,dx = 0$이다. 양의 정수 $n$에 대하여 $\int_{-\pi}^{\pi} \cos(nx)\,dx = \int_{-\pi}^{\pi} \sin(nx)\,dx = 0$이고, $\int_{-\pi}^{\pi} 1\,dx = 2\pi$이다. 이 적분들은 실함수의 적분이다.
   - (ii) $a_0, \dots, a_N$, $b_1, \dots, b_N$이 복소수이고 $p$가 $x$에서의 값이 $a_0/2 + \sum_{n=1}^{N} (a_n\cos(nx) + b_n\sin(nx))$인 삼각다항식([[trigonometric-polynomial|삼각다항식]]의 (4)의 (ii))이면, $0 \le n \le N$에서
     $$
     a_n = \frac{1}{\pi} \int_{-\pi}^{\pi} p(x) \cos(nx) dx
     $$
     이고 $1 \le n \le N$에서
     $$
     b_n = \frac{1}{\pi} \int_{-\pi}^{\pi} p(x) \sin(nx) dx
     $$
     이다.
:::

:::english
Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$, and $i$ are those of the entry on complex numbers; the operations of the field $\mathbb{C}$, the function $\iota$, and the convention for writing real numbers in place of complex numbers are those of the entry on the complex field; conjugates and moduli are those of the corresponding entries. The complex exponential $\exp$ is that of the entry on the addition law of the complex exponential, and cosine and sine are those of the entry on cosine and sine. Symmetric finite sums are those of the entry on symmetric finite sums, and trigonometric polynomials, the coefficients representing them, and $inx$ for an integer $n$ and a real number $x$ are those of the entry on trigonometric polynomials. Integrals of complex-valued functions are those of the entry on the integral of a complex-valued function, and $\int_{-\pi}^{\pi} g(x)\,dx$ is the integral of the function whose value at $x$ is $g(x)$. A trigonometric polynomial $p$ is **real-valued** if $p(x)$ is a real complex number (item (3) of the entry on the complex field) for every real number $x$.

The following hold.

1. (Orthogonality relations) If $m$, $n$ are integers, then $\exp(imx)\,\overline{\exp(inx)} = \exp(i(m - n)x)$ for every real number $x$, the function $\mathbb{R} \to \mathbb{C}$ with this value at $x$ is integrable on every closed interval, and
   $$
   \begin{aligned}
   &\frac{1}{2\pi} \int_{-\pi}^{\pi} \exp(imx)\,\overline{\exp(inx)}\,dx \\
   &\quad = \begin{cases} 1 & (m = n), \\ 0 & (m \ne n). \end{cases}
   \end{aligned}
   $$
   That is, for an integer $k$, $\int_{-\pi}^{\pi} \exp(ikx)\,dx$ is $2\pi$ if $k = 0$ and $0$ if $k \ne 0$. The same holds with $\int_{-\pi}^{\pi}$ replaced by $\int_a^{a + 2\pi}$ for every real number $a$.
2. (Recovering the coefficients) If $p$ is the trigonometric polynomial of degree at most $N$ represented by $c_{-N}, \dots, c_N$ and $m$ is an integer, then the function whose value at $x$ is $p(x)\exp(-imx)$ is integrable on every closed interval and
   $$
   \begin{aligned}
   &\frac{1}{2\pi} \int_{-\pi}^{\pi} p(x) \exp(-imx)\,dx \\
   &\quad = \begin{cases} c_m & (|m| \le N), \\ 0 & (|m| > N). \end{cases}
   \end{aligned}
   $$
   Here $\exp(-imx) = \overline{\exp(imx)}$. In particular $\frac{1}{2\pi} \int_{-\pi}^{\pi} p(x)\,dx = c_0$.
3. (Integrals of products) If $p$, $q$ are the trigonometric polynomials of degree at most $N$ represented by $c_{-N}, \dots, c_N$ and $d_{-N}, \dots, d_N$ respectively, then
   $$
   \begin{aligned}
   &\frac{1}{2\pi} \int_{-\pi}^{\pi} p(x)\,\overline{q(x)}\,dx \\
   &\quad = \sum_{n=-N}^{N} c_n \overline{d_n}.
   \end{aligned}
   $$
   In particular, for the real-valued function whose value at $x$ is $|p(x)|^2$,
   $$
   \frac{1}{2\pi} \int_{-\pi}^{\pi} |p(x)|^2\,dx = \sum_{n=-N}^{N} |c_n|^2
   $$
   (both sides are real numbers).
4. (The coefficients are uniquely determined)
   - (i) If complex numbers $c_{-N}, \dots, c_N$ satisfy $\sum_{n=-N}^{N} c_n \exp(inx) = 0$ for every $x$ in $[-\pi, \pi]$, then $c_n = 0$ for every $n$.
   - (ii) If $c_{-N}, \dots, c_N$ and $d_{-M}, \dots, d_M$ represent the same trigonometric polynomial $p$ and $N \le M$, then $c_n = d_n$ for $|n| \le N$ and $d_n = 0$ for $N < |n| \le M$. Hence for each integer $n$, the $n$th of the coefficients representing $p$ ($0$ if $n$ is outside their range) is the same however the representing coefficients are chosen. It is called the **$n$th coefficient** of $p$, and its value is the integral of (2).
   - (iii) If two trigonometric polynomials have the same value at every point of $[-\pi, \pi]$, then the two functions are equal.
5. (Real-valuedness) If $p$ is the trigonometric polynomial of degree at most $N$ represented by $c_{-N}, \dots, c_N$, then $p$ is real-valued exactly when $c_{-n} = \overline{c_n}$ for every $n$ with $-N \le n \le N$. In that case $c_0$ is a real complex number, and if $a_n = 2\operatorname{Re} c_n$, $b_n = -2\operatorname{Im} c_n$ for $1 \le n \le N$ and $a_0 = 2c_0$, then $p = \iota \circ u$ for the real-valued function $u$ whose value at $x$ is $a_0/2 + \sum_{n=1}^{N} (a_n\cos(nx) + b_n\sin(nx))$.
6. (Orthogonality of cosines and sines)
   - (i) For positive integers $m$, $n$,
     $$
     \begin{aligned}
     &\int_{-\pi}^{\pi} \cos(mx)\cos(nx)\,dx \\
     &\quad = \begin{cases} \pi & (m = n), \\ 0 & (m \ne n), \end{cases} \\
     &\int_{-\pi}^{\pi} \sin(mx)\sin(nx)\,dx \\
     &\quad = \begin{cases} \pi & (m = n), \\ 0 & (m \ne n), \end{cases}
     \end{aligned}
     $$
     and for integers $m$, $n \ge 0$, $\int_{-\pi}^{\pi} \cos(mx)\sin(nx)\,dx = 0$. For a positive integer $n$, $\int_{-\pi}^{\pi} \cos(nx)\,dx = \int_{-\pi}^{\pi} \sin(nx)\,dx = 0$, and $\int_{-\pi}^{\pi} 1\,dx = 2\pi$. These are integrals of real-valued functions.
   - (ii) If $a_0, \dots, a_N$, $b_1, \dots, b_N$ are complex numbers and $p$ is the trigonometric polynomial whose value at $x$ is $a_0/2 + \sum_{n=1}^{N} (a_n\cos(nx) + b_n\sin(nx))$ (item (4)(ii) of the entry on trigonometric polynomials), then for $0 \le n \le N$
     $$
     a_n = \frac{1}{\pi} \int_{-\pi}^{\pi} p(x) \cos(nx) dx
     $$
     and for $1 \le n \le N$
     $$
     b_n = \frac{1}{\pi} \int_{-\pi}^{\pi} p(x) \sin(nx) dx.
     $$
:::

## 직관

$\exp(imx)$에 $\exp(inx)$의 켤레를 곱하면 $\exp(i(m - n)x)$이고, 이것은 $m \ne n$이면 한 주기 동안 단위원을 $|m - n|$바퀴 도는 점입니다. 한 바퀴를 고르게 돌면 평균이 원의 중심 $0$이므로 적분이 $0$이 됩니다. $m = n$이면 값이 늘 $1$이므로 평균이 $1$입니다. 이것이 (1)이고, 유클리드 공간에서 표준기저의 두 벡터의 내적이 같으면 $1$, 다르면 $0$인 것과 같은 모양이라 "직교"라고 부릅니다.

(2)는 이 직교 관계로 계수를 하나씩 골라내는 것입니다. $p(x)\exp(-imx)$를 적분하면 $p$의 항 가운데 $c_m\exp(imx)$만 살아남고 나머지 항은 (1)에 의해 $0$이 됩니다. $|m| > N$이면 살아남는 항이 없어 $0$입니다. 계수가 적분으로 정해지므로, 같은 함수를 나타내는 두 계수의 목록은 (차수를 늘려 맞추면) 같을 수밖에 없습니다. 이것이 (4)입니다. 앞의 항목에서는 "나타내는 계수 하나"를 정해 두고 말했지만, 이제부터는 "$p$의 $n$번째 계수"라고 말해도 됩니다.

(5)의 실숫값 판정은 켤레의 계수가 $\overline{c_{-n}}$이라는 것([[trigonometric-polynomial|삼각다항식]]의 (3))과 (4)를 합친 것입니다. 실숫값이면 $p$와 $\overline{p}$가 같은 함수이므로 계수가 같고, 거꾸로 계수가 같으면 같은 함수입니다. $N = 0$이면 판정은 "$c_0$이 실수"라는 것입니다.

(6)은 같은 사실을 코사인과 사인으로 옮긴 것입니다. $\cos(nx)$와 $\sin(nx)$는 각각 $\exp(\pm inx)$ 둘의 일차결합이므로 (3)의 합이 두 항으로 줄고, 같은 $n$의 코사인과 사인은 그 두 항이 서로 지워져 직교합니다. $n \ge 1$에서 $\cos(nx)$, $\sin(nx)$의 자기 자신과의 적분이 $2\pi$가 아니라 $\pi$인 것은 이들을 나타내는 계수의 절댓값이 $1/2$이기 때문입니다($1/4 + 1/4 = 1/2$). $n = 0$이면 $\cos 0 = 1$이고 그 적분은 $2\pi$입니다.

## 증명

:::idea
(1)은 복소수값 함수의 미적분학의 기본정리로 $\exp(ikx)$를 직접 적분한다. (2)는 $p(x)\exp(-imx)$를 양쪽 유한 합으로 펼쳐 항마다 (1)을 쓰고, (3)은 $\overline{q}$를 펼쳐 항마다 (2)를 쓴다. (4)와 (5)는 (2)가 계수를 함수의 값으로 나타낸다는 데서 나오고, (6)은 코사인과 사인을 나타내는 계수를 (3)에 넣는다.
:::

:::hint
(1)에서 $k \ne 0$이면 $\exp(ik\pi)$와 $\exp(-ik\pi)$가 같다는 것을 $\exp$의 주기 $2\pi i$로 보입니다. (3)에서 $p$의 계수를 펼치지 말고 $q$의 계수만 펼치면 이중합이 생기지 않습니다.
:::

:::proof
"덧셈 법칙 (n)"은 [[addition-law-of-complex-exponential]], "양쪽 합 (n)"은 [[symmetric-finite-sum]], "삼각 (n)"은 [[trigonometric-polynomial]], "적분 성질 (n)"은 [[properties-of-integral-of-complex-valued-function]], "복소 적분 (n)"은 [[integral-of-complex-valued-function]]의 번호이다.

**1의 증명.** 덧셈 법칙 (5)에 의해 $\overline{\exp(i\,\iota(nx))} = \exp(-i\,\iota(nx))$이고, 덧셈 법칙 (1)과 [[complex-field]]의 (2)에 의해
$$
\begin{aligned}
&\exp(imx) \exp(-inx) \\
&\quad = \exp\bigl(i\,\iota(mx - nx)\bigr) \\
&\quad = \exp(i(m - n)x)
\end{aligned}
$$
이다. $k = m - n$으로 두자. 이 함수는 삼각 (2)의 (i)에 의해 삼각다항식이므로 삼각 (5)에 의해 $2\pi$-주기이고 모든 닫힌구간에서 적분가능하다.

$k \ne 0$이면 $\iota(k) \ne 0$이므로 $i\,\iota(k) \ne 0$이고, [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분학의 기본정리]]의 (4)의 (i)에 의해
$$
\begin{aligned}
&\int_{-\pi}^{\pi} \exp(ikx)\,dx \\
&\quad = \frac{\exp(ik\pi) - \exp(-ik\pi)}{ik}
\end{aligned}
$$
이다. $-k\pi + 2\pi k = k\pi$이므로 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 $\exp(ik\pi) = \exp(i(-k\pi + 2\pi k)) = \exp(-ik\pi)$이고, 분자가 $0$이므로 적분은 $0$이다. $k = 0$이면 모든 $x$에서 $\exp(i\,\iota(0)\,\iota(x)) = \exp(0) = 1$(덧셈 법칙 (3))이므로 이 함수는 값이 $1$인 상수함수, 곧 실함수 $1$을 $\iota$로 옮긴 것이다. 복소 적분 (2)와 [[antiderivative-and-integral-of-power]]의 (3)에 의해 그 적분은 $\iota(\pi - (-\pi)) = 2\pi$이다. $2\pi$로 나누면 진술의 식이다. 함수가 $2\pi$-주기이고 $[-\pi, \pi]$에서 적분가능하므로, [[integral-of-periodic-function|주기함수의 적분]]의 (1)에 의해 모든 실수 $a$에서 $\int_a^{a + 2\pi}$도 같다.

**2의 증명.** $x$를 고정하자. 양쪽 합 (3)에 의해
$$
\begin{aligned}
&p(x)\exp(-imx) \\
&\quad = \sum_{n=-N}^{N} c_n \exp(inx)\exp(-imx)
\end{aligned}
$$
이고, (1)의 첫 등식에 의해 $n$번째 항은 $c_n\exp(i(n - m)x)$이다. $g_n(x) = c_n\exp(i(n - m)x)$로 정한 함수 $g_n : \mathbb{R} \to \mathbb{C}$는 (1)과 적분 성질 (1)에 의해 모든 닫힌구간에서 적분가능하고
$$
\int_{-\pi}^{\pi} g_n = c_n \int_{-\pi}^{\pi} \exp(i(n - m)x)\,dx
$$
이며, 이것은 (1)에 의해 $n = m$이면 $2\pi c_m$, $n \ne m$이면 $0$이다. 양쪽 합 (11)의 (ii)에 의해 $p(x)\exp(-imx)$의 함수는 모든 닫힌구간에서 적분가능하고 $\int_{-\pi}^{\pi} p(x)\exp(-imx)\,dx = \sum_{n=-N}^{N} \int_{-\pi}^{\pi} g_n$이다. $|m| \le N$이면 $n \ne m$인 항이 모두 $0$이므로 삼각 (1)의 (i)에 의해 이 합은 $2\pi c_m$이다. $|m| > N$이면 모든 항이 $0$이므로 양쪽 합 (3)의 상수의 합에 의해 $0$이다. $2\pi$로 나누면 진술의 식이다. $\exp(-imx) = \overline{\exp(imx)}$는 덧셈 법칙 (5)이고, $m = 0$이면 $\exp(-i\,\iota(0)\,\iota(x)) = 1$이므로 마지막 문장이 나온다.

**3의 증명.** 삼각 (3)의 켤레의 식, 곧 양쪽 합 (2)와 덧셈 법칙 (5)에 의해 $\overline{q(x)} = \sum_{k=-N}^{N} \overline{d_k}\exp(-ikx)$이다. 양쪽 합 (3)에 의해
$$
p(x)\,\overline{q(x)} = \sum_{k=-N}^{N} \overline{d_k}\, p(x)\exp(-ikx)
$$
이다. (2)와 적분 성질 (1)에 의해 $x$에서의 값이 $\overline{d_k}\,p(x)\exp(-ikx)$인 함수는 $[-\pi, \pi]$에서 적분가능하고 그 적분은 $|k| \le N$이므로 $\overline{d_k} \cdot 2\pi c_k$이다. 양쪽 합 (11)의 (ii)와 (3)에 의해
$$
\int_{-\pi}^{\pi} p(x)\,\overline{q(x)}\,dx = 2\pi \sum_{k=-N}^{N} c_k \overline{d_k}
$$
이고, $2\pi$로 나누면 첫 식이다.

$q = p$로 두자. [[modulus-of-complex-number]]의 (2)에 의해 모든 $x$에서 $p(x)\overline{p(x)} = \iota(|p(x)|^2)$이고 $c_k\overline{c_k} = \iota(|c_k|^2)$이다. [[complex-valued-products-and-integration-by-parts|복소수값 함수의 곱과 부분적분]]의 (4)의 (i)과 (2)에 의해 $|p(x)|^2$의 실함수는 $[-\pi, \pi]$에서 적분가능하고 $\int_{-\pi}^{\pi} p\overline{p} = \iota\bigl(\int_{-\pi}^{\pi} |p(x)|^2\,dx\bigr)$이다. 양쪽 합 (2)에 의해 $\sum_k \iota(|c_k|^2) = \iota\bigl(\sum_k |c_k|^2\bigr)$이므로, 첫 식에서 $\iota\bigl(\frac{1}{2\pi}\int_{-\pi}^{\pi} |p(x)|^2\,dx\bigr) = \iota\bigl(\sum_k |c_k|^2\bigr)$이고 [[complex-field]]의 (2)에 의해 $\iota$는 단사이므로 둘째 식이 나온다.

**4의 증명.** (i) $p$를 $c_{-N}, \dots, c_N$이 나타내는 삼각다항식이라 하자. $[-\pi, \pi]$에서 $p(x)\exp(-imx) = 0$이므로, (2)의 적분은 $[-\pi, \pi]$ 위의 영함수의 적분이고 적분 성질 (1)을 $w = 0$에 쓰면 $0$이다. (2)에 의해 $|m| \le N$인 모든 $m$에서 $c_m = 0$이다.

(ii) 삼각 (1)의 (ii)에 의해 $N < |n| \le M$에서 $c_n = 0$으로 둔 $c_{-M}, \dots, c_M$도 $p$를 나타낸다. $|m| \le M$인 $m$마다 (2)를 두 계수에 쓰면 왼쪽은 같은 적분이므로 $c_m = d_m$이다. 따라서 $|n| \le N$에서 $c_n = d_n$이고 $N < |n| \le M$에서 $d_n = 0$이다. 두 계수의 목록을 같은 길이로 늘리면 범위 밖의 $n$번째 것은 둘 다 $0$이므로, $n$번째 것은 목록에 따르지 않는다. 그 값이 (2)의 적분이라는 것은 (2) 자신이다.

(iii) 두 삼각다항식 $p$, $q$를 삼각 (1)의 (ii)로 같은 $N$에 대해 나타내면, 삼각 (3)에 의해 $p - q$는 계수 $c_n - d_n$이 나타내는 삼각다항식이고 $[-\pi, \pi]$에서 값이 $0$이다. (i)에 의해 모든 $n$에서 $c_n = d_n$이므로, 양쪽 합 (1)의 둘째 문장에 의해 모든 실수 $x$에서 $p(x) = q(x)$이다.

**5의 증명.** [[complex-conjugate]]의 (4)에 의해 $p$가 실숫값인 것은 정확히 모든 $x$에서 $\overline{p(x)} = p(x)$일 때, 곧 $\overline{p} = p$일 때이다. 삼각 (3)에 의해 $\overline{p}$는 $\overline{c_{-n}}$이 나타내는 삼각다항식이다. $\overline{p} = p$이면 (4)의 (ii)에 의해 모든 $n$에서 $\overline{c_{-n}} = c_n$이고, 양변의 켤레를 취하면 [[complex-conjugate]]의 (1)에 의해 $c_{-n} = \overline{c_n}$이다. 거꾸로 모든 $n$에서 $c_{-n} = \overline{c_n}$이면 $\overline{c_{-n}} = c_n$이므로 $\overline{p}$와 $p$는 같은 계수가 나타내고, 양쪽 합 (1)의 둘째 문장에 의해 $\overline{p} = p$이다.

그때 $n = 0$에서 $c_0 = \overline{c_0}$이므로 [[complex-conjugate]]의 (4)에 의해 $c_0$은 실수인 복소수이다. 삼각 (4)의 (i)과 (ii)의 둘째 문장에 의해 $p$는 $a_0 = 2c_0$, $a_n = c_n + c_{-n}$, $b_n = i(c_n - c_{-n})$으로 쓴 코사인과 사인의 꼴이고, [[complex-conjugate]]의 (3)에 의해 $a_n = c_n + \overline{c_n} = 2\operatorname{Re} c_n$, $b_n = i(c_n - \overline{c_n}) = i \cdot 2(\operatorname{Im} c_n)i = -2\operatorname{Im} c_n$이다. 이것들은 실수이므로 삼각 (4)의 (iii)에 의해 $p = \iota \circ u$이다.

**6의 증명.** (i) 정수 $k \ge 1$에 대하여 삼각 (2)의 (ii)에 의해 $\cos(kx)$의 함수(를 $\iota$로 옮긴 것)는 $\pm k$번째가 $1/2$이고 나머지가 $0$인 계수가, $\sin(kx)$의 함수는 $k$번째가 $-i/2$, $-k$번째가 $i/2$이고 나머지가 $0$인 계수가 나타낸다. 이 계수들은 실수 $\cos(kx)$, $\sin(kx)$를 나타내므로, [[complex-conjugate]]의 (4)에 의해 이 함수의 켤레는 자기 자신이다. 따라서 실함수 $u$, $v$가 이런 코사인이나 사인이면 $\iota(u(x))\,\overline{\iota(v(x))} = \iota(u(x)v(x))$이고, 복소 적분 (2)에 의해
$$
\begin{aligned}
&\iota\Bigl(\int_{-\pi}^{\pi} u(x)v(x)\,dx\Bigr) \\
&\quad = 2\pi \cdot \frac{1}{2\pi}\int_{-\pi}^{\pi} \iota(u(x))\,\overline{\iota(v(x))}\,dx
\end{aligned}
$$
이다. 오른쪽은 (3)에 의해 $2\pi\sum_n c_n\overline{d_n}$이다(삼각 (1)의 (ii)로 $N = \max(m, n)$에 맞춘다). 이 합의 항은 $c_n$과 $d_n$이 둘 다 $0$이 아닌 $n$에서만 $0$이 아니다.

- $\cos(mx)\cos(nx)$: $m \ne n$이면 $\pm m$과 $\pm n$이 겹치지 않으므로 모든 항이 $0$이고 합은 $0$이다. $m = n$이면 $n$과 $-n$에서 항이 $\frac{1}{2}\cdot\frac{1}{2} = \frac14$이다. 합을 $n$번째 항만 남긴 것과 $-n$번째 항만 남긴 것의 합으로 쓰면(양쪽 합 (3)) 삼각 (1)의 (i)에 의해 $\frac14 + \frac14 = \frac12$이므로 적분은 $2\pi \cdot \frac12 = \pi$이다.
- $\sin(mx)\sin(nx)$: 같은 방법으로 $m = n$이면 항이 $(-\frac{i}{2})\overline{(-\frac{i}{2})} = \frac14$와 $\frac{i}{2}\overline{\frac{i}{2}} = \frac14$이므로 적분은 $\pi$이고, $m \ne n$이면 $0$이다.
- $\cos(mx)\sin(nx)$: $m$, $n \ge 1$이고 $m = n$이면 항이 $\frac12\overline{(-\frac{i}{2})} = \frac{i}{4}$와 $\frac12\overline{\frac{i}{2}} = -\frac{i}{4}$이므로 합은 $0$이다. $m \ne n$이면 모든 항이 $0$이다. $m = 0$이면 $\cos 0 = 1$이고 상수함수 $1$은 $0$번째가 $1$인 계수가 나타내며 $\sin(nx)$의 $0$번째 계수는 $0$이므로 합은 $0$이다. $n = 0$이면 $\sin 0 = 0$이므로 피적분함수가 영함수이다.

$\int_{-\pi}^{\pi} \cos(nx)\,dx$와 $\int_{-\pi}^{\pi} \sin(nx)\,dx$는 (2)의 마지막 문장에 의해 $2\pi$ 곱하기 $0$번째 계수이고, $n \ge 1$이면 그 계수는 $0$이다. $\int_{-\pi}^{\pi} 1\,dx = 2\pi$는 [[antiderivative-and-integral-of-power]]의 (3)이다.

(ii) 삼각 (4)의 (ii)에 의해 $p$는 $c_0 = a_0/2$, $c_n = (a_n - ib_n)/2$, $c_{-n} = (a_n + ib_n)/2$가 나타낸다. $n \ge 1$이면 (i)의 증명대로 $\cos(nx)$의 함수 $q$는 실숫값이므로 $p(x)\cos(nx) = p(x)\overline{q(x)}$이고, (3)에 의해
$$
\begin{aligned}
&\frac{1}{\pi} \int_{-\pi}^{\pi} p(x)\cos(nx)\,dx \\
&\quad = 2\Bigl(c_n \cdot \frac12 + c_{-n} \cdot \frac12\Bigr) \\
&\quad = c_n + c_{-n} = a_n
\end{aligned}
$$
이다(합에서 $\pm n$번째 항만 남는 것은 (i)의 증명과 같다). $n = 0$이면 (2)의 마지막 문장에 의해 $\frac{1}{\pi}\int_{-\pi}^{\pi} p = 2c_0 = a_0$이다. 사인은 $\sin(nx)$의 함수의 켤레가 자기 자신이고 그 계수의 켤레가 $n$번째에서 $i/2$, $-n$번째에서 $-i/2$이므로
$$
\begin{aligned}
&\frac{1}{\pi} \int_{-\pi}^{\pi} p(x)\sin(nx)\,dx \\
&\quad = 2\Bigl(c_n \cdot \frac{i}{2} - c_{-n} \cdot \frac{i}{2}\Bigr) \\
&\quad = i(c_n - c_{-n}) = b_n
\end{aligned}
$$
이다. 마지막 등식은 $i(c_n - c_{-n}) = i(-ib_n) = b_n$이다. $\blacksquare$
:::

## 예시와 반례

:::example[계수를 적분으로 되찾기]
$p(x) = 3 - 2i\exp(ix) + 5\exp(-2ix)$인 차수가 $2$ 이하인 삼각다항식은 $c_0 = 3$, $c_1 = -2i$, $c_{-2} = 5$이고 $c_{-1} = c_2 = 0$인 계수가 나타냅니다. (2)에 의해 $\frac{1}{2\pi}\int_{-\pi}^{\pi} p(x)\exp(ix)\,dx = c_{-1} = 0$이고 $\frac{1}{2\pi}\int_{-\pi}^{\pi} p(x)\exp(2ix)\,dx = c_{-2} = 5$이며, $|m| \ge 3$이면 $\frac{1}{2\pi}\int_{-\pi}^{\pi} p(x)\exp(-imx)\,dx = 0$입니다. (3)에 의해
$$
\frac{1}{2\pi}\int_{-\pi}^{\pi} |p(x)|^2\,dx = 9 + 4 + 25 = 38
$$
입니다. $c_{-1} = 0$이지만 $\overline{c_1} = 2i$이므로 (5)에 의해 $p$는 실숫값이 아닙니다. 실제로 $p(0) = 8 - 2i$입니다.
:::

:::counterexample[0 부터 π 까지만 적분한 exp(ix)]
(1)의 구간을 길이가 $\pi$인 $[0, \pi]$로 바꾸면 직교 관계가 성립하지 않는 짝이 있습니다. [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분학의 기본정리]]의 (4)의 (i)에 의해 $\int_0^{\pi} \exp(ix)\,dx = (\exp(i\pi) - 1)/i = -2/i = 2i$입니다. $\exp(ix)\,\overline{\exp(i\,\iota(0)\,\iota(x))} = \exp(ix)$이므로, 이것은 $m = 1$, $n = 0$인 짝의 적분이 $[0, \pi]$ 위에서 $0$이 아니라는 뜻입니다. (1)의 마지막 문장이 $\int_a^{a + 2\pi}$, 곧 길이가 $2\pi$인 구간에 대한 것인 까닭입니다.
:::

## 확인 질문

:::check[$\int_{-\pi}^{\pi} (\cos(3x))^2\,dx$와 $\int_{-\pi}^{\pi} \cos(3x)\cos(5x)\,dx$는?]
(6)의 (i)에 의해 첫째는 $m = n = 3$이므로 $\pi$이고, 둘째는 $m = 3 \ne 5 = n$이므로 $0$입니다.
:::

:::check[삼각다항식 $p$가 $[-\pi, \pi]$에서 값이 모두 $0$이면 $p(10)$은?]
(4)의 (iii)에 의해 $p$는 영함수와 같은 함수이므로 $p(10) = 0$입니다. $10$은 $[-\pi, \pi]$ 밖이지만 $p$는 $2\pi$-주기이기도 합니다.
:::
