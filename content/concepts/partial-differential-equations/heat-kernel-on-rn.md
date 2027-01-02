---
title: ℝⁿ 의 열핵
title_en: The Heat Kernel on ℝⁿ
aliases: [n차원 열핵, 높은 차원의 열핵, 가우스–바이어슈트라스 핵, heat kernel in n dimensions, Gauss–Weierstrass kernel, fundamental solution of the heat equation]
kind: definition
field: partial-differential-equations
msc: ["35K08", "35K05"]
level: grad
summary: "한 점에 모인 열이 시각 t 에 ℝⁿ 에 퍼진 모양이다. 직선의 열핵을 좌표마다 곱한 것과 같다. 모든 편도함수를 시각의 거듭제곱과 다항식과 열핵의 곱으로 적고, 원점을 뺀 시공간 전체로 매끄럽게 늘어난다는 것과 기울기의 정확한 크기를 증명한다."
requires: [euclidean-metric-on-rn, standard-inner-product, cauchy-schwarz-inequality, partial-differential-equation, heat-equation-in-n-variables, heat-kernel, fourier-transform-on-rn, convolution-on-rn, integral-on-an-open-set, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, parameter-integrals-over-open-sets, k-times-continuously-differentiable, smooth-map-on-a-subset, limits-of-exponential-logarithm-and-powers, laws-of-exponential-function, vector-fields-and-forms, orthogonal-matrix, finite-sum-of-reals, derivative, fourier-inversion-on-rn]
sources:
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, Higher Dimensional Heat Equation 소절 (heat.tex:365–398), 그 뒤 Theorem 의 증명의 식 heat_convol1, heat_convol2 (heat.tex:465–474); One Dimensional Heat (Diffusion) Equation 소절의 K (heat.tex:132–136, 230–237); Fundamental Solution 절 (heat.tex:754–772), 그 Corollary (heat.tex:895–903)"
    checked: original
    note: "출처는 t ≤ 0 에서 0 으로 늘인 함수 K 를 정하고 Gaussian kernel, Gauss-Weierstrass kernel, heat kernel 이라는 이름을 적는다. n = 1 에서는 계단 자료의 해를 x 로 미분해 같은 함수를 얻는다. 적분이 1 이라는 것은 푸리에 변환의 원점에서의 값으로 얻고, t^{n/2} 을 곱하는 크기 바꾸기의 식도 적는다((3), (9)). 출처의 푸리에 변환은 지수에 2π 가 없고 (2π)^{n/2} 로 나눈 측도를 쓰므로 (5)의 식이 다르다. Fundamental Solution 절은 K 가 초함수의 뜻의 기본해라는 정리이고, 그 Corollary 의 증명은 (6)의 매끄러움을 계산 없이 쓴다. 편도함수의 꼴 (2), (6)의 증명, 기울기의 크기 (7), 시각에 대한 증가 (8)의 증명은 이 사이트에서 썼다."
  - ref: laugesen-harmonic-analysis
    loc: "15장 Fourier integrals: summability in norm, Example 15.6 (pp.90–91), Connection to PDEs 의 2번 (p.94)"
    checked: original
    note: "출처는 가우스 핵이 열방정식을 푼다는 것을 변환한 식 (15.20)을 적분 기호 아래에서 미분해 보인다. ω = 1/√(2t) 로 둔 가우스 핵이 이 항목의 열핵이다."
  - ref: jakobsen-introduction-to-pdes
    loc: "11.1.2절 The Cauchy problem for the heat equation, 식 (610), (613)–(617) (pp.189–190)"
    checked: original
    note: "출처는 n = 1 이고 계수가 c² 인 경우의 열핵을 fundamental solution 이라 부르고, x = x₀ 에 놓인 점 열원이 만드는 온도 분포라고 읽는다. 적분이 1 이라는 식 (617)은 독자에게 확인을 맡긴다. (3)의 n = 1 인 경우와 같은 대상이다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "3.3.1절 Properties of the solution, 식 (3.48) (p.276); Exercise 3.4 (p.292)"
    checked: original
    note: "출처의 (3.48)은 n = 1 의 가우스 꼴의 해이고, Exercise 3.4 의 a)는 한 변수의 해를 곱해 여러 변수의 해를 얻는 문제이다. 열핵을 좌표마다의 곱으로 적는 것과 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $\mathbb{R}^{n+1}$의 점을 $(x, t)$($x \in \mathbb{R}^n$)로 쓰고 $\partial_t = \partial_{n+1}$이라 한다. $\operatorname{grad}$와 $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이고 언제나 $x$에 대한 것이다. 열린집합 위의 적분은 [[integral-on-an-open-set|열린집합 위의 적분]], 번호 열 $\alpha$와 $\partial_\alpha$는 [[partial-differential-equation|편미분방정식과 고전적 해]], 열방정식은 [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]], 가우스 핵 $\mathsf{K}^n_s$는 [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]]의 (5), 합성곱 $*$는 [[convolution-on-rn|ℝⁿ 의 합성곱]]의 것이다. 매끄럽다는 말은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이다.

