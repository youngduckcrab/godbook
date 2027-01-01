---
title: 평면파의 르장드르 전개
title_en: Expansion of a Plane Wave in Legendre Polynomials
aliases: [평면파 전개, 레일리 전개, 구면 베셀 함수, "plane wave expansion", "Rayleigh expansion", "spherical Bessel function"]
kind: theorem
field: special-functions
msc: ["33C10", "33C55", "42C10"]
level: undergrad
summary: "exp(ixs) 를 s 에 대한 르장드르 다항식의 급수로 전개하고 계수가 반정수 차수의 베셀 함수라는 것을 증명한다. 급수는 −1 ≤ s ≤ 1 에서 절대수렴하고 고르게 수렴한다. 구면 위의 평면파를 구면조화함수로 전개하고, 평면파와 구면조화함수의 곱의 평균을 구한다."
requires: [complex-number, complex-field, complex-exponential-function, bessel-function, legendre-polynomials, integral-of-complex-valued-function, absolute-convergence-of-complex-series, uniform-convergence-and-complex-valued-integrals, spherical-mean-and-rotations, orthogonality-of-spherical-harmonics, funk-hecke-formula, explicit-spherical-harmonics, derivative-of-complex-valued-function, addition-law-of-complex-exponential, complex-valued-products-and-integration-by-parts, poisson-integral-for-bessel-functions, gamma-of-one-half, legendre-equation-and-generating-function, exponential-power-series, orthogonal-polynomials, normed-space-examples, cauchy-schwarz-inequality, addition-theorem-for-spherical-harmonics, bessel-recurrence-relations]
proof: full
sources:
  - ref: frye-efthimiou-spherical-harmonics
    loc: "4.3절 Legendre Polynomials, Lemma 4.23 p.73–74, Theorem 4.24 p.74–75"
    checked: original
    note: "(4)에서 쓰는 풍크–헤케 공식의 출처이다. (1)의 적분과 (3)의 전개의 증명은 이 출처에서 가져온 것이 아니다."
  - ref: teschl-ode-dynamical-systems
    loc: "4.2절, 식 (4.66) (p.123)"
    checked: original
    note: "계수에 나오는 베셀 함수의 급수이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
복소수와 $i$는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], $\exp$는 [[complex-exponential-function]]의 것이다. 베셀 함수 $\operatorname{J}_\nu$는 [[bessel-function|베셀 함수]], $\operatorname{Leg}_n$은 [[legendre-polynomials|르장드르 다항식]]의 것이다. 복소수값 함수의 적분은 [[integral-of-complex-valued-function]], 급수의 절대수렴은 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]], 고른 수렴은 [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]]의 것이다. $\mathbb{S}^2$는 [[spherical-mean-and-rotations|구면 위의 평균과 회전]], $\mathscr{Y}_n$은 [[orthogonality-of-spherical-harmonics|구면조화함수와 직교성]]의 것이고, 복소수값 함수의 평균 $\mathsf{m}_w$는 [[funk-hecke-formula|풍크–헤케 공식]]의 것이다. $x$는 양수이고 $n$은 $0$ 이상인 정수이다.

**계수 $b_n(x)$.** 실수
$$
b_n(x) = \sqrt{\frac{\pi}{2x}}\,\operatorname{J}_{n+1/2}(x)
$$
로 둔다. 다음이 성립한다.

1. (르장드르 다항식과의 적분)
   $$
   \begin{aligned}
   &\frac{1}{2}\int_{-1}^1 \exp(ixs)\operatorname{Leg}_n(s)\,ds \\
   &\quad = i^n\,b_n(x)
   \end{aligned}
   $$
   이다.
2. (계수의 크기)
   $$
   |b_n(x)| \le \frac{2^n\,n!}{(2n + 1)!}\,x^n
   $$
   이고, 따라서 $(2n + 1)\,|b_n(x)| \le \frac{x^n}{n!}$이다.
