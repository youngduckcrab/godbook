---
title: 구면조화함수의 명시적 기저
title_en: An Explicit Basis of Spherical Harmonics
aliases: [구면조화함수의 명시적 기저, explicit spherical harmonics, 르장드르 배함수, associated Legendre function, "Y_{n,m}"]
kind: theorem
field: special-functions
msc: ["33C55"]
level: undergrad
summary: "르장드르 다항식의 m계 도함수에 평면의 m차 조화다항식을 곱하면 구면조화함수가 된다. 이렇게 얻은 2n + 1 개의 함수가 n차 구면조화함수의 직교 기저임을 보이고 제곱의 평균을 계산한다. 경도와 위도로 쓰면 경도의 코사인이나 사인과 위도의 함수의 곱이다."
requires: [legendre-polynomials, legendre-equation-and-generating-function, harmonic-homogeneous-polynomials, spherical-mean-and-rotations, orthogonality-of-spherical-harmonics, addition-theorem-for-spherical-harmonics, integral-in-spherical-coordinates, higher-derivative, derivative-rules, polynomial-function, coefficients-of-polynomial-function, partial-derivative, second-partial-derivatives, vector-fields-and-forms, standard-inner-product, norm-in-inner-product-space, orthonormal-list, orthonormal-basis, basis, dimension, complex-number, complex-field, power-of-a-complex-number, de-moivre-formula, cosine-and-sine, derivatives-of-cosine-and-sine, trigonometric-addition-formulas, periodicity-of-trigonometric-functions, integration-by-parts, fundamental-theorem-of-calculus-first-form, change-of-variables, linearity-of-the-integral, riemann-integral, factorial-from-zero, finite-sum-of-reals, power-of-a-real-number, square-root-exists, mathematical-induction, real-number-arithmetic]
proof: full
sources:
  - ref: dai-xu-spherical-harmonics
    loc: "5절 Spherical harmonics in spherical coordinates, Theorem 5.1 p.15; 6.1절 Spherical harmonics in two variables p.16; 6.2절 Spherical harmonics in three variables, 식 (6.5)–(6.7) p.17"
    checked: original
    note: "Theorem 5.1 은 d 차원의 정규직교 기저를 게겐바우어 다항식으로 쓰고, 6.1절은 (x₁ + ix₂)ⁿ 의 실수부와 허수부가 조화인 동차다항식임을 적으며, 6.2절은 d = 3 일 때를 적는다. 식 (6.5)가 (1)의 구면좌표 꼴(극에서 잰 각을 쓰고 상수배가 다르다), (6.6)이 (4)의 상수를 가진 복소지수 꼴, (6.7)이 (5)에 해당한다. (6.7)에는 둘째 인수의 켤레 표시가 인쇄되어 있지 않다. 출처는 직교성을 게겐바우어 다항식의 직교성에서 얻고, 이 항목은 르장드르 방정식에서 얻은 계수의 식으로 조화임을, 부분적분으로 제곱의 평균을 보인다."
  - ref: frye-efthimiou-spherical-harmonics
    loc: "1.1절 Separation of Variables, 2차원의 경우 p.4, 3차원의 경우 p.6–7"
    checked: original
    note: "출처는 평면에서 rⁿcos(nφ)와 rⁿsin(nφ)를 (x + iy)ⁿ 과 (x − iy)ⁿ 으로 쓰고, 동차다항식이며 라플라스 방정식을 만족한다고 적는다. 증명의 첫 단계가 이것이다. 3차원에서는 변수를 나누어 각에 관한 방정식 (1.12)까지만 적는다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 출처란을 원문과 다시 대조하고 반복 적분을 진술로 올렸다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$\mathbb{S}^2$와 구면 위의 평균 $\mathsf{m}$, 방향의 매개변수 $y(t)$와 상자 $E$는 [[spherical-mean-and-rotations|구면 위의 평균과 회전]], $\mathscr{Y}_n$과 $\operatorname{Pol}_N(\mathbb{S}^2)$은 [[orthogonality-of-spherical-harmonics|구면조화함수와 직교성]], $\operatorname{Leg}_n$은 [[legendre-polynomials|르장드르 다항식]]의 것이다. $\operatorname{Leg}_n^{(m)}$은 $m$계 도함수이다([[higher-derivative|고계 도함수]]). $0 \le m \le n$은 정수이다.

