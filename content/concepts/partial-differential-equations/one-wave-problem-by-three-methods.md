---
title: 파동방정식의 한 문제를 여러 방법으로 풀기
title_en: One Wave Problem Solved by Several Methods
aliases: [한 문제를 여러 방법으로, 반사와 고유함수와 라플라스 변환과 도약법의 비교, 구면 평균과 푸리에 변환의 비교, one wave problem by three methods]
kind: proposition
field: partial-differential-equations
msc: ["35L05", "35L20", "65M06"]
level: grad
summary: "양 끝을 붙잡은 줄의 한 문제를 반사, 고유함수 전개, 라플라스 변환, 도약법으로 풀고, 공간에서 공 하나를 두드린 문제를 거리 곱하기, 구면 평균, 푸리에 변환으로 푼다. 답이 모두 같다는 것을 계산으로 증명하고, 방법마다 무엇이 바로 보이는지를 견준다."
requires: [wave-equation-in-several-dimensions, vibrating-string, trigonometric-addition-formulas, laplace-transform, laplace-transform-table, laplace-transform-method-for-waves, leapfrog-scheme, radial-waves, kirchhoff-formula-for-the-wave-equation, method-of-spherical-means, spherical-mean-in-rn, polar-coordinates-in-rn, fourier-transform-on-rn, fourier-inversion-on-rn, fourier-method-for-the-wave-equation, complex-valued-integrals-over-open-sets, integration-by-parts, huygens-principle, finite-propagation-speed-of-waves, weak-solutions-of-the-wave-equation-on-the-line]
sources:
  - ref: jakobsen-introduction-to-pdes
    loc: "11.1.3 The Cauchy problem for the wave equation, 식 (620)–(624)와 그 뒤의 논의 (pp.190–193); 10.2.1절, 식 (311), (312) (p.137)"
    checked: original
    note: "한 초깃값 문제를 푸리에 변환으로 풀어 달랑베르 공식에 이르는 절이다. 두 길의 답을 견준다는 생각을 여기서 가져왔다. 10.2.1절은 줄의 정상파 하나를 삼각함수의 공식으로 왼쪽과 오른쪽으로 가는 두 파동의 합으로 고쳐 적으며, (1)의 (i)과 (ii)가 같다는 계산이 이것이다. 11.1.3절은 직선의 문제를 다루며, 초깃값 g 의 변환을 λ 로 나눈 적분은 주값으로 읽자고 한다. (2)의 공 문제와 계산은 이 사이트에서 썼고, 거기서는 적분이 절대수렴한다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "2.10.4절 (pp.191–192); 2.14.6절 Spherical waves, 식 (2.148)–(2.150) (pp.225–226)"
    checked: original
    note: "쿠란트 수가 1 이면 도약법의 값이 격자점에서 정확하다는 것이다. (1)의 (iv)가 이것을 쓴다. 2.14.6절은 거리에만 따르는 파동에 거리를 곱하면 1차원 파동방정식을 만족한다고 적으며, (2)의 (i)이 이 길이다. 진술의 네 식을 나란히 둔 것과 (1)의 (iii)의 계산은 이 사이트의 것이다."
proof: full
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$c$는 양의 실수이다. $s_+ = \max(s, 0)$으로 쓴다.

