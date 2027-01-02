---
title: 파동의 에너지의 등분배
title_en: Equipartition of Wave Energy
aliases: [에너지의 등분배, 파동방정식의 에너지 등분배, 운동 에너지와 퍼텐셜 에너지의 균형, equipartition of energy for the wave equation, asymptotic equipartition of wave energy]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35B40", "42B10"]
level: grad
summary: 전체 공간의 파동에서 오랜 시간이 지나면 속도의 에너지와 기울기의 에너지가 저마다 전체의 절반에 가까워진다는 것을 리만–르베그 보조정리로 증명한다. 줄에서는 자료가 유계인 구간에만 있으면 유한한 시각부터 정확히 절반이다. 유계인 구간의 정상파에서는 두 몫이 끝없이 오간다.
requires: [wave-equation-in-several-dimensions, fourier-transform-on-rn, integral-on-an-open-set, fourier-representation-of-waves, plancherel-formula-on-rn, spherical-mean-in-rn, polar-coordinates-in-rn, fourier-transform-and-derivatives-on-rn, dalembert-formula]
proof: full
sources:
  - ref: zuazua-exact-controllability-wave-equation
    loc: "2.3절, 식 (2.28) (p.16)"
    checked: original
    note: "출처는 이 식을 에너지의 등분배라 부른다. 그 식은 유계인 영역에서 한 시간 구간에 걸쳐 적분한 두 에너지의 차를 구간의 두 끝의 값으로 적은 것이다. (4)의 시간 평균과 통하는 내용이고, 전체 공간에서 시각이 커질 때의 극한인 (2)와는 다른 진술이다. (1)–(4)의 증명은 이 사이트에서 썼다."
  - ref: jakobsen-introduction-to-pdes
    loc: "10.2.1절 (pp.136–137)"
    checked: original
    note: "양 끝을 묶은 줄에서 운동 에너지와 퍼텐셜 에너지를 정상파마다 더하고, 정상파 하나의 에너지가 시각에 따르지 않는다는 것을 적는다. (4)의 해는 이런 정상파 하나이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $c$는 양의 실수이다. 파동방정식의 해와 초깃값은 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]], 푸리에 변환 $\mathsf{F}$는 [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]], 적분은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이다. 조건 (D)와 $\omega(\xi) = 2\pi c\lVert \xi \rVert$, 에너지 $\mathfrak{E}_u$는 [[fourier-representation-of-waves|파동방정식의 해의 푸리에 표현]]의 것이다.

(1)과 (2)에서 $f, g : \mathbb{R}^n \to \mathbb{R}$의 짝 $(f, g)$는 조건 (D)를 만족하고 $u : \mathbb{R}^n \times \mathbb{R} \to \mathbb{R}$는 초깃값이 $f$, $g$인 파동방정식의 해이다.
$$
\begin{aligned}
\mathcal{K}_u(t) &= \frac{1}{2}\int_{\mathbb{R}^n} \partial_tu(x, t)^2\,dx, \\
\mathcal{P}_u(t) &= \frac{c^2}{2}\int_{\mathbb{R}^n} \lVert \operatorname{grad} u(x, t) \rVert^2\,dx
\end{aligned}
$$
를 차례로 시각 $t$의 **운동 에너지**(kinetic energy)와 **퍼텐셜 에너지**(potential energy)라 한다. $\mathcal{K}_u + \mathcal{P}_u = \mathfrak{E}_u$이고 이 합은 상수이다.

1. (**두 에너지의 차**) 모든 $t$에서
   $$
   \begin{aligned}
   &\mathcal{K}_u(t) - \mathcal{P}_u(t) \\
   &= \frac{1}{2}\int_{\mathbb{R}^n} \bigl(|\mathsf{F}g|^2 - \omega^2|\mathsf{F}f|^2\bigr) \\
   &\qquad\quad \cdot \cos(2\omega t)\,d\xi \\
   &\quad - \int_{\mathbb{R}^n} \omega\operatorname{Re}\bigl(\mathsf{F}f\,\overline{\mathsf{F}g}\bigr) \\
   &\qquad\quad \cdot \sin(2\omega t)\,d\xi
   \end{aligned}
   $$
   이다. 적분 안의 $\omega$, $\mathsf{F}f$, $\mathsf{F}g$는 $\xi$에서의 값이다.
