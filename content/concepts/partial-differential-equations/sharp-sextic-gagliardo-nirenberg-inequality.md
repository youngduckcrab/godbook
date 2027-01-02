---
title: 직선 위의 여섯제곱 가글리아르도–니런버그 부등식
title_en: The Sharp Sextic Gagliardo–Nirenberg Inequality on the Line
aliases: [가글리아르도–니런버그 부등식, 여섯제곱 가글리아르도–니런버그 부등식, sharp Gagliardo–Nirenberg inequality]
kind: theorem
field: partial-differential-equations
msc: ["26D10", "46E35", "35Q55"]
level: grad
summary: 직선 위의 함수의 여섯제곱의 적분은 제곱의 적분의 제곱과 미분의 제곱의 적분의 곱으로 눌린다. 가장 작은 상수가 4/π² 임을 증명하고, 등호가 되는 함수를 적고, 비선형 슈뢰딩거 방정식의 에너지가 아래로 눌리는 문턱을 구한다.
requires: [sobolev-spaces-on-rn-by-fourier, complex-l2-and-sobolev-spaces, change-of-variables-on-open-sets, integrals-of-real-rational-functions, fundamental-theorem-of-calculus-first-form, extreme-value-theorem, area-of-a-disc, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses]
proof: full
sources:
  - ref: holmer-roudenko-blow-up-cubic-nls
    loc: "2절, 식 (2.2)–(2.4), p.8–9"
    checked: original
    note: "출처는 ℝᴺ 의 일반적인 거듭제곱에서 가글리아르도–니런버그 부등식 (2.2)를 인용하고, 가장 작은 상수를 바닥상태 Q 의 L² 노름으로 적는다. 그 자리에 증명은 없다. 이 항목은 N = 1, p = 5 인 경우이고, 바닥상태의 존재를 쓰지 않는 (1)의 증명과 (2), (3)은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbf{H}^1 = \mathbf{H}^1(\mathbb{R}; \mathbb{C})$이고 $J$, $\mathsf{D}$, $\lVert \cdot \rVert$는 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 것이다. $u \in \mathbf{H}^1$의 함수, 곧 $u = Jf$인 연속함수 $f : \mathbb{R} \to \mathbb{C}$를 $f_u$로 쓴다([[sobolev-spaces-on-rn-by-fourier|푸리에 변환으로 적는 소볼레프 공간]]의 (4)의 (i)). $\operatorname{sech}x = \dfrac{1}{\cosh x}$이다.

다음이 성립한다.

1. (**부등식**) 모든 $u \in \mathbf{H}^1$에서
   $$
   \int_{\mathbb{R}}|f_u|^6 \le \frac{4}{\pi^2}\,\lVert u \rVert^4\,\lVert \mathsf{D}u \rVert^2
   $$
   이다.
2. (**등호**) $c \in \mathbb{C}$, $\lambda > 0$, $x_0 \in \mathbb{R}$이고 $f(x) = c\,(\operatorname{sech}\lambda(x - x_0))^{1/2}$이면 $Jf \in \mathbf{H}^1$이고 (1)에서 등호가 성립한다. 따라서 $\frac{4}{\pi^2}$를 더 작은 수로 바꿀 수 없다.
3. (**에너지의 아래 한계**) $\kappa < 0$이면 모든 $u \in \mathbf{H}^1$에서
   $$
   \begin{aligned}
   &\frac12\lVert \mathsf{D}u \rVert^2 + \frac{\kappa}{3}\int_{\mathbb{R}}|f_u|^6 \\
   &\quad \ge \frac12\Bigl(1 - \frac{8|\kappa|}{3\pi^2}\lVert u \rVert^4\Bigr)\lVert \mathsf{D}u \rVert^2
   \end{aligned}
   $$
   이다. 오른쪽의 괄호는 정확히 $\lVert u \rVert^4 < \dfrac{3\pi^2}{8|\kappa|}$일 때 양수이다.
:::

:::english
Let $\mathbf{H}^1 = \mathbf{H}^1(\mathbb{R}; \mathbb{C})$, and for $u \in \mathbf{H}^1$ let $f_u$ be the continuous function with $u = Jf_u$. Let $\operatorname{sech} = 1/\cosh$.

