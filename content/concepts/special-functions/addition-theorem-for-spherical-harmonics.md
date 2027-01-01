---
title: 구면조화함수의 덧셈 정리
title_en: The Addition Theorem for Spherical Harmonics
aliases: [구면조화함수의 덧셈 정리, addition theorem for spherical harmonics, 재생핵, reproducing kernel, 띠 구면조화함수, zonal spherical harmonic]
kind: theorem
field: special-functions
msc: ["33C55"]
level: undergrad
summary: "n차 구면조화함수의 정규직교 기저를 두 점에서 곱해 더하면 두 점의 내적에서의 르장드르 다항식의 2n + 1 배가 된다. 그 결과로 구면조화함수의 값을 자기 자신의 평균으로 되살리는 등식과 크기의 어림을 얻고, 한 축 둘레로 대칭인 구면조화함수가 르장드르 다항식뿐임을 보인다."
requires: [legendre-polynomials, orthogonal-polynomials, spherical-mean-and-rotations, orthogonality-of-spherical-harmonics, harmonic-homogeneous-polynomials, polynomial-function, coefficients-of-polynomial-function, orthogonal-matrix, standard-inner-product, standard-basis, inner-product-space, norm-in-inner-product-space, cauchy-schwarz-inequality, orthonormal-list, orthonormal-basis, orthogonal-projection, gram-schmidt-process, basis, dimension, real-function-space, finite-sum-of-reals, sum-over-a-finite-set, power-of-a-real-number, square-root-exists, mathematical-induction, real-number-arithmetic]
proof: full
sources:
  - ref: frye-efthimiou-spherical-harmonics
    loc: "4.3절 Legendre Polynomials, Lemma 4.8 과 Lemma 4.9 p.57–58, Theorem 4.10 과 그 아래 정의 p.58–60, Theorem 4.11 p.60–61, Lemma 4.14 p.64, Proposition 4.15 p.64–65, Proposition 4.16 p.65–66"
    checked: original
    note: "p 차원에서 같은 정리들이다. 출처는 한 축 둘레의 회전에 불변이고 축에서 값이 1 인 조화인 동차다항식으로 르장드르 다항식을 정의하므로 Theorem 4.11 은 그 정의의 유일성에서 나온다. 이 항목의 르장드르 다항식은 로드리그 공식으로 정한 것이어서, 핵이 내적의 다항식임을 보인 뒤 구간 위의 직교성으로 르장드르 다항식과 같음을 보인다. Lemma 4.14 는 (3), Proposition 4.15 의 둘째 식은 (2)의 평균이고 첫 식은 첫째 확인 질문이며, Proposition 4.16 은 (4)이다."
  - ref: dai-xu-spherical-harmonics
    loc: "2절 Projection operators and Zonal harmonics, Definition 2.2 와 Lemma 2.3 p.6–7, Lemma 2.4 p.7, Lemma 2.5 p.7, Theorem 2.6 p.7–8, 식 (2.8)과 Corollary 2.7 p.8"
    checked: original
    note: "d 차원에서 재생핵을 먼저 정하고 기저로 쓴 식, 사영의 식, 내적에만 의존한다는 것을 차례로 보인다. 핵이 직교행렬에 불변이라는 것을 재생핵의 유일성에서 얻는 점이 이 항목의 증명과 같다. Theorem 2.6 은 핵을 게겐바우어 다항식으로 쓰고, Theorem 1.8 의 내적으로 증명한다. 식 (2.8)은 그것을 정규직교 기저로 쓴 덧셈 공식이다. Lemma 2.4 는 (6)이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 출처란을 원문과 다시 대조하고 반복 적분을 진술로 올렸다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$\mathbb{S}^2$, $C(\mathbb{S}^2, \mathbb{R})$과 구면 위의 평균 $\mathsf{m}$은 [[spherical-mean-and-rotations|구면 위의 평균과 회전]], $n$차 구면조화함수의 공간 $\mathscr{Y}_n$은 [[orthogonality-of-spherical-harmonics|구면조화함수와 직교성]], $\operatorname{Leg}_n$은 [[legendre-polynomials|르장드르 다항식]]의 것이다. $C(\mathbb{S}^2, \mathbb{R})$에는 $f$와 $g$에서의 값이 $\mathsf{m}(fg)$인 내적을 준다. $n$은 $0$ 이상인 정수이고 $x, w \in \mathbb{S}^2$이다.

