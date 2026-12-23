---
title: 가우스–르장드르 구적과 가우스–체비쇼프 구적
title_en: Gauss–Legendre and Gauss–Chebyshev Quadrature
aliases: [가우스-르장드르 구적, 가우스-체비쇼프 구적, 가우스 구적의 예, Gauss–Legendre quadrature, Gauss–Chebyshev quadrature]
kind: theorem
field: numerical-analysis
msc: ["65D32", "33C45"]
level: undergrad
summary: 가중치가 1 인 가우스 구적의 마디와 무게를 구간 [−1, 1] 에서 구해 아무 닫힌구간으로 옮기고, 점이 하나, 둘, 셋일 때의 공식을 적는다. 체비쇼프 가중치에서는 무게가 모두 같다는 것을 증명한다.
requires: [gauss-quadrature, error-of-gauss-quadrature, legendre-polynomials, orthogonal-polynomials, roots-of-orthogonal-polynomials, chebyshev-polynomials, weight-function, polynomial-interpolation, change-of-variables, square-root-exists, telescoping-sum, linearity-and-order-of-finite-sums, cosine-and-sine, definition-of-pi, trigonometric-addition-formulas, periodicity-of-trigonometric-functions, natural-logarithm]
proof: full
sources:
  - ref: dionne-numerical-analysis
    loc: "Gauss-Legendre quadrature, diff_int.tex:1802–1865; Gauss-Chebyshev quadrature, diff_int.tex:1867–1900; Gaussian Quadrature, diff_int.tex:1683–1713; Exercises, diff_int.tex:4226–4379"
    checked: original
    note: "1802–1838행이 가우스–르장드르 구적의 정의와 점이 둘에서 다섯일 때의 마디와 무게의 소수 표이고, 1858–1865행의 비고가 (1)의 치환이다. 1683–1713행은 점이 둘일 때의 공식을 연립방정식으로 구한다. 1867–1881행이 (3)이고, 무게가 모두 π/n 이라는 것은 보일 수 있다고만 한다. 4226–4379행의 연습문제는 두 공식으로 적분을 어림하거나 정확히 구하는 문제들이다. 1882–1900행의 예와 4350–4370행의 풀이는 다항식을 가우스–체비쇼프 구적으로 정확히 적분하고, 확인 질문 '코사인으로 적은 삼차식의 적분'과 같은 방식이다. 그 풀이는 cos(π/6) 을 √2/3 으로 적어 128π/243 을 얻는데, √3/2 로 셈하면 6π 이다."
  - ref: vaes-numerical-analysis
    loc: "Methods with non-equidistant nodes, notes/mainmatter/numerical_integration.typ:725–876"
    checked: original
    note: "751행이 가우스–르장드르 구적이라는 이름을 붙이고, 752–765행의 예가 (2)의 n = 2 인 경우를 마디와 무게의 연립방정식을 풀어 얻는다. 이 항목은 직교다항식의 근에서 얻는다."
  - ref: mathlib4-numerical-analysis
    loc: "integral_eq_sumZeroes, Mathlib/Analysis/SpecialFunctions/Trigonometric/Chebyshev/ChebyshevGauss.lean:109; sumZeroes_T_of_not_dvd, 같은 파일:85"
    checked: original
    note: "(3)의 정확도가 형식 증명으로 있다. 체비쇼프 다항식마다 마디에서의 값의 합을 복소 지수함수의 합으로 구한다. 이 항목은 무게를 직교다항식의 값으로 적은 식에서 구한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$G_n$과 마디, 무게는 [[gauss-quadrature|가우스 구적]]의 것이고 $n \ge 1$은 정수이다. $\operatorname{Leg}_n$은 [[legendre-polynomials|르장드르 다항식]], $\operatorname{Cheb}_n$은 [[chebyshev-polynomials|체비쇼프 다항식]]의 것이다.

**가우스–르장드르 구적.** 가중치가 값이 $1$인 상수함수일 때의 가우스 구적을 **가우스–르장드르 구적**(Gauss–Legendre quadrature)이라 한다. $(-1, 1)$에서의 마디를 $z_1 < \cdots < z_n$, 무게를 $\lambda_1, \dots, \lambda_n$으로 쓴다. $z_1, \dots, z_n$은 $\operatorname{Leg}_n$의 근이다.

