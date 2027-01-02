---
title: 헬름홀츠 방정식의 영상법
title_en: Images for the Helmholtz Equation
aliases: [파동의 영상법, 거울상 음원, 반공간의 점원, method of images for the Helmholtz equation, image source method, Lloyd mirror]
kind: method
field: partial-differential-equations
msc: ["35J05", "35J08", "35P25"]
level: grad
summary: 평평한 부드러운 벽이나 단단한 벽 옆의 점원의 파동을, 벽에 비친 자리에 점원을 하나 더 놓아 구하는 방법이다. 반공간에서 원천이 있는 문제를 풀고 방향마다의 세기를 계산하며, 임피던스 벽과 구면과 판 사이에서 왜 그대로 쓸 수 없는지를 본다.
requires: [fundamental-solution-of-the-helmholtz-equation, green-function-of-the-half-space, method-of-images, radiation-condition, hoelder-continuous-data-for-the-poisson-equation, far-field-pattern, kelvin-transform, change-of-variables-on-open-sets, outgoing-volume-potential, helmholtz-representation-formula, reflection-principle-in-rn, spherical-mean-and-rotations, images-in-a-slab]
sources:
  - ref: mansuripur-scattering-tutorial
    loc: "5절 식 (24)–(25) p.5"
    checked: original
    note: "평면 z = 0 위의 디리클레 조건과 노이만 조건에 맞는 그린 함수를 점원과 그 거울상의 차와 합으로 적는다. 이 항목의 (1)이 그것이다. 반공간 문제의 유일성, 방향마다의 세기, 구면과 판 사이와 임피던스 벽에 관한 진술은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$k > 0$이고 $\Phi_k$는 [[fundamental-solution-of-the-helmholtz-equation|헬름홀츠 방정식의 기본해]]이다. $n$은 $2$ 또는 $3$이고 $H = \{x \in \mathbb{R}^n : x_n > 0\}$이며, $x^\vee$는 $x$의 마지막 좌표의 부호를 바꾼 점이다([[green-function-of-the-half-space|반공간의 그린 함수와 푸아송 핵]]). 벽에서 $u = 0$이면 부드러운 벽, 벽에 수직인 방향의 미분이 $0$이면 단단한 벽이라 한다.

**헬름홀츠 방정식의 영상법**은 벽에 비친 점에 기본해를 하나 더 놓아 벽의 조건을 맞추는 다음 절차이다.

- **쓸 수 있는 때.** 벽이 평면이고 부드럽거나 단단할 때. 영역은 반공간, 두 벽이 수직인 구석, 벌어진 각이 $\pi/m$인 쐐기처럼 [[method-of-images|영상법]]을 쓸 수 있는 것이다. 쐐기의 한 벽이 부드럽고 다른 벽이 단단하면 $m$이 짝수일 때에만 쓴다. 두 벽이 수직인 구석은 $m = 2$이므로 벽의 종류가 달라도 된다.
- **첫째 단계.** 점원 $y$를 벽마다 반사하고, 새 점이 나오지 않을 때까지 되풀이한다.
- **둘째 단계.** 영역 안에 있는 점이 $y$뿐인지 본다.
- **셋째 단계.** 부드러운 벽에 반사할 때마다 $-1$을, 단단한 벽에 반사할 때마다 $1$을 곱하여 점마다 $\Phi_k$를 놓고 더한다.
- **넷째 단계.** 점이 유한 개이면 합은 방사하는 해이다. 무한히 많으면 급수의 수렴을 따로 보아야 한다((5)).
- **안 되는 때.** 임피던스 벽, 구면((4)), 휜 벽, 벌어진 각이 $\pi/m$이 아닌 쐐기, 벌어진 각이 $\pi/m$이고 $m$이 홀수이며 한 벽은 부드럽고 다른 벽은 단단한 쐐기. 마지막 경우에는 같은 점에 곱할 부호가 반사한 차례에 따라 달라진다.

다음이 성립한다.

