---
title: ℝⁿ 의 푸리에 변환
title_en: The Fourier Transform on ℝⁿ
aliases: [여러 변수의 푸리에 변환, ℝⁿ 의 가우스 핵, 다차원 푸리에 변환, Fourier transform on R^n, multidimensional Fourier transform]
kind: definition
field: harmonic-analysis
msc: ["42B10"]
level: grad
summary: "ℝⁿ 에서 절대적분가능한 복소수값 함수에 지수에 2π 가 들어간 푸리에 변환을 정한다. 평행이동, 진동 곱하기, 일차 변환, 곱꼴, 켤레가 변환 쪽에서 무엇이 되는지와 가우스 함수의 변환을 보인다."
requires: [complex-field, complex-conjugate, complex-exponential-function, addition-law-of-complex-exponential, derivative-of-complex-valued-function, real-power, standard-inner-product, norm-in-inner-product-space, transpose, invertible-matrix, determinant, orthogonal-matrix, change-of-variables-on-open-sets, iterated-integrals-on-open-sets, parameter-integrals-over-open-sets, function-of-moderate-decrease, fourier-transform, fourier-transform-of-gaussian, gaussian-kernel, complex-valued-integrals-over-open-sets]
sources:
  - ref: laugesen-harmonic-analysis
    loc: "14장 Fourier transforms: basic properties, Definition 14.1 (p.79), Theorem 14.2, Corollary 14.3, Lemma 14.4 (p.80), Example 14.8 과 Table 14.1 (pp.81–82)"
    checked: original
    note: "출처는 르베그 적분가능한 함수에 ∫ f(x) exp(−iξx) dx 를 쓰고 지수에 2π 를 넣지 않는다. 이 항목은 리만 적분의 상한으로 정한 적분을 쓰고 ξ 의 눈금이 2π 배 다르다. (1), (2), (3), (6)은 Theorem 14.2 의 목록과 Corollary 14.3, (4)는 Lemma 14.4, (5)는 Example 14.8 의 4번에 맞대응한다. 출처는 Theorem 14.2 의 증명을 연속 말고는 연습문제로 두므로 여기서 증명을 썼다. Example 14.8 의 1번은 구간의 지시함수의 변환이고, 예시 '상자의 지시함수'는 그것을 좌표마다 곱한 것이다. 지름 대칭인 함수의 변환은 출처에서도 직교행렬로 얻는다."
  - ref: dionne-partial-differential-equations
    loc: "Fourier Transforms 절, distributions.tex:1205–1212 (정의), 1276–1361 (가우스 함수의 변환)"
    checked: original
    note: "출처는 지수에 2π 를 넣지 않고 적분을 (2π)^{n/2} 으로 나눈다. 출처의 exp(−a‖x‖²) 의 변환 (2a)^{−n/2} exp(−‖y‖²/(4a)) 에서 a = πt 로 두고 y = 2πξ 와 상수 (2π)^{n/2} 을 맞추면 이 항목의 (5)의 첫 식이 된다. 출처도 좌표마다의 곱으로 한 변수에 돌리고, 한 변수의 적분은 코시 정리로 구한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
