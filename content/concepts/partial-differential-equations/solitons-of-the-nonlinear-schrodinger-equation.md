---
title: 비선형 슈뢰딩거 방정식의 솔리톤
title_en: Solitons of the Nonlinear Schrödinger Equation
aliases: [솔리톤, 밝은 솔리톤, 어두운 솔리톤, 비선형 슈뢰딩거 방정식의 정상파, soliton, bright soliton, dark soliton, standing wave, ground state]
kind: theorem
field: partial-differential-equations
msc: ["35Q55", "35C08", "35Q51"]
level: grad
summary: 1차원의 모이는 쪽 비선형 슈뢰딩거 방정식에는 모양이 변하지 않는 해가 있다. 위상만 도는 정상파를 모두 찾고, 갈릴레이 변환으로 움직이게 하고, 질량과 운동량과 에너지를 계산한다. 흩어지는 쪽에는 제곱적분가능한 정상파가 없다.
requires: [local-existence-for-the-nonlinear-schrodinger-equation, conservation-laws-of-the-nonlinear-schrodinger-equation, sharp-sextic-gagliardo-nirenberg-inequality, sobolev-spaces-on-rn-by-fourier, hyperbolic-tangent-and-inverses, extreme-value-theorem, derivative-and-monotonicity, gronwall-inequality, free-schrodinger-propagator]
proof: full
sources:
  - ref: holmer-roudenko-blow-up-cubic-nls
    loc: "1절, p.2; 2절, p.8–9"
    checked: original
    note: "출처는 ℝᴺ 에서 위상이 도는 해 e^{iλt}Q(αx)와 바닥상태의 방정식을 적는다. 바닥상태는 L² 노름이 가장 작은 양의 해이다. 바닥상태의 미분과 거듭제곱의 적분을 질량으로 적은 (Q.1), (Q.2)(p.9)는 (4)의 앞의 두 식과 같은 종류의 식이다. 1차원에서 정상파를 모두 찾는 (1)과 (2)–(5)의 계산은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n = 1$, $\sigma$는 자연수이고 $\operatorname{sech}x = \dfrac{1}{\cosh x}$이다. 비선형 슈뢰딩거 방정식
$$
i\partial_tu = -\frac12\partial_x^2u + \kappa|u|^{2\sigma}u
$$
와 $\mathbf{H}^s$-해는 [[local-existence-for-the-nonlinear-schrodinger-equation|비선형 슈뢰딩거 방정식의 짧은 시각의 해]]의 것이고, 에너지 $\mathcal{E}$와 운동량 $\mathsf{P} = \mathsf{P}_1$은 [[conservation-laws-of-the-nonlinear-schrodinger-equation|비선형 슈뢰딩거 방정식의 보존 법칙]]의 것이다. $\omega$가 실수이고 $0 \ne Q \in \mathbf{H}^1(\mathbb{R}; \mathbb{C})$일 때, $u(t) = e^{i\omega t}Q$가 $\mathbb{R}$에서의 $\mathbf{H}^1$-해이면 $u$를 **정상파**(standing wave)라 한다.

다음이 성립한다.

1. (**정상파를 모두 찾기**) $\kappa = -1$이라 하자. $e^{i\omega t}Q$가 정상파인 것은 정확히 $\omega > 0$이고, 실수 $\theta$, $x_0$이 있어 $Q$의 함수가
   $$
   \begin{aligned}
   &q(x) = e^{i\theta}\bigl((\sigma + 1)\omega\bigr)^{1/(2\sigma)} \\
   &\ \cdot \bigl(\operatorname{sech}(\sigma\sqrt{2\omega}(x - x_0))\bigr)^{1/\sigma}
   \end{aligned}
   $$
   일 때이다.
2. (**움직이는 솔리톤**) $\kappa = -1$, $\sigma = 1$이고 $a > 0$, $v, x_0 \in \mathbb{R}$이면
   $$
   \begin{aligned}
   u(x, t) &= a\operatorname{sech}\bigl(a(x - vt - x_0)\bigr) \\
   &\quad \cdot e^{i(vx + (a^2 - v^2)t/2)}
   \end{aligned}
   $$
   는 모든 $s > \frac12$에서 $\mathbf{H}^s$-해를 주고
   $$
   \begin{gathered}
   \lVert u(t) \rVert^2 = 2a, \quad \mathsf{P}(u(t)) = 2av, \\
   \mathcal{E}(u(t)) = av^2 - \frac{a^3}{3}
   \end{gathered}
   $$
   이다. 이것을 세제곱 방정식의 **솔리톤**(soliton)이라 한다.
