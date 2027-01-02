---
title: ℝⁿ 의 플랑셰렐 공식
title_en: The Plancherel Formula on ℝⁿ
aliases: [여러 변수의 플랑셰렐 공식, 푸리에 변환과 제곱의 적분, Plancherel formula on R^n]
kind: theorem
field: harmonic-analysis
msc: ["42B10"]
level: grad
summary: "연속이고 유계이며 ℝⁿ 에서 절대적분가능한 함수의 절댓값의 제곱의 적분은 그 푸리에 변환의 것과 같다. 두 함수의 곱의 적분과 그래디언트의 제곱의 적분도 변환으로 적힌다."
requires: [complex-field, complex-conjugate, modulus-of-complex-number, standard-inner-product, norm-in-inner-product-space, finite-sum-of-reals, vector-fields-and-forms, laws-of-exponential-function, decreasing-limits-of-integrals, complex-valued-integrals-over-open-sets, rapidly-decreasing-functions-on-rn, fourier-transform-on-rn, fourier-transform-and-derivatives-on-rn, convolution-on-rn, fourier-inversion-on-rn]
proof: full
sources:
  - ref: laugesen-harmonic-analysis
    loc: "17장 Fourier transforms in L²(ℝ^d), Theorem 17.1 (p.97)과 그 증명 (p.98)"
    checked: original
    note: "출처는 L² 전체에서 진술하고 (2π)^{−d} 이 붙는다. (1)의 증명은 출처가 적분가능하고 제곱적분가능한 f 에 대해 쓴 계산, 곧 가우스 핵과의 합성곱과 f 의 곱을 적분해 변환 쪽으로 옮기고 단조수렴으로 극한을 잡는 길을 따른다. 출처는 가우스 핵과의 합성곱이 L² 에서 f 로 수렴한다는 것을 쓰고, 이 항목은 콤팩트 집합마다의 고른 수렴과 |f| 의 상수배로 누르는 것을 쓴다. 출처는 여기서 L² 로 넓히지만 이 항목은 넓히지 않는다. (2)를 (1)에서 얻는 것도 출처가 말하는 편극이다. (3)과 (4)의 증명은 이 사이트에서 썼다."
  - ref: dionne-partial-differential-equations
    loc: "Fourier Transforms 절, Theorem distr_plancherel, distributions.tex:1434–1449"
    checked: original
    note: "출처는 L² 의 푸리에 변환이 제곱의 적분을 보존한다는 것을 증명 없이 진술한다. 출처의 2번에는 켤레가 없는 ∫ f g = ∫ f̂ ĝ 가 적혀 있는데, 복소수값 함수에서 성립하는 것은 이 항목의 (2)처럼 둘째 함수에 켤레를 쓴 식이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
복소수의 연산은 [[complex-field]], 켤레는 [[complex-conjugate]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\lVert \xi \rVert$는 [[standard-inner-product|ℝⁿ 의 표준내적]]의 [[norm-in-inner-product-space|노름]]이고 $n$은 자연수이다. 복소수값 함수의 절대적분가능, 적분, 편도함수는 [[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]], 푸리에 변환 $\mathsf{F}$는 [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]]의 것이다. 이 항목에서 함수 $f : \mathbb{R}^n \to \mathbb{C}$가 연속이고 유계이며 $\mathbb{R}^n$에서 절대적분가능하면 **조건 (P)**를 만족한다고 하자. $\mathcal{S}(\mathbb{R}^n)$의 원소([[rapidly-decreasing-functions-on-rn|ℝⁿ 의 급감소함수]])와, 콤팩트 집합 밖에서 $0$인 연속함수는 조건 (P)를 만족한다.

1. (**플랑셰렐 공식**) $f$가 조건 (P)를 만족하면 $|f|^2$과 $|\mathsf{F}f|^2$은 절대적분가능하고
   $$
   \int_{\mathbb{R}^n} |f|^2 = \int_{\mathbb{R}^n} |\mathsf{F}f|^2
   $$
   이다.
2. (두 함수) $f$와 $g$가 조건 (P)를 만족하면 $f\overline{g}$와 $\mathsf{F}f\,\overline{\mathsf{F}g}$는 절대적분가능하고
   $$
   \int_{\mathbb{R}^n} f\,\overline{g} = \int_{\mathbb{R}^n} \mathsf{F}f\,\overline{\mathsf{F}g}
   $$
   이다.