**열핵.** $t > 0$일 때
$$
\begin{aligned}
\mathsf{K}^n_{4\pi t}(x) &= \prod_{j=1}^{n} \mathsf{K}_{4\pi t}(x_j) \\
&= \frac{1}{(4\pi t)^{n/2}}\exp\Bigl(-\frac{\lVert x \rVert^2}{4t}\Bigr)
\end{aligned}
$$
이다. $\mathsf{K}_{4\pi t}$는 직선의 [[heat-kernel|열핵]]이다. 함수 $H : \mathbb{R}^{n+1} - \{0\} \to \mathbb{R}$를 $t > 0$이면 $H(x, t) = \mathsf{K}^n_{4\pi t}(x)$, $t \le 0$이면 $H(x, t) = 0$으로 정하고 $\mathbb{R}^n$의 **열핵**(heat kernel)이라 한다. 원점 $(0, 0)$에서는 정하지 않는다.

**포물 길이.** 항이 $1, \dots, n + 1$ 가운데 있는 번호 열 $\alpha$에서, $1, \dots, n$인 항의 개수에 $n + 1$인 항의 개수의 두 배를 더한 수를 $\alpha$의 **포물 길이**라 하고 $|\alpha|_*$로 쓴다. 곧 $x$로 한 번 미분하는 것을 $1$로, $t$로 한 번 미분하는 것을 $2$로 센다.

다음이 성립한다. (6)을 빼고 $x \in \mathbb{R}^n$, $s, t > 0$이다.

1. (해) $H$는 $\mathbb{R}^n \times (0, \infty)$에서 매끄럽고 열방정식 $\partial_t H = \operatorname{lap} H$의 해이다. $i, j \in \{1, \dots, n\}$에 대하여
   $$
   \begin{aligned}
   \partial_j H &= -\frac{x_j}{2t}H, \\
   \partial_i\partial_j H &= \Bigl(\frac{x_ix_j}{4t^2} - \frac{\delta_{ij}}{2t}\Bigr)H, \\
   \partial_t H &= \Bigl(\frac{\lVert x \rVert^2}{4t^2} - \frac{n}{2t}\Bigr)H
   \end{aligned}
   $$
   이다($\delta_{ij}$는 $i = j$이면 $1$, 아니면 $0$).