1. (**줄 하나를 네 방법으로**) 모든 실수 $x$에서 $f(x) = (\sin \pi x)^3$이라 하자. 길이가 $1$이고 [[vibrating-string|양 끝을 붙잡은 줄]]의 해 가운데 처음 모양이 $f$($0 \le x \le 1$)이고 처음 속도가 $0$인 것은 정확히 하나이다. 그것을 $u$라 하면 $0 \le x \le 1$, $t \ge 0$에서 다음이 성립한다.
   - (i) (반사)
     $$
     \begin{aligned}
     &u(x, t) \\
     &\ = \tfrac{1}{2}\bigl(f(x + ct) \\
     &\qquad + f(x - ct)\bigr)
     \end{aligned}
     $$
   - (ii) (고유함수 전개)
     $$
     \begin{aligned}
     &u(x, t) \\
     &= \tfrac{3}{4}\cos(\pi ct)\sin(\pi x) \\
     &\ - \tfrac{1}{4}\cos(3\pi ct)\sin(3\pi x)
     \end{aligned}
     $$
   - (iii) (라플라스 변환) $s > 0$이라 하고, $t$에 대한 [[laplace-transform|라플라스 변환]] $\mathscr{L}(u(x, \cdot))(s)$를 $U(x)$로 쓰자. $U$는 $[0, 1]$에서 연속이고 $(0, 1)$에서 두 번 미분가능하며
     $$
     \begin{gathered}
     c^2U'' = s^2U - sf, \\
     U(0) = U(1) = 0
     \end{gathered}
     $$
     인 오직 하나의 함수이고
     $$
     \begin{aligned}
     &U(x) \\
     &= \frac{3}{4}\,\frac{s}{s^2 + \pi^2c^2}\sin(\pi x) \\
     &\ - \frac{1}{4}\,\frac{s}{s^2 + 9\pi^2c^2}\sin(3\pi x)
     \end{aligned}
     $$
     이다.
   - (iv) (도약법) $N \ge 2$는 정수이고 $h = \frac{1}{N}$, $k = \frac{h}{c}$라 하자. 처음 모양 $f$, 처음 속도 $0$에서 시작하는 [[leapfrog-scheme|도약법]]의 값은 모든 $0 \le i \le N$, $j \ge 0$에서 $U^j_i = u(ih, jk)$이다.
2. (**공 하나를 세 방법으로**) $\mathbb{R}^3 \times \mathbb{R}$에서 초깃값이 $0$과 $g(x) = (1 - \lVert x \rVert^2)_+^3$인 [[wave-equation-in-several-dimensions|파동방정식의 해]]는 정확히 하나이다. 그것을 $u$라 하고 $Q(s) = \frac{1}{8}(1 - s^2)_+^4$으로 두자. $r = \lVert x \rVert > 0$과 모든 실수 $t$에서
   $$
   \begin{aligned}
   &u(x, t) \\
   &\ = \frac{1}{2cr}\bigl(Q(r - ct) \\
   &\qquad - Q(r + ct)\bigr)
   \end{aligned} \quad (\ast)
   $$
   이고 $u(0, t) = t(1 - c^2t^2)_+^3$이다. 오른쪽의 값은 다음 세 길로 나온다.
   - (i) (거리 곱하기) $w(r, t) = r\,u(x, t)$는 줄의 파동이고, $\gamma(s) = s(1 - s^2)_+^3$으로 쓰면
     $$
     w(r, t) = \frac{1}{2c}\int_{r - ct}^{r + ct} \gamma(s)\,ds
     $$
     이다.
   - (ii) (구면 평균) [[spherical-mean-in-rn|구면 위의 평균]] $\mathsf{m}$으로 $u(x, t) = t\,\mathsf{m}\bigl(g(x + ct\omega)\bigr)$이다.
   - (iii) (푸리에 변환) $\rho = \lVert \xi \rVert$이면
     $$
     \begin{aligned}
     &\mathsf{F}g(\xi) \\
     &= 4\pi\int_0^1 Q(s)\cos(2\pi\rho s)\,ds
     \end{aligned}
     $$
     이고, 실수 $C$가 있어 모든 $\xi$에서 $|\mathsf{F}g(\xi)| \le C(1 + \rho)^{-5}$이며
     $$
     \begin{aligned}
     &u(x, t) \\
     &= \int_{\mathbb{R}^3} \mathsf{F}g(\xi)\,\frac{\sin(2\pi c\rho t)}{2\pi c\rho} \\
     &\qquad \cdot e^{2\pi i\langle x, \xi \rangle}\,d\xi
     \end{aligned}
     $$
     이다. $\rho = 0$에서 분수는 $t$로 읽는다.
:::

:::english
Let $c$ be a positive real number. Write $s_+ = \max(s, 0)$.