**가우스–체비쇼프 구적.** $(-1, 1)$에서 $w(x) = 1/\sqrt{1 - x^2}$일 때의 가우스 구적을 **가우스–체비쇼프 구적**(Gauss–Chebyshev quadrature)이라 한다.

1. (가중치 $1$의 구간 옮기기와 무게)
   - (i) $a < b$가 실수이고 $c = \dfrac{a + b}{2}$, $h = \dfrac{b - a}{2}$이면, $(a, b)$에서의 $n$점 가우스–르장드르 구적의 마디는 $c + hz_j$이고 무게는 $h\lambda_j$이다. 곧
     $$
     G_n(f) = h\sum_{j=1}^{n} \lambda_jf(c + hz_j)
     $$
     이다.
   - (ii) 모든 $j$에서
     $$
     \frac{1}{\lambda_j} = \sum_{k=0}^{n-1} \frac{2k + 1}{2}\operatorname{Leg}_k(z_j)^2
     $$
     이다.
2. (점이 하나, 둘, 셋일 때) $(-1, 1)$에서의 $n$점 가우스–르장드르 구적은 다음과 같다.
   - (i) $n = 1$이면 $G_1(f) = 2f(0)$이다.
   - (ii) $n = 2$이면
     $$
     \begin{aligned}
     G_2(f) &= f\Bigl(-\frac{1}{\sqrt{3}}\Bigr) \\
     &\quad + f\Bigl(\frac{1}{\sqrt{3}}\Bigr)
     \end{aligned}
     $$
     이다.
   - (iii) $n = 3$이면 $s = \sqrt{3/5}$에 대하여
     $$
     \begin{aligned}
     G_3(f) &= \tfrac{5}{9}f(-s) + \tfrac{8}{9}f(0) \\
     &\quad + \tfrac{5}{9}f(s)
     \end{aligned}
     $$
     이다.
3. (**체비쇼프 가중치의 무게는 모두 같다**) $1 \le j \le n$에 대하여 $\theta_j = \dfrac{(2j - 1)\pi}{2n}$로 두면, $n$점 가우스–체비쇼프 구적은
   $$
   G_n(f) = \frac{\pi}{n}\sum_{j=1}^{n} f(\cos\theta_j)
   $$
   이다. 따라서 $f \in \mathcal{P}_{2n-1}$이면
   $$
   \begin{aligned}
   &\int_{-1}^1 \frac{f(x)}{\sqrt{1 - x^2}}\,dx \\
   &\quad = \frac{\pi}{n}\sum_{j=1}^{n} f(\cos\theta_j)
   \end{aligned}
   $$
   이다.
:::

:::english
$G_n$, nodes and weights are those of the entry on Gaussian quadrature, and $n \ge 1$ is an integer. $\operatorname{Leg}_n$ is that of the entry on Legendre polynomials and $\operatorname{Cheb}_n$ that of the entry on Chebyshev polynomials.

**Gauss–Legendre quadrature.** The Gaussian quadrature for the weight that is constantly $1$ is called **Gauss–Legendre quadrature**. We write $z_1 < \cdots < z_n$ for its nodes on $(-1, 1)$ and $\lambda_1, \dots, \lambda_n$ for its weights. $z_1, \dots, z_n$ are the roots of $\operatorname{Leg}_n$.

**Gauss–Chebyshev quadrature.** The Gaussian quadrature for $w(x) = 1/\sqrt{1 - x^2}$ on $(-1, 1)$ is called **Gauss–Chebyshev quadrature**.

1. (Moving the interval and the weights for the weight function $1$)
   - (i) If $a < b$ are real numbers, $c = \dfrac{a + b}{2}$ and $h = \dfrac{b - a}{2}$, then the nodes of the $n$-point Gauss–Legendre quadrature on $(a, b)$ are $c + hz_j$ and its weights are $h\lambda_j$. That is,
     $$
     G_n(f) = h\sum_{j=1}^{n} \lambda_jf(c + hz_j).
     $$
   - (ii) For every $j$,
     $$
     \frac{1}{\lambda_j} = \sum_{k=0}^{n-1} \frac{2k + 1}{2}\operatorname{Leg}_k(z_j)^2.
     $$
