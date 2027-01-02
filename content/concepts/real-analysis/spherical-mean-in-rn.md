---
title: ℝⁿ 의 구면 위의 평균
title_en: Mean over the Sphere in ℝⁿ
aliases: [구면 평균, 구면 평균의 회전불변, 하강법의 공식, 그래프 공식, 띠 함수의 평균, n차원 구면 평균, spherical mean, mean over the unit sphere, method of descent, zonal function, Funk–Hecke constant]
kind: definition
field: real-analysis
msc: ["26B15", "28A75", "35A08"]
level: grad
summary: "ℝⁿ 의 단위구면 위의 연속함수를 방향만으로 정해지는 함수로 공 안에 늘이고, 그것을 공 위에서 평균한 것을 구면 위의 평균으로 정한다. 면적분이나 좌표를 쓰지 않고도 회전에 대한 불변, 매개변수에 대한 미분, 공의 그림자 위의 적분으로 고쳐 쓰는 공식, 한 방향만 보는 함수의 평균이 나온다. 1, 2, 3차원에서는 이미 아는 평균과 같다."
requires: [integral-on-an-open-set, parameter-integrals-over-open-sets, change-of-variables-on-open-sets, iterated-integrals-on-open-sets, volume-of-the-n-ball, integral-in-spherical-coordinates, spherical-mean-and-rotations, mean-value-property-in-r3, integral-over-a-jordan-measurable-set, norm-in-inner-product-space, standard-inner-product, euclidean-metric-on-rn, metric-space, max-metric-and-product-topology, open-ball, continuity-of-maps-into-rn, compact-space, heine-borel-in-rn, product-of-compact-spaces, closed-interval-is-compact, extreme-value-theorem-for-compact-spaces, continuous-on-compact-is-uniformly-continuous, rn-identifications-and-concatenation, orthogonal-matrix, orthonormal-basis-exists, continuously-differentiable-rules, chain-rule-for-total-derivative, determinant-of-product, determinant-of-triangular-matrix, interval, continuously-differentiable, partial-differential-equation, fundamental-theorem-of-calculus-second-form, derivative-and-monotonicity, real-power, finite-sum-of-reals]
sources:
  - ref: dionne-partial-differential-equations
    loc: "Laplace Equation 장, Harmonic Functions 절, laplace.tex:121–135; Wave Equation in ℝⁿ 장, Higher Odd Dimensional Spaces 소절, wave_equ_Rn.tex:468–536; Even Dimensional Space 소절, wave_equ_Rn.tex:1006–1039"
    checked: original
    note: "출처는 구면 평균을 구면 위의 면적분을 단위구면의 넓이로 나눈 것으로 정하고, 반지름에 대하여 짝함수라는 것, h 와 같은 차수만큼 연속미분가능하다는 것, 반지름이 0 이면 h 의 값이라는 것을 적는다. n = 2 와 n = 3 에서 각으로 적은 식(494–514행)은 이 항목의 (4)에 해당한다. 그 뒤의 Remark(524–536행)는 구면 평균을 직교군 O(n)의 하르 측도에 대한 적분으로도 적는데, 이 항목에서는 평균이 직교행렬로 변하지 않는다는 (3)이 여기에 해당한다. 이 항목은 면적분 대신 공 위의 적분으로 정하고 그것들을 증명한다. Even Dimensional Space 소절은 짝수 차원의 파동방정식을 풀면서, 마지막 좌표에 따르지 않는 함수의 구면 적분을 위아래 반구의 그래프 매개변수로 원판 위의 적분으로 바꾼다. 이 항목의 (6)의 하강법의 식이 그것이고, 증명은 면적분의 매개변수 대신 공 위의 변수 바꾸기로 한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 열린 공 $B(p, r)$와 닫힌 공 $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]], $\kappa_n = \operatorname{vol}(C(0, 1))$은 [[volume-of-the-n-ball|n차원 공의 부피]], 절대적분가능과 $\int_U f$는 [[integral-on-an-open-set|열린집합 위의 적분]], 이어 붙인 벡터 $z \frown t$는 [[rn-identifications-and-concatenation|벡터 이어 붙이기]]의 (4)의 것이다. $z \in \mathbb{R}^{n-1}$과 실수 $t$에 대하여 $z \frown te_1$을 $z \frown t$로 줄여 쓴다.
$$
\begin{gathered}
\mathbb{S}^{n-1} = \{\omega \in \mathbb{R}^n : \lVert \omega \rVert = 1\}, \\
B_* = B(0, 1) - \{0\}
\end{gathered}
$$
로 쓴다. $\mathbb{S}^{n-1}$은 콤팩트이다. $n = 1$이면 $\mathbb{S}^0 = \{e_1, -e_1\}$이다. $\mathbb{S}^{n-1}$ 위의 연속인 실숫값 함수 전체의 벡터공간을 $C(\mathbb{S}^{n-1}, \mathbb{R})$로 쓴다.

**구면 위의 평균.** $f \in C(\mathbb{S}^{n-1}, \mathbb{R})$에 대하여 $x \in \mathbb{R}^n - \{0\}$에서의 값이 $f(x/\lVert x \rVert)$인 함수를 $\tilde{f}$로 쓴다. $\tilde{f}$는 연속이고 유계이며 $B_*$에서 절대적분가능하다.
$$
\mathsf{m}(f) = \frac{1}{\kappa_n}\int_{B_*} f\Bigl(\frac{x}{\lVert x \rVert}\Bigr)\,dx
$$
로 정하고 $f$의 **구면 위의 평균**(mean over the sphere)이라 한다. $\omega$에서의 값이 식 $f(\omega)$로 적힌 함수의 평균은 $\mathsf{m}(f(\omega))$로도 쓴다.

**구면 평균.** $S \subseteq \mathbb{R}^n$이고 $u : S \to \mathbb{R}$가 연속이며 $p \in \mathbb{R}^n$, $r \ge 0$이고 $\lVert x - p \rVert = r$인 모든 $x$가 $S$에 든다고 하자.
$$
M_{u,p}(r) = \mathsf{m}\bigl(u(p + r\omega)\bigr)
$$
로 정하고 $u$의 **구면 평균**(spherical mean)이라 한다. $\mathbb{R}^k$ 값 함수의 $\mathsf{m}$과 구면 평균은 성분마다 정한다.

다음이 성립한다. 아래에서 $f, g \in C(\mathbb{S}^{n-1}, \mathbb{R})$이다.