복소수의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate]], 복소 지수함수 $\exp$는 [[complex-exponential-function]]의 것이다. $\langle x, \xi \rangle$는 [[standard-inner-product|ℝⁿ 의 표준내적]], $\lVert x \rVert$는 그 [[norm-in-inner-product-space|노름]]이다. 복소수값 함수의 절대적분가능과 적분은 [[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]의 것이고, 이어 붙인 벡터 $x \frown y$는 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 것이다. 행렬 $A$의 전치는 $A^T$([[transpose|전치행렬]]), 행렬식은 $\det A$([[determinant|행렬식]])로 쓴다. $n$은 자연수이다.

**푸리에 변환.** $f : \mathbb{R}^n \to \mathbb{C}$가 절대적분가능하다고 하자. $\xi \in \mathbb{R}^n$에서의 값이
$$
\begin{aligned}
&\mathsf{F}f(\xi) \\
&\quad = \int_{\mathbb{R}^n} f(x)\exp(-2\pi i\langle x, \xi \rangle)\,dx
\end{aligned}
$$
인 함수 $\mathsf{F}f : \mathbb{R}^n \to \mathbb{C}$를 $f$의 **푸리에 변환**(Fourier transform)이라 한다. $f$는 연속이 아니어도 된다. 식으로 정한 함수의 푸리에 변환은 $\mathsf{F}\bigl(\exp(-\pi\lVert x \rVert^2)\bigr)(\xi)$처럼 식을 괄호 안에 적어 나타내고, 이때 $x$는 변환하는 함수의 변수이다.

**$\mathbb{R}^n$의 가우스 핵.** 실수 $t > 0$에 대하여
$$
\mathsf{K}^n_t(x) = t^{-n/2}\exp\Bigl(-\frac{\pi\lVert x \rVert^2}{t}\Bigr)
$$
으로 정한 함수 $\mathsf{K}^n_t : \mathbb{R}^n \to \mathbb{R}$를 $\mathbb{R}^n$의 가우스 핵이라 한다. [[gaussian-kernel|가우스 핵]] $\mathsf{K}_t$로 적으면 $\mathsf{K}^n_t(x) = \prod_{j=1}^{n}\mathsf{K}_t(x_j)$이다.

다음이 성립한다. $f, g : \mathbb{R}^n \to \mathbb{C}$는 절대적분가능하고, $c$는 복소수, $a, \xi \in \mathbb{R}^n$, $\lambda$와 $t$는 양의 실수이다.

1. (기본) $\mathsf{F}f$는 연속이고 모든 $\xi$에서 $|\mathsf{F}f(\xi)| \le \int_{\mathbb{R}^n} |f|$이다. $\mathsf{F}f(0) = \int_{\mathbb{R}^n} f$이고, $\mathsf{F}(f + g) = \mathsf{F}f + \mathsf{F}g$, $\mathsf{F}(cf) = c\,\mathsf{F}f$이다. $n = 1$이고 $f$가 알맞게 감소하면 $\mathsf{F}f$는 [[fourier-transform|푸리에 변환]]의 것과 같다.
2. (옮기기와 진동 곱하기)
   $$
   \begin{aligned}
   &\mathsf{F}\bigl(f(x - a)\bigr)(\xi) \\
   &\quad = \exp(-2\pi i\langle a, \xi \rangle)\,\mathsf{F}f(\xi), \\
   &\mathsf{F}\bigl(\exp(2\pi i\langle a, x \rangle)f(x)\bigr)(\xi) \\
   &\quad = \mathsf{F}f(\xi - a)
   \end{aligned}
   $$
   이다.
3. (일차 변환) $A$가 $n \times n$ [[invertible-matrix|가역행렬]]이면
   $$
   \begin{aligned}
   &\mathsf{F}\bigl(f(Ax)\bigr)(\xi) \\
   &\quad = |\det A|^{-1}\,\mathsf{F}f\bigl((A^T)^{-1}\xi\bigr)
   \end{aligned}
   $$
   이다. 특히 $\mathsf{F}\bigl(f(x/\lambda)\bigr)(\xi) = \lambda^n\,\mathsf{F}f(\lambda\xi)$이고, $P$가 [[orthogonal-matrix|직교행렬]]이면 $\mathsf{F}\bigl(f(Px)\bigr)(\xi) = \mathsf{F}f(P\xi)$이다. $\lVert x \rVert = \lVert y \rVert$인 모든 $x$, $y$에서 $f(x) = f(y)$이면, $\lVert \xi \rVert = \lVert \eta \rVert$인 모든 $\xi$, $\eta$에서 $\mathsf{F}f(\xi) = \mathsf{F}f(\eta)$이다.
4. (곱꼴) $k$, $l$이 자연수이고 $u : \mathbb{R}^k \to \mathbb{C}$와 $w : \mathbb{R}^l \to \mathbb{C}$가 절대적분가능하면, $x \frown y$에서의 값이 $u(x)w(y)$인 함수는 $\mathbb{R}^{k+l}$에서 절대적분가능하고 그 푸리에 변환의 $\xi \frown \eta$에서의 값은 $\mathsf{F}u(\xi)\,\mathsf{F}w(\eta)$이다.
5. (가우스 함수) $\mathsf{K}^n_t$는 연속이고 절대적분가능하며 모든 값이 양수이고 $\int_{\mathbb{R}^n} \mathsf{K}^n_t = 1$이다. 또
   $$
   \begin{aligned}
   &\mathsf{F}\bigl(\exp(-\pi t\lVert x \rVert^2)\bigr)(\xi) \\
   &\quad = \mathsf{K}^n_t(\xi), \\
   &\mathsf{F}\mathsf{K}^n_t(\xi) \\
   &\quad = \exp(-\pi t\lVert \xi \rVert^2)
   \end{aligned}
   $$
   이다.
6. (켤레) $\mathsf{F}\overline{f}(\xi) = \overline{\mathsf{F}f(-\xi)}$이다. 특히 $f$의 값이 모두 실수이면 $\mathsf{F}f(-\xi) = \overline{\mathsf{F}f(\xi)}$이다.
:::

:::english
The operations of complex numbers with the convention of writing a real number where a complex number is expected, the conjugate, and the complex exponential function $\exp$ are those of their entries. $\langle x, \xi \rangle$ is the standard inner product on $\mathbb{R}^n$ and $\lVert x \rVert$ its norm. Absolute integrability and the integral of complex-valued functions are those of the entry on integrals of complex-valued functions over open sets, and the concatenated vector $x \frown y$ is that of the entry on iterated integrals on open sets. The transpose of a matrix $A$ is written $A^T$ and its determinant $\det A$. Here $n$ is a natural number.

**Fourier transform.** Let $f : \mathbb{R}^n \to \mathbb{C}$ be absolutely integrable. The function $\mathsf{F}f : \mathbb{R}^n \to \mathbb{C}$ with value
$$
\begin{aligned}
&\mathsf{F}f(\xi) \\
&\quad = \int_{\mathbb{R}^n} f(x)\exp(-2\pi i\langle x, \xi \rangle)\,dx
\end{aligned}
$$
at $\xi \in \mathbb{R}^n$ is called the **Fourier transform** of $f$. $f$ need not be continuous. The Fourier transform of a function given by a formula is written with the formula in parentheses, as in $\mathsf{F}\bigl(\exp(-\pi\lVert x \rVert^2)\bigr)(\xi)$, where $x$ is the variable of the function being transformed.

**Gauss kernel on $\mathbb{R}^n$.** For real $t > 0$ the function $\mathsf{K}^n_t : \mathbb{R}^n \to \mathbb{R}$ defined by
$$
\mathsf{K}^n_t(x) = t^{-n/2}\exp\Bigl(-\frac{\pi\lVert x \rVert^2}{t}\Bigr)
$$
is called the Gauss kernel on $\mathbb{R}^n$. In terms of the Gauss kernel $\mathsf{K}_t$ we have $\mathsf{K}^n_t(x) = \prod_{j=1}^{n}\mathsf{K}_t(x_j)$.

The following hold. Here $f, g : \mathbb{R}^n \to \mathbb{C}$ are absolutely integrable, $c$ is a complex number, $a, \xi \in \mathbb{R}^n$, and $\lambda$ and $t$ are positive real numbers.

1. (Basics) $\mathsf{F}f$ is continuous and $|\mathsf{F}f(\xi)| \le \int_{\mathbb{R}^n} |f|$ for every $\xi$. We have $\mathsf{F}f(0) = \int_{\mathbb{R}^n} f$, $\mathsf{F}(f + g) = \mathsf{F}f + \mathsf{F}g$ and $\mathsf{F}(cf) = c\,\mathsf{F}f$. If $n = 1$ and $f$ is of moderate decrease, $\mathsf{F}f$ is the same as in the entry on the Fourier transform.
2. (Translation and modulation)
   $$
   \begin{aligned}
   &\mathsf{F}\bigl(f(x - a)\bigr)(\xi) \\
   &\quad = \exp(-2\pi i\langle a, \xi \rangle)\,\mathsf{F}f(\xi), \\
   &\mathsf{F}\bigl(\exp(2\pi i\langle a, x \rangle)f(x)\bigr)(\xi) \\
   &\quad = \mathsf{F}f(\xi - a).
   \end{aligned}
   $$
3. (Linear changes of variable) If $A$ is an invertible $n \times n$ matrix, then
   $$
   \begin{aligned}
   &\mathsf{F}\bigl(f(Ax)\bigr)(\xi) \\
   &\quad = |\det A|^{-1}\,\mathsf{F}f\bigl((A^T)^{-1}\xi\bigr).
   \end{aligned}
   $$
   In particular $\mathsf{F}\bigl(f(x/\lambda)\bigr)(\xi) = \lambda^n\,\mathsf{F}f(\lambda\xi)$, and if $P$ is an orthogonal matrix, $\mathsf{F}\bigl(f(Px)\bigr)(\xi) = \mathsf{F}f(P\xi)$. If $f(x) = f(y)$ for all $x$, $y$ with $\lVert x \rVert = \lVert y \rVert$, then $\mathsf{F}f(\xi) = \mathsf{F}f(\eta)$ for all $\xi$, $\eta$ with $\lVert \xi \rVert = \lVert \eta \rVert$.
4. (Products) If $k$, $l$ are natural numbers and $u : \mathbb{R}^k \to \mathbb{C}$ and $w : \mathbb{R}^l \to \mathbb{C}$ are absolutely integrable, then the function with value $u(x)w(y)$ at $x \frown y$ is absolutely integrable on $\mathbb{R}^{k+l}$ and its Fourier transform has the value $\mathsf{F}u(\xi)\,\mathsf{F}w(\eta)$ at $\xi \frown \eta$.
5. (Gaussians) $\mathsf{K}^n_t$ is continuous and absolutely integrable, all its values are positive, and $\int_{\mathbb{R}^n} \mathsf{K}^n_t = 1$. Also
   $$
   \begin{aligned}
   &\mathsf{F}\bigl(\exp(-\pi t\lVert x \rVert^2)\bigr)(\xi) \\
   &\quad = \mathsf{K}^n_t(\xi), \\
   &\mathsf{F}\mathsf{K}^n_t(\xi) \\
   &\quad = \exp(-\pi t\lVert \xi \rVert^2).
   \end{aligned}
   $$
6. (Conjugates) $\mathsf{F}\overline{f}(\xi) = \overline{\mathsf{F}f(-\xi)}$. In particular, if all values of $f$ are real, then $\mathsf{F}f(-\xi) = \overline{\mathsf{F}f(\xi)}$.
:::

## 직관

$\exp(2\pi i\langle x, \xi \rangle)$는 $\xi$ 방향으로만 변하는 평면파입니다. $\xi$에 수직인 초평면 위에서는 값이 일정하고, $\xi$ 방향으로 $\frac{1}{\lVert \xi \rVert}$만큼 가면 한 바퀴 돕니다. $\mathsf{F}f(\xi)$는 $f$에 이 평면파가 얼마나 들어 있는지를 잽니다. 한 변수에서 진동수 하나였던 것이 여러 변수에서는 방향과 진동수를 함께 담은 벡터가 됩니다.

(3)에서 전치가 나오는 까닭은 내적에 있습니다. 공간을 $A$로 늘이면 평면파의 마루 사이 간격도 늘어나고, $\langle A^{-1}y, \xi \rangle = \langle y, (A^{-1})^T\xi \rangle$만큼 $\xi$ 쪽이 반대로 줄어듭니다. 회전은 늘이지 않으므로 두 쪽을 똑같이 돌립니다. 그래서 회전해도 같은 함수의 변환은 회전해도 같습니다.

가우스 함수가 여러 변수에서도 자기 꼴을 지키는 것은 $\exp(-\pi\lVert x \rVert^2)$이 좌표마다의 가우스 함수의 곱이기 때문입니다. 곱꼴의 변환은 변환의 곱이므로 한 변수의 계산이 그대로 $n$번 쓰입니다.

## 증명

:::idea
지수함수의 절댓값이 $1$이므로 $|f|$가 모든 $\xi$에서 적분을 누른다. 연속은 매개변수 적분의 정리에서, (2)와 (3)은 아핀 변수 바꾸기에서, (4)는 반복적분에서 나온다. (5)는 (4)로 한 변수에 돌린다.
:::

:::hint
$\lVert \xi \rVert = \lVert \eta \rVert$이고 $\xi \ne \eta$일 때 $\xi$를 $\eta$로 옮기는 직교행렬을 $v = \xi - \eta$에 수직인 초평면에 대한 반사로 적어 보아라.
:::

:::proof
$e_\xi(x) = \exp(-2\pi i\langle x, \xi \rangle)$로 쓴다. $(\xi, x)$의 함수로서 연속이고 $|e_\xi(x)| = 1$이다([[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8), [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (5)). 그래서 $fe_\xi$는 절대적분가능하고([[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]의 (2)) 정의의 적분이 있다.

**(1).** 부등식은 같은 항목의 (1)에서, 선형성도 거기에서 나온다. 연속은 그 항목의 (3)의 (iv)가 옮긴 [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (1)에서 $X = U = \mathbb{R}^n$, $k(\xi, x) = e_\xi(x)$, $w = f$로 둔 것이다. $|k(\xi, x)f(x)| = |f(x)|$이므로 $v = |f|$가 모든 $\xi$에서 한꺼번에 누른다. $e_0 = 1$이므로 $\mathsf{F}f(0) = \int f$이다. $n = 1$이고 $f$가 알맞게 감소하면 $f$는 연속이고 이상적분이 절대수렴하므로([[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (1)) 앞 항목의 (4)에 의해 두 적분은 같다.

**(2).** $x = y + a$로 바꾸면 $\langle y + a, \xi \rangle = \langle y, \xi \rangle + \langle a, \xi \rangle$이므로 첫 식이 나온다([[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (5)에서 $J = 1$). $\exp(2\pi i\langle a, x \rangle)e_\xi(x) = e_{\xi - a}(x)$이므로 둘째 식은 정의 그대로이다.

**(3).** $F(y) = f(y)\exp(-2\pi i\langle A^{-1}y, \xi \rangle)$로 두면 $F$는 절대적분가능하고, 변수 바꾸기 $y = Ax$에 의해
$$
\begin{aligned}
&\int_{\mathbb{R}^n} F(y)\,dy \\
&\quad = |\det A|\int_{\mathbb{R}^n} f(Ax)e_\xi(x)\,dx
\end{aligned}
$$
이다. $\langle A^{-1}y, \xi \rangle = \langle y, (A^T)^{-1}\xi \rangle$이므로 왼쪽은 $\mathsf{F}f\bigl((A^T)^{-1}\xi\bigr)$이다. $A = \lambda^{-1}I$로 두면 $|\det A|^{-1} = \lambda^n$, $(A^T)^{-1}\xi = \lambda\xi$이다. $P$가 직교행렬이면 $(P^T)^{-1} = P$이고 $|\det P| = 1$이다([[orthogonal-matrix|직교행렬]]의 (2), (5)).

끝으로 $f$의 값이 $\lVert x \rVert$로만 정해진다고 하고 $\lVert \xi \rVert = \lVert \eta \rVert$, $\xi \ne \eta$라 하자. $v = \xi - \eta$에 대하여
$$
Px = x - \frac{2\langle x, v \rangle}{\lVert v \rVert^2}\,v
$$
로 정한 선형사상의 행렬을 $P$라 한다. $\lVert Px \rVert^2 = \lVert x \rVert^2 - \frac{4\langle x, v \rangle^2}{\lVert v \rVert^2} + \frac{4\langle x, v \rangle^2}{\lVert v \rVert^2} = \lVert x \rVert^2$이므로 $P$는 직교행렬이다([[orthogonal-matrix|직교행렬]]의 (2)의 (아)). $\lVert v \rVert^2 = 2\lVert \xi \rVert^2 - 2\langle \xi, \eta \rangle = 2\langle \xi, v \rangle$이므로 $P\xi = \xi - v = \eta$이다. $f(Px) = f(x)$이므로 $\mathsf{F}f(\xi) = \mathsf{F}\bigl(f(Px)\bigr)(\xi) = \mathsf{F}f(P\xi) = \mathsf{F}f(\eta)$이다.

**(4).** $u$와 $w$의 성분에 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (4)를 쓰면 $q(x \frown y) = u(x)w(y)$는 상자마다 적분가능하다. $\langle x \frown y, \xi \frown \eta \rangle = \langle x, \xi \rangle + \langle y, \eta \rangle$이므로 $q(x \frown y)e_{\xi \frown \eta}(x \frown y)$는 $u(x)e_\xi(x)$와 $w(y)e_\eta(y)$의 곱이다. 이 함수의 절댓값은 $|u(x)||w(y)|$이고 단면은 상자마다 적분가능하므로, [[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]의 (3)의 (ii)에 의해 반복적분으로 계산하면 $\mathsf{F}u(\xi)\,\mathsf{F}w(\eta)$가 된다.

**(5).** $n = 1$이면 [[fourier-transform-of-gaussian|가우스 함수의 푸리에 변환]]의 (1)과 [[gaussian-kernel|가우스 핵]]의 (1)이다. $n \ge 2$이면 $\exp(-\pi t\lVert x \rVert^2)$과 $\mathsf{K}^n_t$는 처음 $n - 1$개 좌표의 같은 함수와 마지막 좌표의 같은 함수의 곱이므로 (4)와 $n$에 대한 귀납으로 두 식이 나온다. 상수는 $t^{-(n-1)/2}t^{-1/2} = t^{-n/2}$이다. 연속이고 값이 양수인 것은 식에서 보이고, 둘째 식에 $\xi = 0$을 넣으면 적분은 $1$이다.

**(6).** $\overline{f(x)e_{-\xi}(x)} = \overline{f(x)}\,e_\xi(x)$이므로([[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (5)) 적분의 켤레가 켤레의 적분이라는 것을 쓰면 첫 식이다. $f$의 값이 실수이면 $\overline{f} = f$이고, $\xi$ 자리에 $-\xi$를 넣어 둘째 식을 얻는다.
:::

## 예시와 반례

:::example[상자의 지시함수]
$a_1, \dots, a_n$이 양수이고 $f$가 상자 $\{x : |x_j| \le a_j\}$에서 $1$, 그 밖에서 $0$이라 합시다. $f$는 연속이 아니지만 절대적분가능합니다. (4)에 의해 모든 $\xi_j \ne 0$인 $\xi$에서
$$
\mathsf{F}f(\xi) = \prod_{j=1}^{n}\frac{\sin(2\pi a_j\xi_j)}{\pi\xi_j}
$$
이고, $\xi_j = 0$인 좌표의 인수는 $2a_j$입니다. $n = 2$이고 $a_1 = 1$, $a_2 = \frac{1}{4}$이면 $x_1$ 쪽으로 긴 상자의 변환은 첫 영점이 $\xi_1 = \frac{1}{2}$, $\xi_2 = 2$에 있어 $\xi_2$ 쪽으로 깁니다.
:::

:::example[기울어진 가우스 함수]
$n = 2$이고 $f(x) = \exp\bigl(-\pi(x_1^2 + (x_2 - x_1)^2)\bigr)$이라 합시다. $A = \begin{pmatrix} 1 & 0 \\ -1 & 1 \end{pmatrix}$이면 $f(x) = \exp(-\pi\lVert Ax \rVert^2)$입니다. $\det A = 1$이고 $(A^T)^{-1} = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$이므로 (3)과 (5)에 의해
$$
\begin{aligned}
&\mathsf{F}f(\xi) \\
&\quad = \exp\bigl(-\pi((\xi_1 + \xi_2)^2 + \xi_2^2)\bigr)
\end{aligned}
$$
입니다.
:::

:::counterexample[절대적분가능한 함수의 변환이 절대적분가능하지 않은 경우]
$n = 1$이고 $f$가 $[-\frac{1}{2}, \frac{1}{2}]$의 지시함수이면 $\mathsf{F}f(\xi) = \frac{\sin(\pi\xi)}{\pi\xi}$입니다. 자연수 $m$마다 $[m, m + 1]$에서 $|\sin(\pi\xi)|$의 적분이 $\frac{2}{\pi}$이므로 $\int_m^{m+1} |\mathsf{F}f| \ge \frac{2}{\pi^2(m + 1)}$이고, 더하면 유계가 아닙니다. (1)은 $\mathsf{F}f$가 연속이고 유계라는 것까지만 말합니다.
:::

:::counterexample[길이만의 함수가 아니면 변환도 길이만으로 정해지지 않을 수 있다]
$n = 2$이고 $f(x) = \exp(-\pi(x_1^2 + 4x_2^2))$이면 $\mathsf{F}f(\xi) = \frac{1}{2}\exp\bigl(-\pi(\xi_1^2 + \frac{1}{4}\xi_2^2)\bigr)$입니다. $(1, 0)$과 $(0, 1)$은 길이가 같지만 값은 $\frac{1}{2}\exp(-\pi)$와 $\frac{1}{2}\exp(-\frac{\pi}{4})$로 다릅니다.
:::

## 확인 질문

:::check[f 를 넓게 늘이면 변환은 어떻게 되는가?]
$\lambda > 1$일 때 $f(x/\lambda)$의 변환은 $\lambda^n\mathsf{F}f(\lambda\xi)$입니다. 폭은 $\frac{1}{\lambda}$배로 좁아지고 높이는 $\lambda^n$배가 됩니다. 원점에서의 값 $\lambda^n\int f$가 늘어난 함수의 적분과 같은 것으로 확인할 수 있습니다.
:::

:::check[f 가 실수값이고 f(−x) = f(x) 이면 변환의 값은 어떤 수인가?]
실수입니다. (3)에서 $A = -I$로 두면 $\mathsf{F}f(-\xi) = \mathsf{F}f(\xi)$이고, (6)에 의해 $\mathsf{F}f(-\xi) = \overline{\mathsf{F}f(\xi)}$이므로 값이 자기 켤레와 같습니다.
:::