2. (One, two and three points) The $n$-point Gauss–Legendre quadrature on $(-1, 1)$ is as follows.
   - (i) For $n = 1$, $G_1(f) = 2f(0)$.
   - (ii) For $n = 2$,
     $$
     \begin{aligned}
     G_2(f) &= f\Bigl(-\frac{1}{\sqrt{3}}\Bigr) \\
     &\quad + f\Bigl(\frac{1}{\sqrt{3}}\Bigr).
     \end{aligned}
     $$
   - (iii) For $n = 3$, with $s = \sqrt{3/5}$,
     $$
     \begin{aligned}
     G_3(f) &= \tfrac{5}{9}f(-s) + \tfrac{8}{9}f(0) \\
     &\quad + \tfrac{5}{9}f(s).
     \end{aligned}
     $$
3. (**The weights for the Chebyshev weight are all equal**) Put $\theta_j = \dfrac{(2j - 1)\pi}{2n}$ for $1 \le j \le n$. Then the $n$-point Gauss–Chebyshev quadrature is
   $$
   G_n(f) = \frac{\pi}{n}\sum_{j=1}^{n} f(\cos\theta_j).
   $$
   Hence if $f \in \mathcal{P}_{2n-1}$, then
   $$
   \begin{aligned}
   &\int_{-1}^1 \frac{f(x)}{\sqrt{1 - x^2}}\,dx \\
   &\quad = \frac{\pi}{n}\sum_{j=1}^{n} f(\cos\theta_j).
   \end{aligned}
   $$
:::

## 직관

가중치가 $1$이면 $n$마다 표 하나로 모든 구간을 다룰 수 있습니다. $[-1, 1]$의 마디와 무게를 한 번 구해 두고, 마디는 일차함수로 옮기고 무게에는 길이의 비 $h$를 곱하면 됩니다. 일차함수를 합성해도 다항함수의 차수가 올라가지 않으므로 정확도도 그대로 옮겨집니다.

점이 둘이나 셋일 때는 대칭만으로도 무게가 거의 정해집니다. 무게의 합이 $2$이고 서로 마주 보는 두 무게가 같습니다. 점이 셋일 때는 $x^2$의 적분을 맞추는 조건 하나만 더 있으면 됩니다.

체비쇼프 가중치에서는 $x = \cos\theta$로 바꾸면 적분이 $\int_0^\pi f(\cos\theta)\,d\theta$가 됩니다. 마디 $\cos\theta_j$는 $\theta$가 $[0, \pi]$를 $n$등분한 작은 구간의 가운데 점일 때의 값입니다. 그러니 (3)은 등분한 구간의 가운데에서 잰 값의 평균에 길이 $\pi$를 곱한 것입니다. 이 단순한 평균이 차수 $2n - 1$까지 정확합니다.

## 증명

:::idea
(1)은 라그랑주 다항함수를 일차함수로 옮겨 적분한다. (2)는 근을 구한 뒤 대칭, 무게의 합, $x^2$의 적분으로 무게를 정한다. (3)은 무게를 직교다항식의 값으로 적은 식에 $\operatorname{Cheb}_k(\cos\theta) = \cos(k\theta)$를 넣는다.
:::

:::hint
(3)에서 $1/\omega$를 적으면 $(\cos(k\theta_j))^2$의 합이 나온다. 배각 공식으로 고치면 무엇이 $0$임을 보이면 되는가?
:::

:::hint
$2\sin\theta\cos(2k\theta)$는 두 사인의 차이다.
:::

:::proof
**(1).** (i) $(a, b)$에서 가중치 $1$의 $n$번째 직교다항식의 근은 르장드르 다항식의 (6)에 의해 $c + hz_1 < \cdots < c + hz_n$이다. $(-1, 1)$의 마디의 라그랑주 다항함수를 $\ell_j$라 하면, $x$에서의 값이 $\ell_j\bigl((x - c)/h\bigr)$인 함수는 $\mathcal{P}_{n-1}$에 들고 $c + hz_j$에서 $1$, 다른 마디에서 $0$이므로 $(a, b)$의 마디의 $j$번째 라그랑주 다항함수이다. [[change-of-variables|치환적분]]의 (3)에 의해
$$
\begin{aligned}
&\int_a^b \ell_j\Bigl(\frac{x - c}{h}\Bigr)\,dx \\
&\quad = h\int_{-1}^1 \ell_j(s)\,ds = h\lambda_j
\end{aligned}
$$
이다.