1. (One string, four methods) Let $f(x) = (\sin \pi x)^3$ for all real $x$. Among the solutions for the string of length $1$ with both ends fixed there is exactly one with initial shape $f$ ($0 \le x \le 1$) and initial velocity $0$. Call it $u$. For $0 \le x \le 1$, $t \ge 0$ the following hold.
   - (i) (Reflection)
     $$
     \begin{aligned}
     &u(x, t) \\
     &\ = \tfrac{1}{2}\bigl(f(x + ct) \\
     &\qquad + f(x - ct)\bigr)
     \end{aligned}
     $$
   - (ii) (Eigenfunction expansion)
     $$
     \begin{aligned}
     &u(x, t) \\
     &= \tfrac{3}{4}\cos(\pi ct)\sin(\pi x) \\
     &\ - \tfrac{1}{4}\cos(3\pi ct)\sin(3\pi x)
     \end{aligned}
     $$
   - (iii) (Laplace transform) Let $s > 0$ and write $U(x)$ for the Laplace transform $\mathscr{L}(u(x, \cdot))(s)$ in $t$. Then $U$ is the only function that is continuous on $[0, 1]$, twice differentiable on $(0, 1)$ and satisfies
     $$
     \begin{gathered}
     c^2U'' = s^2U - sf, \\
     U(0) = U(1) = 0,
     \end{gathered}
     $$
     and
     $$
     \begin{aligned}
     &U(x) \\
     &= \frac{3}{4}\,\frac{s}{s^2 + \pi^2c^2}\sin(\pi x) \\
     &\ - \frac{1}{4}\,\frac{s}{s^2 + 9\pi^2c^2}\sin(3\pi x) .
     \end{aligned}
     $$
   - (iv) (Leapfrog scheme) Let $N \ge 2$ be an integer, $h = \frac{1}{N}$ and $k = \frac{h}{c}$. The values of the leapfrog scheme started from initial shape $f$ and initial velocity $0$ are $U^j_i = u(ih, jk)$ for all $0 \le i \le N$, $j \ge 0$.
2. (One ball, three methods) There is exactly one solution of the wave equation on $\mathbb{R}^3 \times \mathbb{R}$ with initial data $0$ and $g(x) = (1 - \lVert x \rVert^2)_+^3$. Call it $u$ and put $Q(s) = \frac{1}{8}(1 - s^2)_+^4$. For $r = \lVert x \rVert > 0$ and all real $t$
   $$
   \begin{aligned}
   &u(x, t) \\
   &\ = \frac{1}{2cr}\bigl(Q(r - ct) \\
   &\qquad - Q(r + ct)\bigr)
   \end{aligned} \quad (\ast)
   $$
   and $u(0, t) = t(1 - c^2t^2)_+^3$. The value on the right is reached in the following three ways.
   - (i) (Multiplying by the distance) $w(r, t) = r\,u(x, t)$ is a wave on a string, and with $\gamma(s) = s(1 - s^2)_+^3$
     $$
     w(r, t) = \frac{1}{2c}\int_{r - ct}^{r + ct} \gamma(s)\,ds .
     $$
   - (ii) (Spherical means) With the mean $\mathsf{m}$ over the sphere, $u(x, t) = t\,\mathsf{m}\bigl(g(x + ct\omega)\bigr)$.
   - (iii) (Fourier transform) If $\rho = \lVert \xi \rVert$, then
     $$
     \begin{aligned}
     &\mathsf{F}g(\xi) \\
     &= 4\pi\int_0^1 Q(s)\cos(2\pi\rho s)\,ds ,
     \end{aligned}
     $$
     there is a real number $C$ with $|\mathsf{F}g(\xi)| \le C(1 + \rho)^{-5}$ for all $\xi$, and
     $$
     \begin{aligned}
     &u(x, t) \\
     &= \int_{\mathbb{R}^3} \mathsf{F}g(\xi)\,\frac{\sin(2\pi c\rho t)}{2\pi c\rho} \\
     &\qquad \cdot e^{2\pi i\langle x, \xi \rangle}\,d\xi .
     \end{aligned}
     $$
     At $\rho = 0$ the fraction is read as $t$.
:::

## 직관

같은 해를 여러 번 구하는 까닭은 검산만이 아닙니다. 방법마다 답이 다른 모습으로 나오고, 모습이 다르면 한눈에 보이는 것도 다릅니다.

줄의 문제에서 반사의 식은 나아가는 두 모양의 평균입니다. 어느 시각에 어디가 솟아 있는지가 보입니다. 고유함수의 식에서는 두 진동수 $\frac{c}{2}$와 $\frac{3c}{2}$가 보입니다. 라플라스 변환의 식에서는 같은 두 진동수가 분모 $s^2 + \pi^2c^2$과 $s^2 + 9\pi^2c^2$에 숨어 있습니다. 도약법은 식 없이 수만 냅니다.