2. (**편도함수의 꼴**) 번호 열 $\alpha$마다 다음이 성립한다.
   - (i) $n$개의 변수의 실계수 다항함수 $P_\alpha$가 있어 모든 $x$, $t$에서
     $$
     \begin{aligned}
     &\partial_\alpha H(x, t) \\
     &\ = t^{-|\alpha|_*/2}\,P_\alpha\Bigl(\frac{x}{\sqrt{t}}\Bigr)H(x, t)
     \end{aligned}
     $$
     이다.
   - (ii) $n$과 $\alpha$만으로 정해지는 실수 $C_\alpha$가 있어
     $$
     \begin{aligned}
     &|\partial_\alpha H(x, t)| \\
     &\quad \le C_\alpha t^{-|\alpha|_*/2}H(x, 2t), \\
     &\int_{\mathbb{R}^n} |\partial_\alpha H(x, t)|\,dx \\
     &\quad \le C_\alpha t^{-|\alpha|_*/2}
     \end{aligned}
     $$
     이다.
   - (iii) $\alpha \ne \emptyset$이면 $\int_{\mathbb{R}^n} \partial_\alpha H(x, t)\,dx = 0$이다.
3. (적분과 꼬리) $H(x, t) > 0$이고 $\int_{\mathbb{R}^n} \mathsf{K}^n_{4\pi t} = 1$이다. $\delta > 0$이면 $\lVert x \rVert \ge \delta$인 $x$에서
   $$
   \begin{aligned}
   H(x, t) \le 2^{n/2}e^{-\delta^2/(8t)}H(x, 2t)
   \end{aligned}
   $$
   이고, 따라서 $\int_{\{\lVert x \rVert > \delta\}} \mathsf{K}^n_{4\pi t} \le 2^{n/2}e^{-\delta^2/(8t)}$이다.
4. (**반군 성질**) $\mathsf{K}^n_{4\pi s} * \mathsf{K}^n_{4\pi t} = \mathsf{K}^n_{4\pi(s + t)}$이다.
5. (푸리에 변환) $\mathsf{F}\mathsf{K}^n_{4\pi t}(\xi) = \exp(-4\pi^2t\lVert \xi \rVert^2)$이다.
6. (**시공간으로 늘이기**) $H$는 $\mathbb{R}^{n+1} - \{0\}$에서 매끄럽고, $t \le 0$인 점에서 모든 편도함수는 $0$이다.
7. (기울기의 크기) $\omega \in \mathbb{R}^n$이 단위벡터이고 $\partial_\omega H = \langle \omega, \operatorname{grad} H \rangle$이면
   $$
   \begin{aligned}
   &\int_{\mathbb{R}^n} |\partial_\omega H(x, t)|\,dx = \frac{1}{\sqrt{\pi t}}, \\
   &\sup_{x \in \mathbb{R}^n} |\partial_\omega H(x, t)| \\
   &\quad = \frac{1}{(4\pi t)^{n/2}\sqrt{2et}}
   \end{aligned}
   $$
   이다($e = \exp(1)$).
8. (시각에 대한 증가) $\lVert x \rVert = \varrho > 0$이면 $t$에서의 값이 $H(x, t)$인 함수는 $0 < t \le \dfrac{\varrho^2}{2n}$에서 순증가하고 $t \ge \dfrac{\varrho^2}{2n}$에서 순감소한다.
9. (크기 바꾸기) $\lambda > 0$이면 $H(\lambda x, \lambda^2t) = \lambda^{-n}H(x, t)$이다.
:::

:::english
Write points of $\mathbb{R}^{n+1}$ as $(x, t)$, put $\partial_t = \partial_{n+1}$, and let $\operatorname{grad}$ and $\operatorname{lap}$ act in $x$. For $t > 0$ let $\mathsf{K}^n_{4\pi t}(x) = \prod_j \mathsf{K}_{4\pi t}(x_j) = (4\pi t)^{-n/2}\exp(-\lVert x \rVert^2/(4t))$. The **heat kernel** of $\mathbb{R}^n$ is the function $H$ on $\mathbb{R}^{n+1} - \{0\}$ with $H(x, t) = \mathsf{K}^n_{4\pi t}(x)$ for $t > 0$ and $H(x, t) = 0$ for $t \le 0$. For an index sequence $\alpha$ with entries in $\{1, \dots, n + 1\}$ the **parabolic length** $|\alpha|_*$ is the number of entries in $\{1, \dots, n\}$ plus twice the number of entries equal to $n + 1$.

