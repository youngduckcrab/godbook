---
title: ℝⁿ 의 푸리에 변환과 미분
title_en: The Fourier Transform and Differentiation on ℝⁿ
aliases: [편미분의 푸리에 변환, 여러 변수의 푸리에 변환과 매끄러움, Fourier transform of partial derivatives]
kind: theorem
field: harmonic-analysis
msc: ["42B10"]
level: grad
summary: "푸리에 변환은 j번째 편미분을 2πi 와 j번째 좌표의 곱으로, 좌표 곱하기를 편미분으로 바꾼다. 그래서 함수가 매끄러울수록 변환은 빨리 줄고, 함수가 빨리 줄수록 변환은 매끄럽다. 급감소함수의 변환은 급감소함수이다."
requires: [complex-field, modulus-of-complex-number, complex-triangle-inequality, standard-inner-product, norm-in-inner-product-space, finite-sum-of-reals, partial-differential-equation, smooth-bump-functions, mollification-in-l2, integral-on-an-open-set, parameter-integrals-over-open-sets, complex-valued-integrals-over-open-sets, rapidly-decreasing-functions-on-rn, fourier-transform-on-rn, fourier-inversion-formula]
proof: full
sources:
  - ref: laugesen-harmonic-analysis
    loc: "14장 Fourier transforms: basic properties, Theorem 14.10 과 그 증명 (pp.83–84), Theorem 14.11 과 그 증명 (pp.84–85), Lemma 14.5, 14.6, Corollary 14.7 (p.81), Table 14.1 (p.82), Example 14.14 (p.86)"
    checked: original
    note: "(1)과 (2)의 m = 1 인 경우는 Theorem 14.10 의 (a)와 (b), (3)의 m = 1 인 경우는 Theorem 14.11 의 (b), (5)는 Corollary 14.7 과 맞대응한다. 출처는 지수에 2π 를 넣지 않고 르베그 적분을 쓴다. 출처는 (a)를 C_c^1 의 함수(더 일반으로는 W^{1,1} 의 함수)에 대해 부분적분으로 보인다. 이 항목은 콤팩트 집합 밖에서 0 이라는 가정이 없는 C^1 함수를 범프 함수로 잘라 얻는다. (5)의 증명도 다르다. 출처는 L¹ 에서 평행이동이 연속이라는 것을 쓰고, 이 항목은 매끄러운 함수로 어림한 뒤 (3)을 쓴다. Example 14.14 는 (1 − |x|)₊ 의 변환이 |ξ|^{−2} 의 크기로 준다는 것이고, (3)의 m ≥ n + 1 이 꼭 필요한지 묻는 확인 질문과 같은 발상이다. Table 14.1 의 셋째 줄은 e^{−|x|} 의 변환이고, 반례 '천천히 줄면 변환에 뾰족한 점이 생긴다'는 그것을 거꾸로 읽은 것이다. (3)의 m 이 일반인 경우의 증명은 이 사이트에서 썼다."
  - ref: dionne-partial-differential-equations
    loc: "Fourier Transforms 절, Proposition FTLofPs 의 3번, distributions.tex:1380–1384, Proposition distr_C0_four_transf, distributions.tex:1405–1408, Proposition distr_four_f 와 그 증명, distributions.tex:1505–1575, Proposition distr_frr_tempT 의 1번, distributions.tex:1648–1652"
    checked: original
    note: "출처는 C_c^m 의 함수의 편도함수의 변환, 적분가능한 함수의 변환이 무한대에서 0 으로 간다는 것, 급감소함수의 변환이 급감소함수라는 것을 진술한다. 첫째의 증명은 독자에게 맡기고 나머지 둘에는 증명이 없다. C_c^∞ 의 함수의 변환이 급감소한다는 것은 Proposition distr_four_f 에서 증명한다. 출처의 지수에는 2π 가 없으므로 (2πi)^r ξ_α 의 자리에 (iξ)^α 가 온다. FTLofPs 의 3번에는 두 공식의 다항식이 모두 (−ix)^α 로 적혀 있다. 이 항목의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
