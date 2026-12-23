---
title: 원판의 그린 함수
title_en: The Green Function of a Disc
aliases: [단위원판의 그린 함수, 원판의 라플라시안의 그린 함수, Green's function of the unit disc, Green function for the Laplacian on a disc, method of images for a disc]
kind: theorem
field: partial-differential-equations
msc: ["35J08", "35J05", "31A05"]
level: undergrad
summary: "단위원판의 그린 함수는 두 점의 거리의 로그에, 원 위에서 그것을 꼭 지우는 조화함수를 더한 것이다. 두 점에 대하여 대칭이고 원판 안에서 음수이며 원 위에서 0 이고, 원 위에서 바깥 방향의 미분계수는 푸아송 핵의 1/(2π)배이다."
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, mean-value-property-of-harmonic-functions, vector-fields-and-forms, open-ball, logarithmic-potential, harmonic-function-in-rn, maximum-principle-on-a-compact-set, poisson-kernel]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Green's Functions 절, laplace.tex:1179–1196 (정의), 1251–1259 (유일성), 1307–1313 (대칭); Dirichlet Problem in a Ball 소절, laplace.tex:2430–2630 (단위공의 그린 함수), 2660–2693 (푸아송 핵)"
    checked: original
    note: "그린 함수를 기본해에서, 첫째 점을 고정했을 때 둘째 점의 조화함수이고 경계에서 기본해와 같은 함수를 뺀 것으로 정의한다. 부호의 약속은 이 항목과 같다. n = 2 이면 x 가 0 이 아닐 때와 0 일 때를 나누어 식을 적는다. (1)의 등식은 두 경우를 하나의 식으로 묶은 것이다. 소절 첫머리의 보조정리(2432–2437)는 y 가 단위원 위에 있을 때 ‖x − y‖ 가 ‖x/‖x‖ − ‖x‖y‖ 와 같다는 것으로, 𝔊 가 원 위에서 0 이라는 것이 여기서 나온다. 푸아송 핵은 (4)처럼 그린 함수를 원 위에서 바깥 방향으로 미분해 얻는다. 대칭은 비고에서 비슷한 항등식으로 직접 보일 수 있다고 적는다."
  - ref: arcozzi-functional-analysis
    loc: "1.5절의 The Poisson kernel via the fundamental solution for the Laplace operator (pp.27–28)"
    checked: original
    note: "매끄러운 경계를 갖는 유계 영역에서 경계값이 0 인 핵 H 의 성질을 적고, 그 법선 방향의 미분을 푸아송 핵이라 한다. 로그 안이 거리의 역수라서 이 항목과 부호가 반대이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 조화함수는 [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]], $\operatorname{grad}$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다. $0$은 $\mathbb{R}^2$의 원점도 나타내고, $B(0, 1)$과 $C(0, 1)$은 [[open-ball|열린 공과 닫힌 공]]이다.

$x, y \in \mathbb{R}^2$에 대하여
$$
\begin{aligned}
\beta_{x,y} &= 1 - 2\langle x, y \rangle \\
&\quad + \lVert x \rVert^2\lVert y \rVert^2
\end{aligned}
$$
로 쓴다. 이 이름은 이 항목에서만 쓴다. 코시–슈바르츠 부등식에 의해 $\beta_{x,y} \ge (1 - \lVert x \rVert\lVert y \rVert)^2$이므로, $\lVert x \rVert\lVert y \rVert < 1$이면 $\beta_{x,y} > 0$이다.

**단위원판의 그린 함수.** $x \ne y$이고 $\lVert x \rVert\lVert y \rVert < 1$인 $x, y \in \mathbb{R}^2$에 대하여
$$
\mathfrak{G}(x, y) = \frac{1}{4\pi}\ln\frac{\lVert x - y \rVert^2}{\beta_{x,y}}
$$
로 정하고 $\mathfrak{G}$를 **단위원판의 그린 함수**(Green function)라 한다. $x \in B(0, 1)$, $y \in C(0, 1)$, $x \ne y$이면 $\mathfrak{G}(x, y)$가 정해진다.

