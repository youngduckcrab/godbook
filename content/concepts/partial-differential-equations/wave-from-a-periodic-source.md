---
title: 주기적으로 떨리는 원천
title_en: The Wave from a Periodic Source
aliases: [주기적인 외력이 만드는 파동, 퍼지지 않는 원천, 떨리는 소리굽쇠의 파동, wave from a time-harmonic source, non-radiating source]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35B10", "35J05"]
level: grad
summary: 3차원에서 공 안의 원천이 일정한 진동수로 떨리기 시작하면, 한 점의 값은 신호가 모두 도착한 뒤로 정확히 같은 진동수로 떨린다. 진폭이 만족하는 방정식과 둥근 원천 바깥의 나가는 구면파를 구하고, 바깥에 아무것도 내보내지 않는 원천도 만든다.
requires: [retarded-potential, wave-equation-in-several-dimensions, spherical-mean-in-rn, polar-coordinates-in-rn, fundamental-solution-of-the-laplacian, radial-waves, integral-on-an-open-set, k-times-continuously-differentiable, change-of-variables, trigonometric-addition-formulas, open-ball, norm-in-inner-product-space]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in Rⁿ 장, Nonhomogeneous Wave Equations 절, wave_equ_Rn.tex:1168–1224"
    checked: original
    note: "진술의 틀은 출처의 뒤아멜 원리를 n = 3 에서 시각에 대하여 주기적인 외력에 쓴 것이다. (1)–(4)의 증명은 이 사이트에서 썼다."
  - ref: jakobsen-introduction-to-pdes
    loc: "11.1.1절, 식 (587)–(596) (pp.185–187)"
    checked: original
    note: "n = 1 에서 시각에 대하여 주기적인 원천의 파동을 변수분리해 진폭의 상미분방정식을 얻고, 원천 바깥에서는 원천에서 멀어지는 파동만 있다는 조건으로 해를 하나 고른다. 진폭의 방정식은 (2)의 1차원 꼴이고, 나가는 파동은 (3)의 (i)과 견줄 수 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
공간의 차원은 $3$이고 $c$, $\sigma$, $R$는 양의 실수이며 $k = \frac{\sigma}{c}$이다. $\varphi : \mathbb{R}^3 \to \mathbb{R}$는 [[k-times-continuously-differentiable|두 번 연속미분가능]]하고, $\lVert y \rVert > R$인 모든 $y$에서 $\varphi(y) = 0$이다. $w : \mathbb{R}^3 \times [0, \infty) \to \mathbb{R}$는 초깃값이 $0$, $0$인 방정식
$$
\begin{aligned}
&\partial_t\partial_tw(x, t) \\
&\ = c^2\operatorname{lap} w(x, t) + \varphi(x)\cos(\sigma t)
\end{aligned}
$$
의 [[wave-equation-in-several-dimensions|해]]이다. 이것은 외력의 [[retarded-potential|지연 퍼텐셜]]이고 하나뿐이다. 이 항목에서 $\sigma$를 **진동수**라 부른다(주기는 $\frac{2\pi}{\sigma}$이다). $B(0, R)$는 [[open-ball|열린 공]]이고,
$$
\begin{aligned}
A(x) &= \tfrac{1}{4\pi c^2}\int_{B(0,R)} \tfrac{\varphi(y)\cos(k\lVert x - y \rVert)}{\lVert x - y \rVert}\,dy, \\
B(x) &= \tfrac{1}{4\pi c^2}\int_{B(0,R)} \tfrac{\varphi(y)\sin(k\lVert x - y \rVert)}{\lVert x - y \rVert}\,dy
\end{aligned}
$$
로 둔다. $y = x$인 점은 빼고 적분하며, 두 피적분함수는 [[integral-on-an-open-set|절대적분가능]]하다.

다음이 성립한다.

1. (**정확히 주기적인 값**) $ct \ge \lVert x \rVert + R$이면
   $$
   \begin{aligned}
   &w(x, t) \\
   &\ = A(x)\cos(\sigma t) + B(x)\sin(\sigma t) \\
   &\ = \frac{1}{4\pi c^2} \\
   &\quad \cdot \int_{B(0,R)} \tfrac{\varphi(y)\cos(\sigma t - k\lVert x - y \rVert)}{\lVert x - y \rVert}\,dy
   \end{aligned}
   $$
   이다. 곧 점 $x$의 값은 시각 $\frac{\lVert x \rVert + R}{c}$부터 주기가 $\frac{2\pi}{\sigma}$인 진동이다.
