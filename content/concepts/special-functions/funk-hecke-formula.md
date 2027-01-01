---
title: 풍크–헤케 공식
title_en: The Funk–Hecke Formula
aliases: [풍크–헤케 공식, Funk–Hecke formula, Hecke–Funk theorem, 풍크 헤케 정리]
kind: theorem
field: special-functions
msc: ["33C55", "45C05"]
level: undergrad
summary: "두 점의 내적에만 의존하는 함수를 핵으로 하여 구면조화함수의 평균을 내면, 같은 구면조화함수의 상수배가 나온다. 그 상수는 핵과 르장드르 다항식의 곱을 구간 [−1, 1] 에서 적분한 값의 절반이다. 핵이 복소수값인 경우와 구면 위의 다항식에 쓰는 꼴도 함께 보인다."
requires: [addition-theorem-for-spherical-harmonics, orthogonality-of-spherical-harmonics, spherical-mean-and-rotations, legendre-equation-and-generating-function, legendre-polynomials, orthogonal-polynomials, weierstrass-approximation-theorem, polynomial-function, standard-inner-product, real-function-space, continuous-map, complex-number, complex-field, integral-of-complex-valued-function, properties-of-integral-of-complex-valued-function, linearity-of-the-integral, monotonicity-of-the-integral, riemann-integral, integration-by-parts, complex-exponential-function, cosine-and-sine, derivatives-of-cosine-and-sine, absolute-value, finite-sum-of-reals, real-number-arithmetic, order-properties-of-reals]
proof: full
sources:
  - ref: frye-efthimiou-spherical-harmonics
    loc: "4.3절 Legendre Polynomials, Lemma 4.23 p.73–74, Theorem 4.24 p.74–75"
    checked: original
    note: "p 차원의 같은 정리이고 p = 3 으로 두면 (1)이다. 출처는 먼저 르장드르 다항식에서 식을 보인 다음, 모든 구면조화함수가 르장드르 다항식으로 만든 것의 일차결합이라는 것(Theorem 4.13)을 쓴다. 식 (4.36)의 무게는 (1 − t)^{(p−3)/2} 으로 인쇄되어 있는데, 바로 앞 Lemma 4.23 에서는 (1 − t²)^{(p−3)/2} 이다. p = 3 이면 둘 다 1 이다."
  - ref: dai-xu-spherical-harmonics
    loc: "2절 Projection operators and Zonal harmonics, Theorem 2.9 p.9"
    checked: original
    note: "다항식에서 재생 등식으로 보이고 바이어슈트라스 근사 정리로 연속함수에 옮긴 뒤, 적분가능한 함수까지 넓힌다. (1)의 증명은 처음 두 단계와 같은 길이고, 이 항목은 연속함수까지만 다룬다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 출처란을 원문과 다시 대조하고 반복 적분을 진술로 올렸다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$\mathbb{S}^2$와 구면 위의 평균 $\mathsf{m}$은 [[spherical-mean-and-rotations|구면 위의 평균과 회전]], $\mathscr{Y}_n$과 $\operatorname{Pol}_N(\mathbb{S}^2)$은 [[orthogonality-of-spherical-harmonics|구면조화함수와 직교성]], $\operatorname{Leg}_n$은 [[legendre-polynomials|르장드르 다항식]]의 것이다. $w$에 대한 평균 $\mathsf{m}_w(F(w))$는 [[addition-theorem-for-spherical-harmonics|구면조화함수의 덧셈 정리]]의 표기이다. $n$은 $0$ 이상인 정수이다.

**복소수값 함수의 평균.** 연속함수 $F : \mathbb{S}^2 \to \mathbb{C}$에 대하여
$$
\mathsf{m}(F) = \mathsf{m}(\operatorname{Re} F) + \mathsf{m}(\operatorname{Im} F)\,i
$$
로 정하고, $\mathsf{m}_w$도 같게 쓴다. $F$의 값이 모두 실수이면 앞의 뜻과 같다.

**계수 $\lambda_n(\varphi)$.** 연속함수 $\varphi : [-1, 1] \to \mathbb{C}$에 대하여
$$
\lambda_n(\varphi) = \frac{1}{2}\int_{-1}^1 \varphi(s)\operatorname{Leg}_n(s)\,ds
$$
로 둔다. $\varphi$의 값이 모두 실수이면 이것은 실수이고 실함수의 적분이다. 다음이 성립한다.

