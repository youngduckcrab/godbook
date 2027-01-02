---
title: 지연 퍼텐셜
title_en: The Retarded Potential
aliases: [늦은 퍼텐셜, 3차원 비동차 파동방정식의 해, 지연된 원천의 적분, retarded potential]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35C15", "31B10"]
level: grad
summary: 3차원에서 외력이 만드는 파동을, 거리만큼 늦은 시각의 외력을 거리로 나누어 적분한 식으로 적는다. 이 값은 외력의 크기만으로 눌리고 외력의 도함수를 쓰지 않는다. 외력이 시각에 따르지 않으면 파동이 지나간 자리의 값은 뉴턴 퍼텐셜과 정확히 같다.
requires: [duhamel-principle-for-the-wave-equation, kirchhoff-formula-for-the-wave-equation, wave-equation-in-the-plane, wave-equation-in-several-dimensions, derivative-of-duhamel-integral, spherical-mean-in-rn, polar-coordinates-in-rn, newtonian-potential, fundamental-solution-of-the-laplacian, integral-on-an-open-set, oriented-integral, open-ball, interval, norm-in-inner-product-space]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in Rⁿ 장, Nonhomogeneous Wave Equations 절, wave_equ_Rn.tex:1168–1224 (뒤아멜 원리), n = 3 의 식은 862–871"
    checked: original
    note: "진술의 틀은 출처의 뒤아멜 원리에 n = 3 의 공식을 넣은 것이다. 거리만큼 늦은 시각의 꼴 (1), 크기 (2), 평면의 식 (3), 정지한 원천 (4)와 그 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$c$는 양의 실수이고 $I$는 $0$을 품고 점을 둘 이상 갖는 [[interval|구간]]이다. 해와 초깃값은 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 것, $B(x, r)$와 $C(x, r)$는 [[open-ball|열린 공과 닫힌 공]]이고 $C(x, 0) = \{x\}$이다. $\mathsf{m}$은 $\mathbb{S}^2$ 위의 [[spherical-mean-in-rn|평균]]이고, 공간의 적분은 절대적분가능한 함수의 [[integral-on-an-open-set|열린집합 위의 적분]]이다. $y = x$에서 $\lVert x - y \rVert^{-1}$이 정해지지 않는 것은 그 한 점을 빼고 적분한다는 뜻이다. (1), (2), (4)에서 공간의 차원은 $3$이다.

**지연 퍼텐셜.** 연속함수 $h : \mathbb{R}^3 \times I \to \mathbb{R}$에 대하여
$$
\begin{aligned}
&\operatorname{Ret} h(x, t) \\
&\ = \int_0^t (t - s) \\
&\qquad \cdot \mathsf{m}\bigl(h(x + c(t - s)\omega, s)\bigr)\,ds
\end{aligned}
$$
로 정한 함수 $\mathbb{R}^3 \times I \to \mathbb{R}$를 $h$의 **지연 퍼텐셜**(retarded potential)이라 한다. $t < 0$이면 [[oriented-integral|방향 있는 적분]]으로 읽는다.

다음이 성립한다.

1. (**늦은 시각의 외력**) $h : \mathbb{R}^3 \times I \to \mathbb{R}$가 연속이라 하자.
   - (i) $\operatorname{Ret} h$는 $\mathbb{R}^3 \times I$에서 연속이고, $t \in I$가 양수이면
     $$
     \begin{aligned}
     &\operatorname{Ret} h(x, t) = \frac{1}{4\pi c^2} \\
     &\ \cdot \int_{B(x, ct)} \tfrac{h(y,\ t - \lVert x - y \rVert/c)}{\lVert x - y \rVert}\,dy
     \end{aligned}
     $$
     이다. $t < 0$이면 $B(x, ct)$를 $B(x, c|t|)$로, $t - \lVert x - y \rVert/c$를 $t + \lVert x - y \rVert/c$로 바꾼 식이 성립한다.
   - (ii) $h$의 $x$의 좌표에 대한 이계 이하의 편도함수가 모두 $\mathbb{R}^3 \times I$에서 있고 연속이면, $\operatorname{Ret} h$는 $\mathbb{R}^3 \times I$에서 $\partial_t\partial_tw = c^2\operatorname{lap} w + h$의 해이고 초깃값은 $0$, $0$이다. 이런 해는 하나뿐이다.
