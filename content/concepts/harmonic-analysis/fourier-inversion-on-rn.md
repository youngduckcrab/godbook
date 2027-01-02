---
title: ℝⁿ 의 푸리에 반전 공식
title_en: Fourier Inversion on ℝⁿ
aliases: [여러 변수의 푸리에 반전 공식, ℝⁿ 의 푸리에 변환의 유일성, 역푸리에 변환, Fourier inversion theorem on R^n]
kind: theorem
field: harmonic-analysis
msc: ["42B10"]
level: grad
summary: "함수와 그 푸리에 변환이 모두 ℝⁿ 에서 절대적분가능하면, 함수가 연속인 점마다 변환에서 값을 되찾는다. 따라서 변환이 같은 두 연속함수는 같고, 급감소함수의 공간에서 푸리에 변환은 전단사이다."
requires: [complex-field, modulus-of-complex-number, complex-exponential-function, laws-of-exponential-function, injective-surjective-bijective, standard-inner-product, norm-in-inner-product-space, partial-differential-equation, parameter-integrals-over-open-sets, fourier-inversion-formula, complex-valued-integrals-over-open-sets, rapidly-decreasing-functions-on-rn, fourier-transform-on-rn, fourier-transform-and-derivatives-on-rn, convolution-on-rn]
proof: full
sources:
  - ref: laugesen-harmonic-analysis
    loc: "16장 Fourier transforms in L¹(ℝ^d), and Fourier inversion, Definition 16.1, Theorem 16.2 (p.95), 증명 (p.96); 15장 Fourier integrals: summability in norm, 식 (15.20) (p.91), 식 (15.21)과 (15.22) (p.93); 14장, Convolution facts 의 4번 (p.86)"
    checked: original
    note: "출처는 지수에 2π 를 넣지 않아 반전 공식 앞에 (2π)^{−d} 이 붙는다. (3)은 Theorem 16.2 의 (a), (4)는 식 (15.22), (2)는 Convolution facts 의 4번을 가우스 핵에 쓴 식 (15.20)과 맞대응한다. 출처는 페예르 핵으로 L¹ 수렴을 얻고 부분열의 거의 모든 점에서의 수렴을 거친다. 이 항목은 가우스 핵을 쓰고, 연속인 점 하나에서의 수렴으로 값을 되찾는다. 출처의 (a)는 f 가 연속이라는 것도 결론에 넣고, 이 항목의 (3)은 f 의 값을 그대로 두고 f 가 연속인 점에서 말한다."
  - ref: dionne-partial-differential-equations
    loc: "Fourier Transforms 절, Proposition distr_inv_four_transf, distributions.tex:1410–1419, Proposition distr_frr_tempT 의 1번, distributions.tex:1648–1652"
    checked: original
    note: "출처는 f 와 그 변환이 적분가능하면 거의 모든 점에서 반전 공식이 성립한다는 것과, 푸리에 변환이 급감소함수의 공간에서 전단사라는 것을 증명 없이 진술한다. 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
복소수의 연산은 [[complex-field]], 복소 지수함수 $\exp$는 [[complex-exponential-function]]의 것이다. $\langle x, \xi \rangle$는 [[standard-inner-product|ℝⁿ 의 표준내적]], $\lVert x \rVert$는 그 [[norm-in-inner-product-space|노름]]이고 $n$은 자연수이다. 복소수값 함수의 절대적분가능과 적분, 편도함수는 [[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]], 푸리에 변환 $\mathsf{F}$와 가우스 핵 $\mathsf{K}^n_t$는 [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]], 합성곱 $*$는 [[convolution-on-rn|ℝⁿ 의 합성곱]], $\mathcal{S}(\mathbb{R}^n)$과 번호 열 $\alpha$에 대한 $\xi_\alpha$, $|\alpha|$는 [[rapidly-decreasing-functions-on-rn|ℝⁿ 의 급감소함수]]의 것이다. 아래에서 $f, g : \mathbb{R}^n \to \mathbb{C}$는 절대적분가능하고 $x \in \mathbb{R}^n$이다.

1. (곱셈 공식) $f\,\mathsf{F}g$와 $(\mathsf{F}f)g$는 절대적분가능하고
   $$
   \int_{\mathbb{R}^n} f\,\mathsf{F}g = \int_{\mathbb{R}^n} (\mathsf{F}f)\,g
   $$
   이다.