(ii) 르장드르 다항식의 (2)와 (3)에 의해 $p_k = \kappa_k^{-1}\operatorname{Leg}_k$이고 $\lVert \operatorname{Leg}_k \rVert_w^2 = \dfrac{2}{2k + 1}$이므로, $p_k(z_j)^2/\lVert p_k \rVert_w^2 = \dfrac{2k + 1}{2}\operatorname{Leg}_k(z_j)^2$이다. 이것을 가우스 구적의 (5)에 넣는다.

**(2).** 무게의 합은 $2$이고(가우스 구적의 (2)(ii)), 마주 보는 두 무게는 같다(가우스 구적의 (6)). $n = 1$이면 $\operatorname{Leg}_1 = t$의 근은 $0$이고 무게는 $2$이다. $n = 2$이면 $\operatorname{Leg}_2$의 근은 $x^2 = 1/3$에서 $\pm 1/\sqrt{3}$이고 두 무게는 모두 $1$이다. $n = 3$이면 $\operatorname{Leg}_3(x) = \tfrac{1}{2}x(5x^2 - 3)$의 근은 $-s$, $0$, $s$이다. $\lambda_1 = \lambda_3$이고, $t^2 \in \mathcal{P}_5$에서 정확하므로
$$
2\lambda_1\cdot\frac{3}{5} = \int_{-1}^1 x^2\,dx = \frac{2}{3}
$$
이다. 따라서 $\lambda_1 = \lambda_3 = \tfrac{5}{9}$이고 $\lambda_2 = 2 - \tfrac{10}{9} = \tfrac{8}{9}$이다.

**(3).** [[orthogonal-polynomials|직교다항식]]의 (8)에 의해 $p_n$은 $\operatorname{Cheb}_n$의 상수배이므로 마디는 $\operatorname{Cheb}_n$의 근이고, 체비쇼프 다항식의 (3)에 의해 $\cos\theta_1, \dots, \cos\theta_n$이다(큰 것부터 놓인 순서이다). $\cos\theta_j$에서의 무게를 $\omega$라 하자. 직교다항식의 (8)에 의해 $k \ge 1$이면 $p_k(x)^2/\lVert p_k \rVert_w^2 = \tfrac{2}{\pi}\operatorname{Cheb}_k(x)^2$이고, $k = 0$이면 이 값은 $\tfrac{1}{\pi}$이다. $\operatorname{Cheb}_k(\cos\theta) = \cos(k\theta)$와 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)을 써서 가우스 구적의 (5)를 적으면, $\theta = \theta_j$에서
$$
\begin{aligned}
\frac{\pi}{\omega} &= 1 + \sum_{k=1}^{n-1} 2(\cos(k\theta))^2 \\
&= 1 + \sum_{k=1}^{n-1} \bigl(1 + \cos(2k\theta)\bigr) \\
&= n + \sum_{k=1}^{n-1} \cos(2k\theta)
\end{aligned}
$$
이다. 마지막 합을 $C$라 하자. $n = 1$이면 빈 합이라 $C = 0$이다. $n \ge 2$라 하자. 덧셈정리의 (1), (2)에 의해
$$
\begin{aligned}
&2\sin\theta\cos(2k\theta) \\
&\quad = \sin((2k + 1)\theta) \\
&\qquad - \sin((2k - 1)\theta)
\end{aligned}
$$
이므로, [[telescoping-sum|망원 합]]의 (1)에 의해
$$
2\sin\theta\cdot C = \sin((2n - 1)\theta) - \sin\theta
$$
이다. $2n\theta = (2j - 1)\pi$이므로 $(2n - 1)\theta = (2j - 1)\pi - \theta$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 $\sin((2j - 1)\pi - \theta) = \sin(\pi - \theta) = \sin\theta$이므로 $2\sin\theta\cdot C = 0$이다. $0 < \theta < \pi$이고 $\sin$의 근은 $\pi$의 정수배뿐이므로(같은 항목의 (5)) $\sin\theta \ne 0$이고 $C = 0$이다. 따라서 $\omega = \pi/n$이다. 마지막 문장은 가우스 구적의 (1)이다.
:::

## 예시와 반례

