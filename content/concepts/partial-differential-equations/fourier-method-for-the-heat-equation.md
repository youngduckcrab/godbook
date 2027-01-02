---
title: 푸리에 변환법
title_en: The Fourier Transform Method for the Heat Equation
aliases: [푸리에 변환으로 푸는 열방정식, 열방정식의 푸리에 방법, 대류 확산 방정식의 풀이, Fourier transform method, Fourier method for parabolic equations, advection-diffusion equation]
kind: method
field: partial-differential-equations
msc: ["35K05", "42B10", "35A22"]
level: grad
summary: "공간 변수에 대해 푸리에 변환하면 열방정식은 주파수마다 따로 풀리는 상미분방정식이 된다. 풀고 되돌리면 열핵과의 합성곱이 나온다. 이동하는 항과 온도에 비례하는 항이 있어도 된다. 언제 쓸 수 있고 어디서 막히는지, 얻은 식이 왜 해인지를 함께 적는다."
requires: [euclidean-metric-on-rn, standard-inner-product, partial-differential-equation, heat-equation-in-n-variables, heat-kernel-on-rn, integral-on-an-open-set, complex-valued-integrals-over-open-sets, parameter-integrals-over-open-sets, rapidly-decreasing-functions-on-rn, fourier-transform-on-rn, fourier-transform-and-derivatives-on-rn, convolution-on-rn, fourier-inversion-on-rn, plancherel-formula-on-rn, smooth-map-on-a-subset, vector-fields-and-forms, exponential-function, derivative, error-function-and-step-data]
sources:
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, Higher Dimensional Heat Equation 소절의 유도 (heat.tex:339–383)"
    checked: original
    note: "출처는 열방정식 ∂_tu = lap u 에서 f 가 급감소하고 u 와 ∂_tu 가 x 에 대해 절대적분가능하다고 두고 같은 차례로 계산해 열핵을 얻는다. 출처의 푸리에 변환은 지수에 2π 가 없고 (2π)^{n/2} 로 나눈 측도를 쓰므로 곱해지는 함수가 e^{−t‖ξ‖²} 이다. 이동하는 항 b 와 비례하는 항 c, 얻은 식이 해라는 확인 (1)–(3)은 이 사이트에서 썼다."
  - ref: jakobsen-introduction-to-pdes
    loc: "11.1.2절 The Cauchy problem for the heat equation, 식 (597)–(611) (pp.187–189)"
    checked: original
    note: "출처는 직선에서 계수가 c² 인 열방정식을 x 에 대해 푸리에 변환하고, 주파수마다 떨어진 상미분방정식을 풀고, 적분의 순서를 바꾸어 핵과의 적분으로 되돌린다. 절차의 첫째에서 셋째 걸음과 같은 대상이다. 출처의 변환은 1/√(2π) 를 앞에 두고 지수에 2π 를 넣지 않는다."
  - ref: laugesen-harmonic-analysis
    loc: "15장 Fourier integrals: summability in norm, Connection to PDEs 의 2번 (p.94)"
    checked: original
    note: "출처는 변환 쪽에 e^{−|ξ|²t} 를 곱한 적분을 미분해 열방정식의 해임을 보인다. (1)과 (2)의 b = 0, c = 0 인 경우와 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. 푸리에 변환 $\mathsf{F}$는 [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]], 급감소함수의 집합 $\mathcal{S}(\mathbb{R}^n)$은 [[rapidly-decreasing-functions-on-rn|ℝⁿ 의 급감소함수]], 합성곱은 [[convolution-on-rn|ℝⁿ 의 합성곱]], $\mathsf{K}^n_{4\pi t}$는 [[heat-kernel-on-rn|ℝⁿ 의 열핵]]의 것이다. 매끄럽다는 것은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], $\operatorname{grad}$와 $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이고 $x$에 대한 것이다. 해는 [[partial-differential-equation|편미분방정식과 고전적 해]]의 것이고 그 목록은 [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]]과 같다.

$b \in \mathbb{R}^n$, $c \in \mathbb{R}$이고 $f : \mathbb{R}^n \to \mathbb{R}$일 때, $t > 0$에서
$$
\begin{aligned}
\partial_tu &= \operatorname{lap} u + \langle b, \operatorname{grad} u \rangle + cu, \\
u(x, 0) &= f(x)
\end{aligned}
$$
인 $u$를 찾는다. $b = 0$, $c = 0$이면 열방정식이다.

