---
title: 구면 위의 평균과 회전
title_en: The Mean over the Sphere and Rotations
aliases: [구면 위의 평균, mean over the unit sphere, 구면 위의 적분의 회전불변성, rotation invariance of the surface integral, 띠 함수의 적분]
kind: theorem
field: special-functions
msc: ["33C55", "26B15"]
level: undergrad
summary: "3차원 공간의 단위구면 위의 연속함수에 평균값을 정하고, 그 평균이 직교행렬로 변수를 바꾸어도 변하지 않음을 보인다. 단위벡터 하나와의 내적에만 의존하는 함수의 평균은 구간 [−1, 1] 위의 적분의 절반이다. 내적이 같은 두 쌍의 단위벡터는 직교행렬 하나로 서로 옮겨진다."
requires: [integral-in-spherical-coordinates, areas-of-closed-surfaces, surface-integral-of-a-function, mean-value-property-in-r3, change-of-variables-theorem, total-derivative, matrix-of-a-linear-map, determinant, orthogonal-matrix, orthogonal-maps-examples, orthogonal-map, standard-inner-product, norm-in-inner-product-space, inner-product-space, cauchy-schwarz-inequality, real-function-space, subspace, standard-basis, open-ball, continuous-map, composition-of-continuous-maps, continuity-of-maps-into-rn, continuous-functions-on-a-box-are-integrable, linearity-and-monotonicity-on-a-box, iterated-integrals-on-a-box, riemann-integral-on-a-box-in-low-dimensions, properties-of-integral-of-complex-valued-function, integral-over-a-jordan-measurable-set, change-of-variables, riemann-integral, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, real-number-arithmetic, order-properties-of-reals]
proof: full
sources:
  - ref: frye-efthimiou-spherical-harmonics
    loc: "2.1절 Rotations in Rᵖ, Proposition 2.1 의 앞 p.11–12; 4.2절, Lemma 4.9 의 증명 p.58; 4.3절 Legendre Polynomials, Lemma 4.17 p.68"
    checked: original
    note: "Lemma 4.17 은 단위벡터 η 와의 내적에만 의존하는 함수의 구면 적분을 [−1, 1] 위의 적분으로 바꾸는 식이다. p = 3 으로 두면 무게 (1 − t²)^{(p−3)/2} 이 1 이 되고, 구면의 넓이 4π 로 나누면 (6)이다. 2.1절은 회전행렬이 내적을 보존하는 행렬임을 적는다. Lemma 4.9 의 증명은 두 단위벡터를 내적을 그대로 둔 채 정해진 자리로 함께 옮기는 회전을 쓰는데, (4)의 (ii)가 그런 행렬이 있다는 말이다."
  - ref: dai-xu-spherical-harmonics
    loc: "1절 Space of spherical harmonics and orthogonal bases, (1.1)과 (1.2) p.2, Theorem 1.7 의 증명 p.3; 2절 Projection operators and Zonal harmonics, Lemma 2.5 의 증명 p.7; 6.2절 Spherical harmonics in three variables, 식 (6.4) p.17"
    checked: original
    note: "(1.1)은 구면 적분을 구면의 넓이로 나눈 내적이고 d = 3 이면 (2)의 내적과 같다. Theorem 1.7 의 증명은 구면의 측도가 직교행렬의 작용에 불변이라는 것을 따로 증명하지 않고 쓴다. 이 항목은 그것을 (5)로 증명한다. Lemma 2.5 의 증명도 두 단위벡터를 함께 옮기는 회전을 쓴다. 식 (6.4)는 구면 적분을 두 각의 반복 적분으로 쓴 것이고, 극에서 잰 각을 쓰는 것이 (7)과 다르다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 출처란을 원문과 다시 대조하고 반복 적분을 진술로 올렸다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$\mathbb{R}^3$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 주고