1. (**Inequality**) $\int_{\mathbb{R}}|f_u|^6 \le \frac{4}{\pi^2}\lVert u \rVert^4\lVert \mathsf{D}u \rVert^2$ for every $u \in \mathbf{H}^1$.
2. (**Equality**) If $c \in \mathbb{C}$, $\lambda > 0$, $x_0 \in \mathbb{R}$ and $f(x) = c\,(\operatorname{sech}\lambda(x - x_0))^{1/2}$, then $Jf \in \mathbf{H}^1$ and equality holds in (1). Hence $\frac{4}{\pi^2}$ cannot be replaced by a smaller number.
3. (**Lower bound for the energy**) If $\kappa < 0$, then for every $u \in \mathbf{H}^1$
   $$
   \begin{aligned}
   &\frac12\lVert \mathsf{D}u \rVert^2 + \frac{\kappa}{3}\int_{\mathbb{R}}|f_u|^6 \\
   &\quad \ge \frac12\Bigl(1 - \frac{8|\kappa|}{3\pi^2}\lVert u \rVert^4\Bigr)\lVert \mathsf{D}u \rVert^2.
   \end{aligned}
   $$
   The bracket on the right is positive exactly when $\lVert u \rVert^4 < \frac{3\pi^2}{8|\kappa|}$.
:::

## 직관

모래 한 더미를 좁고 높게 쌓으려면 비탈이 가팔라야 합니다. 모래의 양이 $\lVert u \rVert^2 = \int|f|^2$이고 비탈의 가파름이 $\lVert \mathsf{D}u \rVert$이며, $\int|f|^6$은 높은 곳을 크게 세는 양입니다. 이 부등식은 모래의 양과 비탈이 정해지면 얼마나 높이 몰릴 수 있는지의 한계를 말합니다.

거듭제곱의 수는 마음대로 정할 수 없습니다. $f(x)$를 $f(\lambda x)$로 바꾸면 왼쪽은 $\lambda^{-1}$배, $\lVert u \rVert^4$은 $\lambda^{-2}$배, $\lVert \mathsf{D}u \rVert^2$은 $\lambda$배가 되어 두 쪽이 똑같이 변합니다. 또 $f$에 상수를 곱하면 두 쪽 모두 여섯제곱으로 변합니다. 오른쪽에 $\lVert \mathsf{D}u \rVert$가 꼭 두 번 나온다는 점이 중요합니다. 운동에너지 $\frac12\lVert \mathsf{D}u \rVert^2$과 같은 차수이므로, 둘의 싸움은 상수의 크기로 결판납니다. 그래서 여기서는 상수가 정확해야 합니다.

[[ladyzhenskaya-and-sobolev-inequalities|라디젠스카야 부등식과 소볼레프 부등식]]의 (1)에 $p = 6$을 넣으면 같은 꼴의 부등식이 상수 $1$로 나옵니다. 여기의 상수는 $\frac{4}{\pi^2} \approx 0.405$입니다. (3)의 문턱은 상수에 반비례하므로, 정확한 상수를 쓰면 허용되는 $\lVert u \rVert^4$이 약 $2.47$배로 늘고 그보다 더 늘릴 수는 없습니다.

## 증명

:::idea
$h = |f|$의 최댓값을 $m$이라 하자. $h$는 $0$에서 $m$까지 올라갔다가 다시 내려온다. 높이마다 알맞은 무게 $y\sqrt{m^4 - y^4}$를 주고 오르내린 길이를 재면 아래에서는 원의 넓이가, 위에서는 코시–슈바르츠 부등식으로 세 적분이 나온다.
:::

:::hint
$\int_0^m y\sqrt{m^4 - y^4}\,dy$를 $w = y^2$으로 바꾸면 반지름이 $m^2$인 원의 넓이의 $\frac18$이다.
:::

:::hint
코시–슈바르츠 부등식으로 얻은 식을 $m$을 모르는 채로 쓰려면, $m^4$을 변수로 보고 이차식의 최댓값을 구한다.
:::

:::proof
**(1).** (가) *값이 $0$ 이상인 함수.* $h : \mathbb{R} \to \mathbb{R}$가 연속미분가능하고 어떤 닫힌 유계 구간 밖에서 $0$이며 $h \ge 0$이고 영함수가 아니라 하자. $N = \int h^2$, $D = \int h'^2$, $S = \int h^6$으로 쓴다. $h$는 [[extreme-value-theorem|최댓값]] $m > 0$을 어떤 점 $x_1$에서 갖는다. $0 \le y \le m$에서
$$
\Gamma(y) = \int_0^y r\sqrt{m^4 - r^4}\,dr
$$
로 두면 $\Gamma$는 연속미분가능하고 $\Gamma(0) = 0$이다. $w = r^2$으로 바꾸면 $\Gamma(m) = \frac12\int_0^{m^2}\sqrt{m^4 - w^2}\,dw$이고, 이 적분은 반지름이 $m^2$인 [[area-of-a-disc|원판]]의 넓이의 $\frac14$이므로 $\Gamma(m) = \frac{\pi m^4}{8}$이다. $\Gamma(h(x))$의 도함수는 $h\sqrt{m^4 - h^4}\,h'$이고 $\Gamma(h)$는 먼 곳에서 $0$, $x_1$에서 $\Gamma(m)$이다. $x_1$의 왼쪽과 오른쪽에 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리]]를 쓰면
$$
\begin{aligned}
\frac{\pi m^4}{4} &= 2\Gamma(m) \\
&\le \int_{\mathbb{R}}|h'|\,h\sqrt{m^4 - h^4} \\
&\le D^{1/2}(m^4N - S)^{1/2}
\end{aligned}
$$
이다. 마지막은 코시–슈바르츠 부등식이다. 왼쪽이 양수이므로 $D > 0$이고, $z = m^4$으로 쓰면
$$
S \le Nz - \frac{\pi^2z^2}{16D} \le \frac{4}{\pi^2}N^2D
$$
이다. 가운데 식은 $z$의 이차식이고 $z = 8ND/\pi^2$에서 최댓값 $4N^2D/\pi^2$을 갖기 때문이다.