3. (**평면파의 전개**) $-1 \le s \le 1$인 모든 실수 $s$에서
   $$
   \begin{aligned}
   &\exp(ixs) \\
   &= \sum_{n=0}^{\infty} (2n + 1)\,i^n\,b_n(x) \\
   &\qquad \cdot \operatorname{Leg}_n(s)
   \end{aligned}
   $$
   이다. 이 급수는 절대수렴하고, $s$에 대하여 $[-1, 1]$ 위에서 고르게 수렴한다. $0$ 이상인 정수 $N$에 대하여 왼쪽과 오른쪽의 $n = N$까지의 합의 차의 절댓값은 $\sum_{n=N+1}^{\infty} \frac{x^n}{n!}$ 이하이다.
4. (구면조화함수와의 평균) $Y \in \mathscr{Y}_n$이면 모든 $\xi \in \mathbb{S}^2$에서
   $$
   \begin{aligned}
   &\mathsf{m}_w\bigl(\exp(ix\langle \xi, w \rangle)\,Y(w)\bigr) \\
   &\quad = i^n\,b_n(x)\,Y(\xi)
   \end{aligned}
   $$
   이다.
5. (구면 위의 전개) $\widehat{\mathsf{Y}}_{n,k}$($-n \le k \le n$)를 [[explicit-spherical-harmonics|구면조화함수의 명시적 기저]]의 (4)의 것이라 하자. 모든 $\xi, w \in \mathbb{S}^2$에서
   $$
   \begin{aligned}
   &\exp(ix\langle \xi, w \rangle) \\
   &= \sum_{n=0}^{\infty} i^n\,b_n(x) \\
   &\qquad \cdot \sum_{k=-n}^{n} \widehat{\mathsf{Y}}_{n,k}(\xi)\,\widehat{\mathsf{Y}}_{n,k}(w)
   \end{aligned}
   $$
   이고, $n$에 대한 급수는 절대수렴하며 $(\xi, w)$에 대하여 $\mathbb{S}^2 \times \mathbb{S}^2$ 위에서 고르게 수렴한다.
6. (제곱의 합)
   $$
   \sum_{n=0}^{\infty} (2n + 1)\,b_n(x)^2 = 1
   $$
   이다.
:::

:::english
Complex numbers and $i$, the convention of using real numbers as complex numbers, and $\exp$ are those of their entries. The Bessel functions $\operatorname{J}_\nu$ and the Legendre polynomials $\operatorname{Leg}_n$ are those of their entries, as are integrals of complex-valued functions, absolute convergence of series and uniform convergence. The sphere $\mathbb{S}^2$, the spaces $\mathscr{Y}_n$ and the mean $\mathsf{m}_w$ of complex-valued functions are those of their entries. Here $x$ is positive and $n$ is an integer at least $0$.

**The coefficients $b_n(x)$.** Put
$$
b_n(x) = \sqrt{\frac{\pi}{2x}}\,\operatorname{J}_{n+1/2}(x) ,
$$
a real number. The following hold.

1. (Integral against a Legendre polynomial)
   $$
   \begin{aligned}
   &\frac{1}{2}\int_{-1}^1 \exp(ixs)\operatorname{Leg}_n(s)\,ds \\
   &\quad = i^n\,b_n(x) .
   \end{aligned}
   $$
2. (Size of the coefficients)
   $$
   |b_n(x)| \le \frac{2^n\,n!}{(2n + 1)!}\,x^n ,
   $$
   and hence $(2n + 1)\,|b_n(x)| \le \frac{x^n}{n!}$.
3. (**Plane wave expansion**) For every real $s$ with $-1 \le s \le 1$,
   $$
   \begin{aligned}
   &\exp(ixs) \\
   &= \sum_{n=0}^{\infty} (2n + 1)\,i^n\,b_n(x) \\
   &\qquad \cdot \operatorname{Leg}_n(s) .
   \end{aligned}
   $$
   The series converges absolutely, and uniformly in $s$ on $[-1, 1]$. For an integer $N$ at least $0$, the absolute value of the difference between the left side and the sum up to $n = N$ is at most $\sum_{n=N+1}^{\infty} \frac{x^n}{n!}$.