공의 문제에서는 앞의 두 길이 거의 같은 계산이 됩니다. 중심까지의 거리에만 따르는 자료이기 때문입니다. 푸리에 변환은 먼 길을 돕니다. 공간의 물결을 모두 모은 적분이 결국 한 변수의 푸리에 반전 두 번으로 줄어드는 것을 증명에서 볼 수 있습니다. 공간의 적분에 붙는 $\rho^2$이 두 분모의 $\rho$와 지워지는 것이 그 까닭입니다. 평면에서는 $\rho$가 하나만 붙어 이렇게 지워지지 않습니다.

## 증명

:::idea
줄의 문제는 존재와 유일성을 정리에서 가져오고, 네 식이 저마다 그 해를 적는다는 것을 확인합니다. 라플라스 쪽은 초깃값 때문에 방정식에 $-sf$가 남습니다. $f$가 사인 둘의 합이므로 같은 사인의 상수배를 넣어 특수해를 찾고, 차이가 $0$임을 끝의 값에서 봅니다. 공의 문제는 $\gamma = -Q'$이라는 것이 열쇠입니다. 푸리에 쪽은 극좌표로 한 변수의 적분으로 바꾼 뒤 곱을 합으로 고칩니다.
:::

:::hint[라플라스 변환의 식에서 특수해는 어떻게 찾습니까?]
$U = A\sin \pi x$를 $c^2U'' - s^2U$에 넣으면 $-(\pi^2c^2 + s^2)A\sin \pi x$입니다. 이것이 $-\frac{3}{4}s\sin \pi x$가 되게 $A$를 정합니다.
:::

:::hint[푸리에 변환의 크기가 왜 다섯째 거듭제곱으로 작아집니까?]
$Q$는 $s = 1$에서 세 번 미분해도 $0$입니다. 부분적분을 다섯 번 할 때까지 끝점의 항이 남지 않거나 유계로 남습니다.
:::

:::proof
**(1)의 (i).** 세제곱의 식 $(\sin y)^3 = \frac{3}{4}\sin y - \frac{1}{4}\sin 3y$에 의해
$$
f(x) = \tfrac{3}{4}\sin \pi x - \tfrac{1}{4}\sin 3\pi x
$$
이다. 이 등식은 $\sin 3y = \sin y\cos 2y + \cos y\sin 2y = 3\sin y - 4(\sin y)^3$에서 나온다([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]). $f$는 매끄럽고 홀함수이며 주기가 $2$이고, $x = 0$과 $x = 1$에서 $f = f'' = 0$이다. 따라서 $f$는 $[0, 1]$로 제한한 것의 홀인 $2$-주기 연장이고, 양 끝을 붙잡은 줄의 (3)에 의해 해는 정확히 하나이며 (i)의 식이다.

**(ii).** 실수 $a$에 대하여 $\frac{1}{2}\bigl(\sin a(x + ct) + \sin a(x - ct)\bigr) = \cos(act)\sin(ax)$이다. (i)에 $a = \pi$, $a = 3\pi$로 쓴다.

**(iii).** [[laplace-transform-table|라플라스 변환의 표]]의 (1)에 의해 $s > 0$에서 $\cos(\omega t)$의 변환은 $\frac{s}{s^2 + \omega^2}$이다. (ii)를 변환하면 $U$의 식을 얻는다. $a = \pi$이거나 $a = 3\pi$이고 $V(x) = \frac{s}{s^2 + a^2c^2}\sin(ax)$이면
$$
\begin{aligned}
&c^2V'' - s^2V \\
&= -\frac{(a^2c^2 + s^2)\,s}{s^2 + a^2c^2}\sin(ax) \\
&= -s\sin(ax)
\end{aligned}
$$
이므로 $c^2U'' = s^2U - sf$이다. 끝의 값은 $0$이다.