2. (가우스 함수를 곱한 반전) 모든 실수 $t > 0$에서
   $$
   \begin{aligned}
   &(f * \mathsf{K}^n_t)(x) \\
   &\quad = \int_{\mathbb{R}^n} \mathsf{F}f(\xi)\exp(2\pi i\langle x, \xi \rangle) \\
   &\qquad \cdot \exp(-\pi t\lVert \xi \rVert^2)\,d\xi
   \end{aligned}
   $$
   이다. $f$와 $\mathsf{F}f$에 다른 가정은 없다.
3. (**반전 공식**) $\mathsf{F}f$도 절대적분가능하면, $f$가 연속인 모든 점 $x$에서
   $$
   \begin{aligned}
   &f(x) \\
   &\quad = \int_{\mathbb{R}^n} \mathsf{F}f(\xi)\exp(2\pi i\langle x, \xi \rangle)\,d\xi
   \end{aligned}
   $$
   이다. $n = 1$인 경우는 [[fourier-inversion-formula|푸리에 반전 공식]]과 같은 식이다.
4. (유일성) 모든 $\xi \in \mathbb{R}^n$에서 $\mathsf{F}f(\xi) = \mathsf{F}g(\xi)$이면, $f$와 $g$가 모두 연속인 모든 점 $x$에서 $f(x) = g(x)$이다.
5. (급감소함수) $f$에 $\mathsf{F}f$를 대응시키는 함수 $\mathcal{S}(\mathbb{R}^n) \to \mathcal{S}(\mathbb{R}^n)$은 [[injective-surjective-bijective|전단사]]이다. $f \in \mathcal{S}(\mathbb{R}^n)$이면 모든 $x$에서 $\mathsf{F}(\mathsf{F}f)(x) = f(-x)$이다.
6. (변환 쪽에서 함수 만들기) $w : \mathbb{R}^n \to \mathbb{C}$가 상자마다 적분가능하고 $m$이 $0$ 이상인 정수라 하자.
   - (i) $w$와 $\lVert \xi \rVert^mw(\xi)$가 절대적분가능하면
     $$
     \begin{aligned}
     &u(x) \\
     &\quad = \int_{\mathbb{R}^n} w(\xi) \\
     &\qquad \cdot \exp(2\pi i\langle x, \xi \rangle)\,d\xi
     \end{aligned}
     $$
     로 정한 $u : \mathbb{R}^n \to \mathbb{C}$는 $m$번 연속미분가능하고, 길이가 $m$ 이하인 모든 번호 열 $\alpha$에서
     $$
     \begin{aligned}
     &\partial_\alpha u(x) \\
     &\quad = \int_{\mathbb{R}^n} (2\pi i)^{|\alpha|}\xi_\alpha w(\xi) \\
     &\qquad \cdot \exp(2\pi i\langle x, \xi \rangle)\,d\xi
     \end{aligned}
     $$
     이다.
   - (ii) (시각이 있는 경우) $I \subseteq \mathbb{R}$가 열린구간이고, $a : \mathbb{R}^n \times I \to \mathbb{C}$를 둘째 변수 $t$로 $r$번 미분한 $\partial_t^ra$가 $r = 0, 1, \dots, m$에서 모두 있고 $\mathbb{R}^n \times I$에서 연속이라 하자. 또 모든 $t_0 \in I$에 대하여 $\rho > 0$과, 상자마다 적분가능하고 $0 \le v$, $\int_{\mathbb{R}^n} v < \infty$인 $v : \mathbb{R}^n \to \mathbb{R}$가 있어, $|t - t_0| < \rho$인 모든 $t \in I$, 모든 $\xi$, 모든 $r \in \{0, \dots, m\}$에서
     $$
     \begin{aligned}
     &(1 + \lVert \xi \rVert)^{m - r} \\
     &\quad \cdot |\partial_t^ra(\xi, t)|\,|w(\xi)| \le v(\xi)
     \end{aligned}
     $$
     라 하자. 그러면
     $$
     \begin{aligned}
     &u(x, t) \\
     &\quad = \int_{\mathbb{R}^n} a(\xi, t)w(\xi) \\
     &\qquad \cdot \exp(2\pi i\langle x, \xi \rangle)\,d\xi
     \end{aligned}
     $$
     로 정한 $u$는 $\mathbb{R}^{n+1}$의 열린집합 $\mathbb{R}^n \times I$에서 $m$번 연속미분가능하고, $x$의 번호로 된 번호 열 $\alpha$와 정수 $r \ge 0$이 $|\alpha| + r \le m$이면
     $$
     \begin{aligned}
     &\partial_\alpha\partial_t^ru(x, t) \\
     &\quad = \int_{\mathbb{R}^n} (2\pi i)^{|\alpha|}\xi_\alpha \\
     &\qquad \cdot \partial_t^ra(\xi, t)\,w(\xi) \\
     &\qquad \cdot \exp(2\pi i\langle x, \xi \rangle)\,d\xi
     \end{aligned}
     $$
     이다.