다음이 성립한다.

1. (두 거리의 비교) 모든 $x, y \in \mathbb{R}^2$에서
   $$
   \begin{aligned}
   &\beta_{x,y} - \lVert x - y \rVert^2 \\
   &\quad = (1 - \lVert x \rVert^2)(1 - \lVert y \rVert^2)
   \end{aligned}
   $$
   이다. $x \ne 0$이고 $x' = \lVert x \rVert^{-2}x$이면 $\beta_{x,y} = \lVert x \rVert^2\lVert y - x' \rVert^2$이다.
2. (대칭과 부호) $x \ne y$이고 $\lVert x \rVert\lVert y \rVert < 1$이라 하자. $\mathfrak{G}(x, y) = \mathfrak{G}(y, x)$이다. $\lVert x \rVert < 1$이고 $\lVert y \rVert < 1$이면 $\mathfrak{G}(x, y) < 0$이고, $\lVert x \rVert < 1$이고 $\lVert y \rVert = 1$이면 $\mathfrak{G}(x, y) = 0$이다.
3. (로그와 조화함수의 합) $x \in B(0, 1)$이라 하고 $W_x = \{y : \lVert x \rVert\lVert y \rVert < 1\}$이라 하자. $W_x$는 $C(0, 1)$을 포함하는 열린집합이다. $y$에서의 값이
   $$
   k_x(y) = -\frac{1}{4\pi}\ln\beta_{x,y}
   $$
   인 함수 $k_x : W_x \to \mathbb{R}$는 조화함수이고, $W_x - \{x\}$의 모든 점 $y$에서
   $$
   \begin{aligned}
   &\mathfrak{G}(x, y) \\
   &\quad = \frac{1}{2\pi}\ln\lVert x - y \rVert + k_x(y)
   \end{aligned}
   $$
   이다. 따라서 $x$를 고정하면 $\mathfrak{G}(x, y)$는 $W_x - \{x\}$에서 $y$의 조화함수이다.
4. (원 위의 바깥 방향 미분계수) $x \in B(0, 1)$이고 $\lVert y \rVert = 1$이라 하자. $W_x - \{x\}$ 위의 함수 $\mathfrak{G}(x, \cdot)$의 $y$에서의 그래디언트를 $\operatorname{grad}_y\mathfrak{G}(x, y)$로 쓰면
   $$
   \begin{aligned}
   &\langle \operatorname{grad}_y\mathfrak{G}(x, y),\ y \rangle \\
   &\quad = \frac{1}{2\pi} \cdot \frac{1 - \lVert x \rVert^2}{\lVert x - y \rVert^2}
   \end{aligned}
   $$
   이다.
5. (유일성) $x \in B(0, 1)$이고 $H : C(0, 1) - \{x\} \to \mathbb{R}$라 하자. $\lVert y \rVert = 1$인 모든 $y$에서 $H(y) = 0$이고, $C(0, 1)$에서 연속이며 $B(0, 1)$에서 조화인 함수 $k$가 있어 $C(0, 1) - \{x\}$의 모든 점 $y$에서 $H(y) = \frac{1}{2\pi}\ln\lVert x - y \rVert + k(y)$이면, $C(0, 1) - \{x\}$에서 $H(y) = \mathfrak{G}(x, y)$이다.

부호는 [[logarithmic-potential|로그 퍼텐셜]]의 $\operatorname{lap} u = f$에 맞춘 것이다. 그래서 $\mathfrak{G}$의 값은 원판 안에서 음수이다. $-\operatorname{lap} u = f$에 맞춘 문헌의 그린 함수는 부호가 반대이다. 힐베르트 공간과 함수해석 입문 강의의 "디리클레 경계값 문제의 그린 함수"는 구간 위의 상미분방정식에 대한 다른 함수이다.
:::

