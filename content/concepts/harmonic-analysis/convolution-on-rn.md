---
title: ℝⁿ 의 합성곱
title_en: Convolution on ℝⁿ
aliases: [여러 변수의 합성곱, ℝⁿ 의 가우스 핵과의 합성곱, convolution on R^n]
kind: definition
field: harmonic-analysis
msc: ["42B10", "44A35"]
level: grad
summary: "절대적분가능한 함수와 유계인 연속함수의 합성곱을 ℝⁿ 에서 정한다. 합성곱의 푸리에 변환은 변환의 곱이고, 편미분은 매끄러운 쪽으로 옮길 수 있으며, 가우스 핵과의 합성곱은 원래 함수에 가까워진다."
requires: [modulus-of-complex-number, complex-triangle-inequality, laws-of-exponential-function, norm-in-inner-product-space, heine-borel-in-rn, continuous-on-compact-is-uniformly-continuous, partial-differential-equation, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, parameter-integrals-over-open-sets, convolution-on-the-line, complex-valued-integrals-over-open-sets, rapidly-decreasing-functions-on-rn, fourier-transform-on-rn, fourier-transform-and-derivatives-on-rn]
sources:
  - ref: laugesen-harmonic-analysis
    loc: "14장 Fourier transforms: basic properties, Definition 14.12, Theorem 14.13 (pp.85–86), Convolution facts 의 1번, 2번 (p.86); 15장 Fourier integrals: summability in norm, Definition 15.1 (p.87), Example 15.2 (p.88), Example 15.6 (pp.90–91), Theorem 15.7 (p.92)"
    checked: original
    note: "출처는 르베그 적분가능한 두 함수의 합성곱을 ∫ f(x − y)g(y) dy 로 정한다. 이 항목은 리만 적분의 상한으로 정한 적분을 쓰므로 한쪽을 유계인 연속함수로 두어 모든 점에서 값이 있게 하고, 그 연속함수 쪽에 x − y 를 넣는다. (2)의 부등식과 변환의 공식은 Theorem 14.13 과 같은 내용이다. (5)는 Theorem 15.7 의 (b)가 말하는 수렴을 가우스 핵에 대해 오차의 어림으로 적은 것이다. 가우스 핵은 Example 15.6 에 있다. 어림과 증명은 이 사이트에서 썼다."
  - ref: dionne-partial-differential-equations
    loc: "Fourier Transforms 절, distributions.tex:1213–1227 (합성곱), Proposition FTLofPs 의 1번, distributions.tex:1375–1376, Proposition distr_frr_tempT 의 2번, distributions.tex:1654–1656"
    checked: original
    note: "출처는 이 절에서만 합성곱을 (2π)^{n/2} 으로 나눈 적분으로 다시 정해 변환의 공식에 상수가 없게 한다. 이 항목은 지수에 2π 를 두므로 상수가 필요 없다. 변환의 공식은 증명이 독자에게 맡겨져 있고, 급감소함수의 합성곱이 급감소함수라는 진술에는 증명이 없다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
복소수의 절댓값은 [[modulus-of-complex-number]]의 것이고, $\lVert x \rVert$는 표준내적의 [[norm-in-inner-product-space|노름]]이다. 복소수값 함수의 절대적분가능, 적분, 편도함수는 [[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]], 번호 열은 [[partial-differential-equation|편미분방정식과 고전적 해]], $\mathcal{S}(\mathbb{R}^n)$은 [[rapidly-decreasing-functions-on-rn|ℝⁿ 의 급감소함수]], 푸리에 변환 $\mathsf{F}$와 가우스 핵 $\mathsf{K}^n_t$는 [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]]의 것이다. $n$은 자연수이다.

**합성곱.** $f : \mathbb{R}^n \to \mathbb{C}$가 절대적분가능하고 $g : \mathbb{R}^n \to \mathbb{C}$가 연속이고 유계라 하자. $x \in \mathbb{R}^n$에서의 값이
$$
(f * g)(x) = \int_{\mathbb{R}^n} f(y)\,g(x - y)\,dy
$$
인 함수 $f * g : \mathbb{R}^n \to \mathbb{C}$를 $f$와 $g$의 **합성곱**(convolution)이라 한다. 앞에 적는 함수는 절대적분가능해야 하고 연속일 필요는 없으며, 뒤에 적는 함수는 연속이고 유계여야 하고 절대적분가능할 필요는 없다.