1. (선형성과 크기)
   - (i) $\mathsf{m} : C(\mathbb{S}^{n-1}, \mathbb{R}) \to \mathbb{R}$는 선형이고, 값이 $1$인 상수함수의 평균은 $1$이다.
   - (ii) 모든 $\omega$에서 $f(\omega) \le g(\omega)$이면 $\mathsf{m}(f) \le \mathsf{m}(g)$이다. 모든 $\omega$에서 $|f(\omega)| \le c$이면 $|\mathsf{m}(f)| \le c$이다.
   - (iii) $C(\mathbb{S}^{n-1}, \mathbb{R})$의 열 $(f_i)$가 $f$로 고르게 수렴하면 $\mathsf{m}(f_i)$는 $\mathsf{m}(f)$로 수렴한다.
2. (양의 정부호) 모든 $\omega$에서 $f(\omega) \ge 0$이고 $\mathsf{m}(f) = 0$이면 $f = 0$이다.
3. (회전불변) $A$가 $n \times n$ [[orthogonal-matrix|직교행렬]]이면 $\mathsf{m}(f(A\omega)) = \mathsf{m}(f)$이다. 특히 다음이 성립한다.
   - (i) 모든 $\omega$에서 $f(-\omega) = -f(\omega)$이면 $\mathsf{m}(f) = 0$이다. 따라서 $\mathsf{m}(\omega_i) = 0$이다.
   - (ii) $i \ne j$이면 $\mathsf{m}(\omega_i\omega_j) = 0$이고, $\mathsf{m}(\omega_i^2) = \dfrac{1}{n}$이다.
4. (낮은 차원)
   - (i) $n = 1$이면 $\mathsf{m}(f) = \frac{1}{2}\bigl(f(e_1) + f(-e_1)\bigr)$이다.
   - (ii) $n = 2$이면
     $$
     \begin{aligned}
     &\mathsf{m}(f) \\
     &= \frac{1}{2\pi}\int_0^{2\pi} f(\cos\theta, \sin\theta)\,d\theta
     \end{aligned}
     $$
     이다.
   - (iii) $n = 3$이면 $\mathsf{m}$은 [[spherical-mean-and-rotations|구면 위의 평균과 회전]]의 $\mathsf{m}$과 같다. $S$가 열린집합이고 $R > 0$이며 $C(p, R) \subseteq S$이면 $0 \le r \le R$에서 $M_{u,p}(r)$는 [[mean-value-property-in-r3|ℝ³ 의 평균값 성질]]의 구면 평균과 같다.
5. (매개변수)
   - (i) $(X, d)$가 [[metric-space|거리공간]]이고 $F : X \times \mathbb{S}^{n-1} \to \mathbb{R}$가 (최대 거리에 대하여) 연속이면, $x$에서의 값이 $\mathsf{m}(F(x, \cdot))$인 함수 $X \to \mathbb{R}$는 연속이다.
   - (ii) $G$가 $\mathbb{R}^k$의 열린집합이고 $F : G \times \mathbb{S}^{n-1} \to \mathbb{R}$가 연속이며, 모든 $(x, \omega)$에서 $F(\cdot, \omega)$의 $i$번째 편도함수 $\partial_iF(x, \omega)$가 있고 $\partial_iF$가 $G \times \mathbb{S}^{n-1}$에서 연속이면, $x$에서의 값이 $\mathsf{m}(F(x, \cdot))$인 함수의 $i$번째 편도함수가 $G$의 모든 점에서 있고 그 값은 $\mathsf{m}(\partial_iF(x, \cdot))$이며 연속이다. $G$ 대신 [[interval|구간]] $I$이고 $F(\cdot, \omega)$의 도함수가 $I \times \mathbb{S}^{n-1}$에서 연속이면, 그 함수는 $I$에서 [[continuously-differentiable|연속미분가능]]하고 도함수의 값은 $F(\cdot, \omega)$의 도함수의 평균이다.
   - (iii) $\mathcal{A}$가 [[partial-differential-equation|편도함수의 목록]]이고, 모든 $\alpha \in \mathcal{A}$에서 $(x, \omega)$에서의 값이 $\partial_\alpha(F(\cdot, \omega))(x)$인 함수 $F_\alpha$가 $G \times \mathbb{S}^{n-1}$에서 있고 연속이면, $H(x) = \mathsf{m}(F(x, \cdot))$는 $G$에서 $\mathcal{A}$의 편도함수를 연속으로 갖고 $\partial_\alpha H(x) = \mathsf{m}(F_\alpha(x, \cdot))$이다. $\mathcal{A} = \mathcal{A}^{\le r}$이면 $H$는 $r$번 연속미분가능하다.
   - (iv) $u : S \to \mathbb{R}$가 연속이고 $P$가 모든 $\omega \in \mathbb{S}^{n-1}$에서 $x + r\omega \in S$인 $(x, r) \in \mathbb{R}^n \times \mathbb{R}$ 전체의 집합이면, $(x, r)$에서의 값이 $\mathsf{m}(u(x + r\omega))$인 함수 $P \to \mathbb{R}$는 연속이고 $r$에 대하여 짝함수이다. 특히 $M_{u,p}(r)$는 정해지는 $r$ 전체의 집합에서 $r$의 연속함수이고, $p \in S$이면 $M_{u,p}(0) = u(p)$이다.
6. (그래프 공식) $n \ge 2$이고 $D$가 $\mathbb{R}^{n-1}$의 열린 공 $B(0, 1)$이라 하자. $z \in D$에 대하여 $s(z) = \sqrt{1 - \lVert z \rVert^2}$, $f_{+}(z) = f(z \frown s(z))$, $f_{-}(z) = f(z \frown (-s(z)))$로 쓰면 아래의 적분은 절대적분가능한 함수의 적분이고
   $$
   \begin{aligned}
   &\mathsf{m}(f) \\
   &\quad = \frac{1}{n\kappa_n}\int_D \frac{f_{+}(z) + f_{-}(z)}{s(z)}\,dz
   \end{aligned}
   $$
   이다. 특히 $\int_D s(z)^{-1}\,dz = \frac{1}{2}n\kappa_n$이다. (**하강법**) $h$가 $\mathbb{R}^{n-1}$의 닫힌 공 $C(0, 1)$에서 연속이고 모든 $z \frown t \in \mathbb{S}^{n-1}$에서 $f(z \frown t) = h(z)$이면
   $$
   \mathsf{m}(f) = \frac{2}{n\kappa_n}\int_D \frac{h(z)}{\sqrt{1 - \lVert z \rVert^2}}\,dz
   $$
   이다. $n = 3$이면 적분 앞의 상수는 $\dfrac{1}{2\pi}$이다.