1. (풍크–헤케 공식) $\varphi : [-1, 1] \to \mathbb{R}$가 연속이고 $Y \in \mathscr{Y}_n$이면 모든 $x \in \mathbb{S}^2$에서
   $$
   \mathsf{m}_w\bigl(\varphi(\langle x, w \rangle)\,Y(w)\bigr) = \lambda_n(\varphi)\,Y(x)
   $$
   이다.
2. (복소수값 핵) $\varphi : [-1, 1] \to \mathbb{C}$가 연속이고 $Y \in \mathscr{Y}_n$이면 모든 $x \in \mathbb{S}^2$에서 (1)의 등식이 성립한다.
3. (구면 위의 다항식) $\varphi : [-1, 1] \to \mathbb{C}$가 연속이고 $Y_0 \in \mathscr{Y}_0, \dots, Y_N \in \mathscr{Y}_N$이며 $f = Y_0 + \cdots + Y_N \in \operatorname{Pol}_N(\mathbb{S}^2)$이면, 모든 $x \in \mathbb{S}^2$에서
   $$
   \begin{aligned}
   &\mathsf{m}_w\bigl(\varphi(\langle x, w \rangle)\,f(w)\bigr) \\
   &\quad = \sum_{k=0}^{N}\lambda_k(\varphi)\,Y_k(x)
   \end{aligned}
   $$
   이다.
4. (계수의 크기) $\varphi : [-1, 1] \to \mathbb{C}$가 연속이면
   $$
   |\lambda_n(\varphi)| \le \frac{1}{2}\int_{-1}^1 |\varphi(s)|\,ds
   $$
   이다. 또 $\lambda_0(\varphi) = \frac{1}{2}\int_{-1}^1 \varphi$이다.
:::

:::english
$\mathbb{S}^2$, the mean $\mathsf{m}$ over the sphere, $\mathscr{Y}_n$, $\operatorname{Pol}_N(\mathbb{S}^2)$, $\operatorname{Leg}_n$ and the notation $\mathsf{m}_w(F(w))$ for a mean in the variable $w$ are as defined earlier. Here $n$ is a nonnegative integer.

For a continuous function $F : \mathbb{S}^2 \to \mathbb{C}$ put $\mathsf{m}(F) = \mathsf{m}(\operatorname{Re} F) + \mathsf{m}(\operatorname{Im} F)\,i$, and use $\mathsf{m}_w$ in the same way. If all values of $F$ are real, this agrees with the earlier meaning.

For a continuous function $\varphi : [-1, 1] \to \mathbb{C}$ put $\lambda_n(\varphi) = \frac{1}{2}\int_{-1}^1 \varphi(s)\operatorname{Leg}_n(s)\,ds$. If all values of $\varphi$ are real, this is a real number and an integral of a real function. The following hold.

1. (**Funk–Hecke formula**) If $\varphi : [-1, 1] \to \mathbb{R}$ is continuous and $Y \in \mathscr{Y}_n$, then $\mathsf{m}_w\bigl(\varphi(\langle x, w \rangle)\,Y(w)\bigr) = \lambda_n(\varphi)\,Y(x)$ for every $x \in \mathbb{S}^2$.
2. (Complex-valued kernels) If $\varphi : [-1, 1] \to \mathbb{C}$ is continuous and $Y \in \mathscr{Y}_n$, then the equality in (1) holds for every $x \in \mathbb{S}^2$.
3. (Polynomials on the sphere) If $\varphi : [-1, 1] \to \mathbb{C}$ is continuous, $Y_0 \in \mathscr{Y}_0, \dots, Y_N \in \mathscr{Y}_N$ and $f = Y_0 + \cdots + Y_N \in \operatorname{Pol}_N(\mathbb{S}^2)$, then $\mathsf{m}_w\bigl(\varphi(\langle x, w \rangle)\,f(w)\bigr) = \sum_{k=0}^{N}\lambda_k(\varphi)\,Y_k(x)$ for every $x \in \mathbb{S}^2$.
4. (Size of the coefficients) If $\varphi : [-1, 1] \to \mathbb{C}$ is continuous, then $|\lambda_n(\varphi)| \le \frac{1}{2}\int_{-1}^1 |\varphi(s)|\,ds$. Moreover $\lambda_0(\varphi) = \frac{1}{2}\int_{-1}^1 \varphi$.
:::

## 직관

구면 위의 함수를 흐리게 만드는 일을 생각해 봅시다. 점 $x$에서의 새 값을, $x$와 가까운 점일수록 무겁게 센 평균으로 정합니다. 무게가 두 점 사이의 거리에만 의존하면 그것은 내적 $\langle x, w \rangle$의 함수 $\varphi$로 쓸 수 있습니다. 이 일은 구면의 어느 방향도 특별하게 다루지 않습니다.