복소수의 연산은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\langle x, \xi \rangle$는 [[standard-inner-product|ℝⁿ 의 표준내적]], $\lVert x \rVert$는 그 [[norm-in-inner-product-space|노름]]이고, $n$은 자연수이다. 푸리에 변환 $\mathsf{F}$와 괄호 안에 식을 적는 기호는 [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]], 복소수값 함수의 편도함수와 적분은 [[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]], $\mathcal{S}(\mathbb{R}^n)$과 번호 열 $\alpha$에 대한 $x_\alpha$, $|\alpha|$는 [[rapidly-decreasing-functions-on-rn|ℝⁿ 의 급감소함수]]의 것이다. 두 번 연속미분가능한 $f : \mathbb{R}^n \to \mathbb{C}$에 대하여 $\operatorname{lap} f = \sum_{j=1}^{n} \partial_j\partial_jf$로 쓴다. 아래에서 $f : \mathbb{R}^n \to \mathbb{C}$는 절대적분가능하고, $j \in \{1, \dots, n\}$, $\xi \in \mathbb{R}^n$이며, $m$은 자연수이다.

1. (편미분의 변환) $f$가 연속미분가능하고 $\partial_jf$가 절대적분가능하면
   $$
   \mathsf{F}(\partial_jf)(\xi) = 2\pi i\xi_j\,\mathsf{F}f(\xi)
   $$
   이다. $f$가 무한대에서 $0$으로 간다는 가정은 없다.
2. (변환의 편미분) $x$에서의 값이 $\lVert x \rVert^mf(x)$인 함수도 절대적분가능하면, $\mathsf{F}f$는 $m$번 연속미분가능하고 길이가 $m$ 이하인 모든 번호 열 $\alpha$에서
   $$
   \begin{aligned}
   &\partial_\alpha \mathsf{F}f(\xi) \\
   &\quad = \mathsf{F}\bigl((-2\pi i)^{|\alpha|}x_\alpha f(x)\bigr)(\xi)
   \end{aligned}
   $$
   이다.
3. (매끄러움과 감소) $f$가 $m$번 연속미분가능하고 길이가 $m$ 이하인 모든 번호 열 $\alpha$에서 $\partial_\alpha f$가 절대적분가능하면, 그런 모든 $\alpha$에서 $\mathsf{F}(\partial_\alpha f)(\xi) = (2\pi i)^{|\alpha|}\xi_\alpha\,\mathsf{F}f(\xi)$이고, 실수 $C$가 있어 모든 $\xi$에서
   $$
   |\mathsf{F}f(\xi)| \le C(1 + \lVert \xi \rVert)^{-m}
   $$
   이다. 여기에 더해 $r$이 $0$ 이상인 정수이고 $m \ge n + 1 + r$이면 $\mathsf{F}f$와 $\lVert \xi \rVert^r\mathsf{F}f(\xi)$는 $\mathbb{R}^n$에서 절대적분가능하다. $f$가 $m$번 연속미분가능하고 어떤 콤팩트 집합 밖에서 $0$이면 첫 문장의 가정이 성립한다.
4. (급감소함수) $f \in \mathcal{S}(\mathbb{R}^n)$이면 $\mathsf{F}f \in \mathcal{S}(\mathbb{R}^n)$이고, 모든 번호 열 $\alpha$에서 (2)와 (3)의 등식이 성립한다. 특히
   $$
   \mathsf{F}(\operatorname{lap} f)(\xi) = -4\pi^2\lVert \xi \rVert^2\,\mathsf{F}f(\xi)
   $$
   이다.
5. (무한대에서) $f$가 연속이면 $\lVert \xi \rVert$가 커질 때 $\mathsf{F}f(\xi)$는 $0$으로 간다. 곧 모든 양수 $\varepsilon$에 대하여 실수 $R$이 있어 $\lVert \xi \rVert \ge R$인 모든 $\xi$에서 $|\mathsf{F}f(\xi)| \le \varepsilon$이다.
:::

:::english
The operations and the absolute value of complex numbers are those of their entries. $\langle x, \xi \rangle$ is the standard inner product on $\mathbb{R}^n$, $\lVert x \rVert$ its norm, and $n$ is a natural number. The Fourier transform $\mathsf{F}$, with the notation of a formula in parentheses, is that of the entry on the Fourier transform on $\mathbb{R}^n$; partial derivatives and integrals of complex-valued functions are those of the entry on integrals of complex-valued functions over open sets; $\mathcal{S}(\mathbb{R}^n)$ and $x_\alpha$, $|\alpha|$ for an index sequence $\alpha$ are those of the entry on rapidly decreasing functions on $\mathbb{R}^n$. For a twice continuously differentiable $f : \mathbb{R}^n \to \mathbb{C}$ we write $\operatorname{lap} f = \sum_{j=1}^{n} \partial_j\partial_jf$. Below, $f : \mathbb{R}^n \to \mathbb{C}$ is absolutely integrable, $j \in \{1, \dots, n\}$, $\xi \in \mathbb{R}^n$, and $m$ is a natural number.