다음이 성립한다. 아래에서 $f$는 절대적분가능하고, $g$는 연속이고 $|g| \le B$인 실수 $B$가 있다.

1. (기본) 모든 $x$에서 위의 적분이 있고, $f * g$는 연속이며 모든 $x$에서 $|(f * g)(x)| \le B\int_{\mathbb{R}^n} |f|$이다. $f * g$는 $f$와 $g$에 대하여 각각 선형이고
   $$
   \begin{aligned}
   &(f * g)(x) \\
   &\quad = \int_{\mathbb{R}^n} f(x - y)\,g(y)\,dy
   \end{aligned}
   $$
   이다.
2. (적분과 푸리에 변환) $g$도 절대적분가능하면 $f * g$는 절대적분가능하고
   $$
   \begin{gathered}
   \int_{\mathbb{R}^n} |f * g| \le \int_{\mathbb{R}^n} |f| \cdot \int_{\mathbb{R}^n} |g|, \\
   \int_{\mathbb{R}^n} f * g = \int_{\mathbb{R}^n} f \cdot \int_{\mathbb{R}^n} g, \\
   \mathsf{F}(f * g)(\xi) = \mathsf{F}f(\xi)\,\mathsf{F}g(\xi)
   \end{gathered}
   $$
   이다($\xi \in \mathbb{R}^n$). 여기에 더해 $f$도 연속이고 유계이면 $f * g = g * f$이다. $n = 1$이고 $f$와 $g$가 알맞게 감소하면 $f * g$는 [[convolution-on-the-line|ℝ 위의 합성곱]]의 것과 같다.
3. (편미분) $m$이 자연수이고, $g$가 $m$번 연속미분가능하며 길이가 $m$ 이하인 모든 번호 열 $\alpha$에서 $\partial_\alpha g$가 유계이면, $f * g$는 $m$번 연속미분가능하고 그런 모든 $\alpha$에서 $\partial_\alpha(f * g) = f * \partial_\alpha g$이다.
4. (급감소와 콤팩트 집합)
   - (i) $f, g \in \mathcal{S}(\mathbb{R}^n)$이면 $f * g \in \mathcal{S}(\mathbb{R}^n)$이다.
   - (ii) $f$가 $K$ 밖에서 $0$이고 $g$가 $L$ 밖에서 $0$이면, $f * g$는 $K + L = \{y + z : y \in K,\ z \in L\}$ 밖에서 $0$이다.
5. (가우스 핵과의 합성곱) $t > 0$이면 $\int_{\mathbb{R}^n} \lVert y \rVert^2\,\mathsf{K}^n_t(y)\,dy = \frac{nt}{2\pi}$이다. 아래에서 $h : \mathbb{R}^n \to \mathbb{C}$이고 $x \in \mathbb{R}^n$이다. (i)과 (ii)에서 실수 $\delta > 0$과 $\omega \ge 0$은 $\lVert y \rVert \le \delta$인 모든 $y$에서 $|h(x - y) - h(x)| \le \omega$를 만족한다.
   - (i) (유계인 연속함수) $h$가 연속이고 $|h| \le M$이면
     $$
     \begin{aligned}
     &|(\mathsf{K}^n_t * h)(x) - h(x)| \\
     &\quad \le \omega + \frac{nMt}{\pi\delta^2}
     \end{aligned}
     $$
     이다.
   - (ii) (절대적분가능한 함수) $h$가 절대적분가능하면
     $$
     \begin{aligned}
     &|(h * \mathsf{K}^n_t)(x) - h(x)| \\
     &\quad \le \omega + \frac{nt|h(x)|}{2\pi\delta^2} \\
     &\qquad + t^{-n/2}\exp\Bigl(-\frac{\pi\delta^2}{t}\Bigr) \\
     &\qquad\quad \cdot \int_{\mathbb{R}^n} |h|
     \end{aligned}
     $$
     이다.
   - (iii) ($t \to 0$) $h$가 절대적분가능하고 $x$에서 연속이면, 모든 양수 $\varepsilon$에 대하여 $t_0 > 0$이 있어 $0 < t \le t_0$인 모든 $t$에서 $|(h * \mathsf{K}^n_t)(x) - h(x)| \le \varepsilon$이다. $h$가 연속이고 유계이면, 모든 콤팩트 집합 $C \subseteq \mathbb{R}^n$과 양수 $\varepsilon$에 대하여 $t_0 > 0$이 있어 $0 < t \le t_0$인 모든 $t$와 모든 $x \in C$에서 $|(\mathsf{K}^n_t * h)(x) - h(x)| \le \varepsilon$이다.