**평균의 변수.** $w \in \mathbb{S}^2$에 대한 식 $F(w)$가 $\mathbb{S}^2$ 위의 연속함수를 나타낼 때, 그 함수의 $\mathsf{m}$을 $\mathsf{m}_w(F(w))$로 쓴다. 식에 다른 글자가 있으면 그 글자의 값은 고정한다.

$\mathscr{Y}_n$은 차원이 $2n + 1$이므로 [[orthonormal-basis|정규직교 기저]]를 가진다. $Y_1, \dots, Y_{2n+1}$을 그 가운데 아무 하나라 하자. 다음이 성립한다.

1. (덧셈 정리) 모든 $x, w \in \mathbb{S}^2$에서
   $$
   \begin{aligned}
   &\sum_{j=1}^{2n+1} Y_j(x)\,Y_j(w) \\
   &\quad = (2n + 1)\operatorname{Leg}_n(\langle x, w \rangle)
   \end{aligned}
   $$
   이다. 특히 왼쪽은 기저를 어떻게 골라도 같고, $\sum_{j=1}^{2n+1} Y_j(x)^2 = 2n + 1$이다.
2. (르장드르 다항식으로 만든 구면조화함수) $w$를 고정하면 $x$에서의 값이 $\operatorname{Leg}_n(\langle x, w \rangle)$인 함수는 $\mathscr{Y}_n$에 들고, 그 제곱의 평균은 $\frac{1}{2n + 1}$이다.
3. (재생 등식) $Y \in \mathscr{Y}_n$이면 모든 $x \in \mathbb{S}^2$에서
   $$
   \begin{aligned}
   &Y(x) = (2n + 1) \\
   &\qquad \cdot \mathsf{m}_w\bigl(\operatorname{Leg}_n(\langle x, w \rangle)\,Y(w)\bigr)
   \end{aligned}
   $$
   이다. $k \ne n$이 $0$ 이상인 정수이면 $\mathsf{m}_w\bigl(\operatorname{Leg}_k(\langle x, w \rangle)\,Y(w)\bigr) = 0$이다.
4. (크기) $Y \in \mathscr{Y}_n$이면 모든 $x \in \mathbb{S}^2$에서
   $$
   Y(x)^2 \le (2n + 1)\,\mathsf{m}(Y^2)
   $$
   이다.
5. (띠 함수) $u \in \mathbb{S}^2$이고 $Y \in \mathscr{Y}_n$이라 하자. $Bu = u$인 모든 $3 \times 3$ [[orthogonal-matrix|직교행렬]] $B$와 모든 $x \in \mathbb{S}^2$에서 $Y(Bx) = Y(x)$이면, 모든 $x \in \mathbb{S}^2$에서
   $$
   Y(x) = Y(u)\operatorname{Leg}_n(\langle x, u \rangle)
   $$
   이다. 거꾸로 실수 $c$에 대하여 $x$에서의 값이 $c\operatorname{Leg}_n(\langle x, u \rangle)$인 함수는 이 조건을 만족하는 $\mathscr{Y}_n$의 원소이다.