7. (띠 함수) $n \ge 2$이고 $\varphi : [-1, 1] \to \mathbb{R}$가 연속이며 $e \in \mathbb{S}^{n-1}$이라 하자. $s$에서의 값이 $\varphi(s)(1 - s^2)^{(n-3)/2}$인 함수는 $(-1, 1)$에서 절대적분가능하고
   $$
   \begin{aligned}
   &\mathsf{m}\bigl(\varphi(\langle \omega, e \rangle)\bigr) \\
   &\ = c_n\int_{-1}^{1} \varphi(s)(1 - s^2)^{(n-3)/2}\,ds, \\
   &c_n = \frac{(n - 1)\kappa_{n-1}}{n\kappa_n}
   \end{aligned}
   $$
   이다. $c_2 = \frac{1}{\pi}$, $c_3 = \frac{1}{2}$, $c_4 = \frac{2}{\pi}$이다.
8. (적분과 평균의 순서) $a < b$이고 $F : [a, b] \times \mathbb{S}^{n-1} \to \mathbb{R}$가 연속이면, $\omega$에서의 값이 $\int_a^b F(t, \omega)\,dt$인 함수는 $C(\mathbb{S}^{n-1}, \mathbb{R})$의 원소이고
   $$
   \begin{aligned}
   &\mathsf{m}\Bigl(\int_a^b F(t, \omega)\,dt\Bigr) \\
   &\quad = \int_a^b \mathsf{m}(F(t, \cdot))\,dt
   \end{aligned}
   $$
   이다.
:::

:::english
Let $n$ be a natural number, and give $\mathbb{R}^n$ the standard inner product $\langle \cdot, \cdot \rangle$, its norm $\lVert \cdot \rVert$ and the Euclidean metric. Open balls $B(p, r)$, closed balls $C(p, r)$, the volume $\kappa_n = \operatorname{vol}(C(0, 1))$, absolute integrability, $\int_U f$ and concatenated vectors $z \frown t$ are as in the corresponding entries. For $z \in \mathbb{R}^{n-1}$ and a real number $t$ we abbreviate $z \frown te_1$ to $z \frown t$. Write
$$
\begin{gathered}
\mathbb{S}^{n-1} = \{\omega \in \mathbb{R}^n : \lVert \omega \rVert = 1\}, \\
B_* = B(0, 1) - \{0\}.
\end{gathered}
$$
The set $\mathbb{S}^{n-1}$ is compact, and $\mathbb{S}^0 = \{e_1, -e_1\}$. Let $C(\mathbb{S}^{n-1}, \mathbb{R})$ be the vector space of continuous real-valued functions on $\mathbb{S}^{n-1}$.

**Mean over the sphere.** For $f \in C(\mathbb{S}^{n-1}, \mathbb{R})$ let $\tilde{f}$ be the function with value $f(x/\lVert x \rVert)$ at $x \in \mathbb{R}^n - \{0\}$. It is continuous and bounded, and absolutely integrable on $B_*$. We put
$$
\mathsf{m}(f) = \frac{1}{\kappa_n}\int_{B_*} f\Bigl(\frac{x}{\lVert x \rVert}\Bigr)\,dx
$$
and call it the **mean over the sphere** of $f$. We also write $\mathsf{m}(f(\omega))$.

**Spherical mean.** Let $S \subseteq \mathbb{R}^n$, let $u : S \to \mathbb{R}$ be continuous, $p \in \mathbb{R}^n$, $r \ge 0$, and suppose that every $x$ with $\lVert x - p \rVert = r$ lies in $S$. We put
$$
M_{u,p}(r) = \mathsf{m}\bigl(u(p + r\omega)\bigr)
$$
and call it the **spherical mean** of $u$. For functions with values in $\mathbb{R}^k$ both notions are defined componentwise.

The following hold, where $f, g \in C(\mathbb{S}^{n-1}, \mathbb{R})$.

1. (Linearity and size)
   - (i) $\mathsf{m} : C(\mathbb{S}^{n-1}, \mathbb{R}) \to \mathbb{R}$ is linear, and the constant function $1$ has mean $1$.
   - (ii) If $f \le g$, then $\mathsf{m}(f) \le \mathsf{m}(g)$. If $|f(\omega)| \le c$ for all $\omega$, then $|\mathsf{m}(f)| \le c$.
   - (iii) If a sequence $(f_i)$ in $C(\mathbb{S}^{n-1}, \mathbb{R})$ converges uniformly to $f$, then $\mathsf{m}(f_i)$ converges to $\mathsf{m}(f)$.
2. (Positive definiteness) If $f \ge 0$ and $\mathsf{m}(f) = 0$, then $f = 0$.
3. (Rotation invariance) If $A$ is an $n \times n$ orthogonal matrix, then $\mathsf{m}(f(A\omega)) = \mathsf{m}(f)$. In particular:
   - (i) If $f(-\omega) = -f(\omega)$ for all $\omega$, then $\mathsf{m}(f) = 0$. Hence $\mathsf{m}(\omega_i) = 0$.
   - (ii) $\mathsf{m}(\omega_i\omega_j) = 0$ for $i \ne j$, and $\mathsf{m}(\omega_i^2) = \dfrac{1}{n}$.
4. (Low dimensions)
   - (i) If $n = 1$, then $\mathsf{m}(f) = \frac{1}{2}\bigl(f(e_1) + f(-e_1)\bigr)$.
   - (ii) If $n = 2$, then
     $$
     \begin{aligned}
     &\mathsf{m}(f) \\
     &= \frac{1}{2\pi}\int_0^{2\pi} f(\cos\theta, \sin\theta)\,d\theta.
     \end{aligned}
     $$
   - (iii) If $n = 3$, then $\mathsf{m}$ agrees with the $\mathsf{m}$ of the entry on the mean over the sphere and rotations in $\mathbb{R}^3$; if $S$ is open, $R > 0$ and $C(p, R) \subseteq S$, then for $0 \le r \le R$ the number $M_{u,p}(r)$ agrees with the spherical mean of the entry on the mean value property in $\mathbb{R}^3$.
