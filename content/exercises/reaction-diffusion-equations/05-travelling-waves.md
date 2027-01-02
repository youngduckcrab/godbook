---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[빠르기를 재어 문턱 알아내기]
어떤 식물의 밀도가 직선 위에서
$$
\begin{aligned}
\partial_tu &= \kappa\,\partial_x\partial_xu \\
&\quad + ru\Bigl(1 - \frac uN\Bigr)\Bigl(\frac uN - a\Bigr)
\end{aligned}
$$
를 따른다. $\kappa = 0.8$ (km²/년), $r = 0.2$ (1/년)이고 $N > 0$, $0 < a < 1$이다. 수는 만든 것이다.

1. 밀도 $N$인 쪽이 빈 쪽으로 진행파의 모양으로 나아가는 빠르기를 $a$의 식으로 적어라.
2. 한 지역에서 그 빠르기를 재어 $0.17$ (km/년)을 얻었다. $a$는 얼마인가?
3. 다른 지역에서는 $a = 0.6$이다. 경계는 어느 쪽으로 얼마나 빨리 움직이는가?
4. 밀도가 $0.9N$에서 $0.1N$으로 내려가는 데 드는 너비를 구하라. 이것은 $a$에 따르는가?
:::

:::solution
**1.** $f(s) = s(1 - s)(s - a)$로 두면 방정식은 $\partial_tu = \kappa\,\partial_x\partial_xu + rNf(u/N)$이다. [[explicit-travelling-fronts|식으로 적는 진행파]]의 (2)에 의해 $f$의 하나뿐인 빠르기는 $\dfrac{1 - 2a}{\sqrt2}$이고, [[travelling-wave-of-reaction-diffusion|진행파와 그 빠르기의 부호]]의 (4)에 의해 빠르기의 단위는 $\sqrt{\kappa r}$이다. 그러므로
$$
C = \sqrt{\kappa r}\,\frac{1 - 2a}{\sqrt2} = \frac{0.4}{\sqrt2}(1 - 2a)
$$
이다. $N$은 들어가지 않는다.

**2.** $1 - 2a = \dfrac{0.17\sqrt2}{0.4} \approx 0.601$이므로 $a \approx 0.20$이다.

**3.** $C = \dfrac{0.4}{\sqrt2}(-0.2) \approx -0.057$이다. 밀도 $N$인 쪽이 해마다 약 $57$ m씩 물러난다.

**4.** 모양은 $N\varphi(\sqrt{r/\kappa}\,(x - Ct))$이고 $\varphi(z) = (1 + e^{z/\sqrt2})^{-1}$이다. $\varphi(z) = 0.1$이면 $z = \sqrt2\ln 9$, $\varphi(z) = 0.9$이면 $z = -\sqrt2\ln 9$이므로 너비는
$$
\begin{aligned}
2\sqrt2\,\ln 9\,\sqrt{\frac\kappa r} &= 4\sqrt2\,\ln 9 \\
&\approx 12.4 \ (\mathrm{km})
\end{aligned}
$$
이다. $a$에 따르지 않는다. 그래서 사진 한 장으로 잰 너비로는 $\kappa/r$만 알 수 있고 문턱은 알 수 없다.
:::

:::exercise[제곱이 든 쌍안정 반응항을 끝까지 풀기]
$0 < b < 1$이고 $f(u) = u(1 - u^2)(u^2 - b)$라 하자.