4. (Mean against a spherical harmonic) If $Y \in \mathscr{Y}_n$, then for every $\xi \in \mathbb{S}^2$
   $$
   \begin{aligned}
   &\mathsf{m}_w\bigl(\exp(ix\langle \xi, w \rangle)\,Y(w)\bigr) \\
   &\quad = i^n\,b_n(x)\,Y(\xi) .
   \end{aligned}
   $$
5. (Expansion on the sphere) Let $\widehat{\mathsf{Y}}_{n,k}$ ($-n \le k \le n$) be as in (4) of the entry on explicit spherical harmonics. For all $\xi, w \in \mathbb{S}^2$
   $$
   \begin{aligned}
   &\exp(ix\langle \xi, w \rangle) \\
   &= \sum_{n=0}^{\infty} i^n\,b_n(x) \\
   &\qquad \cdot \sum_{k=-n}^{n} \widehat{\mathsf{Y}}_{n,k}(\xi)\,\widehat{\mathsf{Y}}_{n,k}(w) ,
   \end{aligned}
   $$
   and the series in $n$ converges absolutely, and uniformly in $(\xi, w)$ on $\mathbb{S}^2 \times \mathbb{S}^2$.
6. (Sum of squares)
   $$
   \sum_{n=0}^{\infty} (2n + 1)\,b_n(x)^2 = 1 .
   $$
:::

## 직관

$\xi$가 단위벡터이고 $y \in \mathbb{R}^3$일 때 $\exp(i\langle \xi, y \rangle)$는 $\xi$ 방향으로 나아가는 파동입니다. $\xi$에 수직인 평면 위에서 값이 일정하므로 평면파라고 부릅니다. 원점에서 거리가 $x$인 점 $y = xw$만 보면 이 함수는 구면 위의 함수 $\exp(ix\langle \xi, w \rangle)$가 됩니다. 구면 위의 함수는 구면조화함수로 나누어 볼 수 있고, 그때 차수 $n$의 몫이 $b_n(x)$입니다.

(2)는 어느 차수까지 보아야 하는지를 알려 줍니다. $x$가 작으면 $b_n(x)$의 크기가 $x^n$의 상수배 이하이므로 처음 몇 항이면 충분합니다. 원점 가까이에서 파동은 거의 일정하기 때문입니다. $x$가 크면 구면이 여러 파장에 걸치므로 더 많은 차수가 필요합니다.

(6)은 에너지의 분배로 읽을 수 있습니다. $|\exp(ix\langle \xi, w \rangle)|^2$의 평균은 언제나 $1$이고, 그것을 차수 $n$이 $(2n + 1)\,b_n(x)^2$씩 나누어 가집니다.

물리학 책에서는 $b_n$을 구면 베셀 함수라 부르고 $j_n$으로 씁니다. 이 강의는 글자 $j$를 베셀 함수의 영점에 쓰므로 $b_n$으로 적습니다. 구면 위의 적분을 평균이 아니라 넓이로 재는 책에서는 (5)에 해당하는 식 앞에 $4\pi$가 붙습니다. 이 사이트의 $\mathsf{m}$은 평균이라 그 수가 나오지 않습니다.

## 증명

:::idea
로드리그 공식으로 (1)의 적분을 $n$번 부분적분하면 $(1 - s^2)^n\exp(ixs)$의 적분이 남고, 그 값은 이미 안다. (2)로 급수가 고르게 수렴하는 것을 얻은 뒤, 합과 $\exp(ixs)$가 모든 르장드르 다항식과 같은 적분을 갖는다는 것으로 둘이 같다고 결론짓는다.
:::

