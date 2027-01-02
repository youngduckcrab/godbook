---
title: 라플라시안의 기본해
title_en: The Fundamental Solution of the Laplacian
aliases: [ℝⁿ 의 기본해, 뉴턴 핵, 로그 핵, fundamental solution of the Laplace operator, Newtonian kernel]
kind: definition
field: partial-differential-equations
msc: ["35A08", "35J05", "31B10"]
level: grad
summary: "원점을 뺀 ℝⁿ 에서 조화이고 원점을 둘러싼 구면마다 나가는 유량이 1 인 방사형 함수를 기본해로 정한다. 도함수의 크기를 어림하고, 시험함수의 라플라시안을 이 함수로 무게를 주어 적분하면 원점에서의 값이 나온다는 것과 구면 위의 평균의 값을 증명한다."
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, standard-basis, natural-logarithm, x-log-x-function, limits-of-exponential-logarithm-and-powers, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, total-derivative, operator-norm, mean-value-inequality, vector-fields-and-forms, harmonic-function-in-rn, orthogonal-matrix, volume-of-the-n-ball, integral-on-an-open-set, square-integrable-functions-on-an-open-set, weak-derivatives-of-classical-functions, integration-by-parts, fundamental-theorem-of-calculus-first-form, derivative-and-monotonicity, spherical-mean-in-rn, polar-coordinates-in-rn, divergence-theorem-on-balls-in-rn]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Fundamental Solutions 절, 첫 정리와 증명, laplace.tex:576–754; Green’s Functions 절, 일차원의 기본해, laplace.tex:1207–1219"
    checked: original
    note: "출처의 N(x) 가 n ≥ 2 에서 이 항목의 𝔳(x) 와 같은 함수이다(출처의 ω_n 은 단위구면의 넓이이고 이 항목의 nκ_n 이다). 부호도 같다. 출처는 초함수의 뜻으로 N 이 기본해라고 진술하고, 거리의 제곱에 ε² 을 더해 매끄럽게 한 함수의 라플라시안의 극한으로 증명한다. 이 항목의 (3)은 시험함수와의 적분으로 진술하고 구면 평균을 반지름으로 부분적분한다. (4)의 𝔳 의 적분은 출처의 증명 첫 단계에 나온다. n > 2 이면 모든 반지름에서, n = 2 이면 반지름이 1 보다 클 때의 값을 셈하고, 반지름이 1 보다 작은 경우는 독자에게 맡긴다. 이 항목은 n = 2 에서 반지름이 1 이하인 경우의 값을 적는다. 첫 정리는 n ≥ 2 를 다루고, n = 1 의 기본해 |x|/2 는 Green’s Functions 절에서 부분적분으로 확인한다(1207–1219행). 확인 질문 'n = 1 일 때 (3)의 (ii)는 무엇을 말하는가?'가 같은 계산이다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.2절 Poisson kernel and fundamental solution, 식 (1.17), p.14"
    checked: original
    note: "출처의 Φ 는 −Δ 의 기본해이므로 이 항목의 𝔳 와 부호가 반대이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $B(p, r)$와 $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]], $e_1$은 [[standard-basis|표준기저]]의 첫째 원소, $\kappa_n$은 [[volume-of-the-n-ball|반지름이 1 인 공의 부피]]이다. $\operatorname{grad}$와 $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]], 적분과 절대적분가능은 [[integral-on-an-open-set|열린집합 위의 적분]], $C_c^k(\mathbb{R}^n)$은 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 것이다. 단위구면 $\mathbb{S}^{n-1}$ 위의 연속함수의 평균 $\mathsf{m}$과 구면 평균 $M_{u,p}(r)$는 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 것이고, $\mathsf{m}(h(\omega))$는 $\omega \in \mathbb{S}^{n-1}$에서의 값이 $h(\omega)$인 함수의 평균이다. $\delta_{ij}$는 $i = j$이면 $1$, 아니면 $0$이다.

**기본해.** 함수 $\mathfrak{v} : \mathbb{R}^n - \{0\} \to \mathbb{R}$를
$$
\begin{aligned}
\mathfrak{v}(x) &= -\frac{1}{(n-2)n\kappa_n\lVert x \rVert^{n-2}} \\
&\qquad\qquad (n \ge 3), \\
\mathfrak{v}(x) &= \frac{1}{2\pi}\ln\lVert x \rVert \quad (n = 2), \\
\mathfrak{v}(x) &= \frac{1}{2}\lVert x \rVert \quad (n = 1)
\end{aligned}
$$
로 정하고 라플라시안의 **기본해**(fundamental solution)라 한다. $n\kappa_n$은 단위구면의 넓이에 해당하는 수이다($n = 1, 2, 3$이면 $2$, $2\pi$, $4\pi$). $\mathfrak{v}(-x) = \mathfrak{v}(x)$이고, $\mathfrak{v}(x)$는 $\lVert x \rVert$만으로 정해지며 $\lVert x \rVert$의 순증가함수이다.