Except in (6), let $x \in \mathbb{R}^n$ and $s, t > 0$.

1. (Solution) $H$ is smooth on $\mathbb{R}^n \times (0, \infty)$ and solves $\partial_t H = \operatorname{lap} H$; its derivatives up to second order are the displayed ones.
2. (**Form of the derivatives**) For each $\alpha$:
   - (i) there is a real polynomial $P_\alpha$ in $n$ variables with $\partial_\alpha H(x, t) = t^{-|\alpha|_*/2}P_\alpha(x/\sqrt{t})H(x, t)$;
   - (ii) there is $C_\alpha$, depending only on $n$ and $\alpha$, with $|\partial_\alpha H(x, t)| \le C_\alpha t^{-|\alpha|_*/2}H(x, 2t)$ and $\int |\partial_\alpha H(x, t)|\,dx \le C_\alpha t^{-|\alpha|_*/2}$;
   - (iii) if $\alpha \ne \emptyset$, then $\int \partial_\alpha H(x, t)\,dx = 0$.
3. (Mass and tail) $H(x, t) > 0$ and $\int \mathsf{K}^n_{4\pi t} = 1$. If $\lVert x \rVert \ge \delta > 0$, then $H(x, t) \le 2^{n/2}e^{-\delta^2/(8t)}H(x, 2t)$; hence $\int_{\{\lVert x \rVert > \delta\}} \mathsf{K}^n_{4\pi t} \le 2^{n/2}e^{-\delta^2/(8t)}$.
4. (**Semigroup property**) $\mathsf{K}^n_{4\pi s} * \mathsf{K}^n_{4\pi t} = \mathsf{K}^n_{4\pi(s + t)}$.
5. (Fourier transform) $\mathsf{F}\mathsf{K}^n_{4\pi t}(\xi) = \exp(-4\pi^2t\lVert \xi \rVert^2)$.
6. (**Extension to space-time**) $H$ is smooth on $\mathbb{R}^{n+1} - \{0\}$, and all its derivatives vanish at points with $t \le 0$.
7. (Size of the gradient) For a unit vector $\omega$ and $\partial_\omega H = \langle \omega, \operatorname{grad} H \rangle$ we have $\int |\partial_\omega H(x, t)|\,dx = (\pi t)^{-1/2}$ and $\sup_x |\partial_\omega H(x, t)| = (4\pi t)^{-n/2}(2et)^{-1/2}$.
8. (Monotonicity in time) If $\lVert x \rVert = \varrho > 0$, then $H(x, \cdot)$ is strictly increasing on $0 < t \le \varrho^2/(2n)$ and strictly decreasing on $t \ge \varrho^2/(2n)$.
9. (Scaling) $H(\lambda x, \lambda^2t) = \lambda^{-n}H(x, t)$ for $\lambda > 0$.
:::

## 직관

원점에 모여 있던 양 $1$의 열이 시각 $t$에 퍼진 모양이 열핵입니다. 좌표 방향으로 퍼지는 일이 서로 간섭하지 않으므로 직선에서 본 열핵을 좌표마다 곱하면 됩니다. 곱해 놓고 보면 지수에 $x_1^2 + \cdots + x_n^2$이 나와 방향을 가리지 않는 함수가 됩니다. 좌표축을 어떻게 잡아도 같은 답이 나와야 하므로 당연한 일입니다.

폭은 어느 차원에서나 $\sqrt{t}$의 상수배이고, 봉우리의 높이는 부피 $t^{n/2}$에 반비례합니다. $x$로 한 번 미분하면 크기에 $t^{-1/2}$이, $t$로 한 번 미분하면 $t^{-1}$이 붙습니다. 시각이 길이의 제곱처럼 움직이기 때문이고, 포물 길이는 이 셈을 적은 것입니다. 열방정식의 어림에서 시각의 지수가 맞는지는 이 셈으로 빠르게 확인할 수 있습니다.

