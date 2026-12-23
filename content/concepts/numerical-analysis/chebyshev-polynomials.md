---
title: 체비쇼프 다항식
title_en: Chebyshev Polynomials
aliases: [제1종 체비쇼프 다항식, 체비쇼프 다항식의 근, 코사인의 n배각 공식, Chebyshev polynomials, Chebyshev polynomials of the first kind, roots of Chebyshev polynomials]
kind: definition
field: numerical-analysis
msc: ["41A50", "33C45"]
level: undergrad
summary: 점화식으로 체비쇼프 다항식을 정의하고, 코사인의 n배각이 코사인의 n차 다항식이라는 것, 차수와 최고차계수, 근의 위치, 구간 [−1, 1] 에서 값이 1 과 −1 을 번갈아 갖는 점, 구간 밖에서의 식과 크기를 증명한다.
requires: [polynomial-function, product-of-polynomial-functions, coefficients-of-polynomial-function, roots-of-polynomial-function, multiplicity-of-a-root, recursion-theorem, power-of-a-real-number, order-properties-of-reals, absolute-value, square-root-exists, interval, cosine-and-sine, definition-of-pi, trigonometric-addition-formulas, periodicity-of-trigonometric-functions, inverse-cosine, exponential-function, laws-of-exponential-function, hyperbolic-cosine-and-sine, strong-induction]
sources:
  - ref: dionne-numerical-analysis
    loc: "Chebyshev Polynomials, approx_funct_B.tex:60–198; Bases of Polynomial, approx_funct_A.tex:716–741"
    checked: original
    note: "출처는 앞의 예(approx_funct_A.tex:716–741)에서 얻은 점화식으로 정의하고, [−1, 1] 에서 cos(n arccos x) 와 같다는 것을 코사인의 덧셈 공식으로 보인다(75–100행). (3)의 근은 135–150행, (4)의 값이 1 과 −1 인 점은 152–174행의 명제이다. 출처는 (4)를 도함수로 보이고, 이 항목은 코사인의 값으로 보인다. 176–198행은 최고차계수를 1 로 만든 다항식이다. 출처의 기호는 T_n 이다."
  - ref: vaes-numerical-analysis
    loc: "Chebyshev polynomials, notes/mainmatter/chebyshev.typ:7–26, 67–174; Exercises, notes/mainmatter/interpolation_approximation.typ:1211–1214"
    checked: original
    note: "출처는 [−1, 1] 에서 cos(n arccos x), [1, ∞) 에서 cosh 로 쓴 식으로 정의한다(7–17행). 근과 값이 1 이나 −1 인 점은 19–26행에 있다. 연습문제 67–93행은 다항식임을 보이고, 95–122행은 cosh 의 식, 124–136행은 (5)(ii)의 식, 138–157행은 점화식, 164–174행은 최고차계수이다. (5)(ii)를 출처는 cosh 로 보이고, 이 항목은 (5)(i)의 점화식으로 보인다. interpolation_approximation.typ:1211–1214 의 연습문제도 점화식을 묻는다."
  - ref: mathlib4-numerical-analysis
    loc: "T_real_cos, Mathlib/Analysis/SpecialFunctions/Trigonometric/Chebyshev/Basic.lean:148; T_real_cosh, 같은 파일:171; one_le_eval_T_real, Mathlib/Analysis/SpecialFunctions/Trigonometric/Chebyshev/RootsExtrema.lean:56; one_lt_abs_eval_T_real, 같은 파일:86; abs_eval_T_real_eq_one_iff, 같은 파일:96; roots_T_real, 같은 파일:164; rootMultiplicity_T_real, 같은 파일:178"
    checked: original
    note: "(1)과 (5)(iii)의 식, (5)(iv)의 크기, (4)의 값이 1 이나 −1 인 점의 결정, (3)의 근과 중복도가 형식 증명으로 있다. abs_eval_T_real_eq_one_iff 는 모든 실수 x 에서 진술되어 있고, 이 항목은 그것을 (4)와 (5)(iv)로 나누어 적었다."
  - ref: sachdeva-vishnoi-approximation-theory
    loc: "2.2 Chebyshev Polynomials, Proposition 2.3–2.5 (p.7), Proposition 2.8 (p.8)"
    checked: original
    note: "점화식으로 정의하고 (1), [−1, 1] 에서의 크기, (5)(ii)의 식을 명제로 적는다. 출처는 음의 정수 번호에도 정의를 넓힌다."
  - ref: rubin-chebyshev-polynomials
    loc: "2.2 Orthogonality and alternation, p.11"
    checked: original
    note: "x = cos θ 일 때 cos nθ 를 오일러 공식으로 전개해 cos θ 의 다항식으로 적고 최고차계수가 2 의 n − 1 제곱이라는 것을 얻는다. (1), (2)와 같은 내용이고, 이 항목은 점화식으로 보인다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