2. (**크기와 도함수**) $h : \mathbb{R}^3 \times I \to \mathbb{R}$가 연속이라 하자.
   - (i) $(x, t) \in \mathbb{R}^3 \times I$이고 $N \ge 0$이며, $0$과 $t$ 사이의 모든 $s$와 $\lVert y - x \rVert = c|t - s|$인 모든 $y$에서 $|h(y, s)| \le N$이면
     $$
     |\operatorname{Ret} h(x, t)| \le \frac{t^2}{2}\,N
     $$
     이다.
   - (ii) $j \in \{1, 2, 3\}$이고 $\partial_jh$가 $\mathbb{R}^3 \times I$에서 있고 연속이면, $\mathbb{R}^3 \times I$에서 $\partial_j(\operatorname{Ret} h)$가 있고 $\operatorname{Ret}(\partial_jh)$와 같다.
3. (**평면**) 공간의 차원이 $2$이고 $h : \mathbb{R}^2 \times I \to \mathbb{R}$가 연속이며 $x$의 좌표에 대한 이계 이하의 편도함수가 모두 $\mathbb{R}^2 \times I$에서 있고 연속이라 하자. $w$가 외력이 $h$이고 초깃값이 $0$, $0$인 해이면, $t \in I$가 양수일 때
   $$
   \begin{aligned}
   &w(x, t) = \frac{1}{2\pi c}\int_0^t J(s)\,ds, \\
   &J(s) \\
   &\ = \int_{B(x, c(t-s))} \tfrac{h(y, s)\,dy}{\sqrt{c^2(t-s)^2 - \lVert x - y \rVert^2}}
   \end{aligned}
   $$
   이다. $J(t) = 0$으로 둔다. $0 \le s \le t$, $y \in C(x, c(t - s))$에서 $|h(y, s)| \le N$이면 $|w(x, t)| \le \frac{t^2}{2}N$이다.
4. (**정지한 원천**) $\psi : \mathbb{R}^3 \to \mathbb{R}$가 두 번 연속미분가능하고 $R > 0$이며 $\lVert y \rVert > R$인 모든 $y$에서 $\psi(y) = 0$이라 하자. $I = [0, \infty)$에서 $h(x, t) = \psi(x)$라 하면 $ct \ge \lVert x \rVert + R$인 모든 $(x, t)$에서
   $$
   \begin{aligned}
   &\operatorname{Ret} h(x, t) \\
   &\ = \frac{1}{4\pi c^2}\int_{\mathbb{R}^3} \frac{\psi(y)}{\lVert x - y \rVert}\,dy \\
   &\ = -\frac{1}{c^2}\operatorname{New}\psi(x)
   \end{aligned}
   $$
   이다. $\operatorname{New}$는 [[newtonian-potential|뉴턴 퍼텐셜]]이다. 오른쪽은 $t$에 따르지 않고, $x$의 함수로서 $-c^2\operatorname{lap} W = \psi$의 해이다.
:::

:::english
Let $c > 0$ and let $I$ be an interval with at least two points containing $0$. In (1), (2), (4) the space dimension is $3$. For continuous $h : \mathbb{R}^3 \times I \to \mathbb{R}$ the **retarded potential** of $h$ is $\operatorname{Ret} h(x, t) = \int_0^t (t - s)\,\mathsf{m}\bigl(h(x + c(t - s)\omega, s)\bigr)\,ds$, where $\mathsf{m}$ is the mean over $\mathbb{S}^2$. Integrals with the factor $\lVert x - y \rVert^{-1}$ are taken with the point $y = x$ removed.