1. 기울기를 $p(u) = \beta u(1 - u^2)$, $\beta > 0$으로 놓고 $f = p(c - p')$이 되는 $\beta$와 $c$를 구하라.
2. 진행파의 식을 구하고, 진행파가 있는 빠르기가 1의 $c$ 하나뿐임을 보여라.
3. $c\int_{-\infty}^{\infty}(\varphi')^2 = \int_0^1 f$를 직접 확인하라.
4. 문턱이 $\frac12$보다 큰데도 $1$인 상태가 $0$인 상태를 밀어내는 $b$의 범위를 구하라.
:::

:::solution
**1.** $p' = \beta(1 - 3u^2)$이므로
$$
\begin{aligned}
&p(c - p') \\
&\ = \beta u(1 - u^2)(c - \beta + 3\beta u^2)
\end{aligned}
$$
이다. 이것이 $f$와 같으려면 $3\beta^2 = 1$이고 $\beta(c - \beta) = -b$이면 된다. 그래서
$$
\beta = \frac{1}{\sqrt3}, \qquad c = \beta - \frac b\beta = \frac{1 - 3b}{\sqrt3}
$$
이다.

**2.** $p$는 $(0, 1)$에서 양수이고 두 끝에서 $0$으로 가며 $p' = c - f/p$를 만족한다. [[slope-equation-of-a-travelling-wave|진행파의 기울기 방정식]]의 (1)에 의해 $-\varphi' = p(\varphi)$인 빠르기 $c$의 진행파가 있다. $\varphi' = -\beta\varphi(1 - \varphi^2)$에서 $q = \varphi^{-2} - 1$로 두면
$$
q' = -2\varphi^{-3}\varphi' = 2\beta\,\frac{1 - \varphi^2}{\varphi^2} = 2\beta q
$$
이므로, $q(0) = 1$로 옮겨 놓으면
$$
\varphi(z) = \frac{1}{\sqrt{1 + e^{2z/\sqrt3}}}
$$
이다.

$f$는 $(0, \sqrt b)$에서 음수, $(\sqrt b, 1)$에서 양수이고 $f'(0) = -b < 0$, $f'(1) = -2(1 - b) < 0$이므로 문턱이 $\sqrt b$인 쌍안정형이다. [[unique-speed-of-bistable-waves|쌍안정 진행파의 하나뿐인 빠르기]]의 (4)에 의해 진행파가 있는 빠르기는 하나뿐이고, 진행파는 옮기는 것을 빼면 위의 것뿐이다.

**3.** $s = \varphi(z)$로 바꾸면
$$
\begin{aligned}
\int_{-\infty}^{\infty} (\varphi')^2\,dz &= \int_0^1 p(s)\,ds \\
&= \beta\Bigl(\frac12 - \frac14\Bigr) = \frac{1}{4\sqrt3}
\end{aligned}
$$
이므로 왼쪽은 $\dfrac{1 - 3b}{\sqrt3}\cdot\dfrac{1}{4\sqrt3} = \dfrac{1 - 3b}{12}$이다. 오른쪽은
$$
\begin{aligned}
&\int_0^1 \bigl(-bs + (1 + b)s^3 - s^5\bigr)\,ds \\
&\ = -\frac b2 + \frac{1 + b}{4} - \frac16 = \frac{1 - 3b}{12}
\end{aligned}
$$
로 같다.

**4.** $c > 0$인 것은 $b < \frac13$일 때이고, 문턱 $\sqrt b$가 $\frac12$보다 큰 것은 $b > \frac14$일 때이다. 그러므로 $\frac14 < b < \frac13$이다.
:::

:::exercise[끌린 진행파와 밀린 진행파의 다른 경계]
$\nu > 0$이고 $f(u) = u(1 - u^2)(1 + \nu u^2)$이라 하자. $c^*$는 가장 느린 빠르기이다.

1. $f$는 단안정형이고 $f'(0) = 1$임을 보이고, KPP형인 $\nu$를 모두 구하라.
2. $\beta = \sqrt{\nu/3}$이면 $p(u) = \beta u(1 - u^2)$은 빠르기 $\beta + \dfrac1\beta$의 진행파의 기울기임을 보여라.
3. $\nu \le 3$이면 $c^* = 2$임을 보여라. $\nu = 12$일 때의 $c^*$는 얼마인가? 일반으로 $\nu > 3$이면 얼마인가?
4. $1 < \nu \le 3$인 $f$는 무엇의 예인가?
:::

:::solution
**1.** $0 < u < 1$에서 세 인수가 모두 양수이고 $f(0) = f(1) = 0$이므로 단안정형이며, $f(u)/u \to 1$이므로 $f'(0) = 1$이다.
$$
\frac{f(u)}{u} - 1 = u^2(\nu - 1 - \nu u^2)
$$
이므로 $0 < u < 1$에서 이것이 늘 $0$ 이하인 것은 $\nu \le 1$일 때이다. $\nu > 1$이면 작은 $u > 0$에서 양수이다. KPP형인 것은 $\nu \le 1$이다.

**2.** $c = \beta + \frac1\beta$이면
$$
\begin{aligned}
&p(c - p') \\
&\ = \beta u(1 - u^2)\Bigl(\frac1\beta + 3\beta u^2\Bigr) \\
&\ = u(1 - u^2)(1 + 3\beta^2u^2) = f(u)
\end{aligned}
$$
이다. $p$는 두 끝에서 $0$으로 가고 안쪽에서 양수이므로 [[slope-equation-of-a-travelling-wave|진행파의 기울기 방정식]]의 (1)에 의해 진행파의 기울기이다.

**3.** [[minimal-speed-of-monostable-waves|단안정 진행파의 가장 느린 빠르기]]의 (2)에 의해 언제나 $c^* \ge 2$이다.

$\nu \le 3$이라 하고 $w(u) = u(1 - u^2)$을 그 항목의 (4)에 넣는다. $c = 2$이면
$$
\begin{aligned}
&2 - \frac{f}{w} - w' \\
&\ = 2 - (1 + \nu u^2) - (1 - 3u^2) \\
&\ = (3 - \nu)u^2 \ge 0
\end{aligned}
$$
이다. $w$는 양수이고 $w(0+) = 0$이므로 $2 \ge c^*$이다. 따라서 $c^* = 2$이다.

$\nu > 3$이면 $\beta > 1$이다. 2의 진행파 $\varphi$의 빠르기를 $c$라 하자. $\kappa^2 - c\kappa + 1 = 0$의 두 근은 $\frac1\beta < \beta$이고, $z \to \infty$이면 $\varphi \to 0$이므로
$$
\begin{aligned}
-\frac{\varphi'(z)}{\varphi(z)} &= \beta\bigl(1 - \varphi(z)^2\bigr) \\
&\to \beta = \kappa_+(c)
\end{aligned}
$$
이다. $c > c^*$라면 [[pulled-and-pushed-fronts|끌린 진행파와 밀린 진행파]]의 (2)에 의해 이 극한은 $\kappa_-(c) = \frac1\beta$이어야 하므로 모순이다. 그러므로
$$
c^* = \sqrt{\frac\nu3} + \sqrt{\frac3\nu} \quad (\nu > 3)
$$
이다. $\nu = 12$이면 $\beta = 2$이고 $c^* = 2.5$이다.

**4.** $c^* = 2 = 2\sqrt{f'(0)}$이므로 끌린 진행파이지만 KPP형은 아니다. 반응항의 꼴이 바뀌면 끌림과 밀림의 경계도 바뀐다. $u(1 - u)(1 + \nu u)$에서는 경계가 $2$이고 여기서는 $3$이다. 그러니 반응항마다 따로 확인해야 한다.
:::

:::exercise[네 반응항의 진행파: 방법을 고르라]
왼쪽 끝이 $1$, 오른쪽 끝이 $0$인 진행파가 있는 빠르기를 방정식마다 구하라. 정확한 값을 알 수 없으면 위아래의 어림을 주어라.

1. $\partial_tu = 3\,\partial_x\partial_xu + 2u(1 - u^2)$
2. $\partial_tu = \partial_x\partial_xu - u(1 - u)$
3. $\partial_tu = \partial_x\partial_xu - \sin 2\pi u$. 진행파의 식도 구하라.
4. $\partial_tu = \partial_x\partial_xu + u^3(1 - u)$
:::

:::solution
**1.** $f(s) = s(1 - s^2)$은 $(0, 1)$에서 양수이고 $f(s)/s = 1 - s^2 \le 1 = f'(0)$이므로 KPP형이다. [[minimal-speed-of-monostable-waves|단안정 진행파의 가장 느린 빠르기]]의 (3)과 (1)에 의해 $\partial_tu = \partial_x\partial_xu + f(u)$에서는 정확히 $c \ge 2$이다. [[travelling-wave-of-reaction-diffusion|진행파와 그 빠르기의 부호]]의 (4)의 단위 $\sqrt{\kappa r} = \sqrt6$을 곱하면 정확히 $c \ge 2\sqrt6 \approx 4.90$이다.

**2.** $f(s) = -s(1 - s)$는 $(0, 1)$에서 음수라 세 종류의 어느 것도 아니다. 뒤집으면 $\tilde f(s) = -f(1 - s) = s(1 - s)$이고, 그 진행파가 있는 빠르기는 정확히 $2$ 이상이다. 진행파와 그 빠르기의 부호의 (3)에 의해 $f$의 빠르기 $c$의 진행파와 $\tilde f$의 빠르기 $-c$의 진행파가 서로 대응한다(두 번 뒤집으면 처음으로 돌아온다). 그러므로 정확히 $c \le -2$이다. $1$인 상태가 물러난다.

**3.** $f(s) = -\sin 2\pi s$는 문턱이 $\frac12$인 쌍안정형이고 $F(1) = 0$이므로 [[unique-speed-of-bistable-waves|쌍안정 진행파의 하나뿐인 빠르기]]의 (4)에 의해 빠르기는 $0$ 하나뿐이다. $c = 0$이면 기울기 방정식은 $pp' = -f$이고
$$
\begin{aligned}
F(u) &= \frac{\cos 2\pi u - 1}{2\pi} = -\frac{\sin^2\pi u}{\pi}, \\
p(u) &= \sqrt{-2F(u)} = \sqrt{\frac2\pi}\,\sin\pi u
\end{aligned}
$$
이다. $p$는 $(0, 1)$에서 양수이고 두 끝에서 $0$이므로 진행파의 기울기이다. $\theta = \tan\frac{\pi\varphi}{2}$로 두면
$$
\begin{aligned}
\theta' &= \frac{\pi\varphi'}{2\cos^2\frac{\pi\varphi}{2}} \\
&= -\sqrt{2\pi}\,\frac{\sin\pi\varphi}{2\cos^2\frac{\pi\varphi}{2}} = -\sqrt{2\pi}\,\theta
\end{aligned}
$$
이므로, $\varphi(0) = \frac12$이 되게 옮기면
$$
\varphi(z) = \frac2\pi\arctan\bigl(e^{-\sqrt{2\pi}\,z}\bigr)
$$
이다.

**4.** $f(s) = s^3(1 - s)$는 단안정형이지만 $f'(0) = 0$이라 KPP형이 아니고, 가장 느린 빠르기는 어림만 한다. 가장 느린 빠르기의 (2)에서 $F(1) = \frac14 - \frac15 = \frac{1}{20}$이므로 $c^* \ge \sqrt{1/10} \approx 0.316$이다. 위쪽은 (5)를 쓴다. $[0, 1]$에서 $s^3(1 - s) \le s^2(1 - s)$이고, $s^2(1 - s)$는 $\beta = \frac{1}{\sqrt2}$일 때 기울기 $\beta u(1 - u)$에서
$$
\beta u(1 - u)\cdot 2\beta u = u^2(1 - u)
$$
로 얻어지는 반응항이므로, [[explicit-travelling-fronts|식으로 적는 진행파]]의 (1)에 의해 빠르기 $\beta$의 진행파를 갖는다. 따라서
$$
0.316 \le c^* \le \frac{1}{\sqrt2} \approx 0.707
$$
이고 진행파가 있는 빠르기는 정확히 $c \ge c^*$이다. 가장 느린 빠르기의 (2)의 위쪽 어림은 $2\sqrt{4/27} \approx 0.770$이라 이보다 조금 크다. 기울기 방정식을 수치로 풀면 $c^*$는 약 $0.46$이다. 이 값은 증명한 것이 아니다.
:::

:::exercise[진행파의 빠르기는 전체 반응의 양이다]
$f$는 $[0, 1]$을 포함하는 열린구간에서 연속미분가능하고 $f(0) = f(1) = 0$이며, $\varphi$는 빠르기 $c$의 진행파이다.

1. 다음을 보여라.
   $$
   \lim_{A, B \to \infty}\int_{-A}^{B} f(\varphi(z))\,dz = c
   $$
2. 이 식은 [[travelling-wave-of-reaction-diffusion|진행파와 그 빠르기의 부호]]의 (2)의 식과 어떻게 다른가? $u(x, t) = \varphi(x - ct)$가 물질의 밀도이고 $c > 0$일 때 뜻을 말하라.
3. $f(s) = s(1 - s)$이고 $c \ge 2$라 하자. $0.1 \le \varphi(z) \le 0.9$인 구간의 길이는 $\dfrac{c}{0.09}$ 이하임을 보여라.
:::

:::solution
**1.** $\varphi'' + c\varphi' + f(\varphi) = 0$을 $[-A, B]$에서 적분하면
$$
\begin{aligned}
&\int_{-A}^{B} f(\varphi)\,dz \\
&\ = \varphi'(-A) - \varphi'(B) \\
&\quad + c\bigl(\varphi(-A) - \varphi(B)\bigr)
\end{aligned}
$$
이다. 진행파와 그 빠르기의 부호의 (1)에 의해 $\varphi'$은 양쪽 끝에서 $0$으로 가고, $\varphi(-A) \to 1$, $\varphi(B) \to 0$이므로 오른쪽은 $c$로 간다.

**2.** (2)는 $\varphi'$을 곱하고 적분하여 $c\int(\varphi')^2 = F(1)$을 얻은 것이다. 거기서는 $f$의 적분을 높이에 대하여 하므로 빠르기의 부호가 $f$만으로 읽힌다. 여기서는 자리에 대하여 적분하므로 진행파의 모양을 알아야 하지만, 대신 $c$가 그대로 나온다.

밀도가 $1$인 곳이 단위 시간에 길이 $c$만큼 늘어나므로 물질의 총량은 단위 시간에 $c$만큼 늘어난다. 확산은 물질을 옮길 뿐 만들지 않으므로 이 양은 모두 반응이 만든 것이다. 1은 그 장부이다.

**3.** $\varphi$는 순감소이므로 $0.1 \le \varphi \le 0.9$인 곳은 닫힌구간이고, 그 길이를 $W$라 하자. 그곳에서 $f(\varphi) = \varphi(1 - \varphi) \ge 0.1 \cdot 0.9 = 0.09$이다. 모든 곳에서 $f(\varphi) > 0$이므로 1에 의해
$$
0.09\,W \le \lim_{A, B \to \infty}\int_{-A}^{B} f(\varphi)\,dz = c
$$
이다. $c = 2$이면 $W \le 22.3$이다. 모양의 식을 몰라도 너비가 유한한 수로 눌린다.
:::

:::exercise[두 계단으로 갈라져 진행파가 없는 반응항]
$f : \mathbb{R} \to \mathbb{R}$를 다음과 같이 정한다. $s \le \frac12$이면
$$
f(s) = s(1 - 2s)\bigl(2s - \tfrac14\bigr)
$$
이고, $s \ge \frac12$이면 $v = s - \frac12$로 두어
$$
f(s) = 2v(1 - 2v)\bigl(2v - \tfrac38\bigr)
$$
이다.

1. $f$가 연속미분가능하고 $f(0) = f(\frac12) = f(1) = 0$임을 보여라.
2. $0 < u < \frac12$에서 $q_1(u) = \frac{1}{\sqrt2}u(1 - 2u)$는 $c_1 = \frac{\sqrt2}{4}$일 때 $q_1' = c_1 - f/q_1$을 만족하고, $\frac12 < u < 1$에서 $q_2(u) = v(1 - 2v)$($v = u - \frac12$)는 $c_2 = \frac14$일 때 $q_2' = c_2 - f/q_2$를 만족함을 보여라.
3. 어떤 빠르기에서도 $1$에서 $0$으로 가는 진행파가 없음을 보여라.
4. $f'(0) < 0$, $f'(1) < 0$, $\int_0^1 f > 0$임을 확인하라. 그런데도 진행파가 없다는 것이 쌍안정형의 정리와 어긋나지 않는 까닭은 무엇인가?
:::

:::solution
**1.** 두 식은 다항식이고 $s = \frac12$($v = 0$)에서 모두 $0$이다. 왼쪽 미분계수는 $\frac12\cdot(-2)\cdot\frac34 = -\frac34$, 오른쪽 미분계수는 $2\cdot\bigl(-\frac38\bigr) = -\frac34$로 같으므로 $f$는 연속미분가능하다. $s = 0$과 $v = \frac12$을 넣으면 $f(0) = f(1) = 0$이다.

**2.** $f/q_1 = \sqrt2\bigl(2u - \frac14\bigr)$이고 $q_1' = \frac{1}{\sqrt2}(1 - 4u)$이므로
$$
\begin{aligned}
q_1' + \frac{f}{q_1} &= \frac{1 - 4u}{\sqrt2} + \frac{4u - \frac12}{\sqrt2} \\
&= \frac{1}{2\sqrt2} = c_1
\end{aligned}
$$
이다. 또 $f/q_2 = 2\bigl(2v - \frac38\bigr)$이고 $q_2' = 1 - 4v$이므로 $q_2' + f/q_2 = 1 - \frac34 = c_2$이다.

**3.** 빠르기 $c$의 진행파가 있다고 하고, 그 기울기를 $p$라 하자. [[slope-equation-of-a-travelling-wave|진행파의 기울기 방정식]]의 (1)에 의해 $p$는 $(0, 1)$에서 양수이고 $p' = c - f/p$이며 $p(0+) = p(1-) = 0$이다. 특히 $p(\frac12) > 0$이다.

*$c > c_1$이다.* $c \le c_1$이라 하자. $(0, \frac12)$에서 $D = p - q_1$은
$$
D' = (c - c_1) + \frac{f}{pq_1}D
$$
를 만족하고 $D(0+) = 0$이다. $(0, \frac18]$에서 $f \le 0$이다. 이 구간의 $u_1$에서 $D(u_1) > 0$이면, $u_1$에서 왼쪽으로 갈 때 $D > 0$인 동안 $D' \le 0$이므로 $D$는 $D(u_1)$ 이상으로 남고, $D(0+) = 0$에 어긋난다. 그래서 $(0, \frac18]$에서 $D \le 0$이다. $[\frac18, \frac12)$에서는 $\frac{f}{pq_1}$의 원시함수를 $G$라 할 때 $(De^{-G})' = (c - c_1)e^{-G} \le 0$이므로 $D \le 0$이 이어진다. $u \to \frac12$이면 $q_1 \to 0$이므로 $p(\frac12) \le 0$이 되어 모순이다.

*$c < c_2$이다.* $c \ge c_2$라 하자. $(\frac12, 1)$에서 $D = p - q_2$는
$$
D' = (c - c_2) + \frac{f}{pq_2}D
$$
를 만족하고 $D(1-) = 0$이다. $[\frac{11}{16}, 1)$에서 $f \ge 0$이다. 이 구간의 $u_1$에서 $D(u_1) > 0$이면 오른쪽으로 갈 때 $D > 0$인 동안 $D' \ge 0$이므로 $D(1-) = 0$에 어긋난다. 그래서 그곳에서 $D \le 0$이다. $(\frac12, \frac{11}{16}]$에서는 앞과 같이 $(De^{-G})' \ge 0$이므로, 왼쪽으로 가며 $D \le 0$이 이어진다. $u \to \frac12$이면 $q_2 \to 0$이므로 $p(\frac12) \le 0$이 되어 모순이다.

따라서 $c_1 < c < c_2$인데 $c_1 = \frac{\sqrt2}{4} \approx 0.354 > 0.25 = c_2$이다. 모순이므로 진행파는 없다.

**4.** $f'(0) = -\frac14$이고 $s = 1$에서는 $v = \frac12$이므로 $f'(1) = 1\cdot(-2)\cdot\frac58 = -\frac54$이다. 적분은 $f = q_i(c_i - q_i')$에서 $\int q_iq_i' = 0$이므로
$$
\begin{aligned}
\int_0^1 f &= c_1\int_0^{1/2} q_1 + c_2\int_{1/2}^1 q_2 \\
&= \frac{\sqrt2}{4}\cdot\frac{1}{24\sqrt2} + \frac14\cdot\frac{1}{24} \\
&= \frac{1}{48} > 0
\end{aligned}
$$
이다. 그러나 $f$는 $0$과 $1$ 사이에서 부호가 세 번 바뀌고 $f(\frac12) = 0$, $f'(\frac12) < 0$이다. 문턱이 하나가 아니므로 쌍안정형이 아니고, [[unique-speed-of-bistable-waves|쌍안정 진행파의 하나뿐인 빠르기]]의 가정이 성립하지 않는다.

까닭은 이렇게 읽힌다. $\frac12$에서 $0$으로 내려가는 아래 계단의 빠르기는 $c_1$, $1$에서 $\frac12$로 내려가는 위 계단의 빠르기는 $c_2$이다. 앞선 계단이 더 빠르므로 둘을 묶어 한 빠르기로 움직이는 모양이 없다.
:::
