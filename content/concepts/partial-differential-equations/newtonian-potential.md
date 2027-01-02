---
title: 뉴턴 퍼텐셜
title_en: The Newtonian Potential
aliases: [부피 퍼텐셜, 기본해와의 합성곱, Newtonian potential, volume potential, convolution with the fundamental solution]
kind: theorem
field: partial-differential-equations
msc: ["31B10", "35J05", "35C15"]
level: grad
summary: "콤팩트 집합 밖에서 0 인 연속함수 f 를 기본해로 무게를 주어 적분한 함수를 뉴턴 퍼텐셜이라 한다. f 가 k 번 연속미분가능하면 퍼텐셜도 그렇고, k 가 2 이상이면 퍼텐셜의 라플라시안이 f 이다. 전체 공간의 다른 해는 여기에 조화함수를 더한 것뿐이다."
requires: [norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, k-times-continuously-differentiable, smooth-bump-functions, vector-fields-and-forms, harmonic-function-in-rn, integral-on-an-open-set, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, square-integrable-functions-on-an-open-set, logarithmic-potential, spherical-mean-in-rn, polar-coordinates-in-rn, parameter-integrals-over-open-sets, fundamental-solution-of-the-laplacian]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Fundamental Solutions 절, 기본해와의 합성곱에 관한 문장과 정리, laplace.tex:770–857"
    checked: original
    note: "출처는 초함수의 뜻으로 N 과 f 의 합성곱이 Δu = f 의 해라고 적고, f 가 L¹ 함수인 경우(n = 2 이면 로그를 곱한 적분이 유한한 경우)에 증명한다. 이 항목은 f 를 콤팩트 집합 밖에서 0 이고 k 번 연속미분가능한 함수로 좁히고 결론을 점마다의 미분으로 진술한다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.2절 Poisson kernel and fundamental solution, 식 (1.17), p.14"
    checked: original
    note: "출처는 −Δu = f 의 해를 기본해와의 합성곱으로 적는다. 부호의 약속이 이 항목과 반대이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이다. 기본해 $\mathfrak{v}$는 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]], $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]], 적분은 [[integral-on-an-open-set|열린집합 위의 적분]], $C_c^k(\mathbb{R}^n)$은 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 것이고 $C_c^0(\mathbb{R}^n) = C_c(\mathbb{R}^n)$이다.

**뉴턴 퍼텐셜.** $f \in C_c(\mathbb{R}^n)$과 $x \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
\operatorname{New} f(x) &= \int_{\mathbb{R}^n - \{x\}} \mathfrak{v}(x - y)f(y)\,dy \\
&= \int_{\mathbb{R}^n - \{0\}} \mathfrak{v}(z)f(x - z)\,dz
\end{aligned}
$$
로 정하고 $f$의 **뉴턴 퍼텐셜**(Newtonian potential)이라 한다. 두 적분의 피적분함수는 절대적분가능하고 두 값은 같다.

다음이 성립한다. $k$는 $0$ 이상인 정수이거나 $\infty$이다.

1. (미분은 $f$로 간다) $f \in C_c^k(\mathbb{R}^n)$이면 $\operatorname{New} f$는 $k$번 연속미분가능하다($k = \infty$이면 매끄럽다). $k \ge 1$이면 모든 $j$에서 $\partial_j(\operatorname{New} f) = \operatorname{New}(\partial_jf)$이다.
2. (푸아송 방정식) $f \in C_c^2(\mathbb{R}^n)$이면 $\mathbb{R}^n$의 모든 점에서
   $$
   \operatorname{lap}(\operatorname{New} f) = f
   $$
   이다.
3. (대칭) $f, h \in C_c(\mathbb{R}^n)$이면
   $$
   \int_{\mathbb{R}^n}(\operatorname{New} f)\,h = \int_{\mathbb{R}^n} f\,\operatorname{New} h
   $$
   이다.
4. (모든 해) $f \in C_c^2(\mathbb{R}^n)$이라 하자. 두 번 연속미분가능한 $u : \mathbb{R}^n \to \mathbb{R}$가 $\operatorname{lap} u = f$를 만족하는 것은 정확히 $\mathbb{R}^n$ 위의 조화함수 $h$가 있어 $u = \operatorname{New} f + h$일 때이다.
5. ($n = 2$) $f \in C_c^2(\mathbb{R}^2)$이면 $\operatorname{New} f$는 [[logarithmic-potential|로그 퍼텐셜]]이다.
6. (시험함수는 제 라플라시안의 퍼텐셜이다) $\varphi \in C_c^2(\mathbb{R}^n)$이면 $\varphi = \operatorname{New}(\operatorname{lap}\varphi)$이다.
:::