1. (**벽 하나**) $y \in H$일 때
   $$
   \begin{aligned}
   &\mathsf{G}_{\mp}(x, y) \\
   &\quad = \Phi_k(x - y) \mp \Phi_k(x - y^\vee)
   \end{aligned}
   $$
   로 두자. $x$의 함수로서 $\mathbb{R}^n - \{y, y^\vee\}$에서 $\operatorname{lap} u + k^2u = 0$의 해이고 [[radiation-condition|방사]]한다. $x_n = 0$이면 $\mathsf{G}_-(x, y) = 0$이고 $\mathsf{G}_+(x, y)$의 $x_n$에 대한 편미분은 $0$이다. $x, y \in H$, $x \ne y$이면 $\mathsf{G}_{\mp}(x, y) = \mathsf{G}_{\mp}(y, x)$이다.
2. (**반공간에서 원천이 있는 문제**) $n = 3$이고 $f : H \to \mathbb{C}$는 유계이며, 실수부와 허수부가 [[hoelder-continuous-data-for-the-poisson-equation|국소적으로 횔더 연속]]이고 $\lVert y \rVert > \rho$인 곳에서 $0$이라 하자. $x \in \overline{H}$에서
   $$
   u_{\mp}(x) = \int_{H - \{x\}}\mathsf{G}_{\mp}(x, y)f(y)\,dy
   $$
   로 두면, $u_-$는 다음 (가), (나), (다)를 만족하는 단 하나의 함수이고 $u_+$는 (가), (나), (라)를 만족하는 단 하나의 함수이다.
   - (가) $\overline{H}$에서 연속이고 $H$에서 두 번 연속미분가능하며 $-\operatorname{lap} u - k^2u = f$이다.
   - (나) $r \to \infty$일 때
     $$
     r\sup_{\lVert x \rVert = r,\ x_3 > 0}|\partial_ru - iku| \to 0
     $$
     이다.
   - (다) $x_3 = 0$에서 $u = 0$이다.
   - (라) $q_3 = 0$인 모든 $q$에 대하여, $x \in H$가 $q$로 갈 때 $\partial_3u(x) \to 0$이다.
3. (**방향마다의 세기**) $n = 3$, $h > 0$, $y = he_3$이고 $\hat{x}_3 = \cos\theta$라 하자. $\mathsf{G}_-$와 $\mathsf{G}_+$의 [[far-field-pattern|먼 곳에서의 모양]]은 차례로
   $$
   \begin{aligned}
   A_-(\hat{x}) &= -\frac{i}{2\pi}\sin(kh\cos\theta), \\
   A_+(\hat{x}) &= \frac{1}{2\pi}\cos(kh\cos\theta)
   \end{aligned}
   $$
   이고, $r > h$일 때 반구면 $\lVert x \rVert = r$, $x_3 > 0$을 지나는 유량은
   $$
   \frac{k}{4\pi}\Bigl(1 \mp \frac{\sin(2kh)}{2kh}\Bigr)
   $$
   이다. 벽이 없을 때 $\Phi_k$의 구면 전체의 유량은 $\dfrac{k}{4\pi}$이다.
4. (**구면에는 쓸 수 없다**) $n = 3$, $R > 0$이고 $U \subseteq \mathbb{R}^3 - \{0\}$이 열린집합이며 $u : U \to \mathbb{R}$가 두 번 연속미분가능하고 $\operatorname{lap} u + k^2u = 0$이면 [[kelvin-transform|켈빈 변환]] $v = \operatorname{Kel}_Ru$는
   $$
   \begin{aligned}
   &\operatorname{lap} v(x) \\
   &\quad + k^2\Bigl(\frac{R}{\lVert x \rVert}\Bigr)^4v(x) = 0
   \end{aligned}
   $$
   을 만족한다. $v$가 파수가 $k$인 헬름홀츠 방정식도 만족하는 것은 정확히 $u = 0$일 때이다.