5. (Parameters)
   - (i) If $(X, d)$ is a metric space and $F : X \times \mathbb{S}^{n-1} \to \mathbb{R}$ is continuous (for the max metric), then the function $X \to \mathbb{R}$ with value $\mathsf{m}(F(x, \cdot))$ at $x$ is continuous.
   - (ii) Let $G$ be an open subset of $\mathbb{R}^k$ and $F : G \times \mathbb{S}^{n-1} \to \mathbb{R}$ continuous. If the $i$-th partial derivative $\partial_iF(x, \omega)$ of $F(\cdot, \omega)$ exists for all $(x, \omega)$ and $\partial_iF$ is continuous on $G \times \mathbb{S}^{n-1}$, then the $i$-th partial derivative of the function with value $\mathsf{m}(F(x, \cdot))$ at $x$ exists at every point of $G$, equals $\mathsf{m}(\partial_iF(x, \cdot))$, and is continuous. If $G$ is replaced by an interval $I$ and the derivative of $F(\cdot, \omega)$ is continuous on $I \times \mathbb{S}^{n-1}$, then that function is continuously differentiable on $I$, and its derivative is the mean of the derivative of $F(\cdot, \omega)$.
   - (iii) Let $\mathcal{A}$ be a list of partial derivatives, and suppose that for every $\alpha \in \mathcal{A}$ the function $F_\alpha$ with value $\partial_\alpha(F(\cdot, \omega))(x)$ at $(x, \omega)$ exists and is continuous on $G \times \mathbb{S}^{n-1}$. Then $H(x) = \mathsf{m}(F(x, \cdot))$ has the partial derivatives in $\mathcal{A}$ continuously on $G$, and $\partial_\alpha H(x) = \mathsf{m}(F_\alpha(x, \cdot))$. If $\mathcal{A} = \mathcal{A}^{\le r}$, then $H$ is $r$ times continuously differentiable.
   - (iv) Let $u : S \to \mathbb{R}$ be continuous and let $P$ be the set of all $(x, r) \in \mathbb{R}^n \times \mathbb{R}$ with $x + r\omega \in S$ for all $\omega \in \mathbb{S}^{n-1}$. The function $P \to \mathbb{R}$ with value $\mathsf{m}(u(x + r\omega))$ at $(x, r)$ is continuous and even in $r$. In particular, $M_{u,p}(r)$ is a continuous function of $r$ on the set of those $r$ for which it is defined, and $M_{u,p}(0) = u(p)$ if $p \in S$.
6. (Graph formula) Let $n \ge 2$ and let $D$ be the open ball $B(0, 1)$ of $\mathbb{R}^{n-1}$. For $z \in D$ write $s(z) = \sqrt{1 - \lVert z \rVert^2}$, $f_{+}(z) = f(z \frown s(z))$ and $f_{-}(z) = f(z \frown (-s(z)))$. Then the integrand below is absolutely integrable and
   $$
   \begin{aligned}
   &\mathsf{m}(f) \\
   &\quad = \frac{1}{n\kappa_n}\int_D \frac{f_{+}(z) + f_{-}(z)}{s(z)}\,dz.
   \end{aligned}
   $$
   In particular $\int_D s(z)^{-1}\,dz = \frac{1}{2}n\kappa_n$. (**Method of descent**) If $h$ is continuous on the closed ball $C(0, 1)$ of $\mathbb{R}^{n-1}$ and $f(z \frown t) = h(z)$ for all $z \frown t \in \mathbb{S}^{n-1}$, then
   $$
   \mathsf{m}(f) = \frac{2}{n\kappa_n}\int_D \frac{h(z)}{\sqrt{1 - \lVert z \rVert^2}}\,dz.
   $$
   For $n = 3$ the constant in front of the integral is $\dfrac{1}{2\pi}$.
7. (Zonal functions) Let $n \ge 2$, let $\varphi : [-1, 1] \to \mathbb{R}$ be continuous and $e \in \mathbb{S}^{n-1}$. The function with value $\varphi(s)(1 - s^2)^{(n-3)/2}$ at $s$ is absolutely integrable on $(-1, 1)$, and
   $$
   \begin{aligned}
   &\mathsf{m}\bigl(\varphi(\langle \omega, e \rangle)\bigr) \\
   &\ = c_n\int_{-1}^{1} \varphi(s)(1 - s^2)^{(n-3)/2}\,ds, \\
   &c_n = \frac{(n - 1)\kappa_{n-1}}{n\kappa_n}.
   \end{aligned}
   $$
   Here $c_2 = \frac{1}{\pi}$, $c_3 = \frac{1}{2}$ and $c_4 = \frac{2}{\pi}$.
8. (Order of integral and mean) If $a < b$ and $F : [a, b] \times \mathbb{S}^{n-1} \to \mathbb{R}$ is continuous, then the function with value $\int_a^b F(t, \omega)\,dt$ at $\omega$ belongs to $C(\mathbb{S}^{n-1}, \mathbb{R})$, and
   $$
   \begin{aligned}
   &\mathsf{m}\Bigl(\int_a^b F(t, \omega)\,dt\Bigr) \\
   &\quad = \int_a^b \mathsf{m}(F(t, \cdot))\,dt.
   \end{aligned}
   $$
:::

## 직관

구면 위의 평균은 보통 넓이로 나눈 면적분입니다. 그런데 $n$차원에서 면적분을 정하려면 매개변수나 다양체의 부피형식이 필요합니다. 여기서는 다른 길로 갑니다. 구면 위의 함수를 반지름 방향으로는 상수가 되게 공 안에 늘이면, 각 방향은 꼭짓점이 중심인 얇은 원뿔이 됩니다. 공을 이 원뿔들로 나누면 원뿔의 부피는 그 방향의 넓이에 비례합니다. 그래서 공 위의 평균이 곧 구면 위의 평균입니다.

이렇게 정하면 얻는 것이 많습니다. 회전은 공을 공으로 옮기고 부피를 바꾸지 않으므로 평균은 회전불변입니다. 매개변수에 대한 미분은 열린집합 위의 적분에 대한 정리를 그대로 씁니다. 구면의 좌표를 잡을 일이 없습니다.

(6)은 구면을 적도면에 비춘 그림자 위에서 평균을 계산합니다. 구면의 넓이는 그림자의 넓이보다 큽니다. 높이가 $s$인 곳에서 구면의 법선과 세로축이 이루는 각의 코사인이 $s$이므로, 그림자의 넓이 $dz$에 구면의 넓이 $dz/s$가 놓입니다. 그래서 $1/s$이 나옵니다. 마지막 좌표에 따르지 않는 함수라면 $n$차원 구면의 평균이 $n - 1$차원 공 위의 적분이 됩니다. 3차원 파동의 공식에서 2차원 파동의 공식을 끌어내는 하강법이 이것입니다.

(7)은 한 방향의 좌표 $s$가 어떻게 퍼져 있는지를 말합니다. $s$의 밀도는 $(1 - s^2)^{(n-3)/2}$에 비례합니다. $n = 3$에서는 고르고, $n = 2$에서는 양 끝에 몰리고, $n$이 크면 $0$ 가까이에 몰립니다.