다항함수, 거듭제곱 함수 $t^k$와 $\mathcal{P}_n$은 [[polynomial-function|다항함수]]의 것이고, 함수의 곱은 [[product-of-polynomial-functions|다항함수의 곱]]의 것이다. 차수 $\deg$와 최고차계수는 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]], 근은 [[roots-of-polynomial-function|다항함수의 근의 개수]], 중복도는 [[multiplicity-of-a-root|근의 중복도]]의 것이다. $\cos$은 [[cosine-and-sine|코사인과 사인]], $\pi$는 [[definition-of-pi|원주율]], $\arccos$은 [[inverse-cosine|아크코사인]], $\cosh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 것이다. 제곱근 $\sqrt{a}$는 [[square-root-exists|제곱근의 존재]], 거듭제곱은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이고, $y \ne 0$일 때 $y^{-n}$은 $(y^{-1})^n$을 뜻한다.

**체비쇼프 다항식.** 다음을 만족하는 다항함수의 열 $(\operatorname{Cheb}_n)_{n \ge 0}$이 정확히 하나 있다. $n$은 $0$ 이상인 모든 정수이다.
$$
\begin{aligned}
\operatorname{Cheb}_0 &= t^0, \qquad \operatorname{Cheb}_1 = t, \\
\operatorname{Cheb}_{n+2} &= 2t \operatorname{Cheb}_{n+1} - \operatorname{Cheb}_n
\end{aligned}
$$
$\operatorname{Cheb}_n$을 $n$번째 **체비쇼프 다항식**(Chebyshev polynomial)이라 한다. 곧 모든 실수 $x$에서 $\operatorname{Cheb}_0(x) = 1$, $\operatorname{Cheb}_1(x) = x$이고 $\operatorname{Cheb}_{n+2}(x) = 2x \operatorname{Cheb}_{n+1}(x) - \operatorname{Cheb}_n(x)$이다.

다음이 성립한다. $n$은 $0$ 이상인 정수이다.

1. (코사인의 $n$배각) 모든 실수 $\theta$에서 $\operatorname{Cheb}_n(\cos \theta) = \cos(n\theta)$이다. 따라서 $-1 \le x \le 1$이면 $\operatorname{Cheb}_n(x) = \cos(n \arccos x)$이다.
2. (차수, 대칭, 끝점의 값)
   - (i) $\deg \operatorname{Cheb}_n = n$이다. 최고차계수는 $n \ge 1$이면 $2^{n-1}$이고 $n = 0$이면 $1$이다.
   - (ii) 모든 실수 $x$에서 $\operatorname{Cheb}_n(-x) = (-1)^n \operatorname{Cheb}_n(x)$이다.
   - (iii) $\operatorname{Cheb}_n(1) = 1$이고 $\operatorname{Cheb}_n(-1) = (-1)^n$이다.
