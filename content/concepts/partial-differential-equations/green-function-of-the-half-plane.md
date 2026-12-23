---
title: 반평면의 그린 함수
title_en: The Green Function of the Half-Plane
aliases: [위쪽 반평면의 그린 함수, 반평면의 푸아송 방정식, Green's function of the upper half-plane, method of images for the half-plane, Poisson's equation on the half-plane]
kind: theorem
field: partial-differential-equations
msc: ["35J08", "35J25", "31A10"]
level: undergrad
summary: "반평면의 그린 함수는 한 점까지의 거리와 그 점을 경계에서 접은 점까지의 거리의 비의 로그이다. 경계인 직선 위에서 0 이고, 거기서 재는 미분계수는 반평면의 푸아송 핵이다. 이것으로 반평면의 푸아송 방정식의 유계인 해를 만든다."
requires: [norm-in-inner-product-space, euclidean-metric-on-rn, mean-value-property-of-harmonic-functions, vector-fields-and-forms, poisson-kernel-of-the-half-plane, logarithmic-potential, green-function-of-a-disc, natural-logarithm, harmonic-function-in-rn, orthogonal-matrix, polar-cylindrical-and-spherical-cubes, properties-of-integral-over-jordan-sets, bounded-harmonic-functions-on-the-half-plane, maximum-principle-on-a-compact-set]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Dirichlet Problem on the Half Space 소절, laplace.tex:1995–2112"
    checked: original
    note: "반공간의 그린 함수를 접은 점의 기본해를 뺀 것으로 정하고, 경계에서의 미분으로 푸아송 핵을 얻는다. n = 2 이면 (1)의 함수와 (3)의 식이다. 반공간의 푸아송 방정식의 해를 그린 함수의 적분으로 적고 확인은 독자에게 맡긴다. (4)는 두 번 연속미분가능하고 어떤 원판 밖과 아래쪽 반평면에서 0 인 f 에 대한 진술이다."
  - ref: arcozzi-functional-analysis
    loc: "1.5절의 The Poisson kernel via the fundamental solution for the Laplace operator, 식 (1.5.24) (p.28)"
    checked: original
    note: "위쪽 반평면의 핵 H 를 두 로그의 차로 적고 경계에서의 법선 방향 미분이 푸아송 핵임을 셈한다. 로그 안이 거리의 역수라서 이 항목과 부호가 반대이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$에는 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$과 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 조화함수는 [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]], $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 핵 $\mathfrak{q}_y$와 푸아송 적분은 [[poisson-kernel-of-the-half-plane|반평면의 푸아송 핵]], 로그 퍼텐셜은 [[logarithmic-potential|로그 퍼텐셜]]의 것이다. $G = \{x \in \mathbb{R}^2 : x_2 > 0\}$, $E = \{x \in \mathbb{R}^2 : x_2 \ge 0\}$이라 하고, $x = (x_1, x_2)$에 대하여 $x^* = (x_1, -x_2)$로 쓴다.

**반평면의 그린 함수.** $x, y \in \mathbb{R}^2$이고 $x \ne y$, $x^* \ne y$일 때
$$
\begin{aligned}
\mathfrak{G}_+(x, y) &= \frac{1}{2\pi}\ln\lVert x - y \rVert \\
&\quad - \frac{1}{2\pi}\ln\lVert x^* - y \rVert
\end{aligned}
$$
로 정하고 $\mathfrak{G}_+$를 **반평면의 그린 함수**라 한다.

다음이 성립한다.

1. (대칭, 부호, 크기) $x \ne y$, $x^* \ne y$라 하자.
   - (i) $\lVert x^* - y \rVert^2 - \lVert x - y \rVert^2 = 4x_2y_2$이고 $\mathfrak{G}_+(x, y) = \mathfrak{G}_+(y, x)$이다.
   - (ii) $x, y \in G$이면 $\mathfrak{G}_+(x, y) < 0$이고, $x_2 = 0$이거나 $y_2 = 0$이면 $\mathfrak{G}_+(x, y) = 0$이다.
   - (iii) $x, y \in E$이면
     $$
     \begin{aligned}
     0 &\le -\mathfrak{G}_+(x, y) \\
     &\le \frac{x_2y_2}{\pi\lVert x - y \rVert^2}
     \end{aligned}
     $$
     이다.