1. (**Forcing at the earlier time**) Let $h$ be continuous. (i) $\operatorname{Ret} h$ is continuous, and for $t > 0$, $\operatorname{Ret} h(x, t) = \frac{1}{4\pi c^2}\int_{B(x, ct)} \frac{h(y, t - \lVert x - y \rVert/c)}{\lVert x - y \rVert}\,dy$. For $t < 0$ the same holds with $B(x, c|t|)$ and $t + \lVert x - y \rVert/c$. (ii) If the partial derivatives of $h$ of order at most $2$ in the coordinates of $x$ exist and are continuous on $\mathbb{R}^3 \times I$, then $\operatorname{Ret} h$ is the only solution of $\partial_t\partial_tw = c^2\operatorname{lap} w + h$ on $\mathbb{R}^3 \times I$ with initial data $0$, $0$.
2. (**Size and derivatives**) Let $h$ be continuous. (i) If $|h(y, s)| \le N$ for all $s$ between $0$ and $t$ and all $y$ with $\lVert y - x \rVert = c|t - s|$, then $|\operatorname{Ret} h(x, t)| \le \frac{t^2}{2}N$. (ii) If $\partial_jh$ exists and is continuous, then $\partial_j(\operatorname{Ret} h)$ exists and equals $\operatorname{Ret}(\partial_jh)$.
3. (**The plane**) Let the space dimension be $2$ and let $h$ and its partial derivatives of order at most $2$ in $x$ be continuous on $\mathbb{R}^2 \times I$. If $w$ is the solution with forcing $h$ and initial data $0$, $0$, then for $t > 0$, $w(x, t) = \frac{1}{2\pi c}\int_0^t J(s)\,ds$ with $J(s) = \int_{B(x, c(t-s))} \frac{h(y, s)\,dy}{\sqrt{c^2(t - s)^2 - \lVert x - y \rVert^2}}$, $J(t) = 0$. If $|h(y, s)| \le N$ for $0 \le s \le t$, $y \in C(x, c(t - s))$, then $|w(x, t)| \le \frac{t^2}{2}N$.
4. (**A source at rest**) Let $\psi : \mathbb{R}^3 \to \mathbb{R}$ be twice continuously differentiable and zero for $\lVert y \rVert > R$, and let $h(x, t) = \psi(x)$ on $I = [0, \infty)$. If $ct \ge \lVert x \rVert + R$, then $\operatorname{Ret} h(x, t) = \frac{1}{4\pi c^2}\int_{\mathbb{R}^3} \frac{\psi(y)}{\lVert x - y \rVert}\,dy = -\frac{1}{c^2}\operatorname{New}\psi(x)$, where $\operatorname{New}$ is the Newtonian potential. The right-hand side does not depend on $t$ and, as a function of $x$, solves $-c^2\operatorname{lap} W = \psi$.
:::

## 직관

밤하늘의 별을 볼 때 우리는 별의 지금 모습을 보지 않습니다. 빛이 오는 데 걸린 시간만큼 옛날의 모습을 봅니다. 지연 퍼텐셜은 파동의 값이 꼭 그렇게 정해진다고 말합니다. 시각 $t$에 자리 $x$의 값에는 모든 자리 $y$의 외력이 들어오는데, 저마다 거리 $\lVert x - y \rVert$를 오는 시간만큼 옛날의 값으로 들어옵니다.

무게가 $\frac{1}{4\pi\lVert x - y \rVert}$인 것은 정전기의 쿨롱 퍼텐셜과 같습니다. 원천이 움직이지 않으면 옛날의 값과 지금의 값이 같으므로 늦는 것이 아무 차이를 만들지 않고, 신호가 다 도착한 곳에서는 정확히 쿨롱 퍼텐셜이 됩니다. (4)가 이 말입니다. 수렴해 가는 것이 아니라 정해진 시각부터 같아진다는 점을 눈여겨보십시오. 세 차원의 파동은 꼬리를 남기지 않기 때문입니다.

(2)의 (i)은 처음 자료의 문제와 다릅니다. 처음 모양 $f$에서 나온 파동의 크기를 누르려면 $f$의 기울기가 필요했습니다. 외력에서 나온 파동은 외력의 크기만으로 눌립니다.

## 증명

:::idea
뒤아멜 원리의 $P$에 키르히호프 공식을 넣으면 정의의 식이 된다. $r = c(t - s)$로 바꾸면 시각에 대한 적분과 구면 위의 평균이 합쳐져 공 위의 적분이 된다.
:::

:::hint
$\lVert y - x \rVert = r$인 점에서 $h(y, t - r/c)$를 구면으로 평균하고 극좌표로 적분해 보라.
:::