3. (근) $n \ge 1$이라 하고 $1 \le j \le n$인 정수 $j$에 대하여 $z_j = \cos\dfrac{(2j - 1)\pi}{2n}$로 두자. 그러면 $-1 < z_n < \cdots < z_1 < 1$이고, $\operatorname{Cheb}_n$의 근은 정확히 $z_1, \dots, z_n$이며 그 중복도는 모두 $1$이다. 또
   $$
   \begin{aligned}
   &\operatorname{Cheb}_n \\
   &\quad = 2^{n-1}(t - z_1) \cdots (t - z_n)
   \end{aligned}
   $$
   이다.
4. ($[-1, 1]$에서의 크기) $-1 \le x \le 1$이면 $|\operatorname{Cheb}_n(x)| \le 1$이다. $n \ge 1$이라 하고 $0 \le j \le n$인 정수 $j$에 대하여 $\eta_j = \cos\dfrac{j\pi}{n}$로 두면
   $$
   -1 = \eta_n < \cdots < \eta_1 < \eta_0 = 1
   $$
   이고 $\operatorname{Cheb}_n(\eta_j) = (-1)^j$이다. $-1 \le x \le 1$이고 $|\operatorname{Cheb}_n(x)| = 1$인 실수 $x$는 $\eta_0, \dots, \eta_n$뿐이다.
5. ($[-1, 1]$ 밖에서의 값)
   - (i) $y$가 $0$이 아닌 실수이면
     $$
     \begin{aligned}
     &\operatorname{Cheb}_n\Bigl(\frac{y + y^{-1}}{2}\Bigr) \\
     &\quad = \frac{y^n + y^{-n}}{2}
     \end{aligned}
     $$
     이다.
   - (ii) $|x| \ge 1$이면
     $$
     \begin{aligned}
     &\operatorname{Cheb}_n(x) \\
     &\quad = \tfrac{1}{2}\bigl(x + \sqrt{x^2 - 1}\bigr)^n \\
     &\qquad + \tfrac{1}{2}\bigl(x - \sqrt{x^2 - 1}\bigr)^n
     \end{aligned}
     $$
     이다.
   - (iii) 모든 실수 $s$에서 $\operatorname{Cheb}_n(\cosh s) = \cosh(ns)$이다.
   - (iv) $x \ge 1$이면 $\operatorname{Cheb}_n(x) \ge 1$이고 $\operatorname{Cheb}_n(x) \ge \tfrac{1}{2}\bigl(x + \sqrt{x^2 - 1}\bigr)^n$이다. $|x| \ge 1$이면 $|\operatorname{Cheb}_n(x)| \ge 1$이고, $|x| > 1$이고 $n \ge 1$이면 $|\operatorname{Cheb}_n(x)| > 1$이다.
:::

:::english
Polynomial functions, the power functions $t^k$ and $\mathcal{P}_n$ are those of the entry on polynomial functions, and the product of functions is that of the entry on products of polynomial functions. The degree $\deg$ and the leading coefficient are those of the entry on coefficients and degree, roots those of the entry on the number of roots, and multiplicity that of the entry on the multiplicity of a root. The function $\cos$ is that of the entry on cosine and sine, $\pi$ that of the entry on pi, $\arccos$ that of the entry on the inverse cosine, and $\cosh$ that of the entry on the hyperbolic cosine and sine. The square root $\sqrt{a}$ is that of the entry on the existence of square roots, powers are those of the entry on powers of a real number, and for $y \ne 0$ we write $y^{-n}$ for $(y^{-1})^n$.

**Chebyshev polynomials.** There is exactly one sequence $(\operatorname{Cheb}_n)_{n \ge 0}$ of polynomial functions satisfying the following, for every integer $n \ge 0$.
$$
\begin{aligned}
\operatorname{Cheb}_0 &= t^0, \qquad \operatorname{Cheb}_1 = t, \\
\operatorname{Cheb}_{n+2} &= 2t \operatorname{Cheb}_{n+1} - \operatorname{Cheb}_n
\end{aligned}
$$
We call $\operatorname{Cheb}_n$ the $n$th **Chebyshev polynomial**. That is, $\operatorname{Cheb}_0(x) = 1$, $\operatorname{Cheb}_1(x) = x$ and $\operatorname{Cheb}_{n+2}(x) = 2x \operatorname{Cheb}_{n+1}(x) - \operatorname{Cheb}_n(x)$ for every real $x$.

