---
title: 레일리–조머펠트 회절 공식
title_en: The Rayleigh–Sommerfeld Diffraction Formula
aliases: [조머펠트 회절 적분, 구멍을 지난 파동, 반공간의 경계값 문제, 푸아송의 빛점, Rayleigh-Sommerfeld diffraction integral, Dirichlet problem in a half-space for the Helmholtz equation, Poisson spot]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35J25", "78A45"]
level: grad
summary: 평면 위의 값을 알 때 그 앞의 반공간을 지나가는 파동을 적분 하나로 적는다. 방사하는 해가 그것뿐이라는 것을 증명하고, 평면 위의 수직 미분을 아는 경우의 짝이 되는 공식, 둥근 구멍의 축 위의 정확한 값, 먼 방향마다의 세기, 파수가 0 으로 갈 때 푸아송 공식이 되는 것을 본다.
requires: [fundamental-solution-of-the-helmholtz-equation, complex-valued-integrals-over-open-sets, green-function-of-the-half-space, parameter-integrals-over-open-sets, polar-coordinates-in-rn, images-for-the-helmholtz-equation]
proof: full
sources:
  - ref: mansuripur-scattering-tutorial
    loc: "5절 식 (23)–(25) pp.5–6"
    checked: original
    note: "평면 위의 값으로 적은 식 (25)가 (1)이고 평면 위의 수직 미분으로 적은 식 (24)가 (2)이다. 출처의 법벡터는 파동이 있는 쪽을 향하고, 출처는 거울상을 더하거나 뺀 그린 함수를 키르히호프의 적분에 넣어 두 식을 얻는다. 반례 '값과 미분을 따로 짐작하기'는 두 식이 가리개에 대한 서로 다른 짐작을 쓴다는 p.6 의 설명과 같은 대상이다. p.6 은 실제의 계산에서 두 식의 결과가 거의 같다고 적는다. 경계값과 유일성, 축 위의 값, 먼 곳에서의 모양, 파수가 0 으로 가는 극한의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n = 3$이고 $k > 0$이다. $H = \{x \in \mathbb{R}^3 : x_3 > 0\}$이고 $\Phi_k$는 [[fundamental-solution-of-the-helmholtz-equation|헬름홀츠 방정식의 기본해]]이다. $x \in \mathbb{R}^3$을 $(x', x_3)$으로 쓰고, $x \in \overline{H}$와 $y \in \mathbb{R}^2$에 대하여 $s = \lVert x - (y, 0) \rVert$로 쓴다. $x \in H$일 때
$$
\begin{aligned}
&\mathsf{R}_k(x, y) \\
&\ = -2(\partial_3\Phi_k)(x - (y, 0)) \\
&\ = \frac{x_3}{2\pi s^2}\Bigl(\frac1s - ik\Bigr)e^{iks}
\end{aligned}
$$
라 하자. $g : \mathbb{R}^2 \to \mathbb{C}$는 유계이고 [[complex-valued-integrals-over-open-sets|상자마다 적분가능]]하며, $\lVert y \rVert > \rho$이면 $g(y) = 0$인 $\rho > 0$이 있다고 하자. $g$는 연속이 아니어도 된다. $x \in H$에서
$$
u(x) = \int_{\mathbb{R}^2}\mathsf{R}_k(x, y)g(y)\,dy
$$
로 둔다. $H$ 위의 함수에 대하여 다음 조건을 (R)라 하자. $r \to \infty$일 때
$$
r\sup_{\lVert x \rVert = r,\ x_3 > 0}|\partial_ru - iku| \to 0
$$
이다. 다음이 성립한다.