풍크–헤케 공식은 이런 일이 구면조화함수의 모양을 바꾸지 않고 크기만 바꾼다고 말합니다. 게다가 배수는 차수 $n$에만 달려 있어서 $\mathscr{Y}_n$의 모든 원소에 같은 수가 곱해집니다. 그러므로 구면 위의 이중적분을 한 변수 적분 하나로 계산할 수 있습니다.

원에서도 같은 일이 있습니다. 각의 차에만 의존하는 짝함수를 핵으로 $\cos(n\theta)$의 평균을 내면 다시 $\cos(n\theta)$의 상수배가 됩니다.

## 증명

:::idea
$\varphi$가 르장드르 다항식이면 덧셈 정리의 재생 등식이 바로 답을 준다. 다항함수는 르장드르 다항식의 일차결합이고, 연속함수는 다항함수로 고르게 근사된다. 양쪽이 모두 $\varphi$의 작은 변화에 조금만 변하므로 등식이 연속함수로 옮겨진다.
:::

:::hint
$\varphi = \operatorname{Leg}_k$이면 왼쪽은 얼마이고 $\lambda_n(\operatorname{Leg}_k)$는 얼마인가?
:::

:::hint
$[-1, 1]$에서 $|\varphi - p| \le \varepsilon$이고 $|Y| \le M$이면 두 왼쪽의 차는 얼마 이하인가?
:::

:::proof
$x$를 고정하면 $w$에서의 값이 $\langle x, w \rangle$인 함수는 연속이고 값이 $[-1, 1]$에 있으므로([[spherical-mean-and-rotations|구면 위의 평균과 회전]]의 (6)) 아래의 평균은 모두 정해진다.

**(1)** 먼저 $p$가 다항함수이고 $N \ge n$이 $p$의 차수 이상인 정수라 하자($p$가 영함수이면 $N = n$으로 둔다). $[-1, 1]$ 위의 곱의 적분에 관한 직교다항식은 르장드르 다항식의 상수배이고($\operatorname{Leg}_k$의 제곱의 적분은 $\frac{2}{2k + 1}$이다. [[legendre-polynomials|르장드르 다항식]]의 (2), (3)), [[orthogonal-polynomials|직교다항식]]의 (3)의 식은 각 직교다항식을 상수배해도 그대로이므로
$$
p = \sum_{k=0}^{N}(2k + 1)\,\lambda_k(p)\operatorname{Leg}_k
$$
이다. [[addition-theorem-for-spherical-harmonics|구면조화함수의 덧셈 정리]]의 (3)에 의해 $\mathsf{m}_w(\operatorname{Leg}_k(\langle x, w \rangle)Y(w))$는 $k = n$이면 $(2n + 1)^{-1}Y(x)$이고 $k \ne n$이면 $0$이다. 평균의 선형성으로 $p$에 대한 등식을 얻는다.

이제 $\varphi$가 연속이라 하고 $\varepsilon$을 양의 실수라 하자. 덧셈 정리의 (4)에 의해 모든 $w$에서 $|Y(w)| \le M$인 실수 $M$이 있다. [[weierstrass-approximation-theorem|바이어슈트라스 근사 정리]]의 (1)에 의해 $[-1, 1]$의 모든 $s$에서 $|\varphi(s) - p(s)| < \varepsilon$인 다항함수 $p$가 있다. 구면 위의 평균과 회전의 (1)에 의해
$$
\bigl|\mathsf{m}_w\bigl((\varphi - p)(\langle x, w \rangle)\,Y(w)\bigr)\bigr| \le \varepsilon M
$$
이다. $[-1, 1]$에서 $|\operatorname{Leg}_n| \le 1$이므로([[legendre-equation-and-generating-function|르장드르 방정식과 생성함수]]의 (3)) $|\lambda_n(\varphi) - \lambda_n(p)| \le \frac{1}{2}\cdot 2\varepsilon = \varepsilon$이다. $p$에서는 등식이 성립하므로 $\varphi$에 대한 두 쪽의 차의 절댓값은 $2\varepsilon M$ 이하이다. $\varepsilon$은 임의의 양수이므로 두 쪽은 같다.

