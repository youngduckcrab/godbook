---
title: ℝⁿ 의 급감소함수
title_en: Rapidly Decreasing Functions on ℝⁿ
aliases: [ℝⁿ 의 슈바르츠 함수, 여러 변수의 급감소함수, 슈바르츠 공간, Schwartz function on R^n, Schwartz space]
kind: definition
field: harmonic-analysis
msc: ["42B10", "46F05"]
level: grad
summary: "모든 편도함수가 어떤 다항식을 곱해도 유계인 매끄러운 함수를 ℝⁿ 의 급감소함수라 한다. 이 함수들은 편미분, 다항식 곱하기, 곱, 아핀 치환에 닫혀 있고, 그 편도함수까지 모두 ℝⁿ 에서 절대적분가능하다."
requires: [complex-field, modulus-of-complex-number, complex-triangle-inequality, real-power, laws-of-exponential-function, p-integrals, derivative-of-complex-valued-function, function-of-moderate-decrease, rapidly-decreasing-function, norm-in-inner-product-space, operator-norm, square-integrable-functions-on-an-open-set, partial-differential-equation, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, smooth-map-on-a-subset, integral-on-an-open-set, iterated-integrals-on-open-sets, complex-valued-integrals-over-open-sets]
sources:
  - ref: dionne-partial-differential-equations
    loc: "Fourier Transforms 절, distributions.tex:1453–1503 (정의와 적분가능성), Proposition DD_S_IncDense 의 1번, distributions.tex:1580–1586"
    checked: original
    note: "출처는 모든 다중지표 α, β 에서 x^α ∂^β f 가 유계인 매끄러운 f 로 급감소함수를 정한다. 이 항목은 x^α 대신 (1 + ‖x‖²)^N 을 쓰고 편도함수를 번호 열로 적는다. (1 + ‖x‖²)^N 은 다항식이고 |x^α| ≤ (1 + ‖x‖²)^{|α|} 이므로 두 조건은 같다. 출처는 적분가능성을 ‖x‖^{2k}|f| 가 유계이고 2k > n 이면 ‖x‖^{−2k} 이 공 밖에서 적분된다는 것으로 얻는다. 이 항목의 (1)은 좌표마다의 곱으로 누르므로 구면좌표를 쓰지 않는다. C_c^∞ 가 급감소함수에 들어 있다는 것은 출처의 Proposition 의 1번에 있고 거기에는 증명이 없다."
  - ref: limani-uncertainty-principle
    loc: "4.1절 The Fourier transform on the real line (pp.75–76)"
    checked: original
    note: "한 변수의 급감소함수의 정의이고, (4)가 말하는 n = 1 의 경우이다. 이 사이트의 급감소함수 항목이 이 출처를 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