(6)은 처음 보면 이상한 말입니다. $t > 0$에서 봉우리이던 함수를 $t \le 0$에서 $0$으로 이었는데 이은 자리가 매끄럽습니다. 원점이 아닌 점 $(x_0, 0)$에서 보면 열은 아직 오지 않았고, 시각 $t$에 도착한 양은 $e^{-\lVert x_0 \rVert^2/(4t)}$의 크기라서 $t$의 어떤 거듭제곱보다 작습니다. 원점에서는 다릅니다. $t = \lVert x \rVert^2$을 따라 원점으로 가면 값이 한없이 커집니다. 모든 특이함이 한 점에 모여 있다는 이 사실에서 [[heat-equation-in-n-variables|열방정식]]의 해의 안쪽 매끄러움이 나옵니다.

(8)은 어떤 자리가 가장 뜨거워지는 때를 말합니다. 거리 $\varrho$인 곳은 시각 $\frac{\varrho^2}{2n}$까지 데워지다가 그 뒤로 식습니다.

## 증명

:::idea
미분할 때마다 $\frac{1}{\sqrt{t}}$의 거듭제곱과 $\frac{x}{\sqrt{t}}$의 다항식이 붙는다는 것을 귀납으로 보입니다. 다항식이 아무리 커도 가우스 함수의 지수를 반만 내어 주면 눌러집니다. 그래서 (2)와 (6)의 어림이 함께 나옵니다.
:::

:::hint
$z = \frac{x}{\sqrt{t}}$로 쓰면 $e^{-\lVert z \rVert^2/4} = e^{-\lVert z \rVert^2/8}e^{-\lVert z \rVert^2/8}$입니다. 앞의 것으로 다항식을 누르고 뒤의 것은 폭이 조금 넓은 열핵으로 남기세요.
:::

:::hint
(6)에서 원점이 아닌 점 $(x_0, 0)$의 둘레에서는 $\lVert x \rVert$가 양수인 상수보다 큽니다. 그때 $t^{-N}e^{-c/t}$가 $t \to 0+$에서 어떻게 되는지 보세요.
:::

:::proof
**1의 증명.** $t > 0$에서 $H$는 $t$의 거듭제곱, 다항함수, $\exp$의 합성과 곱이므로 매끄럽다(부분집합 위의 매끄러운 사상의 (4), (5), (8)). $\partial_j$를 지수에 쓰면 $-\frac{x_j}{2t}$가 나오고, 한 번 더 미분하면 둘째 식이다. $t$로 미분하면 $(4\pi t)^{-n/2}$에서 $-\frac{n}{2t}$, 지수에서 $\frac{\lVert x \rVert^2}{4t^2}$이 나온다. 둘째 식에서 $i = j$로 두고 더하면 셋째 식의 오른쪽이다.

**2의 증명.** (i) $\alpha$의 길이에 대한 귀납으로 보인다. $\alpha = \emptyset$이면 $P_\emptyset = 1$이다. $F(x, t) = t^{-m/2}P(x/\sqrt{t})H(x, t)$이고 $P$가 다항함수라 하자. $z = x/\sqrt{t}$로 쓰면 (1)에 의해
$$
\begin{aligned}
\partial_j F &= t^{-(m+1)/2}\Bigl(\partial_j P(z) \\
&\qquad - \tfrac12 z_jP(z)\Bigr)H, \\
\partial_t F &= t^{-(m+2)/2}\Bigl(-\tfrac{m}{2}P(z) \\
&\qquad - \tfrac12\sum_{j=1}^{n} z_j\partial_j P(z) \\
&\qquad + \bigl(\tfrac14\lVert z \rVert^2 - \tfrac{n}{2}\bigr)P(z)\Bigr)H
\end{aligned}
$$
이다. 괄호 안은 다시 $z$의 다항함수이고, 지수의 분자는 $x$로 미분하면 $1$, $t$로 미분하면 $2$만큼 커진다. 번호 열의 맨 앞에 항을 하나 더한 것의 편도함수가 이 꼴이므로 귀납이 끝난다.