:::hint
$(s^2 - 1)^n$을 $k$번 미분한 것은 $k < n$이면 $s = \pm 1$에서 $0$이다.
:::

:::hint
(3)에서는 급수의 합을 $g$라 하고 $\exp(ixs) - g(s)$의 실수부와 허수부를 따로 보자. 모든 $\operatorname{Leg}_m$과 직교하는 연속함수는 무엇인가?
:::

:::proof
$h(s) = \exp(ixs)$로 쓴다. $|h(s)| = 1$이고, $h$는 연속미분가능하며 $h'(s) = ix\,h(s)$이다([[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (4)와 (8), [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)).

**1단계: (1).** $u_n(s) = (s^2 - 1)^n$이라 하면 $\operatorname{Leg}_n = \frac{1}{2^n\,n!}u_n^{(n)}$이다. $0 \le k \le n$일 때 $u_n^{(k)}$는 $(s^2 - 1)^{n-k}$과 어떤 다항식의 곱이다. $k = 0$이면 분명하고, $k < n$이며 $u_n^{(k)} = (s^2 - 1)^{n-k}q$이면
$$
\begin{aligned}
&u_n^{(k+1)} = (s^2 - 1)^{n-k-1} \\
&\quad \cdot \bigl(2(n - k)\,s\,q + (s^2 - 1)\,q'\bigr)
\end{aligned}
$$
이기 때문이다. 따라서 $k < n$이면 $u_n^{(k)}(\pm 1) = 0$이고, [[complex-valued-products-and-integration-by-parts|복소수값 함수의 곱과 부분적분]]의 (5)에 의해
$$
\int_{-1}^1 h\,u_n^{(k+1)} = -ix\int_{-1}^1 h\,u_n^{(k)}
$$
이다. 이것을 $k = n - 1, \dots, 0$에 쓰고 $u_n(s) = (-1)^n(1 - s^2)^n$을 넣으면
$$
\begin{aligned}
&\int_{-1}^1 h\,u_n^{(n)} \\
&\quad = (ix)^n\int_{-1}^1 (1 - s^2)^n\,h(s)\,ds \\
&\quad = (ix)^n\,n!\,\sqrt{\pi} \\
&\qquad \cdot \Bigl(\frac{2}{x}\Bigr)^{n+1/2}\operatorname{J}_{n+1/2}(x)
\end{aligned}
$$
이다. 마지막 등호는 [[poisson-integral-for-bessel-functions|베셀 함수의 푸아송 적분]]의 (4)이다. 양변을 $2 \cdot 2^n\,n!$로 나누면 오른쪽은
$$
i^n\,\frac{\sqrt{\pi}}{2}\Bigl(\frac{2}{x}\Bigr)^{1/2}\operatorname{J}_{n+1/2}(x) = i^n\,b_n(x)
$$
이다.

**2단계: (2).** 푸아송 적분 항목의 (3)의 (i)과 [[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 (2)를 $n + 1$에 쓰면
$$
\begin{aligned}
|b_n(x)| &\le \frac{1}{\Gamma(n + \frac{3}{2})}\sqrt{\frac{\pi}{2x}}\Bigl(\frac{x}{2}\Bigr)^{n+1/2} \\
&= \frac{\sqrt{\pi}\,x^n}{2^{n+1}\,\Gamma(n + \frac{3}{2})} \\
&= \frac{2^{n+1}\,(n + 1)!}{(2n + 2)!}\,x^n \\
&= \frac{2^n\,n!}{(2n + 1)!}\,x^n
\end{aligned}
$$
이다. 따라서 $(2n + 1)\,|b_n(x)| \le \frac{2^n\,n!}{(2n)!}\,x^n$이다. $\frac{(2n)!}{n!} = (n + 1)(n + 2)\cdots(2n)$의 $n$개의 인수 $n + j$($1 \le j \le n$)는 저마다 $2j$ 이상이므로 $\frac{(2n)!}{n!} \ge 2^n\,n!$이고, 둘째 부등식을 얻는다.

**3단계: 급수의 수렴.** $|s| \le 1$이면 [[legendre-equation-and-generating-function|르장드르 방정식과 생성함수]]의 (3)에 의해 $|\operatorname{Leg}_n(s)| \le 1$이다. 그러므로 (3)의 급수의 $n$번째 항의 절댓값은 $\frac{x^n}{n!}$ 이하이고, 그 급수는 [[exponential-power-series|지수함수의 멱급수]]의 (1)에 의해 수렴한다. [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]]의 (3)의 (iv)에 의해 (3)의 급수는 모든 $s \in [-1, 1]$에서 절대수렴하고, 합 사상 $g : [-1, 1] \to \mathbb{C}$로 고르게 수렴하며, 꼬리는 $\sum_{n=N+1}^{\infty}\frac{x^n}{n!}$ 이하이다. 같은 항목의 (2)에 의해 $g$는 연속이다.

**4단계: $g = h$.** $m \ge 0$이라 하자. 급수의 각 항에 $\operatorname{Leg}_m$을 곱한 급수도 같은 수들로 눌리므로 $g\operatorname{Leg}_m$으로 고르게 수렴한다. 항별 적분((5))과 르장드르 다항식의 (2)에 의해
$$
\begin{aligned}
&\frac{1}{2}\int_{-1}^1 g\operatorname{Leg}_m \\
&= (2m + 1)\,i^m\,b_m(x)\cdot\frac{1}{2m + 1} \\
&= \frac{1}{2}\int_{-1}^1 h\operatorname{Leg}_m
\end{aligned}
$$
이다. 둘째 등호는 (1)이다. $f$를 $h - g$의 실수부나 허수부라 하면 $f : [-1, 1] \to \mathbb{R}$는 연속이고 모든 $m$에서 $\int_{-1}^1 f\operatorname{Leg}_m = 0$이다. 르장드르 다항식의 (3)에 의해 가중치가 $1$인 직교다항식은 $\operatorname{Leg}_m$의 상수배이므로 [[orthogonal-polynomials|직교다항식]]의 (5)의 $S_Nf$는 모두 영함수이고, 그 항목의 (6)에 의해 $\int_{-1}^1 f^2 = 0$이다. [[normed-space-examples|노름공간의 예]]의 (1)의 (ii)에 의해 $f = 0$이다. 따라서 $g = h$이고 (3)이 증명되었다.

**5단계: (4)와 (5).** $\varphi(s) = \exp(ixs)$로 두면 (1)에 의해 풍크–헤케 공식의 $\lambda_n(\varphi)$는 $i^n\,b_n(x)$이므로 그 항목의 (2)가 (4)이다.

$\xi, w \in \mathbb{S}^2$이면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $-1 \le \langle \xi, w \rangle \le 1$이다. (3)에 $s = \langle \xi, w \rangle$를 넣고 [[addition-theorem-for-spherical-harmonics|구면조화함수의 덧셈 정리]]의 (1)을 정규직교 기저 $\widehat{\mathsf{Y}}_{n,-n}, \dots, \widehat{\mathsf{Y}}_{n,n}$에 쓰면 (5)의 등식이다. $n$번째 항의 절댓값은 여전히 $\frac{x^n}{n!}$ 이하이므로 수렴은 3단계와 같은 정리에서 나온다.

**6단계: (6).** 3단계의 급수의 각 항에 $\overline{h}$를 곱한 급수는 $|h| = 1$이므로 $h\overline{h} = 1$로 고르게 수렴한다. (1)의 양변의 켤레는 $\frac{1}{2}\int_{-1}^1 \overline{h}\operatorname{Leg}_n = \overline{i^n}\,b_n(x)$이다. 항별로 적분하면
$$
\begin{aligned}
1 &= \frac{1}{2}\int_{-1}^1 h\,\overline{h} \\
&= \sum_{n=0}^{\infty} (2n + 1)\,i^n\,b_n(x) \\
&\qquad \cdot \overline{i^n}\,b_n(x) \\
&= \sum_{n=0}^{\infty} (2n + 1)\,b_n(x)^2
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[처음 두 계수]
$\operatorname{J}_{1/2}$과 $\operatorname{J}_{3/2}$의 식을 넣으면
$$
\begin{aligned}
b_0(x) &= \frac{\sin x}{x}, \\
b_1(x) &= \frac{\sin x}{x^2} - \frac{\cos x}{x}
\end{aligned}
$$
입니다. (1)의 $n = 0$인 경우는 $\frac{1}{2}\int_{-1}^1 \exp(ixs)\,ds = \frac{\sin x}{x}$이고, 이것은 바로 적분해도 나옵니다. (4)에서 $n = 0$, $Y = 1$로 두면 평면파 $\exp(ix\langle \xi, w \rangle)$의 구면 위의 평균이 $\xi$가 무엇이든 $\frac{\sin x}{x}$라는 말이 됩니다.
:::

:::example[$x = 1$에서 몇 항이 필요한가]
$x = 1$이면 (3)의 꼬리의 상한은 $N = 4$일 때 $\sum_{n=5}^{\infty}\frac{1}{n!}$이고, 이것은 $0.01$보다 작습니다. 다섯 항의 합이 $[-1, 1]$의 모든 $s$에서 $\exp(is)$와 $0.01$보다 적게 다르다는 뜻입니다.
:::

:::counterexample[$x$에 대해서는 고르게 수렴하지 않는다]
(3)의 고른 수렴은 $x$를 고정하고 $s$를 움직일 때의 것입니다. $N$을 고정하고 $x$를 키워 봅시다. [[bessel-recurrence-relations|베셀 함수의 점화식과 반정수 차수]]의 (5)에 의해 $b_n(x)$는 $\frac{1}{x}$에 $P_n\bigl(\frac{1}{x}\bigr)\sin x + Q_n\bigl(\frac{1}{x}\bigr)\cos x$를 곱한 것이고, $P_n$과 $Q_n$은 다항식이므로 $x$가 커지면 $b_n(x)$는 $0$으로 수렴합니다. 그러면 $n = N$까지의 합도 $0$으로 가지만 $|\exp(ixs)|$는 늘 $1$입니다. 그래서 어느 $N$도 모든 $x > 0$에서 쓸 수는 없습니다.
:::

## 확인 질문

:::check[반대 방향의 평면파]
$x > 0$일 때 $\exp(-ixs)$를 르장드르 다항식으로 전개하면 계수는 어떻게 됩니까?

**답.** (3)에 $-s$를 넣고 $\operatorname{Leg}_n(-s) = (-1)^n\operatorname{Leg}_n(s)$를 쓰면
$$
\begin{aligned}
&\exp(-ixs) \\
&= \sum_{n=0}^{\infty} (2n + 1)\,(-i)^n\,b_n(x) \\
&\qquad \cdot \operatorname{Leg}_n(s)
\end{aligned}
$$
입니다. $b_n(x)$와 $\operatorname{Leg}_n(s)$가 실수이므로 (3)의 양변의 켤레를 취해도 같은 식입니다.
:::

:::check[$s = 1$에서 나오는 등식]
(3)에 $s = 1$을 넣고 실수부를 비교하면 어떤 등식을 얻습니까?

**답.** $\operatorname{Leg}_n(1) = 1$입니다. $i^n$의 실수부는 $n$이 홀수이면 $0$이고 $n = 2k$이면 $(-1)^k$이므로
$$
\begin{aligned}
&\cos x \\
&= \sum_{k=0}^{\infty} (-1)^k(4k + 1)\,b_{2k}(x)
\end{aligned}
$$
입니다.
:::