5. (**판 사이**) $n = 3$, $L > 0$이고 $0 < x_3 < L$의 두 벽이 모두 부드럽거나 모두 단단하다고 하자. 점원 $y$의 반사점은 정수 $j$마다 $y + 2jLe_3$과 $y^\vee + 2jLe_3$이고, $y$를 뺀 항들의 절댓값의 합은 $\infty$이다. $kL$이 $\pi$의 자연수배이고 $x = se_3$, $y = te_3$, $0 < s, t < L$, $s \ne t$이면 $|j| \le J$인 항의 합은
   $$
   \frac{c}{2\pi L}\sum_{m=1}^{J}\frac{1}{m}
   $$
   과의 차가 $J$에 대하여 유계이다. $c$는 부드러운 벽이면 $\sin(ks)\sin(kt)$, 단단한 벽이면 $\cos(ks)\cos(kt)$이다. 따라서 $c \ne 0$이면 이 합은 수렴하지 않는다.
:::

:::english
Let $k > 0$ and let $\Phi_k$ be the fundamental solution of the Helmholtz equation. Let $n$ be $2$ or $3$, $H = \{x \in \mathbb{R}^n : x_n > 0\}$, and let $x^\vee$ be $x$ with the sign of its last coordinate changed. A wall is sound-soft if $u = 0$ on it, and sound-hard if the derivative perpendicular to it is $0$.

The **method of images for the Helmholtz equation** is the following procedure, which meets the condition at the wall by adding a fundamental solution at the mirror point.

- **When it applies.** The walls are planes and are soft or hard. The domain is one where the method of images applies: a half-space, a corner with two perpendicular walls, a wedge of opening $\pi/m$. If one wall of the wedge is soft and the other is hard, it applies only for even $m$. A corner with two perpendicular walls is the case $m = 2$, so its walls may be of different kinds.
- **First step.** Reflect the source $y$ in each wall, and repeat until no new points appear.
- **Second step.** Check that $y$ is the only one of the points in the domain.
- **Third step.** Multiply by $-1$ for each reflection in a soft wall and by $1$ for each reflection in a hard wall, put $\Phi_k$ at each point, and add.
- **Fourth step.** If there are finitely many points the sum is outgoing. If there are infinitely many, convergence has to be examined separately (see (5)).
- **When it fails.** Impedance walls, spheres (see (4)), curved walls, wedges whose opening is not $\pi/m$, and wedges of opening $\pi/m$ with $m$ odd, one wall soft and the other hard. In the last case the sign for one and the same point depends on the order of the reflections.

The following hold.

1. (**One wall**) For $y \in H$ put
   $$
   \begin{aligned}
   &\mathsf{G}_{\mp}(x, y) \\
   &\quad = \Phi_k(x - y) \mp \Phi_k(x - y^\vee) .
   \end{aligned}
   $$
   As a function of $x$ it solves $\operatorname{lap} u + k^2u = 0$ in $\mathbb{R}^n - \{y, y^\vee\}$ and is outgoing. For $x_n = 0$, $\mathsf{G}_-(x, y) = 0$ and the partial derivative of $\mathsf{G}_+(x, y)$ in $x_n$ is $0$. For $x, y \in H$, $x \ne y$, $\mathsf{G}_{\mp}(x, y) = \mathsf{G}_{\mp}(y, x)$.
2. (**Half-space with a source**) Let $n = 3$ and let $f : H \to \mathbb{C}$ be bounded, with locally Hölder continuous real and imaginary parts, and zero where $\lVert y \rVert > \rho$. For $x \in \overline{H}$ put
   $$
   u_{\mp}(x) = \int_{H - \{x\}}\mathsf{G}_{\mp}(x, y)f(y)\,dy .
   $$
   Then $u_-$ is the only function satisfying (a), (b), (c), and $u_+$ is the only function satisfying (a), (b), (d).
   - (a) It is continuous on $\overline{H}$ and twice continuously differentiable in $H$, with $-\operatorname{lap} u - k^2u = f$.
   - (b) As $r \to \infty$,
     $$
     r\sup_{\lVert x \rVert = r,\ x_3 > 0}|\partial_ru - iku| \to 0 .
     $$
   - (c) $u = 0$ for $x_3 = 0$.
   - (d) For every $q$ with $q_3 = 0$, $\partial_3u(x) \to 0$ as $x \in H$ tends to $q$.