The following hold. Here $n$ is an integer with $n \ge 0$.

1. (Cosine of $n$ times an angle) $\operatorname{Cheb}_n(\cos \theta) = \cos(n\theta)$ for every real $\theta$. Hence $\operatorname{Cheb}_n(x) = \cos(n \arccos x)$ for $-1 \le x \le 1$.
2. (Degree, symmetry, values at the endpoints)
   - (i) $\deg \operatorname{Cheb}_n = n$. The leading coefficient is $2^{n-1}$ if $n \ge 1$, and $1$ if $n = 0$.
   - (ii) $\operatorname{Cheb}_n(-x) = (-1)^n \operatorname{Cheb}_n(x)$ for every real $x$.
   - (iii) $\operatorname{Cheb}_n(1) = 1$ and $\operatorname{Cheb}_n(-1) = (-1)^n$.
3. (Roots) Let $n \ge 1$ and put $z_j = \cos\dfrac{(2j - 1)\pi}{2n}$ for integers $1 \le j \le n$. Then $-1 < z_n < \cdots < z_1 < 1$, the roots of $\operatorname{Cheb}_n$ are exactly $z_1, \dots, z_n$, and all of them have multiplicity $1$. Moreover
   $$
   \begin{aligned}
   &\operatorname{Cheb}_n \\
   &\quad = 2^{n-1}(t - z_1) \cdots (t - z_n).
   \end{aligned}
   $$
4. (Size on $[-1, 1]$) If $-1 \le x \le 1$ then $|\operatorname{Cheb}_n(x)| \le 1$. Let $n \ge 1$ and put $\eta_j = \cos\dfrac{j\pi}{n}$ for integers $0 \le j \le n$; then
   $$
   -1 = \eta_n < \cdots < \eta_1 < \eta_0 = 1
   $$
   and $\operatorname{Cheb}_n(\eta_j) = (-1)^j$. The only real $x$ with $-1 \le x \le 1$ and $|\operatorname{Cheb}_n(x)| = 1$ are $\eta_0, \dots, \eta_n$.
5. (Values outside $[-1, 1]$)
   - (i) If $y$ is a nonzero real number, then
     $$
     \begin{aligned}
     &\operatorname{Cheb}_n\Bigl(\frac{y + y^{-1}}{2}\Bigr) \\
     &\quad = \frac{y^n + y^{-n}}{2}.
     \end{aligned}
     $$
   - (ii) If $|x| \ge 1$, then
     $$
     \begin{aligned}
     &\operatorname{Cheb}_n(x) \\
     &\quad = \tfrac{1}{2}\bigl(x + \sqrt{x^2 - 1}\bigr)^n \\
     &\qquad + \tfrac{1}{2}\bigl(x - \sqrt{x^2 - 1}\bigr)^n.
     \end{aligned}
     $$
   - (iii) $\operatorname{Cheb}_n(\cosh s) = \cosh(ns)$ for every real $s$.
   - (iv) If $x \ge 1$, then $\operatorname{Cheb}_n(x) \ge 1$ and $\operatorname{Cheb}_n(x) \ge \tfrac{1}{2}\bigl(x + \sqrt{x^2 - 1}\bigr)^n$. If $|x| \ge 1$, then $|\operatorname{Cheb}_n(x)| \ge 1$; if $|x| > 1$ and $n \ge 1$, then $|\operatorname{Cheb}_n(x)| > 1$.
:::

## 직관

$\cos(2\theta) = 2(\cos\theta)^2 - 1$이고 $\cos(3\theta) = 4(\cos\theta)^3 - 3\cos\theta$입니다. $\cos(n\theta)$는 언제나 $\cos\theta$의 다항식으로 쓸 수 있고, 그 다항식이 $\operatorname{Cheb}_n$입니다. 점화식은 코사인의 덧셈정리에서 바로 나옵니다.