:::

:::english
The operations of complex numbers and the complex exponential function $\exp$ are those of their entries. $\langle x, \xi \rangle$ is the standard inner product on $\mathbb{R}^n$, $\lVert x \rVert$ its norm, and $n$ is a natural number. Absolute integrability, integrals and partial derivatives of complex-valued functions are those of the entry on integrals of complex-valued functions over open sets; the Fourier transform $\mathsf{F}$ and the Gauss kernel $\mathsf{K}^n_t$ those of the entry on the Fourier transform on $\mathbb{R}^n$; the convolution $*$ that of the entry on convolution on $\mathbb{R}^n$; and $\mathcal{S}(\mathbb{R}^n)$ and $\xi_\alpha$, $|\alpha|$ for an index sequence $\alpha$ those of the entry on rapidly decreasing functions on $\mathbb{R}^n$. Below, $f, g : \mathbb{R}^n \to \mathbb{C}$ are absolutely integrable and $x \in \mathbb{R}^n$.

1. (Multiplication formula) $f\,\mathsf{F}g$ and $(\mathsf{F}f)g$ are absolutely integrable and
   $$
   \int_{\mathbb{R}^n} f\,\mathsf{F}g = \int_{\mathbb{R}^n} (\mathsf{F}f)\,g.
   $$
2. (Inversion with a Gaussian factor) For every real $t > 0$
   $$
   \begin{aligned}
   &(f * \mathsf{K}^n_t)(x) \\
   &\quad = \int_{\mathbb{R}^n} \mathsf{F}f(\xi)\exp(2\pi i\langle x, \xi \rangle) \\
   &\qquad \cdot \exp(-\pi t\lVert \xi \rVert^2)\,d\xi.
   \end{aligned}
   $$
   Nothing else is assumed of $f$ and $\mathsf{F}f$.
3. (**Inversion formula**) If $\mathsf{F}f$ is also absolutely integrable, then at every point $x$ at which $f$ is continuous
   $$
   \begin{aligned}
   &f(x) \\
   &\quad = \int_{\mathbb{R}^n} \mathsf{F}f(\xi)\exp(2\pi i\langle x, \xi \rangle)\,d\xi.
   \end{aligned}
   $$
   For $n = 1$ this is the same formula as in the entry on the Fourier inversion formula.