**함수 $\mathsf{Y}_{n,m}$.** $x \in \mathbb{S}^2$에서
$$
\begin{aligned}
\mathsf{Y}_{n,m}(x) &= \operatorname{Leg}_n^{(m)}(x_3) \\
&\quad \cdot \operatorname{Re}\bigl((x_1 + ix_2)^m\bigr)
\end{aligned}
$$
으로 정하고, $m \ge 1$이면
$$
\begin{aligned}
\mathsf{Y}_{n,-m}(x) &= \operatorname{Leg}_n^{(m)}(x_3) \\
&\quad \cdot \operatorname{Im}\bigl((x_1 + ix_2)^m\bigr)
\end{aligned}
$$
으로 정한다. 복소수의 $0$제곱은 $1$이므로 $\mathsf{Y}_{n,0}(x) = \operatorname{Leg}_n(x_3)$이다. 다음이 성립한다.

1. (구면조화함수) $-n \le k \le n$인 모든 정수 $k$에서 $\mathsf{Y}_{n,k} \in \mathscr{Y}_n$이다. $t \in E$에서
   $$
   \begin{aligned}
   \mathsf{Y}_{n,m}(y(t)) &= \operatorname{Leg}_n^{(m)}(\sin t_2) \\
   &\quad \cdot (\cos t_2)^m\cos(mt_1)
   \end{aligned}
   $$
   이고, $m \ge 1$이면 $\mathsf{Y}_{n,-m}(y(t))$는 이 식의 $\cos(mt_1)$을 $\sin(mt_1)$로 바꾼 것이다.
2. (구간 위의 적분)
   $$
   \begin{aligned}
   &\int_{-1}^1 (1 - s^2)^m\operatorname{Leg}_n^{(m)}(s)^2\,ds \\
   &\quad = \frac{2}{2n + 1}\cdot\frac{(n + m)!}{(n - m)!}
   \end{aligned}
   $$
   이다.
3. (직교성과 제곱의 평균) $-n \le k, l \le n$이고 $k \ne l$이면 $\mathsf{m}(\mathsf{Y}_{n,k}\mathsf{Y}_{n,l}) = 0$이다. 또
   $$
   \mathsf{m}(\mathsf{Y}_{n,0}^2) = \frac{1}{2n + 1}
   $$
   이고, $m \ge 1$이면
   $$
   \begin{aligned}
   \mathsf{m}(\mathsf{Y}_{n,m}^2) &= \mathsf{m}(\mathsf{Y}_{n,-m}^2) \\
   &= \frac{1}{2(2n + 1)}\cdot\frac{(n + m)!}{(n - m)!}
   \end{aligned}
   $$
   이다.
4. (정규직교 기저) $-n \le k \le n$에서 $\widehat{\mathsf{Y}}_{n,k} = \mathsf{m}(\mathsf{Y}_{n,k}^2)^{-1/2}\,\mathsf{Y}_{n,k}$로 두면
   $$
   \widehat{\mathsf{Y}}_{n,-n}, \dots, \widehat{\mathsf{Y}}_{n,n}
   $$
   은 $\mathscr{Y}_n$의 정규직교 기저이다. $N$이 $0$ 이상인 정수이면, $0 \le n \le N$인 $n$의 차례로 이 열들을 이어 붙인 길이 $(N + 1)^2$인 열은 $\operatorname{Pol}_N(\mathbb{S}^2)$의 정규직교 기저이다.