3. (**흩어지는 쪽**) $\kappa \ge 0$이면 정상파가 없다. $\kappa = 1$, $\sigma = 1$이고 $a > 0$이면 $u(x, t) = a\tanh(ax)\,e^{-ia^2t}$는 $\mathbb{R}^2$의 모든 점에서 방정식을 만족하지만, $x$의 함수로서 $\mathcal{R}^2(\mathbb{R}; \mathbb{C})$에 들지 않는다.
4. (**정상파의 적분**) $\kappa = -1$이고 $e^{i\omega t}Q$가 정상파이면, $M = \lVert Q \rVert^2$과 $Q$의 함수 $q$에 대하여
   $$
   \begin{gathered}
   \lVert \mathsf{D}Q \rVert^2 = \frac{2\sigma\omega M}{\sigma + 2}, \\
   \int_{\mathbb{R}}|q|^{2\sigma+2} = \frac{2(\sigma + 1)\omega M}{\sigma + 2}, \\
   \mathcal{E}(Q) = \frac{\sigma - 2}{\sigma + 2}\,\omega M
   \end{gathered}
   $$
   이다. $\sigma = 2$이면 모든 $\omega > 0$에서 $M^2 = \dfrac{3\pi^2}{8}$이고 $\mathcal{E}(Q) = 0$이다.
5. (**다른 계수**) $\kappa < 0$일 때, $e^{i\omega t}Q$가 $\kappa$의 방정식의 정상파인 것은 정확히 $|\kappa|^{1/(2\sigma)}e^{i\omega t}Q$가 $-1$의 방정식의 정상파일 때이다.
:::

:::english
Let $n = 1$, $\sigma$ a natural number and $\operatorname{sech} = 1/\cosh$. The equation $i\partial_tu = -\frac12\partial_x^2u + \kappa|u|^{2\sigma}u$ and $\mathbf{H}^s$-solutions are as in the entry on local existence, the energy $\mathcal{E}$ and the momentum $\mathsf{P} = \mathsf{P}_1$ as in the entry on conservation laws. For $\omega$ real and $0 \ne Q \in \mathbf{H}^1(\mathbb{R}; \mathbb{C})$, if $u(t) = e^{i\omega t}Q$ is an $\mathbf{H}^1$-solution on $\mathbb{R}$, we call $u$ a **standing wave**.

1. (**All standing waves**) Let $\kappa = -1$. $e^{i\omega t}Q$ is a standing wave if and only if $\omega > 0$ and there are real $\theta$, $x_0$ such that the function of $Q$ is $q(x) = e^{i\theta}((\sigma + 1)\omega)^{1/(2\sigma)}\bigl(\operatorname{sech}(\sigma\sqrt{2\omega}(x - x_0))\bigr)^{1/\sigma}$.
2. (**Moving solitons**) If $\kappa = -1$, $\sigma = 1$, $a > 0$ and $v, x_0 \in \mathbb{R}$, then $u(x, t) = a\operatorname{sech}(a(x - vt - x_0))e^{i(vx + (a^2 - v^2)t/2)}$ gives an $\mathbf{H}^s$-solution for every $s > \frac12$, with $\lVert u(t) \rVert^2 = 2a$, $\mathsf{P}(u(t)) = 2av$ and $\mathcal{E}(u(t)) = av^2 - \frac{a^3}{3}$. It is called a **soliton** of the cubic equation.
3. (**The defocusing side**) If $\kappa \ge 0$ there are no standing waves. If $\kappa = 1$, $\sigma = 1$ and $a > 0$, then $u(x, t) = a\tanh(ax)e^{-ia^2t}$ satisfies the equation at every point of $\mathbb{R}^2$, but as a function of $x$ it is not in $\mathcal{R}^2(\mathbb{R}; \mathbb{C})$.
4. (**Integrals of standing waves**) If $\kappa = -1$ and $e^{i\omega t}Q$ is a standing wave, then with $M = \lVert Q \rVert^2$ and $q$ the function of $Q$: $\lVert \mathsf{D}Q \rVert^2 = \frac{2\sigma\omega M}{\sigma + 2}$, $\int|q|^{2\sigma+2} = \frac{2(\sigma + 1)\omega M}{\sigma + 2}$ and $\mathcal{E}(Q) = \frac{\sigma - 2}{\sigma + 2}\omega M$. If $\sigma = 2$, then $M^2 = \frac{3\pi^2}{8}$ and $\mathcal{E}(Q) = 0$ for every $\omega > 0$.
5. (**Other coefficients**) Let $\kappa < 0$. $e^{i\omega t}Q$ is a standing wave of the equation with $\kappa$ if and only if $|\kappa|^{1/(2\sigma)}e^{i\omega t}Q$ is a standing wave of the equation with $-1$.
:::