4. (Uniqueness) If $\mathsf{F}f(\xi) = \mathsf{F}g(\xi)$ for all $\xi \in \mathbb{R}^n$, then $f(x) = g(x)$ at every point $x$ at which $f$ and $g$ are both continuous.
5. (Rapidly decreasing functions) The function $\mathcal{S}(\mathbb{R}^n) \to \mathcal{S}(\mathbb{R}^n)$ that assigns $\mathsf{F}f$ to $f$ is bijective. If $f \in \mathcal{S}(\mathbb{R}^n)$, then $\mathsf{F}(\mathsf{F}f)(x) = f(-x)$ for all $x$.
6. (Building functions on the transform side) Let $w : \mathbb{R}^n \to \mathbb{C}$ be integrable on every box and $m$ a nonnegative integer.
   - (i) If $w$ and $\lVert \xi \rVert^mw(\xi)$ are absolutely integrable, then the function $u : \mathbb{R}^n \to \mathbb{C}$ defined by
     $$
     \begin{aligned}
     &u(x) \\
     &\quad = \int_{\mathbb{R}^n} w(\xi) \\
     &\qquad \cdot \exp(2\pi i\langle x, \xi \rangle)\,d\xi
     \end{aligned}
     $$
     is $m$ times continuously differentiable, and for every index sequence $\alpha$ of length at most $m$
     $$
     \begin{aligned}
     &\partial_\alpha u(x) \\
     &\quad = \int_{\mathbb{R}^n} (2\pi i)^{|\alpha|}\xi_\alpha w(\xi) \\
     &\qquad \cdot \exp(2\pi i\langle x, \xi \rangle)\,d\xi.
     \end{aligned}
     $$
   - (ii) (With time) Let $I \subseteq \mathbb{R}$ be an open interval and let $a : \mathbb{R}^n \times I \to \mathbb{C}$ be such that the $r$th derivative $\partial_t^ra$ in the second variable $t$ exists and is continuous on $\mathbb{R}^n \times I$ for $r = 0, 1, \dots, m$. Suppose also that for every $t_0 \in I$ there are $\rho > 0$ and $v : \mathbb{R}^n \to \mathbb{R}$, integrable on every box, with $0 \le v$ and $\int_{\mathbb{R}^n} v < \infty$, such that for all $t \in I$ with $|t - t_0| < \rho$, all $\xi$ and all $r \in \{0, \dots, m\}$
     $$
     \begin{aligned}
     &(1 + \lVert \xi \rVert)^{m - r} \\
     &\quad \cdot |\partial_t^ra(\xi, t)|\,|w(\xi)| \le v(\xi).
     \end{aligned}
     $$
     Then the function $u$ defined by
     $$
     \begin{aligned}
     &u(x, t) \\
     &\quad = \int_{\mathbb{R}^n} a(\xi, t)w(\xi) \\
     &\qquad \cdot \exp(2\pi i\langle x, \xi \rangle)\,d\xi
     \end{aligned}
     $$
     is $m$ times continuously differentiable on the open set $\mathbb{R}^n \times I$ of $\mathbb{R}^{n+1}$, and if an index sequence $\alpha$ of indices of $x$ and an integer $r \ge 0$ satisfy $|\alpha| + r \le m$, then
     $$
     \begin{aligned}
     &\partial_\alpha\partial_t^ru(x, t) \\
     &\quad = \int_{\mathbb{R}^n} (2\pi i)^{|\alpha|}\xi_\alpha \\
     &\qquad \cdot \partial_t^ra(\xi, t)\,w(\xi) \\
     &\qquad \cdot \exp(2\pi i\langle x, \xi \rangle)\,d\xi.
     \end{aligned}
     $$
:::

## 직관

푸리에 변환은 함수에 평면파가 얼마씩 들어 있는지를 잽니다. 반전 공식은 그 무게대로 평면파를 다시 더하면 원래 함수가 나온다는 말입니다. 곧바로 계산하려 들면 $\int\int f(y)\exp(2\pi i\langle x - y, \xi \rangle)\,dy\,d\xi$에서 $\xi$의 적분이 수렴하지 않아 순서를 바꿀 수 없습니다.

그래서 먼저 $\exp(-\pi t\lVert \xi \rVert^2)$을 곱해 높은 진동수를 눌러 둡니다. 그러면 모든 적분이 있고, 결과는 $f$를 가우스 핵으로 조금 번지게 한 $f * \mathsf{K}^n_t$입니다. $t$를 $0$으로 보내면 한쪽은 $f(x)$로, 다른 쪽은 반전 공식의 적분으로 갑니다.

(6)은 이 방향을 해를 만드는 데 쓰는 도구입니다. 변환한 방정식을 풀어 얻은 $\xi$의 함수를 적분에 넣으면 후보가 나오고, 그것을 몇 번 편미분해도 되는지는 $\xi$가 클 때 얼마나 빨리 주는지가 정합니다.

## 증명

:::idea
(1)은 $f(x)g(\xi)\exp(-2\pi i\langle x, \xi \rangle)$의 반복적분의 순서를 바꾼 것이다. (2)는 (1)에서 $g$를 진동하는 가우스 함수로 둔 것이고, (3)은 (2)에서 $t$를 $0$으로 보낸 것이다. (4)는 $f - g$에 (3)을, (5)는 (3)을 두 번 쓴다. (6)은 매개변수 적분의 미분이다.
:::

:::hint
$\xi$에서의 값이 $\exp(2\pi i\langle x, \xi \rangle)\exp(-\pi t\lVert \xi \rVert^2)$인 함수의 푸리에 변환의 $y$에서의 값은 무엇인가?
:::

:::hint
$\mathsf{F}f = \mathsf{F}g$일 때 $\mathsf{F}(f - g)$는 절대적분가능한가?
:::