그래서 $[-1, 1]$ 위의 $\operatorname{Cheb}_n$은 코사인의 물결을 $x = \cos\theta$로 구부려 놓은 것입니다. $n \ge 1$일 때 $\theta$가 $0$에서 $\pi$까지 가는 동안 $\cos(n\theta)$는 $1$과 $-1$ 사이를 $n$번 오르내립니다. 물결의 높이는 모두 같고, 꼭대기와 바닥은 양 끝점을 넣어 모두 $n + 1$곳입니다. $\theta$를 같은 간격으로 나눈 점을 $\cos$으로 옮기면 양 끝 가까이에 더 빽빽하게 모이므로, 근도 끝 가까이에 더 촘촘합니다.

$[-1, 1]$ 밖에서는 모습이 달라집니다. $x = (y + y^{-1})/2$로 놓으면 $\operatorname{Cheb}_n(x)$는 $y^n$과 $y^{-n}$의 평균입니다. $|x| > 1$이면 $y$를 $|y| > 1$로 잡을 수 있으므로 이 값은 $n$이 커질 때 거듭제곱의 빠르기로 커집니다. 안에서는 $1$을 넘지 않으면서 밖에서는 빨리 커진다는 두 성질이 이 다항식을 쓰는 까닭입니다.

## 증명

:::idea
(1)과 (5)(i)은 같은 꼴의 논증이다. $\cos(n\theta)$와 $(y^n + y^{-n})/2$가 모두 $\operatorname{Cheb}_n$의 값과 같은 점화식을 만족하고 처음 두 항이 같다. (3)과 (4)는 (1)에서 코사인의 값이 $0$이거나 $\pm 1$인 각을 찾으면 되고, 근의 개수가 차수를 넘지 못한다는 것이 다른 근이 없음을 말해 준다.
:::

:::hint
$\cos((n+2)\theta)$와 $\cos(n\theta)$를 각각 $(n+1)\theta$와 $\theta$의 합과 차로 보고 더해 보라.
:::

:::hint
(5)(ii)에서 $y = x + \sqrt{x^2 - 1}$로 두면 $y^{-1}$은 무엇인가?
:::

:::proof
**정의.** 다항함수의 순서쌍 $(u, v)$를 $(v,\ 2tv - u)$로 보내는 것은 다항함수의 순서쌍 전체의 집합에서 자기 자신으로의 함수이다([[product-of-polynomial-functions|다항함수의 곱]]의 (4), [[polynomial-function|다항함수]]의 (5)). [[recursion-theorem|재귀 정리]]를 첫 항 $(t^0, t)$에 쓰면 순서쌍의 열이 정확히 하나 정해진다. $(\operatorname{Cheb}_n)$이 조건을 만족하는 것은 정확히 $(\operatorname{Cheb}_n, \operatorname{Cheb}_{n+1})$이 이 열의 $n + 1$번째 항일 때이므로, 그런 열이 정확히 하나 있다.

아래의 (1), (2), (5)(i)은 연속한 두 번호에서 다음 번호로 가는 [[strong-induction|강한 귀납법]]으로 보인다.

**(1).** $n = 0$, $1$이면 분명하다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1), (2)를 $(n+1)\theta$와 $\theta$에 쓰고 두 식을 더하면
$$
\begin{aligned}
&\cos((n+2)\theta) + \cos(n\theta) \\
&\quad = 2\cos\theta \cos((n+1)\theta)
\end{aligned}
$$
이다. 따라서 $n$과 $n + 1$에서 성립하면
$$
\begin{aligned}
&\operatorname{Cheb}_{n+2}(\cos\theta) \\
&\quad = 2\cos\theta\cos((n+1)\theta) - \cos(n\theta) \\
&\quad = \cos((n+2)\theta)
\end{aligned}
$$
이다. $-1 \le x \le 1$이면 [[inverse-cosine|아크코사인]]의 (2)에 의해 $x = \cos(\arccos x)$이므로 둘째 문장을 얻는다.