3. (**Strength in each direction**) Let $n = 3$, $h > 0$, $y = he_3$ and $\hat{x}_3 = \cos\theta$. The far field patterns of $\mathsf{G}_-$ and $\mathsf{G}_+$ are
   $$
   \begin{aligned}
   A_-(\hat{x}) &= -\frac{i}{2\pi}\sin(kh\cos\theta), \\
   A_+(\hat{x}) &= \frac{1}{2\pi}\cos(kh\cos\theta),
   \end{aligned}
   $$
   and for $r > h$ the flux through the hemisphere $\lVert x \rVert = r$, $x_3 > 0$ is
   $$
   \frac{k}{4\pi}\Bigl(1 \mp \frac{\sin(2kh)}{2kh}\Bigr) .
   $$
   Without a wall the flux of $\Phi_k$ through the whole sphere is $\dfrac{k}{4\pi}$.
4. (**Not for spheres**) Let $n = 3$, $R > 0$, $U \subseteq \mathbb{R}^3 - \{0\}$ open, and let $u : U \to \mathbb{R}$ be twice continuously differentiable with $\operatorname{lap} u + k^2u = 0$. Its Kelvin transform $v = \operatorname{Kel}_Ru$ satisfies
   $$
   \begin{aligned}
   &\operatorname{lap} v(x) \\
   &\quad + k^2\Bigl(\frac{R}{\lVert x \rVert}\Bigr)^4v(x) = 0 .
   \end{aligned}
   $$
   It also satisfies the Helmholtz equation with wavenumber $k$ if and only if $u = 0$.
5. (**Between two plates**) Let $n = 3$, $L > 0$, and let both walls of $0 < x_3 < L$ be soft, or both hard. The reflected points of a source $y$ are $y + 2jLe_3$ and $y^\vee + 2jLe_3$ for the integers $j$, and the sum of the absolute values of the terms other than that of $y$ is $\infty$. If $kL$ is a natural multiple of $\pi$ and $x = se_3$, $y = te_3$ with $0 < s, t < L$, $s \ne t$, then the sum of the terms with $|j| \le J$ differs from
   $$
   \frac{c}{2\pi L}\sum_{m=1}^{J}\frac{1}{m}
   $$
   by an amount bounded in $J$, where $c = \sin(ks)\sin(kt)$ for soft walls and $c = \cos(ks)\cos(kt)$ for hard walls. Hence the sum does not converge if $c \ne 0$.
:::

## 직관

거울 앞에 촛불을 놓으면 거울 뒤에 촛불이 하나 더 있는 것처럼 보입니다. 거울 앞에 있는 사람에게는 반사된 빛과 거울 뒤의 촛불에서 온 빛이 구별되지 않습니다. 소리도 같습니다. 단단한 벽 앞에서 난 소리의 메아리는 벽 뒤의 같은 거리에서 난 소리처럼 들립니다.

두 점원이 벽에서 똑같은 거리에 있으므로 벽의 모든 점에서 두 파동은 같은 크기와 같은 위상으로 도착합니다. 빼면 벽에서 $0$이 되고(부드러운 벽), 더하면 벽을 가로지르는 움직임이 서로 지워집니다(단단한 벽).

라플라스 방정식과 다른 점은 위상입니다. 벽에서 떨어진 곳에서는 두 파동이 온 거리가 다르므로 방향에 따라 서로 돕거나 지웁니다. 그래서 방향마다 세기가 오르내립니다. 바다 위의 안테나가 어떤 고도의 비행기를 놓치는 것이 이 때문입니다.