## 증명

:::idea
(1)–(3)은 공 위의 적분의 성질을 옮긴 것이고, (5)는 [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 결과입니다. (6)은 위쪽 반공을 그림자의 점 $z$와 반지름 $r$로 매개하는 변수 바꾸기이고, (7)은 (6)을 쓴 뒤 $z$의 첫 좌표를 따로 떼는 변수 바꾸기를 한 번 더 한 것입니다.
:::

:::hint
$\tilde{f}(\omega/2) = f(\omega)$입니다. (2)는 공 위의 적분이 $0$인 연속함수의 성질로 바로 나옵니다.
:::

:::hint
(6)에서는 $(z, r)$를 $rz \frown rs(z)$로 보내세요. $(z, r)$를 먼저 $rz \frown r$로 보내고 다음에 마지막 좌표만 고치면, 두 야코비 행렬이 모두 삼각행렬입니다.
:::

:::hint
(7)의 상수는 직접 나옵니다. (6)의 $\int_D s(z)^{-1}\,dz = \frac{1}{2}n\kappa_n$을 한 차원 낮은 곳에서 쓰세요.
:::

:::proof
[[integral-on-an-open-set|열린집합 위의 적분]]을 "적분", [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]를 "변수", [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]을 "반복", [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]을 "매개"로 줄여 쓴다.

**정의가 뜻을 갖는 것.** $\mathbb{S}^{n-1}$은 닫혀 있고 유계이므로 [[heine-borel-in-rn|하이네–보렐 정리]]의 (3)에 의해 콤팩트이고, $f$는 그 (4)에 의해 유계이다. $x$를 $x/\lVert x \rVert$로 보내는 사상은 $\mathbb{R}^n - \{0\}$에서 연속이므로([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3)) $\tilde{f}$는 연속이고 유계이다. [[volume-of-the-n-ball|n차원 공의 부피]]의 (1)에 의해 $B(0, 1)$은 조르당 가측이고 부피가 $\kappa_n$이므로, 적분 (8)의 (i)과 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (4)에 의해 $\int_{B(0,1)} 1 = \kappa_n$이고, 적분 (6)의 (i), (ii)에 의해
$$
\int_{B_*} 1 = \kappa_n
$$
이다. 적분 (4)의 (iii)에 의해 유계인 연속함수 $\tilde{f}$는 $B_*$에서 절대적분가능하다.

**1의 증명.** $f$에서 $\tilde{f}$로 가는 대응은 선형이고 순서를 지키므로 (i)과 (ii)의 앞 문장은 적분 (4)의 (ii)와 위의 식에서 나온다. $|f| \le c$이면 $-c \le f \le c$이므로 $|\mathsf{m}(f)| \le c$이다. (iii): 모든 $\omega$에서 $|f_i(\omega) - f(\omega)| \le \varepsilon$이면 $|\mathsf{m}(f_i) - \mathsf{m}(f)| = |\mathsf{m}(f_i - f)| \le \varepsilon$이다.

**2의 증명.** $\tilde{f} \ge 0$이고 $\int_{B_*} \tilde{f} = 0$이다. $\tilde{f}$는 연속이므로 적분 (7)의 (i)에 의해 $B_*$의 모든 점에서 $0$이다. $\omega \in \mathbb{S}^{n-1}$이면 $\omega/2 \in B_*$이고 $f(\omega) = \tilde{f}(\omega/2) = 0$이다.

**3의 증명.** $A$가 직교행렬이면 [[orthogonal-matrix|직교행렬]]의 (2)에 의해 $A$는 가역이고 $\lVert Ax \rVert = \lVert x \rVert$이므로, $x$를 $Ax$로 보내는 사상은 $B_*$를 $B_*$ 위로 보낸다. $\omega$에서의 값이 $f(A\omega)$인 함수를 늘인 함수의 $x$에서의 값은 $f(Ax/\lVert x \rVert) = \tilde{f}(Ax)$이다. 직교행렬의 (5)에 의해 $|\det A| = 1$이므로 변수 (3), (5)에 의해 $\int_{B_*} \tilde{f}(Ax)\,dx = \int_{B_*} \tilde{f}$이다.

(i): $-I_n$은 직교행렬이므로 $\mathsf{m}(f) = \mathsf{m}(f(-\omega)) = -\mathsf{m}(f)$이다.

(ii): $i \ne j$라 하자. $i$번째 대각성분만 $-1$이고 나머지 대각성분이 $1$인 대각행렬은 직교행렬이고 $\omega_i\omega_j$의 부호를 바꾸므로 $\mathsf{m}(\omega_i\omega_j) = 0$이다. $i$번째 좌표와 $j$번째 좌표를 맞바꾸는 행렬도 열이 표준기저의 순서를 바꾼 것이어서 직교행렬이므로 $\mathsf{m}(\omega_i^2) = \mathsf{m}(\omega_j^2)$이다. $\sum_{i=1}^{n} \omega_i^2 = 1$이므로 이 $n$개의 같은 수의 합은 $1$이고, 각각 $\frac{1}{n}$이다.

**4의 증명.** (i): $n = 1$이면 $B_*$는 서로소인 두 열린집합 $\{te_1 : 0 < t < 1\}$과 $\{te_1 : -1 < t < 0\}$의 합집합이고, $\tilde{f}$는 앞에서 $f(e_1)$, 뒤에서 $f(-e_1)$이다. 두 집합의 부피가 $1$이고 $\kappa_1 = 2$이므로 적분 (5)의 (iii)에서 나온다.

(ii)와 (iii)의 준비로, $i \in \mathbb{N}$에 대하여 $a_i = \frac{1}{i + 2}$, $b_i = 1 - \frac{1}{i + 2}$, $K_i = \{x \in \mathbb{R}^n : a_i \le \lVert x \rVert \le b_i\}$로 둔다. $n \in \{2, 3\}$이면 [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (1), (4)에 의해 $K_i$는 콤팩트이고 조르당 가측이다. $K_i \subseteq K_{i+1}$이고, $B_*$에 포함되는 공집합이 아닌 콤팩트 집합에서 $\lVert x \rVert$는 양의 최솟값과 $1$보다 작은 최댓값을 가지므로 그 집합은 어떤 $K_i$에 포함된다. 따라서 $(K_i)$는 $B_*$의 소진열이고, 적분 (3)의 (ii)에 의해 $\int_{K_i} \tilde{f}$는 $\int_{B_*} \tilde{f} = \kappa_n\mathsf{m}(f)$로 수렴한다.

(ii): $T = \int_0^{2\pi} f(\cos\theta, \sin\theta)\,d\theta$라 하자. $\rho > 0$이면 $\tilde{f}(\rho(\cos\theta, \sin\theta)) = f(\cos\theta, \sin\theta)$이므로 그 항목의 (4)에 의해 $\int_{K_i} \tilde{f} = T\int_{a_i}^{b_i} \rho\,d\rho = \frac{1}{2}T(b_i^2 - a_i^2)$이고, 이것은 $\frac{1}{2}T$로 수렴한다. $\kappa_2 = \pi$이므로 $\mathsf{m}(f) = \frac{1}{2\pi}T$이다.

(iii): [[spherical-mean-and-rotations|구면 위의 평균과 회전]]의 평균을 이 증명에서만 $\mathsf{m}_3(f)$로 쓴다. 그 정의에 의해, 그 항목의 (1)의 $h(\rho)$는 모든 $\rho > 0$에서 $4\pi\,\mathsf{m}_3(f)$이다. 따라서 $\int_{K_i} \tilde{f} = 4\pi\,\mathsf{m}_3(f)\int_{a_i}^{b_i} \rho^2\,d\rho$는 $\frac{4\pi}{3}\mathsf{m}_3(f)$로 수렴한다. $\kappa_3 = \frac{4\pi}{3}$이므로(n차원 공의 부피의 (3)) $\mathsf{m}(f) = \mathsf{m}_3(f)$이다. [[mean-value-property-in-r3|ℝ³ 의 평균값 성질]]의 구면 평균은 정의에 의해 $\omega$에서의 값이 $u(p + r\omega)$인 함수의 $\mathsf{m}_3$이므로 둘째 말도 성립한다.

**5의 증명.** 매개의 $U$를 $B_*$, $w$를 값이 $\kappa_n^{-1}$인 상수함수로 잡고, $(x, y) \in X \times B_*$에서 $k(x, y) = F(x, y/\lVert y \rVert)$로 둔다. $F$가 연속이면 $k$는 연속이고, $\int_{B_*} k_xw = \mathsf{m}(F(x, \cdot))$이다.

$F$가 연속이면 $kw$는 국소적으로 지배됨을 보인다. $p \in X$라 하고 $\beta = 1 + \max_\omega |F(p, \omega)|$로 둔다. $\mathbb{R}^n$의 열린집합 $V$ 가운데, 양수 $\rho_V$가 있어 $d(x, p) < \rho_V$이고 $\omega \in V \cap \mathbb{S}^{n-1}$이면 $|F(x, \omega)| < \beta$인 것 전체의 집합족은, $F$가 $(p, \omega_0)$에서 연속이므로 $\mathbb{S}^{n-1}$의 모든 점 $\omega_0$을 덮는다. [[compact-space|콤팩트 공간]]의 (3)에 의해 그 가운데 유한 개가 $\mathbb{S}^{n-1}$을 덮는다. 그것들의 $\rho_V$ 가운데 가장 작은 것을 $\rho$라 하면 $d(x, p) < \rho$일 때 $B_*$의 모든 점에서 $|k_xw| \le \beta/\kappa_n$이고, 상수함수 $\beta/\kappa_n$의 $B_*$ 위의 적분은 $\beta$이다.

(i)은 매개 (1)이다. (ii)와 (iii)에서는 $k(\cdot, y)$의 편도함수나 도함수의 $x$에서의 값이 $F(\cdot, \omega)$의 것의 $\omega = y/\lVert y \rVert$에서의 값이고, 가정에 의해 $F$의 이 도함수들이 연속이므로 방금 보인 것에 의해 모두 국소적으로 지배된다. 따라서 (ii)는 매개 (2), (4)와 (1)이고 (iii)은 매개 (3)이다.

(iv): $F((x, r), \omega) = u(x + r\omega)$는 $P \times \mathbb{S}^{n-1}$에서 연속이므로 (i)에 의해 연속이다. (3)을 $-I_n$에 쓰면 $\mathsf{m}(u(x + r(-\omega))) = \mathsf{m}(u(x + r\omega))$이므로 짝함수이다. $r = 0$이면 상수함수 $u(p)$의 평균이다.

**6의 증명.** $\mathbb{R}$의 열린집합 $(0, 1)$을 $\mathbb{R}^1$의 열린집합으로 읽고
$$
\begin{aligned}
V &= D \frown (0, 1), \\
V_1 &= \{y \frown r : \lVert y \rVert < r < 1\}, \\
B^{+} &= \{x \in B(0, 1) : x_n > 0\}
\end{aligned}
$$
로 둔다. 셋 다 $\mathbb{R}^n$의 열린집합이다. $g_1 : V \to V_1$과 $g_2 : V_1 \to B^{+}$를
$$
\begin{aligned}
g_1(z \frown r) &= rz \frown r, \\
g_2(y \frown r) &= y \frown \sqrt{r^2 - \lVert y \rVert^2}
\end{aligned}
$$
로 정한다. $g_1$은 $y \frown r$를 $r^{-1}y \frown r$로 보내는 사상을 역으로 갖는 전단사이다. $\lVert g_2(y \frown r) \rVert = r$이므로 $g_2$의 값은 $B^{+}$에 들고, $g_2$는 $y \frown t$를 $y \frown \lVert y \frown t \rVert$로 보내는 사상을 역으로 갖는 전단사이다. $t > 0$이면 $\lVert y \rVert < \lVert y \frown t \rVert < 1$이므로 이 역의 값은 $V_1$에 든다. 제곱근은 $\mathbb{R}_{>0}$에서 연속미분가능하므로([[real-power|양수의 실수 거듭제곱]]의 (3), (7)) $g_1$, $g_2$는 연속미분가능하다([[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1), (4), (5), (6)).

$g_1$의 야코비 행렬은 앞의 $n - 1$개의 열이 $re_1, \dots, re_{n-1}$이고 마지막 대각성분이 $1$인 위삼각행렬이므로 행렬식은 $r^{n-1}$이다. $g_2$의 야코비 행렬은 앞의 $n - 1$개의 행이 단위행렬의 것이고 마지막 대각성분이 $r(r^2 - \lVert y \rVert^2)^{-1/2}$인 아래삼각행렬이므로 행렬식은 이 수이다([[determinant-of-triangular-matrix|삼각행렬의 행렬식]]의 (3), (4)). $y = rz$이면 이 수는 $s(z)^{-1}$이다. $g = g_2 \circ g_1$이라 하면
$$
\begin{aligned}
g(z \frown r) &= rz \frown rs(z) \\
&= r\,(z \frown s(z))
\end{aligned}
$$
이고, [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (3)과 [[determinant-of-product|곱의 행렬식]]의 (1)에 의해 그 야코비 행렬식은 $r^{n-1}s(z)^{-1} > 0$이다. 따라서 $g : V \to B^{+}$는 변수 바꾸기의 가정을 만족하는 전단사이고, $\tilde{f}(g(z \frown r)) = f(z \frown s(z)) = f_{+}(z)$이다.

$\tilde{f}$는 $B^{+} \subseteq B_*$에서 절대적분가능하므로(적분 (5)의 (i)) 변수 (3)에 의해
$$
\begin{aligned}
&\int_{B^{+}} \tilde{f} \\
&\ = \int_V f_{+}(z)\,s(z)^{-1}\,r^{n-1}\,d(z \frown r)
\end{aligned}
$$
이고 오른쪽의 함수는 $V$에서 절대적분가능하다. 먼저 $f = 1$이라 하자. 이 함수는 $z$의 양수인 연속함수 $s(z)^{-1}$과 $r$의 양수인 연속함수 $r^{n-1}$의 곱이므로, 반복 (4)의 마지막 문장에 의해 $s^{-1}$은 $D$에서 절대적분가능하다. 이제 $f$가 아무것이나 되게 하자. $|f_{+}(z)s(z)^{-1}|$은 $s(z)^{-1}$의 상수배 이하이므로 적분 (4)의 (iii)에 의해 절대적분가능하고, $\int_0^1 r^{n-1}\,dr = \frac{1}{n}$이므로 반복 (4)에 의해
$$
\int_{B^{+}} \tilde{f} = \frac{1}{n}\int_D \frac{f_{+}(z)}{s(z)}\,dz
$$
이다.

마지막 대각성분만 $-1$이고 나머지가 $1$인 대각행렬은 직교행렬이고 $B^{+}$를 $B^{-} = \{x \in B(0, 1) : x_n < 0\}$ 위로 보낸다. (3)의 증명에서처럼 변수 (3), (5)를 쓰면 $\int_{B^{-}} \tilde{f} = \frac{1}{n}\int_D f_{-}(z)s(z)^{-1}\,dz$이다. $B_*$에서 $\{x_n = 0\}$은 뺄 수 있는 집합이고(적분 (6)의 (i)) 나머지는 서로소인 $B^{+}$와 $B^{-}$의 합집합이므로, 적분 (6)의 (ii)와 (5)의 (iii)에 의해 $\kappa_n\mathsf{m}(f) = \int_{B_*} \tilde{f} = \int_{B^{+}} \tilde{f} + \int_{B^{-}} \tilde{f}$이다. 이것이 그래프 공식이다. $f = 1$이면 $1 = \frac{2}{n\kappa_n}\int_D s^{-1}$이다. 하강법의 식은 $f_{+}(z) = f_{-}(z) = h(z)$를 넣은 것이고, $n = 3$이면 $\frac{2}{3\kappa_3} = \frac{1}{2\pi}$이다.

**7의 증명.** (첫 좌표로 옮기기) [[orthonormal-basis-exists|정규직교 기저의 존재]]의 (2)에 의해 $e$를 첫째 벡터로 갖는 $\mathbb{R}^n$의 정규직교 기저가 있다. 이것을 열로 갖는 행렬을 $Q$라 하면 $Q$는 직교행렬이고 $Qe_1 = e$이다(직교행렬의 (2)). $\langle Q\omega, e \rangle = \langle Q\omega, Qe_1 \rangle = \langle \omega, Q^TQe_1 \rangle = \omega_1$이므로 (3)에 의해 $\mathsf{m}(\varphi(\langle \omega, e \rangle)) = \mathsf{m}(\varphi(\omega_1))$이다. $n \ge 2$이므로 $\omega_1$은 마지막 좌표가 아니고, $h(z) = \varphi(z_1)$로 (6)의 하강법을 쓸 수 있다. 곧
$$
\mathsf{m}(\varphi(\omega_1)) = \frac{2}{n\kappa_n}\int_D \frac{\varphi(z_1)}{\sqrt{1 - \lVert z \rVert^2}}\,dz
$$
이고 피적분함수는 절대적분가능하다.

$n = 2$이면 $D$는 $(-1, 1)$이고 $(1 - s^2)^{-1/2} = (1 - s^2)^{(n-3)/2}$이다. $\kappa_1 = 2$이므로 $\frac{2}{2\kappa_2} = \frac{\kappa_1}{2\kappa_2} = c_2$이다.

$n \ge 3$이라 하자. $D'$을 $\mathbb{R}^{n-2}$의 열린 공 $B(0, 1)$이라 하고 $V' = (-1, 1) \frown D'$에서
$$
g(s \frown y) = s \frown \sqrt{1 - s^2}\,y
$$
로 정한다($s$는 $\mathbb{R}^1$의 원소 $se_1$로 읽는다). $\lVert g(s \frown y) \rVert^2 = s^2 + (1 - s^2)\lVert y \rVert^2 < 1$이므로 $g$의 값은 $D$에 들고, $g$는 $s \frown x$를 $s \frown (1 - s^2)^{-1/2}x$로 보내는 사상을 역으로 갖는 전단사 $V' \to D$이다. $s \frown x \in D$이면 $\lVert x \rVert^2 < 1 - s^2$이므로 이 역의 값은 $V'$에 든다. $g$는 연속미분가능하고, 그 야코비 행렬은 대각성분이 $1$과 $n - 2$개의 $(1 - s^2)^{1/2}$인 아래삼각행렬이므로 행렬식은 $(1 - s^2)^{(n-2)/2} > 0$이다. 또
$$
\begin{aligned}
&1 - \lVert g(s \frown y) \rVert^2 \\
&\quad = (1 - s^2)(1 - \lVert y \rVert^2)
\end{aligned}
$$
이다. 변수 (3)에 의해 $\int_D \varphi(z_1)(1 - \lVert z \rVert^2)^{-1/2}\,dz$는 $V'$ 위에서
$$
\varphi(s)(1 - s^2)^{(n-3)/2} \cdot (1 - \lVert y \rVert^2)^{-1/2}
$$
의 적분이고 이 함수는 절대적분가능하다. $\varphi = 1$이면 두 인수가 모두 양수이고 연속이므로 반복 (4)의 마지막 문장에 의해 두 인수는 각각 절대적분가능하다. $\varphi$가 유계이므로 일반의 $\varphi$에서도 앞의 인수는 절대적분가능하다. (6)을 $n$ 대신 $n - 1 \ge 2$에 쓰면 $\int_{D'} (1 - \lVert y \rVert^2)^{-1/2}\,dy = \frac{1}{2}(n - 1)\kappa_{n-1}$이다. 반복 (4)로 곱을 나누면 상수는
$$
\frac{2}{n\kappa_n} \cdot \frac{(n - 1)\kappa_{n-1}}{2} = c_n
$$
이다.

$\kappa_1 = 2$, $\kappa_2 = \pi$, $\kappa_3 = \frac{4\pi}{3}$, $\kappa_4 = \frac{\pi^2}{2}$이므로 $c_2 = \frac{2}{2\pi} = \frac{1}{\pi}$, $c_3 = \frac{2\pi}{4\pi} = \frac{1}{2}$, $c_4 = \frac{4\pi}{2\pi^2} = \frac{2}{\pi}$이다.

**8의 증명.** $c \in [a, b]$와 $\omega$에 대하여 $G(c, \omega) = \int_a^c F(t, \omega)\,dt$로 둔다. [[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1), [[product-of-compact-spaces|콤팩트 공간의 곱]]의 (4)와 [[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (1)에 의해 $[a, b] \times \mathbb{S}^{n-1}$은 콤팩트이므로, $F$는 [[extreme-value-theorem-for-compact-spaces|콤팩트 공간의 최대·최소 정리]]의 (2)에 의해 어떤 상수 $\beta$로 $|F| \le \beta$이고, [[continuous-on-compact-is-uniformly-continuous|콤팩트 공간 위의 연속 사상은 고르게 연속이다]]의 (1)에 의해 고르게 연속이다. 모든 $t$에서 $|F(t, \omega) - F(t, \omega')| \le \varepsilon$이면
$$
\begin{aligned}
&|G(c, \omega) - G(c', \omega')| \\
&\quad \le \beta|c - c'| + (b - a)\varepsilon
\end{aligned}
$$
이므로 $G$는 연속이다. 특히 $G(b, \cdot) \in C(\mathbb{S}^{n-1}, \mathbb{R})$이다.

[[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 둘째 꼴]]의 (4)에 의해 $G(\cdot, \omega)$의 도함수는 $F(\cdot, \omega)$이고 $F$는 연속이므로, (5)의 (ii)에 의해 $c$에서의 값이 $\mathsf{m}(G(c, \cdot))$인 함수는 $[a, b]$에서 미분가능하고 그 도함수의 값은 $\mathsf{m}(F(c, \cdot))$이다. (5)의 (i)에 의해 $\mathsf{m}(F(t, \cdot))$는 $t$의 연속함수이므로 $c$에서의 값이 $\int_a^c \mathsf{m}(F(t, \cdot))\,dt$인 함수의 도함수도 같다. 두 함수는 $c = a$에서 모두 $0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (2)에 의해 $[a, b]$에서 같다. $c = b$로 둔다.
:::

## 예시와 반례

:::example[같은 평균을 세 가지로 계산하기]
$n = 3$에서 $\mathsf{m}(\omega_1^2)$을 계산합시다. (3)에 의하면 $1/3$입니다. (7)에 $\varphi(s) = s^2$을 쓰면 $\frac{1}{2}\int_{-1}^1 s^2\,ds = 1/3$입니다. (6)의 하강법에 $h(z) = z_1^2$을 쓰고 원판에서 극좌표로 옮기면
$$
\begin{aligned}
&\frac{1}{2\pi}\int_D \frac{z_1^2}{\sqrt{1 - \lVert z \rVert^2}}\,dz \\
&\quad = \frac{1}{2}\int_0^1 \frac{\rho^3}{\sqrt{1 - \rho^2}}\,d\rho \\
&\quad = \frac{1}{2} \cdot \frac{2}{3} = \frac{1}{3}
\end{aligned}
$$
입니다. 첫 등호에서 $\int_0^{2\pi} \cos^2\theta\,d\theta = \pi$를 썼습니다.
:::

:::example[이차식의 평균]
$A$가 $n \times n$ 행렬이면 $\langle A\omega, \omega \rangle = \sum_{i,j} a_{ij}\omega_i\omega_j$이므로 (3)의 (ii)에 의해
$$
\mathsf{m}(\langle A\omega, \omega \rangle) = \frac{1}{n}\sum_{i=1}^{n} a_{ii}
$$
입니다. 대각성분의 합만 남습니다. 두 번 연속미분가능한 함수의 구면 평균을 작은 반지름에서 펼칠 때 라플라시안이 나오는 까닭이 이것입니다.
:::

:::counterexample[한 좌표가 고르게 퍼져 있다는 생각]
$n = 3$에서는 한 좌표 $\omega_1$이 $[-1, 1]$에서 고르게 퍼져 있어서 $\mathsf{m}(|\omega_1|) = \frac{1}{2}\int_{-1}^1 |s|\,ds = \frac{1}{2}$입니다. 다른 차원에서는 그렇지 않습니다. $n = 2$이면
$$
\begin{aligned}
\mathsf{m}(|\omega_1|) &= \frac{1}{\pi}\int_{-1}^1 \frac{|s|}{\sqrt{1 - s^2}}\,ds \\
&= \frac{2}{\pi}
\end{aligned}
$$
입니다. 원 위의 점은 $s = \pm 1$ 가까이에서 세로로 움직이므로 첫 좌표가 끝에 오래 머뭅니다. $n = 4$이면 $\frac{2}{\pi}\int_{-1}^1 |s|\sqrt{1 - s^2}\,ds = \frac{4}{3\pi}$이고 이것은 $\frac{1}{2}$보다 작습니다.
:::

## 확인 질문

:::check[$n = 1$일 때 (3)의 (ii)는 무엇을 말하는가?]
$\mathbb{S}^0 = \{e_1, -e_1\}$의 두 점에서 모두 $\omega_1^2 = 1$이므로 평균은 $1 = 1/n$입니다. (4)의 (i)과 맞습니다. 서로 다른 두 좌표는 없으므로 앞의 말은 할 일이 없습니다.
:::

:::check[$n = 4$에서 (7)의 상수를 $\varphi = 1$로 확인하면 어떻게 되는가?]
$\int_{-1}^1 (1 - s^2)^{1/2}\,ds$는 반지름 $1$인 반원판의 넓이 $\pi/2$입니다. $c_4 = 2/\pi$를 곱하면 $1$이고, 이것은 상수함수 $1$의 평균입니다. 모든 $n \ge 2$에서 $c_n$은 $\varphi = 1$일 때 값이 $1$이 되는 하나뿐인 상수입니다.
:::