(나) *시험함수.* $\varphi \in C_c^\infty(\mathbb{R}; \mathbb{C})$가 영함수가 아니라 하자. $\delta > 0$에 대하여 $h_\delta = \sqrt{|\varphi|^2 + \delta^2} - \delta$는 연속미분가능하고 $\varphi = 0$인 곳에서 $0$이며
$$
\begin{aligned}
&|\varphi| - \delta \le h_\delta \le |\varphi|, \\
&|h_\delta'| = \frac{|\operatorname{Re}(\overline{\varphi}\varphi')|}{\sqrt{|\varphi|^2 + \delta^2}} \le |\varphi'|
\end{aligned}
$$
이다. $h_\delta$는 영함수가 아니므로 (가)에 의해 $\int h_\delta^6 \le \frac{4}{\pi^2}\bigl(\int|\varphi|^2\bigr)^2\int|\varphi'|^2$이다. $\varphi$가 $0$이 아닌 곳은 유계 구간에 들고 거기서 $h_\delta$는 $|\varphi|$로 고르게 수렴하므로, $\delta \to 0$으로 보내면 $\varphi$의 부등식이 된다. 영함수에서는 두 쪽이 $0$이다.

(다) *일반적인 $u$.* $u$를 $J(|f_u|^2f_u)$로 보내는 사상은 $\mathbf{H}^1$에서 $\mathbf{H}^1$로 가는 연속 사상이다([[sobolev-spaces-on-rn-by-fourier|푸리에 변환으로 적는 소볼레프 공간]]의 (6)의 (iii)을 $P(z, \overline{z}) = z^2\overline{z}$에 쓴다). $\int|f_u|^6 = \lVert J(|f_u|^2f_u) \rVert^2$이므로 (1)의 두 쪽은 모두 $u \in \mathbf{H}^1$의 연속함수이다. 시험함수가 주는 원소는 $\mathbf{H}^1$에서 조밀하므로(같은 항목의 (1)) (나)에서 (1)을 얻는다.