**(2)** $\varphi_1 = \operatorname{Re}\varphi$와 $\varphi_2 = \operatorname{Im}\varphi$는 연속인 실함수이고, $Y$와 $\operatorname{Leg}_n$의 값은 실수이다. 그러므로 (1)의 왼쪽은 정의에 의해 $\lambda_n(\varphi_1)Y(x) + \lambda_n(\varphi_2)Y(x)\,i$이고, [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 정의에 의해 $\lambda_n(\varphi) = \lambda_n(\varphi_1) + \lambda_n(\varphi_2)\,i$이다.

**(3)** 평균은 실수부와 허수부에서 선형이므로 (2)를 $Y_0, \dots, Y_N$에 쓰고 더하면 된다.

**(4)** [[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (3)과 $|\operatorname{Leg}_n| \le 1$에서 나온다. 둘째 문장은 $\operatorname{Leg}_0 = 1$이기 때문이다.
:::

## 예시와 반례

:::example[내적과 그 제곱이 핵일 때]
$\varphi(s) = s = \operatorname{Leg}_1(s)$이면 $\lambda_1(\varphi) = \frac{1}{2}\cdot\frac{2}{3} = \frac{1}{3}$이고 $n \ne 1$이면 $\lambda_n(\varphi) = 0$입니다. $Y(w) = w_1$에 쓰면 $\mathsf{m}_w(\langle x, w \rangle w_1) = \frac{1}{3}x_1$입니다. $\langle x, w \rangle$을 풀어 쓰고 $w_1^2$의 평균이 $\frac{1}{3}$인 것을 넣어도 같습니다.

$\varphi(s) = s^2$이면 $\lambda_0(\varphi) = \frac{1}{3}$이고
$$
\lambda_2(\varphi) = \frac{1}{4}\int_{-1}^1 (3s^4 - s^2)\,ds = \frac{2}{15}
$$
입니다. 나머지 $\lambda_n(\varphi)$는 $0$입니다.
:::

:::example[평면파의 평균]
$r$가 $0$이 아닌 실수이고 $\varphi(s) = \exp(irs)$이면 $\operatorname{Re}\varphi(s) = \cos(rs)$이고 $\operatorname{Im}\varphi(s) = \sin(rs)$입니다. 사인은 홀함수이므로
$$
\lambda_0(\varphi) = \frac{1}{2}\int_{-1}^1 \cos(rs)\,ds = \frac{\sin r}{r}
$$
입니다. 그러므로 모든 $x \in \mathbb{S}^2$에서 $\exp(ir\langle x, w \rangle)$의 $w$에 대한 평균은 $\frac{\sin r}{r}$입니다. $n = 1$이면 부분적분으로
$$
\begin{aligned}
\lambda_1(\varphi) &= i\int_0^1 s\sin(rs)\,ds \\
&= \frac{\sin r - r\cos r}{r^2}\,i
\end{aligned}
$$
입니다.
:::

:::counterexample[핵이 내적의 함수가 아니면]
핵이 두 점의 내적만의 함수라는 것이 필요합니다. $w_1$을 핵으로 쓰면 $x$가 나타나지 않으므로 $Y(w) = w_1$의 평균은 $\mathsf{m}_w(w_1 \cdot w_1) = \frac{1}{3}$, 곧 $x$에 무관한 상수입니다. 이것은 $Y(x) = x_1$의 상수배가 아닙니다.
:::

:::counterexample[차수가 섞인 함수는 상수배가 되지 않을 수 있다]
$f(x) = 1 + x_3$은 차수가 $0$인 것과 $1$인 것의 합입니다. $\varphi(s) = s$이면 (3)에 의해 결과는 $\frac{1}{3}x_3$이고, 이것은 $f$의 상수배가 아닙니다. 성분마다 다른 수가 곱해지기 때문입니다.
:::

## 확인 질문

:::check[핵이 짝함수이면 홀수 차수의 구면조화함수는 어떻게 되는가?]
$\varphi(-s) = \varphi(s)$이고 $n$이 홀수이면 $\varphi\operatorname{Leg}_n$은 홀함수이므로 $\lambda_n(\varphi) = 0$이고 결과는 영함수입니다. 예를 들어 $\varphi(s) = |s|$를 핵으로 평균을 내면 홀수 차수의 성분은 모두 사라집니다.
:::

:::check[두 번 이어서 쓰면 배수는 어떻게 되는가?]
$\varphi$로 평균을 낸 결과 $\lambda_n(\varphi)Y$는 $\varphi$가 실숫값이면 다시 $\mathscr{Y}_n$의 원소입니다. 여기에 실숫값 핵 $\psi$로 평균을 내면 $\lambda_n(\psi)\lambda_n(\varphi)Y$입니다. 그러므로 배수는 곱해지고, 두 핵을 쓰는 순서를 바꾸어도 결과가 같습니다.
:::