2. (**진폭의 방정식**) $A$와 $B$는 $\mathbb{R}^3$에서 두 번 연속미분가능하고
   $$
   \begin{aligned}
   -\operatorname{lap} A - k^2A &= \frac{1}{c^2}\,\varphi, \\
   -\operatorname{lap} B - k^2B &= 0
   \end{aligned}
   $$
   이다. $-\operatorname{lap} W - k^2W = F$ 꼴의 방정식을 **헬름홀츠 방정식**(Helmholtz equation)이라 한다.
3. (**둥근 원천**) 연속함수 $\hat{\varphi} : [0, \infty) \to \mathbb{R}$가 있어 $\varphi(y) = \hat{\varphi}(\lVert y \rVert)$라 하고
   $$
   a = \frac{1}{c^2k}\int_0^R s\,\hat{\varphi}(s)\sin(ks)\,ds
   $$
   라 하자.
   - (i) $\lVert x \rVert > R$이고 $ct \ge \lVert x \rVert + R$이면
     $$
     \begin{aligned}
     &w(x, t) \\
     &\ = \frac{a}{\lVert x \rVert}\cos(\sigma t - k\lVert x \rVert)
     \end{aligned}
     $$
     이다.
   - (ii) (퍼지지 않는 원천) $s_+ = \max(s, 0)$으로 쓰고 $\psi(y) = (R^2 - \lVert y \rVert^2)_+^5$, $\varphi = -c^2(\operatorname{lap}\psi + k^2\psi)$라 하자. $\varphi$는 영함수가 아니고 위의 가정을 모두 만족하며 $a = 0$이다. 따라서 $\lVert x \rVert > R$이고 $ct \ge \lVert x \rVert + R$인 모든 $(x, t)$에서 $w(x, t) = 0$이다.
4. (**진폭이 커지지 않는다**) 모든 $y$에서 $|\varphi(y)| \le N$이면, 모든 $x \in \mathbb{R}^3$과 $t \ge 0$에서
   $$
   |w(x, t)| \le \frac{R^2N}{2c^2}
   $$
   이다.
:::

:::english
The space dimension is $3$; $c, \sigma, R > 0$ and $k = \sigma/c$. Let $\varphi : \mathbb{R}^3 \to \mathbb{R}$ be twice continuously differentiable and zero for $\lVert y \rVert > R$, and let $w$ be the solution on $\mathbb{R}^3 \times [0, \infty)$ of $\partial_t\partial_tw = c^2\operatorname{lap} w + \varphi(x)\cos(\sigma t)$ with initial data $0$, $0$; it is the retarded potential of the forcing. Put $A(x) = \frac{1}{4\pi c^2}\int_{B(0,R)} \frac{\varphi(y)\cos(k\lVert x - y \rVert)}{\lVert x - y \rVert}\,dy$ and $B(x) = \frac{1}{4\pi c^2}\int_{B(0,R)} \frac{\varphi(y)\sin(k\lVert x - y \rVert)}{\lVert x - y \rVert}\,dy$.

1. (**Exactly periodic values**) If $ct \ge \lVert x \rVert + R$, then $w(x, t) = A(x)\cos(\sigma t) + B(x)\sin(\sigma t) = \frac{1}{4\pi c^2}\int_{B(0,R)} \frac{\varphi(y)\cos(\sigma t - k\lVert x - y \rVert)}{\lVert x - y \rVert}\,dy$.
2. (**Equation for the amplitude**) $A$ and $B$ are twice continuously differentiable on $\mathbb{R}^3$, $-\operatorname{lap} A - k^2A = \frac{1}{c^2}\varphi$ and $-\operatorname{lap} B - k^2B = 0$. An equation of the form $-\operatorname{lap} W - k^2W = F$ is called a **Helmholtz equation**.
3. (**Round sources**) Let $\varphi(y) = \hat{\varphi}(\lVert y \rVert)$ with $\hat{\varphi}$ continuous, and $a = \frac{1}{c^2k}\int_0^R s\,\hat{\varphi}(s)\sin(ks)\,ds$. (i) If $\lVert x \rVert > R$ and $ct \ge \lVert x \rVert + R$, then $w(x, t) = \frac{a}{\lVert x \rVert}\cos(\sigma t - k\lVert x \rVert)$. (ii) (A non-radiating source) Let $\psi(y) = (R^2 - \lVert y \rVert^2)_+^5$ and $\varphi = -c^2(\operatorname{lap}\psi + k^2\psi)$. Then $\varphi$ is not the zero function, satisfies all the assumptions, and $a = 0$; hence $w(x, t) = 0$ whenever $\lVert x \rVert > R$ and $ct \ge \lVert x \rVert + R$.
4. (**The amplitude does not grow**) If $|\varphi(y)| \le N$ for all $y$, then $|w(x, t)| \le \frac{R^2N}{2c^2}$ for all $x \in \mathbb{R}^3$ and $t \ge 0$.
:::