1. (Transform of a partial derivative) If $f$ is continuously differentiable and $\partial_jf$ is absolutely integrable, then
   $$
   \mathsf{F}(\partial_jf)(\xi) = 2\pi i\xi_j\,\mathsf{F}f(\xi).
   $$
   It is not assumed that $f$ tends to $0$ at infinity.
2. (Partial derivatives of the transform) If the function with value $\lVert x \rVert^mf(x)$ at $x$ is also absolutely integrable, then $\mathsf{F}f$ is $m$ times continuously differentiable and for every index sequence $\alpha$ of length at most $m$
   $$
   \begin{aligned}
   &\partial_\alpha \mathsf{F}f(\xi) \\
   &\quad = \mathsf{F}\bigl((-2\pi i)^{|\alpha|}x_\alpha f(x)\bigr)(\xi).
   \end{aligned}
   $$
3. (Smoothness and decay) If $f$ is $m$ times continuously differentiable and $\partial_\alpha f$ is absolutely integrable for every index sequence $\alpha$ of length at most $m$, then $\mathsf{F}(\partial_\alpha f)(\xi) = (2\pi i)^{|\alpha|}\xi_\alpha\,\mathsf{F}f(\xi)$ for all such $\alpha$, and there is a real $C$ such that for all $\xi$
   $$
   |\mathsf{F}f(\xi)| \le C(1 + \lVert \xi \rVert)^{-m}.
   $$
   If moreover $r$ is a nonnegative integer and $m \ge n + 1 + r$, then $\mathsf{F}f$ and $\lVert \xi \rVert^r\mathsf{F}f(\xi)$ are absolutely integrable on $\mathbb{R}^n$. If $f$ is $m$ times continuously differentiable and $0$ outside some compact set, the hypothesis of the first sentence holds.
4. (Rapidly decreasing functions) If $f \in \mathcal{S}(\mathbb{R}^n)$, then $\mathsf{F}f \in \mathcal{S}(\mathbb{R}^n)$ and the equalities of (2) and (3) hold for every index sequence $\alpha$. In particular
   $$
   \mathsf{F}(\operatorname{lap} f)(\xi) = -4\pi^2\lVert \xi \rVert^2\,\mathsf{F}f(\xi).
   $$
5. (At infinity) If $f$ is continuous, then $\mathsf{F}f(\xi)$ tends to $0$ as $\lVert \xi \rVert$ grows: for every positive $\varepsilon$ there is a real $R$ such that $|\mathsf{F}f(\xi)| \le \varepsilon$ for all $\xi$ with $\lVert \xi \rVert \ge R$.
:::

## 직관

평면파 $\exp(2\pi i\langle x, \xi \rangle)$를 $x_j$로 편미분하면 자기 자신에 $2\pi i\xi_j$를 곱한 것이 됩니다. 함수를 평면파들의 겹침으로 보면 편미분은 각 평면파의 계수에 $2\pi i\xi_j$를 곱하는 일입니다. 상수 계수 편미분방정식이 변환 뒤에 나눗셈이나 상미분방정식으로 바뀌는 것이 이 사실 때문입니다.

두 방향의 교환은 서로 거울처럼 맞섭니다. $f$가 매끄러우면 높은 진동수가 적으므로 $\mathsf{F}f$가 빨리 줄고, $f$가 빨리 줄면 $\mathsf{F}f$가 매끄럽습니다. 급감소함수는 두 조건을 모두 가지므로 변환해도 그대로 급감소함수입니다.

(3)에서 $m \ge n + 1$이 나오는 까닭은 $\mathbb{R}^n$에서 적분하려면 $\lVert \xi \rVert^{-n}$보다 빨리 줄어야 하기 때문입니다. 차원이 높을수록 매끄러움이 더 많이 필요합니다.

## 증명