2. (**등분배**) $|t|$가 커질 때 $\mathcal{K}_u(t)$와 $\mathcal{P}_u(t)$는 모두 $\frac{1}{2}\mathfrak{E}_u$로 간다. 곧 모든 양수 $\varepsilon$에 대하여 실수 $T$가 있어, $|t| \ge T$이면 $|\mathcal{K}_u(t) - \frac{1}{2}\mathfrak{E}_u| \le \varepsilon$이고 $|\mathcal{P}_u(t) - \frac{1}{2}\mathfrak{E}_u| \le \varepsilon$이다.
3. (**줄에서는 유한한 시각부터 정확히**) $n = 1$, $R > 0$이고, $f$는 두 번, $g$는 한 번 연속미분가능하며 $|x| > R$인 모든 $x$에서 $f(x) = g(x) = 0$이라 하자. 이때도 $u$, $\mathcal{K}_u$, $\mathcal{P}_u$를 위와 같이 정한다. $c|t| \ge R$인 모든 $t$에서 $\mathcal{K}_u(t) = \mathcal{P}_u(t)$이다.
4. (**유계인 구간에서는 그렇지 않다**) $(0, \pi) \times \mathbb{R}$에서 $u(x, t) = \sin x\cos ct$는 파동방정식의 해이고
   $$
   \begin{aligned}
   &\frac{1}{2}\int_0^\pi (\partial_tu)^2\,dx \\
   &\quad - \frac{c^2}{2}\int_0^\pi (\partial_1u)^2\,dx \\
   &\quad = -\frac{\pi c^2}{4}\cos 2ct
   \end{aligned}
   $$
   이다. 이 값은 $|t|$가 커질 때 $0$으로 가지 않는다. 그러나 길이가 $\frac{\pi}{c}$인 모든 시간 구간에서 이 값의 적분은 $0$이다.
:::

:::english
Let $n$ be a natural number and $c > 0$. Condition (D), $\omega(\xi) = 2\pi c\lVert \xi \rVert$ and the energy $\mathfrak{E}_u$ are as in the entry on the Fourier representation of waves. In (1) and (2) the pair $(f, g)$ satisfies (D) and $u$ is the solution of the wave equation on $\mathbb{R}^n \times \mathbb{R}$ with initial data $f$, $g$. Call $\mathcal{K}_u(t) = \frac12\int \partial_tu(x, t)^2\,dx$ the kinetic energy and $\mathcal{P}_u(t) = \frac{c^2}{2}\int \lVert \operatorname{grad} u(x, t) \rVert^2\,dx$ the potential energy at time $t$. Their sum is the constant $\mathfrak{E}_u$.

1. (**Difference of the two energies**) For every $t$, $\mathcal{K}_u(t) - \mathcal{P}_u(t)$ equals $\frac12\int (|\mathsf{F}g|^2 - \omega^2|\mathsf{F}f|^2)\cos(2\omega t)\,d\xi - \int \omega\operatorname{Re}(\mathsf{F}f\,\overline{\mathsf{F}g})\sin(2\omega t)\,d\xi$.
2. (**Equipartition**) As $|t|$ grows, $\mathcal{K}_u(t)$ and $\mathcal{P}_u(t)$ both tend to $\frac12\mathfrak{E}_u$: for every $\varepsilon > 0$ there is $T$ such that both differ from $\frac12\mathfrak{E}_u$ by at most $\varepsilon$ whenever $|t| \ge T$.
3. (**On the line, exactly from a finite time on**) Let $n = 1$, $R > 0$, let $f$ be twice and $g$ once continuously differentiable with $f(x) = g(x) = 0$ for $|x| > R$, and define $u$, $\mathcal{K}_u$, $\mathcal{P}_u$ as above. Then $\mathcal{K}_u(t) = \mathcal{P}_u(t)$ whenever $c|t| \ge R$.
4. (**Not on a bounded interval**) On $(0, \pi) \times \mathbb{R}$ the function $u(x, t) = \sin x\cos ct$ solves the wave equation, and the difference of its kinetic and potential energies over $(0, \pi)$ is $-\frac{\pi c^2}{4}\cos 2ct$. This does not tend to $0$ as $|t|$ grows, but its integral over every time interval of length $\frac{\pi}{c}$ is $0$.
:::

## 직관

파동의 에너지는 두 군데에 나뉘어 들어 있습니다. 움직이는 빠르기와 늘어난 정도입니다. 줄을 당겼다 놓는 순간에는 모두 늘어난 쪽에 있고, 가만히 있는 줄을 때리는 순간에는 모두 움직이는 쪽에 있습니다. 그러다가 시간이 지나면 어느 쪽에서 시작했든 반반이 됩니다.