**(2).** (i) $n = 0$, $1$이면 분명하다. $n$과 $n + 1$에서 성립하면 $2t\operatorname{Cheb}_{n+1}$은 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 (5)에 의해 차수가 $n + 2$이고 최고차계수가 $2 \cdot 2^n = 2^{n+1}$이다. $\operatorname{Cheb}_n$의 차수 $n$은 $n + 2$보다 작으므로 같은 항목의 (6)(iii)에 의해 $\operatorname{Cheb}_{n+2}$의 차수와 최고차계수도 그것과 같다.

(ii) $n = 0$, $1$이면 분명하고, $n$과 $n + 1$에서 성립하면
$$
\begin{aligned}
&\operatorname{Cheb}_{n+2}(-x) \\
&\quad = -2x(-1)^{n+1}\operatorname{Cheb}_{n+1}(x) \\
&\qquad - (-1)^n \operatorname{Cheb}_n(x) \\
&\quad = (-1)^{n+2} \operatorname{Cheb}_{n+2}(x)
\end{aligned}
$$
이다. (iii) (1)에 $\theta = 0$을 넣으면 $\operatorname{Cheb}_n(1) = \cos 0 = 1$이고, (ii)에서 $\operatorname{Cheb}_n(-1) = (-1)^n$이다.

**(3).** $\theta_j = (2j-1)\pi/(2n)$로 두면 $0 < \theta_1 < \cdots < \theta_n < \pi$이다. 아크코사인의 (1)에 의해 $\cos$은 $[0, \pi]$에서 순감소이고 $\cos 0 = 1$, $\cos\pi = -1$이므로 $-1 < z_n < \cdots < z_1 < 1$이다. (1)에 의해 $\operatorname{Cheb}_n(z_j) = \cos\bigl(j\pi - \tfrac{\pi}{2}\bigr)$이고, 이것은 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)에 의해 $0$이다. 그러므로 $z_1, \dots, z_n$은 $\operatorname{Cheb}_n$의 서로 다른 근이다. 차수가 $n$이므로 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 (7)(i)에 의해 다른 근은 없다. [[multiplicity-of-a-root|근의 중복도]]의 (2)에 의해 각 근의 중복도는 $1$ 이상이고, (6)에 의해 중복도의 합은 $n$ 이하이므로 모두 $1$이다. 이때 (6)의 등호가 성립하므로 $\operatorname{Cheb}_n = (t - z_1)\cdots(t - z_n)\,g$이고 $g$는 상수함수이다. 최고차계수를 견주면 (2)(i)에 의해 $g$의 값은 $2^{n-1}$이다.

**(4).** $-1 \le x \le 1$이면 $\theta = \arccos x$에 대하여 $\operatorname{Cheb}_n(x) = \cos(n\theta)$이고, [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 절댓값이 $1$ 이하이다. $n \ge 1$이라 하자. 각 $j\pi/n$은 $0$에서 $\pi$까지 $j$를 따라 커지므로 $\eta_j$의 순서는 (3)과 같은 까닭으로 나온다. $\operatorname{Cheb}_n(\eta_j) = \cos(j\pi)$이고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)의 $\cos(u + \pi) = -\cos u$를 $j$번 쓰면 이 값은 $(-1)^j$이다. 거꾸로 $|\cos(n\theta)| = 1$이면 $(\cos(n\theta))^2 + (\sin(n\theta))^2 = 1$에서 $\sin(n\theta) = 0$이고, 주기성의 (5)에 의해 어떤 정수 $j$에서 $n\theta = j\pi$이다. $0 \le \theta \le \pi$이므로 $0 \le j \le n$이고 $x = \cos\theta = \eta_j$이다.