:::idea
(1)은 범프 함수 $\chi(x/m)$을 곱해 부분적분하고 $m$을 키운다. 잘라 낸 자국은 $\frac{1}{m}$배로 작다. (2)는 매개변수 적분의 미분이다. (3)은 (1)을 되풀이해 $|\xi_\alpha\,\mathsf{F}f|$를 누르고 $(1 + \sum_j |\xi_j|)^m$을 펼친다. (5)는 콤팩트 집합 밖에서 $0$인 매끄러운 함수로 어림한다.
:::

:::hint
$\chi(x/m)f$를 편미분하면 두 항이 나온다. 둘째 항의 적분을 $\int |f|$로 어림하면 $m$은 어디에 남는가?
:::

:::hint
(3)에서 $(1 + |\xi_1| + \cdots + |\xi_n|)^m$을 펼쳤을 때 나오는 항 하나하나를 어떤 번호 열 $\alpha$의 $|\xi_\alpha|$로 적을 수 있는가? 그 길이는 얼마까지인가?
:::

:::proof
$e_\xi(x) = \exp(-2\pi i\langle x, \xi \rangle)$로 쓴다. $|e_\xi| = 1$이고 $\partial_je_\xi = -2\pi i\xi_je_\xi$이다. 지배수렴은 [[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]의 (3)의 (iii)을 말한다. [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (2)에 의해 $C(0, 1)$에서 $1$이고 $B(0, 2)$ 밖에서 $0$이며 $0 \le \chi \le 1$인 매끄러운 $\chi : \mathbb{R}^n \to \mathbb{R}$가 있다. 자연수 $k$에 대하여 $\chi_k(x) = \chi(x/k)$로 둔다.

**(1).** $\chi_kf$는 연속미분가능하고 콤팩트 집합 밖에서 $0$이므로, 부분적분(같은 항목의 (5))에 의해
$$
\begin{aligned}
&\int_{\mathbb{R}^n} \partial_j(\chi_kf)\,e_\xi \\
&\quad = 2\pi i\xi_j\int_{\mathbb{R}^n} \chi_kf\,e_\xi
\end{aligned}
$$
이다. 왼쪽의 $\partial_j(\chi_kf)$는 $\chi_k\,\partial_jf + \frac{1}{k}(\partial_j\chi)(x/k)f$이다. $B$가 $|\partial_j\chi|$의 상계이면 둘째 항과 $e_\xi$의 곱의 적분은 절댓값이 $\frac{B}{k}\int |f|$ 이하이므로 $k$가 커지면 $0$으로 간다. 모든 콤팩트 집합 위에서 $k$가 충분히 크면 $\chi_k = 1$이고, $|\chi_k\,\partial_jf\,e_\xi| \le |\partial_jf|$, $|\chi_kf\,e_\xi| \le |f|$이므로 지배수렴에 의해 나머지 두 적분은 $\mathsf{F}(\partial_jf)(\xi)$와 $\mathsf{F}f(\xi)$로 수렴한다.

**(2).** 매개변수 적분([[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (3)을 복소수값 함수로 옮긴 것)을 $k(\xi, x) = e_\xi(x)$, $w = f$, $\mathcal{A} = \mathcal{A}^{\le m}$으로 쓴다. $\xi$에 대한 편도함수는 $\partial_\alpha k(\xi, x) = (-2\pi i)^{|\alpha|}x_\alpha e_\xi(x)$이고 연속이다. $|\alpha| \le m$이면 $|x_\alpha| \le \lVert x \rVert^{|\alpha|} \le 1 + \lVert x \rVert^m$이므로
$$
\begin{aligned}
&|\partial_\alpha k(\xi, x)f(x)| \\
&\quad \le (2\pi)^m\bigl(1 + \lVert x \rVert^m\bigr)|f(x)|
\end{aligned}
$$
이고, 오른쪽은 $\xi$와 무관하며 적분이 유한하다. 그러므로 $\mathsf{F}f$는 $m$번 연속미분가능하고 적분 안에서 편미분할 수 있다.

**(3).** 길이 $|\alpha|$에 대한 귀납으로 등식을 보인다. $\alpha = \emptyset$이면 분명하다. $|\alpha| \ge 1$이면 $\alpha = (j, \beta)$로 첫 번호를 떼어 $\partial_\alpha f = \partial_j(\partial_\beta f)$이고, $\partial_\beta f$는 연속미분가능하며 $\partial_\beta f$와 $\partial_\alpha f$는 절대적분가능하므로 (1)과 귀납 가정에서 등식이 나온다. $2\pi \ge 1$이므로
$$
|\xi_\alpha|\,|\mathsf{F}f(\xi)| \le \int_{\mathbb{R}^n} |\partial_\alpha f|
$$
이다. 한편 $\lVert \xi \rVert \le \sum_{j=1}^{n} |\xi_j|$이므로 $(1 + \lVert \xi \rVert)^m \le (1 + |\xi_1| + \cdots + |\xi_n|)^m$이다. 오른쪽을 펼치면 $(n + 1)^m$개의 항이 나오고, 각 항은 $m$개의 괄호에서 하나씩 고른 수의 곱이므로 $1$을 고른 자리를 빼면 길이가 $m$ 이하인 번호 열 $\alpha$의 $|\xi_\alpha|$이다. $M$이 길이가 $m$ 이하인 모든 $\alpha$에 대한 $\int |\partial_\alpha f|$의 최댓값이면
$$
(1 + \lVert \xi \rVert)^m\,|\mathsf{F}f(\xi)| \le (n + 1)^mM
$$
이다.

$m \ge n + 1 + r$이면 $\lVert \xi \rVert^r|\mathsf{F}f(\xi)| \le C(1 + \lVert \xi \rVert)^{-(m - r)}$이고 $m - r > n$이므로 [[rapidly-decreasing-functions-on-rn|ℝⁿ 의 급감소함수]]의 (1)에 의해 절대적분가능하다. $\mathsf{F}f$ 자신은 같은 부등식에서 $r = 0$으로 둔 것이다. $f$가 콤팩트 집합 $K$ 밖에서 $0$이면 $\partial_\alpha f$는 연속이고 $K$ 밖에서 $0$이므로 절대적분가능하다.

**(4).** [[rapidly-decreasing-functions-on-rn|ℝⁿ 의 급감소함수]]의 (2)의 (iv)에 의해 모든 $x_\beta\,\partial_\alpha f$와 $\lVert x \rVert^{2m}f$가 절대적분가능하므로 (2)와 (3)을 모든 $m$에서 쓸 수 있다. 따라서 $\mathsf{F}f$는 매끄럽다. $\alpha$가 번호 열이면 $g(x) = (-2\pi i)^{|\alpha|}x_\alpha f(x)$는 급감소함수이고 $\partial_\alpha\mathsf{F}f = \mathsf{F}g$이다. $0$ 이상인 정수 $N$에 대하여 $g$에 (3)을 $m = 2N + 1$로 쓰면 $(1 + \lVert \xi \rVert^2)^N \le (1 + \lVert \xi \rVert)^{2N}$이므로 $(1 + \lVert \xi \rVert^2)^N|\partial_\alpha\mathsf{F}f(\xi)|$는 유계이다. 마지막 식은 (3)을 $\alpha = (j, j)$에 쓰고 $j$에 대해 더한 것이다.

**(5).** $\varepsilon > 0$이라 하자. 지배수렴에 의해 $\int |f - \chi_kf| \le \frac{\varepsilon}{3}$인 $k$가 있다. $g = \chi_kf$는 연속이고 콤팩트 집합 밖에서 $0$이다. [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 (4)의 (iii)을 $\operatorname{Re} g$와 $\operatorname{Im} g$에 쓰면, 콤팩트 집합 $K'$과, $K'$ 밖에서 $0$이고 $\mathbb{R}^n$에서 $g$로 고르게 수렴하는 매끄러운 함수들을 얻는다. $Q$가 $K'$과 $g$의 값이 $0$이 아닌 점을 모두 품는 닫힌 상자이면, 이런 함수 $\psi$에서 $\int |g - \psi| \le \operatorname{vol}(Q)\sup|g - \psi|$이므로([[integral-on-an-open-set|열린집합 위의 적분]]의 (5)의 (ii)) $\int |g - \psi| \le \frac{\varepsilon}{3}$인 $\psi$가 있다. (3)을 $m = 1$로 $\psi$에 쓰면 $|\mathsf{F}\psi(\xi)| \le C(1 + \lVert \xi \rVert)^{-1}$인 $C$가 있으므로 $\lVert \xi \rVert \ge R$이면 $|\mathsf{F}\psi(\xi)| \le \frac{\varepsilon}{3}$인 $R$이 있다. 그런 $\xi$에서
$$
\begin{aligned}
|\mathsf{F}f(\xi)| &\le \int |f - g| + \int |g - \psi| \\
&\quad + |\mathsf{F}\psi(\xi)| \le \varepsilon
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[가우스 함수에 좌표를 곱한 함수의 변환]
$G(x) = \exp(-\pi\lVert x \rVert^2)$이면 $\mathsf{F}G = G$이고 $\partial_jG = -2\pi x_jG$입니다. (1)에 의해 $-2\pi\,\mathsf{F}(x_jG)(\xi) = 2\pi i\xi_jG(\xi)$이므로 $\mathsf{F}(x_jG)(\xi) = -i\xi_jG(\xi)$입니다. (2)로 계산해도 $\partial_j\mathsf{F}G(\xi) = -2\pi i\,\mathsf{F}(x_jG)(\xi)$에서 같은 답이 나옵니다.
:::

:::example[방정식이 나눗셈이 되는 경우]
$g \in \mathcal{S}(\mathbb{R}^n)$이 주어지고 $u \in \mathcal{S}(\mathbb{R}^n)$이 $u - \operatorname{lap} u = g$를 만족한다고 합시다. (4)에 의해 $(1 + 4\pi^2\lVert \xi \rVert^2)\,\mathsf{F}u(\xi) = \mathsf{F}g(\xi)$이므로
$$
\mathsf{F}u(\xi) = \frac{\mathsf{F}g(\xi)}{1 + 4\pi^2\lVert \xi \rVert^2}
$$
입니다. 분모가 $0$이 되지 않는 것이 이 방정식을 풀기 쉽게 만듭니다. $-\operatorname{lap} u = g$라면 분모가 $4\pi^2\lVert \xi \rVert^2$이어서 $\xi = 0$에서 나눌 수 없습니다.
:::

:::counterexample[점프가 있으면 편미분의 변환 공식이 깨진다]
$n = 1$이고 $f$가 $[0, 1]$의 지시함수라 합시다. $0$과 $1$이 아닌 모든 점에서 $f' = 0$이므로 $f'$의 변환을 계산하면 $0$입니다. 그러나 $2\pi i\xi\,\mathsf{F}f(\xi) = 1 - \exp(-2\pi i\xi)$는 $\xi$가 정수가 아니면 $0$이 아닙니다. (1)의 연속미분가능 조건은 점 두 개에서도 어길 수 없습니다.
:::

:::counterexample[천천히 줄면 변환에 뾰족한 점이 생긴다]
$n = 1$이고 $f(x) = \frac{1}{1 + x^2}$이라 합시다. $\exp(-2\pi|x|)$의 변환이 $\frac{1}{\pi(1 + \xi^2)}$이므로 [[fourier-inversion-formula|푸리에 반전 공식]]에 의해 $\mathsf{F}f(\xi) = \pi\exp(-2\pi|\xi|)$입니다. $|x|f(x)$가 절대적분가능하지 않아 (2)의 가정이 깨지고, 실제로 $\mathsf{F}f$는 $0$에서 미분가능하지 않습니다.
:::

## 확인 질문

:::check[(3)의 m ≥ n + 1 은 변환이 절대적분가능하기 위해 꼭 필요한가?]
아닙니다. $n = 1$에서 $|x| \le 1$이면 $1 - |x|$, 그 밖에서 $0$인 함수는 연속미분가능하지 않지만 변환은 $\bigl(\frac{\sin(\pi\xi)}{\pi\xi}\bigr)^2$이고 절대적분가능합니다. (3)은 충분조건만 줍니다.
:::

:::check[f 와 그 편도함수가 (1)의 가정을 만족하면 $\mathsf{F}f$ 는 $\xi_j$ 쪽으로 어떻게 주는가?]
$2\pi|\xi_j||\mathsf{F}f(\xi)| \le \int |\partial_jf|$이므로 $|\xi_j|$가 커질 때 $\frac{1}{|\xi_j|}$의 상수배 이하입니다. 다른 좌표 쪽으로는 (1)만으로 아무 말도 할 수 없습니다.
:::