다른 함수도 같은 조건을 만족하면 둘의 차 $Z$는 $c^2Z'' = s^2Z$의 해이다. [[laplace-transform-method-for-waves|파동방정식의 라플라스 변환법]]의 (2)에 의해 $(0, 1)$에서 $Z(x) = Ae^{-sx/c} + Be^{sx/c}$이고, 연속성에 의해 $[0, 1]$에서도 그렇다. $Z(0) = 0$에서 $B = -A$이고, $Z(1) = A(e^{-s/c} - e^{s/c}) = 0$에서 $A = 0$이다.

**(iv).** 쿠란트 수가 $\frac{ck}{h} = 1$이고 $f(0) = f(1) = 0$이며 처음 속도가 $0$이므로, 도약법의 (3)의 (i)에 의해 $U^j_i$는 (i)의 식의 $(ih, jk)$에서의 값이다.

**(2)의 (i).** $\hat{g}(s) = (1 - s^2)_+^3$은 짝함수이고, $y_+^3$이 $y$에 대하여 두 번 연속미분가능하므로 $\hat{g}$도 그렇다. [[radial-waves|3차원의 구면파]]의 (2)에서 처음 모양을 $0$으로, $\gamma(s) = s\hat{g}(s)$로 두면 해가 정확히 하나 있고
$$
u(x, t) = \frac{1}{2cr}\int_{r - ct}^{r + ct} \gamma(s)\,ds
$$
이며 $u(0, t) = t\hat{g}(ct)$이다. $w = ru$가 줄의 파동이라는 것은 같은 항목의 (1)의 (i)이다. $Q'(s) = -s(1 - s^2)_+^3 = -\gamma(s)$이므로 적분은 $Q(r - ct) - Q(r + ct)$이고 $(\ast)$를 얻는다.