**쓸 수 있는 때.** 공간이 $\mathbb{R}^n$ 전체이고, 방정식이 선형이며 계수가 $x$에 따르지 않고, 처음 온도와 해에 푸리에 변환이 있을 때이다. 위에서는 $b$와 $c$가 상수이다.

**절차.**

- 첫째, $t$를 고정하고 $x$에 대해 푸리에 변환한다. $\hat{u}(\xi, t)$를 $u(\cdot, t)$의 변환의 $\xi$에서의 값이라 하면 $\partial_j$는 $2\pi i\xi_j$를 곱하는 것이 된다.
- 둘째, $\xi$마다 $t$의 상미분방정식을 푼다. 위의 방정식은
  $$
  \begin{aligned}
  \partial_t\hat{u} &= \bigl(-4\pi^2\lVert \xi \rVert^2 \\
  &\qquad + 2\pi i\langle b, \xi \rangle + c\bigr)\hat{u}
  \end{aligned}
  $$
  가 되고, 해는 $\mathsf{F}f(\xi)$에 지수함수를 곱한 것이다.
- 셋째, 되돌린다. 곱해진 함수가 아는 함수의 변환이면 합성곱으로 적고, 아니면 반전 공식의 적분으로 적는다.
- 넷째, 얻은 식이 해라는 것을 따로 확인한다. 앞의 세 걸음은 해가 있고 미분과 적분을 바꿀 수 있다고 믿고 한 계산이므로, 후보를 찾은 것일 뿐이다.

위의 방정식에서 셋째 걸음의 답은
$$
\begin{aligned}
&u(x, t) \\
&\quad = e^{ct}\,(f * \mathsf{K}^n_{4\pi t})(x + tb)
\end{aligned}
$$
이다.

**안 되는 때.** 공간에 경계가 있으면 미분이 곱하기가 되지 않는다. 계수가 $x$에 따르면 변환한 방정식이 $\xi$마다 나뉘지 않는다. 처음 온도가 절대적분가능하지 않으면($f = 1$이나 $f(x) = \lVert x \rVert^2$이면) 적분으로 정한 푸리에 변환이 없다. 마지막 경우에도 합성곱으로 적은 답은 뜻을 가질 수 있으므로, 식만 남기고 확인은 다른 길로 한다.

넷째 걸음은 $f$가 급감소할 때 다음과 같다. $f \in \mathcal{S}(\mathbb{R}^n)$이 실수값이고, $t > 0$에서 $u$를 위의 식으로, $t = 0$에서 $u(x, 0) = f(x)$로 정하자.

1. (**해이다**) $u$는 $\mathbb{R}^n \times [0, \infty)$에서 연속이고 $\mathbb{R}^n \times (0, \infty)$에서 매끄러우며 위의 방정식의 해이다.
2. (**변환의 식**) 모든 $t \ge 0$에서 $x$에서의 값이 $u(x, t)$인 함수는 $\mathcal{S}(\mathbb{R}^n)$의 원소이고, 그 푸리에 변환은
   $$
   \begin{aligned}
   &\hat{u}(\xi, t) = \mathsf{F}f(\xi) \\
   &\ \cdot \exp\bigl(t(-4\pi^2\lVert \xi \rVert^2 \\
   &\qquad\quad + 2\pi i\langle b, \xi \rangle + c)\bigr)
   \end{aligned}
   $$
   이다. 따라서 $t > 0$이면 $u(x, t) = \int_{\mathbb{R}^n} \hat{u}(\xi, t)e^{2\pi i\langle x, \xi \rangle}\,d\xi$이다.
3. (**크기의 식**) 모든 $t \ge 0$에서
   $$
   \begin{aligned}
   &\int_{\mathbb{R}^n} u(x, t)^2\,dx \\
   &\ = e^{2ct}\int_{\mathbb{R}^n} |\mathsf{F}f(\xi)|^2e^{-8\pi^2t\lVert \xi \rVert^2}\,d\xi
   \end{aligned}
   $$
   이다.
4. (**이 부류에서 하나뿐이다**) $T > 0$이고 $v : \mathbb{R}^n \times [0, T] \to \mathbb{R}$가 연속이며 $\mathbb{R}^n \times (0, T)$에서 위의 방정식의 해이고 $v(x, 0) = f(x)$라 하자. 실수 $B$가 있어 모든 $x$, $0 < t < T$와 $w = v$, $\partial_tv$, $\partial_jv$, $\partial_i\partial_jv$에서
   $$
   |w(x, t)| \le B(1 + \lVert x \rVert)^{-n-1}
   $$
   이면 $v = u$이다.