위상 때문에 잃는 것도 있습니다. 구면에 대한 반사는 거리를 늘이고 줄이는데, 파동에는 파장이라는 정해진 길이가 있으므로 반사한 파동이 더는 같은 방정식을 만족하지 않습니다. 판 두 개 사이에서는 무한히 많은 점원의 파동이 $\frac{1}{r}$로만 줄어들고, 위상이 모두 맞아떨어지면 합이 끝없이 커집니다. 판 사이의 공명입니다.

## 왜 올바른가

**(1) 벽 하나.** 두 항은 저마다 극 밖에서 해이고 방사하며, 방사하는 해의 일차결합은 방사합니다. $x_n = 0$이면 $\lVert x - y \rVert = \lVert x - y^\vee \rVert$이고 $\Phi_k$는 노름만의 함수이므로 $\mathsf{G}_- = 0$입니다. 또 $\operatorname{grad}\Phi_k(z)$는 $z$의 방향이므로 $x_n$에 대한 미분은 노름이 같은 두 점에서 $z_n$에 비례합니다. $x - y$와 $x - y^\vee$의 마지막 좌표는 $-y_n$과 $y_n$이므로 합은 $0$입니다. 대칭은 $\lVert x - y^\vee \rVert = \lVert x^\vee - y \rVert$에서 나옵니다.

**(2) 있음.** $f$를 $\mathbb{R}^3$으로 늘려 $x_3 < 0$에서 $\tilde{f}(x) = \mp f(x^\vee)$, $x_3 = 0$에서 $0$이라 합시다. $R > \rho$이고 $Q = B(0, R)$이면 $\tilde{f}$는 $Q$에서 유계이고 상자마다 적분가능하며 $Q \cap H$에서 국소적으로 횔더 연속입니다. 아래쪽 반의 적분에서 $y$를 $y^\vee$로 바꾸면([[change-of-variables-on-open-sets|열린집합 위의 치환적분]]의 (3)) $\overline{H}$에서 $u_{\mp} = \operatorname{VP}_k\tilde{f}$입니다. [[outgoing-volume-potential|밖으로 나가는 부피 퍼텐셜]]의 (1)의 (i)과 (ii)에 의해 이 함수는 $\mathbb{R}^3$에서 연속미분가능하고 $H$에서 두 번 연속미분가능하며 방정식을 만족합니다. $R$은 $\rho$보다 크기만 하면 되므로 $\lVert x \rVert = R$인 점도 걱정하지 않아도 됩니다. 부드러운 벽이면 $x_3$에 대하여 홀함수이므로 벽에서 $0$이고, 단단한 벽이면 짝함수이므로 벽에서 $\partial_3u = 0$입니다. (나)는 방사하는 해라는 것과 [[helmholtz-representation-formula|헬름홀츠 방정식의 표현 공식]]의 (4)에서 나옵니다.

**(2) 하나뿐임.** 두 해의 차를 $v$라 합시다. $v$는 $\overline{H}$에서 연속이고 $H$에서 $\operatorname{lap} v + k^2v = 0$입니다. $\mathbb{R}^4$의 점을 $(t, x)$로 쓰면 $V(t, x) = v(x)e^{kt}$는 $x_3 > 0$에서 $\partial_t\partial_tV + \operatorname{lap}_xV = (k^2 - k^2)V = 0$이므로 실수부와 허수부가 조화입니다. 마지막 좌표가 $x_3$이므로 [[reflection-principle-in-rn|ℝⁿ 의 반사 원리]]의 (1)이나 (2)를 쓸 수 있고, $V$는 홀함수나 짝함수로 늘려 $\mathbb{R}^4$ 전체에서 조화입니다. 그 함수는 $\tilde{v}(x)e^{kt}$ 꼴이므로, $v$를 같은 방법으로 늘린 $\tilde{v}$는 $\mathbb{R}^3$에서 매끄럽고 $\operatorname{lap}\tilde{v} + k^2\tilde{v} = 0$입니다. 반사는 $r$를 바꾸지 않으므로 (나)는 $x_3 < 0$에서도, 연속성에 의해 $x_3 = 0$에서도 성립합니다. 따라서 $\tilde{v}$는 좀머펠트 방사 조건을 만족하고, 방사 조건의 (1)에 의해 방사하는 해입니다. 표현 공식의 (3)에 의해 $\tilde{v} = 0$입니다.