**(ii).** $g$는 두 번 연속미분가능하므로 [[kirchhoff-formula-for-the-wave-equation|키르히호프 공식]]의 (1)에 의해 $u(x, t) = t\,\mathsf{m}(g(x + ct\omega))$이다. 이 식에서 $(\ast)$가 바로 나오는 것도 본다. $t > 0$이면 [[method-of-spherical-means|구면 평균의 방법]]의 (1)의 (iv)에 의해
$$
\begin{aligned}
&t\,\mathsf{m}\bigl(g(x + ct\omega)\bigr) \\
&= \frac{t}{2rct}\int_{|r - ct|}^{r + ct} \gamma(s)\,ds \\
&= \frac{1}{2cr}\bigl(Q(|r - ct|) - Q(r + ct)\bigr)
\end{aligned}
$$
이고 $Q$는 짝함수이다. $t = 0$이면 양쪽이 $0$이다. $t$를 $-t$로 바꾸면 $\mathsf{m}$의 값은 그대로이므로([[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (3)) 왼쪽의 부호가 바뀌고, 오른쪽도 그렇다. 따라서 $t < 0$에서도 성립한다.

**(iii)의 첫 식.** $g$는 연속이고 $\lVert x \rVert \ge 1$에서 $0$이므로 절대적분가능하다. $g(-x) = g(x)$이므로 $\mathsf{F}g(\xi)$는 $g(x)\cos(2\pi\langle x, \xi \rangle)$의 적분이다. $\rho > 0$이라 하자. 구면 평균의 방법의 (1)의 (iii)에서 중심을 $0$으로 두면 $\mathsf{m}(\cos(2\pi s\langle \omega, \xi \rangle)) = \frac{\sin(2\pi\rho s)}{2\pi\rho s}$이므로, [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (1)과 (4)에서 $n = 3$인 경우에 의해
$$
\begin{aligned}
\mathsf{F}g(\xi) &= 4\pi\int_0^1 s^2(1 - s^2)^3 \\
&\qquad \cdot \frac{\sin(2\pi\rho s)}{2\pi\rho s}\,ds \\
&= \frac{2}{\rho}\int_0^1 \gamma(s)\sin(2\pi\rho s)\,ds
\end{aligned}
$$
이다. $\gamma = -Q'$이고 $Q(1) = 0 = \sin 0$이므로 [[integration-by-parts|부분적분]]을 하면 마지막 적분은 $2\pi\rho\int_0^1 Q(s)\cos(2\pi\rho s)\,ds$이고 첫 식을 얻는다. 양쪽이 $\xi$의 연속함수이므로 $\rho = 0$에서도 성립한다.

**(iii)의 크기.** $\kappa = 2\pi\rho > 0$이라 하자. $[0, 1]$에서 $Q(s) = \frac{1}{8}(1 - s^2)^4$은 다항식이고 $s = 1$에서 $Q$, $Q'$, $Q''$, $Q'''$이 $0$이다. 짝함수이므로 $Q'(0) = Q'''(0) = 0$이다. 부분적분을 거듭하면
$$
\begin{aligned}
&\int_0^1 Q\cos(\kappa s)\,ds \\
&= -\frac{1}{\kappa}\int_0^1 Q'\sin(\kappa s)\,ds \\
&= -\frac{1}{\kappa^2}\int_0^1 Q''\cos(\kappa s)\,ds \\
&= \frac{1}{\kappa^3}\int_0^1 Q'''\sin(\kappa s)\,ds \\
&= \frac{1}{\kappa^4}\int_0^1 Q^{(4)}\cos(\kappa s)\,ds
\end{aligned}
$$
이다. 걸음마다 끝점의 항은 사인이 $0$이거나 $Q$의 미분계수가 $0$이어서 없다. 한 번 더 하면 마지막 적분은 $\frac{1}{\kappa}\bigl(Q^{(4)}(1)\sin \kappa - \int_0^1 Q^{(5)}\sin(\kappa s)\,ds\bigr)$이므로 전체의 절댓값은 $\kappa^{-5}$의 상수배 이하이다. 한편 $|\mathsf{F}g(\xi)| \le \int g$이다. $\rho \ge 1$이면 $1 + \rho \le 2\rho$, $\rho < 1$이면 $(1 + \rho)^5 < 32$이므로 두 어림에서 원하는 $C$를 얻는다.

**(iii)의 해의 식.** [[fourier-method-for-the-wave-equation|파동방정식의 푸리에 변환법]]의 (2)에서 $n = 3$, $\mu = 0$, $w_0 = 0$, $w_1 = \mathsf{F}g$로 둔다. 필요한 크기 조건은 $|w_1| \le C(1 + \rho)^{-n-2} = C(1 + \rho)^{-5}$이고 바로 앞에서 보았다. 그러므로 적은 적분은 초깃값이 $0$, $g$인 해이고, 해가 하나뿐이므로 $u$이다.

이 적분을 직접 계산해도 $(\ast)$가 나온다. 적분되는 함수의 허수부는 $\xi$의 홀함수라서 적분이 $0$이고, 실수부는 $e^{2\pi i\langle x, \xi \rangle}$을 $\cos(2\pi\langle x, \xi \rangle)$로 바꾼 것이다. $a(\rho) = 2\int_0^1 Q(s)\cos(2\pi\rho s)\,ds$로 두면 $\mathsf{F}g(\xi) = 2\pi a(\rho)$이다. 극좌표와 위의 평균을 다시 쓰면 적분은
$$
\begin{aligned}
&4\pi\int_0^\infty \rho^2 \cdot 2\pi a(\rho)\,\frac{\sin(2\pi c\rho t)}{2\pi c\rho} \\
&\qquad \cdot \frac{\sin(2\pi r\rho)}{2\pi r\rho}\,d\rho \\
&= \frac{2}{cr}\int_0^\infty a(\rho)\sin(2\pi c\rho t) \\
&\qquad \cdot \sin(2\pi r\rho)\,d\rho \\
&= \frac{1}{cr}\int_0^\infty a(\rho)\bigl(\cos(2\pi\rho(r - ct)) \\
&\qquad - \cos(2\pi\rho(r + ct))\bigr)\,d\rho
\end{aligned}
$$
이다. 마지막에는 사인의 곱을 코사인의 차로 고쳤다. $Q$를 $\mathbb{R}$ 위의 짝함수로 보면 $a(\rho)$는 한 변수의 푸리에 변환 $\mathsf{F}Q(\rho)$이고, 위의 크기 어림으로 절대적분가능하다. $Q$가 연속이므로 [[fourier-inversion-on-rn|ℝⁿ 의 푸리에 반전 공식]]의 (3)에서 $n = 1$인 경우에 의해 모든 실수 $y$에서
$$
\begin{aligned}
Q(y) &= \int_{\mathbb{R}} a(\rho)e^{2\pi i\rho y}\,d\rho \\
&= 2\int_0^\infty a(\rho)\cos(2\pi\rho y)\,d\rho
\end{aligned}
$$
이다. $a$가 짝함수라는 것을 썼다. $y = r - ct$와 $y = r + ct$에 쓰면 $(\ast)$이다.
:::

## 예시와 반례

:::example[줄의 네 답을 한 점에서 견주기]
$N = 4$로 두고 $x = \frac{1}{4}$, $t = \frac{1}{4c}$의 값을 봅시다.

반사로는 $\frac{1}{2}\bigl(f(\frac{1}{2}) + f(0)\bigr) = \frac{1}{2}$입니다.

고유함수로는 $\cos\frac{\pi}{4}\sin\frac{\pi}{4} = \frac{1}{2}$, $\cos\frac{3\pi}{4}\sin\frac{3\pi}{4} = -\frac{1}{2}$이므로 $\frac{3}{4} \cdot \frac{1}{2} + \frac{1}{4} \cdot \frac{1}{2} = \frac{1}{2}$입니다.

도약법의 처음 값은 $f(\frac{1}{4}) = f(\frac{3}{4}) = \frac{\sqrt{2}}{4} \approx 0.354$, $f(\frac{1}{2}) = 1$입니다. $r = 1$이면 첫 걸음은 양옆의 평균이고, 그 뒤는 양옆의 합에서 앞 시각의 값을 뺍니다.

| $j$ | $U^j_0$ | $U^j_1$ | $U^j_2$ | $U^j_3$ | $U^j_4$ |
|---|---|---|---|---|---|
| $0$ | $0$ | $0.354$ | $1$ | $0.354$ | $0$ |
| $1$ | $0$ | $0.5$ | $0.354$ | $0.5$ | $0$ |
| $2$ | $0$ | $0$ | $0$ | $0$ | $0$ |
| $3$ | $0$ | $-0.5$ | $-0.354$ | $-0.5$ | $0$ |
| $4$ | $0$ | $-0.354$ | $-1$ | $-0.354$ | $0$ |

$U^1_1 = 0.5$로 앞의 둘과 같습니다. $t = \frac{1}{2c}$에서 줄 전체가 평평해지는 순간도 표에 나타납니다. 라플라스 변환의 식은 한 시각의 값을 바로 주지 않습니다. $s$의 식을 표로 되돌리면 고유함수의 식이 됩니다.
:::

:::example[방법마다 바로 보이는 것]
문제를 바꾸어도 그 방법으로 시작할 수 있는 변화까지 적으면 다음과 같습니다.

| 방법 | 바로 보이는 것 | 시작할 수 있는 변화 |
|---|---|---|
| 반사 | 파동이 닿는 때, 주기 $\frac{2}{c}$ | 꺾인 처음 모양 |
| 고유함수 전개 | 진동수, 에너지의 나뉨 | 외력, 질량 항, 다른 모양의 유계 영역 |
| 라플라스 변환 | 끝의 조건이 답에 드는 방식 | 흔드는 끝, 로뱅 끝, 추를 단 끝 |
| 도약법 | 수치 | 변하는 속력, 비선형 힘 |
| 거리 곱하기 | 나가는 파동과 들어오는 파동 | 반지름만의 외력 |
| 구면 평균 | 어느 구면의 자료가 답을 정하는가 | 반지름만이 아닌 자료 |
| 푸리에 변환 | 에너지, 파장마다의 몫 | 질량 항, 마찰 항, 다른 차원 |

시작할 수 있다는 것이 같은 결론이 나온다는 뜻은 아닙니다. 도약법에서 속력이 변하거나 힘이 비선형이면 값이 격자점에서 정확하다는 (1)의 (iv)는 쓸 수 없습니다.
:::

:::example[공의 문제에서 들리는 때와 에너지]
$c = 1$이고 $r = 2$인 곳에서 듣는다고 합시다. $(\ast)$에서 $t > 0$일 때 $Q(r + ct) = 0$이고 $Q(r - ct) \ne 0$인 것은 $1 < t < 3$일 때입니다. 소리는 그동안만 들립니다. [[huygens-principle|하위헌스 원리]]의 (1)의 (i)이 말하는 구간과 같습니다. 예를 들어 $t = 1.7$이면
$$
u = \frac{1}{32}(1 - 0.3^2)^4 \approx 0.0214
$$
입니다.

푸리에의 식에서는 이 구간이 보이지 않습니다. 대신 에너지는 한 시각에 몰아 잴 수 있습니다. 처음 모양이 $0$이므로 [[finite-propagation-speed-of-waves|파동의 유한한 전파 속도와 유일성]]의 (4)에 의해 모든 시각의 에너지는
$$
\begin{aligned}
\frac{1}{2}\int g^2 &= 2\pi\int_0^1 s^2(1 - s^2)^6\,ds \\
&= \frac{2048\pi}{45045} \approx 0.143
\end{aligned}
$$
이고, 자료가 공 밖에서 $0$이므로 이 값은 시간이 지나도 같습니다.
:::

:::counterexample[처음 모양을 포물선으로 바꾸면]
(1)에서 $f$를 $x(1 - x)$($0 \le x \le 1$)의 홀인 $2$-주기 연장으로 바꿉시다. $f''$의 끝값이 $-2$이므로 양 끝을 붙잡은 줄의 (3)에 의해 처음 모양이 이것이고 처음 속도가 $0$인 줄의 해는 없습니다. 그런데도 (i)의 오른쪽은 계산되고, 도약법은 $r = 1$에서 여전히 그 값을 격자점마다 정확히 냅니다. 계산이 끝까지 된다는 것과 답이 방정식의 해라는 것은 다른 일입니다. 이 답은 [[weak-solutions-of-the-wave-equation-on-the-line|연속인 약한 해]]로 읽어야 합니다.
:::

:::counterexample[평면에서는 첫째 길이 없다]
(2)에서 $\mathbb{R}^3$을 $\mathbb{R}^2$으로 바꾸면 거리 곱하기를 쓸 수 없습니다. 3차원의 구면파의 (5)는 반지름만의 해 $\lVert x \rVert^2 + 2c^2t^2$이 거리의 어떤 거듭제곱을 곱해도 나가는 파동과 들어오는 파동의 합이 되지 않는다는 것을 보입니다. 구면 평균은 한 차원 올려 쓰면 되고, 푸리에의 식은 크기 조건을 다시 확인하면 적분의 차원만 바꾸어 쓸 수 있습니다. 다만 $\rho^2$ 대신 $\rho$가 붙으므로 마지막의 지워짐이 일어나지 않습니다.
:::

## 확인 질문

:::check[(1)에서 처음 모양을 $0$으로, 처음 속도를 $(\sin \pi x)^3$으로 바꾸면 라플라스 변환의 방정식과 답은 어떻게 바뀌는가?]
방정식은 $c^2U'' = s^2U - g$가 되어 $s$가 곱해지지 않습니다. 같은 방법으로 $\frac{3}{4}\frac{1}{s^2 + \pi^2c^2}\sin \pi x - \frac{1}{4}\frac{1}{s^2 + 9\pi^2c^2}\sin 3\pi x$를 얻고, 되돌리면
$$
\begin{aligned}
u(x, t) &= \frac{3}{4\pi c}\sin(\pi ct)\sin(\pi x) \\
&\quad - \frac{1}{12\pi c}\sin(3\pi ct)\sin(3\pi x)
\end{aligned}
$$
입니다. 도약법에서는 (iv)를 그대로 쓸 수 없습니다. 첫 걸음을 처음 속도의 적분으로 정확히 잡아야 그 뒤가 정확합니다.
:::

:::check[(2)에서 $g$의 지수 $3$을 $2$로 바꾸면 세 길은 어디에서 막히는가?]
구면파의 (2)와 키르히호프 공식의 (1)은 $g$가 두 번 연속미분가능할 것을 요구하는데, $(1 - \lVert x \rVert^2)_+^2$은 한 번만 그렇습니다. 푸리에 쪽에서는 변환이 $\rho^{-4}$ 정도로만 작아져 크기 조건이 깨집니다. 실제로 해가 없습니다. 해가 있으면 키르히호프 공식의 (4)에 의해 $u(0, t) = t(1 - c^2t^2)_+^2$인데, 이 함수는 $ct = 1$에서 두 번 미분가능하지 않습니다.
:::