줄에서는 까닭이 눈에 보입니다. 자료는 왼쪽으로 가는 모양과 오른쪽으로 가는 모양으로 갈라집니다. 한쪽으로만 가는 파동 $F(x - ct)$에서는 속도가 기울기의 $-c$배이므로 두 에너지가 점마다 같습니다. 반반이 깨질 수 있는 것은 두 모양이 겹쳐 있는 동안뿐이고, 완전히 떨어지면 그 뒤로 내내 반반입니다. 그것이 (3)입니다.

높은 차원에서는 온갖 방향으로 가는 물결이 섞여 있어 그렇게 깨끗이 갈라 말하기 어렵습니다. 대신 주파수 쪽을 봅니다. 물결 하나의 추에서는 두 에너지가 빠르기 $2\omega(\xi)$로 오가고 영원히 반반이 되지 않습니다. 그런데 추마다 빠르기가 조금씩 다릅니다. 오래 지나면 추들의 박자가 흩어져, 모두 더하면 오가는 부분이 서로 지워집니다.

(4)는 이 흩어짐이 일어나지 않는 경우입니다. 양 끝이 묶인 줄에서는 빠르기가 띄엄띄엄 있어서 박자가 흩어지지 않습니다. 추 하나만 떨게 하면 에너지는 끝없이 오갑니다.

정보 이론에도 점근 등분배라는 이름이 있지만, 그것은 확률이 거의 고르게 나뉜다는 다른 정리입니다.

## 증명

:::idea
(1)은 추 하나의 계산을 플랑셰렐 공식으로 모은 것입니다. (2)에서는 극좌표로 반지름 $\rho = \lVert \xi \rVert$만 남기면 적분이 한 변수 함수의 푸리에 변환의 $2ct$에서의 값이 되고, 그것은 $|t|$가 커지면 $0$으로 갑니다.
:::

:::hint
반지름의 함수는 $[0, \infty)$에서만 정해져 있습니다. 코사인과 곱해진 것은 짝함수로, 사인과 곱해진 것은 홀함수로 실수 전체에 이으면 한 변수의 푸리에 변환이 됩니다. 홀함수로 이을 때 $0$에서 끊어지지 않는지 확인하세요.
:::

:::hint
(3)은 $\partial_tu$와 $\partial_1u$를 달랑베르 공식으로 적고 제곱의 차를 인수분해하면 됩니다.
:::

:::proof
$A = \mathsf{F}f$, $B = \mathsf{F}g$로 쓴다.

**(1).** 푸리에 표현의 (2)에 의해 $\partial_tu(\cdot, t)$와 $u(\cdot, t)$의 변환은 $\partial_t\hat{u}(\cdot, t)$와 $\hat{u}(\cdot, t)$이고, 이 함수들과 $\partial_ju(\cdot, t)$는 연속이고 유계이며 절대적분가능하다. [[plancherel-formula-on-rn|ℝⁿ 의 플랑셰렐 공식]]의 (1)과 (3)에 의해
$$
\begin{aligned}
&\mathcal{K}_u(t) - \mathcal{P}_u(t) \\
&\ = \frac{1}{2}\int_{\mathbb{R}^n} \bigl(|\partial_t\hat{u}|^2 - \omega^2|\hat{u}|^2\bigr)\,d\xi
\end{aligned}
$$
이다. $k = \cos(\omega t)$, $s = \sin(\omega t)$로 쓰면 $\partial_t\hat{u} = -\omega As + Bk$, $\omega\hat{u} = \omega Ak + Bs$이므로
$$
\begin{aligned}
&|\partial_t\hat{u}|^2 - \omega^2|\hat{u}|^2 \\
&\ = (k^2 - s^2)(|B|^2 - \omega^2|A|^2) \\
&\quad - 4ks\,\omega\operatorname{Re}(A\overline{B})
\end{aligned}
$$
이다. $k^2 - s^2 = \cos(2\omega t)$, $2ks = \sin(2\omega t)$이다. 플랑셰렐 공식의 (1)과 (3)에 의해 $|B|^2$과 $\omega^2|A|^2$은 절대적분가능하고 $2\omega|A\overline{B}| \le \omega^2|A|^2 + |B|^2$이므로 적분을 나누어도 된다.