**(3) 방향마다의 세기.** $\Phi_k(x - y)$의 모양은 $\frac{1}{4\pi}e^{-ik\langle \hat{x}, y \rangle}$입니다(먼 곳에서의 모양의 (3)의 (i)). $\langle \hat{x}, \pm he_3 \rangle = \pm h\cos\theta$를 넣고 빼거나 더하면 됩니다. $\overline{u}\,\partial_ru$는 $x_3$의 부호를 바꾸어도 같으므로 반구면의 유량은 구면 전체의 반이고, 먼 곳에서의 모양의 (2)에서 $\frac{k}{2}\int_{\mathbb{S}^2}|A_{\mp}|^2\,d\sigma$입니다. $s = \cos\theta$로 쓰면 부드러운 벽에서
$$
\begin{aligned}
&\frac{k}{2} \cdot \frac{2\pi}{4\pi^2}\int_{-1}^{1}\sin^2(khs)\,ds \\
&\ = \frac{k}{4\pi}\Bigl(1 - \frac{\sin(2kh)}{2kh}\Bigr)
\end{aligned}
$$
이고([[spherical-mean-and-rotations|구면 위의 평균과 회전]]의 (6)), 단단한 벽에서는 $\cos^2$으로 바꿉니다.

**(4) 구면.** 켈빈 변환의 (2)에서 $\operatorname{lap} v(x) = \bigl(\frac{R}{\lVert x \rVert}\bigr)^5(\operatorname{lap} u)(x^*) = -k^2\bigl(\frac{R}{\lVert x \rVert}\bigr)^4v(x)$입니다. $\operatorname{lap} v = -k^2v$이기도 하면 $\lVert x \rVert \ne R$에서 $v = 0$이고, 연속이므로 어디서나 $v = 0$이며 $u = 0$입니다.

**(5) 판 사이.** 반사점의 꼴은 [[images-in-a-slab|판 사이의 영상]]과 같습니다. $x$에서 $|j|$번째 점까지의 거리는 어떤 $B$에 대하여 $2|j|L + B$ 이하이므로 항의 절댓값은 $\frac{1}{4\pi(2|j|L + B)}$ 이상이고 합은 $\infty$입니다. 마지막 경우에 $m \ge 1$이라 하고 $a$가 $s - t$나 $s + t$이면, 거리는 $2mL + a$와 $2mL - a$이고 $e^{2ikmL} = 1$이므로 두 항의 합은
$$
\begin{aligned}
&\frac{1}{4\pi}\Bigl(\frac{e^{ika}}{2mL + a} + \frac{e^{-ika}}{2mL - a}\Bigr) \\
&\quad = \frac{\cos(ka)}{4\pi mL} + O(m^{-2})
\end{aligned}
$$
입니다. $a = s - t$의 것에서 $a = s + t$의 것을 빼거나 더하고 $\cos k(s - t) - \cos k(s + t) = 2\sin(ks)\sin(kt)$, $\cos k(s - t) + \cos k(s + t) = 2\cos(ks)\cos(kt)$를 쓰면 $m$번째 몫은 $\frac{c}{2\pi Lm} + O(m^{-2})$입니다.

## 예시와 반례

:::example[바닥 위의 스피커]
$3$차원에서 점원이 단단한 바닥에서 높이 $h$에 있습니다. (3)에서 $kh\cos\theta = \frac{\pi}{2}$인 방향으로는 먼 곳에서 소리가 나지 않습니다. $340\ \mathrm{Hz}$이고 소리의 속도가 $340\ \mathrm{m/s}$이면 $k = 2\pi\ \mathrm{m^{-1}}$이고, $h = 0.5\ \mathrm{m}$이면 $\cos\theta = \frac{1}{2}$, 곧 수직에서 $60^\circ$인 방향입니다. $h$가 파장의 $4$분의 $1$인 $0.25\ \mathrm{m}$보다 작으면 이런 방향이 없습니다.
:::