다음이 성립한다.

1. (방사형 조화함수와 도함수)
   - (i) $0 \le a < b \le \infty$이고 $A = \{x : a < \lVert x \rVert < b\}$라 하자. $\varphi : (a, b) \to \mathbb{R}$가 두 번 연속미분가능하고 $u(x) = \varphi(\lVert x \rVert)$이면 $u$는 $A$에서 두 번 연속미분가능하고, $\rho = \lVert x \rVert$에서
     $$
     \operatorname{lap} u(x) = \rho^{1-n}\,\bigl(\rho^{n-1}\varphi'\bigr)'(\rho)
     $$
     이다. $u$가 $A$에서 조화인 것은 정확히 실수 $\alpha$, $\beta$가 있어 $A$에서 $u = \alpha\mathfrak{v} + \beta$일 때이다. 특히 $\mathfrak{v}$는 $\mathbb{R}^n - \{0\}$에서 조화이고 매끄럽다.
   - (ii) $x \ne 0$이면
     $$
     \begin{gathered}
     \operatorname{grad}\mathfrak{v}(x) = \frac{x}{n\kappa_n\lVert x \rVert^n}, \\
     \lVert \operatorname{grad}\mathfrak{v}(x) \rVert = \frac{1}{n\kappa_n\lVert x \rVert^{n-1}}
     \end{gathered}
     $$
     이다.
   - (iii) $x \ne 0$이고 $i, j \in \{1, \dots, n\}$이면
     $$
     \begin{aligned}
     &\partial_i\partial_j\mathfrak{v}(x) \\
     &\ = \frac{1}{n\kappa_n\lVert x \rVert^n}\Bigl(\delta_{ij} - \frac{nx_ix_j}{\lVert x \rVert^2}\Bigr), \\
     &|\partial_i\partial_j\mathfrak{v}(x)| \le \frac{n-1}{n\kappa_n\lVert x \rVert^n}, \\
     &\lVert \operatorname{grad}(\partial_i\partial_j\mathfrak{v})(x) \rVert \\
     &\ \le \frac{n+5}{\kappa_n\lVert x \rVert^{n+1}}
     \end{aligned}
     $$
     이다. 모든 $r > 0$에서 $\mathsf{m}(\partial_i\partial_j\mathfrak{v}(r\omega)) = 0$이다.
   - (iv) (두 점에서의 차) $m > 0$이고 $x$와 $z$를 잇는 선분의 모든 점의 노름이 $m$ 이상이면
     $$
     \begin{aligned}
     &\lVert \operatorname{grad}\mathfrak{v}(x) - \operatorname{grad}\mathfrak{v}(z) \rVert \\
     &\quad \le \frac{n-1}{n\kappa_nm^n}\,\lVert x - z \rVert, \\
     &|\partial_i\partial_j\mathfrak{v}(x) - \partial_i\partial_j\mathfrak{v}(z)| \\
     &\quad \le \frac{n+5}{\kappa_nm^{n+1}}\,\lVert x - z \rVert
     \end{aligned}
     $$
     이다.
2. (유량) 모든 $r > 0$에서
   $$
   n\kappa_nr^{n-1}\,\mathsf{m}\bigl(\langle \operatorname{grad}\mathfrak{v}(r\omega), \omega \rangle\bigr) = 1
   $$
   이다.
3. (원점에서의 값)
   - (i) $\varphi \in C_c^1(\mathbb{R}^n)$이면
     $$
     \begin{aligned}
     &-\int_{\mathbb{R}^n - \{0\}} \langle \operatorname{grad}\mathfrak{v}, \operatorname{grad}\varphi \rangle \\
     &\quad = \varphi(0)
     \end{aligned}
     $$
     이다.
   - (ii) $\varphi \in C_c^2(\mathbb{R}^n)$이면
     $$
     \int_{\mathbb{R}^n - \{0\}} \mathfrak{v}\operatorname{lap}\varphi = \varphi(0)
     $$
     이다.
4. (원점 둘레의 크기) $R > 0$이라 하자. $\mathfrak{v}$와 $\lVert \operatorname{grad}\mathfrak{v} \rVert$은 $B(0, R) - \{0\}$에서 절대적분가능하다. $V(R) = \int_{B(0,R)-\{0\}}|\mathfrak{v}|$로 쓰면
   $$
   \begin{aligned}
   V(R) &= \frac{R^2}{2(n-2)} \quad (n \ge 3), \\
   V(R) &= \frac{R^2}{4} + \frac{R^2}{2}\ln\frac{1}{R} \\
   &\qquad\qquad (n = 2,\ R \le 1), \\
   V(R) &= \frac{R^2}{2} \quad (n = 1)
   \end{aligned}
   $$
   이고, $R \to 0$일 때 $V(R)/R \to 0$이다. $0 \le a < b < \infty$이면
   $$
   \int_{\{a < \lVert x \rVert < b\}} \lVert \operatorname{grad}\mathfrak{v}(x) \rVert\,dx = b - a
   $$
   이다. $n \ge 2$이면 $\partial_i\partial_j\mathfrak{v}$는 $B(0, R) - \{0\}$에서 절대적분가능하지 않다.
5. (구면 위의 평균)
   - (i) $r > 0$이고 $\lVert x \rVert \ne r$이면
     $$
     \begin{aligned}
     &\mathsf{m}(\mathfrak{v}(x - r\omega)) \\
     &\quad = \mathfrak{v}\bigl(\max(r, \lVert x \rVert)\,e_1\bigr)
     \end{aligned}
     $$
     이다.
   - (ii) $0 \le a < b < \infty$이고 $\sigma : (a, b) \to \mathbb{R}$가 유계인 연속함수이며 $A = \{y : a < \lVert y \rVert < b\}$라 하자. 모든 $x \in \mathbb{R}^n$에서
     $$
     \begin{aligned}
     &\int_{A - \{x\}} \mathfrak{v}(x - y)\,\sigma(\lVert y \rVert)\,dy \\
     &\ = n\kappa_n\int_a^b s^{n-1}\sigma(s) \\
     &\qquad \cdot \mathfrak{v}\bigl(\max(s, \lVert x \rVert)\,e_1\bigr)\,ds
     \end{aligned}
     $$
     이고 왼쪽의 함수는 절대적분가능하다.
   - (iii) $\varepsilon > 0$이고 연속함수 $\varrho : \mathbb{R}^n \to \mathbb{R}$가 $\lVert y \rVert$만의 함수이며 $B(0, \varepsilon)$ 밖에서 $0$이고 $\int_{\mathbb{R}^n}\varrho = 1$이라 하자. $\lVert x \rVert \ge \varepsilon$이면
     $$
     \begin{aligned}
     &\int_{\mathbb{R}^n - \{x\}} \mathfrak{v}(x - y)\varrho(y)\,dy \\
     &\quad = \mathfrak{v}(x)
     \end{aligned}
     $$
     이다. $\varrho \ge 0$이고 $0 < \lVert x \rVert < \varepsilon$이면 왼쪽의 값은 $\mathfrak{v}(x)$ 이상 $\mathfrak{v}(\varepsilon e_1)$ 이하이다.

부호는 $\operatorname{lap} u = f$의 해를 만들도록 정한 것이다. $-\operatorname{lap} u = f$를 쓰는 책의 기본해는 $-\mathfrak{v}$이다. 더한 상수는 $n \ge 3$이면 $\lVert x \rVert \to \infty$에서 $0$으로 가도록, $n = 2$이면 단위원 위에서 $0$이 되도록 골랐다.
:::

:::english
Let $n$ be a natural number, $\kappa_n$ the volume of the unit ball of $\mathbb{R}^n$, $\mathsf{m}$ the mean over the unit sphere, and $M_{u,p}(r)$ the spherical mean. The **fundamental solution** of the Laplacian is the function $\mathfrak{v} : \mathbb{R}^n - \{0\} \to \mathbb{R}$ with $\mathfrak{v}(x) = -\dfrac{1}{(n-2)n\kappa_n\lVert x \rVert^{n-2}}$ for $n \ge 3$, $\mathfrak{v}(x) = \frac{1}{2\pi}\ln\lVert x \rVert$ for $n = 2$, and $\mathfrak{v}(x) = \frac12\lVert x \rVert$ for $n = 1$. It is even, and it is a strictly increasing function of $\lVert x \rVert$.

1. (Radial harmonic functions, derivatives) (i) Let $0 \le a < b \le \infty$ and $A = \{a < \lVert x \rVert < b\}$. If $\varphi : (a, b) \to \mathbb{R}$ is $C^2$ and $u(x) = \varphi(\lVert x \rVert)$, then $u$ is $C^2$ on $A$ and $\operatorname{lap} u(x) = \rho^{1-n}(\rho^{n-1}\varphi')'(\rho)$ at $\rho = \lVert x \rVert$. Such a $u$ is harmonic exactly when $u = \alpha\mathfrak{v} + \beta$ on $A$ for some reals $\alpha$, $\beta$. In particular $\mathfrak{v}$ is harmonic and smooth. (ii) $\operatorname{grad}\mathfrak{v}(x) = x/(n\kappa_n\lVert x \rVert^n)$, of norm $1/(n\kappa_n\lVert x \rVert^{n-1})$. (iii) $\partial_i\partial_j\mathfrak{v}(x) = \frac{1}{n\kappa_n\lVert x \rVert^n}(\delta_{ij} - nx_ix_j/\lVert x \rVert^2)$, which is at most $(n-1)/(n\kappa_n\lVert x \rVert^n)$ in absolute value; its gradient has norm at most $(n+5)/(\kappa_n\lVert x \rVert^{n+1})$; its mean over every sphere about $0$ is $0$. (iv) If every point of the segment from $x$ to $z$ has norm at least $m > 0$, then $\lVert \operatorname{grad}\mathfrak{v}(x) - \operatorname{grad}\mathfrak{v}(z) \rVert \le \frac{n-1}{n\kappa_nm^n}\lVert x - z \rVert$ and $|\partial_i\partial_j\mathfrak{v}(x) - \partial_i\partial_j\mathfrak{v}(z)| \le \frac{n+5}{\kappa_nm^{n+1}}\lVert x - z \rVert$.
2. (Flux) $n\kappa_nr^{n-1}\mathsf{m}(\langle \operatorname{grad}\mathfrak{v}(r\omega), \omega \rangle) = 1$ for all $r > 0$.
3. (Value at the origin) (i) If $\varphi \in C_c^1(\mathbb{R}^n)$ then $-\int\langle \operatorname{grad}\mathfrak{v}, \operatorname{grad}\varphi \rangle = \varphi(0)$. (ii) If $\varphi \in C_c^2(\mathbb{R}^n)$ then $\int\mathfrak{v}\operatorname{lap}\varphi = \varphi(0)$. Both integrals are over $\mathbb{R}^n - \{0\}$.
4. (Size near the origin) On $B(0, R) - \{0\}$ both $\mathfrak{v}$ and $\lVert \operatorname{grad}\mathfrak{v} \rVert$ are absolutely integrable. The integral $V(R)$ of $|\mathfrak{v}|$ is $R^2/(2(n-2))$ for $n \ge 3$, $R^2/4 + (R^2/2)\ln(1/R)$ for $n = 2$ and $R \le 1$, and $R^2/2$ for $n = 1$; and $V(R)/R \to 0$ as $R \to 0$. The integral of $\lVert \operatorname{grad}\mathfrak{v} \rVert$ over $\{a < \lVert x \rVert < b\}$ is $b - a$. For $n \ge 2$ the function $\partial_i\partial_j\mathfrak{v}$ is not absolutely integrable on $B(0, R) - \{0\}$.
5. (Means over spheres) (i) If $r > 0$ and $\lVert x \rVert \ne r$, then $\mathsf{m}(\mathfrak{v}(x - r\omega)) = \mathfrak{v}(\max(r, \lVert x \rVert)e_1)$. (ii) Let $0 \le a < b < \infty$, let $\sigma : (a, b) \to \mathbb{R}$ be bounded and continuous, and let $A = \{a < \lVert y \rVert < b\}$. For every $x$ the function $\mathfrak{v}(x - y)\sigma(\lVert y \rVert)$ is absolutely integrable on $A - \{x\}$, with integral $n\kappa_n\int_a^bs^{n-1}\sigma(s)\mathfrak{v}(\max(s, \lVert x \rVert)e_1)\,ds$. (iii) Let $\varrho$ be a continuous radial function on $\mathbb{R}^n$ that vanishes outside $B(0, \varepsilon)$ and has integral $1$. If $\lVert x \rVert \ge \varepsilon$, then $\int\mathfrak{v}(x - y)\varrho(y)\,dy = \mathfrak{v}(x)$. If $\varrho \ge 0$ and $0 < \lVert x \rVert < \varepsilon$, this integral lies between $\mathfrak{v}(x)$ and $\mathfrak{v}(\varepsilon e_1)$.

The sign is chosen for the equation $\operatorname{lap} u = f$. Books that use $-\operatorname{lap} u = f$ take $-\mathfrak{v}$.
:::

## 직관

점 하나에서 물이 일정하게 솟아 사방으로 고르게 퍼진다고 합시다. 원점을 둘러싼 구면을 단위 시간에 지나는 양은 반지름과 상관없이 같습니다. 구면의 넓이는 $n\kappa_nr^{n-1}$이므로 흐름의 빠르기는 $1/(n\kappa_nr^{n-1})$이어야 합니다. 이 빠르기를 반지름으로 적분한 것이 $\mathfrak{v}$입니다. 차원마다 식이 다른 것은 $r^{1-n}$의 적분이 $n = 2$에서만 로그가 되기 때문입니다.

원점 밖에서는 물이 새로 솟지 않으므로 $\mathfrak{v}$의 라플라시안은 $0$입니다. 원점에서 솟는 양 $1$은 (3)에 나타납니다. $\mathfrak{v}$의 라플라시안을 원점에서 직접 말할 수는 없지만, 미분을 시험함수 $\varphi$로 넘기면 $\varphi$의 원점에서의 값 하나가 남습니다.

크기를 세어 두면 다음 항목들에서 어디까지 미분을 안으로 넣을 수 있는지 미리 알 수 있습니다. 반지름이 $r$인 구면의 넓이가 $r^{n-1}$에 비례하므로 $\mathfrak{v}$와 그 기울기는 원점 둘레에서 적분할 수 있고, $n \ge 2$일 때 이계 편도함수의 크기 $r^{-n}$은 $\int r^{-1}\,dr$가 되어 간신히 적분할 수 없습니다. 대신 이계 편도함수는 구면마다 평균이 $0$이어서 부호의 상쇄가 있습니다.

(5)는 구면에 고르게 퍼진 자료를 밖에서 보면 중심에 모인 것과 같고, 안에서 보면 아무 데서나 같은 값이라는 말입니다.

## 증명

:::idea
모든 적분을 극좌표로 나누면 구면 평균의 한 변수 적분이 됩니다. (3)은 $\varphi$의 구면 평균의 도함수를 $0$부터 적분하는 계산이고, (5)는 평균값 성질과 회전불변으로 적분 없이 얻습니다.
:::

:::hint
$\langle \operatorname{grad}\mathfrak{v}(r\omega), \operatorname{grad}\varphi(r\omega) \rangle$에 $n\kappa_nr^{n-1}$을 곱하고 구면에서 평균하면 무엇의 도함수가 되나요?
:::

:::hint
(5)의 (i)에서 $\lVert x \rVert < r$이면 왼쪽은 $x$의 조화함수이고 $\lVert x \rVert$만으로 정해집니다. 원점에서의 평균값 성질을 써 보세요.
:::

:::proof
아래에서 $\rho = \lVert x \rVert$이고 $v(r) = \mathfrak{v}(re_1)$이다. 식에서 $r > 0$이면 $v'(r) = \dfrac{1}{n\kappa_nr^{n-1}} > 0$이다($n = 2$이면 $n\kappa_n = 2\pi$, $n = 1$이면 $n\kappa_n = 2$이다). 그래서 $v$는 순증가이다.

**1의 증명.** (i) $x \ne 0$에서 $\partial_i\lVert x \rVert = x_i/\rho$이므로 $\partial_iu(x) = \varphi'(\rho)x_i/\rho$이고
$$
\begin{aligned}
\partial_i\partial_iu(x) &= \varphi''(\rho)\frac{x_i^2}{\rho^2} \\
&\quad + \varphi'(\rho)\Bigl(\frac{1}{\rho} - \frac{x_i^2}{\rho^3}\Bigr)
\end{aligned}
$$
이다. [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (6)에 의해 $u$는 두 번 연속미분가능하다. $i$에 대해 더하면 $\operatorname{lap} u(x) = \varphi''(\rho) + (n-1)\varphi'(\rho)/\rho$이고, 이것은 $\rho^{1-n}(\rho^{n-1}\varphi')'(\rho)$이다. 따라서 $u$가 조화인 것은 정확히 $(a, b)$에서 $\rho^{n-1}\varphi'$이 상수, 곧 어떤 실수 $\alpha$에서 $\varphi' = \alpha v'$일 때이다. 이것은 정확히 $\varphi - \alpha v$가 상수일 때이다. $\varphi = v$로 두면 $\mathfrak{v}$가 조화이다. $\lVert x \rVert$은 원점 밖에서 매끄러우므로 같은 규칙에 의해 $\mathfrak{v}$도 매끄럽다.

(ii) $\partial_i\mathfrak{v}(x) = v'(\rho)x_i/\rho = x_i/(n\kappa_n\rho^n)$이다.

(iii) 첫 식은 (ii)를 $x_j$로 미분한 것이다. 헤세 행렬이 주는 선형사상을 $T_x$라 하면 $T_xh = \dfrac{1}{n\kappa_n\rho^n}(h - n\langle e, h \rangle e)$이고 $e = x/\rho$이다. $h = \langle e, h \rangle e + h^{\perp}$로 나누면 $T_xh$의 괄호는 $(1-n)\langle e, h \rangle e + h^{\perp}$이다. $n \ge 2$이면 $1 \le n - 1$이므로, $n = 1$이면 $h^{\perp} = 0$이므로
$$
\lVert T_xh \rVert \le \frac{n-1}{n\kappa_n\rho^n}\,\lVert h \rVert
$$
이다. $\partial_i\partial_j\mathfrak{v}(x) = \langle e_i, T_xe_j \rangle$이므로 둘째 식이 나온다. 첫 식을 $x_k$로 한 번 더 미분하면
$$
\begin{aligned}
&\partial_k\partial_i\partial_j\mathfrak{v}(x) \\
&\ = \frac{1}{\kappa_n\rho^{n+2}}\Bigl(-\delta_{ij}x_k - \delta_{ik}x_j - \delta_{jk}x_i \\
&\qquad\qquad + (n+2)\frac{x_ix_jx_k}{\rho^2}\Bigr)
\end{aligned}
$$
이다. $k$를 번호로 하는 네 벡터의 노름은 차례로 $\rho$, $\rho$, $\rho$, $(n+2)\rho$ 이하이므로 셋째 식을 얻는다. 구면 위의 평균은 ℝⁿ 의 구면 위의 평균의 (1)과 (3)에 의해 $\mathsf{m}(\delta_{ij} - n\omega_i\omega_j) = \delta_{ij} - \delta_{ij} = 0$에서 나온다.

(iv) 선분은 $\mathbb{R}^n - \{0\}$에 포함된다. 사상 $\operatorname{grad}\mathfrak{v}$의 $x$에서의 [[total-derivative|전미분]]은 $T_x$이고 그 [[operator-norm|연산자 노름]]은 선분 위에서 $(n-1)/(n\kappa_nm^n)$ 이하이다. 함수 $\partial_i\partial_j\mathfrak{v}$에는 (iii)의 셋째 식을 쓴다. 두 식은 [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (2)의 (ii)와 (3)에서 나온다.

**2의 증명.** (1)의 (ii)에 의해 $\langle \operatorname{grad}\mathfrak{v}(r\omega), \omega \rangle = \dfrac{1}{n\kappa_nr^{n-1}}$은 $\omega$에 따르지 않는 상수이다.

**4의 증명.** [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (3)을 쓴다. $n\kappa_nr^{n-1}|v(r)|$은 $n \ge 3$이면 $r/(n-2)$, $n = 2$이면 $r|\ln r|$, $n = 1$이면 $r$이므로 $0$에서 $R$까지 적분해 $V(R)$의 식을 얻는다. $n = 2$이고 $R \le 1$이면 $-\frac{r^2}{2}\ln r + \frac{r^2}{4}$의 도함수가 $-r\ln r$이고 [[x-log-x-function|함수 −x ln x]]의 (1)에 의해 이 함수는 $r \to 0$에서 $0$으로 간다. $R > 1$이어도 $r|\ln r|$은 $(0, R)$에서 유계이므로 $V(R) < \infty$이다. $V(R)/R \to 0$은 $n = 2$에서 $R\ln(1/R) \to 0$이라는 것과 나머지 식에서 바로 보인다. $n\kappa_nr^{n-1}\lVert \operatorname{grad}\mathfrak{v}(re_1) \rVert = 1$이므로 $\{a < \lVert x \rVert < b\}$ 위의 적분은 $b - a$이다.

$n \ge 2$라 하자. $\mathbb{S}^{n-1}$에서의 값이 $|\delta_{ij} - n\omega_i\omega_j|$인 연속함수는 영함수가 아니다. $i = j$이면 $\omega = e_i$에서 $n - 1 > 0$이고, $i \ne j$이면 $\omega = (e_i + e_j)/\sqrt{2}$에서 $n/2$이기 때문이다. 따라서 그 평균 $c$는 ℝⁿ 의 구면 위의 평균의 (2)에 의해 양수이다. ℝⁿ 의 극좌표 적분의 (1)에 의해 $B(0, R) - \{0\}$에서 $|\partial_i\partial_j\mathfrak{v}|$의 적분은 $\int_0^R cr^{-1}\,dr = \infty$이다.

**3의 증명.** $\varphi$가 $C(0, N)$ 밖에서 $0$이라 하고 $L = N + 1$로 둔다. $M = M_{\varphi,0}$은 [[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (2)에 의해 연속미분가능하고 $M'(r) = \mathsf{m}(\langle \operatorname{grad}\varphi(r\omega), \omega \rangle)$이다. $M(0) = \varphi(0)$이고 $r \ge N$이면 $M(r) = 0$이다.

(i) $|\langle \operatorname{grad}\mathfrak{v}, \operatorname{grad}\varphi \rangle|$은 $\lVert \operatorname{grad}\mathfrak{v} \rVert$의 상수배로 눌리고 $B(0, L)$ 밖에서 $0$이므로 (4)에 의해 절대적분가능하다. (1)의 (ii)와 극좌표에 의해
$$
\begin{aligned}
&\int_{\mathbb{R}^n - \{0\}} \langle \operatorname{grad}\mathfrak{v}, \operatorname{grad}\varphi \rangle \\
&\ = \int_0^L n\kappa_nr^{n-1}\cdot\frac{M'(r)}{n\kappa_nr^{n-1}}\,dr \\
&\ = M(L) - M(0) = -\varphi(0)
\end{aligned}
$$
이다.

(ii) $|\mathfrak{v}\operatorname{lap}\varphi|$은 $|\mathfrak{v}|$의 상수배로 눌리므로 절대적분가능하다. $g(r) = n\kappa_nr^{n-1}M'(r)$로 둔다. 방금 쓴 항목의 (2)에 의해 $r > 0$에서 $g(r) = \int_{B(0,r)}\operatorname{lap}\varphi$이고, ℝⁿ 의 극좌표 적분의 (5)에 의해 $g'(r) = n\kappa_nr^{n-1}M_{\operatorname{lap}\varphi,0}(r)$이다. $0 < \varepsilon < L$이면 [[integration-by-parts|부분적분]]에 의해
$$
\begin{aligned}
&\int_{\{\varepsilon < \lVert x \rVert < L\}} \mathfrak{v}\operatorname{lap}\varphi = \int_\varepsilon^L v(r)g'(r)\,dr \\
&\quad = v(L)g(L) - v(\varepsilon)g(\varepsilon) \\
&\qquad - \int_\varepsilon^L v'(r)g(r)\,dr
\end{aligned}
$$
이다. $g(L) = 0$이고 $v'(r)g(r) = M'(r)$이므로 오른쪽은 $M(\varepsilon) - v(\varepsilon)g(\varepsilon)$이다. $|\operatorname{lap}\varphi| \le D$이면 $|g(\varepsilon)| \le D\kappa_n\varepsilon^n$이고, $\varepsilon \to 0$일 때 $\varepsilon^nv(\varepsilon) \to 0$이다. 따라서 오른쪽은 $\varphi(0)$으로 가고, 왼쪽은 $\mathbb{R}^n - \{0\}$ 위의 적분으로 간다.

**5의 증명.** (i) $r < \lVert x \rVert$이면 $C(x, r) \subseteq \mathbb{R}^n - \{0\}$이다. 회전불변으로 $\omega$를 $-\omega$로 바꾸면 왼쪽은 $M_{\mathfrak{v},x}(r)$이고, 공 위의 발산 정리와 구면 평균의 도함수의 (3)에 의해 $\mathfrak{v}(x)$이다. 이것은 $\mathfrak{v}(\lVert x \rVert e_1)$이다.

$\lVert x \rVert < r$이라 하자. $y \in B(0, r)$에서 $g(y) = \mathsf{m}(\mathfrak{v}(y - r\omega))$로 둔다. $y - r\omega \ne 0$이므로 ℝⁿ 의 구면 위의 평균의 (5)에 의해 $g$는 두 번 연속미분가능하고 평균 안에서 편미분할 수 있으므로 $B(0, r)$에서 조화이다. $Q$가 [[orthogonal-matrix|직교행렬]]이면 $\mathfrak{v}(Qy - r\omega) = \mathfrak{v}(y - rQ^{-1}\omega)$이므로 그 항목의 (3)에 의해 $g(Qy) = g(y)$이다.

$\lVert y \rVert = \lVert y' \rVert$이고 $y \ne y'$이면 $w = (y - y')/\lVert y - y' \rVert$로 두고 $Qh = h - 2\langle h, w \rangle w$라 하자. $Q$의 행렬은 대칭이고 $Q^2h = h$이므로 직교행렬이다. $\langle y, y - y' \rangle = \frac{1}{2}\lVert y - y' \rVert^2$이므로 $Qy = y - (y - y') = y'$이다. 따라서 $g$는 원점을 중심으로 하는 구면마다 상수이다. $0 < s < r$이고 $\lVert y \rVert = s$이면 평균값 성질에 의해 $g(0) = M_{g,0}(s) = g(y)$이다. 그러므로 $g(x) = g(0) = \mathsf{m}(\mathfrak{v}(-r\omega)) = \mathfrak{v}(re_1)$이다.

(ii) $|\sigma| \le D$라 하자. $A - \{x\} \subseteq B(x, b + \lVert x \rVert) - \{x\}$이므로 (4)에 의해 왼쪽의 함수는 절대적분가능하다. $A - \{x\}$에서 $\lVert y \rVert = \lVert x \rVert$인 점을 뺀 집합을 $A'$이라 하자. 구면은 [[weak-derivatives-of-classical-functions|고전적 도함수와 약한 도함수]]의 (2)의 (ii)에 의해 뺄 수 있는 집합이므로 적분은 $A'$ 위의 것과 같다. $x = 0$이면 $0 \notin A$이므로 $A' = A$이다. $A'$은 원점을 중심으로 하는 서로소인 구면 껍질 한 개 또는 두 개의 합집합이고 그 위에서 피적분함수는 연속이다. 껍질마다 극좌표로 나누면 반지름이 $s$인 구면에서의 평균은 (i)에 의해
$$
\begin{aligned}
&\sigma(s)\,\mathsf{m}(\mathfrak{v}(x - s\omega)) \\
&\quad = \sigma(s)\,\mathfrak{v}\bigl(\max(s, \lVert x \rVert)e_1\bigr)
\end{aligned}
$$
이다. 더하면 주장을 얻는다.

(iii) 원점은 뺄 수 있는 집합이므로 $a = 0$, $b = \varepsilon$으로 (ii)를 쓴다. $\varrho(y) = \sigma(\lVert y \rVert)$라 하면 $n\kappa_n\int_0^\varepsilon s^{n-1}\sigma(s)\,ds = \int\varrho = 1$이다. $\lVert x \rVert \ge \varepsilon$이면 $0 < s < \varepsilon$에서 $\max(s, \lVert x \rVert) = \lVert x \rVert$이므로 값은 $\mathfrak{v}(x)$이다. $\lVert x \rVert < \varepsilon$이면 $v$가 증가하므로 $v(\lVert x \rVert) \le v(\max(s, \lVert x \rVert)) \le v(\varepsilon)$이고, $\sigma \ge 0$이므로 적분해도 부등식이 남는다.
:::

## 예시와 반례

:::example[3차원에서 점전하의 퍼텐셜]
$n = 3$이면 $3\kappa_3 = 4\pi$이므로
$$
\mathfrak{v}(x) = -\frac{1}{4\pi\lVert x \rVert}
$$
입니다. 정전기학에서 원점의 점전하 $q$가 만드는 퍼텐셜은 알맞은 단위에서 $\dfrac{q}{4\pi\lVert x \rVert}$로 적습니다. 그 방정식은 전하밀도 $f$에 대해 $-\operatorname{lap} u = f$이므로 부호가 반대입니다.
:::

:::example[구면에 고르게 퍼진 자료]
$n = 3$, $r = 1$로 (5)의 (i)을 읽으면
$$
\begin{aligned}
\mathsf{m}\Bigl(\frac{1}{\lVert x - \omega \rVert}\Bigr) &= 1 & &(\lVert x \rVert < 1), \\
\mathsf{m}\Bigl(\frac{1}{\lVert x - \omega \rVert}\Bigr) &= \frac{1}{\lVert x \rVert} & &(\lVert x \rVert > 1)
\end{aligned}
$$
입니다. 구면 안에서는 어디서나 같은 값이므로 기울기가 $0$이고, 고르게 대전된 구면 안에 전기장이 없다는 사실에 해당합니다.
:::

:::counterexample[원점까지 조화로 늘일 수 없다]
$\mathfrak{v}$는 $\mathbb{R}^n - \{0\}$에서 조화이지만 $B(0, R)$ 위의 조화함수를 제한한 것이 아닙니다. 그렇다면 원점을 중심으로 하는 공에서 발산 정리를 쓸 수 있어 구면을 지나는 유량이 $0$이어야 하는데, (2)의 유량은 $1$입니다. $n = 1$이면 $\frac{1}{2}|x|$가 원점에서 꺾인다는 말입니다.
:::

:::counterexample[라플라시안을 점마다 셈하고 적분하면 틀린다]
$\mathbb{R}^n - \{0\}$에서 $\operatorname{lap}\mathfrak{v} = 0$이라는 것만 보고 (3)의 (ii)에서 미분을 $\mathfrak{v}$로 옮기면 $\varphi(0)$ 대신 $0$이 나옵니다. 부분적분할 때 작은 구면 $\lVert x \rVert = \varepsilon$에서 나오는 항이 $\varepsilon \to 0$에서 사라지지 않고 $M(\varepsilon) \to \varphi(0)$을 남기기 때문입니다.
:::

## 확인 질문

:::check[n = 1 일 때 (3)의 (ii)는 무엇을 말하는가?]
$\varphi$를 실수의 함수로 읽으면 $\frac{1}{2}\int_{\mathbb{R}}|t|\varphi''(t)\,dt = \varphi(0)$입니다. 양쪽 반직선에서 부분적분을 두 번 하면 각각 $\frac12\varphi(0)$이 나옵니다.
:::

:::check[기본해에 상수를 더한 함수도 (3)을 만족하는가?]
만족합니다. $\varphi \in C_c^2(\mathbb{R}^n)$이면 $\int\operatorname{lap}\varphi = 0$이므로 $\mathfrak{v} + \beta$로 적분해도 값이 같습니다. 상수를 어떻게 고를지는 약속의 문제이고, $n = 2$에서는 길이의 단위를 바꾸면 $\mathfrak{v}$가 상수만큼 달라집니다.
:::

:::check[(4)에서 기울기의 적분이 차원에 상관없이 껍질의 두께인 까닭은 무엇인가?]
기울기의 크기가 구면의 넓이의 역수이기 때문입니다. 반지름이 $r$인 구면에서 기울기의 크기를 넓이만큼 모으면 늘 $1$이고, 이것을 $a$에서 $b$까지 적분하면 $b - a$입니다.
:::