:::english
For $x, y \in \mathbb{R}^2$ put $\beta_{x,y} = 1 - 2\langle x, y \rangle + \lVert x \rVert^2\lVert y \rVert^2$, a real number that is at least $(1 - \lVert x \rVert\lVert y \rVert)^2$. For $x \ne y$ with $\lVert x \rVert\lVert y \rVert < 1$ define the Green function of the unit disc by $\mathfrak{G}(x, y) = \frac{1}{4\pi}\ln\bigl(\lVert x - y \rVert^2/\beta_{x,y}\bigr)$.

1. (Two distances) $\beta_{x,y} - \lVert x - y \rVert^2 = (1 - \lVert x \rVert^2)(1 - \lVert y \rVert^2)$ for all $x, y$. If $x \ne 0$ and $x' = \lVert x \rVert^{-2}x$, then $\beta_{x,y} = \lVert x \rVert^2\lVert y - x' \rVert^2$.
2. (Symmetry and sign) Where defined, $\mathfrak{G}(x, y) = \mathfrak{G}(y, x)$. It is negative if $\lVert x \rVert < 1$ and $\lVert y \rVert < 1$, and zero if $\lVert x \rVert < 1$ and $\lVert y \rVert = 1$.
3. (Logarithm plus a harmonic function) Let $x \in B(0, 1)$. The set $W_x = \{y : \lVert x \rVert\lVert y \rVert < 1\}$ is open and contains $C(0, 1)$, the function $k_x(y) = -\frac{1}{4\pi}\ln\beta_{x,y}$ is harmonic on $W_x$, and $\mathfrak{G}(x, y) = \frac{1}{2\pi}\ln\lVert x - y \rVert + k_x(y)$ on $W_x - \{x\}$. Hence $\mathfrak{G}(x, \cdot)$ is harmonic there.
4. (Outward derivative on the circle) If $x \in B(0, 1)$ and $\lVert y \rVert = 1$, then $\langle \operatorname{grad}_y\mathfrak{G}(x, y), y \rangle = \frac{1}{2\pi} \cdot \frac{1 - \lVert x \rVert^2}{\lVert x - y \rVert^2}$.
5. (Uniqueness) Let $x \in B(0, 1)$. If $H : C(0, 1) - \{x\} \to \mathbb{R}$ vanishes on the unit circle and $H(y) = \frac{1}{2\pi}\ln\lVert x - y \rVert + k(y)$ for some $k$ that is continuous on $C(0, 1)$ and harmonic in $B(0, 1)$, then $H = \mathfrak{G}(x, \cdot)$.

The sign matches the convention $\operatorname{lap} u = f$ of the logarithmic potential. Some texts use the opposite sign.
:::

## 직관

$\frac{1}{2\pi}\ln\lVert x - y \rVert$은 $y$의 함수로서 $x$에서 한없이 작아지고 나머지 곳에서 조화입니다. 라플라시안을 되돌리는 데에 쓰이는 핵이지만, 원 위에서 $0$이 아닙니다. 원 위의 값을 $0$으로 만들려면 원판 안에서 조화인 함수로 그 값을 지워야 합니다. 그 함수는 원판 밖에 거울의 상을 두어 찾습니다.

$x$의 거울의 상은 같은 반직선 위에서 원점까지의 거리가 $1/\lVert x \rVert$인 점 $x' = \lVert x \rVert^{-2}x$입니다. $y$가 원 위에 있으면 $\lVert x - y \rVert$는 $\lVert x \rVert\lVert y - x' \rVert$와 같습니다. 그래서 두 로그의 차가 원 위에서 $0$입니다. $x'$은 원판 밖에 있으므로 둘째 로그는 원판에서 조화입니다. $x = 0$이면 거울의 상이 없습니다. 그때는 $\ln\lVert y \rVert$이 원 위에서 이미 $0$이어서 지울 것이 없습니다. $\beta_{x,y}$로 쓴 식은 두 경우를 한 번에 담습니다.

원 위에서 바깥 방향으로 재면 $\mathfrak{G}$는 음수에서 $0$으로 올라옵니다. 그 기울기가 (4)이고, 이것은 점 $x$에서 본 푸아송 핵의 $1/(2\pi)$배입니다.