## 직관

자유로운 파동묶음은 퍼집니다. 모이는 쪽의 비선형항은 파동이 센 곳에 우물을 파서 퍼지는 것을 막습니다. 두 힘이 정확히 비기면 모양이 그대로인 해가 생깁니다. 파동이 스스로 판 우물에 스스로 붙잡힌 속박 상태라고 보면 됩니다. 실제로 $\sigma = 1$의 정상파가 만드는 퍼텐셜은 $-a^2(\operatorname{sech}(ax))^2$이고, 이 우물의 속박 상태가 바로 $\operatorname{sech}(ax)$입니다.

높이와 폭은 따로 고를 수 없습니다. 세제곱 방정식에서 높이가 $a$이면 폭은 $\frac1a$쯤입니다. 높을수록 좁고, 위상은 더 빨리 돕니다. 빠르기 $v$는 높이와 상관없이 고를 수 있습니다. 갈릴레이 변환이 정지한 해를 그대로 움직이게 해 주기 때문입니다. 물결의 솔리톤에서 높은 것이 더 빠른 것과 다릅니다.

정상파를 찾는 일은 상미분방정식을 푸는 일입니다. 실수인 $q$가 $q'' = 2\omega q - 2q^{2\sigma+1}$을 만족하면, 이것은 퍼텐셜이 $-\omega q^2 + \frac{1}{\sigma+1}q^{2\sigma+2}$인 골짜기를 구르는 공의 운동방정식입니다. 먼 곳에서 $0$으로 가야 하므로 공은 꼭대기 $q = 0$을 영원히 오래전에 떠나 반대편 비탈에서 한 번 돌아선 뒤 영원히 오랜 뒤에 꼭대기로 돌아옵니다. 그런 길은 시작하는 시각을 빼면 하나뿐입니다.

흩어지는 쪽에서는 비선형항도 퍼지는 것을 거들므로 갇힌 정상파가 없습니다. 그 대신 고른 바탕에 움푹 팬 자리가 모양을 지키는 해가 있습니다. (3)의 $\tanh$가 그것이고 어두운 솔리톤이라 부릅니다. 먼 곳에서 $0$으로 가지 않으므로 이 단원의 $\mathbf{H}^s$-해는 아닙니다.

## 증명

:::idea
$q'$을 곱해 한 번 적분하면 $|q'|^2 = 2\omega|q|^2 - \frac{2}{\sigma+1}|q|^{2\sigma+2}$을 얻는다. $|q|$의 최댓값에서 이 식을 읽으면 $\omega$의 부호와 높이가 나오고, 나머지는 상미분방정식의 유일성이 정한다.
:::