## 직관

소리굽쇠를 울리기 시작하면 방 건너편에서는 잠깐 어수선한 소리가 들리다가 곧 같은 높이의 고른 소리가 됩니다. 그 어수선함은 얼마나 오래갈까요? 세 차원에서는 답이 분명합니다. 소리굽쇠의 가장 먼 부분에서 처음에 난 소리가 도착하는 순간까지입니다. 그 뒤로는 처음에 어떻게 시작했는지의 흔적이 전혀 남지 않습니다. 점점 고르게 되어 가는 것이 아니라 그 순간부터 정확히 고릅니다.

떨림이 같은 진동수로 고르게 되면 시각은 $\cos(\sigma t)$와 $\sin(\sigma t)$로 빠지고 자리의 함수 $A$와 $B$만 남습니다. 이 둘이 만족하는 식이 헬름홀츠 방정식입니다.

둥근 원천의 바깥에서는 세기 $a$ 하나만 남습니다. 원천의 중심에서 난 소리와 가장자리에서 난 소리는 도착하는 시각이 달라 서로를 지울 수 있습니다. 그래서 안에서는 열심히 떨고 있는데 바깥에서는 아무 소리도 들리지 않는 원천이 있습니다.

벽이 있는 방에서는 사정이 다릅니다. 나간 파동이 되돌아오고, 방의 고유한 진동수와 맞으면 진폭이 계속 커집니다. 벽이 없으면 에너지가 멀리 빠져나가므로 (4)처럼 진폭이 눌립니다.

## 증명

:::idea
지연 퍼텐셜의 식에 $h(y, s) = \varphi(y)\cos(\sigma s)$를 넣으면 $\cos(\sigma t - k\lVert x - y \rVert)$가 나온다. 신호가 모두 도착한 뒤에는 적분하는 곳이 $t$에 따르지 않는다.
:::

:::hint
(2)에서 적분을 직접 미분하지 말고, $\cos(\sigma t) = 1$인 시각과 $\sin(\sigma t) = 1$인 시각의 $w$를 쓴다.
:::

:::hint
(3)에서는 $\omega$에 대한 평균을 $\rho = \lVert x - s\omega \rVert$에 대한 적분으로 바꾼다.
:::