:::

:::english
The absolute value of complex numbers is that of its entry, and $\lVert x \rVert$ is the norm of the standard inner product. Absolute integrability, integrals and partial derivatives of complex-valued functions are those of the entry on integrals of complex-valued functions over open sets, index sequences those of the entry on partial differential equations, $\mathcal{S}(\mathbb{R}^n)$ that of the entry on rapidly decreasing functions on $\mathbb{R}^n$, and the Fourier transform $\mathsf{F}$ and the Gauss kernel $\mathsf{K}^n_t$ those of the entry on the Fourier transform on $\mathbb{R}^n$. Here $n$ is a natural number.

**Convolution.** Let $f : \mathbb{R}^n \to \mathbb{C}$ be absolutely integrable and let $g : \mathbb{R}^n \to \mathbb{C}$ be continuous and bounded. The function $f * g : \mathbb{R}^n \to \mathbb{C}$ with value
$$
(f * g)(x) = \int_{\mathbb{R}^n} f(y)\,g(x - y)\,dy
$$
at $x \in \mathbb{R}^n$ is called the **convolution** of $f$ and $g$. The function written first must be absolutely integrable and need not be continuous; the function written second must be continuous and bounded and need not be absolutely integrable.

The following hold. Below, $f$ is absolutely integrable, and $g$ is continuous with $|g| \le B$ for some real $B$.

1. (Basics) The integral above exists for every $x$, $f * g$ is continuous, and $|(f * g)(x)| \le B\int_{\mathbb{R}^n} |f|$ for every $x$. $f * g$ is linear in $f$ and in $g$, and
   $$
   \begin{aligned}
   &(f * g)(x) \\
   &\quad = \int_{\mathbb{R}^n} f(x - y)\,g(y)\,dy.
   \end{aligned}
   $$
2. (Integral and Fourier transform) If $g$ is also absolutely integrable, then $f * g$ is absolutely integrable and
   $$
   \begin{gathered}
   \int_{\mathbb{R}^n} |f * g| \le \int_{\mathbb{R}^n} |f| \cdot \int_{\mathbb{R}^n} |g|, \\
   \int_{\mathbb{R}^n} f * g = \int_{\mathbb{R}^n} f \cdot \int_{\mathbb{R}^n} g, \\
   \mathsf{F}(f * g)(\xi) = \mathsf{F}f(\xi)\,\mathsf{F}g(\xi)
   \end{gathered}
   $$
   for $\xi \in \mathbb{R}^n$. If moreover $f$ is continuous and bounded, then $f * g = g * f$. If $n = 1$ and $f$ and $g$ are of moderate decrease, $f * g$ is the same as in the entry on convolution on $\mathbb{R}$.
3. (Partial derivatives) Let $m$ be a natural number, let $g$ be $m$ times continuously differentiable and let $\partial_\alpha g$ be bounded for every index sequence $\alpha$ of length at most $m$. Then $f * g$ is $m$ times continuously differentiable and $\partial_\alpha(f * g) = f * \partial_\alpha g$ for all such $\alpha$.
4. (Rapid decrease and compact sets)
   - (i) If $f, g \in \mathcal{S}(\mathbb{R}^n)$, then $f * g \in \mathcal{S}(\mathbb{R}^n)$.
   - (ii) If $f$ is $0$ outside $K$ and $g$ is $0$ outside $L$, then $f * g$ is $0$ outside $K + L = \{y + z : y \in K,\ z \in L\}$.