**(2).** $c = 0$이면 두 쪽이 $0$이다. $c \ne 0$이라 하자. $x$를 $\frac{x}{\lambda} + x_0$으로 바꾸고 $c$로 나누면 (1)의 두 쪽은 같은 수 $|c|^6\lambda^{-1}$을 곱한 것이 되므로([[change-of-variables-on-open-sets|변수 바꾸기]]의 (5)) $c = \lambda = 1$, $x_0 = 0$으로 둔다. $f(x) = (\operatorname{sech}x)^{1/2}$은 매끄럽고 $f'(x) = -\frac12\tanh x\cdot f(x)$이다. $|f|^2 = \operatorname{sech}x \le 2e^{-|x|}$이므로 $f, f' \in \mathcal{R}^2(\mathbb{R}; \mathbb{C})$이고, $Jf \in \mathbf{H}^1$, $\mathsf{D}Jf = Jf'$이다([[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 (6)의 (iii), (iv)). [[integrals-of-real-rational-functions|arctan 의 도함수]]는 $\frac{1}{1 + y^2}$이고 $\sinh' = \cosh$, $(\cosh x)^2 = 1 + (\sinh x)^2$이므로 $(\arctan(\sinh x))' = \operatorname{sech}x$이고, $(\operatorname{sech}x\tanh x)' = 2(\operatorname{sech}x)^3 - \operatorname{sech}x$이다([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (2), (4), [[hyperbolic-tangent-and-inverses|쌍곡탄젠트]]의 (3)). 그래서
$$
\begin{aligned}
\int f^2 &= \int\operatorname{sech}x\,dx = \pi, \\
\int f^6 &= \int(\operatorname{sech}x)^3dx = \frac{\pi}{2}, \\
\int f'^2 &= \frac14\int\bigl(\operatorname{sech}x - (\operatorname{sech}x)^3\bigr)dx \\
&= \frac{\pi}{8}
\end{aligned}
$$
이다. $\frac{4}{\pi^2}\cdot\pi^2\cdot\frac{\pi}{8} = \frac{\pi}{2}$이므로 등호가 성립한다.

**(3).** $\frac{|\kappa|}{3}\int|f_u|^6$에 (1)을 쓰면 $\frac{4|\kappa|}{3\pi^2}\lVert u \rVert^4\lVert \mathsf{D}u \rVert^2$ 이하이다. 이것을 $\frac12\lVert \mathsf{D}u \rVert^2$에서 뺀다.
:::

## 예시와 반례

:::example[가우스 함수는 상수에 조금 못 미친다]
$f(x) = e^{-x^2/2}$이면 $\int f^2 = \sqrt{\pi}$, $\int f'^2 = \frac{\sqrt{\pi}}{2}$, $\int f^6 = \sqrt{\pi/3}$입니다. 두 쪽의 비는
$$
\frac{\int f^6}{\lVert f \rVert^4\lVert f' \rVert^2} = \frac{2}{\pi\sqrt3} \approx 0.3676
$$
이고 $\frac{4}{\pi^2} \approx 0.4053$보다 작습니다. 가장 좋은 함수가 아니어도 상수의 $90$퍼센트 남짓까지 갑니다.
:::

:::example[같은 방법으로 얻는 네제곱 부등식]
무게를 $y\sqrt{m^2 - y^2}$으로 바꾸면 네제곱의 부등식이 나옵니다. 증명의 (가)의 $h$에서 $Q = \int h^4$이라 하면
$$
\begin{aligned}
\frac{2m^3}{3} &= 2\int_0^m y\sqrt{m^2 - y^2}\,dy \\
&\le D^{1/2}(m^2N - Q)^{1/2}
\end{aligned}
$$
이므로 $z = m^2$으로 $Q \le Nz - \frac{4z^3}{9D}$입니다. 오른쪽은 $z = \frac{\sqrt{3DN}}{2}$에서 가장 크고 그 값은 $\frac{1}{\sqrt3}N^{3/2}D^{1/2}$입니다. $h = \operatorname{sech}$이면 $N = 2$, $D = \frac23$, $\int h^4 = \frac43$이어서 오른쪽과 같으므로, 이 상수도 줄일 수 없습니다. 직관에서 말한 부등식에 $p = 4$를 넣으면 상수가 $1$입니다.
:::

:::counterexample[미분을 빼면 누를 수 없다]
$\int|f|^6 \le C\lVert u \rVert^6$인 상수 $C$는 없습니다. $\lambda > 0$일 때 $f(x) = \lambda^{1/2}e^{-\lambda^2x^2/2}$이면 $\lVert u \rVert^2 = \sqrt{\pi}$는 $\lambda$에 따라 변하지 않지만 $\int|f|^6 = \lambda^2\sqrt{\pi/3}$은 얼마든지 커집니다. 모래의 양만 정해서는 더미가 바늘처럼 솟는 것을 막지 못합니다.
:::

:::counterexample[구간 위의 상수함수]
유한한 구간에서는 같은 부등식이 성립하지 않습니다. $(0, 1)$에서 $f = 1$이면 $\int f^6 = 1$이지만 $\int f'^2 = 0$입니다. 증명에서 $h$가 양쪽 먼 곳에서 $0$이라는 것, 곧 꼭대기까지 올라갔다 내려와야 한다는 것을 썼습니다.
:::

## 확인 질문

:::check[$\kappa = -2$일 때 가우스 함수 $u = J(ce^{-x^2/2})$에서 (3)의 괄호가 양수인 $|c|$의 범위는?]
$\lVert u \rVert^4 = \pi|c|^4$이고 문턱은 $\frac{3\pi^2}{16}$입니다. 따라서 $|c|^4 < \frac{3\pi}{16} \approx 0.589$, 곧 $|c| < 0.876$입니다.
:::

:::check[(1)에서 $\int|f_u|^6$의 자리에 $\int|f_u|^8$을 넣고 $\lVert u \rVert^a\lVert \mathsf{D}u \rVert^b$로 누르려면 $a$와 $b$는 얼마여야 하는가?]
$f$에 상수를 곱해 보면 $a + b = 8$입니다. $f(\lambda x)$로 바꾸면 왼쪽은 $\lambda^{-1}$배, 오른쪽은 $\lambda^{(b - a)/2}$배이므로 $b - a = -2$입니다. 따라서 $a = 5$, $b = 3$입니다. 미분이 세 번 나와 운동에너지의 차수 $2$를 넘습니다. 이때는 상수를 아무리 잘 구해도 $\lVert u \rVert$만의 문턱으로 에너지를 아래에서 누를 수 없습니다.
:::