**(5).** (i) $x = (y + y^{-1})/2$로 두자. $n = 0$, $1$이면 분명하다. $n$과 $n + 1$에서 성립하면
$$
\begin{aligned}
&2x \cdot \tfrac{1}{2}\bigl(y^{n+1} + y^{-(n+1)}\bigr) \\
&\quad = \tfrac{1}{2}\bigl(y + y^{-1}\bigr)\bigl(y^{n+1} + y^{-(n+1)}\bigr) \\
&\quad = \tfrac{1}{2}\bigl(y^{n+2} + y^{-n} + y^n + y^{-(n+2)}\bigr)
\end{aligned}
$$
이고, 여기서 $\operatorname{Cheb}_n(x) = \tfrac{1}{2}(y^n + y^{-n})$을 빼면 $n + 2$의 식이다.

(ii) $|x| \ge 1$이면 $x^2 - 1 \ge 0$이다. $y = x + \sqrt{x^2 - 1}$로 두면
$$
\begin{aligned}
&y\,\bigl(x - \sqrt{x^2 - 1}\bigr) \\
&\quad = x^2 - (x^2 - 1) = 1
\end{aligned}
$$
이므로 $y \ne 0$이고 $y^{-1} = x - \sqrt{x^2 - 1}$이다. $(y + y^{-1})/2 = x$이므로 (i)이 결론이다.

(iii) $y = \exp(s)$로 두면 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (2), (3)에 의해 $y^{-1} = \exp(-s)$, $y^n = \exp(ns)$, $y^{-n} = \exp(-ns)$이다. $\cosh$의 정의에 의해 (i)이 결론이다.

(iv) $x \ge 1$이라 하고 (ii)의 $y$를 쓰자. $y \ge 1$이고 $y^{-1} > 0$이므로 $\operatorname{Cheb}_n(x) \ge \tfrac{1}{2}y^n$이다. $c = y^n > 0$에 대하여 $c + c^{-1} - 2 = (c - 1)^2 c^{-1} \ge 0$이므로 $\operatorname{Cheb}_n(x) \ge 1$이다. $x > 1$이고 $n \ge 1$이면 $y > 1$이고 $c > 1$이므로 $\operatorname{Cheb}_n(x) > 1$이다. $x \le -1$일 때는 (2)(ii)에 의해 $|\operatorname{Cheb}_n(x)| = \operatorname{Cheb}_n(-x)$이므로 앞의 경우에서 나온다.
:::

## 예시와 반례

:::example[처음 여섯 체비쇼프 다항식]
점화식을 되풀이해 쓰면 다음을 얻습니다.

- $\operatorname{Cheb}_0(x) = 1$이고 $\operatorname{Cheb}_1(x) = x$
- $\operatorname{Cheb}_2(x) = 2x^2 - 1$
- $\operatorname{Cheb}_3(x) = 4x^3 - 3x$
- $\operatorname{Cheb}_4(x) = 8x^4 - 8x^2 + 1$
- $\operatorname{Cheb}_5(x) = 16x^5 - 20x^3 + 5x$

$\operatorname{Cheb}_2$와 $\operatorname{Cheb}_3$은 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 배각 공식과 3배각 공식입니다. 번호가 짝수이면 짝수 차수의 항만, 홀수이면 홀수 차수의 항만 나오는 것이 (2)(ii)입니다. $\operatorname{Cheb}_3$의 근은 $\sqrt{3}/2$, $0$, $-\sqrt{3}/2$이고, 값이 $1$이나 $-1$인 $[-1, 1]$의 점은 $1$, $1/2$, $-1/2$, $-1$입니다.
:::