:::example[자연로그 2의 값 가두기]
$f(x) = 1/(1 + x)$이면 $\int_0^1 f = \ln 2$입니다([[natural-logarithm|자연로그]]의 정의와 치환적분의 (3)). (1)과 (2)로 $[0, 1]$에서의 구적을 구하면
$$
\begin{gathered}
G_1(f) = \frac{2}{3}, \quad G_2(f) = \frac{9}{13}, \\
G_3(f) = \frac{131}{189}
\end{gathered}
$$
입니다. 예컨대 $G_2(f)$는 합이 $3$이고 곱이 $13/6$인 두 수 $1 + x_1$, $1 + x_2$의 역수의 평균입니다. $f^{(6)}(x) = 720(1 + x)^{-7}$은 $[0, 1]$에서 $0$과 $720$ 사이이므로, [[error-of-gauss-quadrature|가우스 구적의 오차와 수렴]]의 (1)과 (4)에 의해
$$
\frac{131}{189} \le \ln 2 \le \frac{131}{189} + \frac{1}{2800}
$$
입니다. 약 $0.69312$와 $0.69348$ 사이이고, 나눗셈 몇 번으로 얻은 증명된 부등식입니다.
:::

:::example[가우스–체비쇼프 구적의 세 점 공식]
$n = 3$이면 $\theta_j$는 $\pi/6$, $\pi/2$, $5\pi/6$이고 마디는 $\pm\sqrt{3}/2$와 $0$입니다. $f(x) = 1/(2 - x)$이면
$$
\begin{aligned}
G_3(f) &= \frac{\pi}{3}\Bigl(\frac{1}{2} + \frac{4}{4 - 3/4}\Bigr) \\
&= \frac{15\pi}{26}
\end{aligned}
$$
입니다. $f^{(6)}(x) = 720(2 - x)^{-7}$은 $[-1, 1]$에서 $0$과 $720$ 사이이므로, 가우스 구적의 오차와 수렴의 (1)과 (5)에 의해 $\int_{-1}^1 \dfrac{dx}{(2 - x)\sqrt{1 - x^2}}$는 $\tfrac{15\pi}{26}$ 이상 $\tfrac{15\pi}{26} + \tfrac{\pi}{32}$ 이하입니다.
:::

:::counterexample[가중치를 빠뜨린 체비쇼프 구적]
가우스–체비쇼프 구적은 $f$의 적분이 아니라 $f(x)/\sqrt{1 - x^2}$의 적분을 어림합니다. $f = 1$이면 $G_n(f) = \pi$이고, $\int_{-1}^1 1\,dx = 2$와 다릅니다.
:::

:::counterexample[무게가 모두 같지 않은 가우스–르장드르 구적]
점이 셋일 때 (2)의 무게는 $\tfrac{5}{9}$와 $\tfrac{8}{9}$로 서로 다릅니다. 같은 세 점에서 무게를 모두 $\tfrac{2}{3}$로 바꾸면 $x^2$에서 $\tfrac{2}{3}\cdot\tfrac{6}{5} = \tfrac{4}{5}$가 되어 적분 $\tfrac{2}{3}$와 다릅니다. (3)은 체비쇼프 가중치의 성질입니다.
:::

## 확인 질문

:::check[점을 하나 늘릴 때 다시 쓸 수 있는 값]
$G_n(f)$를 셈한 뒤 $G_{n+1}(f)$를 셈할 때, 앞에서 구한 $f$의 값을 다시 쓸 수 있나요?

하나도 쓸 수 없습니다. [[roots-of-orthogonal-polynomials|직교다항식의 근]]의 (2)에 의해 $p_n$과 $p_{n+1}$은 공통근이 없어서 마디가 하나도 겹치지 않습니다. $n = 1$과 $n = 3$처럼 번호가 둘 떨어지면 $0$과 같은 마디가 겹칠 수 있습니다.
:::

:::check[코사인으로 적은 삼차식의 적분]
(3)을 $n = 2$로 써서 $\int_0^\pi (1 + \cos\theta)^3\,d\theta$를 구해 보세요.

[[weight-function|가중치 함수]]의 (6)에 의해 이 적분은 $f(x) = (1 + x)^3$에 대한 $\int_{-1}^1 f(x)/\sqrt{1 - x^2}\,dx$입니다. $f \in \mathcal{P}_3$이고 마디는 $\pm 1/\sqrt{2}$입니다. 두 점에서의 값의 합은 $2 + 6\cdot\tfrac{1}{2} = 5$이므로 적분은 정확히 $\tfrac{5\pi}{2}$입니다.
:::