## 증명

:::idea
(1)은 전개이고, 나머지는 (1)에서 나옵니다. (4)는 로그의 그래디언트를 셈합니다. (5)는 최대 원리입니다.
:::

:::hint
$\lVert y \rVert = 1$이면 (1)에 의해 $\beta_{x,y} = \lVert x - y \rVert^2$입니다.
:::

:::proof
**1의 증명.** $\lVert x - y \rVert^2 = \lVert x \rVert^2 - 2\langle x, y \rangle + \lVert y \rVert^2$이므로 왼쪽은 $1 + \lVert x \rVert^2\lVert y \rVert^2 - \lVert x \rVert^2 - \lVert y \rVert^2$이고 이것이 오른쪽이다. $x \ne 0$이면 $\lVert x' \rVert^2 = \lVert x \rVert^{-2}$이고 $\langle y, x' \rangle = \lVert x \rVert^{-2}\langle x, y \rangle$이므로 $\lVert x \rVert^2\lVert y - x' \rVert^2 = \lVert x \rVert^2\lVert y \rVert^2 - 2\langle x, y \rangle + 1$이다.

**2의 증명.** 식이 $x$와 $y$에 대하여 대칭이다. $\lVert x \rVert < 1$, $\lVert y \rVert < 1$이면 (1)에 의해 $0 < \lVert x - y \rVert^2 < \beta_{x,y}$이므로 로그가 음수이다. $\lVert y \rVert = 1$이면 $\beta_{x,y} = \lVert x - y \rVert^2$이므로 $0$이다.

**3의 증명.** $\lVert x \rVert < 1$이므로 $C(0, 1) \subseteq W_x$이고, $W_x$는 노름의 연속에 의해 열린집합이다. $x = 0$이면 $W_x = \mathbb{R}^2$이고 $\beta_{0,y} = 1$이므로 $k_0 = 0$이다. $x \ne 0$이면 $\lVert x \rVert\lVert x' \rVert = 1$이므로 $x' \notin W_x$이고, (1)에 의해 $W_x$에서
$$
\begin{aligned}
k_x(y) &= -\frac{1}{2\pi}\ln\lVert x \rVert \\
&\quad - \frac{1}{2\pi}\ln\lVert y - x' \rVert
\end{aligned}
$$
이다. [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)와 (3)에 의해 $k_x$는 $W_x$에서 조화이다. $\mathfrak{G}$의 식은 로그의 성질이고, $\ln\lVert x - y \rVert$은 $\mathbb{R}^2 - \{x\}$에서 $y$의 조화함수이므로 마지막 문장이 나온다.

**4의 증명.** $a \in \mathbb{R}^2$이고 $y \ne a$이면 ℝⁿ 의 조화함수의 (5)에 의해 $y$에서의 값이 $\ln\lVert y - a \rVert$인 함수의 그래디언트는 $\lVert y - a \rVert^{-2}(y - a)$이다. $\lVert y \rVert = 1$이라 하자. $a = x$로 두면 $y$와의 내적은 $\lVert x - y \rVert^{-2}(1 - \langle x, y \rangle)$이다. $x \ne 0$이면 $a = x'$으로 두어
$$
\begin{aligned}
&\langle \operatorname{grad} k_x(y), y \rangle \\
&\quad = -\frac{1 - \langle x', y \rangle}{2\pi\lVert y - x' \rVert^2} \\
&\quad = -\frac{\lVert x \rVert^2 - \langle x, y \rangle}{2\pi\,\beta_{x,y}}
\end{aligned}
$$
를 얻는다. 둘째 등식에서는 분자와 분모에 $\lVert x \rVert^2$을 곱했다. $x = 0$이면 $k_x = 0$이고 오른쪽도 $0$이다. $\beta_{x,y} = \lVert x - y \rVert^2$이므로 둘을 더하면
$$
\begin{aligned}
&\langle \operatorname{grad}_y\mathfrak{G}(x, y), y \rangle \\
&\ = \frac{1 - \langle x, y \rangle - \lVert x \rVert^2 + \langle x, y \rangle}{2\pi\lVert x - y \rVert^2}
\end{aligned}
$$
이고 이것이 구하는 값이다.