3. (그래디언트) $f$가 연속미분가능하고 $f$와 $\partial_1f, \dots, \partial_nf$가 모두 조건 (P)를 만족하면 $\lVert \xi \rVert^2|\mathsf{F}f(\xi)|^2$은 절대적분가능하고
   $$
   \begin{aligned}
   &\sum_{j=1}^{n}\int_{\mathbb{R}^n} |\partial_jf|^2 \\
   &\quad = 4\pi^2\int_{\mathbb{R}^n} \lVert \xi \rVert^2\,|\mathsf{F}f(\xi)|^2\,d\xi
   \end{aligned}
   $$
   이다. $f$가 실수값이면 왼쪽은 [[vector-fields-and-forms|그래디언트]]로 적은 $\int_{\mathbb{R}^n} \lVert \operatorname{grad} f \rVert^2$이다.
4. (한쪽만 좋은 경우) $f$가 절대적분가능하고, $g$가 연속이고 절대적분가능하며 $\mathsf{F}g$도 절대적분가능하면, (2)의 두 곱은 절대적분가능하고 (2)의 등식이 성립한다. $f$는 연속이나 유계가 아니어도 된다.
:::

:::english
The operations of complex numbers, the conjugate and the absolute value are those of their entries. $\lVert \xi \rVert$ is the norm of the standard inner product on $\mathbb{R}^n$ and $n$ is a natural number. Absolute integrability, integrals and partial derivatives of complex-valued functions are those of the entry on integrals of complex-valued functions over open sets, and the Fourier transform $\mathsf{F}$ is that of the entry on the Fourier transform on $\mathbb{R}^n$. In this entry we say that a function $f : \mathbb{R}^n \to \mathbb{C}$ satisfies **condition (P)** if it is continuous, bounded and absolutely integrable on $\mathbb{R}^n$. Elements of $\mathcal{S}(\mathbb{R}^n)$ and continuous functions that are $0$ outside a compact set satisfy condition (P).

1. (**Plancherel formula**) If $f$ satisfies condition (P), then $|f|^2$ and $|\mathsf{F}f|^2$ are absolutely integrable and
   $$
   \int_{\mathbb{R}^n} |f|^2 = \int_{\mathbb{R}^n} |\mathsf{F}f|^2.
   $$
2. (Two functions) If $f$ and $g$ satisfy condition (P), then $f\overline{g}$ and $\mathsf{F}f\,\overline{\mathsf{F}g}$ are absolutely integrable and
   $$
   \int_{\mathbb{R}^n} f\,\overline{g} = \int_{\mathbb{R}^n} \mathsf{F}f\,\overline{\mathsf{F}g}.
   $$
3. (Gradient) If $f$ is continuously differentiable and $f$ and $\partial_1f, \dots, \partial_nf$ all satisfy condition (P), then $\lVert \xi \rVert^2|\mathsf{F}f(\xi)|^2$ is absolutely integrable and
   $$
   \begin{aligned}
   &\sum_{j=1}^{n}\int_{\mathbb{R}^n} |\partial_jf|^2 \\
   &\quad = 4\pi^2\int_{\mathbb{R}^n} \lVert \xi \rVert^2\,|\mathsf{F}f(\xi)|^2\,d\xi.
   \end{aligned}
   $$
   If $f$ is real-valued, the left side is $\int_{\mathbb{R}^n} \lVert \operatorname{grad} f \rVert^2$.
4. (When only one side is good) If $f$ is absolutely integrable, and $g$ is continuous and absolutely integrable with $\mathsf{F}g$ also absolutely integrable, then the two products in (2) are absolutely integrable and the equality of (2) holds. $f$ need not be continuous or bounded.
:::

## 직관

벡터의 길이의 제곱은 어느 정규직교 기저로 적어도 같습니다. 평면파 $\exp(2\pi i\langle x, \xi \rangle)$들을 서로 직교하는 방향으로 보면 $\mathsf{F}f(\xi)$는 그 방향의 좌표이고, 플랑셰렐 공식은 좌표로 잰 길이의 제곱이 원래 길이의 제곱과 같다는 말입니다. 물리에서는 전체 에너지를 공간에서 더하나 진동수마다 더하나 같다고 읽습니다.

지수에 $2\pi$를 넣은 덕에 앞에 상수가 붙지 않습니다. 지수에 $2\pi$를 넣지 않고 적분도 상수로 나누지 않는 책에서는 변환 쪽에 $(2\pi)^{-n}$이 붙습니다.

(3)은 편미분이 $2\pi i\xi_j$를 곱하는 일이라는 것과 (1)을 합친 것입니다. 기울기의 에너지는 높은 진동수일수록 크게 셈한 에너지입니다.

## 증명

:::idea
$|\mathsf{F}f|^2$의 적분이 유한한지를 미리 알 수 없으므로 $\exp(-\pi t\lVert \xi \rVert^2)$을 곱해 둔다. 그러면 순서를 바꾸어 $\int \overline{f}(f * \mathsf{K}^n_t)$가 된다. $t$를 $0$으로 보낼 때 왼쪽은 단조수렴, 오른쪽은 $|f|$의 상수배로 누르는 지배수렴을 쓴다.
:::