2. (로그와 조화함수의 합) $x \in G$를 고정하면, $y$에서의 값이 $\mathfrak{G}_+(x, y) - \frac{1}{2\pi}\ln\lVert x - y \rVert$인 함수는 $E$를 포함하는 열린집합 $\mathbb{R}^2 - \{x^*\}$ 위의 조화함수로 넓혀진다. 따라서 $\mathfrak{G}_+(x, y)$는 $\mathbb{R}^2 - \{x, x^*\}$에서 $y$의 조화함수이다.
3. (경계에서의 미분계수) $x \in G$이고 $y_1$이 실수라 하자. $\mathfrak{G}_+(x, y)$를 $y$의 함수로 보고 둘째 좌표로 편미분한 것의 $y = (y_1, 0)$에서의 값은
   $$
   -\mathfrak{q}_{x_2}(x_1 - y_1)
   $$
   이다.
4. (반평면의 푸아송 방정식) $f : \mathbb{R}^2 \to \mathbb{R}$가 두 번 연속미분가능하고, $M$은 양수이며, $\lVert y \rVert > M$이거나 $y_2 \le 0$인 모든 점 $y$에서 $f(y) = 0$이라 하자. $\mathbb{R}^2$에서 $|f| \le B$라 하고, $U$를 $f$의 로그 퍼텐셜이라 하며 $v(x) = U(x) - U(x^*)$라 하자.
   - (i) $v$는 $\mathbb{R}^2$에서 두 번 연속미분가능하고, $G$에서 $\operatorname{lap} v = f$이며, $x_2 = 0$이면 $v(x) = 0$이다.
   - (ii) $x \in E$이고 $\lVert x \rVert > M$이면
     $$
     \begin{aligned}
     |v(x)| \le \frac{BM^3\lVert x \rVert}{(\lVert x \rVert - M)^2}
     \end{aligned}
     $$
     이다. $v$는 $E$에서 유계이다.
   - (iii) $\varphi : \mathbb{R} \to \mathbb{R}$가 연속이고 유계라 하자. $E$에서 연속이고 유계이며, $G$에서 두 번 연속미분가능하고 $\operatorname{lap} u = f$이며, 모든 실수 $s$에서 $u(s, 0) = \varphi(s)$인 함수 $u : E \to \mathbb{R}$는 정확히 하나 있다. 그것은 $E$에서 $v$와 $\varphi$의 푸아송 적분의 합이다.

부호는 $\operatorname{lap} u = f$에 맞춘 것이고 [[green-function-of-a-disc|원판의 그린 함수]] $\mathfrak{G}$와 같은 약속이다.
:::

:::english
Let $G = \{x \in \mathbb{R}^2 : x_2 > 0\}$, $E = \{x \in \mathbb{R}^2 : x_2 \ge 0\}$ and $x^* = (x_1, -x_2)$. For $x \ne y$ and $x^* \ne y$ define the Green function of the half-plane by $\mathfrak{G}_+(x, y) = \frac{1}{2\pi}\ln\lVert x - y \rVert - \frac{1}{2\pi}\ln\lVert x^* - y \rVert$.