:::hint
$\operatorname{Im}(\overline{q}q')$은 상수이고 먼 곳에서 $0$으로 간다. 그래서 $q$의 위상은 변하지 않는다.
:::

:::hint
(4)에서는 $|q'|^2$의 식을 적분한 것과, $q''$의 식에 $\overline{q}$를 곱해 적분한 것을 연립한다.
:::

:::proof
**준비.** $\kappa$는 실수이고 $e^{i\omega t}Q$가 정상파이며 $q$가 $Q$의 함수라 하자. [[local-existence-for-the-nonlinear-schrodinger-equation|짧은 시각의 해]]의 (5)의 (i)에 넣으면, $\mathbf{H}^1$-해라는 것은 모든 $\varphi \in C_c^\infty(\mathbb{R}; \mathbb{C})$에서
$$
\begin{gathered}
\langle Q, J\varphi'' \rangle = \langle G, J\varphi \rangle, \\
G = 2\omega Q + 2\mathsf{N}(Q)
\end{gathered}
$$
라는 것과 같다. $\langle Q, J\varphi'' \rangle = -\langle \mathsf{D}Q, J\varphi' \rangle$이므로 이것은 $\mathsf{D}Q$의 약한 도함수가 $G$라는 말이다. $G \in \mathbf{H}^1$이므로 $\mathsf{D}Q \in \mathbf{H}^2$, $Q \in \mathbf{H}^3$이다([[sobolev-spaces-on-rn-by-fourier|푸리에 변환으로 적는 소볼레프 공간]]의 (2)). $3 > 2 + \frac12$이므로 같은 항목의 (4)의 (ii), (iii)에 의해 $q$는 두 번 연속미분가능하고 $q$, $q'$은 $|x| \to \infty$일 때 $0$으로 가며
$$
q'' = 2\omega q + 2\kappa|q|^{2\sigma}q \quad (*)
$$
이다. 거꾸로 $q$, $q'$, $q''$이 $\mathcal{R}^2(\mathbb{R}; \mathbb{C})$의 연속함수이고 $(*)$를 만족하면 $e^{i\omega t}Jq$는 정상파이다($q \ne 0$).

$(\overline{q}q')' = |q'|^2 + \overline{q}q''$의 허수부는 $0$이므로 $\operatorname{Im}(\overline{q}q')$은 상수이고, 먼 곳에서 $0$으로 가므로 $0$이다. 또 $(|q'|^2)' = 2\operatorname{Re}(\overline{q'}q'')$이고 $(|q|^2)' = 2\operatorname{Re}(\overline{q}q')$이므로
$$
|q'|^2 - 2\omega|q|^2 - \frac{2\kappa}{\sigma + 1}|q|^{2\sigma+2}
$$
의 도함수는 $0$이다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)). 먼 곳에서 $0$으로 가므로
$$
|q'|^2 = 2\omega|q|^2 + \frac{2\kappa}{\sigma + 1}|q|^{2\sigma+2} \quad (**)
$$
이다. $|q|$는 먼 곳에서 $0$으로 가는 영 아닌 연속함수이므로 [[extreme-value-theorem|최댓값]] $B > 0$을 어떤 점 $x_0$에서 갖는다. 거기서 $\operatorname{Re}(\overline{q}q') = 0$이고 허수부도 $0$이므로 $q'(x_0) = 0$이다. $(**)$에서
$$
\omega = -\frac{\kappa B^{2\sigma}}{\sigma + 1} \quad (***)
$$
이다.

**(3).** $\kappa \ge 0$이고 정상파가 있다고 하자. $(***)$를 $(**)$에 넣으면
$$
|q'|^2 = \frac{2\kappa}{\sigma + 1}|q|^2\bigl(|q|^{2\sigma} - B^{2\sigma}\bigr) \le 0
$$
이므로 $q' = 0$이고 $q$는 상수이다. 먼 곳에서 $0$으로 가므로 $q = 0$이 되어 모순이다. $g(x) = a\tanh(ax)$이면 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트]]의 (3)에 의해 $g' = a^2 - g^2$, $g'' = -2gg' = 2g^3 - 2a^2g$이다. 그래서 $-\frac12g'' + g^3 = a^2g$이고, 이것이 $ge^{-ia^2t}$가 방정식을 만족한다는 말이다. $|g(x)| \to a$이므로 $|g|^2$의 적분은 유한하지 않다.

**(1).** $\kappa = -1$이라 하자. $B_\omega = ((\sigma + 1)\omega)^{1/(2\sigma)}$, $b = \sigma\sqrt{2\omega}$로 쓰고 $\omega > 0$에서
$$
p(x) = B_\omega(\operatorname{sech}bx)^{1/\sigma}
$$
로 둔다. $p' = -\frac b\sigma\tanh(bx)\,p$이고, $(\tanh x)^2 = 1 - (\operatorname{sech}x)^2$, $\tanh'(x) = (\operatorname{sech}x)^2$이므로([[hyperbolic-tangent-and-inverses|쌍곡탄젠트]]의 (3))
$$
\begin{aligned}
p'' &= \frac{b^2}{\sigma^2}(\tanh bx)^2p \\
&\quad - \frac{b^2}{\sigma}(\operatorname{sech}bx)^2p \\
&= 2\omega p \\
&\quad - 2\omega(\sigma + 1)(\operatorname{sech}bx)^2p \\
&= 2\omega p - 2p^{2\sigma+1}
\end{aligned}
$$
이다. $p$, $p'$, $p''$은 $e^{-\sqrt{2\omega}|x|}$의 상수배로 눌리므로 준비의 거꾸로 부분에 의해 $e^{i\omega t}Jp$는 정상파이다. 평행이동하고 $e^{i\theta}$를 곱해도 그렇다.

거꾸로 정상파가 있다고 하자. $(***)$에 의해 $\omega > 0$이고 $B = B_\omega$이다. $q(x_0) = e^{i\theta}B$인 $\theta$를 잡고 $r(x) = e^{-i\theta}q(x + x_0) - p(x)$라 하자. $e^{-i\theta}q(x + x_0)$과 $p$는 모두 $(*)$를 만족하고 $x = 0$에서 값이 $B$, 도함수가 $0$이므로 $r(0) = r'(0) = 0$이다. 두 함수는 유계이므로 $|r''| \le L|r|$인 $L \ge 1$이 있고, $\psi = |r|^2 + |r'|^2$은 $|\psi'| \le 2|r||r'|(1 + L) \le 2L\psi$를 만족한다. $\psi(0) = 0$이므로 [[gronwall-inequality|그론월 부등식]]의 (3)에 의해 $\psi = 0$이고 $q(x) = e^{i\theta}p(x - x_0)$이다.

**(4).** $K = \lVert \mathsf{D}Q \rVert^2$, $S = \int|q|^{2\sigma+2}$으로 쓴다. $(**)$를 적분하고, $(*)$에 $\overline{q}$를 곱해 적분하면($\int q''\overline{q} = -K$)
$$
\begin{aligned}
K &= 2\omega M - \frac{2}{\sigma + 1}S, \\
-K &= 2\omega M - 2S
\end{aligned}
$$
이다. 더하면 $S = \frac{2(\sigma+1)\omega M}{\sigma+2}$이고, $K = 2S - 2\omega M$, $\mathcal{E}(Q) = \frac12K - \frac{1}{\sigma+1}S$에서 나머지를 얻는다. $\sigma = 2$이면 (1)에서 $|q|^2 = \sqrt{3\omega}\operatorname{sech}(2\sqrt{2\omega}(x - x_0))$이고 $\int\operatorname{sech} = \pi$이므로([[sharp-sextic-gagliardo-nirenberg-inequality|여섯제곱 가글리아르도–니런버그 부등식]]의 (2)의 등호에서도 나온다) $M = \frac{\sqrt{3\omega}}{2\sqrt{2\omega}}\pi = \frac{\sqrt3\,\pi}{2\sqrt2}$이다.

**(2).** (1)에서 $\sigma = 1$, $\omega = \frac{a^2}{2}$로 두면 $a\operatorname{sech}(a(x - x_0))e^{ia^2t/2}$가 해이다. 여기에 $q = v$인 갈릴레이 변환([[local-existence-for-the-nonlinear-schrodinger-equation|짧은 시각의 해]]의 (6)의 (iii))을 쓰면 진술의 $u$가 된다. 처음값의 모든 도함수가 $\mathcal{R}^2(\mathbb{R}; \mathbb{C})$에 들므로 같은 항목의 (4)에 의해 모든 $s > \frac12$에서 $\mathbf{H}^s$-해이다. $\tanh'(x) = (\operatorname{sech}x)^2$이므로 $\lVert u(t) \rVert^2 = a^2\int(\operatorname{sech}ax)^2dx = 2a$이다. $v = 0$이면 함수에 절댓값 $1$인 상수를 곱해 실수로 만들 수 있으므로 $\mathsf{P} = 0$이고, (4)에 의해 $\mathcal{E} = -\frac13\cdot\frac{a^2}{2}\cdot2a = -\frac{a^3}{3}$이다. 일반적인 $v$에서 $\mathsf{D}u$는 정지한 해의 도함수에 그 해의 $iv$배를 더한 것을 옮기고 위상을 곱한 것이므로 $\mathsf{P} = 2a\cdot v$이고 $\mathcal{E} = -\frac{a^3}{3} + \frac12\cdot2a\cdot v^2$이다(섞인 항은 $v\mathsf{P} = 0$이다).

**(5).** [[local-existence-for-the-nonlinear-schrodinger-equation|짧은 시각의 해]]의 (6)의 (iv)를 $\alpha = |\kappa|^{1/(2\sigma)}$과 그 역수에 쓴다.
:::

## 예시와 반례

:::example[비선형항을 끄면 얼마나 퍼지는가]
같은 처음값 $\operatorname{sech}x$를 두 방정식에 넣어 봅시다. $\kappa = -1$, $\sigma = 1$이면 $|u|$의 최댓값은 언제나 $1$입니다. $\kappa = 0$이면 [[free-schrodinger-propagator|자유 전파핵]]의 (3)에 의해
$$
|u(x, t)| \le \frac{1}{\sqrt{2\pi|t|}}\int\operatorname{sech} = \sqrt{\frac{\pi}{2|t|}}
$$
입니다. $t = 10$이면 오른쪽이 약 $0.396$이고, 직접 계산한 최댓값은 약 $0.387$입니다.
:::

:::example[거듭제곱에 따라 달라지는 질량]
$\kappa = -1$인 정상파의 질량은 $\omega^{1/\sigma - 1/2}$에 비례합니다. $\sigma = 1$이면 위상이 빨리 도는 높은 솔리톤이 더 무겁습니다. $\sigma = 2$이면 높이와 상관없이 질량이 같고, $\sigma \ge 3$이면 높을수록 가볍습니다. 에너지의 부호도 $\sigma = 1$에서 음수, $\sigma = 2$에서 $0$, $\sigma \ge 3$에서 양수입니다. $\sigma = 2$의 질량은 [[sharp-sextic-gagliardo-nirenberg-inequality|여섯제곱 가글리아르도–니런버그 부등식]]의 (3)에서 에너지가 아래로 눌리는 문턱과 같은 값입니다. 정상파의 모양이 그 부등식에서 등호가 되는 함수이기 때문입니다.
:::

:::counterexample[솔리톤을 두 배로 키우면 솔리톤이 아니다]
$\kappa = -1$, $\sigma = 1$에서 처음값이 $2\operatorname{sech}x$인 해는 정상파가 아닙니다. 높이가 $2$인 정상파의 처음값은 $2\operatorname{sech}2x$의 꼴이어야 하기 때문입니다. 비선형 방정식에서는 해에 수를 곱한 것이 해가 아닙니다.
:::

:::counterexample[높이와 폭이 맞아도 위상이 틀리면 안 된다]
처음값 $\operatorname{sech}x\,e^{ix^2}$은 크기가 솔리톤과 같지만 정상파의 처음값이 아닙니다. (1)에 따르면 정상파의 위상은 $x$에 따라 변하지 않아야 합니다. $x$의 일차인 위상 $e^{ivx}$는 빠르기를 줄 뿐이지만, 이차인 위상은 자리마다 다른 빠르기를 주어 모양을 바꿉니다.
:::

여기서는 솔리톤이 해라는 것만 보였습니다. 처음값을 조금 바꾸었을 때 솔리톤 가까이에 머무는지, 곧 안정한지는 이 강의에서 증명하지 않습니다. 세제곱 방정식의 솔리톤 여럿이 부딪힌 뒤 제 모양을 되찾는 것도 여기서 다루지 않습니다.

## 확인 질문

:::check[$\kappa = -4$, $\sigma = 1$일 때 높이가 $1$인 정상파의 함수는?]
(5)에 의해 $2u$가 $\kappa = -1$의 정상파이므로 높이가 $2$인 것입니다. $a = 2$이므로 $2u = 2\operatorname{sech}(2x)e^{2it}$, 곧 $u = \operatorname{sech}(2x)e^{2it}$입니다. 비선형항이 네 배로 세면 같은 높이에서 폭이 절반이 됩니다.
:::

:::check[질량이 $1$이고 운동량이 $3$인 세제곱 방정식($\kappa = -1$)의 솔리톤의 빠르기와 에너지는?]
$2a = 1$이므로 $a = \frac12$이고, $2av = 3$이므로 $v = 3$입니다. 에너지는 $\frac92 - \frac{1}{24} = \frac{107}{24}$입니다.
:::