5. (Convolution with the Gauss kernel) For $t > 0$ we have $\int_{\mathbb{R}^n} \lVert y \rVert^2\,\mathsf{K}^n_t(y)\,dy = \frac{nt}{2\pi}$. Below, $h : \mathbb{R}^n \to \mathbb{C}$ and $x \in \mathbb{R}^n$. In (i) and (ii) the real numbers $\delta > 0$ and $\omega \ge 0$ satisfy $|h(x - y) - h(x)| \le \omega$ for all $y$ with $\lVert y \rVert \le \delta$.
   - (i) (Bounded continuous functions) If $h$ is continuous and $|h| \le M$, then
     $$
     \begin{aligned}
     &|(\mathsf{K}^n_t * h)(x) - h(x)| \\
     &\quad \le \omega + \frac{nMt}{\pi\delta^2}.
     \end{aligned}
     $$
   - (ii) (Absolutely integrable functions) If $h$ is absolutely integrable, then
     $$
     \begin{aligned}
     &|(h * \mathsf{K}^n_t)(x) - h(x)| \\
     &\quad \le \omega + \frac{nt|h(x)|}{2\pi\delta^2} \\
     &\qquad + t^{-n/2}\exp\Bigl(-\frac{\pi\delta^2}{t}\Bigr) \\
     &\qquad\quad \cdot \int_{\mathbb{R}^n} |h|.
     \end{aligned}
     $$
   - (iii) ($t \to 0$) If $h$ is absolutely integrable and continuous at $x$, then for every positive $\varepsilon$ there is $t_0 > 0$ such that $|(h * \mathsf{K}^n_t)(x) - h(x)| \le \varepsilon$ for all $t$ with $0 < t \le t_0$. If $h$ is continuous and bounded, then for every compact set $C \subseteq \mathbb{R}^n$ and every positive $\varepsilon$ there is $t_0 > 0$ such that $|(\mathsf{K}^n_t * h)(x) - h(x)| \le \varepsilon$ for all $t$ with $0 < t \le t_0$ and all $x \in C$.
:::

## 직관

$(f * g)(x)$는 $g$를 $y$만큼 옮긴 함수들을 $f(y)$의 무게로 겹친 것의 $x$에서의 값입니다. $f$가 적분이 $1$이고 $0$ 이상이면 $x$ 둘레의 $g$의 값을 평균한 것이 됩니다. 겹치는 것은 $g$의 복사본이므로 $f * g$는 $g$만큼 매끄럽고, 편미분도 복사본마다 하면 됩니다. 이것이 (3)입니다.

평면파 하나 $g(x) = \exp(2\pi i\langle x, \xi \rangle)$를 넣으면 $(f * g)(x) = \mathsf{F}f(\xi)\,g(x)$입니다. 곧 $f$와 합성하는 일은 평면파마다 수 $\mathsf{F}f(\xi)$를 곱하는 일이고, 그래서 합성곱의 변환이 변환의 곱입니다.

가우스 핵은 $t$가 작을수록 원점에 몰립니다. (5)의 오차는 두 몫으로 이루어집니다. 가까운 곳에서는 $h$의 값이 거의 같아 $\omega$가 남고, 먼 곳은 무게가 작습니다. 먼 곳의 무게는 거기에서 $1 \le \frac{\lVert y \rVert^2}{\delta^2}$이라는 것과 이차 적분 $\frac{nt}{2\pi}$로 잽니다. 이렇게 하면 적분 영역을 공의 안팎으로 나누지 않아도 됩니다.

## 증명

:::idea
(1)과 (3)은 $f$를 무게 $w$로 보는 매개변수 적분이다. (2)는 $f(y)g(x - y)$의 반복적분의 순서를 바꾼다. 이 함수는 $u(x)w(y)$ 꼴로 눌리지 않으므로 절댓값 자신이 단면 조건을 만족하는 것을 확인한다. (5)는 $|h(x - y) - h(x)|$를 모든 $y$에서 통하는 식 하나로 누른다.
:::