(ii) $z = x/\sqrt{t}$일 때
$$
\begin{aligned}
H(x, t) &= \frac{e^{-\lVert z \rVert^2/8}}{(4\pi t)^{n/2}}\,e^{-\lVert x \rVert^2/(8t)} \\
&= 2^{n/2}e^{-\lVert z \rVert^2/8}H(x, 2t)
\end{aligned}
$$
이다. $|P_\alpha(z)| \le c(1 + \lVert z \rVert)^N$인 $c$, $N$이 있고 $(1 + r)^Ne^{-r^2/8}$은 $r \ge 0$에서 유계이므로([[limits-of-exponential-logarithm-and-powers|지수함수·로그·거듭제곱의 극한]]의 (6)), 첫 부등식이 성립한다. 둘째 부등식은 첫 부등식을 적분하고 (3)의 적분값을 쓴 것이다. (3)의 그 부분은 (2)를 쓰지 않는다.

(iii) $\mathbb{R}^n \times (0, \infty)$의 점 $(x, t)$에서의 값이 $\int_{\mathbb{R}^n} H(x - y, t)\,dy$인 함수를 생각한다. $y$를 $x - y$로 바꾸면([[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (5)) (3)에 의해 이 값은 언제나 $1$이다. $t_0 > 0$이고 $\frac{t_0}{2} < t < 2t_0$, $\lVert x - x_0 \rVert < 1$이면, 첫 부등식과 $\lVert x - y \rVert^2 \ge \frac12\lVert y - x_0 \rVert^2 - 1$에 의해 $|\partial_\beta H(x - y, t)|$는 $\exp\bigl(-\frac{\lVert y - x_0 \rVert^2}{32t_0}\bigr)$의 상수배 이하이고 이것은 적분할 수 있다. 상수는 번호 열 $\beta$와 $t_0$으로 정해진다. 그래서 [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (3)을 쓸 수 있고
$$
0 = \partial_\alpha 1 = \int_{\mathbb{R}^n} (\partial_\alpha H)(x - y, t)\,dy
$$
이다. $y$를 $x - y$로 바꾸면 결론이다.

**3의 증명.** 값이 양수인 것은 식에서 보인다. 적분은 직선의 열핵의 적분이 $1$이라는 것([[heat-kernel|열핵]]의 (3))과 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (4)를 좌표의 개수에 대한 귀납으로 쓴 것이다. $\lVert x \rVert \ge \delta$이면 (2)의 (ii)의 계산에서 $e^{-\lVert z \rVert^2/8} \le e^{-\delta^2/(8t)}$이므로 둘째 부등식이 나온다. 이것을 열린집합 $\{\lVert x \rVert > \delta\}$에서 적분하고 $H(\cdot, 2t)$의 적분이 $1$ 이하임을 쓴다.

**4와 5의 증명.** (5)는 ℝⁿ 의 푸리에 변환의 (5)에서 가우스 핵의 첨자를 $4\pi t$로 둔 것이다. 합성곱의 변환은 변환의 곱이므로(ℝⁿ 의 합성곱의 (2)) (4)의 양쪽의 푸리에 변환은 모두 $\exp(-4\pi^2(s + t)\lVert \xi \rVert^2)$이다. 두 함수는 연속이고 절대적분가능하므로 [[fourier-inversion-on-rn|ℝⁿ 의 푸리에 반전 공식]]의 (4)에 의해 같다.

**6의 증명.** 번호 열 $\alpha$마다 $t > 0$에서 $\partial_\alpha H$, $t \le 0$에서 $0$인 함수를 $F_\alpha : \mathbb{R}^{n+1} - \{0\} \to \mathbb{R}$라 하자. $F_\alpha$가 연속이고, 모든 $j \in \{1, \dots, n + 1\}$에서 $\partial_jF_\alpha$가 있고 $F_{\alpha'}$과 같다는 것($\alpha'$은 $\alpha$의 앞에 $j$를 붙인 번호 열)을 보이면 된다. 그러면 $H = F_\emptyset$은 모든 번호 열의 편도함수를 연속으로 갖는다.

$t \ne 0$인 점에서는 (1)과 상수함수의 미분이다. $x_0 \ne 0$이고 $\varrho = \frac12\lVert x_0 \rVert$라 하자. $\lVert x - x_0 \rVert < \varrho$이면 $\lVert x \rVert > \varrho$이므로, $0 < t$일 때 (2)의 (ii)에 의해
$$
\begin{aligned}
|\partial_\alpha H(x, t)| &\le \frac{C_\alpha}{(8\pi)^{n/2}}\,t^{-(|\alpha|_* + n)/2} \\
&\qquad \cdot e^{-\varrho^2/(8t)}
\end{aligned}
$$
이다. 오른쪽은 $x$에 무관하고, $t \to 0+$일 때 $t$로 한 번 더 나누어도 $0$으로 간다(지수함수·로그·거듭제곱의 극한의 (7). $t$를 $\frac{8t}{\varrho^2}$로 바꾸어 쓴다). 따라서 $F_\alpha$는 $(x_0, 0)$에서 연속이고, $F_\alpha(x_0, 0) = 0$이므로 $h \ne 0$일 때 $\frac{F_\alpha(x_0, h)}{h}$는 $0$으로 간다. 곧 $\partial_tF_\alpha(x_0, 0) = 0$이다. $j \le n$이면 $t = 0$인 면에서 $F_\alpha$가 $0$이므로 $\partial_jF_\alpha(x_0, 0) = 0$이다.

**7의 증명.** $Pe_1 = \omega$인 직교행렬 $P$를 잡는다. $H(Px, t) = H(x, t)$이므로 $x = Py$로 바꾸면 $|\partial_\omega H(Py, t)| = \frac{|\langle Py, Pe_1 \rangle|}{2t}H(Py, t) = \frac{|y_1|}{2t}H(y, t)$이다. 변수 바꾸기와 곱꼴의 적분에 의해 첫 적분은
$$
\begin{aligned}
&\int_{-\infty}^{\infty} \frac{|r|}{2t}\,\mathsf{K}_{4\pi t}(r)\,dr \\
&\ = \frac{1}{\sqrt{4\pi t}}\int_0^\infty \frac{r}{t}\,e^{-r^2/(4t)}\,dr \\
&\ = \frac{2}{\sqrt{4\pi t}} = \frac{1}{\sqrt{\pi t}}
\end{aligned}
$$
이다($-2e^{-r^2/(4t)}$의 도함수가 $\frac{r}{t}e^{-r^2/(4t)}$이다). 둘째 식에서는 $|\langle x, \omega \rangle| \le \lVert x \rVert$이므로([[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]) $|\partial_\omega H| \le (4\pi t)^{-n/2}\frac{r}{2t}e^{-r^2/(4t)}$($r = \lVert x \rVert$)이다. $re^{-r^2/(4t)}$의 도함수는 $(1 - \frac{r^2}{2t})e^{-r^2/(4t)}$이므로 $r = \sqrt{2t}$에서 가장 크고 그때 $\frac{r}{2t}e^{-r^2/(4t)} = \frac{1}{\sqrt{2t}}e^{-1/2}$이다. $x = \sqrt{2t}\,\omega$에서 등호가 된다.

**8의 증명.** (1)에 의해 $\partial_t H = \frac{1}{4t^2}(\varrho^2 - 2nt)H$이고 그 부호는 $\varrho^2 - 2nt$의 부호이다.

**9의 증명.** 식에 넣으면 지수는 그대로이고 앞의 인수에서 $(\lambda^2)^{-n/2} = \lambda^{-n}$이 나온다.
:::

## 예시와 반례

:::example[가장 뜨거워지는 때와 그 온도]
$n = 3$이고 원점에서 거리가 $\varrho$인 곳을 봅시다. (8)에 의해 시각 $t = \frac{\varrho^2}{6}$에 가장 뜨겁고 그 값은
$$
\Bigl(\frac{6}{4\pi\varrho^2}\Bigr)^{3/2}e^{-3/2} = \Bigl(\frac{3}{2\pi e}\Bigr)^{3/2}\varrho^{-3}
$$
입니다. 거리가 두 배인 곳은 네 배 늦게 가장 뜨거워지고, 그 온도는 $8$분의 $1$입니다. 시각은 길이의 제곱으로, 높이는 부피의 역수로 움직인다는 (9)의 규칙이 그대로 나옵니다.
:::

:::example[포물 길이로 세기]
$n = 2$에서 $\alpha = (1, 1, 2, 3)$이면 $|\alpha|_* = 1 + 1 + 1 + 2 = 5$이고, (2)의 (ii)는 $\int |\partial_1\partial_1\partial_2\partial_tH|\,dx \le C_\alpha t^{-5/2}$이라고 말합니다. $\partial_t H = \operatorname{lap} H$이므로 $\partial_t$ 하나를 $x$에 대한 미분 둘로 바꾸어 세어도 같은 수입니다.
:::

:::counterexample[원점 가까이에서는 유계가 아니다]
(6)에서 원점을 뺀 것은 필요한 일입니다. $H(0, t) = (4\pi t)^{-n/2}$은 $t \to 0+$에서 한없이 커지고, $H(0, t)$는 $t < 0$에서 $0$입니다. 원점에서 어떤 값을 주어도 연속이 되지 않습니다. 그래도 $\int_0^T\int_{\mathbb{R}^n} H(x, t)\,dx\,dt = T$이므로 적분할 수 있는 특이함입니다.
:::

:::counterexample[이계 편도함수는 시공간에서 적분할 수 없다]
$n = 1$일 때 크기 바꾸기로 $\int_{\mathbb{R}} |\partial_1\partial_1H(x, t)|\,dx = \frac{c}{t}$이고 $c = \int_{\mathbb{R}} |\partial_1\partial_1H(x, 1)|\,dx$는 양수입니다. $\frac1t$은 $0$ 가까이에서 적분할 수 없으므로, $\int_0^T\int_{\mathbb{R}} |\partial_1\partial_1H|$은 $\infty$입니다. 열원이 있는 방정식에서 적분 안으로 미분을 두 번 넣으려 할 때 이 사실이 걸림돌이 됩니다.
:::

## 확인 질문

:::check[‖x‖ = 1 인 곳이 가장 뜨거워지는 시각은 차원이 커지면 어떻게 되는가? 까닭은 무엇인가?]
시각은 $\frac{1}{2n}$이므로 차원이 클수록 이릅니다. 열이 퍼진 거리의 제곱의 평균은 $\int \lVert x \rVert^2\,\mathsf{K}^n_{4\pi t}(x)\,dx = 2nt$입니다. 좌표마다 $2t$씩 더해지기 때문입니다. 이 평균이 $1$이 되는 때가 바로 그 시각입니다.
:::

:::check[(2)의 (iii)은 α = (n + 1) 일 때 무엇을 말하는가?]
$\int \partial_t H(x, t)\,dx = 0$이고, 전체 열의 양이 시각에 따라 변하지 않는다는 말입니다. $\partial_t H = \operatorname{lap} H$이므로 $\int \operatorname{lap} H = 0$이라는 말과도 같습니다. 멀리서 열이 드나들지 않는다는 뜻입니다.
:::