:::example[두 제곱근으로 적은 점에서의 값]
$1 < \kappa$인 실수 $\kappa$에 대하여 $y = (\sqrt{\kappa} + 1)/(\sqrt{\kappa} - 1)$로 두면
$$
\begin{aligned}
\frac{y + y^{-1}}{2} &= \frac{(\sqrt{\kappa} + 1)^2 + (\sqrt{\kappa} - 1)^2}{2(\kappa - 1)} \\
&= \frac{\kappa + 1}{\kappa - 1}
\end{aligned}
$$
입니다. (5)(i)에 의해 $\operatorname{Cheb}_n\bigl(\tfrac{\kappa + 1}{\kappa - 1}\bigr) = \tfrac{1}{2}(y^n + y^{-n})$입니다. $\kappa = 9$이면 $y = 2$이고 점은 $5/4$이므로 $\operatorname{Cheb}_3(5/4) = \tfrac{1}{2}(8 + \tfrac{1}{8}) = 65/16$입니다. $4x^3 - 3x$에 $5/4$를 바로 넣어도 $125/16 - 60/16 = 65/16$입니다.
:::

:::counterexample[구간 밖의 점 2에서의 크기]
(4)의 $|\operatorname{Cheb}_n(x)| \le 1$은 $[-1, 1]$에서만 하는 말입니다. $x = 2$에서 $\operatorname{Cheb}_0, \dots, \operatorname{Cheb}_5$의 값은 차례로 $1$, $2$, $7$, $26$, $97$, $362$입니다. (5)(ii)에 의해 이 값은 $\tfrac{1}{2}\bigl((2 + \sqrt{3})^n + (2 - \sqrt{3})^n\bigr)$입니다.
:::

:::counterexample[사인은 코사인의 다항함수가 아니다]
$\cos(n\theta)$는 $\cos\theta$의 다항함수이지만, 모든 실수 $\theta$에서 $\sin\theta = p(\cos\theta)$인 다항함수 $p$는 없습니다. $\cos$은 $\pi/2$와 $-\pi/2$에서 같은 값 $0$을 갖는데 $\sin$의 값은 $1$과 $-1$로 다르기 때문입니다.
:::

## 확인 질문

:::check[8x³ − 6x − 1의 근]
세 수 $\cos(\pi/9)$, $\cos(5\pi/9)$, $\cos(7\pi/9)$가 $8x^3 - 6x - 1$의 근 전체임을 보일 수 있나요?

$8x^3 - 6x - 1 = 2\operatorname{Cheb}_3(x) - 1$입니다. (1)에 의해 $x = \cos\theta$이면 이 값은 $2\cos(3\theta) - 1$이고, $\theta = \pi/9$, $5\pi/9$, $7\pi/9$이면 $3\theta = \pi/3$, $5\pi/3$, $7\pi/3$이므로 $\cos(3\theta) = 1/2$입니다. $\cos$은 $[0, \pi]$에서 순감소이므로 세 수는 서로 다르고, 차수가 $3$이므로 다른 근은 없습니다.
:::

:::check[번호의 곱과 합성]
모든 $m, n \ge 0$과 모든 실수 $x$에서 $\operatorname{Cheb}_m(\operatorname{Cheb}_n(x)) = \operatorname{Cheb}_{mn}(x)$일까요?

그렇습니다. $x = \cos\theta$이면 양쪽이 모두 $\cos(mn\theta)$이므로 $[-1, 1]$에서 같습니다. $|x| > 1$이면 (5)(ii)의 $y$로 $x = (y + y^{-1})/2$라 쓸 수 있고, (5)(i)을 두 번 쓰면 왼쪽은 $\operatorname{Cheb}_m\bigl(\tfrac{1}{2}(y^n + y^{-n})\bigr) = \tfrac{1}{2}(y^{mn} + y^{-mn})$으로 오른쪽과 같습니다.
:::

:::check[번호가 0일 때]
(4)에서 $n \ge 1$이라는 조건을 빼면 무엇이 달라지나요?

$\operatorname{Cheb}_0$은 값이 $1$인 상수함수이므로 $[-1, 1]$의 모든 점에서 절댓값이 $1$입니다. 그런 점이 $n + 1 = 1$개뿐이라는 말은 거짓입니다. $|\operatorname{Cheb}_0(x)| \le 1$이라는 첫 문장은 그대로 참입니다.
:::