:::example[벽에 가까이 붙인 점원]
$kh \to 0$이면 (3)의 유량은 부드러운 벽에서 $0$으로, 단단한 벽에서 $\frac{k}{2\pi}$, 곧 벽이 없을 때의 두 배로 갑니다. 같은 세기의 점원이라도 둘레에 따라 내보내는 에너지가 다릅니다. 부드러운 벽 가까이의 점원은 반대 부호의 거울상과 거의 지워집니다.
:::

:::example[구석]
$3$차원의 영역 $\{x_2 > 0,\ x_3 > 0\}$에서 $x_2 = 0$은 부드럽고 $x_3 = 0$은 단단하다고 합시다. 점원 $y = (y_1, y_2, y_3)$의 반사점은 셋이고 답은
$$
\begin{aligned}
&\Phi_k(x - (y_1, y_2, y_3)) \\
&\ - \Phi_k(x - (y_1, -y_2, y_3)) \\
&\ + \Phi_k(x - (y_1, y_2, -y_3)) \\
&\ - \Phi_k(x - (y_1, -y_2, -y_3))
\end{aligned}
$$
입니다. $x_2 = 0$에서는 첫째와 둘째, 셋째와 넷째가 지워지고, $x_3 = 0$에서는 첫째와 셋째, 둘째와 넷째의 $x_3$ 미분이 지워집니다.
:::

:::counterexample[임피던스 벽에 거울상 하나]
$n = 3$이고 벽 $x_3 = 0$에서 $\partial_3u = -ik\beta u$라 합시다. $\beta \ne 0$은 상수입니다. 어떤 상수 $c$로도 $\Phi_k(x - y) + c\,\Phi_k(x - y^\vee)$가 이 조건을 만족하지 않습니다. 점원의 높이를 $h$, 벽의 점까지의 거리를 $s$라 하면 조건은 모든 $s \ge h$에서
$$
\frac{h}{s}\Bigl(ik - \frac{1}{s}\Bigr)(1 - c) = ik\beta(1 + c)
$$
라는 것입니다. $s \to \infty$로 보내면 $c = -1$이고, 그러면 왼쪽이 $0$이 아니어서 모순입니다. 반사의 세기가 부딪히는 각에 따라 달라지기 때문입니다.
:::

:::counterexample[라플라스 방정식의 급수를 그대로 옮기기]
부드러운 두 판 사이에서 $k = 0$이면 판 사이의 영상의 (1)에 의해 대칭인 부분합이 수렴합니다. 거울상이 둘씩 지워져 항이 빨리 줄기 때문입니다. $k > 0$이면 (5)에서처럼 $kL = \pi$이고 $s \ne t$인 두 점이 모두 판 사이에 있을 때 $c = \sin(ks)\sin(kt) > 0$이므로 발산합니다. 급수가 수렴하지 않는 곳에서는 이 방법으로 답을 적을 수 없습니다.
:::

## 확인 질문

:::check[벽 하나일 때 점원을 벽 위에 놓으면 (1)의 두 함수는 무엇이 되나요?]
$y = y^\vee$이므로 $\mathsf{G}_- = 0$이고 $\mathsf{G}_+ = 2\Phi_k(x - y)$입니다.
:::

:::check[(2)에서 (나)를 빼면 유일성이 어떻게 깨지나요?]
$\sin(kx_3)$은 벽에서 $0$인 해이고 $\cos(kx_3)$은 벽에서 미분이 $0$인 해입니다. 이것을 얼마든지 더할 수 있습니다. 둘 다 벽에 부딪혀 돌아가는 평면파이고 방사하지 않습니다.
:::