6. (사영) $f \in C(\mathbb{S}^2, \mathbb{R})$의 $\mathscr{Y}_n$으로의 [[orthogonal-projection|직교사영]]이 있고, 그 $x$에서의 값은
   $$
   \begin{aligned}
   &\sum_{j=1}^{2n+1}\mathsf{m}(fY_j)\,Y_j(x) \\
   &\quad = (2n + 1) \\
   &\qquad \cdot \mathsf{m}_w\bigl(\operatorname{Leg}_n(\langle x, w \rangle)\,f(w)\bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
$\mathbb{S}^2$, $C(\mathbb{S}^2, \mathbb{R})$, the mean $\mathsf{m}$ over the sphere, the space $\mathscr{Y}_n$ of spherical harmonics of degree $n$ and the Legendre polynomial $\operatorname{Leg}_n$ are as defined earlier. Give $C(\mathbb{S}^2, \mathbb{R})$ the inner product with value $\mathsf{m}(fg)$ at $f$ and $g$. Here $n$ is a nonnegative integer and $x, w \in \mathbb{S}^2$.

When an expression $F(w)$ in $w \in \mathbb{S}^2$ represents a continuous function on $\mathbb{S}^2$, write $\mathsf{m}_w(F(w))$ for the $\mathsf{m}$ of that function. Any other letters in the expression are held fixed.

Since $\mathscr{Y}_n$ has dimension $2n + 1$, it has an orthonormal basis. Let $Y_1, \dots, Y_{2n+1}$ be any one of them. The following hold.

1. (**Addition theorem**) For all $x, w \in \mathbb{S}^2$, $\sum_{j=1}^{2n+1} Y_j(x)\,Y_j(w) = (2n + 1)\operatorname{Leg}_n(\langle x, w \rangle)$. In particular the left side does not depend on the choice of basis, and $\sum_{j=1}^{2n+1} Y_j(x)^2 = 2n + 1$.
2. (Spherical harmonics made from a Legendre polynomial) For fixed $w$, the function with value $\operatorname{Leg}_n(\langle x, w \rangle)$ at $x$ belongs to $\mathscr{Y}_n$, and the mean of its square is $\frac{1}{2n + 1}$.
3. (**Reproducing identity**) If $Y \in \mathscr{Y}_n$, then $Y(x) = (2n + 1)\,\mathsf{m}_w\bigl(\operatorname{Leg}_n(\langle x, w \rangle)\,Y(w)\bigr)$ for every $x \in \mathbb{S}^2$. If $k \ne n$ is a nonnegative integer, then $\mathsf{m}_w\bigl(\operatorname{Leg}_k(\langle x, w \rangle)\,Y(w)\bigr) = 0$.
4. (Size) If $Y \in \mathscr{Y}_n$, then $Y(x)^2 \le (2n + 1)\,\mathsf{m}(Y^2)$ for every $x \in \mathbb{S}^2$.
5. (Zonal functions) Let $u \in \mathbb{S}^2$ and $Y \in \mathscr{Y}_n$. If $Y(Bx) = Y(x)$ for every $3 \times 3$ orthogonal matrix $B$ with $Bu = u$ and every $x \in \mathbb{S}^2$, then $Y(x) = Y(u)\operatorname{Leg}_n(\langle x, u \rangle)$ for every $x \in \mathbb{S}^2$. Conversely, for a real number $c$ the function with value $c\operatorname{Leg}_n(\langle x, u \rangle)$ at $x$ is an element of $\mathscr{Y}_n$ satisfying this condition.
6. (Projection) Every $f \in C(\mathbb{S}^2, \mathbb{R})$ has an orthogonal projection onto $\mathscr{Y}_n$, and its value at $x$ is $\sum_{j=1}^{2n+1}\mathsf{m}(fY_j)\,Y_j(x) = (2n + 1)\,\mathsf{m}_w\bigl(\operatorname{Leg}_n(\langle x, w \rangle)\,f(w)\bigr)$.
:::

## 직관

코사인의 덧셈정리 $\cos(\theta - \varphi) = \cos\theta\cos\varphi + \sin\theta\sin\varphi$는 원 위의 두 점에서 함수 둘을 곱해 더하면 두 점 사이의 각만 남는다는 말입니다. 구면에서도 같은 일이 일어납니다. $n$차 구면조화함수의 정규직교 기저 $2n + 1$개를 두 점에서 곱해 더하면 기저를 고른 흔적이 사라지고 두 점의 내적만 남습니다.

까닭은 회전입니다. 왼쪽 합은 정규직교 기저를 바꾸어도 변하지 않습니다. 구면을 돌리면 정규직교 기저가 다른 정규직교 기저로 바뀔 뿐이므로, 두 점을 함께 돌려도 합은 그대로입니다. 두 점을 함께 돌려서 바꿀 수 없는 것은 두 점의 내적뿐입니다.

내적의 함수라는 것을 알면 어떤 함수인지도 정해집니다. 그 함수는 $n$차 이하의 다항함수이고, 차수가 다른 구면조화함수의 직교성이 구간 $[-1, 1]$ 위의 직교성으로 옮겨집니다. 이 조건을 만족하는 것은 르장드르 다항식의 상수배입니다.

## 증명

:::idea
합 $Z(x, w) = \sum_j Y_j(x)Y_j(w)$는 $Y \in \mathscr{Y}_n$의 값을 평균으로 되살리고, 이 성질이 $Z$를 기저와 무관하게 정한다. 그래서 $Z$는 직교행렬에 불변이고 $\langle x, w \rangle$의 함수이다. 그 함수가 다항함수이고 낮은 차수의 르장드르 다항식과 직교함을 보인 뒤, $x = w$에서의 값으로 상수를 정한다.
:::

:::hint
$Y = \sum_j \mathsf{m}(YY_j)Y_j$를 $x$에서 계산해 보라. 평균 하나로 모으면 무엇이 보이는가?
:::

:::hint
$e_3$과의 내적이 $s$인 점으로 $(\sqrt{1 - s^2}, 0, s)$와 $(-\sqrt{1 - s^2}, 0, s)$를 잡고 두 점에서의 값을 더하라. 제곱근이 사라지는가?
:::

:::hint
$\mathsf{m}$을 $x = w$인 합에 쓰면 정규직교성이 $\sum_j 1$을 준다.
:::

:::proof
**기저의 존재** $\mathscr{Y}_n$의 차원은 $2n + 1$이다([[orthogonality-of-spherical-harmonics|구면조화함수와 직교성]]의 (1)). 기저 하나에 [[gram-schmidt-process|그람–슈미트 과정]]의 (2)를 쓰면 길이 $2n + 1$인 정규직교 열을 얻고, 그것은 $\mathscr{Y}_n$의 정규직교 기저이다([[orthonormal-basis|정규직교 기저]]의 (1)과 (6)).

**핵** $Z(x, w) = \sum_{j=1}^{2n+1} Y_j(x)\,Y_j(w)$로 두자. $f \in C(\mathbb{S}^2, \mathbb{R})$이면 평균의 선형성으로 다음이 성립한다.

(가) $\sum_{j=1}^{2n+1} \mathsf{m}(fY_j)\,Y_j(x) = \mathsf{m}_w\bigl(Z(x, w)\,f(w)\bigr)$이다.

$Y \in \mathscr{Y}_n$이면 정규직교 기저의 (2)에 의해 $Y = \sum_j \mathsf{m}(YY_j)\,Y_j$이므로 (가)에서 $Y(x) = \mathsf{m}_w(Z(x, w)Y(w))$이다.

**기저와 무관함** $Y_1', \dots, Y_{2n+1}'$도 정규직교 기저이고 $Z'$이 그것으로 만든 합이라 하자. $x$를 고정하면 $w$에서의 값이 $D(w) = Z(x, w) - Z'(x, w)$인 함수는 $\mathscr{Y}_n$에 들고, 모든 $Y \in \mathscr{Y}_n$에서 $\mathsf{m}(DY) = Y(x) - Y(x) = 0$이다. $Y = D$로 두면 $\mathsf{m}(D^2) = 0$이므로 $D$는 영함수이다. 따라서 $Z' = Z$이다.

**직교행렬에 불변임** $A$가 $3 \times 3$ 직교행렬이라 하고, $x$에서의 값이 $Y_j(Ax)$인 함수를 $Y_j'$이라 하자. $Y_j' \in \mathscr{Y}_n$이고(구면조화함수와 직교성의 (3)), $Y_i'Y_j'$은 $Y_iY_j$에 $Ax$를 넣은 것이므로 [[spherical-mean-and-rotations|구면 위의 평균과 회전]]의 (5)에 의해 $\mathsf{m}(Y_i'Y_j') = \mathsf{m}(Y_iY_j)$이다. 따라서 $Y_1', \dots, Y_{2n+1}'$도 정규직교 기저이고, 기저와 무관함에서 $Z(Ax, Aw) = Z(x, w)$이다.

**내적의 함수** $s \in [-1, 1]$에 대하여 $\varphi_n(s) = Z((\sqrt{1 - s^2}, 0, s), e_3)$으로 두자. $\langle x, w \rangle = s$이면, $(\sqrt{1 - s^2}, 0, s)$와 $e_3$의 내적도 $s$이므로 구면 위의 평균과 회전의 (4)의 (ii)에 의해 $x$를 $(\sqrt{1 - s^2}, 0, s)$로, $w$를 $e_3$으로 보내는 직교행렬이 있다. 불변성으로 모든 $x, w \in \mathbb{S}^2$에서
$$
Z(x, w) = \varphi_n(\langle x, w \rangle)
$$
이다.

**다항함수임** 다음을 보이자.

(나) $Y \in \mathscr{Y}_n$이고 $\psi : [-1, 1] \to \mathbb{R}$가 모든 $x \in \mathbb{S}^2$에서 $Y(x) = \psi(\langle x, e_3 \rangle)$을 만족하면, $\psi$는 차수가 $n$ 이하인 다항함수(영함수 포함)를 제한한 것이다.

$Y = h|_{\mathbb{S}^2}$인 $h \in \operatorname{Har}_n$을 $h(x) = \sum_{|\alpha| = n} c_\alpha x^\alpha$로 쓰자([[harmonic-homogeneous-polynomials|조화인 동차다항식]]). $s \in [-1, 1]$이고 $r = \sqrt{1 - s^2}$이면 $(r, 0, s)$와 $(-r, 0, s)$는 $\mathbb{S}^2$의 점이고 $e_3$과의 내적이 모두 $s$이므로
$$
\psi(s) = \tfrac{1}{2}\bigl(h((r, 0, s)) + h((-r, 0, s))\bigr)
$$
이다. $\alpha_2 \ge 1$인 항은 두 점에서 $0$이다. $\alpha_2 = 0$인 항은 $c_\alpha(\pm r)^{\alpha_1}s^{\alpha_3}$이므로, $\alpha_1$이 홀수이면 두 값의 합이 $0$이고 $\alpha_1 = 2j$이면 두 값이 같다. 따라서
$$
\psi(s) = \sum_{0 \le j \le n/2} c_{(2j,\,0,\,n-2j)}(1 - s^2)^j s^{n-2j}
$$
이고, 이것은 차수가 $n$ 이하인 다항함수의 값이다.

**르장드르 다항식임** $n$에 대한 귀납법으로 $\varphi_n = (2n + 1)\operatorname{Leg}_n$($[-1, 1]$에서)임을 보이자. $k < n$인 모든 $k \ge 0$에서 성립한다고 하자($n = 0$이면 가정할 것이 없다). $w = e_3$으로 고정하면 $x$에서의 값이 $Z(x, e_3) = \varphi_n(\langle x, e_3 \rangle)$인 함수는 $Y_1, \dots, Y_{2n+1}$의 일차결합이므로 $\mathscr{Y}_n$에 든다. (나)에 의해 $\varphi_n$은 차수가 $n$ 이하인 다항함수이다. 귀납 가정으로 $k < n$이면 $x$에서의 값이 $\operatorname{Leg}_k(\langle x, e_3 \rangle)$인 함수도 $\mathscr{Y}_k$에 든다. 구면조화함수와 직교성의 (2)와 구면 위의 평균과 회전의 (6)에 의해
$$
\frac{1}{2}\int_{-1}^1 \varphi_n(s)\operatorname{Leg}_k(s)\,ds = 0 \qquad (k < n)
$$
이다. $[-1, 1]$ 위의 곱의 적분에 관한 직교다항식은 르장드르 다항식의 상수배이므로([[legendre-polynomials|르장드르 다항식]]의 (3)), [[orthogonal-polynomials|직교다항식]]의 (3)에 의해 $\varphi_n = c\operatorname{Leg}_n$인 실수 $c$가 있다. $\operatorname{Leg}_n(1) = 1$이므로 $c = \varphi_n(1)$이다.

모든 $x \in \mathbb{S}^2$에서 $\varphi_n(1) = Z(x, x) = \sum_j Y_j(x)^2$이다. 양쪽의 평균을 내면 $\varphi_n(1) = \sum_{j=1}^{2n+1}\mathsf{m}(Y_j^2) = 2n + 1$이다. 이것으로 귀납법이 끝나고, **(1)**이 증명되었다.

**(2)** $w$를 고정하면 $\operatorname{Leg}_n(\langle x, w \rangle) = (2n + 1)^{-1}\sum_j Y_j(w)Y_j(x)$는 $x$의 함수로 $\mathscr{Y}_n$에 든다. 제곱의 평균은 구면 위의 평균과 회전의 (6)과 르장드르 다항식의 (2)에 의해 $\frac{1}{2}\cdot\frac{2}{2n + 1} = \frac{1}{2n + 1}$이다.

**(3)** 첫 식은 $Y(x) = \mathsf{m}_w(Z(x, w)Y(w))$에 (1)을 넣은 것이다. $k \ne n$이면 $w$에서의 값이 $\operatorname{Leg}_k(\langle x, w \rangle)$인 함수는 (2)에 의해 $\mathscr{Y}_k$에 들므로($\langle x, w \rangle = \langle w, x \rangle$) 구면조화함수와 직교성의 (2)에 의해 평균이 $0$이다.

**(4)** (3)의 첫 식에 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (1)을 쓰고, 앞의 (2)로 르장드르 다항식의 제곱의 평균을 넣으면
$$
\begin{aligned}
Y(x)^2 &\le (2n + 1)^2 \cdot \frac{1}{2n + 1}\cdot\mathsf{m}(Y^2) \\
&= (2n + 1)\,\mathsf{m}(Y^2)
\end{aligned}
$$
이다.

**(5)** 먼저 $u = e_3$이라 하자. $\langle x, e_3 \rangle = \langle x', e_3 \rangle$이면 구면 위의 평균과 회전의 (4)의 (ii)에 의해 $Bx = x'$이고 $Be_3 = e_3$인 직교행렬 $B$가 있으므로 $Y(x') = Y(x)$이다. 그러므로 $Y(x) = \psi(\langle x, e_3 \rangle)$인 함수 $\psi : [-1, 1] \to \mathbb{R}$가 있고, (나)에 의해 $\psi$는 차수가 $n$ 이하인 다항함수이다. $k < n$이면 (2)와 직교성에 의해 $\int_{-1}^1 \psi\operatorname{Leg}_k = 0$이므로, 위와 같이 직교다항식의 (3)에 의해 $\psi = \psi(1)\operatorname{Leg}_n$이다. $\psi(1) = Y(e_3)$이다.

일반의 $u$에서는 $Au = e_3$인 직교행렬 $A$를 잡고(구면 위의 평균과 회전의 (4)의 (i)) $x$에서의 값이 $Y(A^{-1}x)$인 함수를 $Y'$이라 하자. $Y' \in \mathscr{Y}_n$이다. $Be_3 = e_3$인 직교행렬 $B$에 대하여 $A^{-1}BA$는 직교행렬이고 $u$를 고정하므로 $Y'(Bx) = Y(A^{-1}BA\,A^{-1}x) = Y(A^{-1}x) = Y'(x)$이다. 따라서 $Y'(x) = Y'(e_3)\operatorname{Leg}_n(\langle x, e_3 \rangle)$이고, $x$ 자리에 $Ax$를 넣으면 $\langle Ax, e_3 \rangle = \langle Ax, Au \rangle = \langle x, u \rangle$이므로 구하는 식이다.

거꾸로 $x$에서의 값이 $c\operatorname{Leg}_n(\langle x, u \rangle)$인 함수는 (2)에 의해 $\mathscr{Y}_n$에 들고, $Bu = u$이면 $\langle Bx, u \rangle = \langle Bx, Bu \rangle = \langle x, u \rangle$이므로 조건을 만족한다.

**(6)** $Y_1, \dots, Y_{2n+1}$은 $\mathscr{Y}_n$을 생성하는 정규직교 열이므로 [[orthogonal-projection|직교사영]]의 (3)에 의해 사영이 있고 그 값은 왼쪽 합이다. (가)와 (1)에 의해 오른쪽과 같다.
:::

## 예시와 반례

:::example[1차에서는 내적의 정의이다]
$x_k^2$의 평균은 $\frac{1}{3}$이고 $j \ne k$이면 $x_jx_k$의 평균은 $0$이므로 $\sqrt{3}\,x_1$, $\sqrt{3}\,x_2$, $\sqrt{3}\,x_3$은 $\mathscr{Y}_1$의 정규직교 기저입니다. (1)의 왼쪽은 $3(x_1w_1 + x_2w_2 + x_3w_3)$이고 오른쪽은 $3\operatorname{Leg}_1(\langle x, w \rangle) = 3\langle x, w \rangle$입니다.
:::

:::example[크기의 어림에서 등호가 되는 경우]
$u \in \mathbb{S}^2$이고 $Y(x) = \operatorname{Leg}_n(\langle x, u \rangle)$이면 $Y(u)^2 = 1$이고, (2)에 의해 $(2n + 1)\,\mathsf{m}(Y^2) = 1$입니다. 그러므로 (4)의 상수 $2n + 1$은 더 줄일 수 없습니다. $n$이 크면 $\mathsf{m}(Y^2)$은 작지만 점 $u$에서의 값은 여전히 $1$입니다.
:::

:::counterexample[축을 고정하는 행렬 몇 개로는 부족하다]
(5)에는 $u$를 고정하는 모든 직교행렬이 필요합니다. $Y(x) = x_1x_2$는 $\mathscr{Y}_2$의 원소이고, 대각성분이 $-1, -1, 1$인 대각행렬 $B$는 $e_3$을 고정하며 $Y(Bx) = Y(x)$입니다. 하지만 $Y(e_3) = 0$인데 $Y$는 영함수가 아니므로 (5)의 결론은 성립하지 않습니다. 다른 직교행렬, 예를 들어 첫째와 둘째 좌표를 맞바꾸고 그중 하나의 부호를 바꾸는 행렬은 $Y$를 $-Y$로 보냅니다.
:::

## 확인 질문

:::check[덧셈 정리에서 르장드르 다항식의 절댓값이 1 이하임을 얻을 수 있는가?]
그렇습니다. $s \in [-1, 1]$이면 $\langle x, w \rangle = s$인 $x, w \in \mathbb{S}^2$가 있습니다. (1)의 왼쪽에 $\mathbb{R}^{2n+1}$의 코시–슈바르츠 부등식을 쓰면 그 제곱은 $\sum_j Y_j(x)^2 \cdot \sum_j Y_j(w)^2 = (2n + 1)^2$ 이하입니다. 따라서 $|\operatorname{Leg}_n(s)| \le 1$입니다.
:::

:::check[한 점에서 0 이 아닌 값을 가지는 n차 구면조화함수가 늘 있는가?]
있습니다. $\sum_j Y_j(x)^2 = 2n + 1 > 0$이므로 어느 $x$에서도 $Y_j(x)$가 모두 $0$일 수는 없습니다. (2)의 함수를 $w = x$로 잡은 것도 $x$에서 값이 $1$입니다.
:::