:::hint
(5)의 (i)에서 $\lVert y \rVert > \delta$이면 $|h(x - y) - h(x)| \le 2M$이다. 이것을 $\lVert y \rVert \le \delta$에서도 거짓이 되지 않는 $\lVert y \rVert^2$의 식으로 바꾸어 보아라.
:::

:::proof
**(1).** [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (1)을 복소수값 함수로 옮긴 것([[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]의 (3)의 (iv))에서 $X = U = \mathbb{R}^n$, $k(x, y) = g(x - y)$, $w = f$로 둔다. $k$는 연속이고 $|k(x, y)f(y)| \le B|f(y)|$이므로 적분이 있고 $f * g$는 연속이며 부등식이 성립한다. 선형성은 적분의 선형성이다. 마지막 식은 $y$를 $x - y$로 바꾼 것이다([[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (5)에서 $c = -1$).

**(2).** $q(y \frown x) = f(y)g(x - y)$라 하자. 먼저 $q$가 상자마다 적분가능한 것을 보자. $y \frown x$에서의 값이 $f(y)$인 함수는 $f(y)$와 상수 $1$의 곱꼴이므로 그렇고([[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (4)), $g(x - y)$는 연속이다. $p = |q|$가 [[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]의 (3)의 (ii)의 조건을 만족하는 것을 확인한다.

- $y$를 고정하면 $x$의 함수 $|f(y)||g(x - y)|$는 연속이고 그 적분은 $|f(y)|\int |g|$이다(평행이동). 이것은 $y$에 대하여 상자마다 적분가능하다. 따라서 $p$는 단면 조건을 만족하고, 같은 항목의 (2)의 (i)에 의해 $\int p = \int |f| \cdot \int |g| < \infty$이다.
- $x$를 고정하면 $y$의 함수 $|f(y)||g(x - y)|$는 상자마다 적분가능하고 $B|f|$로 눌려 절대적분가능하다. 그 적분은 $(|f| * |g|)(x)$이고 (1)에 의해 $x$에 대하여 연속이다. 따라서 순서를 바꾼 $p^\sigma$도 단면 조건을 만족한다.

그러므로 $q$의 두 반복적분은 모두 $\int q$와 같고, $f * g$는 절대적분가능하며, $\int f * g = \int f(y)\bigl(\int g(x - y)\,dx\bigr)dy = \int f \cdot \int g$이다. $|(f * g)(x)| \le (|f| * |g|)(x)$이고 오른쪽의 적분은 $|f|$와 $|g|$에 방금의 식을 쓴 $\int |f| \cdot \int |g|$이므로 부등식이 나온다. $q(y \frown x)\exp(-2\pi i\langle x, \xi \rangle)$는 절댓값이 같으므로 순서를 바꿀 수 있고, 안쪽 적분에 [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]]의 (2)를 쓰면
$$
\begin{aligned}
&\mathsf{F}(f * g)(\xi) \\
&\quad = \int_{\mathbb{R}^n} f(y)\exp(-2\pi i\langle y, \xi \rangle) \\
&\qquad\qquad \cdot \mathsf{F}g(\xi)\,dy \\
&\quad = \mathsf{F}f(\xi)\,\mathsf{F}g(\xi)
\end{aligned}
$$
이다. $f$도 연속이고 유계이면 $g * f$가 정해지고, (1)의 마지막 식은 $(f * g)(x) = (g * f)(x)$라는 말이다. $n = 1$일 때의 일치는 [[convolution-on-the-line|ℝ 위의 합성곱]]의 정의가 (1)의 마지막 식의 오른쪽과 같은 꼴이라는 것이다.

**(3).** (1)과 같은 $k$, $w$에 [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (3)을 $\mathcal{A} = \mathcal{A}^{\le m}$으로 쓴다. $x$에 대한 편도함수는 $(\partial_\alpha g)(x - y)$이고, $B_\alpha$가 $|\partial_\alpha g|$의 상계이면 $|(\partial_\alpha g)(x - y)f(y)| \le B_\alpha|f(y)|$이다.

**(4).** (i) (3)에 의해 $f * g$는 매끄럽고 $\partial_\alpha(f * g) = f * \partial_\alpha g$이다. $\sigma(x) = 1 + \lVert x \rVert^2$으로 쓰면
$$
\begin{aligned}
\sigma(x) &\le 1 + 2\lVert x - y \rVert^2 + 2\lVert y \rVert^2 \\
&\le 2\sigma(x - y)\,\sigma(y)
\end{aligned}
$$
이다. $0$ 이상인 정수 $N$에 대하여 $\sigma^N|\partial_\alpha g| \le B'$이면
$$
\begin{aligned}
&\sigma(x)^N|(f * \partial_\alpha g)(x)| \\
&\quad \le 2^NB'\int_{\mathbb{R}^n} \sigma(y)^N|f(y)|\,dy
\end{aligned}
$$
이고, 오른쪽은 [[rapidly-decreasing-functions-on-rn|ℝⁿ 의 급감소함수]]의 (2)의 (iv)에 의해 유한하다.

(ii) $x \notin K + L$이면 모든 $y$에서 $y \notin K$이거나 $x - y \notin L$이므로 피적분함수가 영함수이다.

**(5).** 이차 적분부터 구한다. $\mathsf{F}\mathsf{K}^n_t(\xi) = \exp(-\pi t\lVert \xi \rVert^2)$을 $\xi_j$로 두 번 편미분하면 $\xi = 0$에서 $-2\pi t$이다. 한편 [[fourier-transform-and-derivatives-on-rn|ℝⁿ 의 푸리에 변환과 미분]]의 (2)에 의해 같은 값은 $-4\pi^2\int y_j^2\,\mathsf{K}^n_t(y)\,dy$이다. 따라서 $\int y_j^2\,\mathsf{K}^n_t(y)\,dy = \frac{t}{2\pi}$이고, $j$에 대해 더한다.

$\int \mathsf{K}^n_t = 1$이므로 (1)의 두 식에 의해 (i)과 (ii)의 왼쪽은 모두 $\int \bigl(h(x - y) - h(x)\bigr)\mathsf{K}^n_t(y)\,dy$의 절댓값이다.

(i) 모든 $y$에서
$$
|h(x - y) - h(x)| \le \omega + \frac{2M}{\delta^2}\lVert y \rVert^2
$$
이다. $\lVert y \rVert \le \delta$이면 왼쪽이 $\omega$ 이하이고, $\lVert y \rVert > \delta$이면 왼쪽이 $2M$ 이하이기 때문이다. $\mathsf{K}^n_t(y)$를 곱해 적분하면 $\omega + \frac{2M}{\delta^2} \cdot \frac{nt}{2\pi}$이다.

(ii) $\lVert y \rVert > \delta$이면 $\mathsf{K}^n_t(y) \le \kappa$이다. 여기서 $\kappa = t^{-n/2}\exp(-\pi\delta^2/t)$이다. 따라서 모든 $y$에서
$$
\begin{aligned}
&|h(x - y) - h(x)|\,\mathsf{K}^n_t(y) \\
&\quad \le \omega\,\mathsf{K}^n_t(y) + \kappa|h(x - y)| \\
&\qquad + |h(x)|\frac{\lVert y \rVert^2}{\delta^2}\,\mathsf{K}^n_t(y)
\end{aligned}
$$
이다. 적분하면 결론이다.

(iii) 첫 주장. $h$가 $x$에서 연속이므로 $\omega = \frac{\varepsilon}{3}$에 맞는 $\delta$가 있다. (ii)의 둘째 항은 $t$에 비례한다. 셋째 항은 $s = \pi\delta^2/t$일 때 $\exp(s) = \exp(s/n)^n \ge (s/n)^n$이므로([[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (3), (4))
$$
t^{-n/2}\exp\Bigl(-\frac{\pi\delta^2}{t}\Bigr) \le \Bigl(\frac{n}{\pi\delta^2}\Bigr)^nt^{n/2}
$$
이다. 그래서 $t$가 작으면 두 항이 각각 $\frac{\varepsilon}{3}$ 이하이다.

둘째 주장. $C \subseteq C(0, R)$인 $R$이 있고, 닫힌 공 $C(0, R + 1)$은 콤팩트이므로([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]) $h$는 거기에서 고르게 연속이다([[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]). 그러므로 $\delta \le 1$이 있어 모든 $x \in C$에서 한꺼번에 $\omega = \frac{\varepsilon}{2}$로 둘 수 있고, (i)의 둘째 항은 $x$와 무관하게 $t$에 비례한다.
:::

## 예시와 반례

:::example[지시함수를 가우스 핵으로 번지게 하기]
$n = 1$이고 $f$가 $[-1, 1]$의 지시함수라 합시다. $f$는 연속이 아니지만 $f * \mathsf{K}^1_t$는 매끄럽습니다. $x = 1$에서
$$
\begin{aligned}
&(f * \mathsf{K}^1_t)(1) \\
&\quad = \int_0^2 \mathsf{K}^1_t(y)\,dy
\end{aligned}
$$
이고 $t$가 $0$으로 가면 $\frac{1}{2}$로 갑니다. 이것은 $f(1) = 1$이 아닙니다. 점프가 있는 점은 (5)의 (iii)의 연속 가정을 벗어나고, 극한은 양쪽 값의 평균이 됩니다.
:::

:::example[코사인을 가우스 핵으로 평균하기]
$h(x) = \cos(2\pi x_1)$이면 $h = \operatorname{Re}\exp(2\pi i\langle x, e_1 \rangle)$이고 $\mathsf{K}^n_t$의 값은 실수이므로 $(\mathsf{K}^n_t * h)(x) = \exp(-\pi t)\,h(x)$입니다. $x = 0$에서의 오차는 $1 - \exp(-\pi t)$로 $\pi t$ 이하이고, (5)의 (i)이 말하는 대로 $t$에 비례하는 크기입니다.
:::

:::counterexample[둘 다 절대적분가능하기만 하면 어떤 점에서는 값이 없다]
$n = 1$이고 $0 < |y| < 1$에서 $f(y) = |y|^{-3/4}$, 그 밖에서 $f(y) = 0$이라 하고 $U = \mathbb{R} - \{0\}$ 위에서 봅시다. $f$는 $U$에서 절대적분가능하지만 $f(y)f(0 - y) = |y|^{-3/2}$의 적분은 $\infty$입니다. 한쪽이 연속이고 유계라는 정의의 조건은 모든 $x$에서 값이 있게 하려는 것입니다.
:::

:::counterexample[g 가 적분되지 않으면 합성곱도 적분되지 않을 수 있다]
$g = 1$이면 $f * g$는 값이 $\int f$인 상수함수입니다. $\int f \ne 0$이면 절대적분가능하지 않으므로 (2)에서 $g$의 절대적분가능성을 뺄 수 없습니다.
:::

## 확인 질문

:::check[두 가우스 핵의 합성곱은 무엇인가?]
$\mathsf{K}^n_s * \mathsf{K}^n_t$의 변환은 (2)에 의해 $\exp(-\pi s\lVert \xi \rVert^2)\exp(-\pi t\lVert \xi \rVert^2) = \exp(-\pi(s + t)\lVert \xi \rVert^2)$이고, 이것은 $\mathsf{K}^n_{s+t}$의 변환입니다. 두 함수가 실제로 같다는 것은 변환이 같으면 함수가 같다는 사실까지 있어야 나옵니다.
:::

:::check[f 가 상자 밖에서 0 이고 g 가 C¹ 이지만 ∂₁g 가 유계가 아니면 (3)을 쓸 수 있는가?]
진술 그대로는 쓸 수 없습니다. $g$ 자신이 유계가 아니면 합성곱의 정의에도 들지 않습니다. 다만 $f$가 콤팩트 집합 밖에서 $0$이면 적분이 실제로 쓰는 $x - y$는 $x$가 한 점 둘레를 움직일 때 유계인 집합에 머무르므로, 매개변수 적분의 국소적인 지배를 직접 확인해 같은 결론을 얻습니다.
:::