:::proof
$P(x, \tau, s) = \tau\,\mathsf{m}(h(x + c\tau\omega, s))$는 $\mathbb{R}^3 \times \mathbb{R} \times I$에서 연속이다([[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (5)의 (i)). $\operatorname{Ret} h$는 $P$의 뒤아멜 적분 $\int_0^t P(x, t - s, s)\,ds$이다.

**1의 증명.** (i) 연속인 것은 [[derivative-of-duhamel-integral|뒤아멜 적분의 미분]]의 (1)이다. $t > 0$이라 하고 $0 < \lVert y - x \rVert < ct$에서
$$
F(y) = \frac{h(y,\ t - \lVert x - y \rVert/c)}{\lVert x - y \rVert}
$$
로 두자. $F$는 연속이고, 중심이 $x$이고 반지름이 $r$인 구면 위의 평균은 $\frac1r\mathsf{m}(h(x + r\omega, t - \frac rc))$이다. $h$는 콤팩트 집합 $\{(y, s) : 0 \le s \le t,\ \lVert y - x \rVert \le ct\}$에서 유계이므로 $r^2M_{|F|,x}(r)$는 $(0, ct)$에서 유계이다. $3\kappa_3 = 4\pi$이므로 [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (1)에 의해 $F$는 절대적분가능하고
$$
\begin{aligned}
&\frac{1}{4\pi c^2}\int_{B(x,ct)} F \\
&\ = \frac{1}{c^2}\int_0^{ct} r\,\mathsf{m}\bigl(h(x + r\omega, t - \tfrac rc)\bigr)\,dr
\end{aligned}
$$
이다. $r = c(t - s)$로 바꾸면 오른쪽은 $\int_0^t (t - s)\,\mathsf{m}(h(x + c(t - s)\omega, s))\,ds$이다. $t < 0$이면 $h^-(y, s) = h(y, -s)$라 할 때, 정의의 식에서 $s$를 $-s$로 바꾸고 $\mathsf{m}(h(x - r\omega, \cdot)) = \mathsf{m}(h(x + r\omega, \cdot))$을 쓰면 $\operatorname{Ret} h(x, t) = \operatorname{Ret} h^-(x, -t)$이므로 앞의 경우에서 나온다.

(ii) [[kirchhoff-formula-for-the-wave-equation|키르히호프 공식]]의 (1)에 의해 $P(\cdot, \cdot, s)$는 초깃값이 $0$, $h(\cdot, s)$인 파동방정식의 해이다. $n = 3$이면 [[duhamel-principle-for-the-wave-equation|파동방정식의 뒤아멜 원리]]의 $m$은 $2$이므로 그 (1)을 쓸 수 있고, 그 항목의 $w$가 $\operatorname{Ret} h$이다.

**2의 증명.** (i) 평균의 (1)의 (ii)에 의해 $|\mathsf{m}(h(x + c(t - s)\omega, s))| \le N$이고, $s$가 $0$과 $t$ 사이를 움직일 때 $|t - s|$를 적분한 값은 $\frac{t^2}{2}$이다.

(ii) 평균의 (5)의 (ii)에 의해 $\partial_jP(x, \tau, s) = \tau\,\mathsf{m}(\partial_jh(x + c\tau\omega, s))$이고 이것은 연속이다. $x$의 $j$번째 좌표만 움직이는 구간에서 뒤아멜 적분의 미분의 (3)을 쓴다.

**3의 증명.** $n = 2$이면 뒤아멜 원리의 $m$은 $2$이다. $P(x, \tau, s)$는 초깃값이 $0$, $h(\cdot, s)$인 평면의 해이고, $\tau > 0$이면 [[wave-equation-in-the-plane|평면의 파동방정식의 푸아송 공식]]의 (1)과 (2)에 의해
$$
\begin{aligned}
&P(x, \tau, s) \\
&\ = \frac{1}{2\pi c}\int_{B(x, c\tau)} \tfrac{h(y, s)\,dy}{\sqrt{c^2\tau^2 - \lVert x - y \rVert^2}}
\end{aligned}
$$
이다. $P(x, 0, s) = 0$이므로 $P(x, t - s, s) = \frac{1}{2\pi c}J(s)$이고 식이 나온다. 같은 공식의 (3)의 크기를 $f = 0$으로 쓰면 $|P(x, t - s, s)| \le (t - s)N$이고, 이것을 $s$에 대하여 적분한다.

**4의 증명.** $\psi$는 연속이므로 $\lVert y \rVert \ge R$에서 $0$이다. $ct \ge \lVert x \rVert + R$이면 $B(0, R) \subseteq B(x, ct)$이고, $\psi$는 $B(0, R)$ 밖에서 $0$이므로 (1)의 (i)의 적분은 $\mathbb{R}^3$ 위의 적분과 같다. 세 차원의 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]]는 $\mathfrak{v}(z) = -\frac{1}{4\pi\lVert z \rVert}$이므로 이것은 $-\frac{1}{c^2}\operatorname{New}\psi(x)$이다. 뉴턴 퍼텐셜의 (2)에 의해 $\operatorname{lap}(\operatorname{New}\psi) = \psi$이므로 $W = -\frac{1}{c^2}\operatorname{New}\psi$는 $-c^2\operatorname{lap} W = \psi$를 만족한다.
:::

## 예시와 반례

:::example[상수인 외력]
$h = 1$이면 평균은 $1$이므로 $\operatorname{Ret} h(x, t) = \int_0^t (t - s)\,ds = \frac{t^2}{2}$입니다. (2)의 (i)에서 등호가 성립합니다. (1)의 식으로도
$$
\frac{1}{4\pi c^2}\int_0^{ct} \frac{4\pi r^2}{r}\,dr = \frac{t^2}{2}
$$
입니다.
:::

:::example[정지한 둥근 원천]
(4)에서 $\psi$가 $\lVert y \rVert$만의 함수이면, 원천의 바깥 $\lVert x \rVert \ge R$에서 $\psi$의 뉴턴 퍼텐셜은 전체 양을 원점에 모은 것과 같습니다. 따라서 $ct \ge \lVert x \rVert + R$일 때
$$
\operatorname{Ret} h(x, t) = \frac{1}{4\pi c^2\lVert x \rVert}\int_{\mathbb{R}^3} \psi
$$
입니다. $c$가 크면 작은데, 줄이 팽팽할수록 같은 힘에 덜 움직이는 것과 같습니다.
:::

:::counterexample[지금의 외력을 쓰면]
(1)의 식에서 $t - \lVert x - y \rVert/c$를 $t$로 바꾸면 거짓입니다. $h(x, t) = t$라 합시다. 해는 $\int_0^t (t - s)s\,ds = \frac{t^3}{6}$입니다. 지금의 외력을 쓴 식은
$$
\frac{1}{4\pi c^2}\int_{B(x,ct)} \frac{t}{\lVert x - y \rVert}\,dy = \frac{t^3}{2}
$$
이고 방정식 $\partial_t\partial_tw = t$를 만족하지 않습니다.
:::

:::counterexample[평면에서 정지한 원천]
(4)는 평면에서 거짓입니다. $n = 2$, $c = 1$이고 $\psi(y) = (1 - \lVert y \rVert^2)_+^3$이라 합시다($s_+ = \max(s, 0)$). (3)에서 $\tau = t - s$로 바꾸면 $w(0, t) = \frac{1}{2\pi}\int_0^t \int_{B(0,\tau)} \psi(y)(\tau^2 - \lVert y \rVert^2)^{-1/2}\,dy\,d\tau$입니다. $\tau > 1$이면 안쪽 적분은 $\frac1\tau\int\psi = \frac{\pi}{4\tau}$ 이상이므로 $t > 1$에서
$$
w(0, t) \ge \frac18\int_1^t \frac{d\tau}{\tau} = \frac18\ln t
$$
입니다. 원천이 정지해 있어도 값은 한없이 커집니다. 두 차원의 파동이 꼬리를 남기기 때문입니다.
:::

## 확인 질문

:::check[(2)의 (i)에서 $h$의 값을 보는 점들은 시공간에서 어떤 모양을 이룹니까?]
꼭짓점이 $(x, t)$인 거꾸로 선 빛원뿔의 옆면입니다. 속은 보지 않습니다. 평면에서는 속까지 보아야 하므로 (3)에서는 $C(x, c(t - s))$ 전체에서 $h$의 크기를 물었습니다.
:::

:::check[$h$가 시각 $s \le 1$에서만 $0$이 아니고 공 $B(0, R)$ 밖에서 늘 $0$이면, 자리 $x$의 값은 언제부터 $0$이 됩니까?]
$B(0, R)$의 점 $y$에서 온 외력의 시각은 $t - \lVert x - y \rVert/c$이고 이것은 $t - (\lVert x \rVert + R)/c$보다 큽니다. 따라서 $t \ge 1 + (\lVert x \rVert + R)/c$이면 $\operatorname{Ret} h(x, t) = 0$입니다.
:::