복소수의 연산은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 복소수값 함수의 매끄러움, $\partial_\alpha f$, 절대적분가능, $\int_{\mathbb{R}^n}$은 [[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]의 것이고, 번호 열과 그 길이는 [[partial-differential-equation|편미분방정식과 고전적 해]]의 것이다. $\lVert x \rVert$는 표준내적의 [[norm-in-inner-product-space|노름]]이고, $n$은 자연수이다. 길이가 $r$인 번호 열 $\alpha = (i_1, \dots, i_r)$와 $x \in \mathbb{R}^n$에 대하여
$$
x_\alpha = x_{i_1}x_{i_2}\cdots x_{i_r}
$$
로 쓰고 $|\alpha| = r$로 쓴다. $x_\emptyset = 1$이다. 복소수 계수로 $x_\alpha$들을 유한 번 더한 함수를 $\mathbb{R}^n$ 위의 **다항식**이라 한다.

**급감소함수.** 함수 $f : \mathbb{R}^n \to \mathbb{C}$가 **급감소함수**(rapidly decreasing function) 또는 슈바르츠 함수라는 것은 정확히 $f$가 매끄럽고, 모든 번호 열 $\alpha$와 $0$ 이상인 모든 정수 $N$에 대하여 실수 $B$가 있어 모든 $x \in \mathbb{R}^n$에서
$$
(1 + \lVert x \rVert^2)^N\,|\partial_\alpha f(x)| \le B
$$
일 때이다. 급감소함수 전체의 집합을 $\mathcal{S}(\mathbb{R}^n)$으로 쓴다.

**다항식으로 눌리는 함수.** 매끄러운 함수 $h : \mathbb{R}^n \to \mathbb{C}$가 모든 번호 열 $\alpha$에서 어떤 실수 $C$와 $0$ 이상인 정수 $N$으로 $|\partial_\alpha h(x)| \le C(1 + \lVert x \rVert^2)^N$을 모든 $x$에서 만족하면, $h$의 편도함수가 모두 **다항식으로 눌린다**고 한다. $C$와 $N$은 $\alpha$에 따라 달라도 된다.

다음이 성립한다.

1. (적분의 잣대) 실수 $q$가 $q > n$이면 $x$에서의 값이 $(1 + \lVert x \rVert)^{-q}$인 함수는 $\mathbb{R}^n$에서 절대적분가능하고
   $$
   \int_{\mathbb{R}^n} (1 + \lVert x \rVert)^{-q}\,dx \le \Bigl(\frac{2n}{q - n}\Bigr)^n
   $$
   이다. 또 $\int_{\mathbb{R}^n} (1 + \lVert x \rVert^2)^{-n}\,dx \le \pi^n$이다.
2. (연산) $f, g \in \mathcal{S}(\mathbb{R}^n)$이라 하자.
   - (i) $f + g$, 복소수배 $cf$, $\overline{f}$, $fg$와 모든 $\partial_\alpha f$는 $\mathcal{S}(\mathbb{R}^n)$의 원소이다.
   - (ii) $A$가 $\mathbb{R}^n$의 가역인 선형사상이고 $b \in \mathbb{R}^n$이면 $x$에서의 값이 $f(Ax + b)$인 함수는 $\mathcal{S}(\mathbb{R}^n)$의 원소이다.
   - (iii) $h$의 편도함수가 모두 다항식으로 눌리면 $hf \in \mathcal{S}(\mathbb{R}^n)$이다. 다항식과, $a \in \mathbb{R}^n$에 대한 $\exp(2\pi i\langle a, x \rangle)$는 그런 $h$이다.
   - (iv) 다항식 $P$와 번호 열 $\alpha$에 대하여 $P\,\partial_\alpha f$는 연속이고 유계이며, $P\,\partial_\alpha f$와 $|P\,\partial_\alpha f|^2$은 $\mathbb{R}^n$에서 절대적분가능하다.
3. (예) $C_c^\infty(\mathbb{R}^n)$의 원소는 급감소함수이다. 실수부와 허수부가 $C_c^\infty(\mathbb{R}^n)$의 원소인 복소수값 함수도 그렇다. 실수 $t > 0$에 대하여 $x$에서의 값이 $\exp(-\pi t\lVert x \rVert^2)$인 함수는 급감소함수이다.
4. ($n = 1$) $\mathbb{R}^1$의 점 $se_1$을 실수 $s$와 같이 보면, $f : \mathbb{R}^1 \to \mathbb{C}$가 이 항목의 급감소함수인 것은 정확히 $s$의 함수 $f(se_1)$이 [[rapidly-decreasing-function|급감소함수]]의 뜻으로 급감소할 때이다.
:::

:::english
The operations of complex numbers and the absolute value are those of their entries. Smoothness of complex-valued functions, $\partial_\alpha f$, absolute integrability and $\int_{\mathbb{R}^n}$ are those of the entry on integrals of complex-valued functions over open sets, and index sequences and their length are those of the entry on partial differential equations. $\lVert x \rVert$ is the norm of the standard inner product and $n$ is a natural number. For an index sequence $\alpha = (i_1, \dots, i_r)$ of length $r$ and $x \in \mathbb{R}^n$ we write
$$
x_\alpha = x_{i_1}x_{i_2}\cdots x_{i_r}
$$
and $|\alpha| = r$. We have $x_\emptyset = 1$. A finite sum of the $x_\alpha$ with complex coefficients is called a **polynomial** on $\mathbb{R}^n$.

**Rapidly decreasing functions.** A function $f : \mathbb{R}^n \to \mathbb{C}$ is a **rapidly decreasing function**, or Schwartz function, exactly when $f$ is smooth and for every index sequence $\alpha$ and every integer $N \ge 0$ there is a real $B$ such that for all $x \in \mathbb{R}^n$
$$
(1 + \lVert x \rVert^2)^N\,|\partial_\alpha f(x)| \le B.
$$
The set of all rapidly decreasing functions is written $\mathcal{S}(\mathbb{R}^n)$.

**Functions bounded by polynomials.** If a smooth function $h : \mathbb{R}^n \to \mathbb{C}$ satisfies, for every index sequence $\alpha$, $|\partial_\alpha h(x)| \le C(1 + \lVert x \rVert^2)^N$ for all $x$ with some real $C$ and some integer $N \ge 0$, we say that all partial derivatives of $h$ are **bounded by polynomials**. $C$ and $N$ may depend on $\alpha$.

The following hold.

1. (A yardstick for integration) If $q$ is a real number with $q > n$, the function with value $(1 + \lVert x \rVert)^{-q}$ at $x$ is absolutely integrable on $\mathbb{R}^n$ and
   $$
   \int_{\mathbb{R}^n} (1 + \lVert x \rVert)^{-q}\,dx \le \Bigl(\frac{2n}{q - n}\Bigr)^n.
   $$
   Also $\int_{\mathbb{R}^n} (1 + \lVert x \rVert^2)^{-n}\,dx \le \pi^n$.
2. (Operations) Let $f, g \in \mathcal{S}(\mathbb{R}^n)$.
   - (i) $f + g$, the complex multiples $cf$, $\overline{f}$, $fg$ and all $\partial_\alpha f$ are elements of $\mathcal{S}(\mathbb{R}^n)$.
   - (ii) If $A$ is an invertible linear map of $\mathbb{R}^n$ and $b \in \mathbb{R}^n$, the function with value $f(Ax + b)$ at $x$ is an element of $\mathcal{S}(\mathbb{R}^n)$.
   - (iii) If all partial derivatives of $h$ are bounded by polynomials, then $hf \in \mathcal{S}(\mathbb{R}^n)$. Polynomials, and $\exp(2\pi i\langle a, x \rangle)$ for $a \in \mathbb{R}^n$, are such $h$.
   - (iv) For a polynomial $P$ and an index sequence $\alpha$, $P\,\partial_\alpha f$ is continuous and bounded, and $P\,\partial_\alpha f$ and $|P\,\partial_\alpha f|^2$ are absolutely integrable on $\mathbb{R}^n$.
3. (Examples) The elements of $C_c^\infty(\mathbb{R}^n)$ are rapidly decreasing, and so are complex-valued functions whose real and imaginary parts are elements of $C_c^\infty(\mathbb{R}^n)$. For real $t > 0$ the function with value $\exp(-\pi t\lVert x \rVert^2)$ at $x$ is rapidly decreasing.
4. ($n = 1$) Identify the point $se_1$ of $\mathbb{R}^1$ with the real number $s$. Then $f : \mathbb{R}^1 \to \mathbb{C}$ is rapidly decreasing in the sense of this entry exactly when the function $f(se_1)$ of $s$ is rapidly decreasing in the sense of the entry on rapidly decreasing functions.
:::

## 직관

푸리에 변환은 편미분을 다항식 곱하기로, 다항식 곱하기를 편미분으로 바꿉니다. 이 둘을 마음대로 되풀이하려면 몇 번을 하더라도 적분이 있는 함수들의 모임이 필요합니다. 급감소함수는 바로 그 조건을 정의로 삼은 것입니다. 편미분을 아무리 해도, 그 뒤에 아무리 높은 차수의 다항식을 곱해도 유계로 남습니다.

유계로 남는다는 말에서 적분가능성이 나오는 까닭은 간단합니다. 다항식 $(1 + \lVert x \rVert^2)^n$을 하나 더 곱해도 유계라면, 원래 함수는 $(1 + \lVert x \rVert^2)^{-n}$의 상수배로 눌립니다. (1)이 이 잣대가 적분된다는 것을 말합니다.

(1)에서 경계는 $q = n$입니다. 차원이 높을수록 멀리 있는 영역이 넓어지므로 더 빨리 줄어야 적분됩니다. 증명은 구면좌표 대신 $(1 + \lVert x \rVert)^n$이 좌표마다의 $1 + |x_j|$를 모두 곱한 것 이상이라는 것을 씁니다. 그러면 $n$개의 한 변수 적분으로 나뉩니다.

## 증명

:::idea
(1)은 $(1 + \lVert x \rVert)^q \ge \prod_j (1 + |x_j|)^{q/n}$으로 누르고 곱꼴의 적분을 쓴다. (2)에서는 $\partial_j(hf) = (\partial_jh)f + h\,\partial_jf$의 두 항이 다시 같은 꼴이라는 것으로 길이에 대한 귀납을 한다. (3)의 가우스 함수는 편미분이 다항식을 곱하는 일이다.
:::

:::hint
(2)의 (iii)을 번호 열의 길이 $r$에 대한 귀납으로 보이려면, 귀납 가정을 $h$와 $f$ 하나씩이 아니라 조건을 만족하는 모든 $h$와 모든 $f$에 대하여 세워야 한다. 왜 그런가?
:::

:::proof
**(1).** 모든 $j$에서 $|x_j| \le \lVert x \rVert$이므로 $(1 + \lVert x \rVert)^n \ge \prod_{j=1}^{n}(1 + |x_j|)$이다. $p = q/n > 1$로 두고 양쪽을 $p$제곱하면([[real-power|양수의 실수 거듭제곱]]의 (6)의 (ii))
$$
(1 + \lVert x \rVert)^{-q} \le \prod_{j=1}^{n}(1 + |x_j|)^{-p}
$$
이다. [[p-integrals|p-적분]]의 (1)에서 $a = 1$로 두고 옮기면 $\int_0^\infty (1 + s)^{-p}\,ds = \frac{1}{p - 1}$이므로 $\int_{\mathbb{R}} (1 + |s|)^{-p}\,ds = \frac{2}{p - 1} = \frac{2n}{q - n}$이다. 곱꼴의 적분([[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (4))을 좌표의 개수에 대한 귀납으로 쓰면 오른쪽의 적분은 이 수의 $n$제곱이다. 왼쪽은 연속이므로 비교([[integral-on-an-open-set|열린집합 위의 적분]]의 (4)의 (i))가 결론을 준다.

같은 방법으로 $1 + x_j^2 \le 1 + \lVert x \rVert^2$이므로 $(1 + \lVert x \rVert^2)^{-n} \le \prod_{j=1}^{n}(1 + x_j^2)^{-1}$이고, $\int_{\mathbb{R}} \frac{1}{1 + s^2}\,ds = \pi$이므로([[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (1)의 (i)) 둘째 부등식이 나온다.

**(2).** $\sigma(x) = 1 + \lVert x \rVert^2$으로 쓴다.

(iii) 다음을 $r$에 대한 귀납으로 보인다. *편도함수가 모두 다항식으로 눌리는 모든 $h$와 모든 $f \in \mathcal{S}(\mathbb{R}^n)$, 길이가 $r$인 모든 번호 열 $\alpha$, $0$ 이상인 모든 정수 $N$에 대하여 $\sigma^N|\partial_\alpha(hf)|$는 유계이다.* $r = 0$이면 $|h| \le C\sigma^M$이고 $\sigma^{N+M}|f|$가 유계이므로 성립한다. $r \ge 1$이면 $\alpha = (i_1, \dots, i_r)$의 마지막 번호를 떼어 $\beta = (i_1, \dots, i_{r-1})$, $j = i_r$로 쓴다. [[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]의 (6)에 의해
$$
\begin{aligned}
\partial_\alpha(hf) &= \partial_\beta\bigl((\partial_jh)f\bigr) \\
&\quad + \partial_\beta\bigl(h\,\partial_jf\bigr)
\end{aligned}
$$
이다. 정의에서 곧바로 $\partial_jh$의 편도함수도 모두 다항식으로 눌리고 $\partial_jf \in \mathcal{S}(\mathbb{R}^n)$이므로, 귀납 가정을 두 항에 쓸 수 있다. $hf$는 매끄러우므로 $hf \in \mathcal{S}(\mathbb{R}^n)$이다.

다항식의 편도함수는 다항식이고, $|x_\alpha| \le \lVert x \rVert^{|\alpha|} \le \sigma(x)^{|\alpha|}$이므로 다항식은 조건을 만족한다. $h(x) = \exp(2\pi i\langle a, x \rangle)$는 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8)과 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (8)에 의해 매끄럽고 $\partial_jh = 2\pi ia_jh$이다. 되풀이하면 $|\partial_\alpha h| = (2\pi)^{|\alpha|}|a_\alpha|$이므로 편도함수가 모두 유계이다.

(i) $\partial_\alpha f$의 편도함수는 $f$의 편도함수이므로 $\partial_\alpha f \in \mathcal{S}(\mathbb{R}^n)$이다. 합, 복소수배, 켤레는 편도함수의 규칙과 삼각부등식에서 나온다. $g \in \mathcal{S}(\mathbb{R}^n)$의 편도함수는 유계이므로 곱 $fg$는 (iii)의 경우이다.

(ii) $f_1(x) = f(Ax + b)$라 하자. 합성의 편미분에 의해 $\partial_jf_1(x) = \sum_{i=1}^{n} [A]_{i,j}(\partial_if)(Ax + b)$이다([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (5)에 의해 $f_1$은 매끄럽다). 되풀이하면 $\partial_\alpha f_1$은 $|\gamma| = |\alpha|$인 $(\partial_\gamma f)(Ax + b)$들의 상수 계수 일차결합이다. 따라서 $\sigma(x) \le C\sigma(Ax + b)$인 상수 $C$가 있으면 충분하다. $y = Ax + b$라 하고 $A^{-1}$의 [[operator-norm|연산자 노름]]을 $M$이라 하면 $\lVert x \rVert \le M(\lVert y \rVert + \lVert b \rVert)$이므로
$$
\begin{aligned}
\sigma(x) &\le 1 + 2M^2\lVert y \rVert^2 + 2M^2\lVert b \rVert^2 \\
&\le (1 + 2M^2 + 2M^2\lVert b \rVert^2)\,\sigma(y)
\end{aligned}
$$
이다.

(iv) $u = P\,\partial_\alpha f$는 (i)과 (iii)에 의해 $\mathcal{S}(\mathbb{R}^n)$의 원소이므로 연속이고 유계이며, $|u| \le B\sigma^{-n}$인 $B$가 있다. (1)에 의해 오른쪽의 적분은 유한하므로 $u$는 절대적분가능하다. $|u|^2 \le B|u|$이므로($\sigma \ge 1$이어서 $|u| \le B$이다) $|u|^2$도 그렇다.

**(3).** $\varphi \in C_c^\infty(\mathbb{R}^n)$가 콤팩트 집합 $K$ 밖에서 $0$이면 $\partial_\alpha\varphi$도 $K$ 밖에서 $0$이고([[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (5)), $\sigma^N|\partial_\alpha\varphi|$는 연속이므로 $K$에서 유계이다. 복소수값이면 (2)의 (i)을 쓴다.

$G(x) = \exp(-\pi t\lVert x \rVert^2)$은 다항식과 $\exp$의 합성이므로 매끄럽고 $\partial_jG = -2\pi tx_jG$이다. 길이에 대한 귀납으로 모든 $\partial_\alpha G$는 다항식과 $G$의 곱이다. 다항식은 어떤 $\sigma^M$의 상수배로 눌리므로, 자연수 $M$마다 $\sigma^MG$가 유계인 것을 보이면 된다. $c = \min(1, \pi t/M)$이고 $s = \lVert x \rVert^2$이면 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (3)과 (4)에 의해
$$
\begin{aligned}
\exp(\pi ts) &= \exp\Bigl(\frac{\pi ts}{M}\Bigr)^M \\
&\ge \Bigl(1 + \frac{\pi ts}{M}\Bigr)^M \\
&\ge c^M(1 + s)^M
\end{aligned}
$$
이므로 $\sigma^MG \le c^{-M}$이다.

**(4).** [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (4)에 의해 매끄러움은 두 뜻이 같고, 길이가 $k$인 하나뿐인 번호 열 $(1, \dots, 1)$의 $\partial_\alpha f$는 $k$계 도함수이다. $(1 + s^2)^N$을 펼치면 $s$의 짝수 거듭제곱의 유한 합이므로, 모든 $s^mf^{(k)}(s)$가 유계이면 모든 $(1 + s^2)^N|f^{(k)}(s)|$가 유계이다. 거꾸로 $|s^m| \le (1 + s^2)^m$이다.
:::

## 예시와 반례

:::example[잣대의 적분을 세 차원에서 어림하기]
$n = 3$, $q = 4$이면 (1)은 $\int_{\mathbb{R}^3} (1 + \lVert x \rVert)^{-4}\,dx \le 6^3 = 216$이라고 말합니다. 참값은 $\frac{4\pi}{3}$로 약 $4.19$입니다. 상수는 넉넉하지만 유한하다는 사실만 필요한 곳에는 충분합니다.
:::

:::example[다항식 곱하기와 편미분을 섞은 함수]
$f(x) = \exp(-\pi\lVert x \rVert^2)$이면 $x_1\partial_2f(x) = -2\pi x_1x_2f(x)$입니다. $|x_1x_2| \le \lVert x \rVert^2$이고 $s\exp(-\pi s) \le \frac{1}{\pi}$이므로 이 함수의 절댓값은 $2$ 이하입니다. (2)의 (iv)가 말하는 대로 연속이고 유계이며 적분도 됩니다.
:::

:::counterexample[모든 거듭제곱보다 빨리 줄지만 급감소함수가 아닌 함수]
$n = 1$에서 $f(s) = \exp(-s^2)\cos(\exp(s^2))$라 합시다. $|f(s)| \le \exp(-s^2)$이므로 $f$는 어떤 다항식을 곱해도 유계입니다. 그러나
$$
\begin{aligned}
f'(s) &= -2s\exp(-s^2)\cos(\exp(s^2)) \\
&\quad - 2s\sin(\exp(s^2))
\end{aligned}
$$
의 둘째 항은 유계가 아닙니다. $\exp(s^2) = 2\pi m + \frac{\pi}{2}$인 $s > 0$에서 그 값은 $-2s$이고 $m$이 커지면 $s$도 커집니다. 함수 자신만이 아니라 모든 편도함수가 빨리 줄어야 합니다.
:::

:::counterexample[q 가 차원과 같으면 잣대가 적분되지 않는다]
$n = 1$, $q = 1$이면 $\int_0^R \frac{1}{1 + s}\,ds = \ln(1 + R)$이므로 $(1 + |s|)^{-1}$은 절대적분가능하지 않습니다. (1)의 $q > n$은 $n = 1$에서 등호로 늦출 수 없습니다.
:::

## 확인 질문

:::check[상수함수 1 은 어느 쪽에 드는가?]
급감소함수가 아닙니다. $N = 1$일 때 $1 + \lVert x \rVert^2$이 유계가 아니기 때문입니다. 그러나 편도함수는 모두 다항식으로 눌리므로 (2)의 (iii)의 $h$가 될 수 있습니다.
:::

:::check[(2)의 (ii)에서 A 가 가역이 아니면 어떤 일이 생기는가?]
$A = 0$이고 $b = 0$이면 $f(Ax + b)$는 값이 $f(0)$인 상수함수이고, $f(0) \ne 0$이면 급감소함수가 아닙니다. 가역이라는 가정은 $\lVert Ax + b \rVert$가 $\lVert x \rVert$와 함께 커지게 합니다.
:::