1. (**평면 위의 값을 알 때**) $u$는 $H$에서 매끄럽고 $\operatorname{lap} u + k^2u = 0$이며 (R)를 만족한다. $g$가 연속인 모든 점 $z \in \mathbb{R}^2$에 대하여, $x \in H$가 $(z, 0)$으로 갈 때 $u(x) \to g(z)$이다. $g$가 연속이면 $x_3 = 0$에서 $u(x', 0) = g(x')$으로 늘린 $u$는, $\overline{H}$에서 연속이고 $H$에서 두 번 연속미분가능하며 $\operatorname{lap} u + k^2u = 0$과 (R)를 만족하고 $x_3 = 0$에서 $u(x', 0) = g(x')$인 단 하나의 함수이다.
2. (**평면 위의 수직 미분을 알 때**) $h : \mathbb{R}^2 \to \mathbb{C}$가 연속이고 $\lVert y \rVert > \rho$에서 $0$이라 하자. $x \in \overline{H}$에서
   $$
   \begin{aligned}
   &U(x) = -2\int_{\mathbb{R}^2 - \{x'\}} \\
   &\qquad \Phi_k(x - (y, 0))h(y)\,dy
   \end{aligned}
   $$
   로 두면, $U$는 $\overline{H}$에서 연속이고 $H$에서 두 번 연속미분가능하며 $\operatorname{lap} U + k^2U = 0$과 (R)를 만족하고, 모든 $z \in \mathbb{R}^2$에 대하여 $x \in H$가 $(z, 0)$으로 갈 때 $\partial_3U(x) \to h(z)$인 단 하나의 함수이다.
3. (**둥근 구멍의 축 위**) $a > 0$이고 $\lVert y \rVert < a$에서 $g(y) = 1$, 그 밖에서 $g(y) = 0$이면, $t > 0$일 때
   $$
   \begin{aligned}
   &u(0, 0, t) = e^{ikt} \\
   &\quad - \frac{t}{\sqrt{t^2 + a^2}}\,e^{ik\sqrt{t^2 + a^2}}
   \end{aligned}
   $$
   이다.
4. (**먼 곳에서의 모양**) $\lVert \omega \rVert = 1$, $\omega_3 \ge 0$인 $\omega$에 대하여
   $$
   \begin{aligned}
   &A(\omega) = -\frac{ik\,\omega_3}{2\pi} \\
   &\quad \cdot \int_{\mathbb{R}^2}e^{-ik\langle \omega, (y, 0) \rangle}g(y)\,dy
   \end{aligned}
   $$
   로 두면, $k$와 $g$로 정해지는 실수 $C$가 있어 $\lVert x \rVert = r \ge 2\rho$인 모든 $x \in H$에서
   $$
   \Bigl|u(x) - \frac{e^{ikr}}{r}A(r^{-1}x)\Bigr| \le \frac{C}{r^2}
   $$
   이다.
5. (**파수가 $0$으로 갈 때**) $\mathfrak{q}_H$가 $n = 3$인 [[green-function-of-the-half-space|푸아송 핵]]이고 $u_0(x) = \int_{\mathbb{R}^2}\mathfrak{q}_H(x, y)g(y)\,dy$이면 모든 $x \in H$에서
   $$
   \begin{aligned}
   &|u(x) - u_0(x)| \\
   &\quad \le \frac{k^2x_3}{4\pi}\int_{\mathbb{R}^2}\frac{|g(y)|}{s}\,dy
   \end{aligned}
   $$
   이다. 따라서 $g$와 $x$를 고정하고 $k \to 0$으로 보내면 $u(x)$는 반공간의 푸아송 공식의 값으로 간다.
:::

:::english
Let $n = 3$ and $k > 0$. Let $H = \{x \in \mathbb{R}^3 : x_3 > 0\}$ and let $\Phi_k$ be the fundamental solution of the Helmholtz equation. Write $x \in \mathbb{R}^3$ as $(x', x_3)$, and $s = \lVert x - (y, 0) \rVert$ for $x \in \overline{H}$ and $y \in \mathbb{R}^2$. For $x \in H$ let
$$
\begin{aligned}
&\mathsf{R}_k(x, y) \\
&\ = -2(\partial_3\Phi_k)(x - (y, 0)) \\
&\ = \frac{x_3}{2\pi s^2}\Bigl(\frac1s - ik\Bigr)e^{iks} .
\end{aligned}
$$
Let $g : \mathbb{R}^2 \to \mathbb{C}$ be bounded and integrable on boxes, with $g(y) = 0$ for $\lVert y \rVert > \rho$, where $\rho > 0$. It need not be continuous. For $x \in H$ put
$$
u(x) = \int_{\mathbb{R}^2}\mathsf{R}_k(x, y)g(y)\,dy .
$$
For functions on $H$ let (R) be the condition that, as $r \to \infty$,
$$
r\sup_{\lVert x \rVert = r,\ x_3 > 0}|\partial_ru - iku| \to 0 .
$$
The following hold.

1. (**Values given on the plane**) $u$ is smooth in $H$, satisfies $\operatorname{lap} u + k^2u = 0$ and (R). For every point $z \in \mathbb{R}^2$ at which $g$ is continuous, $u(x) \to g(z)$ as $x \in H$ tends to $(z, 0)$. If $g$ is continuous, then $u$, extended by $u(x', 0) = g(x')$ to $x_3 = 0$, is the only function that is continuous on $\overline{H}$ and twice continuously differentiable in $H$, satisfies $\operatorname{lap} u + k^2u = 0$ and (R), and has $u(x', 0) = g(x')$ for $x_3 = 0$.
2. (**Normal derivative given on the plane**) Let $h : \mathbb{R}^2 \to \mathbb{C}$ be continuous and $0$ for $\lVert y \rVert > \rho$. For $x \in \overline{H}$ put
   $$
   \begin{aligned}
   &U(x) = -2\int_{\mathbb{R}^2 - \{x'\}} \\
   &\qquad \Phi_k(x - (y, 0))h(y)\,dy .
   \end{aligned}
   $$
   Then $U$ is the only function that is continuous on $\overline{H}$ and twice continuously differentiable in $H$, satisfies $\operatorname{lap} U + k^2U = 0$ and (R), and has $\partial_3U(x) \to h(z)$ as $x \in H$ tends to $(z, 0)$, for every $z \in \mathbb{R}^2$.
3. (**On the axis of a circular hole**) Let $a > 0$, $g(y) = 1$ for $\lVert y \rVert < a$ and $g(y) = 0$ elsewhere. For $t > 0$
   $$
   \begin{aligned}
   &u(0, 0, t) = e^{ikt} \\
   &\quad - \frac{t}{\sqrt{t^2 + a^2}}\,e^{ik\sqrt{t^2 + a^2}} .
   \end{aligned}
   $$
4. (**Far field pattern**) For $\omega$ with $\lVert \omega \rVert = 1$, $\omega_3 \ge 0$ put
   $$
   \begin{aligned}
   &A(\omega) = -\frac{ik\,\omega_3}{2\pi} \\
   &\quad \cdot \int_{\mathbb{R}^2}e^{-ik\langle \omega, (y, 0) \rangle}g(y)\,dy .
   \end{aligned}
   $$
   There is a real number $C$, determined by $k$ and $g$, such that for all $x \in H$ with $\lVert x \rVert = r \ge 2\rho$
   $$
   \Bigl|u(x) - \frac{e^{ikr}}{r}A(r^{-1}x)\Bigr| \le \frac{C}{r^2} .
   $$
5. (**Wavenumber tending to $0$**) Let $\mathfrak{q}_H$ be the Poisson kernel for $n = 3$ and $u_0(x) = \int_{\mathbb{R}^2}\mathfrak{q}_H(x, y)g(y)\,dy$. For all $x \in H$
   $$
   \begin{aligned}
   &|u(x) - u_0(x)| \\
   &\quad \le \frac{k^2x_3}{4\pi}\int_{\mathbb{R}^2}\frac{|g(y)|}{s}\,dy .
   \end{aligned}
   $$
   Hence, for fixed $g$ and $x$, as $k \to 0$ the value $u(x)$ tends to that of the Poisson formula for the half-space.
:::

## 직관

벽에 난 구멍으로 소리가 들어옵니다. 벽의 평면 위에서 소리가 얼마나 큰지를 모두 알면 벽 너머의 소리는 정해집니다. 구멍의 점 하나하나가 작은 음원이 되어 둥근 물결을 내보내고, 벽 너머의 한 점에서는 그 물결들이 거리만큼 늦게 도착해 겹칩니다. 하위헌스가 그린 그림입니다.

다만 작은 음원은 모든 방향으로 똑같이 내보내지 않습니다. $\mathsf{R}_k$에는 $x_3/s$, 곧 구멍에 수직인 방향과 이루는 각의 코사인이 붙어 있습니다. 평면 위의 값을 $0$으로 만들려고 거울 뒤에 부호가 반대인 음원을 짝지어 놓았기 때문입니다. 짝지어진 두 음원은 벽을 따라 나가는 방향에서는 서로 지워집니다.

평면 위의 수직 미분을 아는 경우에는 부호가 같은 거울상을 씁니다. 그래서 (2)에는 코사인이 없습니다. 두 공식은 같은 파동에 각각 맞는 자료를 넣으면 같은 답을 줍니다. 그런데 구멍 난 벽 앞에서 실제로 아는 것은 구멍으로 들어오는 파동뿐입니다. 평면 위의 값이나 미분을 짐작해서 넣으면 두 공식의 답이 달라집니다.

구멍 바로 앞에서 $s$가 작으면 $\frac1s$이 $k$보다 훨씬 큽니다. 그곳에서는 파동이라는 사실이 거의 드러나지 않고 핵이 푸아송 핵과 같아 보입니다. 경계값이 맞는 까닭이 그것입니다. 멀리에서는 반대로 $ik$의 항이 이깁니다.

## 증명

:::idea
핵은 기본해의 도함수이므로 방정식과 방사 조건은 기본해에서 나온다. 경계값은 푸아송 핵과 견준다. 두 핵의 차는 $x_3/s$의 상수배보다 작아서 경계에서 사라진다. 유일성은 반공간의 영상법의 것을 원천이 없을 때 쓴다.
:::

:::hint[1]
$\frac{e^{iks} - 1}{s} = \int_0^1ik\,e^{ikst}\,dt$이다. 이것으로 $\mathsf{R}_k - \mathfrak{q}_H$를 어림하라.
:::

:::hint[2]
(3)에서는 극좌표로 적고 적분 변수를 $s$로 바꾼 뒤, $\frac{t}{s}e^{iks}$를 $s$로 미분해 보라.
:::

:::proof
$\Phi_k(z) = \dfrac{e^{ik\lVert z \rVert}}{4\pi\lVert z \rVert}$이므로 $\partial_3\Phi_k(z) = \dfrac{z_3}{4\pi\lVert z \rVert^2}\Bigl(ik - \dfrac{1}{\lVert z \rVert}\Bigr)e^{ik\lVert z \rVert}$이고 $\mathsf{R}_k$의 두 식은 같다.

**핵의 비교.** $s > 0$이면
$$
\begin{aligned}
&\Bigl|\Bigl(\frac1s - ik\Bigr)e^{iks} - \frac1s\Bigr| \\
&= \Bigl|\int_0^1ik\bigl(e^{ikst} - e^{iks}\bigr)\,dt\Bigr| \\
&\le \int_0^1k \cdot ks(1 - t)\,dt = \frac{k^2s}{2}
\end{aligned}
$$
이다. $n = 3$이면 $\mathfrak{q}_H(x, y) = \dfrac{x_3}{2\pi s^3}$이므로 모든 $x \in H$, $y \in \mathbb{R}^2$에서
$$
|\mathsf{R}_k(x, y) - \mathfrak{q}_H(x, y)| \le \frac{k^2x_3}{4\pi s} \qquad (\mathrm{a})
$$
이다.

**5의 증명.** (a)에 $|g(y)|$를 곱하여 적분한다. $x \in H$이면 $s \ge x_3 > 0$이므로 오른쪽의 적분은 유한하고 $k$와 상관없다.

**방사 조건의 어림.** $\lVert y \rVert \le \rho$, $\lVert x \rVert = r \ge 2\rho$이고 $z = x - (y, 0)$, $\hat{x} = r^{-1}x$, $\hat{z} = \lVert z \rVert^{-1}z$라 하자. $\lVert z \rVert \ge \frac r2$이고
$$
\begin{aligned}
&\lVert \hat{x} - \hat{z} \rVert \\
&\le \frac{\lVert x - z \rVert}{r} + \lVert z \rVert\Bigl|\frac1r - \frac{1}{\lVert z \rVert}\Bigr| \\
&\le \frac{2\rho}{r}
\end{aligned}
$$
이므로 $0 \le 1 - \langle \hat{x}, \hat{z} \rangle = \frac12\lVert \hat{x} - \hat{z} \rVert^2 \le 2\rho^2r^{-2}$이다. 기본해의 (5)의 (i)에 의해 $k$와 $\rho$로 정해지는 $C$가 있어 $r \ge 2\rho$에서
$$
\begin{aligned}
&|\partial_j\Phi_k(z) - ik\hat{z}_j\Phi_k(z)| \le Cr^{-2}, \\
&|\partial_i\partial_j\Phi_k(z) + k^2\hat{z}_i\hat{z}_j\Phi_k(z)| \le Cr^{-2}
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&\sum_j\hat{x}_j\partial_j\Phi_k(z) - ik\Phi_k(z) \\
&\ = -ik(1 - \langle \hat{x}, \hat{z} \rangle)\Phi_k(z) + O(r^{-2}), \\
&\sum_j\hat{x}_j\partial_j\partial_3\Phi_k(z) - ik\,\partial_3\Phi_k(z) \\
&\ = k^2(1 - \langle \hat{x}, \hat{z} \rangle)\hat{z}_3\Phi_k(z) + O(r^{-2})
\end{aligned}
$$
이고 둘 다 $O(r^{-2})$이다$(\mathrm{b})$. $O$의 상수는 $x$의 방향과 $y$에 상관없다.

**1의 증명.** (방정식과 (R)) $x$가 $H$의 콤팩트 부분집합에 있으면 $s$는 어떤 양수 이상이므로 $\mathsf{R}_k$의 $x$에 대한 편도함수는 모두 $\lVert y \rVert \le \rho$에서 유계이고 연속이다. [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (3)을 실수부와 허수부에 쓰면 $u$는 매끄럽고 적분 안에서 미분할 수 있다. $y$마다 $\mathsf{R}_k(\cdot, y)$는 $\operatorname{lap}\Phi_k + k^2\Phi_k = 0$인 함수를 옮겨 미분한 것이므로 같은 방정식을 만족하고, 따라서 $u$도 그렇다. (b)의 둘째 식에 $-2g(y)$를 곱하여 적분하면 $|\partial_ru - iku| = O(r^{-2})$이 방향에 상관없이 성립하므로 (R)가 나온다.

(경계값) $g$가 $z \in \mathbb{R}^2$에서 연속이고 $|g| \le M$이라 하자. $\int\mathfrak{q}_H(x, y)\,dy = 1$이므로
$$
\begin{aligned}
&u(x) - g(z) \\
&= \int(\mathsf{R}_k - \mathfrak{q}_H)(x, y)g(y)\,dy \\
&\quad + \int\mathfrak{q}_H(x, y)(g(y) - g(z))\,dy
\end{aligned}
$$
이다. 첫째 항은 (a)와 $s \ge \lVert x' - y \rVert$에 의해
$$
\begin{aligned}
&\frac{k^2x_3M}{4\pi}\int_{\lVert y \rVert < \rho}\frac{dy}{\lVert x' - y \rVert} \\
&\quad \le \frac{k^2x_3M}{2}(\rho + \lVert x' \rVert)
\end{aligned}
$$
이하이다. 적분하는 집합을 중심이 $x'$이고 반지름이 $\rho + \lVert x' \rVert$인 원판으로 늘리고 [[polar-coordinates-in-rn|ℝⁿ 의 극좌표]]를 쓴 것이다. $x \to (z, 0)$이면 $0$으로 간다.

둘째 항을 보자. $\varepsilon > 0$이면 $\delta > 0$이 있어 $\lVert y - z \rVert < \delta$에서 $|g(y) - g(z)| < \varepsilon$이다. $\lVert x - (z, 0) \rVert < \frac\delta2$이면 $\lVert y - z \rVert \ge \delta$인 $y$에서 $s \ge \frac12\lVert y - z \rVert$이므로 둘째 항은
$$
\begin{aligned}
&\varepsilon + 2M\int_{\lVert y - z \rVert \ge \delta}\frac{8x_3}{2\pi\lVert y - z \rVert^3}\,dy \\
&\quad = \varepsilon + \frac{16Mx_3}{\delta}
\end{aligned}
$$
이하이다. $x_3$이 충분히 작으면 $2\varepsilon$보다 작다.

(하나뿐임) $g$가 연속이면 늘린 $u$는 $\overline{H}$에서 연속이다. 평면의 점으로 가는 $\overline{H}$의 점은 $H$의 점과 평면의 점으로 나누어 보면 된다. 두 함수가 조건을 모두 만족하면 그 차는 [[images-for-the-helmholtz-equation|헬름홀츠 방정식의 영상법]]의 (2)에서 $f = 0$일 때의 (가), (나), (다)를 만족한다. 영함수도 만족하므로 그 유일성에 의해 차는 $0$이다.

**2의 증명.** (연속) $|h| \le M$이라 하고, $\varepsilon > 0$에 대하여
$$
\begin{aligned}
&U^\varepsilon(x) \\
&\ = -\frac{1}{2\pi}\int_{\mathbb{R}^2}\frac{e^{iks}}{\max\{s, \varepsilon\}}\,h(y)\,dy
\end{aligned}
$$
로 두자. 적분 안의 함수는 $(x, y)$에 대하여 연속이고 유계이며 $\lVert y \rVert > \rho$에서 $0$이므로 매개변수 적분의 (1)에 의해 $U^\varepsilon$은 $\overline{H}$에서 연속이다. $s < \varepsilon$이면 $\lVert x' - y \rVert < \varepsilon$이므로 $\overline{H}$의 모든 점에서
$$
\begin{aligned}
&|U(x) - U^\varepsilon(x)| \\
&\ \le \frac{M}{2\pi}\int_{\lVert x' - y \rVert < \varepsilon}\frac{dy}{\lVert x' - y \rVert} \\
&\ = M\varepsilon
\end{aligned}
$$
이다. $U$는 연속함수들의 균등극한이므로 연속이다.

(방정식, (R), 경계 조건) $H$에서는 1에서처럼 적분 안에서 미분할 수 있으므로 $U$는 매끄럽고 방정식을 만족하며, (b)의 첫째 식에서 (R)가 나온다. 또
$$
\partial_3U(x) = \int_{\mathbb{R}^2}\mathsf{R}_k(x, y)h(y)\,dy
$$
이므로 1에 의해 $x \to (z, 0)$일 때 $h(z)$로 간다.

(하나뿐임) 두 함수의 차는 영상법의 (2)에서 $f = 0$일 때의 (가), (나), (라)를 만족하므로 $0$이다.

**3의 증명.** 극좌표로 적고 $s = \sqrt{\tau^2 + t^2}$, $s\,ds = \tau\,d\tau$로 바꾸면 $d = \sqrt{t^2 + a^2}$에 대하여
$$
\begin{aligned}
&u(0, 0, t) \\
&= \int_0^a\frac{t}{s^2}\Bigl(\frac1s - ik\Bigr)e^{iks}\,\tau\,d\tau \\
&= \int_t^d\Bigl(\frac{t}{s^2} - \frac{ikt}{s}\Bigr)e^{iks}\,ds \\
&= -\int_t^d\frac{d}{ds}\Bigl(\frac ts\,e^{iks}\Bigr)\,ds \\
&= e^{ikt} - \frac td\,e^{ikd}
\end{aligned}
$$
이다.

**4의 증명.** 기본해의 (5)의 (ii)에 의해 $\lVert y \rVert \le \rho$, $r \ge 2\rho$이면
$$
\begin{aligned}
&(\partial_3\Phi_k)(x - (y, 0)) \\
&= ik\hat{x}_3\frac{e^{ikr}}{4\pi r}e^{-ik\langle \hat{x}, (y, 0) \rangle} \\
&\quad + O(r^{-2})
\end{aligned}
$$
이고 $O$의 상수는 $\hat{x}$와 $y$에 상관없다. $-2g(y)$를 곱하여 적분한다.
:::

## 예시와 반례

:::example[둥근 판의 그림자 한가운데의 밝은 점]
평면파 $e^{ikx_3}$이 지나가는 길에 반지름이 $a$인 불투명한 원판을 놓았다고 하고, 원판의 평면 위의 값을 원판에서 $0$, 그 밖에서 $1$이라고 짐작합시다. 이 자료는 $1$에서 (3)의 $g$를 뺀 것이므로, $e^{ikx_3}$에서 (3)의 함수를 뺀 것을 답으로 삼을 수 있습니다. 축 위의 값은
$$
\frac{t}{\sqrt{t^2 + a^2}}\,e^{ik\sqrt{t^2 + a^2}}
$$
이고 크기는 $\frac{t}{\sqrt{t^2 + a^2}}$입니다. 원판에서 멀어지면 $1$로 갑니다. 그림자 한가운데가 원판이 없을 때만큼 밝다는 뜻입니다. 푸아송은 회절 이론이 틀렸다는 증거로 이 계산을 내놓았고, 아라고가 실험으로 그 빛점을 보았습니다. 평면 위의 값을 짐작한 것이므로 실제 원판에 대한 증명은 아닙니다.
:::

:::example[둥근 구멍의 축 위의 밝기]
(3)에서 $q = \frac{t}{\sqrt{t^2 + a^2}}$라 하면
$$
\begin{aligned}
&|u(0, 0, t)|^2 = 1 + q^2 \\
&\quad - 2q\cos\bigl(k(\sqrt{t^2 + a^2} - t)\bigr)
\end{aligned}
$$
이고 $(1 - q)^2$과 $(1 + q)^2$ 사이에서 오르내립니다. $ka$가 아주 크면 $q$가 $1$에 가까운 곳에서도 코사인이 $-1$과 $1$이 되므로, 벽이 없을 때의 네 배 가까이 밝은 점도 있고 거의 어두운 점도 있습니다. 그러나 $q < 1$이므로 축 위에서 완전히 어두운 점은 없습니다.
:::

:::counterexample[방사 조건을 빼면]
$\sin(kx_3)$은 $\overline{H}$에서 매끄러운 해이고 평면에서 $0$입니다. (1)의 답에 이것을 얼마든지 더해도 평면 위의 값은 그대로입니다. 평면으로 들어와 반사되어 나가는 평면파이고 (R)를 만족하지 않습니다.
:::

:::counterexample[값과 미분을 따로 짐작하기]
수직으로 들어오는 평면파 $e^{ikx_3}$이 반지름이 $a$인 둥근 구멍을 지난다고 합시다. 구멍에서 값이 $1$이고 벽에서 $0$이라고 짐작하면 축 위의 값은 (3)입니다. 구멍에서 수직 미분이 $ik$이고 벽에서 $0$이라고 짐작하여 (2)의 적분에 넣으면 축 위의 값은
$$
\begin{aligned}
&-ik\int_t^{\sqrt{t^2 + a^2}}e^{iks}\,ds \\
&\quad = e^{ikt} - e^{ik\sqrt{t^2 + a^2}}
\end{aligned}
$$
입니다. 두 답의 차의 크기는 $1 - \frac{t}{\sqrt{t^2 + a^2}}$이고 $0$이 아닙니다. 구멍에서 멀면 작지만 구멍 바로 앞에서는 $1$에 가깝습니다. 어느 쪽을 짐작하느냐에 따라 답이 달라집니다.
:::

## 확인 질문

:::check[구멍의 평면을 따라 나가는 방향의 세기는 (4)에서 얼마인가요?]
$\omega_3 = 0$이므로 $A(\omega) = 0$입니다. 거울상이 지우기 때문입니다.
:::

:::check[(3)에서 $a \to \infty$로 보내면 축 위의 값이 $e^{ikt}$로 가나요?]
갑니다. 둘째 항의 크기가 $\frac{t}{\sqrt{t^2 + a^2}}$이고 $0$으로 갑니다. 구멍이 평면 전체가 되면 평면파가 그대로 지나갑니다.
:::