$$
\mathbb{S}^2 = \{x \in \mathbb{R}^3 : \lVert x \rVert = 1\}
$$
로 쓴다. 상자 $E$와 방향의 매개변수 $y(t)$는 [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 것이다. 곧
$$
\begin{aligned}
E = \{t \in \mathbb{R}^2 :\ &0 \le t_1 \le 2\pi, \\
&-\pi/2 \le t_2 \le \pi/2\}, \\
y(t) = (&\cos t_2\cos t_1, \\
&\cos t_2\sin t_1,\ \sin t_2)
\end{aligned}
$$
이고 $y(t) \in \mathbb{S}^2$이다. $\mathbb{S}^2$ 위의 연속인 실숫값 함수 전체의 벡터공간을 $C(\mathbb{S}^2, \mathbb{R})$로 쓴다.

**구면 위의 평균.** $f \in C(\mathbb{S}^2, \mathbb{R})$에 대하여
$$
\mathsf{m}(f) = \frac{1}{4\pi}\int_E f(y(t))\cos t_2\,dt
$$
로 정하고 $f$의 **구면 위의 평균**(mean over the sphere)이라 한다.

다음이 성립한다. 아래에서 $f, g \in C(\mathbb{S}^2, \mathbb{R})$이고 $A$는 $3 \times 3$ [[orthogonal-matrix|직교행렬]]이다.

1. (선형성과 크기) $\mathsf{m} : C(\mathbb{S}^2, \mathbb{R}) \to \mathbb{R}$는 선형이다. 값이 $1$인 상수함수의 평균은 $1$이다. 모든 $x \in \mathbb{S}^2$에서 $f(x) \le g(x)$이면 $\mathsf{m}(f) \le \mathsf{m}(g)$이다. 실수 $c$가 모든 $x \in \mathbb{S}^2$에서 $|f(x)| \le c$를 만족하면 $|\mathsf{m}(f)| \le c$이다.
2. (양의 정부호) 모든 $x \in \mathbb{S}^2$에서 $0 \le f(x)$이고 $f$가 영함수가 아니면 $\mathsf{m}(f) > 0$이다. 따라서 $f$와 $g$에서의 값이 $\mathsf{m}(fg)$인 함수는 $C(\mathbb{S}^2, \mathbb{R})$ 위의 [[inner-product-space|내적]]이다.
3. (면적분과 구면 평균) $s_{0,1}$이 중심이 원점이고 반지름이 $1$인 [[areas-of-closed-surfaces|구면 입방체]]이면
   $$
   \mathsf{m}(f) = \frac{1}{4\pi}\int_{s_{0,1}} f\,dA
   $$
   이다. 또 $U \subseteq \mathbb{R}^3$가 열린집합이고 $C(p, \rho) \subseteq U$, $\rho > 0$이며 $u : U \to \mathbb{R}$가 연속이면, [[mean-value-property-in-r3|ℝ³ 의 평균값 성질]]의 구면 평균 $M_{u,p}(\rho)$는 $x$에서의 값이 $u(p + \rho x)$인 함수의 $\mathsf{m}$이다.
4. (단위벡터 옮기기)
   - (i) $x, x' \in \mathbb{S}^2$이면, $Bx = x'$, $Bx' = x$이고 $\langle x, u \rangle = \langle x', u \rangle$인 모든 $u \in \mathbb{R}^3$에서 $Bu = u$인 직교행렬 $B$가 있다.
   - (ii) $x, w, x', w' \in \mathbb{S}^2$이고 $\langle x, w \rangle = \langle x', w' \rangle$이면, $Bx = x'$이고 $Bw = w'$인 직교행렬 $B$가 있다.
5. (회전불변) $x$에서의 값이 $f(Ax)$인 함수의 $\mathsf{m}$은 $\mathsf{m}(f)$와 같다.
6. (띠 함수) $\varphi : [-1, 1] \to \mathbb{R}$가 연속이고 $u \in \mathbb{S}^2$이면, $x$에서의 값이 $\varphi(\langle x, u \rangle)$인 함수는 $C(\mathbb{S}^2, \mathbb{R})$에 들고 그 $\mathsf{m}$은
   $$
   \frac{1}{2}\int_{-1}^1 \varphi(s)\,ds
   $$
   이다.
7. (반복 적분) $0 \le t_1 \le 2\pi$에서
   $$
   \begin{aligned}
   &H(t_1) \\
   &= \int_{-\pi/2}^{\pi/2} f(y((t_1, t_2)))\cos t_2\,dt_2
   \end{aligned}
   $$
   로 정한 함수 $H : [0, 2\pi] \to \mathbb{R}$는 연속이고
   $$
   4\pi\,\mathsf{m}(f) = \int_0^{2\pi} H(t_1)\,dt_1
   $$
   이다.
:::

:::english
Give $\mathbb{R}^3$ the standard inner product and its norm, and write $\mathbb{S}^2 = \{x \in \mathbb{R}^3 : \lVert x \rVert = 1\}$. The box $E$ and the direction parameter $y(t)$ are those of integration by radius and direction: $E$ consists of the $t$ with $0 \le t_1 \le 2\pi$ and $-\pi/2 \le t_2 \le \pi/2$, and $y(t) = (\cos t_2\cos t_1, \cos t_2\sin t_1, \sin t_2) \in \mathbb{S}^2$. Write $C(\mathbb{S}^2, \mathbb{R})$ for the vector space of all continuous real-valued functions on $\mathbb{S}^2$.

For $f \in C(\mathbb{S}^2, \mathbb{R})$ put $\mathsf{m}(f) = \frac{1}{4\pi}\int_E f(y(t))\cos t_2\,dt$ and call it the **mean over the sphere** of $f$.

The following hold, where $f, g \in C(\mathbb{S}^2, \mathbb{R})$ and $A$ is a $3 \times 3$ orthogonal matrix.

1. (Linearity and size) $\mathsf{m} : C(\mathbb{S}^2, \mathbb{R}) \to \mathbb{R}$ is linear. The mean of the constant function $1$ is $1$. If $f(x) \le g(x)$ for all $x \in \mathbb{S}^2$, then $\mathsf{m}(f) \le \mathsf{m}(g)$. If a real number $c$ satisfies $|f(x)| \le c$ for all $x \in \mathbb{S}^2$, then $|\mathsf{m}(f)| \le c$.
2. (Positive definiteness) If $0 \le f(x)$ for all $x \in \mathbb{S}^2$ and $f$ is not the zero function, then $\mathsf{m}(f) > 0$. Hence the function with value $\mathsf{m}(fg)$ at $f$ and $g$ is an inner product on $C(\mathbb{S}^2, \mathbb{R})$.
3. (Surface integral and spherical mean) If $s_{0,1}$ is the sphere cube with centre the origin and radius $1$, then $\mathsf{m}(f) = \frac{1}{4\pi}\int_{s_{0,1}} f\,dA$. Moreover, if $U \subseteq \mathbb{R}^3$ is open, $C(p, \rho) \subseteq U$, $\rho > 0$, and $u : U \to \mathbb{R}$ is continuous, then the spherical mean $M_{u,p}(\rho)$ is the $\mathsf{m}$ of the function with value $u(p + \rho x)$ at $x$.
4. (Moving unit vectors)
   - (i) If $x, x' \in \mathbb{S}^2$, there is an orthogonal matrix $B$ with $Bx = x'$, $Bx' = x$, and $Bu = u$ for every $u \in \mathbb{R}^3$ with $\langle x, u \rangle = \langle x', u \rangle$.
   - (ii) If $x, w, x', w' \in \mathbb{S}^2$ and $\langle x, w \rangle = \langle x', w' \rangle$, there is an orthogonal matrix $B$ with $Bx = x'$ and $Bw = w'$.
5. (**Rotation invariance**) The $\mathsf{m}$ of the function with value $f(Ax)$ at $x$ equals $\mathsf{m}(f)$.
6. (Zonal functions) If $\varphi : [-1, 1] \to \mathbb{R}$ is continuous and $u \in \mathbb{S}^2$, then the function with value $\varphi(\langle x, u \rangle)$ at $x$ belongs to $C(\mathbb{S}^2, \mathbb{R})$ and its $\mathsf{m}$ is $\frac{1}{2}\int_{-1}^1 \varphi(s)\,ds$.
7. (Iterated integral) The function $H : [0, 2\pi] \to \mathbb{R}$ defined by $H(t_1) = \int_{-\pi/2}^{\pi/2} f(y((t_1, t_2)))\cos t_2\,dt_2$ is continuous, and $4\pi\,\mathsf{m}(f) = \int_0^{2\pi} H(t_1)\,dt_1$.
:::

## 직관

구면 위의 평균은 구면을 작은 조각으로 나누어 함숫값에 조각의 넓이의 비율을 곱해 더한 것입니다. 정의에 나오는 $\cos t_2$는 위도 $t_2$에서 같은 경도 폭이 실제로 차지하는 너비입니다. 적도에서는 $1$이고 극에서는 $0$입니다.

정의는 경도와 위도를 쓰므로 북극과 남극을 특별하게 다루는 것처럼 보입니다. 하지만 넓이는 구면을 어느 쪽으로 돌려도 그대로이니 평균도 그래야 합니다. 이것이 (5)입니다. 경도와 위도로 직접 확인하려면 식이 복잡해지므로, 구면 위의 함수를 공 전체의 함수로 늘여서 공 위의 적분으로 바꿉니다. 공 위의 적분이 직교행렬에 불변이라는 것은 변수 바꾸기 정리가 바로 말해 줍니다.

(6)은 구면을 평행한 평면들로 얇게 썰었을 때 띠의 넓이가 두께에만 비례한다는 것과 같은 내용입니다. 극 가까이의 띠는 둘레가 짧지만 그만큼 비스듬해서 폭이 넓습니다. 그래서 높이 $s = \langle x, u \rangle$는 $[-1, 1]$에 고르게 퍼져 있습니다.

## 증명

:::idea
(1)–(3)과 (7)은 상자 위의 적분의 성질이다. (4)는 두 벡터의 차에 수직인 평면에 대한 반사로 얻는다. (5)는 $f$를 $F(x) = \lVert x \rVert f(x/\lVert x \rVert)$로 단위공에 늘여 $\int F = \pi\,\mathsf{m}(f)$임을 보이고 변수 바꾸기 정리를 쓴다. (6)은 $u = e_3$일 때 반복 적분으로 계산하고, (4)와 (5)로 일반의 $u$를 $e_3$으로 옮긴다.
:::

:::hint
(2)에서 $f(x_0) > 0$인 점이 극일 수도 있다. 그때 $\cos t_2 = 0$이다. 연속성을 써서 조금 옆으로 비켜라.
:::

:::hint
(4)의 (i)에서 $x \ne x'$이면 $v = x - x'$으로 두고 $v$에 수직인 평면에 대한 반사를 생각하라. $\langle x, v \rangle$와 $\lVert v \rVert^2$은 어떤 관계인가?
:::

:::hint
(5)에서 $F$와 $x$에서의 값이 $F(Ax)$인 함수를 단위공 위에서 적분해 비교하라. $|\det A| = 1$이다.
:::

:::proof
$y : E \to \mathbb{S}^2$는 성분이 연속이므로 연속이고, $f \circ y$와 $t$에서의 값이 $f(y(t))\cos t_2$인 함수는 상자 $E$에서 연속이므로 리만 적분가능하다([[continuous-functions-on-a-box-are-integrable|상자 위의 연속함수의 적분가능성]]의 (1)). 따라서 $\mathsf{m}(f)$가 정해진다. $y(E) = \mathbb{S}^2$이다([[areas-of-closed-surfaces|구면과 원환면의 넓이]]의 (1)의 (i). $y = s_{0,1}$이다). 또 $E$에서 $0 \le \cos t_2$이고 $\int_E \cos t_2\,dt = 4\pi$이다([[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (2)).

**(1)** 선형성과 단조성은 $\cos t_2 \ge 0$과 [[linearity-and-monotonicity-on-a-box|상자 위의 적분의 선형성과 단조성]]의 (3), (4)에서 나온다. 상수함수 $1$의 평균은 $\frac{4\pi}{4\pi} = 1$이다. $-c \le f \le c$이면 단조성으로 $-c \le \mathsf{m}(f) \le c$이다.

**(7)** $h(t_1, t_2) = f(y((t_1, t_2)))\cos t_2$로 두자. $h$는 상자 $E$의 연속함수이므로 [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (4)와 [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (1)에 의해 $H$는 연속이고 $\int_E h = \int_0^{2\pi} H(t_1)\,dt_1$이다. 왼쪽은 $4\pi\,\mathsf{m}(f)$이다. 아래 (2)와 (6)의 증명에서 $h$와 $H$는 이것이다.

**(2)** $f \ge 0$이고 $f(x_0) > 0$이라 하자. $x_0 = y(a)$인 $a \in E$를 잡는다. $f \circ y$는 $a$에서 연속이므로 $a$에 충분히 가까운 $E$의 모든 점 $t$에서 $f(y(t)) > 0$이다. 그 가운데 $t_1 = a_1$이고 $|t_2| < \frac{\pi}{2}$인 점 $(a_1, b)$를 고르면 $\cos b > 0$이므로 $h(a_1, b) > 0$이다. $t_2$의 함수 $h(a_1, t_2)$는 연속이고 $0$ 이상이며 $b$에서 양수이므로 그 적분 $H(a_1)$은 양수이다([[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (5)). $H$도 연속이고 $0$ 이상이며 $a_1$에서 양수이므로 같은 까닭으로 $\int_0^{2\pi} H > 0$이고, (7)에 의해 $\mathsf{m}(f) > 0$이다.

$\mathsf{m}(fg)$는 $f$와 $g$에 대하여 대칭이고 (1)에 의해 각각에 대하여 선형이다. $\mathsf{m}(ff) \ge 0$이고, $f$가 영함수가 아니면 $ff$는 $0$ 이상이고 영함수가 아니므로 $\mathsf{m}(ff) > 0$이다. 따라서 내적이다.

**(3)** 첫 식은 구면과 원환면의 넓이의 (3)의 (i)을 $p = 0$, $r = 1$로 쓴 것이다. 둘째는 $M_{u,p}(\rho)$의 정의
$$
\frac{1}{4\pi}\int_E u(p + \rho\,y(t))\cos t_2\,dt
$$
와 $\mathsf{m}$의 정의를 견준 것이다.

**(4)** (i) $x = x'$이면 단위행렬이 조건을 만족한다. $x \ne x'$이라 하고 $v = x - x'$, $e = \lVert v \rVert^{-1}v$로 두자. $B$를 단위벡터 $e$에 대한 반사의 행렬이라 하면 $B$는 직교행렬이고
$$
Bz = z - \frac{2\langle z, v \rangle}{\lVert v \rVert^2}v
$$
이다([[orthogonal-maps-examples|직교사상의 예와 반례]]의 (1)). $\lVert x \rVert = \lVert x' \rVert = 1$이므로
$$
\begin{aligned}
\lVert v \rVert^2 &= 2 - 2\langle x, x' \rangle, \\
\langle x, v \rangle &= 1 - \langle x, x' \rangle = \tfrac{1}{2}\lVert v \rVert^2
\end{aligned}
$$
이다. 따라서 $Bx = x - v = x'$이다. 반사를 두 번 하면 처음으로 돌아오므로 $Bx' = x$이다. $\langle x, u \rangle = \langle x', u \rangle$이면 $\langle u, v \rangle = 0$이므로 $Bu = u$이다.

(ii) (i)에 의해 $B_1w = w'$인 직교행렬 $B_1$이 있다. 직교행렬은 내적을 보존하므로([[orthogonal-matrix|직교행렬]]의 (2)) $\langle B_1x, w' \rangle = \langle B_1x, B_1w \rangle = \langle x, w \rangle = \langle x', w' \rangle$이다. $B_1x \in \mathbb{S}^2$이므로 (i)을 $B_1x$, $x'$과 $u = w'$에 쓰면, $B_2B_1x = x'$이고 $B_2w' = w'$인 직교행렬 $B_2$가 있다. $B = B_2B_1$은 직교행렬이고(직교행렬의 (4)) $Bx = x'$, $Bw = w'$이다.

**(5)** 닫힌 단위공 $C(0, 1) \subseteq \mathbb{R}^3$에서 함수 $F$를 $F(0) = 0$과
$$
F(x) = \lVert x \rVert\,f\bigl(\lVert x \rVert^{-1}x\bigr) \qquad (x \ne 0)
$$
으로 정하자. $x \ne 0$인 점에서 $F$는 연속함수의 곱과 합성이므로 연속이다. $f \circ y$가 유계이고 $y(E) = \mathbb{S}^2$이므로 $|f| \le c$인 실수 $c$가 있고, $|F(x)| \le c\lVert x \rVert$이므로 $F$는 원점에서도 연속이다. 반지름과 방향으로 나누어 적분하기의 (1)을 $p = 0$, $r_1 = 0$, $r_2 = 1$로 쓰면, $\rho \in [0, 1]$에서 $F(\rho\,y(t)) = \rho f(y(t))$이므로
$$
\begin{aligned}
\int_{C(0,1)} F &= \int_0^1 \rho^2 \cdot 4\pi\rho\,\mathsf{m}(f)\,d\rho \\
&= \pi\,\mathsf{m}(f)
\end{aligned}
$$
이다.

$x$에서의 값이 $f(Ax)$인 함수를 $f_A$라 하자. $\lVert Ax \rVert = \lVert x \rVert$이므로 $f_A$는 $\mathbb{S}^2$ 위의 연속함수이고, $f_A$에서 같은 방법으로 만든 공 위의 함수의 $x$에서의 값은 $F(Ax)$이다. 그러므로 $\int_{C(0,1)} F(Ax)\,dx = \pi\,\mathsf{m}(f_A)$이다. 한편 $x$를 $Ax$로 보내는 선형사상은 연속미분가능하고 단사이며, 그 전미분은 모든 점에서 자기 자신이고([[total-derivative|전미분]]의 (3)) 행렬식의 절댓값은 $1$이다(직교행렬의 (5)). $C(0, 1)$은 콤팩트하고 조르당 가측이며(반지름과 방향으로 나누어 적분하기의 (1)) 이 사상에 의한 상은 $C(0, 1)$ 자신이다. [[change-of-variables-theorem|변수 바꾸기 정리]]의 (1)에 의해
$$
\int_{C(0,1)} F = \int_{C(0,1)} F(Ax)\,dx
$$
이므로 $\mathsf{m}(f) = \mathsf{m}(f_A)$이다.

**(6)** [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 $|\langle x, u \rangle| \le 1$이므로 $\varphi(\langle x, u \rangle)$가 정해지고, 연속함수의 합성이므로 $x$의 연속함수이다. 먼저 $u = e_3$이라 하자. $\langle y(t), e_3 \rangle = \sin t_2$이므로 (7)의 $H$는 $t_1$에 무관하게
$$
\int_{-\pi/2}^{\pi/2}\varphi(\sin t_2)\cos t_2\,dt_2 = \int_{-1}^1 \varphi(s)\,ds
$$
이다([[change-of-variables|치환적분]]의 (1)). 따라서 평균은 $\frac{2\pi}{4\pi}\int_{-1}^1 \varphi = \frac{1}{2}\int_{-1}^1 \varphi$이다. 일반의 $u$에서는 (4)의 (i)로 $Bu = e_3$인 직교행렬 $B$를 잡는다. $\langle x, u \rangle = \langle Bx, Bu \rangle = \langle Bx, e_3 \rangle$이므로, $x$에서의 값이 $\varphi(\langle x, u \rangle)$인 함수는 $x$에서의 값이 $\varphi(\langle x, e_3 \rangle)$인 함수에 $Bx$를 넣은 것이다. (5)에 의해 두 함수의 평균이 같다.
:::

## 예시와 반례

:::example[좌표의 거듭제곱의 평균]
(6)에 $\varphi(s) = s^2$과 $u = e_k$를 넣으면 $x_k^2$의 평균은 $\frac{1}{2}\cdot\frac{2}{3} = \frac{1}{3}$입니다. 구면 위에서 $x_1^2 + x_2^2 + x_3^2 = 1$이므로 세 평균의 합이 $1$인 것과 맞습니다. 같은 방법으로 $x_k^4$의 평균은 $\frac{1}{5}$이고, 홀수 거듭제곱의 평균은 $0$입니다.
:::

:::example[서로 다른 두 좌표의 제곱의 곱]
$x_1^2x_2^2$은 단위벡터 하나와의 내적만으로 쓰이지 않지만 회전불변성으로 평균을 얻을 수 있습니다. $(x_1^2 + x_2^2 + x_3^2)^2 = 1$의 평균을 내면 $3 \cdot \frac{1}{5} + 6\,\mathsf{m}(x_1^2x_2^2) = 1$입니다. 좌표를 맞바꾸는 행렬이 직교행렬이므로 세 곱 $x_1^2x_2^2$, $x_2^2x_3^2$, $x_3^2x_1^2$의 평균이 같다는 것을 썼습니다. 따라서 평균은 $\frac{1}{15}$입니다.
:::

:::counterexample[길이를 바꾸지 않는다는 조건이 필요하다]
$A$가 직교행렬이 아니면 $Ax$가 구면을 벗어나서 $f(Ax)$가 정해지지 않을 수 있습니다. 정규화해서 구면으로 되돌려도 평균은 보존되지 않습니다. $f(x) = x_3^2$이고 $A$가 대각성분이 $1, 1, 2$인 대각행렬이면, $x$에서의 값이 $f(\lVert Ax \rVert^{-1}Ax) = \frac{4x_3^2}{1 + 3x_3^2}$인 함수는 모든 점에서 $x_3^2$ 이상이고 $0 < x_3^2 < 1$인 점에서는 $x_3^2$보다 큽니다. 그러므로 (2)에 의해 그 평균은 $\frac{1}{3}$보다 큽니다.
:::

## 확인 질문

:::check[왜 공 위로 늘여서 증명하는가?]
변수 바꾸기 정리가 $\mathbb{R}^3$의 부피가 있는 집합 위의 적분에 대한 것이기 때문입니다. 구면 자체는 부피가 $0$입니다. $F(x) = \lVert x \rVert f(x/\lVert x \rVert)$로 늘이면 공 위의 적분이 $\pi\,\mathsf{m}(f)$가 되어, 부피 적분의 불변성이 구면 위의 평균의 불변성으로 넘어옵니다. 앞에 $\lVert x \rVert$를 곱한 것은 원점에서도 연속이 되게 하려는 것입니다.
:::

:::check[두 점을 동시에 옮기려면 왜 내적이 같아야 하는가?]
직교행렬은 내적을 보존합니다. $Bx = x'$이고 $Bw = w'$이면 $\langle x', w' \rangle = \langle Bx, Bw \rangle = \langle x, w \rangle$입니다. 그러므로 (4)의 (ii)의 조건은 충분할 뿐 아니라 필요합니다.
:::