:::proof
$\varphi$는 연속이므로 $\lVert y \rVert \ge R$에서 $0$이다. $h(x, t) = \varphi(x)\cos(\sigma t)$의 $x$에 대한 이계 이하의 편도함수는 연속이므로 [[retarded-potential|지연 퍼텐셜]]의 (1)에 의해 $w = \operatorname{Ret} h$이고, $t > 0$이면
$$
\begin{aligned}
&w(x, t) = \frac{1}{4\pi c^2} \\
&\ \cdot \int_{B(x,ct)} \tfrac{\varphi(y)\cos(\sigma t - k\lVert x - y \rVert)}{\lVert x - y \rVert}\,dy
\end{aligned} \quad (\dagger)
$$
이다. $\lVert x - y \rVert^{-1}$은 공 위에서 적분가능하므로([[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (3)의 (i)) $A$, $B$의 피적분함수는 절대적분가능하다.

**1의 증명.** $ct \ge \lVert x \rVert + R$이면 $B(0, R) \subseteq B(x, ct)$이고 $\varphi$는 $B(0, R)$ 밖에서 $0$이므로 $(\dagger)$는 둘째 식이다. [[trigonometric-addition-formulas|덧셈정리]]로 $\cos(\sigma t - k\lVert x - y \rVert)$를 펼치면 첫째 식이다.

**2의 증명.** $\rho > 0$이라 하고 $\lVert x \rVert < \rho$인 $x$만 본다. 자연수 $N_0$을 $t_0 = \frac{2\pi N_0}{\sigma}$가 $ct_0 > \rho + R$를 만족하도록 잡고 $t_1 = t_0 + \frac{\pi}{2\sigma}$라 하자. (1)에 의해 $w(x, t_0) = A(x)$이고 $w(x, t_1) = B(x)$이다. $w$는 $\mathbb{R}^3 \times (0, \infty)$에서 두 번 연속미분가능하므로 $A$와 $B$도 $\lVert x \rVert < \rho$에서 그렇다. $ct > \rho + R$이고 $\lVert x \rVert < \rho$인 곳에서 $w = A\cos(\sigma t) + B\sin(\sigma t)$이므로 $\partial_t\partial_tw = -\sigma^2w$이고, 방정식은
$$
-\sigma^2w = c^2\operatorname{lap} w + \varphi\cos(\sigma t)
$$
가 된다. $t = t_0$에서 $-\sigma^2A = c^2\operatorname{lap} A + \varphi$, $t = t_1$에서 $-\sigma^2B = c^2\operatorname{lap} B$이다. $c^2$으로 나눈다. $\rho$는 아무 양수여도 된다.

**3의 증명.** (i) $r = \lVert x \rVert > R$이고 $\theta$가 실수라 하자. $0 < s < R$이면 $s < r$이다. $\omega \in \mathbb{S}^2$에 대하여 $z = \langle \omega, x/r \rangle$라 하면 $\lVert x - s\omega \rVert^2 = r^2 + s^2 - 2rsz > 0$이므로, [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (7)($c_3 = \frac12$)을 쓰고 $\rho = \sqrt{r^2 + s^2 - 2rsz}$로 [[change-of-variables|치환]]하면 $\rho\,d\rho = -rs\,dz$이므로
$$
\begin{aligned}
&\mathsf{m}\Bigl(\frac{\cos(\theta - k\lVert x - s\omega \rVert)}{\lVert x - s\omega \rVert}\Bigr) \\
&\ = \frac{1}{2rs}\int_{r-s}^{r+s} \cos(\theta - k\rho)\,d\rho \\
&\ = \frac{\cos(\theta - kr)\sin(ks)}{krs}
\end{aligned}
$$
이다. 마지막 줄은 $\frac1k\bigl(\sin(\theta - kr + ks) - \sin(\theta - kr - ks)\bigr)$를 덧셈정리로 정리한 것이다. $\theta = \sigma t$로 두고 (1)의 둘째 식을 극좌표 적분의 (1)($3\kappa_3 = 4\pi$)로 계산하면
$$
\begin{aligned}
&w(x, t) \\
&= \frac{1}{c^2}\int_0^R s^2\hat{\varphi}(s)\,\tfrac{\cos(\sigma t - kr)\sin(ks)}{krs}\,ds \\
&= \frac{a}{r}\cos(\sigma t - kr)
\end{aligned}
$$
이다.

(ii) $s = \lVert y \rVert$, $q = R^2 - s^2$으로 쓰자. $\hat{\psi}(s) = (R^2 - s^2)_+^5$은 네 번 연속미분가능한 짝함수이다. $0 < s < R$에서 $\hat{\psi}' = -10sq^4$, $\hat{\psi}'' = -10q^4 + 80s^2q^3$이므로 [[radial-waves|3차원의 구면파]]의 (6)에 의해 $\psi$는 두 번 연속미분가능하고 $\operatorname{lap}\psi = \hat{\psi}'' + \frac2s\hat{\psi}'$이다. 따라서 $\lVert y \rVert < R$에서
$$
\begin{aligned}
&\varphi(y) \\
&\ = -c^2q^3\bigl(80s^2 - 30q + k^2q^2\bigr)
\end{aligned}
$$
이고($y = 0$에서는 연속성에 의해), $\lVert y \rVert \ge R$에서 $\varphi = 0$이다. 곧 $\varphi$는 $(R^2 - \lVert y \rVert^2)_+^3$과 다항식의 곱이므로 두 번 연속미분가능하고 $\lVert y \rVert$만의 함수이다. $q \to 0$일 때 괄호 안은 $80R^2 > 0$으로 가므로 $\varphi$는 영함수가 아니다. $\eta(s) = s\hat{\psi}(s)$라 하면 $0 < s < R$에서 $s\hat{\varphi}(s) = -c^2(\eta'' + k^2\eta)(s)$이고, $s = 0$과 $s = R$에서도 연속성에 의해 그렇다.
$$
\begin{aligned}
&\bigl(\eta'(s)\sin(ks) - k\eta(s)\cos(ks)\bigr)' \\
&\quad = (\eta'' + k^2\eta)(s)\sin(ks)
\end{aligned}
$$
이고 $\eta(0) = \eta(R) = \eta'(R) = 0$이므로 $\int_0^R s\hat{\varphi}(s)\sin(ks)\,ds = 0$이다. 곧 $a = 0$이고 (i)에서 마지막 말이 나온다.

**4의 증명.** $t = 0$이면 $w = 0$이다. $t > 0$이면 $(\dagger)$에서 $\varphi$는 $B(0, R)$ 밖에서 $0$이므로
$$
|w(x, t)| \le \frac{N}{4\pi c^2}\int_{B(0,R)} \frac{dy}{\lVert x - y \rVert}
$$
이다. 세 차원의 기본해는 $\mathfrak{v}(z) = -\frac{1}{4\pi\lVert z \rVert}$이므로 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]]의 (5)의 (ii)를 밀도 $1$로 쓰면 오른쪽 적분은
$$
\begin{aligned}
&4\pi\int_0^R \frac{s^2}{\max(s, \lVert x \rVert)}\,ds \\
&\quad \le 4\pi\int_0^R s\,ds = 2\pi R^2
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[두 길로 계산한 값]
$c = 1$, $R = 1$, $\sigma = 3$이고 $\varphi(y) = (1 - \lVert y \rVert^2)_+^3$이라 합시다. $a = \frac13\int_0^1 s(1 - s^2)^3\sin(3s)\,ds \approx 0.03327$입니다. $\lVert x \rVert = 2$, $t = 6$이면 (3)의 식은 $\frac a2\cos(12) \approx 0.01404$이고, (1)의 적분을 수치로 계산해도 같은 값이 나옵니다.
:::

:::example[진동수가 0으로 갈 때]
$k \to 0$이면 $\frac{\sin(ks)}{k} \to s$이므로 $a$는 $\frac{1}{c^2}\int_0^R s^2\hat{\varphi}(s)\,ds = \frac{1}{4\pi c^2}\int\varphi$로 갑니다. 천천히 떨리는 둥근 원천은 정지한 원천처럼 바깥에 $\frac{1}{4\pi c^2\lVert x \rVert}\int\varphi$를 만듭니다.
:::

:::counterexample[신호가 다 도착하기 전]
(1)에서 $ct \ge \lVert x \rVert + R$를 뺄 수 없습니다. $t = 0$에서 $w = 0$이지만 (1)의 식은 $A(x)$이고, 앞의 예처럼 $a \ne 0$인 둥근 원천이면 $A(x) = \frac{a}{\lVert x \rVert}\cos(k\lVert x \rVert)$는 $\cos(k\lVert x \rVert) \ne 0$인 바깥의 점에서 $0$이 아닙니다.
:::

:::counterexample[한 차원에서는 진폭이 커질 수 있다]
(4)와 같은 어림은 $n = 1$에서 진동수에 따르지 않는 상수로 성립하지 않습니다. 원천이 정지해 있는 $\sigma = 0$을 넣어 봅시다. 세 차원에서는 그때도 값이 $\frac{R^2N}{2c^2}$을 넘지 않습니다. 줄에서 $\varphi \ge 0$이 구간 $[-R, R]$ 밖에서 $0$이고 영함수가 아니면, 정지한 원천이 만드는 해의 원점에서의 값은 $ct \ge R$일 때 $\frac{1}{2c}\int\varphi$의 빠르기로 계속 커집니다.
:::

## 확인 질문

:::check[(3)의 (i)의 파동은 나가는 구면파입니까, 들어오는 구면파입니까?]
$\cos(\sigma t - k\lVert x \rVert) = \cos\bigl(k(\lVert x \rVert - ct)\bigr)$는 $\lVert x \rVert - ct$의 함수이므로 나가는 구면파입니다. 외력이 처음에 정지한 공기에서 시작했기 때문에 밖에서 들어오는 것은 없습니다.
:::

:::check[퍼지지 않는 원천의 바깥에서는 처음부터 아무 소리도 들리지 않습니까?]
(3)의 (ii)가 말하는 것은 $ct \ge \lVert x \rVert + R$일 때뿐입니다. $\lVert x \rVert > R$이고 $ct \le \lVert x \rVert - R$이면 아직 신호가 닿지 않아 $0$입니다. 그 사이의 짧은 시간에는 $0$이 아닐 수 있습니다. 예를 들어 $c = R = 1$, $\sigma = 3$이면 $\lVert x \rVert = 2$, $t = 1.5$에서 값은 약 $-0.0297$입니다. 켜는 순간의 소리는 서로 지워지지 않습니다.
:::