**(2).** $\Phi_1 = |B|^2 - \omega^2|A|^2$, $\Phi_2 = \omega\operatorname{Re}(A\overline{B})$로 두자. 둘은 연속이고 절대적분가능하다. $i = 1, 2$와 $\rho \ge 0$에 대하여 $\Phi_i$의 원점 둘레의 구면 평균을 $M_i(\rho)$라 하고 $h_i(\rho) = n\kappa_n\rho^{n-1}M_i(\rho)$로 두자($n = 1$이면 $\rho^{n-1} = 1$이다). [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (5)의 (iv)에 의해 $h_i$는 $[0, \infty)$에서 연속이고, [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (1)에 의해 $(0, \infty)$에서 절대적분가능하다.

구면 $\lVert \xi \rVert = \rho$에서 $2\omega(\xi)t = 4\pi c\rho t$는 일정하므로 $\cos(2\omega t)\Phi_1$의 구면 평균은 $\cos(4\pi c\rho t)M_1(\rho)$이고 사인도 같다. 한 점을 빼도 적분은 같으므로 극좌표 적분의 (1)에 의해
$$
\begin{aligned}
&\mathcal{K}_u(t) - \mathcal{P}_u(t) \\
&\ = \frac{1}{2}\int_0^\infty h_1(\rho)\cos(4\pi c\rho t)\,d\rho \\
&\quad - \int_0^\infty h_2(\rho)\sin(4\pi c\rho t)\,d\rho
\end{aligned}
$$
이다. 실수 $\rho$에 대하여 $H_1(\rho) = h_1(|\rho|)$로, $\rho \ge 0$이면 $H_2(\rho) = h_2(\rho)$, $\rho < 0$이면 $H_2(\rho) = -h_2(-\rho)$로 정한다. $\omega(0) = 0$이어서 $\Phi_2(0) = 0$이고 $h_2(0) = 0$이므로 $H_1$과 $H_2$는 $\mathbb{R}$에서 연속이고 절대적분가능하다. $H_1$은 짝함수, $H_2$는 홀함수이므로 차원이 $1$인 푸리에 변환에서
$$
\begin{aligned}
&\mathsf{F}H_1(2ct) \\
&\quad = 2\int_0^\infty h_1(\rho)\cos(4\pi c\rho t)\,d\rho, \\
&\mathsf{F}H_2(2ct) \\
&\quad = -2i\int_0^\infty h_2(\rho)\sin(4\pi c\rho t)\,d\rho
\end{aligned}
$$
이다. [[fourier-transform-and-derivatives-on-rn|ℝⁿ 의 푸리에 변환과 미분]]의 (5)에 의해 둘 다 $|t|$가 커질 때 $0$으로 간다. 따라서 $\mathcal{K}_u - \mathcal{P}_u$도 그렇다. $\mathcal{K}_u + \mathcal{P}_u = \mathfrak{E}_u$가 상수이므로 $\mathcal{K}_u = \frac{1}{2}(\mathfrak{E}_u + (\mathcal{K}_u - \mathcal{P}_u))$와 $\mathcal{P}_u = \frac{1}{2}(\mathfrak{E}_u - (\mathcal{K}_u - \mathcal{P}_u))$에서 결론이 나온다.

**(3).** $u$는 $f$, $g$의 달랑베르 식이다. $p = \frac{1}{2}(f' + \frac{g}{c})$, $q = \frac{1}{2}(f' - \frac{g}{c})$로 두면 [[dalembert-formula|달랑베르 공식]]의 (1)의 (ii)는
$$
\begin{aligned}
\partial_1u(x, t) &= p(x + ct) + q(x - ct), \\
\partial_tu(x, t) &= c\,p(x + ct) - c\,q(x - ct)
\end{aligned}
$$
라는 것이다. $f$와 $g$가 $[-R, R]$ 밖에서 $0$이고 $f'$, $g$가 연속이므로 $|y| \ge R$이면 $p(y) = q(y) = 0$이다. 따라서 $t$마다 $\partial_1u$와 $\partial_tu$는 유계인 구간 밖에서 $0$이고 $\mathcal{K}_u(t)$, $\mathcal{P}_u(t)$가 정해지며
$$
\begin{aligned}
&\mathcal{K}_u(t) - \mathcal{P}_u(t) \\
&\ = -2c^2\int_{-\infty}^{\infty} p(x + ct)\,q(x - ct)\,dx
\end{aligned}
$$
이다. 적분 안의 값이 $0$이 아니면 $|x + ct| < R$이고 $|x - ct| < R$이므로 $2c|t| < 2R$이다. $c|t| \ge R$이면 그런 $x$가 없다.

**(4).** 해라는 것은 바로 확인된다. $\partial_tu = -c\sin x\sin ct$, $\partial_1u = \cos x\cos ct$이고 $\int_0^\pi \sin^2x\,dx = \int_0^\pi \cos^2x\,dx = \frac{\pi}{2}$이므로 차는 $\frac{\pi c^2}{4}(\sin^2ct - \cos^2ct)$이다. $t$가 $\frac{\pi}{c}$의 정수배이면 이 값은 $-\frac{\pi c^2}{4}$이므로 $0$으로 가지 않는다. $\cos 2ct$의 주기는 $\frac{\pi}{c}$이고 한 주기의 적분은 $0$이다.
:::

## 예시와 반례

:::example[줄을 뜯은 뒤의 에너지]
$n = 1$, $g = 0$이고 $f$가 $[-R, R]$ 밖에서 $0$이라 합시다. 처음에는 $\mathcal{K}_u(0) = 0$이고 에너지가 모두 늘어난 쪽에 있습니다. 시각 $\frac{R}{c}$부터는 크기가 절반인 같은 모양 둘이 반대쪽으로 가고, 모양마다 운동 에너지와 퍼텐셜 에너지가 $\frac{1}{8}c^2\int f'^2$씩입니다. 모두 더하면 $\frac{1}{2}c^2\int f'^2$이고 반반입니다.
:::

:::example[종 모양의 압력이 퍼질 때]
$n = 3$, $c = 1$, $f(x) = e^{-\pi\lVert x \rVert^2}$, $g = 0$이라 합시다. (1)과 극좌표로 계산하면
$$
\begin{aligned}
&\mathcal{K}_u(t) - \mathcal{P}_u(t) \\
&\ = -8\pi^3\int_0^\infty \rho^4e^{-2\pi\rho^2}\cos(4\pi\rho t)\,d\rho
\end{aligned}
$$
입니다. 적분을 구하면
$$
-\frac{3\pi}{4\sqrt{2}}\Bigl(1 - 8\pi t^2 + \frac{16\pi^2t^4}{3}\Bigr)e^{-2\pi t^2}
$$
입니다. $t = 0$에서는 $-\mathfrak{E}_u$이고, $t$가 커지면 어떤 거듭제곱보다도 빨리 작아집니다. 정확히 $0$인 시각은 괄호 안이 $0$이 되는 몇 개뿐이고, 줄에서처럼 어느 시각부터 내내 $0$인 것은 아닙니다. 이 자료는 공 밖에서도 $0$이 아닙니다.
:::

:::counterexample[에너지의 한 점에서의 밀도는 반반이 아닐 수 있다]
$n = 3$에서 위의 해의 원점을 봅시다. 해가 반지름만의 함수이므로 모든 $t$에서 $\operatorname{grad} u(0, t) = 0$입니다. 그러나 $\partial_tu(0, t)$는 $0$이 아닌 시각이 많습니다. 그런 시각에 원점에서의 밀도는 모두 운동 쪽입니다. 등분배는 공간 전체에서 더한 값에 대한 말입니다.
:::

:::counterexample[질량 항이 있으면 낮은 주파수에서 반반의 뜻이 달라진다]
$\partial_t\partial_tu = c^2\operatorname{lap} u - m^2u$, $m > 0$에서는 보존되는 에너지가 셋으로 나뉩니다. 물결 하나의 추가 떨 때 시간 평균이 운동 에너지와 같은 것은 퍼텐셜 에너지에 $\frac{1}{2}m^2u^2$의 적분을 더한 것입니다. 기울기만의 몫은 그보다 작고, 긴 물결일수록 더 작습니다.
:::

## 확인 질문

:::check[$n = 1$이고 $u(x, t) = F(x - ct)$이며 $F$가 어떤 구간 밖에서 $0$이면 반반이 되는 데 얼마나 걸립니까?]
걸리지 않습니다. $\partial_tu = -c\,\partial_1u$이므로 모든 시각에 점마다 밀도가 같습니다. (3)은 늦어도 언제부터 같은지를 말할 뿐입니다.
:::

:::check[(2)의 증명에서 차원이 $1$인 경우에 $h_1$은 무엇입니까?]
$n\kappa_n = 2$이고 구면 평균은 두 점 $\pm\rho$에서의 값의 평균이므로 $h_1(\rho) = \Phi_1(\rho) + \Phi_1(-\rho)$입니다. 초깃값이 실수값이면 $\Phi_1$이 짝함수여서 $2\Phi_1(\rho)$입니다.
:::