:::proof
**(1).** $x \frown \xi$에서의 값이 $f(x)g(\xi)\exp(-2\pi i\langle x, \xi \rangle)$인 함수는 곱꼴의 함수와 연속함수의 곱이므로 상자마다 적분가능하고, 단면도 그렇다. 그 절댓값은 $|f(x)||g(\xi)|$이므로 [[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]의 (3)의 (ii)에 의해 두 차례의 반복적분이 같다. $\xi$로 먼저 적분하면 $\int f\,\mathsf{F}g$, $x$로 먼저 적분하면 $\int (\mathsf{F}f)g$이다.

**(2).** $g(\xi) = \exp(2\pi i\langle x, \xi \rangle)\exp(-\pi t\lVert \xi \rVert^2)$으로 둔다. [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]]의 (2)와 (5)에 의해 $\mathsf{F}g(y) = \mathsf{K}^n_t(y - x) = \mathsf{K}^n_t(x - y)$이다. 따라서 (1)의 왼쪽은 $\int f(y)\mathsf{K}^n_t(x - y)\,dy = (f * \mathsf{K}^n_t)(x)$이고 오른쪽은 진술의 적분이다.

**(3).** (2)에서 $t = 1/k$($k$는 자연수)로 두고 $k$를 키운다. $f$가 $x$에서 연속이므로 왼쪽은 [[convolution-on-rn|ℝⁿ 의 합성곱]]의 (5)의 (iii)에 의해 $f(x)$로 수렴한다. 오른쪽의 피적분함수는 절댓값이 $|\mathsf{F}f|$ 이하이다. 또 $\lVert \xi \rVert \le R$이면 $0 \le 1 - \exp(-\pi\lVert \xi \rVert^2/k) \le \pi R^2/k$이고([[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)) $\mathsf{F}f$는 유계이므로, 피적분함수는 콤팩트 집합마다 고르게 수렴한다. 그러므로 [[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]의 (3)의 (iii)에 의해 오른쪽은 (3)의 오른쪽으로 수렴한다.

**(4).** $h = f - g$는 절대적분가능하고 $\mathsf{F}h = 0$이다. 영함수는 절대적분가능하므로 $h$가 연속인 모든 점에서 (3)에 의해 $h(x) = 0$이다.

**(5).** $f \in \mathcal{S}(\mathbb{R}^n)$이면 [[fourier-transform-and-derivatives-on-rn|ℝⁿ 의 푸리에 변환과 미분]]의 (4)에 의해 $\mathsf{F}f \in \mathcal{S}(\mathbb{R}^n)$이므로 (3)을 쓸 수 있다. $x$ 자리에 $-x$를 넣으면 $f(-x) = \mathsf{F}(\mathsf{F}f)(x)$이다. 단사인 것은 (4)이다. 전사인 것을 보이자. $g \in \mathcal{S}(\mathbb{R}^n)$에 대하여 $f(x) = \mathsf{F}g(-x)$로 두면 $f \in \mathcal{S}(\mathbb{R}^n)$이고, [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]]의 (3)에서 $A = -I$로 두면 $\mathsf{F}f(\xi) = \mathsf{F}(\mathsf{F}g)(-\xi) = g(\xi)$이다.

**(6).** (ii)를 보인다. $\mathbb{R}^n \times I$는 $\mathbb{R}^{n+1}$의 열린집합이다. [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (3)을 복소수값 함수로 옮긴 것에서 $G = \mathbb{R}^n \times I$, $U = \mathbb{R}^n$, $\mathcal{A} = \mathcal{A}^{\le m}$, $k((x, t), \xi) = a(\xi, t)\exp(2\pi i\langle x, \xi \rangle)$로 둔다. 길이가 $m$ 이하인 번호 열 가운데 $t$의 번호가 $r$번 나오고 나머지가 차례로 번호 열 $\alpha$를 이루는 것을 보자. $k$는 $t$만의 함수와 $x$만의 함수의 곱이므로($\xi$를 고정할 때) 그 편도함수는 순서와 무관하게
$$
\begin{aligned}
&(2\pi i)^{|\alpha|}\xi_\alpha\,\partial_t^ra(\xi, t) \\
&\quad \cdot \exp(2\pi i\langle x, \xi \rangle)
\end{aligned}
$$
이고 $((x, t), \xi)$에 대하여 연속이다. $|\xi_\alpha| \le (1 + \lVert \xi \rVert)^{|\alpha|} \le (1 + \lVert \xi \rVert)^{m-r}$이므로 $w$와 곱한 것은 $|t - t_0| < \rho$에서 $(2\pi)^mv(\xi)$로 눌린다. 곧 국소적으로 지배된다.

(i)은 $t$가 없는 경우이고 같은 방법으로 보인다. 누르는 함수는 $|\xi_\alpha| \le \lVert \xi \rVert^{|\alpha|} \le 1 + \lVert \xi \rVert^m$에서 얻는 $(2\pi)^m(1 + \lVert \xi \rVert^m)|w(\xi)|$이다.
:::

## 예시와 반례

:::example[변환을 거꾸로 읽어 새 변환을 얻기]
$n = 1$에서 $\exp(-2\pi|x|)$의 변환은 $\frac{1}{\pi(1 + \xi^2)}$입니다. 둘 다 연속이고 절대적분가능하므로 (3)에 의해
$$
\begin{aligned}
&\int_{-\infty}^{\infty} \frac{\exp(2\pi ix\xi)}{\pi(1 + \xi^2)}\,d\xi \\
&\quad = \exp(-2\pi|x|)
\end{aligned}
$$
입니다. $x = 0$이면 $\int \frac{1}{1 + \xi^2}\,d\xi = \pi$입니다. 곱꼴로 만들면 $\mathbb{R}^2$에서 $\frac{1}{(1 + x_1^2)(1 + x_2^2)}$의 변환이 $\pi^2\exp(-2\pi|\xi_1| - 2\pi|\xi_2|)$라는 것도 나옵니다.
:::

:::example[두 번 연속미분가능한 진동]
$f$가 $n + 3$번 연속미분가능하고 콤팩트 집합 밖에서 $0$이라 합시다. [[fourier-transform-and-derivatives-on-rn|ℝⁿ 의 푸리에 변환과 미분]]의 (3)에 의해 $|\mathsf{F}f(\xi)| \le C(1 + \lVert \xi \rVert)^{-n-3}$입니다. (6)의 (ii)에서 $w = \mathsf{F}f$, $a(\xi, t) = \cos(2\pi\lVert \xi \rVert t)$, $m = 2$로 둡니다. $|\partial_t^ra| \le (2\pi\lVert \xi \rVert)^r$이므로 $4\pi^2C(1 + \lVert \xi \rVert)^{-n-1}$이 모든 $t$에서 누릅니다. 따라서 $u$는 $\mathbb{R}^n \times \mathbb{R}$에서 두 번 연속미분가능하고, 적분 안에서 미분하면 $\partial_t^2u = \operatorname{lap} u$입니다. 반전 공식에 의해 $u(x, 0) = f(x)$입니다.
:::

:::counterexample[한 점에서 값을 바꾸면 그 점에서는 되찾지 못한다]
$n = 1$이고 $f(0) = 5$, $x \ne 0$에서 $f(x) = \exp(-\pi x^2)$이라 합시다. 한 점의 값은 적분에 영향을 주지 않으므로 $\mathsf{F}f(\xi) = \exp(-\pi\xi^2)$이고, (3)의 오른쪽은 $x = 0$에서 $1$입니다. $f(0) = 5$와 다릅니다. (3)과 (4)가 연속인 점에서만 말하는 까닭입니다.
:::

:::counterexample[변환이 절대적분가능하지 않은 함수]
$n = 1$이고 $f$가 $[-\frac{1}{2}, \frac{1}{2}]$의 지시함수이면 $\mathsf{F}f(\xi) = \frac{\sin(\pi\xi)}{\pi\xi}$는 절대적분가능하지 않으므로 (3)의 적분이 정해지지 않습니다. $f$는 $x = 0$에서 연속이지만 (3)을 쓸 수 없습니다. (2)는 이 $f$에도 쓸 수 있고, $x = 0$에서 $t$를 $0$으로 보내면 $1$을 줍니다.
:::

## 확인 질문

:::check[푸리에 변환을 네 번 하면 급감소함수는 어떻게 되는가?]
원래 함수로 돌아옵니다. 두 번 하면 $f(-x)$이고, 이것을 다시 두 번 하면 $f(x)$입니다.
:::

:::check[f 가 연속이고 절대적분가능하며 𝖥f 도 절대적분가능하면, f 는 무한대에서 0 으로 가는가?]
그렇습니다. (3)에 의해 $f(-x) = \mathsf{F}(\mathsf{F}f)(x)$이고 $\mathsf{F}f$는 연속이고 절대적분가능하므로 [[fourier-transform-and-derivatives-on-rn|ℝⁿ 의 푸리에 변환과 미분]]의 (5)를 $\mathsf{F}f$에 쓸 수 있습니다.
:::