**5의 증명.** $h = k - k_x$는 $C(0, 1)$에서 연속이고 $B(0, 1)$에서 조화이다. $C(0, 1) - \{x\}$에서 $h(y) = H(y) - \mathfrak{G}(x, y)$이고, $x$는 원 위의 점이 아니므로 원 위에서 $h = 0$이다. [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (4)에 의해 $C(0, 1)$에서 $h = 0$이다.
:::

## 예시와 반례

:::example[x = 0 인 경우와 두 점의 값]
$x = 0$이면 $\mathfrak{G}(0, y) = \frac{1}{2\pi}\ln\lVert y \rVert$입니다. $x = (1/2, 0)$, $y = (-1/2, 0)$이면 $\lVert x - y \rVert^2 = 1$이고 $\beta_{x,y} = 1 + 1/2 + 1/16 = 25/16$이므로
$$
\mathfrak{G}(x, y) = \frac{1}{4\pi}\ln\frac{16}{25} = -\frac{1}{2\pi}\ln\frac{5}{4}
$$
입니다.
:::

:::example[다른 원판의 그린 함수]
$C(p, R)$에서는 $x \in B(p, R)$, $y \in C(p, R)$, $x \ne y$에 대하여 $\mathfrak{G}(R^{-1}(x - p), R^{-1}(y - p))$를 씁니다. $\lVert R^{-1}(x - p) - R^{-1}(y - p) \rVert = R^{-1}\lVert x - y \rVert$이므로 이 함수도 $\frac{1}{2\pi}\ln\lVert x - y \rVert$에 $y$의 조화함수를 더한 것입니다. $\ln R$만큼의 상수는 조화함수에 들어갑니다. $\lVert y - p \rVert = R$이면 값이 $0$입니다.
:::

:::counterexample[원 위에서 0 이고 x 밖에서 조화라는 것만으로는 부족하다]
$x$를 고정하면 $\mathfrak{G}(x, y)$, $2\,\mathfrak{G}(x, y)$, 영함수는 모두 $C(0, 1) - \{x\}$에서 연속이고 $B(0, 1) - \{x\}$에서 조화이며 원 위에서 $0$입니다. (5)에서 $x$ 가까이에서 $\frac{1}{2\pi}\ln\lVert x - y \rVert$처럼 움직인다는 조건을 빼면 유일성이 깨집니다.
:::

:::remark[두 점이 모두 원 위에 있는 경우]
$\lVert x \rVert = \lVert y \rVert = 1$이면 $\lVert x \rVert\lVert y \rVert = 1$이므로 $\mathfrak{G}(x, y)$를 정하지 않았습니다. $x \ne y$이면 식의 값은 $0$이지만, 이 경우는 쓰지 않습니다.
:::

## 확인 질문

:::check[(4)의 값을 원 위에서 적분하면 얼마인가?]
$1$입니다. $y = (\cos\alpha, \sin\alpha)$로 두고 $0 \le \alpha \le 2\pi$에서 적분하면, [[poisson-kernel|원판의 푸아송 핵]]의 (5)와 (3)에 의해 $\frac{1}{2\pi}\int_0^{2\pi}\mathfrak{p}_r(\theta - \alpha)\,d\alpha = 1$입니다. 여기서 $x = (r\cos\theta, r\sin\theta)$입니다.
:::

:::check[y 를 고정하고 x 를 원 위의 점으로 보내면 𝔊(x, y)는 어떻게 되는가?]
$y \in B(0, 1)$이면 $0$으로 갑니다. (2)의 대칭에 의해 $\mathfrak{G}(x, y) = \mathfrak{G}(y, x)$이고, (3)에 의해 이것은 $x$의 함수로서 $W_y - \{y\}$에서 연속이며, 원 위에서 값이 $0$입니다.
:::