:::hint
$\overline{\mathsf{F}f(\xi)}$를 $\overline{f}$의 적분으로 적고 반전 공식의 (2)와 견주어 보아라.
:::

:::proof
**(1).** $|f| \le M$이라 하자. $|f|^2 \le M|f|$이므로 $|f|^2$은 절대적분가능하다. $t > 0$에 대하여
$$
I(t) = \int_{\mathbb{R}^n} |\mathsf{F}f(\xi)|^2\exp(-\pi t\lVert \xi \rVert^2)\,d\xi
$$
로 둔다. $\mathsf{F}f$는 유계이므로 유한하다. $\overline{\mathsf{F}f(\xi)} = \int \overline{f(y)}\exp(2\pi i\langle y, \xi \rangle)\,dy$를 넣으면 $I(t)$는 $\xi \frown y$의 함수
$$
\begin{aligned}
&\mathsf{F}f(\xi)\exp(-\pi t\lVert \xi \rVert^2) \\
&\quad \cdot \overline{f(y)}\exp(2\pi i\langle y, \xi \rangle)
\end{aligned}
$$
의 반복적분이다. 이 함수는 연속이고 절댓값이 $|\mathsf{F}f(\xi)|\exp(-\pi t\lVert \xi \rVert^2)$과 $|f(y)|$의 곱이므로 순서를 바꿀 수 있다([[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]의 (3)의 (ii)). [[fourier-inversion-on-rn|ℝⁿ 의 푸리에 반전 공식]]의 (2)에 의해
$$
I(t) = \int_{\mathbb{R}^n} \overline{f(y)}\,(f * \mathsf{K}^n_t)(y)\,dy
$$
이다.

$t = 1/k$로 두고 자연수 $k$를 키운다. $|\mathsf{F}f|^2\exp(-\pi\lVert \xi \rVert^2/k)$은 $0$ 이상이고 $k$에 대하여 단조증가하며 모든 점에서 $|\mathsf{F}f|^2$으로 수렴하므로, [[decreasing-limits-of-integrals|0 으로 줄어드는 함수열의 적분]]의 (3)의 (i)에 의해 $I(1/k)$는 $[0, \infty]$에서 $\int |\mathsf{F}f|^2$으로 수렴한다. 한편 $f$는 연속이고 유계이므로 $f * \mathsf{K}^n_t = \mathsf{K}^n_t * f$이고, 그 절댓값은 $M\int \mathsf{K}^n_t = M$ 이하이며, $f * \mathsf{K}^n_{1/k}$는 콤팩트 집합마다 고르게 $f$로 수렴한다([[convolution-on-rn|ℝⁿ 의 합성곱]]의 (2), (1), (5)의 (iii)). 따라서 $\overline{f}(f * \mathsf{K}^n_{1/k})$는 $M|f|$로 눌리고 콤팩트 집합마다 고르게 $|f|^2$으로 수렴하므로, 같은 앞 항목의 (3)의 (iii)에 의해 $I(1/k)$는 $\int |f|^2$으로 수렴한다. 두 극한은 같다.

**(2).** $|f\overline{g}| \le \frac{1}{2}(|f|^2 + |g|^2)$이고 변환 쪽도 같으므로 두 곱은 절대적분가능하다. 복소수 $z$, $w$에 대하여
$$
\begin{aligned}
4z\overline{w} &= |z + w|^2 - |z - w|^2 \\
&\quad + i|z + iw|^2 - i|z - iw|^2
\end{aligned}
$$
이다. $f + g$, $f - g$, $f + ig$, $f - ig$는 모두 조건 (P)를 만족하고 그 변환은 $\mathsf{F}f + \mathsf{F}g$, $\mathsf{F}f - \mathsf{F}g$, $\mathsf{F}f + i\mathsf{F}g$, $\mathsf{F}f - i\mathsf{F}g$이므로, (1)을 네 번 쓰면 결론이 나온다.

**(3).** [[fourier-transform-and-derivatives-on-rn|ℝⁿ 의 푸리에 변환과 미분]]의 (1)에 의해 $\mathsf{F}(\partial_jf)(\xi) = 2\pi i\xi_j\,\mathsf{F}f(\xi)$이다. (1)을 $\partial_jf$에 쓰면 $\int |\partial_jf|^2 = 4\pi^2\int \xi_j^2|\mathsf{F}f(\xi)|^2\,d\xi$이고 오른쪽은 유한하다. $j$에 대해 더한다.

**(4).** $G = \overline{\mathsf{F}g}$는 연속이고 절대적분가능하다. $g$는 모든 점에서 연속이므로 반전 공식([[fourier-inversion-on-rn|ℝⁿ 의 푸리에 반전 공식]]의 (3))의 켤레를 잡으면 모든 $x$에서
$$
\begin{aligned}
\overline{g(x)} &= \int_{\mathbb{R}^n} \overline{\mathsf{F}g(\xi)} \\
&\qquad \cdot \exp(-2\pi i\langle x, \xi \rangle)\,d\xi \\
&= \mathsf{F}G(x)
\end{aligned}
$$
이다. 곱셈 공식(그 항목의 (1))을 $f$와 $G$에 쓰면 $\int f\,\mathsf{F}G = \int (\mathsf{F}f)G$이고, 이것이 결론이다. 두 곱의 절대적분가능성도 거기에 들어 있다.
:::

## 예시와 반례

:::example[가우스 함수로 상수 맞추기]
$f(x) = \exp(-\pi t\lVert x \rVert^2)$이면 $\int |f|^2 = (2t)^{-n/2}$입니다. $\mathsf{F}f = \mathsf{K}^n_t$이므로
$$
\begin{aligned}
\int |\mathsf{F}f|^2 &= t^{-n}\int \exp\Bigl(-\frac{2\pi\lVert \xi \rVert^2}{t}\Bigr)d\xi \\
&= t^{-n}\Bigl(\frac{t}{2}\Bigr)^{n/2} = (2t)^{-n/2}
\end{aligned}
$$
로 같습니다. (3)도 확인할 수 있습니다. $n = 1$, $t = 1$이면 $\int |f'|^2 = 4\pi^2\int x^2\exp(-2\pi x^2)\,dx$이고 $\mathsf{F}f = f$이므로 오른쪽과 같은 식입니다.
:::

:::example[(4)로 지시함수와 가우스 함수의 곱을 적분하기]
$n = 1$이고 $f$가 $[-\frac{1}{2}, \frac{1}{2}]$의 지시함수, $g(x) = \exp(-\pi x^2)$이라 합시다. $f$는 연속이 아니지만 (4)에 의해
$$
\begin{aligned}
&\int_{-1/2}^{1/2} \exp(-\pi x^2)\,dx \\
&\quad = \int_{-\infty}^{\infty} \frac{\sin(\pi\xi)}{\pi\xi}\exp(-\pi\xi^2)\,d\xi
\end{aligned}
$$
입니다. $\xi = 0$에서 피적분함수의 값은 $1$로 둡니다.
:::

:::counterexample[켤레를 빼면 등식이 깨진다]
$n = 1$이고 $f(x) = g(x) = \exp(2\pi ix)\exp(-\pi x^2)$이라 합시다. $\mathsf{F}f(\xi) = \exp(-\pi(\xi - 1)^2)$이므로 $\int (\mathsf{F}f)^2 = \frac{1}{\sqrt{2}}$입니다. 그러나
$$
\begin{aligned}
&\int f^2 \\
&\quad = \int \exp(4\pi ix)\exp(-2\pi x^2)\,dx \\
&\quad = \frac{1}{\sqrt{2}}\exp(-2\pi)
\end{aligned}
$$
입니다. 켤레를 쓰면 두 쪽 모두 $\frac{1}{\sqrt{2}}$입니다.
:::

:::counterexample[절대적분가능하지만 제곱의 적분이 무한대인 연속함수]
$n = 1$이고 자연수 $k$마다 $[k, k + k^{-4}]$에 높이가 $k^2$인 삼각형 모양의 봉우리를 놓고 나머지에서 $0$인 연속함수 $f$를 생각합시다. 봉우리 하나의 적분은 $\frac{1}{2}k^{-2}$이므로 $f$는 절대적분가능합니다. $f^2$의 봉우리 하나의 적분은 $\frac{1}{3}k^4 \cdot k^{-4} = \frac{1}{3}$이므로 $\int f^2 = \infty$입니다. 조건 (P)에서 유계를 빼면 (1)의 두 적분이 유한하다는 결론이 깨집니다.
:::

## 확인 질문

:::check[f 가 조건 (P)를 만족하고 𝖥f 가 영함수이면 f 는 무엇인가?]
(1)에 의해 $\int |f|^2 = 0$이고 $|f|^2$은 연속이므로 $f = 0$입니다. 이것은 반전 공식의 유일성과 같은 결론입니다.
:::

:::check[(3)의 오른쪽에서 크게 셈해지는 진동수는 어느 쪽인가?]
$\lVert \xi \rVert^2$이 곱해지므로 높은 진동수입니다. $f(x)$를 $f(\lambda x)$로 바꾸면 $\int |f|^2$은 $\lambda^{-n}$배, 그래디언트의 제곱의 적분은 $\lambda^{2-n}$배가 되어 비가 $\lambda^2$배로 커집니다.
:::
