---
title: 평면의 파동방정식의 푸아송 공식
title_en: Poisson's Formula for the Wave Equation in the Plane
aliases: [2차원 파동방정식의 초깃값 문제의 해, 평면의 파동방정식, Poisson's formula for the wave equation, two-dimensional wave equation]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35L15", "35C15"]
level: grad
summary: 2차원 파동방정식의 초깃값 문제의 해를 원판 위의 가중 적분으로 적는다. 3차원의 공식에서 한 차원 내려와 얻으며, 한 점의 값에 원판 안쪽의 자료가 모두 들어온다. 차원이 셋 이하이면 처음 모양이 0 이고 처음 속도가 0 이상일 때 해가 음수가 되지 않는다는 것도 보인다.
requires: [kirchhoff-formula-for-the-wave-equation, method-of-descent, wave-equation-in-several-dimensions, finite-propagation-speed-of-waves, spherical-mean-in-rn, general-solution-of-the-wave-equation, dalembert-formula, integral-on-an-open-set, change-of-variables-on-open-sets, polar-coordinates-in-rn, rules-for-k-times-continuously-differentiable-maps, k-times-continuously-differentiable, cauchy-schwarz-inequality, change-of-variables, open-ball, interval, rn-identifications-and-concatenation, norm-in-inner-product-space]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in Rⁿ 장, Even Dimensional Space 절, 정리는 wave_equ_Rn.tex:971–990, n = 2 의 식은 1056–1066"
    checked: original
    note: "(1)은 출처의 n = 2 의 식이고, 키르히호프 공식에서 내려와 얻는 것도 출처의 방법이다. (2)의 변수 바꾸기, (3)의 크기와 끝 시각이 있는 해, (4)의 부호, 원점의 값의 계산은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$c$는 양의 실수이다. 점 $(x, t)$, $\partial_t$, $\operatorname{grad}$, $\operatorname{lap}$, 해와 초깃값은 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 것이고, $B(x, r)$와 $C(x, r)$는 [[open-ball|열린 공과 닫힌 공]], $C(x, 0) = \{x\}$이다. (1)–(3)에서 공간의 차원은 $2$이고 $D = B(0, 1) \subseteq \mathbb{R}^2$이다. 아래의 적분은 모두 절대적분가능한 함수의 [[integral-on-an-open-set|열린집합 위의 적분]]이다. $I$는 $0$을 품고 점을 둘 이상 갖는 [[interval|구간]]이다.

1. (**푸아송 공식**) $f : \mathbb{R}^2 \to \mathbb{R}$가 [[k-times-continuously-differentiable|세 번]], $g : \mathbb{R}^2 \to \mathbb{R}$가 두 번 연속미분가능하면
   $$
   \begin{aligned}
   &u(x, t) \\
   &= \partial_t\Bigl(\frac{t}{2\pi}\int_D \frac{f(x + ctz)}{\sqrt{1 - \lVert z \rVert^2}}\,dz\Bigr) \\
   &\quad + \frac{t}{2\pi}\int_D \frac{g(x + ctz)}{\sqrt{1 - \lVert z \rVert^2}}\,dz
   \end{aligned}
   $$
   로 정한 $u$는 $\mathbb{R}^2 \times \mathbb{R}$에서 초깃값이 $f$, $g$인 파동방정식의 해이고, 이런 해는 하나뿐이다.
2. (**원판 위의 적분으로**) $\varphi : \mathbb{R}^2 \to \mathbb{R}$가 연속이고 $t > 0$이면
   $$
   \begin{aligned}
   &\frac{t}{2\pi}\int_D \frac{\varphi(x + ctz)}{\sqrt{1 - \lVert z \rVert^2}}\,dz \\
   &= \frac{1}{2\pi c}\int_{B(x, ct)} \tfrac{\varphi(y)}{\sqrt{c^2t^2 - \lVert y - x \rVert^2}}\,dy
   \end{aligned}
   $$
   이다.
3. (**모든 해와 크기**) $u$가 $\mathbb{R}^2 \times I$에서 파동방정식의 해이고 초깃값이 $f$, $g$이면($f$, $g$의 매끄러움을 따로 가정하지 않는다) $\mathbb{R}^2 \times I$의 모든 점에서
   $$
   \begin{aligned}
   &u(x, t) = \frac{1}{2\pi}\int_D \frac{w_{x,t}(z)}{\sqrt{1 - \lVert z \rVert^2}}\,dz, \\
   &w_{x,t}(z) = f(x + ctz) \\
   &\quad + ct\,\langle \operatorname{grad} f(x + ctz), z \rangle \\
   &\quad + t\,g(x + ctz)
   \end{aligned}
   $$
   이다. $K, L, N \ge 0$이고 $C(x, c|t|)$의 모든 점에서 $|f| \le K$, $\lVert \operatorname{grad} f \rVert \le L$, $|g| \le N$이면
   $$
   |u(x, t)| \le K + c|t|L + |t|N
   $$
   이다.
4. (**부호**) 공간의 차원 $n$이 $1$, $2$, $3$ 가운데 하나이고 $u$가 $\mathbb{R}^n \times I$에서 파동방정식의 해이며, 초깃값이 $f = 0$이고 $g \ge 0$이라 하자. 그러면 $t \ge 0$인 $I$의 모든 $t$와 모든 $x$에서 $u(x, t) \ge 0$이고, $t \le 0$이면 $u(x, t) \le 0$이다.
:::

:::english
Let $c$ be a positive real number. Points $(x, t)$, $\partial_t$, $\operatorname{grad}$, $\operatorname{lap}$, solutions and initial data are those of the entry on the wave equation in several dimensions; $B(x, r)$, $C(x, r)$ are open and closed balls and $C(x, 0) = \{x\}$. In (1)–(3) the space dimension is $2$ and $D = B(0, 1) \subseteq \mathbb{R}^2$. All integrals below are integrals of absolutely integrable functions over open sets. Let $I$ be an interval with at least two points containing $0$.

1. (**Poisson's formula**) If $f : \mathbb{R}^2 \to \mathbb{R}$ is three times and $g : \mathbb{R}^2 \to \mathbb{R}$ twice continuously differentiable, then $u(x, t) = \partial_t\bigl(\frac{t}{2\pi}\int_D \frac{f(x + ctz)}{\sqrt{1 - \lVert z \rVert^2}}\,dz\bigr) + \frac{t}{2\pi}\int_D \frac{g(x + ctz)}{\sqrt{1 - \lVert z \rVert^2}}\,dz$ is a solution of the wave equation on $\mathbb{R}^2 \times \mathbb{R}$ with initial data $f$, $g$, and it is the only one.
2. (**As an integral over a disc**) If $\varphi : \mathbb{R}^2 \to \mathbb{R}$ is continuous and $t > 0$, then $\frac{t}{2\pi}\int_D \frac{\varphi(x + ctz)}{\sqrt{1 - \lVert z \rVert^2}}\,dz = \frac{1}{2\pi c}\int_{B(x, ct)} \frac{\varphi(y)\,dy}{\sqrt{c^2t^2 - \lVert y - x \rVert^2}}$.
3. (**All solutions, and size**) If $u$ is a solution of the wave equation on $\mathbb{R}^2 \times I$ with initial data $f$, $g$ (no smoothness of $f$, $g$ is assumed separately), then at all points of $\mathbb{R}^2 \times I$, $u(x, t) = \frac{1}{2\pi}\int_D \frac{w_{x,t}(z)}{\sqrt{1 - \lVert z \rVert^2}}\,dz$ with $w_{x,t}(z) = f(x + ctz) + ct\,\langle \operatorname{grad} f(x + ctz), z \rangle + t\,g(x + ctz)$. If $K, L, N \ge 0$ and $|f| \le K$, $\lVert \operatorname{grad} f \rVert \le L$, $|g| \le N$ at all points of $C(x, c|t|)$, then $|u(x, t)| \le K + c|t|L + |t|N$.
4. (**Sign**) Let the space dimension $n$ be one of $1$, $2$, $3$ and let $u$ be a solution of the wave equation on $\mathbb{R}^n \times I$ with initial data $f = 0$ and $g \ge 0$. Then $u(x, t) \ge 0$ for all $x$ and all $t \in I$ with $t \ge 0$, and $u(x, t) \le 0$ for $t \le 0$.
:::

## 직관

공간 속에 끝없이 긴 수직 막대를 세우고 한꺼번에 두드리면 그 소리의 단면이 평면의 파동입니다. 공간의 점 $x$를 중심으로 하는 반지름 $ct$인 구면은 막대 여럿과 만나고, 위에서 내려다보면 원판을 덮습니다. 그래서 공간에서는 구면만 보면 되었던 것이 평면에서는 원판 전체를 보아야 하는 것으로 바뀝니다.

원판의 점이 모두 똑같은 몫을 갖지는 않습니다. 구면을 바닥에 내리누르면 가장자리는 면이 거의 수직으로 서 있어 많이 겹칩니다. 그 겹치는 정도가 $1/\sqrt{1 - \lVert z \rVert^2}$입니다. 그래서 가장자리, 곧 지금 막 도착하는 신호의 몫이 가장 크고 안쪽의 몫은 작습니다. 그러나 안쪽의 몫은 $0$이 아니며, 이것이 첫 물결이 지나간 뒤에도 물이 일렁이는 까닭입니다.

(4)는 $f = 0$일 때의 공식이 모두 $g$에 $0$ 이상인 무게를 주어 더한 것이라는 데서 나옵니다. 처음 모양이 있으면 이 말은 틀립니다. 미분이 들어오기 때문입니다.

## 증명

:::idea
자료를 셋째 변수에 따르지 않는 $\mathbb{R}^3$의 함수로 올리고 키르히호프 공식을 쓴다. 해도 셋째 변수에 따르지 않으며, 구면 위의 평균은 원판 위의 적분이 된다.
:::

:::hint
(3)에서는 $\mathbb{R}^2 \times I$의 해를 올린 것이 $\mathbb{R}^3 \times I$의 해라는 것부터 확인한다.
:::

:::proof
$\mathbb{R}^2$의 함수 $\varphi$에 대하여 $\varphi^{\uparrow}(x \frown y) = \varphi(x)$라 쓴다($x \frown y$는 [[rn-identifications-and-concatenation|이어 붙인 벡터]]이다). $\varphi$가 연속이면 [[method-of-descent|내려오는 방법]]의 (4)를 $n = 2$로 써서
$$
\begin{aligned}
&\mathsf{m}\bigl(\varphi^{\uparrow}(x \frown y + ct\omega)\bigr) \\
&\ = \frac{1}{2\pi}\int_D \frac{\varphi(x + ctz)}{\sqrt{1 - \lVert z \rVert^2}}\,dz
\end{aligned} \quad (\dagger)
$$
이다.

**1의 증명.** $f^{\uparrow}$는 세 번, $g^{\uparrow}$는 두 번 연속미분가능하다([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)과 (5)). [[kirchhoff-formula-for-the-wave-equation|키르히호프 공식]]의 (1)이 주는 $\mathbb{R}^3 \times \mathbb{R}$의 해를 $U$라 하면, 내려오는 방법의 (1)에 의해 $u(x, t) = U(x \frown 0, t)$는 초깃값이 $f$, $g$인 해이다. $(\dagger)$를 $f$와 $g$에 쓰면 적은 식이 된다. 하나뿐인 것은 [[finite-propagation-speed-of-waves|파동의 유한한 전파 속도와 유일성]]의 (2)이다.

**2의 증명.** $y = x + ctz$는 $D$를 $B(x, ct)$로 보내는 일차 사상이고 $\lVert y - x \rVert = ct\lVert z \rVert$이므로 $\sqrt{1 - \lVert z \rVert^2} = \frac{1}{ct}\sqrt{c^2t^2 - \lVert y - x \rVert^2}$이다. [[change-of-variables-on-open-sets|열린집합 위의 변수변환]]의 (5)에 의해 왼쪽은
$$
\frac{t}{2\pi} \cdot \frac{ct}{(ct)^2}\int_{B(x, ct)} \frac{\varphi(y)\,dy}{\sqrt{c^2t^2 - \lVert y - x \rVert^2}}
$$
이고 상수는 $\frac{1}{2\pi c}$이다.

**3의 증명.** $U(x \frown y, t) = u(x, t)$는 여러 차원의 파동방정식의 (2)에 의해 $\mathbb{R}^3 \times I^\circ$에서 해이고, 그 연속성과 일계 편도함수의 넓힘은 $u$의 것에서 나오므로 $\mathbb{R}^3 \times I$에서 해이다. 초깃값은 $f^{\uparrow}$, $g^{\uparrow}$이다. $\operatorname{grad} f^{\uparrow}(x \frown y) = \operatorname{grad} f(x) \frown 0$이므로 $\omega = z \frown s \in \mathbb{S}^2$이면
$$
\begin{aligned}
&\langle \operatorname{grad} f^{\uparrow}(x \frown 0 + ct\omega), \omega \rangle \\
&\quad = \langle \operatorname{grad} f(x + ctz), z \rangle
\end{aligned}
$$
이다. 키르히호프 공식의 (4)에 의해 $u(x, t)$는 $\omega = z \frown s$에서의 값이 $w_{x,t}(z)$인 함수의 평균이다. $w_{x,t}$는 $C(0, 1)$에서 연속이므로 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (6)의 하강법에 의해 적은 식이 된다.

$z \in D$이면 $x + ctz \in C(x, c|t|)$이고 $\lVert z \rVert < 1$이므로 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $|w_{x,t}(z)| \le K + c|t|L + |t|N$이다. 평균의 (6)에 의해 $\frac{1}{2\pi}\int_D (1 - \lVert z \rVert^2)^{-1/2}\,dz = 1$이므로 [[integral-on-an-open-set|열린집합 위의 적분]]의 (4)에서 크기의 부등식이 나온다.

**4의 증명.** $n = 3$이면 키르히호프 공식의 (4)에 의해 $u(x, t) = t\,\mathsf{m}(g(x + ct\omega))$이고 평균은 $0$ 이상이다. $n = 2$이면 (3)에 의해 $u(x, t) = \frac{t}{2\pi}\int_D g(x + ctz)(1 - \lVert z \rVert^2)^{-1/2}\,dz$이다. $n = 1$이면 [[general-solution-of-the-wave-equation|파동방정식의 일반해]]의 (4)에 의해 $\mathbb{R} \times I^\circ$에서 $u$와 같은 $\mathbb{R}^2$의 해가 있고, $u$와 $\partial_tu$가 $\mathbb{R} \times I$까지 연속이므로 그 초깃값도 $0$, $g$이다. [[dalembert-formula|달랑베르 공식]]의 (1)의 (iii)에 의해 $u(x, t) = \frac{1}{2c}\int_{x-ct}^{x+ct} g$이다. 세 경우 모두 부호는 $t$의 부호와 같거나 $0$이다.
:::

## 예시와 반례

:::example[원점에 남는 물결]
$c = 1$, $f = 0$이고 $\lVert x \rVert \le 1$에서 $g(x) = (1 - \lVert x \rVert^2)^3$, 그 밖에서 $g = 0$이라 합시다. $t > 1$일 때 원점의 값은 (2)와 [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]에 의해
$$
u(0, t) = \int_0^1 \frac{(1 - r^2)^3\,r}{\sqrt{t^2 - r^2}}\,dr
$$
입니다. $\tau = \sqrt{t^2 - r^2}$, $b = \sqrt{t^2 - 1}$로 [[change-of-variables|치환]]하면 $1 - r^2 = \tau^2 - b^2$이므로
$$
\begin{aligned}
u(0, t) &= \int_b^t (\tau^2 - b^2)^3\,d\tau \\
&= \Bigl[\tfrac{\tau^7}{7} - \tfrac{3b^2\tau^5}{5} + b^4\tau^3 - b^6\tau\Bigr]_b^t
\end{aligned}
$$
입니다. $t = 2$, $5$, $20$에서 값은 약 $0.0642$, $0.0251$, $0.00625$입니다. $0$이 되지 않고 $\frac{1}{8t}$에 가까워지며 천천히 줄어듭니다. 같은 모양의 처음 속도를 공간에서 주면 $ct \ge 1$일 때 원점의 값은 $0$입니다.
:::

:::example[처음 모양이 거리의 제곱일 때]
$f(x) = \lVert x \rVert^2$, $g = 0$입니다. (3)에서 $w_{x,t}(z) = \lVert x + ctz \rVert^2 + 2ct\langle x + ctz, z \rangle = \lVert x \rVert^2 + 4ct\langle x, z \rangle + 3c^2t^2\lVert z \rVert^2$입니다. 일차항의 적분은 $0$이고
$$
\begin{aligned}
&\frac{1}{2\pi}\int_D \frac{\lVert z \rVert^2}{\sqrt{1 - \lVert z \rVert^2}}\,dz \\
&\quad = \int_0^1 \frac{r^3}{\sqrt{1 - r^2}}\,dr = \frac23
\end{aligned}
$$
이므로 $u(x, t) = \lVert x \rVert^2 + 2c^2t^2$입니다. 방정식에 넣으면 $4c^2 = c^2 \cdot 4$로 맞습니다.
:::

:::counterexample[처음 모양이 0 이상인데 음수가 되는 해]
$c = 1$, $g = 0$이고 $\lVert x \rVert \le 1$에서 $f(x) = (1 - \lVert x \rVert^2)^4$, 그 밖에서 $f = 0$입니다. $f$는 세 번 연속미분가능하고 $0$ 이상입니다. $t > 1$이면 원점의 값은 $\int_0^1 (1 - r^2)^4\,r\,(t^2 - r^2)^{-1/2}\,dr$를 $t$로 미분한 것입니다. 적분 안에서 미분하면
$$
\begin{aligned}
&u(0, t) \\
&\ = -t\int_0^1 \frac{(1 - r^2)^4\,r}{(t^2 - r^2)^{3/2}}\,dr < 0
\end{aligned}
$$
입니다. (4)의 가정 $f = 0$을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$t = 0$일 때 (1)의 식은 정말 $f(x)$입니까?]
그렇습니다. $t \cdot A(t)$를 미분하면 $t = 0$에서 $A(0)$이고, $A(0) = \frac{f(x)}{2\pi}\int_D (1 - \lVert z \rVert^2)^{-1/2}\,dz = f(x)$입니다. $g$의 몫은 $t = 0$에서 $0$입니다.
:::

:::check[$g = 1$, $f = 0$이면 (2)의 오른쪽은 무엇입니까?]
$\frac{1}{2\pi c}\int_{B(x, ct)} (c^2t^2 - \lVert y - x \rVert^2)^{-1/2}\,dy = \frac1c\int_0^{ct} \frac{r}{\sqrt{c^2t^2 - r^2}}\,dr = t$입니다. 모든 점이 같은 속도 $1$로 움직이는 해와 같습니다.
:::