:::

:::english
Let $b \in \mathbb{R}^n$, $c \in \mathbb{R}$ and $f : \mathbb{R}^n \to \mathbb{R}$. We look for $u$ with $\partial_tu = \operatorname{lap} u + \langle b, \operatorname{grad} u \rangle + cu$ for $t > 0$ and $u(x, 0) = f(x)$.

**When it applies.** The space is all of $\mathbb{R}^n$, the equation is linear with coefficients independent of $x$, and the initial function and the solution have Fourier transforms.

**Procedure.** First, fix $t$ and transform in $x$; writing $\hat{u}(\xi, t)$ for the transform of $u(\cdot, t)$, $\partial_j$ becomes multiplication by $2\pi i\xi_j$. Second, for each $\xi$ solve the ordinary differential equation $\partial_t\hat{u} = (-4\pi^2\lVert \xi \rVert^2 + 2\pi i\langle b, \xi \rangle + c)\hat{u}$. Third, transform back: if the multiplier is the transform of a known function, write a convolution, otherwise the inversion integral. Fourth, verify separately that the result is a solution, since the first three steps only produce a candidate. Here the third step gives $u(x, t) = e^{ct}(f * \mathsf{K}^n_{4\pi t})(x + tb)$.

**When it fails.** If the space has a boundary, differentiation does not become multiplication. If the coefficients depend on $x$, the transformed equation does not separate in $\xi$. If the initial function is not absolutely integrable (for example $f = 1$ or $f(x) = \lVert x \rVert^2$), it has no Fourier transform defined by an integral; the convolution formula may still make sense and must then be verified in another way.

For rapidly decreasing $f$ the fourth step reads as follows. Let $f \in \mathcal{S}(\mathbb{R}^n)$ be real valued, let $u$ be given by the formula for $t > 0$, and let $u(x, 0) = f(x)$.

1. (**It is a solution**) $u$ is continuous on $\mathbb{R}^n \times [0, \infty)$, smooth on $\mathbb{R}^n \times (0, \infty)$, and solves the equation there.
2. (**Formula for the transform**) For every $t \ge 0$, $u(\cdot, t) \in \mathcal{S}(\mathbb{R}^n)$ and $\hat{u}(\xi, t) = \mathsf{F}f(\xi)\exp(t(-4\pi^2\lVert \xi \rVert^2 + 2\pi i\langle b, \xi \rangle + c))$. Hence $u(x, t) = \int \hat{u}(\xi, t)e^{2\pi i\langle x, \xi \rangle}\,d\xi$ for $t > 0$.
3. (**Size**) $\int u(x, t)^2\,dx = e^{2ct}\int |\mathsf{F}f(\xi)|^2e^{-8\pi^2t\lVert \xi \rVert^2}\,d\xi$ for every $t \ge 0$.
4. (**Uniqueness in this class**) Let $T > 0$, let $v : \mathbb{R}^n \times [0, T] \to \mathbb{R}$ be continuous, solve the equation on $\mathbb{R}^n \times (0, T)$, and satisfy $v(x, 0) = f(x)$. If some real $B$ satisfies $|w(x, t)| \le B(1 + \lVert x \rVert)^{-n-1}$ for all $x$, all $0 < t < T$ and $w = v$, $\partial_tv$, $\partial_jv$, $\partial_i\partial_jv$, then $v = u$.
:::

## 직관

푸리에 변환은 온도 분포를 물결 $e^{2\pi i\langle x, \xi \rangle}$들의 겹침으로 나눕니다. 계수가 상수인 방정식에서 물결은 다른 물결과 섞이지 않습니다. 물결 하나를 방정식에 넣으면 모양은 그대로이고 크기만 바뀝니다. 그래서 문제가 주파수마다 따로 떨어진 상미분방정식이 됩니다.

답에서 세 항의 구실이 나뉘어 보입니다. $-4\pi^2\lVert \xi \rVert^2$은 촘촘한 물결일수록 빨리 지웁니다. 이것이 퍼짐입니다. $2\pi i\langle b, \xi \rangle$는 크기를 바꾸지 않고 물결의 자리만 옮깁니다. 되돌리면 전체가 속도 $-b$로 움직이는 것이 됩니다. $c$는 모든 물결에 같은 수 $e^{ct}$을 곱합니다. 세 일이 서로 간섭하지 않는 것은 곱하기의 순서를 바꾸어도 되기 때문입니다.

