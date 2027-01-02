---
title: 방사형 푸아송 방정식과 뉴턴의 정리
title_en: The Radial Poisson Equation and Newton's Theorem
aliases: [반지름만의 함수로 찾는 푸아송 방정식의 해, 뉴턴의 껍질 정리, radial solutions of the Poisson equation, Newton's shell theorem]
kind: method
field: partial-differential-equations
msc: ["35J05", "35C05", "31B10"]
level: grad
summary: "공이나 구면 껍질에서 자료와 경계값이 중심에서의 거리만으로 정해질 때, 푸아송 방정식을 거리에 대한 상미분방정식으로 바꾸어 두 번 적분해 푼다. 적분상수를 중심의 조건과 경계 조건으로 정하고, 껍질에 퍼진 자료가 밖에서는 한 점에 모인 것과 같고 안에서는 상수를 준다는 것을 확인한다."
requires: [norm-in-inner-product-space, open-ball, mean-value-theorem, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, natural-logarithm, k-times-continuously-differentiable, vector-fields-and-forms, integral-on-an-open-set, polar-coordinates-in-rn, maximum-principle-on-a-compact-set, fundamental-solution-of-the-laplacian, newtonian-potential-of-bounded-data]
sources:
  - ref: dionne-partial-differential-equations
    loc: "Fundamental Solutions 절, 반지름의 함수의 라플라시안, laplace.tex:695–701; Wave Equation in ℝⁿ 장, Higher Odd Dimensional Spaces 소절, wave_equ_Rn.tex:555–563; Cylindrical and Spherical Coordinates 소절, laplace.tex:5580–5581, 5742–5743"
    checked: original
    note: "출처는 반지름 r 의 함수의 라플라시안을 이계 도함수에 (n − 1)/r 배의 도함수를 더한 식으로 셈해 기본해의 증명에 쓴다. 이 항목은 같은 식을 푸아송 방정식을 푸는 절차의 출발점으로 쓴다. wave_equ_Rn.tex:555–563 은 그 식을 구면좌표의 라플라시안에서 얻는다. laplace.tex 의 두 곳은 반지름만의 조화함수를 3차원에서 C/r + D, 평면에서 C ln r + D 로 적으며, 예시 '껍질의 온도'의 해가 앞의 꼴이다."
  - ref: lebl-guide-complex-analysis
    loc: "7.2.1소절 The Dirichlet problem in a disc and the Poisson kernel, Exercise 7.2.8 (p.176)"
    checked: original
    note: "평면의 고리에서 안쪽 원의 값이 a, 바깥 원의 값이 b 인 조화함수를 구하는 문제이다. (1)의 (iii)에서 n = 2 이고 자료가 0 인 경우이며, 예시 '껍질의 온도'는 3차원에서 같은 문제를 푼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $B(0, r)$, $C(0, r)$는 [[open-ball|열린 공과 닫힌 공]]이다. 기본해 $\mathfrak{v}$와 수 $n\kappa_n$은 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]], $\operatorname{New}$는 [[newtonian-potential-of-bounded-data|유계인 자료의 뉴턴 퍼텐셜]], $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다. 중심은 원점으로 둔다. 다른 점이 중심이면 평행이동한다.

**쓸 수 있는 때.** 방정식은 $\operatorname{lap} u = f$이고 다음이 모두 성립할 때이다.

- 영역이 공 $B(0, b)$, 구면 껍질 $\{a < \lVert x \rVert < b\}$, 또는 공의 바깥 $\{\lVert x \rVert > a\}$이다.
- 자료가 $f(x) = F(\lVert x \rVert)$ 꼴이고 $F$는 연속이다. $F$가 유한 개의 반지름에서 뛰면 그 반지름에서 영역을 나누어 푼다.
- 경계 조건이 구면마다 상수이다.

**절차.**

- (단계 1) $u(x) = \varphi(r)$, $r = \lVert x \rVert$로 놓고 방정식을
  $$
  (r^{n-1}\varphi')' = r^{n-1}F(r)
  $$
  로 바꾼다.
- (단계 2) 한 번 적분해 $r^{n-1}\varphi'(r) = c_1 + \int r^{n-1}F$를 얻는다. 공이면 $0$부터, 껍질이면 편한 반지름부터 적분한다.
- (단계 3) 영역이 중심을 품으면 $c_1 = 0$으로 둔다. 중심을 품지 않으면 $c_1$을 남긴다.
- (단계 4) $r^{n-1}$으로 나누고 다시 적분해 $\varphi$를 얻는다. 상수 $c_2$가 더해진다.
- (단계 5) 경계 조건으로 남은 상수를 정한다. 구면에서 영역을 나누어 풀었으면 $\varphi$와 $\varphi'$의 값을 그 구면에서 맞춘다. 공의 바깥이면 무한대의 조건을 쓴다.
- (단계 6) 얻은 식을 방정식과 조건에 넣어 확인한다.

**안 되는 때.** 자료나 경계값이 방향에 따라 다르면 단계 1의 대입이 성립하지 않는다. 이때에는 구면조화함수로 나누어 푼다. 공이나 껍질이 아닌 영역에서도 쓰지 못한다. 경계에서 기울기만 주어지면 단계 2의 식이
$$
\begin{aligned}
&b^{n-1}\varphi'(b) - a^{n-1}\varphi'(a) \\
&\quad = \int_a^b s^{n-1}F(s)\,ds
\end{aligned}
$$
를 요구하므로(공이면 $a = 0$으로 읽어 $b^{n-1}\varphi'(b) = \int_0^b s^{n-1}F$), 주어진 기울기가 이 식에 맞지 않으면 해가 없고, 맞으면 해가 상수만큼 정해지지 않는다.

이 방법은 다음 사실에 기댄다.

1. (절차가 모든 해를 준다)
   - (i) $0 \le a < b \le \infty$, $F : (a, b) \to \mathbb{R}$가 연속이고 $r_0 \in (a, b)$라 하자. $\{a < \lVert x \rVert < b\}$에서 두 번 연속미분가능하고 $\lVert x \rVert$만으로 정해지며 $\operatorname{lap} u = f$인 $u$는 정확히 $u(x) = \varphi(\lVert x \rVert)$,
     $$
     \begin{aligned}
     &\varphi(r) = c_2 + \int_{r_0}^r s^{1-n} \\
     &\ \cdot \Bigl(c_1 + \int_{r_0}^s t^{n-1}F(t)\,dt\Bigr)\,ds
     \end{aligned}
     $$
     이다($c_1, c_2 \in \mathbb{R}$).
   - (ii) (중심이 있을 때) $0 < b \le \infty$이고 $F : [0, b) \to \mathbb{R}$가 연속이면, $B(0, b)$에서 두 번 연속미분가능하고 $\lVert x \rVert$만으로 정해지며 $\operatorname{lap} u = f$인 $u$는 정확히
     $$
     \begin{aligned}
     &\varphi(r) \\
     &\ = c_2 \\
     &\quad + \int_0^r s^{1-n} \\
     &\qquad\quad \cdot \int_0^s t^{n-1}F(t)\,dt\,ds
     \end{aligned}
     $$
     로 정한 $u(x) = \varphi(\lVert x \rVert)$이다($c_2 \in \mathbb{R}$). $s = 0$에서 안쪽의 값은 $0$으로 읽는다. 이때 $\partial_i\partial_ju(0) = \frac{\delta_{ij}}{n}F(0)$이다.
   - (iii) (경계값) $0 < a < b < \infty$이고 $F : [a, b] \to \mathbb{R}$가 연속이면, $\lVert x \rVert = a$에서 $\alpha$, $\lVert x \rVert = b$에서 $\beta$인 (i)의 해가 하나 있다. $F : [0, b] \to \mathbb{R}$가 연속이면 $\lVert x \rVert = b$에서 $\beta$인 (ii)의 해가 하나 있다. 이 해는, 닫힌 껍질이나 닫힌 공에서 연속이고 그 안에서 두 번 연속미분가능하며 같은 방정식과 경계값을 만족하는 함수 전체에서 하나뿐이다.
2. (**뉴턴의 정리**) $0 \le a < b < \infty$이고 $F : (a, b) \to \mathbb{R}$가 유계인 연속함수이며 $f$는 $\{a < \lVert y \rVert < b\}$에서 $f(y) = F(\lVert y \rVert)$로 정한 함수라 하자. $a \le r \le b$에서 $Q(r) = n\kappa_n\int_a^r s^{n-1}F(s)\,ds$로 두면 $Q(b) = \int f$이다.
   - (i) $\lVert x \rVert \ge b$이면 $\operatorname{New} f(x) = Q(b)\,\mathfrak{v}(x)$이다.
   - (ii) $\lVert x \rVert \le a$이면 $\operatorname{New} f(x)$는 $x$에 따르지 않는 상수 $n\kappa_n\int_a^b s^{n-1}F(s)\mathfrak{v}(se_1)\,ds$이다.
   - (iii) $a < \lVert x \rVert < b$이면 $\operatorname{grad}\operatorname{New} f(x) = Q(\lVert x \rVert)\operatorname{grad}\mathfrak{v}(x)$이다.
3. (밀도가 $1$인 공) $f = 1$이 $B(0, 1)$의 자료이면 $n \ne 2$일 때
   $$
   \begin{aligned}
   \operatorname{New} f(x) &= \frac{\lVert x \rVert^2}{2n} - \frac{1}{2(n-2)} \\
   &\qquad\qquad (\lVert x \rVert \le 1), \\
   \operatorname{New} f(x) &= -\frac{1}{n(n-2)\lVert x \rVert^{n-2}} \\
   &\qquad\qquad (\lVert x \rVert \ge 1)
   \end{aligned}
   $$
   이고, $n = 2$이면 $\lVert x \rVert \le 1$에서 $\frac14(\lVert x \rVert^2 - 1)$, $\lVert x \rVert \ge 1$에서 $\frac12\ln\lVert x \rVert$이다.
:::

:::english
Let $\mathfrak{v}$ be the fundamental solution of the Laplacian and $\operatorname{New}$ the Newtonian potential of bounded data. The centre is the origin.

**When to use it.** The equation is $\operatorname{lap} u = f$; the domain is a ball $B(0, b)$, a shell $\{a < \lVert x \rVert < b\}$ or the exterior $\{\lVert x \rVert > a\}$ of a ball; $f(x) = F(\lVert x \rVert)$ with $F$ continuous (if $F$ jumps at finitely many radii, split the domain there); and the boundary condition is constant on each sphere.

**Procedure.** (Step 1) Put $u(x) = \varphi(r)$, $r = \lVert x \rVert$, and rewrite the equation as $(r^{n-1}\varphi')' = r^{n-1}F(r)$. (Step 2) Integrate once: $r^{n-1}\varphi'(r) = c_1 + \int r^{n-1}F$. (Step 3) If the domain contains the centre, take $c_1 = 0$; otherwise keep $c_1$. (Step 4) Divide by $r^{n-1}$ and integrate again; a constant $c_2$ is added. (Step 5) Determine the constants from the boundary conditions. If the domain was split at a sphere, match $\varphi$ and $\varphi'$ there. For the exterior of a ball use the condition at infinity. (Step 6) Check the result in the equation and the conditions.

**When it fails.** If the data or the boundary values depend on the direction, step 1 is not possible, and one expands in spherical harmonics instead. The method does not apply to domains other than balls and shells. If only slopes are prescribed on the boundary, step 2 requires $b^{n-1}\varphi'(b) - a^{n-1}\varphi'(a) = \int_a^bs^{n-1}F(s)\,ds$ (for a ball read $a = 0$, so $b^{n-1}\varphi'(b) = \int_0^bs^{n-1}F$). If the slopes violate this there is no solution, and if they satisfy it the solution is determined only up to a constant.

The method rests on the following facts.

1. (The procedure gives all solutions) (i) Let $0 \le a < b \le \infty$, let $F : (a, b) \to \mathbb{R}$ be continuous and $r_0 \in (a, b)$. The $C^2$ functions $u$ on the shell that depend only on $\lVert x \rVert$ and satisfy $\operatorname{lap} u = f$ are exactly $u(x) = \varphi(\lVert x \rVert)$ with $\varphi(r) = c_2 + \int_{r_0}^rs^{1-n}\bigl(c_1 + \int_{r_0}^st^{n-1}F(t)\,dt\bigr)ds$. (ii) If $0 < b \le \infty$ and $F : [0, b) \to \mathbb{R}$ is continuous, those on $B(0, b)$ are exactly the ones with $\varphi(r) = c_2 + \int_0^rs^{1-n}\int_0^st^{n-1}F(t)\,dt\,ds$, the inner value at $s = 0$ being read as $0$; and $\partial_i\partial_ju(0) = \frac{\delta_{ij}}{n}F(0)$. (iii) If $0 < a < b < \infty$ and $F$ is continuous on $[a, b]$, there is exactly one solution in (i) with value $\alpha$ on $\lVert x \rVert = a$ and $\beta$ on $\lVert x \rVert = b$. If $F$ is continuous on $[0, b]$, there is exactly one in (ii) with value $\beta$ on $\lVert x \rVert = b$. It is the only function at all that is continuous on the closed shell or ball, $C^2$ inside, and satisfies the same equation and boundary values.
2. (Newton's theorem) Let $0 \le a < b < \infty$, let $F : (a, b) \to \mathbb{R}$ be bounded and continuous, $f(y) = F(\lVert y \rVert)$ on $\{a < \lVert y \rVert < b\}$, and $Q(r) = n\kappa_n\int_a^rs^{n-1}F(s)\,ds$ for $a \le r \le b$, so that $Q(b) = \int f$. (i) If $\lVert x \rVert \ge b$, then $\operatorname{New} f(x) = Q(b)\mathfrak{v}(x)$. (ii) If $\lVert x \rVert \le a$, then $\operatorname{New} f(x)$ is the constant $n\kappa_n\int_a^bs^{n-1}F(s)\mathfrak{v}(se_1)\,ds$. (iii) If $a < \lVert x \rVert < b$, then $\operatorname{grad}\operatorname{New} f(x) = Q(\lVert x \rVert)\operatorname{grad}\mathfrak{v}(x)$.
3. (Ball of density $1$) For $f = 1$ on $B(0, 1)$ and $n \ne 2$, $\operatorname{New} f(x)$ is $\frac{\lVert x \rVert^2}{2n} - \frac{1}{2(n-2)}$ for $\lVert x \rVert \le 1$ and $-\frac{1}{n(n-2)\lVert x \rVert^{n-2}}$ for $\lVert x \rVert \ge 1$. For $n = 2$ it is $\frac14(\lVert x \rVert^2 - 1)$ for $\lVert x \rVert \le 1$ and $\frac12\ln\lVert x \rVert$ for $\lVert x \rVert \ge 1$.
:::

## 직관

$r^{n-1}\varphi'(r)$에 단위구면의 넓이를 곱하면 반지름이 $r$인 구면을 지나 밖으로 나가는 유량입니다. 단계 1의 방정식은 반지름을 조금 늘릴 때 유량이 느는 만큼이 그 얇은 껍질에 있는 자료의 양이라는 말입니다. 그래서 첫 적분은 안쪽에 든 자료를 모두 세는 일이고, 둘째 적분은 기울기에서 높이를 되찾는 일입니다.

상수 $c_1$은 중심에 숨어 있는 점 자료의 크기입니다. 중심이 영역에 들어 있고 거기서 방정식이 성립하면 숨은 자료가 없으므로 $c_1 = 0$입니다. 중심이 영역 밖이면 빈 곳에 무엇이 있는지 방정식은 모르고, 경계 조건이 대신 정합니다.

뉴턴의 정리도 유량의 말로 읽힙니다. 기울기는 안쪽에 든 자료만으로 정해지므로, 껍질 안의 빈 곳에서는 기울기가 $0$이고 껍질 밖에서는 자료 전부가 중심에 모인 것과 구별되지 않습니다.

## 왜 올바른가

**단계 1과 (1)의 (i).** 라플라시안의 기본해의 (1)의 (i)에 의해, 두 번 연속미분가능한 $\varphi$로 적은 $u(x) = \varphi(\lVert x \rVert)$는 $\operatorname{lap} u = r^{1-n}(r^{n-1}\varphi')'$을 만족합니다. 거꾸로 $u$가 껍질에서 두 번 연속미분가능하고 $\lVert x \rVert$만으로 정해지면 $\varphi(r) = u(re_1)$도 두 번 연속미분가능합니다. 따라서 방정식은 $(r^{n-1}\varphi')' = r^{n-1}F$와 같습니다. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 이것은 어떤 실수 $c_1$에서 $r^{n-1}\varphi'(r) = c_1 + \int_{r_0}^rt^{n-1}F(t)\,dt$라는 것과 같고, 한 번 더 쓰면 (i)의 식입니다.

**단계 3과 (1)의 (ii).** $u$가 $B(0, b)$의 해라 합시다. $u(x) = u(-x)$이므로 $\operatorname{grad} u(0) = 0$이고, $\operatorname{grad} u$가 연속이므로 $r \to 0$일 때 $\varphi'(r) = \partial_1u(re_1) \to 0$입니다. $r_1 \to 0$일 때
$$
\begin{aligned}
&r^{n-1}\varphi'(r) - r_1^{n-1}\varphi'(r_1) \\
&\quad = \int_{r_1}^rt^{n-1}F(t)\,dt
\end{aligned}
$$
의 극한을 잡으면 $r^{n-1}\varphi'(r) = \int_0^rt^{n-1}F(t)\,dt$입니다. $n = 1$에서도 $\varphi'(r_1) \to 0$이므로 같습니다. 다시 적분하면 (ii)의 식입니다.

거꾸로 (ii)의 식으로 정한 $u$가 중심에서도 두 번 연속미분가능한지 봅시다. $\psi(r) = r^{1-n}\int_0^rt^{n-1}F(t)\,dt$로 두면 $\varphi' = \psi$입니다. 양수 $\varepsilon$마다 $r$가 작으면 $[0, r]$에서 $|F - F(0)| \le \varepsilon$이므로 $|\psi(r)/r - F(0)/n| \le \varepsilon/n$입니다. 곧 $\psi(r)/r \to F(0)/n$입니다. 방정식에서
$$
\begin{aligned}
\varphi''(r) &= F(r) - (n-1)\frac{\varphi'(r)}{r} \\
&\to F(0) - \frac{n-1}{n}F(0) = \frac{F(0)}{n}
\end{aligned}
$$
입니다. $x \ne 0$에서 $\partial_iu(x) = \varphi'(r)x_i/r$이고
$$
\begin{aligned}
\partial_i\partial_ju(x) &= \frac{\varphi'(r)}{r}\,\delta_{ij} \\
&\quad + \Bigl(\varphi''(r) - \frac{\varphi'(r)}{r}\Bigr)\frac{x_ix_j}{r^2}
\end{aligned}
$$
이므로 $x \to 0$일 때 $\partial_iu(x) \to 0$, $\partial_i\partial_ju(x) \to \frac{\delta_{ij}}{n}F(0)$입니다. 원점에서 연속이고 원점 밖에서 미분가능한 함수의 편도함수가 원점에서 극한을 가지면, 좌표축에 나란한 선분에 [[mean-value-theorem|평균값 정리]]를 써서 원점에서도 편도함수가 있고 그 극한과 같다는 것을 얻습니다. 이것을 $u$와 $\partial_iu$에 차례로 쓰면 $u$는 $B(0, b)$에서 두 번 연속미분가능하고, 원점에서도 $\operatorname{lap} u(0) = F(0)$입니다.

**단계 5와 (1)의 (iii).** 껍질에서 (i)의 식은 $c_1 = c_2 = 0$인 해에 $c_2 + c_1\int_{r_0}^rs^{1-n}\,ds$를 더한 것입니다. $F$가 $[a, b]$에서 연속이면 $\varphi$는 $[a, b]$까지 연속으로 늘어납니다. 두 끝의 값의 차는 $c_1\int_a^bs^{1-n}\,ds$만큼 바뀌고 이 적분은 양수이므로 $c_1$이 하나로 정해지고, 그다음 $c_2$가 정해집니다. 공에서는 $c_2$만 정하면 됩니다. 방사형이라고 가정하지 않은 함수까지 통틀어 하나뿐인 것은 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (4)입니다. 그래서 답이 방사형일 것이라고 미리 가정한 것이 해를 놓치게 하지 않습니다.

**뛰는 자료.** $F$가 반지름 $c$에서 뛰면 그 구면을 넘어 두 번 연속미분가능한 해는 없습니다. 라플라시안이 연속이어야 하기 때문입니다. 대신 값과 기울기가 이어지는 해를 찾습니다. $r^{n-1}\varphi'(r)$가 $c$에서 이어지면 단계 2의 식이 $c$를 넘어서도 성립하고, 이것은 구면 자체에서 새로 나오는 유량이 없다는 뜻입니다. 뉴턴 퍼텐셜도 자료가 뛰는 곳에서 연속미분가능하므로([[newtonian-potential-of-bounded-data|유계인 자료의 뉴턴 퍼텐셜]]의 (1)) 값과 기울기가 이어집니다.

**경계의 기울기.** 단계 2의 식을 $r = a$와 $r = b$에서 쓰고 빼면 됩니다.

**(2) 뉴턴의 정리.** 라플라시안의 기본해의 (5)의 (ii)에 의해
$$
\begin{aligned}
&\operatorname{New} f(x) = n\kappa_n\int_a^bs^{n-1}F(s) \\
&\qquad\qquad \cdot \mathfrak{v}\bigl(\max(s, \lVert x \rVert)e_1\bigr)\,ds
\end{aligned}
$$
입니다. $Q(b) = \int f$는 [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (3)입니다. $\lVert x \rVert \ge b$이면 적분 안에서 $\max(s, \lVert x \rVert) = \lVert x \rVert$이므로 (i), $\lVert x \rVert \le a$이면 $\max(s, \lVert x \rVert) = s$이므로 (ii)입니다. $v(r) = \mathfrak{v}(re_1)$로 쓰면 $a < r = \lVert x \rVert < b$일 때
$$
\begin{aligned}
&\operatorname{New} f(x) = Q(r)v(r) \\
&\quad + n\kappa_n\int_r^bs^{n-1}F(s)v(s)\,ds
\end{aligned}
$$
이고, $r$로 미분하면 $Q'(r)v(r)$와 둘째 항의 도함수가 서로 지워져 $Q(r)v'(r)$가 남습니다. $\operatorname{grad}\mathfrak{v}(x) = v'(r)x/r$이므로 (iii)입니다.

**(3) 밀도가 1 인 공.** (2)를 $a = 0$, $b = 1$, $F = 1$로 씁니다. $Q(r) = \kappa_nr^n$입니다. $\lVert x \rVert \ge 1$이면 $\kappa_n\mathfrak{v}(x)$이고 이것이 적은 식입니다. $n = 1$이면 $-\frac{1}{1 \cdot (-1)}\lVert x \rVert = \lVert x \rVert$입니다. 안에서는 (iii)에 의해 기울기의 크기가 $\kappa_nr^n/(n\kappa_nr^{n-1}) = r/n$이므로 $\frac{r^2}{2n}$에 상수를 더한 것이고, $r = 1$에서 밖의 값과 이어지므로 상수가 정해집니다. $n \ne 2$이면 $-\frac{1}{n(n-2)} - \frac{1}{2n} = -\frac{1}{2(n-2)}$이고, $n = 2$이면 $-\frac14$입니다.

## 예시와 반례

:::example[껍질의 온도]
$n = 3$이고 $1 < \lVert x \rVert < 2$에서 $\operatorname{lap} u = 0$, 안쪽 구면에서 $u = 0$, 바깥 구면에서 $u = 1$이라 합니다.

1. $(r^2\varphi')' = 0$입니다.
2. $r^2\varphi' = c_1$입니다.
3. 중심이 영역 밖이므로 $c_1$을 남깁니다.
4. $\varphi = c_2 - c_1/r$입니다.
5. $\varphi(1) = c_2 - c_1 = 0$, $\varphi(2) = c_2 - c_1/2 = 1$에서 $c_1 = c_2 = 2$입니다.
6. $u(x) = 2\Bigl(1 - \dfrac{1}{\lVert x \rVert}\Bigr)$이고, $\lVert x \rVert = 1, 2$에서 값이 $0$, $1$입니다.

가운데 반지름 $r = \frac32$에서 값은 $\frac12$이 아니라 $\frac23$입니다. 바깥으로 갈수록 구면이 넓어져 기울기가 완만해지기 때문입니다.
:::

:::example[가운데만 데운 공]
$n = 3$, 영역은 $B(0, 1)$이고 $\lVert x \rVert < \frac12$에서 $\operatorname{lap} u = -1$, $\frac12 < \lVert x \rVert < 1$에서 $\operatorname{lap} u = 0$이며 $\lVert x \rVert = 1$에서 $u = 0$이라 합니다. $-1$은 안쪽에서 열이 생긴다는 뜻입니다.

1. $(r^2\varphi')' = -r^2$($r < \frac12$), $(r^2\varphi')' = 0$($r > \frac12$)입니다.
2. 안에서 $r^2\varphi' = c_1 - \frac13r^3$, 밖에서 $r^2\varphi' = c_1'$입니다.
3. 안쪽은 중심을 품으므로 $c_1 = 0$입니다. 밖의 $c_1'$은 남깁니다.
4. 안에서 $\varphi = c_2 - \frac16r^2$, 밖에서 $\varphi = c_2' - c_1'/r$입니다.
5. $r = \frac12$에서 기울기를 맞추면 $-\frac16 = 4c_1'$이므로 $c_1' = -\frac{1}{24}$입니다. $\varphi(1) = 0$에서 $c_2' = -\frac{1}{24}$입니다. $r = \frac12$에서 값을 맞추면 $c_2 - \frac{1}{24} = -\frac{1}{24} + \frac{1}{12}$이므로 $c_2 = \frac{1}{12}$입니다.
6. 답은
   $$
   \begin{aligned}
   u(x) &= \frac{1}{12} - \frac{\lVert x \rVert^2}{6} \\
   &\qquad\qquad \bigl(\lVert x \rVert \le \tfrac12\bigr), \\
   u(x) &= \frac{1}{24}\Bigl(\frac{1}{\lVert x \rVert} - 1\Bigr) \\
   &\qquad\qquad \bigl(\tfrac12 \le \lVert x \rVert \le 1\bigr)
   \end{aligned}
   $$
   입니다. $r = \frac12$에서 두 식의 값은 $\frac{1}{24}$, 기울기는 $-\frac16$으로 같습니다.

자료가 뛰므로 $u$는 그 구면에서 두 번 연속미분가능하지 않고 연속미분가능합니다.
:::

:::example[거리에 비례하는 자료]
$n = 3$, $B(0, 1)$에서 $\operatorname{lap} u = \lVert x \rVert$, 경계에서 $u = 0$입니다. $r^2\varphi' = \int_0^rt^3\,dt = \frac14r^4$이므로 $\varphi' = \frac14r^2$이고 $u(x) = \frac{1}{12}(\lVert x \rVert^3 - 1)$입니다. $F(0) = 0$이므로 중심에서 이계 편도함수는 모두 $0$입니다.
:::

:::counterexample[중심에서 상수를 남기면]
$n = 3$, $B(0, 1)$에서 $\operatorname{lap} u = 0$, 경계에서 $u = 1$을 풀면서 단계 3을 건너뛰면 모든 $c_1$에서 $\varphi(r) = 1 + c_1\bigl(1 - \frac1r\bigr)$가 경계값을 만족합니다. 중심을 뺀 공에서는 모두 조화이지만 $c_1 \ne 0$이면 중심에서 유계가 아닙니다. 공의 해는 $c_1 = 0$인 상수함수 $1$ 하나입니다.
:::

:::counterexample[맞지 않는 기울기]
$n = 3$, $B(0, 1)$에서 $\operatorname{lap} u = 1$이고 경계에서 $\varphi'(1) = 0$인 방사형 해를 찾으면, 단계 2와 3에서 $\varphi'(1) = \int_0^1t^2\,dt = \frac13$이므로 해가 없습니다. 열이 계속 빠져나가는 공의 벽을 단열하면 정상 상태가 있을 수 없다는 말입니다.
:::

## 확인 질문

:::check[n = 1 일 때 (2)의 (ii)는 무엇을 말하는가?]
$a < |y| < b$의 두 구간에 대칭으로 놓인 자료는 가운데 구간 $|x| \le a$에서 상수인 퍼텐셜을 만듭니다. 왼쪽 자료가 만드는 기울기와 오른쪽 자료가 만드는 기울기가 서로 지워지기 때문입니다.
:::

:::check[3차원에서 밀도가 1 인 공의 중심과 표면에서 퍼텐셜의 비는 얼마인가?]
$\frac32$입니다. (3)에서 $n = 3$이면 중심의 값은 $-\frac12$, $\lVert x \rVert = 1$의 값은 $-\frac13$입니다.
:::

:::check[공의 바깥 ‖x‖ > 1 에서 lap u = 0 이고 ‖x‖ = 1 에서 u = 1 인 방사형 해는 몇 개인가?]
단계 4까지 하면 $n = 3$일 때 $\varphi = 1 + c_1\bigl(1 - \frac1r\bigr)$로 무한히 많습니다. 무한대에서 $0$으로 간다는 조건을 더하면 $c_1 = -1$이고 $u(x) = \dfrac{1}{\lVert x \rVert}$ 하나입니다. $n = 2$이면 $\varphi = 1 + c_1\ln r$이므로 무한대에서 $0$으로 가는 방사형 해는 없고, 유계인 방사형 해는 상수함수 $1$입니다.
:::