5. (덧셈 정리의 명시적 꼴) 모든 $x, w \in \mathbb{S}^2$에서
   $$
   \begin{aligned}
   &\operatorname{Leg}_n(\langle x, w \rangle) \\
   &= \operatorname{Leg}_n(x_3)\operatorname{Leg}_n(w_3) \\
   &\quad + 2\sum_{m=1}^{n}\frac{(n - m)!}{(n + m)!} \\
   &\qquad \cdot \bigl(\mathsf{Y}_{n,m}(x)\mathsf{Y}_{n,m}(w) \\
   &\qquad\quad + \mathsf{Y}_{n,-m}(x)\mathsf{Y}_{n,-m}(w)\bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
$\mathbb{S}^2$, the mean $\mathsf{m}$ over the sphere, the direction parameter $y(t)$ and the box $E$, the spaces $\mathscr{Y}_n$ and $\operatorname{Pol}_N(\mathbb{S}^2)$, and the Legendre polynomial $\operatorname{Leg}_n$ are as defined earlier. $\operatorname{Leg}_n^{(m)}$ is the $m$th derivative. Let $0 \le m \le n$ be integers.

For $x \in \mathbb{S}^2$ put $\mathsf{Y}_{n,m}(x) = \operatorname{Leg}_n^{(m)}(x_3)\operatorname{Re}\bigl((x_1 + ix_2)^m\bigr)$ and, if $m \ge 1$, $\mathsf{Y}_{n,-m}(x) = \operatorname{Leg}_n^{(m)}(x_3)\operatorname{Im}\bigl((x_1 + ix_2)^m\bigr)$. Since the $0$th power of a complex number is $1$, $\mathsf{Y}_{n,0}(x) = \operatorname{Leg}_n(x_3)$. The following hold.

1. (Spherical harmonics) $\mathsf{Y}_{n,k} \in \mathscr{Y}_n$ for every integer $k$ with $-n \le k \le n$. For $t \in E$, $\mathsf{Y}_{n,m}(y(t)) = \operatorname{Leg}_n^{(m)}(\sin t_2)(\cos t_2)^m\cos(mt_1)$, and if $m \ge 1$ then $\mathsf{Y}_{n,-m}(y(t))$ is this expression with $\cos(mt_1)$ replaced by $\sin(mt_1)$.
2. (Integral over the interval) $\int_{-1}^1 (1 - s^2)^m\operatorname{Leg}_n^{(m)}(s)^2\,ds = \frac{2}{2n + 1}\cdot\frac{(n + m)!}{(n - m)!}$.
3. (Orthogonality and mean squares) If $-n \le k, l \le n$ and $k \ne l$, then $\mathsf{m}(\mathsf{Y}_{n,k}\mathsf{Y}_{n,l}) = 0$. Moreover $\mathsf{m}(\mathsf{Y}_{n,0}^2) = \frac{1}{2n + 1}$, and if $m \ge 1$ then $\mathsf{m}(\mathsf{Y}_{n,m}^2) = \mathsf{m}(\mathsf{Y}_{n,-m}^2) = \frac{1}{2(2n + 1)}\cdot\frac{(n + m)!}{(n - m)!}$.
4. (**Orthonormal basis**) With $\widehat{\mathsf{Y}}_{n,k} = \mathsf{m}(\mathsf{Y}_{n,k}^2)^{-1/2}\,\mathsf{Y}_{n,k}$ for $-n \le k \le n$, the list $\widehat{\mathsf{Y}}_{n,-n}, \dots, \widehat{\mathsf{Y}}_{n,n}$ is an orthonormal basis of $\mathscr{Y}_n$. If $N$ is a nonnegative integer, the list of length $(N + 1)^2$ obtained by concatenating these lists in the order of $n$, $0 \le n \le N$, is an orthonormal basis of $\operatorname{Pol}_N(\mathbb{S}^2)$.
5. (Explicit form of the addition theorem) For all $x, w \in \mathbb{S}^2$,
   $$
   \begin{aligned}
   &\operatorname{Leg}_n(\langle x, w \rangle) \\
   &= \operatorname{Leg}_n(x_3)\operatorname{Leg}_n(w_3) \\
   &\quad + 2\sum_{m=1}^{n}\frac{(n - m)!}{(n + m)!} \\
   &\qquad \cdot \bigl(\mathsf{Y}_{n,m}(x)\mathsf{Y}_{n,m}(w) \\
   &\qquad\quad + \mathsf{Y}_{n,-m}(x)\mathsf{Y}_{n,-m}(w)\bigr).
   \end{aligned}
   $$
:::

## 직관

구면을 $e_3$ 축 둘레로 돌리면 경도 $t_1$만 바뀝니다. 그래서 구면 위의 함수를 경도에 대한 진동수 $m$으로 나누어 보는 것이 자연스럽습니다. 진동수가 $m$인 부분은 $\cos(mt_1)$이나 $\sin(mt_1)$에 위도만의 함수를 곱한 것입니다.

극에서 문제가 하나 생깁니다. 극에서는 경도가 정해지지 않으므로 $m \ge 1$이면 위도의 함수가 극에서 $0$이 되어야 합니다. 인수 $(\cos t_2)^m$이 그 일을 합니다. 이 인수와 $\cos(mt_1)$을 합치면 평면의 다항식 $\operatorname{Re}((x_1 + ix_2)^m)$이 되어 극에서도 매끄럽습니다.

남은 인수가 $\operatorname{Leg}_n$의 $m$계 도함수인 것은 르장드르 방정식을 $m$번 미분한 식이 바로 그 인수에 필요한 방정식이기 때문입니다.

## 증명

:::idea
$\operatorname{Leg}_n^{(m)}(x_3)$을 차수를 맞추어 동차다항함수로 늘이고 평면의 조화다항식을 곱한다. 라플라시안을 계산하면 계수의 점화식이 나오고, 이것은 도함수의 르장드르 방정식의 계수를 비교한 것과 같다. 직교성은 경도의 적분에서, 제곱의 평균은 부분적분으로 얻은 점화식에서 나온다.
:::

:::hint
$\operatorname{Leg}_n^{(m)}(s) = \sum_j a_js^{n-m-2j}$로 쓰고 $\sum_j a_j\lVert x \rVert^{2j}x_3^{n-m-2j}$을 생각하라. 구면 위에서는 무엇이 되는가?
:::

:::hint
$P = \operatorname{Re}((x_1 + ix_2)^m)$은 조화이고 $m$차 동차이며 $x_3$에 의존하지 않는다. $\langle \operatorname{grad} P, x \rangle$는 얼마인가?
:::

:::hint
(2)의 적분을 $I_m$이라 하고 $I_m = (n + m)(n - m + 1)I_{m-1}$을 보여라.
:::

:::proof
**평면의 다항식** $C_m(x) = \operatorname{Re}((x_1 + ix_2)^m)$, $S_m(x) = \operatorname{Im}((x_1 + ix_2)^m)$을 $\mathbb{R}^3$ 위의 함수로 보자. $C_0 = 1$, $S_0 = 0$이고 $(x_1 + ix_2)^{m+1} = (x_1 + ix_2)(x_1 + ix_2)^m$에서
$$
\begin{aligned}
C_{m+1} &= x_1C_m - x_2S_m, \\
S_{m+1} &= x_1S_m + x_2C_m
\end{aligned}
$$
이다. 귀납법으로 $C_m, S_m \in \operatorname{Hmg}_m$이다([[harmonic-homogeneous-polynomials|조화인 동차다항식]]의 (5)의 (iii)). 또 $m \ge 1$이면
$$
\begin{aligned}
\partial_1C_m &= mC_{m-1}, & \partial_2C_m &= -mS_{m-1}, \\
\partial_1S_m &= mS_{m-1}, & \partial_2S_m &= mC_{m-1}
\end{aligned}
$$
이다. $m = 1$이면 $C_1 = x_1$, $S_1 = x_2$이므로 맞다. $m$에서 성립하면 곱의 법칙으로
$$
\begin{aligned}
\partial_1C_{m+1} &= C_m \\
&\quad + m(x_1C_{m-1} - x_2S_{m-1}) \\
&= (m + 1)C_m, \\
\partial_2C_{m+1} &= -S_m \\
&\quad - m(x_1S_{m-1} + x_2C_{m-1}) \\
&= -(m + 1)S_m, \\
\partial_1S_{m+1} &= S_m \\
&\quad + m(x_1S_{m-1} + x_2C_{m-1}) \\
&= (m + 1)S_m, \\
\partial_2S_{m+1} &= C_m \\
&\quad + m(x_1C_{m-1} - x_2S_{m-1}) \\
&= (m + 1)C_m
\end{aligned}
$$
이므로 $m + 1$에서도 성립한다. 두 번 쓰면 $m \ge 2$일 때 $\partial_1\partial_1C_m = m(m - 1)C_{m-2} = -\partial_2\partial_2C_m$이고 $\partial_1\partial_1S_m = m(m - 1)S_{m-2} = -\partial_2\partial_2S_m$이다. $\partial_3C_m = \partial_3S_m = 0$이고 $m \le 1$이면 이계 편도함수가 모두 $0$이므로 $C_m, S_m \in \operatorname{Har}_m$이다.

**도함수의 계수** $\operatorname{Leg}_n(-s) = (-1)^n\operatorname{Leg}_n(s)$([[legendre-polynomials|르장드르 다항식]]의 (1)의 (ii))이므로 계수의 유일성([[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 (2))에 의해 $\operatorname{Leg}_n(s)$에는 $s^{n-2j}$ 꼴의 항만 나온다. $m$번 미분하면([[higher-derivative|고계 도함수]]의 (8))
$$
\operatorname{Leg}_n^{(m)}(s) = \sum_{0 \le j \le (n-m)/2} a_js^{n-m-2j}
$$
인 실수 $a_j$들이 있다. $k_j = n - m - 2j$로 쓰자. [[legendre-equation-and-generating-function|르장드르 방정식과 생성함수]]의 (1)의 (iii)에 이 식을 넣고, $0 \le j$이고 $j + 1 \le \frac{n - m}{2}$일 때 $s^{k_{j+1}}$의 계수를 보자. $k = k_{j+1} = k_j - 2$로 쓰면 이계도함수의 항에서 $k_j(k_j - 1)a_j - k(k - 1)a_{j+1}$, 일계도함수의 항에서 $-2(m + 1)k\,a_{j+1}$이 나온다. 그리고
$$
\begin{aligned}
&(n - m)(n + m + 1) - k(k - 1) \\
&\qquad - 2(m + 1)k \\
&\quad = (n - m - k)(n + m + 1 + k) \\
&\quad = (2j + 2)(2n - 2j - 1)
\end{aligned}
$$
이므로 다음을 얻는다.

(가) $k_j(k_j - 1)\,a_j + (2j + 2)(2n - 2j - 1)\,a_{j+1} = 0$이다.

**조화인 동차다항식** $P$를 $C_m$이나 $S_m$이라 하고
$$
\begin{aligned}
G(x) &= \sum_{0 \le j \le (n-m)/2} a_j\lVert x \rVert^{2j}x_3^{k_j}, \\
h &= GP
\end{aligned}
$$
로 두자. $2j + k_j = n - m$이므로 $G \in \operatorname{Hmg}_{n-m}$이고 $h \in \operatorname{Hmg}_n$이다. $h$의 라플라시안을 계산한다. 곱의 법칙과 $\operatorname{lap} P = 0$에서
$$
\begin{aligned}
\operatorname{lap}(GP) &= P\operatorname{lap} G \\
&\quad + 2\langle \operatorname{grad} G, \operatorname{grad} P \rangle
\end{aligned}
$$
이다. 정수 $j \ge 1$에서 $\partial_i\lVert x \rVert^{2j} = 2j\lVert x \rVert^{2j-2}x_i$이므로 $\operatorname{lap}\lVert x \rVert^{2j} = 2j(2j + 1)\lVert x \rVert^{2j-2}$이다. $q = k_j$로 쓰면 곱의 법칙으로
$$
\begin{aligned}
&\operatorname{lap}\bigl(\lVert x \rVert^{2j}x_3^{q}\bigr) \\
&\quad = 2j(2j + 1 + 2q)\lVert x \rVert^{2j-2}x_3^{q} \\
&\qquad + q(q - 1)\lVert x \rVert^{2j}x_3^{q-2}
\end{aligned}
$$
이다. 계수가 $0$인 항은 뺀다($j = 0$이면 첫 항, $q \le 1$이면 둘째 항). 또 $\partial_3P = 0$이고 오일러의 등식(조화인 동차다항식의 (5)의 (ii))으로 $\langle x, \operatorname{grad} P \rangle = mP$이므로
$$
\begin{aligned}
&2\bigl\langle \operatorname{grad}\bigl(\lVert x \rVert^{2j}x_3^{q}\bigr), \operatorname{grad} P \bigr\rangle \\
&\quad = 4jm\lVert x \rVert^{2j-2}x_3^{q}P
\end{aligned}
$$
이다. $2j + 1 + 2q + 2m = 2n - 2j + 1$이므로 $\operatorname{lap} h$는 $P$와
$$
\begin{aligned}
&\sum_j a_j\bigl(2j(2n - 2j + 1)\lVert x \rVert^{2j-2}x_3^{k_j} \\
&\qquad + k_j(k_j - 1)\lVert x \rVert^{2j}x_3^{k_j-2}\bigr)
\end{aligned}
$$
의 곱이다. $j + 1$번째의 첫 항과 $j$번째의 둘째 항은 모두 $\lVert x \rVert^{2j}x_3^{k_{j+1}}$의 배수이고 그 계수의 합은 (가)에 의해 $0$이다. $j$가 가장 크면 $k_j \le 1$이어서 둘째 항이 $0$이고, $j = 0$이면 첫 항이 $0$이다. 그러므로 $\operatorname{lap} h = 0$이고 $h \in \operatorname{Har}_n$이다.

**(1)** $x \in \mathbb{S}^2$이면 $\lVert x \rVert = 1$이므로 $G(x) = \operatorname{Leg}_n^{(m)}(x_3)$이다. 따라서 $\mathsf{Y}_{n,m}$과 $\mathsf{Y}_{n,-m}$은 $h$를 제한한 것이고 $\mathscr{Y}_n$에 든다. $y(t)$의 처음 두 성분으로 만든 복소수는 $\cos t_2(\cos t_1 + i\sin t_1)$이고 셋째 성분은 $\sin t_2$이므로, [[de-moivre-formula|드무아브르 공식]]의 (2)에 의해 나머지 식을 얻는다.

**(2)** 왼쪽을 $I_m$이라 하자. 르장드르 다항식의 (2)에 의해 $I_0 = \frac{2}{2n + 1}$이다. $1 \le m \le n$이라 하자. $(1 - s^2)^m\operatorname{Leg}_n^{(m)}(s)$는 $s = -1$과 $s = 1$에서 $0$이고, 그 도함수는
$$
\begin{aligned}
&(1 - s^2)^{m-1}\bigl((1 - s^2)\operatorname{Leg}_n^{(m+1)}(s) \\
&\qquad - 2ms\operatorname{Leg}_n^{(m)}(s)\bigr)
\end{aligned}
$$
이다. 르장드르 방정식과 생성함수의 (1)의 (iii)을 $m - 1$에서 쓰면 큰 괄호 안은 $-(n - m + 1)(n + m)\operatorname{Leg}_n^{(m-1)}(s)$이다. $\operatorname{Leg}_n^{(m)}$을 $\operatorname{Leg}_n^{(m-1)}$의 도함수로 보고 [[integration-by-parts|부분적분]]의 (1)을 쓰면
$$
I_m = (n + m)(n - m + 1)\,I_{m-1}
$$
이다. 되풀이하면
$$
\begin{aligned}
I_m &= I_0\prod_{k=1}^{m}(n + k)\cdot\prod_{k=1}^{m}(n - k + 1) \\
&= \frac{2}{2n + 1}\cdot\frac{(n + m)!}{n!}\cdot\frac{n!}{(n - m)!}
\end{aligned}
$$
이다.

**(3)** $0 \le m$에서 $\tau_m(t_1) = \cos(mt_1)$, $m \ge 1$에서 $\tau_{-m}(t_1) = \sin(mt_1)$로 두자. 구면 위의 평균과 회전의 (7)과 (1)의 식에서 $4\pi\,\mathsf{m}(\mathsf{Y}_{n,k}\mathsf{Y}_{n,l})$은 $\int_0^{2\pi}\tau_k\tau_l$과 $t_2$에 대한 적분의 곱이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)과 (2)에서
$$
\begin{aligned}
2\cos a\cos b &= \cos(a - b) + \cos(a + b), \\
2\sin a\sin b &= \cos(a - b) - \cos(a + b), \\
2\sin a\cos b &= \sin(a + b) + \sin(a - b)
\end{aligned}
$$
이다. 정수 $p \ne 0$에서 $\int_0^{2\pi}\cos(pt_1)\,dt_1 = \int_0^{2\pi}\sin(pt_1)\,dt_1 = 0$이고, $\sin(0 \cdot t_1) = 0$이다. 따라서 $k \ne l$이면 $\int_0^{2\pi}\tau_k\tau_l = 0$이다($l = -k$이면 셋째 식에서 $a = b$인 경우이다). 그리고 $\int_0^{2\pi}\tau_0^2 = 2\pi$이고, $k \ne 0$이면 $\int_0^{2\pi}\tau_k^2 = \pi$이다.

$|k| = m$이면 $\mathsf{Y}_{n,k}^2$에서 $t_2$에 대한 적분은 $s = \sin t_2$로 치환하여([[change-of-variables|치환적분]]의 (1)) 
$$
\begin{aligned}
&\int_{-\pi/2}^{\pi/2}\operatorname{Leg}_n^{(m)}(\sin t_2)^2(\cos t_2)^{2m}\cos t_2\,dt_2 \\
&\quad = I_m
\end{aligned}
$$
이다. 그러므로 $\mathsf{m}(\mathsf{Y}_{n,0}^2) = \frac{2\pi}{4\pi}I_0 = \frac{1}{2n + 1}$이고, $m \ge 1$이면 $\mathsf{m}(\mathsf{Y}_{n,\pm m}^2) = \frac{\pi}{4\pi}I_m$이다. (2)를 넣으면 (3)이다.

**(4)** (3)에 의해 $\widehat{\mathsf{Y}}_{n,-n}, \dots, \widehat{\mathsf{Y}}_{n,n}$은 $\mathscr{Y}_n$의 길이 $2n + 1$인 정규직교 열이고 $\dim \mathscr{Y}_n = 2n + 1$이므로 정규직교 기저이다([[orthonormal-basis|정규직교 기저]]의 (1)). $n$이 다른 두 열의 항은 구면조화함수와 직교성의 (2)에 의해 직교하므로 이어 붙인 열도 정규직교 열이다([[orthonormal-list|직교하는 열과 정규직교 열]]의 (5)). 그 길이는 $\sum_{n=0}^{N}(2n + 1) = (N + 1)^2$이고 이것은 $\operatorname{Pol}_N(\mathbb{S}^2)$의 차원이므로(구면조화함수와 직교성의 (4)의 (ii)) 정규직교 기저이다.

**(5)** [[addition-theorem-for-spherical-harmonics|구면조화함수의 덧셈 정리]]의 (1)을 (4)의 기저에 쓰고 양쪽을 $2n + 1$로 나눈다. $\mathsf{Y}_{n,0}$의 항의 계수는 $\frac{1}{2n + 1}\cdot(2n + 1) = 1$이고, $\mathsf{Y}_{n,\pm m}$의 항의 계수는 $\frac{1}{2n + 1}\cdot 2(2n + 1)\frac{(n - m)!}{(n + m)!} = 2\frac{(n - m)!}{(n + m)!}$이다.
:::

## 예시와 반례

:::example[1차와 2차의 목록]
$\operatorname{Leg}_1(s) = s$이므로 $\mathsf{Y}_{1,0} = x_3$, $\mathsf{Y}_{1,1} = x_1$, $\mathsf{Y}_{1,-1} = x_2$입니다. $\operatorname{Leg}_2(s) = \frac{1}{2}(3s^2 - 1)$의 도함수는 $3s$와 $3$이므로
$$
\begin{gathered}
\mathsf{Y}_{2,0} = \tfrac{1}{2}(3x_3^2 - 1), \\
\mathsf{Y}_{2,1} = 3x_3x_1, \quad \mathsf{Y}_{2,-1} = 3x_3x_2, \\
\mathsf{Y}_{2,2} = 3(x_1^2 - x_2^2), \quad \mathsf{Y}_{2,-2} = 6x_1x_2
\end{gathered}
$$
입니다. $x_1^2x_3^2$의 평균이 $\frac{1}{15}$이므로 $\mathsf{Y}_{2,1}^2$의 평균은 $\frac{9}{15} = \frac{3}{5}$입니다. (3)의 식은 $\frac{1}{10}\cdot\frac{3!}{1!} = \frac{3}{5}$으로 같습니다.
:::

:::example[경도에 가장 빨리 진동하는 것]
$m = n$이면 $\operatorname{Leg}_n^{(n)}$은 상수함수이고 그 값은 최고차계수에 $n!$을 곱한 $\frac{(2n)!}{2^nn!}$입니다. 따라서 $\mathsf{Y}_{n,n}(y(t))$는 $(\cos t_2)^n\cos(nt_1)$의 상수배입니다. $n$이 크면 $(\cos t_2)^n$은 적도에서 떨어진 곳에서 작으므로 이 함수의 값은 적도 둘레에 모여 있습니다.
:::

:::counterexample[도함수만으로는 구면조화함수가 아니다]
평면의 다항식을 곱하는 것을 빼면 결론이 깨집니다. $n = 3$, $m = 1$이면 $\operatorname{Leg}_3'(x_3) = \frac{1}{2}(15x_3^2 - 3)$입니다. 이 함수의 평균은 $\frac{1}{2}(5 - 3) = 1$이므로 [[orthogonality-of-spherical-harmonics|구면조화함수와 직교성]]의 (2)에 의해 $n \ge 1$인 어느 $\mathscr{Y}_n$에도 들지 않습니다. $x_1$을 곱한 $\mathsf{Y}_{3,1}$은 $\mathscr{Y}_3$의 원소입니다.
:::

## 확인 질문

:::check[극에서 0 이 아닌 것은 어느 것인가?]
$e_3$과 $-e_3$에서는 $x_1 + ix_2 = 0$이므로 $m \ge 1$이면 $\mathsf{Y}_{n,\pm m}$의 값이 $0$입니다. $\mathsf{Y}_{n,0}$의 값은 $\operatorname{Leg}_n(1) = 1$과 $\operatorname{Leg}_n(-1) = (-1)^n$입니다. 그러므로 $2n + 1$개 가운데 극에서 $0$이 아닌 것은 $\mathsf{Y}_{n,0}$ 하나입니다.
:::

:::check[1차의 덧셈 정리를 명시적 꼴로 쓰면 무엇인가?]
$n = 1$이면 (5)의 합에는 $m = 1$만 있고 계수는 $2\cdot\frac{0!}{2!} = 1$입니다. 그래서 오른쪽은 $x_3w_3 + x_1w_1 + x_2w_2$이고, 이것은 $\operatorname{Leg}_1(\langle x, w \rangle) = \langle x, w \rangle$입니다.
:::