1. (Symmetry, sign, size) Let $x \ne y$ and $x^* \ne y$. (i) $\lVert x^* - y \rVert^2 - \lVert x - y \rVert^2 = 4x_2y_2$ and $\mathfrak{G}_+(x, y) = \mathfrak{G}_+(y, x)$. (ii) $\mathfrak{G}_+(x, y) < 0$ if $x, y \in G$, and $\mathfrak{G}_+(x, y) = 0$ if $x_2 = 0$ or $y_2 = 0$. (iii) If $x, y \in E$, then $0 \le -\mathfrak{G}_+(x, y) \le x_2y_2/(\pi\lVert x - y \rVert^2)$.
2. (Logarithm plus a harmonic function) For fixed $x \in G$, the function $\mathfrak{G}_+(x, y) - \frac{1}{2\pi}\ln\lVert x - y \rVert$ of $y$ extends to a harmonic function on $\mathbb{R}^2 - \{x^*\}$, an open set containing $E$. Hence $\mathfrak{G}_+(x, \cdot)$ is harmonic on $\mathbb{R}^2 - \{x, x^*\}$.
3. (Derivative on the boundary) For $x \in G$ and real $y_1$, the partial derivative of $\mathfrak{G}_+(x, y)$ in the second coordinate of $y$ at $y = (y_1, 0)$ is $-\mathfrak{q}_{x_2}(x_1 - y_1)$.
4. (Poisson's equation) Let $f : \mathbb{R}^2 \to \mathbb{R}$ be twice continuously differentiable with $|f| \le B$, let $M > 0$, and let $f(y) = 0$ whenever $\lVert y \rVert > M$ or $y_2 \le 0$. Let $U$ be the logarithmic potential of $f$ and $v(x) = U(x) - U(x^*)$. (i) $v$ is twice continuously differentiable on $\mathbb{R}^2$, $\operatorname{lap} v = f$ in $G$, and $v(x) = 0$ if $x_2 = 0$. (ii) If $x \in E$ and $\lVert x \rVert > M$, then $|v(x)| \le BM^3\lVert x \rVert/(\lVert x \rVert - M)^2$, and $v$ is bounded on $E$. (iii) If $\varphi : \mathbb{R} \to \mathbb{R}$ is continuous and bounded, there is exactly one bounded continuous $u : E \to \mathbb{R}$ that is twice continuously differentiable in $G$ with $\operatorname{lap} u = f$ there and $u(s, 0) = \varphi(s)$ for all real $s$. It is the sum of $v$ and the Poisson integral of $\varphi$.
:::

## 직관

원판에서는 거울의 상이 $\lVert x \rVert^{-2}x$였습니다. 반평면의 경계는 직선이므로 거울의 상이 더 간단합니다. $x$를 직선에서 접은 점 $x^*$입니다. 직선 위의 점 $y$는 $x$와 $x^*$에서 같은 거리에 있으므로 두 로그의 차가 직선 위에서 $0$입니다. $x^*$은 $E$ 밖에 있으므로 뺀 로그는 $E$에서 말썽을 일으키지 않습니다.

로그 하나는 멀리 가면 한없이 커집니다. 그런데 두 로그의 차는 멀리서 $0$에 가까워집니다. 멀리서 보면 $x$와 $x^*$이 거의 같은 자리에 있어 서로 지우기 때문입니다. (1)의 (iii)이 그 정도를 재고, (4)의 (ii)에서 해가 유계라는 것이 여기서 나옵니다. 유계라는 조건은 반평면에서 해를 하나로 정하는 데에 필요했습니다.

직선에서 위쪽으로 재는 (3)의 미분계수는 음수입니다. $\mathfrak{G}_+$가 직선에서 $0$이고 위에서 음수이기 때문입니다. 반평면의 바깥 방향은 아래쪽이므로 부호를 바꾸면 푸아송 핵 $\mathfrak{q}_{x_2}(x_1 - y_1)$입니다.

## 증명

:::idea
(1)–(3)은 두 거리의 제곱을 비교하는 계산입니다. (4)는 $f$의 로그 퍼텐셜에서 접은 것을 빼고, 유일성은 반평면의 유계인 조화함수의 정리에서 가져옵니다.
:::

:::hint
$x, y \in E$이면 $-\mathfrak{G}_+(x, y) = \frac{1}{4\pi}\ln\bigl(1 + 4x_2y_2\lVert x - y \rVert^{-2}\bigr)$입니다.
:::

:::hint
$\lVert x \rVert > M$이면 $\lVert x^* \rVert > M$이므로 $U(x)$와 $U(x^*)$를 모두 $C(0, M)$ 위의 적분으로 쓸 수 있습니다.
:::

:::proof
**1의 증명.** (i) $\lVert x^* - y \rVert^2 - \lVert x - y \rVert^2 = (x_2 + y_2)^2 - (x_2 - y_2)^2 = 4x_2y_2$이다. $\lVert x^* - y \rVert = \lVert x - y^* \rVert$이므로 식은 $x$와 $y$에 대하여 대칭이다.

(ii), (iii) (i)에 의해
$$
\begin{aligned}
&-\mathfrak{G}_+(x, y) \\
&\quad = \frac{1}{4\pi}\ln\Bigl(1 + \frac{4x_2y_2}{\lVert x - y \rVert^2}\Bigr)
\end{aligned}
$$
이다. $x_2y_2 = 0$이면 $0$이고, $x_2y_2 > 0$이면 양수이다. $s \ge 0$이면 [[natural-logarithm|자연로그]]의 (6)에 의해 $0 \le \ln(1 + s) \le s$이므로 (iii)이 나온다.

**2의 증명.** 그 함수는 $-\frac{1}{2\pi}\ln\lVert x^* - y \rVert$이고, [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)와 (3)에 의해 $\mathbb{R}^2 - \{x^*\}$에서 조화이다. $x_2 > 0$이므로 $x^* \notin E$이다. $\ln\lVert x - y \rVert$은 $\mathbb{R}^2 - \{x\}$에서 조화이다.

**3의 증명.** $\ln\lVert x - y \rVert = \frac{1}{2}\ln\lVert x - y \rVert^2$을 $y_2$로 편미분하면 $(y_2 - x_2)\lVert x - y \rVert^{-2}$이고, $\ln\lVert x^* - y \rVert$에서는 $(y_2 + x_2)\lVert x^* - y \rVert^{-2}$이다. $y_2 = 0$이면 두 거리가 같으므로 구하는 값은
$$
\begin{aligned}
&\frac{1}{2\pi} \cdot \frac{-x_2 - x_2}{(x_1 - y_1)^2 + x_2^2} \\
&\quad = -\mathfrak{q}_{x_2}(x_1 - y_1)
\end{aligned}
$$
이다.

**4의 증명.** (i) 로그 퍼텐셜의 (2)에 의해 $U$는 두 번 연속미분가능하고 $\operatorname{lap} U = f$이다. $x$를 $x^*$로 보내는 사상은 [[orthogonal-matrix|직교행렬]]이 정하므로 ℝⁿ 의 조화함수의 (3)의 (ii)에 의해 $v$는 두 번 연속미분가능하고 $\operatorname{lap} v(x) = f(x) - f(x^*)$이다. $x \in G$이면 $x^*$의 둘째 좌표가 음수이므로 $f(x^*) = 0$이다. $x_2 = 0$이면 $x^* = x$이므로 $v(x) = 0$이다.

(ii) $x \in E$이고 $\lVert x \rVert > M$이라 하자. $\lVert x^* \rVert = \lVert x \rVert > M$이므로 로그 퍼텐셜의 (3)의 (ii)에 의해
$$
\begin{aligned}
&v(x) \\
&\ = \int_{C(0, M)} f(y)\,\mathfrak{G}_+(x, y)\,dy
\end{aligned}
$$
이다. $y \in C(0, M)$이면 $y \ne x$이고 $y \ne x^*$이다. $f(y) \ne 0$이면 $0 < y_2 \le M$이고 $\lVert x - y \rVert \ge \lVert x \rVert - M$이므로 (1)의 (iii)에 의해
$$
\begin{aligned}
&|f(y)\,\mathfrak{G}_+(x, y)| \\
&\quad \le \frac{BM\lVert x \rVert}{\pi(\lVert x \rVert - M)^2}
\end{aligned}
$$
이고, $f(y) = 0$이어도 이 부등식이 성립한다. $\operatorname{vol}(C(0, M)) = \pi M^2$이므로([[polar-cylindrical-and-spherical-cubes|원판, 원기둥, 공, 원환면의 입방체]]의 (1)) [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (2)에서 어림이 나온다. $\lVert x \rVert \ge 2M$이면 $\lVert x \rVert - M \ge \lVert x \rVert/2$이므로 $|v(x)| \le 4BM^3\lVert x \rVert^{-1} \le 2BM^2$이다. $E \cap C(0, 2M)$은 콤팩트이고 $v$는 연속이므로 거기서도 유계이다.

(iii) $P$를 $\varphi$의 푸아송 적분이라 하자. 반평면의 푸아송 핵의 (4)와 (5)에 의해 $P$는 $E$에서 연속이고 유계이며 $G$에서 조화이고 $P(s, 0) = \varphi(s)$이다. (i), (ii)와 함께 보면 $v + P$는 조건을 모두 만족한다. $u$, $\tilde{u}$가 조건을 만족하면 $u - \tilde{u}$는 $E$에서 연속이고 유계이며 $G$에서 조화이고 $x_2 = 0$에서 $0$이므로 [[bounded-harmonic-functions-on-the-half-plane|반평면의 유계인 조화함수]]의 (1)에 의해 $0$이다.
:::

## 예시와 반례

:::example[두 점에서의 값]
$x = (0, 1)$, $y = (0, 3)$이면 $\lVert x - y \rVert = 2$이고 $x^* = (0, -1)$이므로 $\lVert x^* - y \rVert = 4$입니다. 따라서 $\mathfrak{G}_+(x, y) = \frac{1}{2\pi}\ln\frac{2}{4} = -\frac{\ln 2}{2\pi}$이고 약 $-0.110$입니다. (1)의 (iii)의 오른쪽은 $3/(4\pi)$, 약 $0.239$입니다.
:::

:::example[(0, 2) 를 중심으로 하는 원판에서만 0 이 아닌 f]
$q = (0, 2)$라 하고, $\lVert y - q \rVert \le 1$이면 $f(y) = (1 - \lVert y - q \rVert^2)^3$, 나머지에서 $f(y) = 0$이라 합니다. (4)의 가정이 $M = 3$으로 성립합니다. 로그 퍼텐셜의 예시 '(1 − ‖y‖²)³ 의 로그 퍼텐셜'을 $q$만큼 옮기면 $\lVert x - q \rVert > 1$에서 $U(x) = \frac{1}{8}\ln\lVert x - q \rVert$입니다. $x \in E$이면 $\lVert x^* - q \rVert \ge 2 > 1$이므로, $\lVert x - q \rVert > 1$인 $E$의 점에서
$$
v(x) = \frac{1}{8}\ln\frac{\lVert x - q \rVert}{\lVert x^* - q \rVert}
$$
입니다. $x_2 = 0$이면 두 거리가 같아 $0$입니다.
:::

:::counterexample[로그 퍼텐셜 하나로는 유계인 해가 되지 않는다]
앞의 예시의 $f$에서 $U$는 $\mathbb{R}^2$에서 $\operatorname{lap} U = f$를 만족하지만, 멀리서 $\frac{1}{8}\ln\lVert x - q \rVert$과 같으므로 $E$에서 유계가 아니고 직선 위에서 $0$도 아닙니다. 접은 것 $U(x^*)$를 빼야 두 가지가 모두 고쳐집니다.
:::

:::counterexample[유계라는 조건을 뺀 경우]
$u$가 (4)의 (iii)의 해이면 $u(x) + x_2$도 $E$에서 연속이고 $G$에서 라플라시안이 $f$이며 직선 위의 값이 $\varphi$입니다. 이 함수는 유계가 아닙니다. 유계라는 조건이 없으면 해가 하나가 아닙니다.
:::

## 확인 질문

:::check[f 가 0 이상이면 (4)의 v 의 부호는 어떠한가?]
$E$에서 $v \le 0$입니다. $R > 2M$이면 콤팩트 집합 $K = \{x \in E : \lVert x \rVert \le R\}$의 내부에서 $\operatorname{lap} v = f \ge 0$이므로, [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (2)의 (i)에 의해 $K$에서 $v$의 값은 $\partial K$에서의 어떤 값 이하입니다. $\partial K$의 점에서는 $x_2 = 0$이어서 $v = 0$이거나, $\lVert x \rVert = R$이어서 $v(x) \le 4BM^3/R$입니다. 따라서 $K$에서 $v \le 4BM^3/R$이고, $R$를 키우면 $v \le 0$입니다.
:::

:::check[(4)에서 f 가 아래쪽 반평면에서 0 이라는 가정은 어디에 쓰이는가?]
$G$에서 $\operatorname{lap} v(x) = f(x) - f(x^*)$이 $f(x)$와 같다는 데에 쓰입니다. 예를 들어 $f$가 $f(x^*) = f(x)$를 만족하면 $U(x^*) = U(x)$이므로 $v = 0$이고, $f$가 $0$이 아니면 $v$는 해가 아닙니다.
:::