(3)을 보면 시간이 흐를 때 온도의 제곱의 적분이 얼마나 줄어드는지를 알 수 있습니다. $c = 0$이면 커지는 일이 없고, $\mathsf{F}f$가 원점 가까이에 모여 있을수록, 곧 넓게 퍼진 분포일수록 천천히 줄어듭니다.

## 왜 올바른가

:::idea
퍼짐만 있는 경우를 먼저 확인합니다. 급감소함수의 편미분은 합성곱 안의 $f$로 옮길 수 있어 처음 시각까지의 연속이 쉽습니다. 이동과 상수배는 $e^{ct}$을 곱하고 $x$를 $x + tb$로 바꾸는 것으로 나타납니다.
:::

:::hint
$h = f * \mathsf{K}^n_{4\pi t}$가 열방정식을 만족하면 $u(x, t) = e^{ct}h(x + tb, t)$를 $t$로 미분할 때 항이 셋 나옵니다.
:::

:::hint
(4)에서는 차 $z = v - u$의 변환 $\hat{z}(\xi, t)$가 $\xi$마다 처음 값이 $0$인 상미분방정식을 만족하는지 보세요.
:::

:::proof
**(1).** $t > 0$에서 $h(x, t) = (f * \mathsf{K}^n_{4\pi t})(x)$라 하자. ℝⁿ 의 열핵의 (2)의 (ii)에 의해, $t$가 양수인 한 점의 둘레에 있는 동안 열핵의 편도함수는 $x$와 $t$에 무관한 상수로 눌린다. $f$는 절대적분가능하므로 $h$의 모든 편도함수를 적분 안에서 잡을 수 있고([[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (3)), $h$는 매끄럽고 $\partial_th = \operatorname{lap} h$이다. $u(x, t) = e^{ct}h(x + tb, t)$이므로 연쇄법칙에 의해
$$
\begin{aligned}
\partial_tu &= cu + e^{ct}\langle b, (\operatorname{grad} h)(x + tb, t) \rangle \\
&\quad + e^{ct}(\partial_th)(x + tb, t) \\
&= cu + \langle b, \operatorname{grad} u \rangle + \operatorname{lap} u
\end{aligned}
$$
이다. $t = 0$까지의 연속을 본다. $f$의 일계 편도함수는 유계이므로 $|f(x) - f(y)| \le L\lVert x - y \rVert$인 $L$이 있고
$$
\begin{aligned}
&|h(x, t) - f(x)| \\
&\ \le L\int_{\mathbb{R}^n} \lVert y \rVert\,\mathsf{K}^n_{4\pi t}(y)\,dy = L\,C_0\sqrt{t}
\end{aligned}
$$
이다. 마지막 등식은 $y = \sqrt{t}\,z$로 바꾼 것이고 $C_0 = \int \lVert z \rVert\,\mathsf{K}^n_{4\pi}(z)\,dz$이다. 그러므로 $t \to 0+$에서 $h(\cdot, t)$는 $f$로 $\mathbb{R}^n$ 전체에서 고르게 수렴하고, $u$는 $t = 0$인 점에서 연속이다.

**(2).** $\mathsf{K}^n_{4\pi t} \in \mathcal{S}(\mathbb{R}^n)$이므로 ℝⁿ 의 합성곱의 (4)의 (i)에 의해 $h(\cdot, t) \in \mathcal{S}(\mathbb{R}^n)$이고, 평행이동과 상수배를 한 $u(\cdot, t)$도 그렇다(ℝⁿ 의 급감소함수의 (2)). 합성곱의 (2)와 ℝⁿ 의 열핵의 (5)에 의해 $h(\cdot, t)$의 변환은 $\mathsf{F}f(\xi)e^{-4\pi^2t\lVert \xi \rVert^2}$이고, 푸리에 변환의 (2)에 의해 $x$를 $x + tb$로 바꾸면 $e^{2\pi i\langle tb, \xi \rangle}$가 곱해진다. $t = 0$이면 식은 $\mathsf{F}f$이다. 급감소함수의 변환은 급감소하므로([[fourier-transform-and-derivatives-on-rn|ℝⁿ 의 푸리에 변환과 미분]]의 (4)) 절대적분가능하고, 마지막 식은 [[fourier-inversion-on-rn|ℝⁿ 의 푸리에 반전 공식]]의 (3)이다.

**(3).** $u(\cdot, t)$는 연속이고 유계이며 절대적분가능하므로 [[plancherel-formula-on-rn|ℝⁿ 의 플랑셰렐 공식]]의 (1)을 쓸 수 있다. $|e^{2\pi it\langle b, \xi \rangle}| = 1$이므로 $|\hat{u}(\xi, t)|^2 = |\mathsf{F}f(\xi)|^2e^{2ct - 8\pi^2t\lVert \xi \rVert^2}$이다.

**(4).** $0 \le t < T$에서 $\hat{v}(\xi, t)$를 $v(\cdot, t)$의 푸리에 변환이라 하자. $(1 + \lVert x \rVert)^{-n-1}$은 절대적분가능하고(급감소함수의 (1)), $0 < t < T$에서 $v$와 그 편도함수가 이 함수의 $B$배로 눌리며, $v$의 연속에 의해 $t = 0$에서 $v$도 그렇다. 따라서 $\hat{v}(\xi, \cdot)$는 $[0, T)$에서 연속이고 $(0, T)$에서 적분 안에서 미분할 수 있다([[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]의 (3)의 (iv)). 푸리에 변환과 미분의 (1)을 $v$와 $\partial_jv$에 쓰면(둘 다 $x$에 대해 연속미분가능하다) $0 < t < T$에서
$$
\begin{aligned}
\partial_t\hat{v} &= q(\xi)\hat{v}, \\
q(\xi) &= -4\pi^2\lVert \xi \rVert^2 \\
&\quad + 2\pi i\langle b, \xi \rangle + c
\end{aligned}
$$
이다. 그러면 $e^{-tq(\xi)}\hat{v}(\xi, t)$의 $t$에 대한 도함수는 $0$이고 $t = 0$까지 연속이므로 이 값은 $\mathsf{F}f(\xi)$이다. 곧 $\hat{v} = \hat{u}$이고, 반전 공식의 (4)에 의해 $0 \le t < T$에서 $v = u$이다. 연속이므로 $t = T$에서도 같다.
:::

## 예시와 반례

:::example[처음부터 끝까지: 종 모양의 온도]
$\sigma > 0$이고 $f(x) = \exp\bigl(-\frac{\lVert x \rVert^2}{2\sigma^2}\bigr)$, $b = 0$, $c = 0$이라 합시다.

변환하면 $\mathsf{F}f(\xi) = (2\pi\sigma^2)^{n/2}e^{-2\pi^2\sigma^2\lVert \xi \rVert^2}$입니다. 둘째 걸음에서 $e^{-4\pi^2t\lVert \xi \rVert^2}$이 곱해져
$$
\begin{aligned}
\hat{u}(\xi, t) &= (2\pi\sigma^2)^{n/2} \\
&\quad \cdot e^{-2\pi^2(\sigma^2 + 2t)\lVert \xi \rVert^2}
\end{aligned}
$$
입니다. 처음 식에서 $\sigma^2$이 $\sigma^2 + 2t$로 바뀐 꼴이므로 바로 되돌릴 수 있고
$$
\begin{aligned}
u(x, t) &= \Bigl(\frac{\sigma^2}{\sigma^2 + 2t}\Bigr)^{n/2} \\
&\quad \cdot \exp\Bigl(-\frac{\lVert x \rVert^2}{2(\sigma^2 + 2t)}\Bigr)
\end{aligned}
$$
입니다. 분산은 시간에 비례해 $2t$만큼 늘고, 모양은 언제나 종 모양입니다. $x = 0$에서 $\partial_tu = -\frac{n}{\sigma^2 + 2t}u$이고 $\operatorname{lap} u$도 같은 값이라는 것을 바로 확인할 수 있습니다.
:::

:::example[흘러가며 퍼지고 사라지는 물질]
강물이 속도 $(V, 0, \dots, 0)$으로 흐르고 물질이 퍼지면서 비율 $\mu$로 분해되면 농도는 $\partial_tu = \operatorname{lap} u - V\partial_1u - \mu u$를 만족합니다. $b = (-V, 0, \dots, 0)$, $c = -\mu$입니다. 위의 종 모양에서 시작하면 답은
$$
\begin{aligned}
&u(x, t) = e^{-\mu t}\Bigl(\frac{\sigma^2}{\sigma^2 + 2t}\Bigr)^{n/2} \\
&\quad \cdot \exp\Bigl(-\frac{\lVert x - tVe_1 \rVert^2}{2(\sigma^2 + 2t)}\Bigr)
\end{aligned}
$$
입니다. 봉우리가 물과 함께 흘러가고, 그 자리에서 퍼지고, 전체의 양은 $e^{-\mu t}$으로 줄어듭니다.
:::

:::example[상자 안에만 있던 열: 합성곱으로만 적는 경우]
$f$가 $[-1, 1]^n$에서 $1$, 밖에서 $0$이면 $\mathsf{F}f(\xi) = \prod_{j=1}^{n} \frac{\sin 2\pi\xi_j}{\pi\xi_j}$입니다($\xi_j = 0$인 인수는 $2$). 이 함수는 절대적분가능하지 않으므로 $f$ 자체를 반전 공식의 적분으로 적을 수는 없습니다. $f$는 급감소하지도 않아 (1)–(4)를 쓸 수 없습니다. 그래도 셋째 걸음에서 얻은 합성곱은 바로 계산됩니다.
$$
\begin{aligned}
&u(x, t) = \prod_{j=1}^{n} \frac12\Bigl(\operatorname{erf}\frac{x_j + 1}{2\sqrt{t}} \\
&\qquad\qquad - \operatorname{erf}\frac{x_j - 1}{2\sqrt{t}}\Bigr)
\end{aligned}
$$
$\operatorname{erf}$는 [[error-function-and-step-data|오차함수와 계단 자료]]의 것입니다. 인수 하나하나가 한 변수 열방정식의 해이므로 곱도 $t > 0$에서 해입니다(ℝⁿ 의 열방정식의 (4)). 식은 푸리에 변환법에서 얻고, 해라는 확인은 직접 했습니다.
:::

:::counterexample[반직선에서는 미분이 곱하기가 되지 않는다]
$x > 0$에서만 온도를 생각하고 $x \le 0$에서 $0$으로 늘여 변환해 봅시다. $h$가 $[0, \infty)$에서 연속미분가능하고 $h$와 $h'$이 빠르게 줄어들면, 부분적분에서 끝점의 항이 나와
$$
\begin{aligned}
&\int_0^\infty h'(x)e^{-2\pi ix\xi}\,dx = -h(0) \\
&\quad + 2\pi i\xi\int_0^\infty h(x)e^{-2\pi ix\xi}\,dx
\end{aligned}
$$
입니다. 두 번 미분하면 $h(0)$과 $h'(0)$이 모두 나옵니다. 끝의 온도와 끝의 기울기를 함께 알지 못하면 둘째 걸음의 방정식을 적을 수 없습니다.
:::

:::counterexample[시간을 거슬러 쓰면 셋째 걸음에서 막힌다]
$t < 0$이면 $\mathsf{F}f$에 $e^{4\pi^2|t|\lVert \xi \rVert^2}$이 곱해집니다. 이 함수는 $\xi$가 커질 때 어떤 다항식보다도 빨리 커지므로, $f$가 급감소한다는 것만으로는 곱이 절대적분가능하다고 말할 수 없습니다. 상미분방정식은 앞뒤 어느 쪽으로도 풀리지만 되돌리는 걸음이 한쪽으로만 됩니다.
:::

## 확인 질문

:::check[처음 온도의 전체 양 ∫f 가 0 이고 b = 0, c = 0 이면 û(0, t) 는 어떻게 되는가? 무엇을 뜻하는가?]
$\hat{u}(0, t) = \mathsf{F}f(0) = \int f = 0$입니다. 곱해지는 함수의 $\xi = 0$에서의 값이 언제나 $1$이므로 전체 양은 변하지 않습니다. 일반의 $c$에서는 전체 양이 $e^{ct}$배가 됩니다.
:::

:::check[방정식 ∂ₜu = lap u + x₁u 에는 왜 이 방법을 그대로 쓸 수 없는가?]
$x_1u$의 푸리에 변환은 $\hat{u}$를 $\xi_1$로 미분한 것의 상수배입니다. 그래서 둘째 걸음의 방정식에 $\xi$에 대한 미분이 들어 있어 주파수마다 따로 풀 수 없습니다. 계수가 $x$에 따르지 않는다는 조건이 깨진 경우입니다.
:::