:::english
Let $\mathfrak{v}$ be the fundamental solution of the Laplacian on $\mathbb{R}^n$. For $f \in C_c(\mathbb{R}^n)$ the **Newtonian potential** of $f$ is
$$
\begin{aligned}
\operatorname{New} f(x) &= \int_{\mathbb{R}^n - \{x\}} \mathfrak{v}(x - y)f(y)\,dy \\
&= \int_{\mathbb{R}^n - \{0\}} \mathfrak{v}(z)f(x - z)\,dz.
\end{aligned}
$$
Both integrands are absolutely integrable and the two values agree. Let $k$ be an integer $\ge 0$ or $\infty$.

1. (Derivatives fall on $f$) If $f \in C_c^k(\mathbb{R}^n)$, then $\operatorname{New} f$ is $C^k$, and $\partial_j(\operatorname{New} f) = \operatorname{New}(\partial_jf)$ if $k \ge 1$.
2. (Poisson's equation) If $f \in C_c^2(\mathbb{R}^n)$, then $\operatorname{lap}(\operatorname{New} f) = f$ everywhere.
3. (Symmetry) $\int(\operatorname{New} f)h = \int f\operatorname{New} h$ for $f, h \in C_c(\mathbb{R}^n)$.
4. (All solutions) Let $f \in C_c^2(\mathbb{R}^n)$. A $C^2$ function $u$ on $\mathbb{R}^n$ satisfies $\operatorname{lap} u = f$ exactly when $u = \operatorname{New} f + h$ for some harmonic function $h$ on $\mathbb{R}^n$.
5. ($n = 2$) If $f \in C_c^2(\mathbb{R}^2)$, then $\operatorname{New} f$ is the logarithmic potential of $f$.
6. (A test function is the potential of its Laplacian) $\varphi = \operatorname{New}(\operatorname{lap}\varphi)$ for $\varphi \in C_c^2(\mathbb{R}^n)$.
:::

## 직관

기본해는 원점에 크기 $1$인 자료를 둔 방정식의 해처럼 움직입니다. 점 $y$에 크기 $f(y)$인 자료를 두면 해는 $f(y)\mathfrak{v}(x - y)$입니다. 방정식이 선형이므로 이런 해를 모든 $y$에 대해 더하면 자료 $f$의 해가 됩니다. 이것이 뉴턴 퍼텐셜입니다.

미분할 때는 적분을 어느 꼴로 쓰는지가 중요합니다. $\mathfrak{v}(x - y)f(y)$를 $x$로 두 번 미분하면 $\mathfrak{v}$의 이계 편도함수가 나와 적분할 수 없습니다. 변수를 $z = x - y$로 바꾸면 $x$가 $f$ 안으로 들어가므로 미분은 $f$가 떠맡고, $\mathfrak{v}$는 적분할 수 있는 무게로 남습니다. 대신 $f$가 두 번 미분되어야 합니다. 이 가정을 줄이는 일은 뒤의 두 항목이 합니다.

## 증명

:::idea
둘째 꼴의 적분에 매개변수 적분의 미분을 쓰고, 기본해가 원점의 값을 꺼낸다는 사실을 $z$의 함수 $f(x - z)$에 씁니다.
:::

:::hint
$x$를 고정하고 $\varphi(z) = f(x - z)$로 두면 $\operatorname{lap}\varphi(z) = (\operatorname{lap} f)(x - z)$입니다.
:::

:::proof
$f$가 $C(0, N)$ 밖에서 $0$이라 하자. "기본해의 ($m$)"은 라플라시안의 기본해의 ($m$)이다.

**정의.** $x$를 고정하면 $|\mathfrak{v}(x - y)f(y)|$은 $B(x, \lVert x \rVert + N + 1) - \{x\}$ 밖에서 $0$이고 그 안에서 $|\mathfrak{v}(x - y)|$의 상수배로 눌리므로, 기본해의 (4)에 의해 절대적분가능하다. [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (3)과 (5)를 $y = x - z$로 쓰면 두 적분이 같다.

**1의 증명.** [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]을 $X = \mathbb{R}^n$, $U = \mathbb{R}^n - \{0\}$, $k(x, z) = f(x - z)$, $w = \mathfrak{v}$로 쓴다. $p \in \mathbb{R}^n$이고 $L = \lVert p \rVert + N + 1$이라 하자. $x \in B(p, 1)$이고 $\lVert z \rVert > L$이면 $\lVert x - z \rVert > N$이므로 $f(x - z) = 0$이다. $\beta$를 $C(0, L)$과 $B(0, 2L)$의 [[smooth-bump-functions|범프 함수]]라 하고 $|f| \le D$라 하면, $x \in B(p, 1)$에서
$$
|f(x - z)\mathfrak{v}(z)| \le D\beta(z)|\mathfrak{v}(z)|
$$
이고 오른쪽은 기본해의 (4)에 의해 적분이 유한하다. 따라서 그 항목의 (1)에 의해 $\operatorname{New} f$는 연속이다. $k \ge 1$이면 $\partial_jf \in C_c^{k-1}(\mathbb{R}^n)$이고 $x_j$로 미분한 $(\partial_jf)(x - z)$에도 같은 어림이 성립하므로, 그 (2)에 의해 $\partial_j(\operatorname{New} f) = \operatorname{New}(\partial_jf)$이고 이것은 연속이다. 되풀이하면 $\operatorname{New} f$는 $k$번 연속미분가능하다.

**2의 증명.** $x$를 고정하고 $\varphi(z) = f(x - z)$로 둔다. $\varphi \in C_c^2(\mathbb{R}^n)$이고 $\operatorname{lap}\varphi(z) = (\operatorname{lap} f)(x - z)$이다. (1)을 두 번 쓰고 기본해의 (3)의 (ii)를 쓰면
$$
\begin{aligned}
&\operatorname{lap}(\operatorname{New} f)(x) \\
&\ = \operatorname{New}(\operatorname{lap} f)(x) \\
&\ = \int_{\mathbb{R}^n - \{0\}} \mathfrak{v}(z)\operatorname{lap}\varphi(z)\,dz \\
&\ = \varphi(0) = f(x)
\end{aligned}
$$
이다.

**6의 증명.** (2)의 계산에서 $\operatorname{New}(\operatorname{lap} f)(x)$부터 끝까지는 $\operatorname{New}(\operatorname{lap} f)(x) = f(x)$를 말한다. $f = \varphi$로 둔다.

**3의 증명.** $h$도 $C(0, N)$ 밖에서 $0$이라 하자. $x \frown z$에서의 값이 $\mathfrak{v}(z)f(x - z)h(x)$인 함수는 $\mathbb{R}^n \frown (\mathbb{R}^n - \{0\})$에서 연속이다. $h(x) \ne 0$이면 $\lVert x \rVert \le N$이고, 여기에 더해 $f(x - z) \ne 0$이면 $\lVert z \rVert \le 2N$이다. 그래서 $C(0, N)$과 $C(0, 2N)$에서 $1$이고 콤팩트 집합 밖에서 $0$인 범프 함수를 $\beta_1$, $\beta_2$라 하면 이 함수는 $\beta_1(x)\beta_2(z)|\mathfrak{v}(z)|$의 상수배로 눌린다. [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (3)과 (4)에 의해 이 함수는 절대적분가능하고 두 순서 모두 단면 조건을 만족한다. 열린집합 위의 변수 바꾸기의 (6)의 (ii)와 평행이동 $x = y + z$에 의해
$$
\begin{aligned}
&\int_{\mathbb{R}^n}(\operatorname{New} f)\,h \\
&\ = \int_{\mathbb{R}^n - \{0\}} \mathfrak{v}(z) \\
&\qquad\ \cdot \int_{\mathbb{R}^n} f(x - z)h(x)\,dx\,dz \\
&\ = \int_{\mathbb{R}^n - \{0\}} \mathfrak{v}(z) \\
&\qquad\ \cdot \int_{\mathbb{R}^n} f(y)h(y + z)\,dy\,dz
\end{aligned}
$$
이다. $\mathfrak{v}(z)f(y)h(y + z)$에 같은 까닭으로 순서를 다시 바꾸고 $z$를 $-z$로 바꾸면, $\mathfrak{v}(-z) = \mathfrak{v}(z)$이므로 오른쪽은 $\int f(y)\operatorname{New} h(y)\,dy$이다.

**4의 증명.** (2)에 의해 $\operatorname{lap}(u - \operatorname{New} f) = \operatorname{lap} u - f$이다. 이것이 $0$인 것은 정확히 $h = u - \operatorname{New} f$가 조화일 때이다.

**5의 증명.** $n = 2$이고 $x \in \mathbb{R}^2$이라 하자. 둘째 꼴의 적분을 [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (1)로 나누면
$$
\begin{aligned}
&\operatorname{New} f(x) \\
&\ = 2\pi\int_0^\infty r\cdot\frac{\ln r}{2\pi}\,\mathsf{m}(f(x - r\omega))\,dr
\end{aligned}
$$
이다. [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (3)과 (4)에 의해 $\mathsf{m}(f(x - r\omega)) = \mathsf{m}(f(x + r\omega))$는 원 위의 평균 $m_{f,x}(r)$이다. $r \ge \lVert x \rVert + N$이면 이 평균은 $0$이므로 오른쪽은 로그 퍼텐셜의 정의와 같다.
:::

## 예시와 반례

:::example[방사형 함수의 퍼텐셜을 셈하기]
$n = 3$이고 $\lVert y \rVert \le 1$이면 $f(y) = (1 - \lVert y \rVert^2)^3$, 아니면 $f(y) = 0$이라 합니다. $f \in C_c^2(\mathbb{R}^3)$입니다. 라플라시안의 기본해의 (5)의 (ii)에 의해 $\rho = \lVert x \rVert \ge 1$이면
$$
\begin{aligned}
\operatorname{New} f(x) &= -\frac{1}{\rho}\int_0^1 s^2(1 - s^2)^3\,ds \\
&= -\frac{16}{315\rho}
\end{aligned}
$$
이고, 원점에서는
$$
\begin{aligned}
\operatorname{New} f(0) &= -\int_0^1 s(1 - s^2)^3\,ds \\
&= -\frac{1}{8}
\end{aligned}
$$
입니다.
:::

:::example[퍼텐셜은 콤팩트 집합 밖에서 0 이 아닐 수 있다]
앞의 예에서 $f$는 단위 공 밖에서 $0$이지만 $\operatorname{New} f$는 거기서 $-\frac{16}{315\rho}$입니다. 한 곳의 자료가 공간 전체의 값에 영향을 줍니다. 이것은 (6)과 어긋나지 않습니다. (6)은 $\varphi$가 콤팩트 집합 밖에서 $0$이면 그 라플라시안은 퍼텐셜이 다시 콤팩트 집합 밖에서 $0$이 되는 특별한 자료라는 말입니다. 예를 들어 $\int\operatorname{lap}\varphi = 0$입니다.
:::

:::counterexample[콤팩트 집합 밖에서 0 이 아닌 자료]
$n = 3$이고 $f = 1$이면 $\int_{\lVert z \rVert < R}|\mathfrak{v}(z)|\,dz = R^2/2$이 한없이 커지므로 퍼텐셜을 정하는 적분이 없습니다. 그런데도 방정식 $\operatorname{lap} u = 1$은 $u(x) = \frac{1}{6}\lVert x \rVert^2$을 해로 가집니다. 적분이 없다는 것과 해가 없다는 것은 다른 말입니다.
:::

## 확인 질문

:::check[뉴턴 퍼텐셜은 자료를 옮기면 어떻게 달라지는가?]
함께 옮겨집니다. $f_a(y) = f(y - a)$이면 $\operatorname{New} f_a(x) = \int\mathfrak{v}(z)f(x - a - z)\,dz = \operatorname{New} f(x - a)$입니다. 마찬가지로 $f$가 $\lVert y \rVert$만의 함수이면 $\operatorname{New} f$도 그렇습니다.
:::

:::check[전체 공간에서 lap u = f 의 해가 하나뿐이려면 무엇을 더 요구하면 되는가?]
(4)에서 더해지는 조화함수를 없애는 조건이 필요합니다. 무한대에서 얼마나 커져도 되는지를 정하면 되는데, 차원에 따라 답이 다릅니다. $n = 2$에서 "유계"를 요구하면 해가 아예 없을 수 있습니다. [[newtonian-potential-at-infinity|무한대에서의 뉴턴 퍼텐셜]]이 이것을 다룹니다.
:::
