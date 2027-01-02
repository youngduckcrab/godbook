---
title: 파동묶음 하나를 여러 방법으로 풀기
title_en: One Wave Packet by Several Methods
aliases: [가우스 파동묶음의 여러 풀이, 조화진동자의 파동묶음, 슈뢰딩거 방정식의 풀이 비교, Gaussian wave packet in a harmonic oscillator, comparison of methods for the Schrödinger equation]
kind: proposition
field: partial-differential-equations
msc: ["35Q41", "81Q05", "65M12"]
level: grad
summary: "가우스 함수로 시작한 상태가 이차식인 퍼텐셜에서 어떻게 움직이는지를 여러 방법으로 푼다. 가우스 꼴을 가정한 상미분방정식, 렌즈 변환, 전파핵, 에르미트 함수의 급수, 평균과 분산만 따라가는 셈이 모두 같은 답을 준다는 것을 증명하고, 스트랭 분해와 크랭크–니컬슨 방법의 수치를 그 답과 견준다."
requires: [schrodinger-equation-and-probability-current, quantum-harmonic-oscillator, coherent-states, mehler-kernel-and-oscillator-propagator, unitary-groups-and-their-generators, free-schrodinger-equation, free-schrodinger-propagator, gaussian-wave-packets, uncertainty-principle-in-l2, complex-l2-and-sobolev-spaces, multiplication-by-unbounded-functions-in-l2, rapidly-decreasing-functions-on-rn, gaussian-integral-examples, integral-of-a-banach-valued-function, fourier-transform-on-l2-of-rn, orthonormal-basis-of-a-hilbert-space, strang-splitting-for-the-schrodinger-equation, crank-nicolson-for-the-schrodinger-equation]
proof: full
sources:
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[25.2] The Propagator for a free particle, 식 (25.4)–(25.7) (p.118)"
    checked: original
    note: "해밀토니언이 이차식이면 핵이 가우스 함수라고 하고 자유 입자와 조화진동자의 전파핵을 적은 곳이다. (3)의 핵이 식 (25.7)과 같은 것이다. 이 핵으로 가우스 함수를 적분해 (1)의 식을 얻는 계산은 이 사이트에서 했다."
  - ref: blanes-casas-murua-splitting-methods
    loc: "1.6절 The time-dependent Schrödinger equation, 식 (1.40)–(1.46) (pp.18–20)"
    checked: original
    note: "퍼텐셜이 있는 1차원 방정식을 주기 구간으로 자르고 빠른 푸리에 변환과 스트랭 분해로 푸는 절이며, 우물이 둘인 퍼텐셜에서 여러 분해 방법의 에너지의 오차를 견준다. 예시의 수치 계산이 이 방법이고, 표의 수는 이 사이트에서 다른 문제로 계산했다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$s > 0$, $q_0$, $p_0$은 실수이고
$$
\begin{aligned}
f(x) &= (\pi s^2)^{-1/4} \\
&\quad \cdot \exp\Bigl(ip_0x - \frac{(x - q_0)^2}{2s^2}\Bigr)
\end{aligned}
$$
이라 하자. 처음 상태가 $Jf$이고 퍼텐셜이 $\frac12\omega^2x^2$($\omega \ge 0$)인 [[schrodinger-equation-and-probability-current|슈뢰딩거 방정식]]을 푼다. $\mathbf{L}^2 = \mathbf{L}^2(\mathbb{R}; \mathbb{C})$와 $J$는 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 것이다.

**움직임을 정하는 유니터리 군.** $\omega > 0$이면 $A_\omega$와 $S_\omega$는 [[quantum-harmonic-oscillator|양자 조화진동자]]의 (5)의 것, $U$는 그 (4)의 군이고 $U_\omega(t) = S_\omega U(\omega t)S_\omega^{-1}$로 둔다. 이것은 생성작용소가 $A_\omega$인 [[unitary-groups-and-their-generators|유니터리 군]]이고 $U_1 = U$이다. $\omega = 0$이면 $A_0$과 $U_0$은 [[free-schrodinger-equation|자유 슈뢰딩거 방정식]]의 것이다.

**답을 적는 함수.** $C(t) = \cos\omega t$로 두고, $S(t)$는 $\omega > 0$이면 $\frac{1}{\omega}\sin\omega t$, $\omega = 0$이면 $t$라 하자. $S' = C$, $C' = -\omega^2S$, $C^2 + \omega^2S^2 = 1$이다.
$$
\begin{aligned}
q(t) &= q_0C(t) + p_0S(t), \\
p(t) &= q'(t) = p_0C(t) - \omega^2q_0S(t), \\
z(t) &= sC(t) + \tfrac{i}{s}S(t)
\end{aligned}
$$
로 둔다. $z(t)$는 $0$이 되지 않는다. $z(t)^{-1/2}$은 $t = 0$에서 $s^{-1/2}$이고 $t$에 대하여 연속인 제곱근이다.

다음이 성립한다.

1. (**답**, 가우스 꼴을 가정한 상미분방정식)
   $$
   \begin{aligned}
   &u(x, t) = \pi^{-1/4}z(t)^{-1/2} \\
   &\ \cdot \exp\bigl(ip(t)x\bigr) \\
   &\ \cdot \exp\Bigl(-\tfrac i2\bigl(p(t)q(t) - p_0q_0\bigr)\Bigr) \\
   &\ \cdot \exp\Bigl(\frac{iz'(t)}{2z(t)}(x - q(t))^2\Bigr)
   \end{aligned}
   $$
   는 $\mathbb{R}^2$에서 퍼텐셜이 $\frac12\omega^2x^2$인 슈뢰딩거 방정식의 해이고 $u(x, 0) = f(x)$이며, 모든 $t$에서 $U_\omega(t)Jf = Ju(\cdot, t)$이다. 확률밀도 $|u(\cdot, t)|^2$은 평균이 $q(t)$이고 분산이 $\frac12|z(t)|^2$인 정규분포의 밀도이다.

(2)–(5)에서는 $\omega = 1$이고 $u$는 (1)의 함수이다. 진동수가 $\omega > 0$인 경우는 $U_\omega(t) = S_\omega U(\omega t)S_\omega^{-1}$로 여기에 옮겨진다.

2. (**렌즈 변환**) $v(x, \tau)$가 $\omega = 0$일 때의 (1)의 함수이면, $|t| < \frac\pi2$에서
   $$
   \begin{aligned}
   &u(x, t) = (\cos t)^{-1/2} \\
   &\ \cdot e^{-\frac i2x^2\tan t}\,v\Bigl(\frac{x}{\cos t}, \tan t\Bigr)
   \end{aligned}
   $$
   이다.
3. (**전파핵**) $G_t$가 [[mehler-kernel-and-oscillator-propagator|멜러 핵과 조화진동자의 전파핵]]의 것이면, $0 < |t| < \pi$에서
   $$
   u(x, t) = \int_{\mathbb{R}}G_t(x, y)f(y)\,dy
   $$
   이다.
4. (**에르미트 함수의 급수**) $c_n = \langle Jf, e_n \rangle$이면
   $$
   \begin{aligned}
   &c_0 = \Bigl(\frac{2s}{1 + s^2}\Bigr)^{1/2} \\
   &\ \cdot \exp\Bigl(-\frac{q_0^2 + s^2p_0^2 - 2iq_0p_0}{2(1 + s^2)}\Bigr)
   \end{aligned}
   $$
   이고, $n \ge 0$에서
   $$
   \begin{aligned}
   &(1 + s^2)\sqrt{n + 1}\,c_{n+1} \\
   &\ = (s^2 - 1)\sqrt n\,c_{n-1} \\
   &\quad + \sqrt2\,(q_0 + is^2p_0)c_n
   \end{aligned}
   $$
   이다($n = 0$이면 오른쪽의 첫 항은 $0$이다). 모든 $t$와 $N \ge 1$에서
   $$
   \begin{aligned}
   &\Bigl\lVert Ju(\cdot, t) - \sum_{n=0}^{N-1}e^{-i(n + \frac12)t}c_ne_n \Bigr\rVert^2 \\
   &\quad = 1 - \sum_{n=0}^{N-1}|c_n|^2
   \end{aligned}
   $$
   이고, 오른쪽은 $t$에 상관없으며 $N \to \infty$일 때 $0$으로 간다.
5. (**평균과 분산만 따라가기**) $g \in \mathcal{S}(\mathbb{R})$이고 $\lVert Jg \rVert = 1$이라 하자. $Jg$의 위치와 운동량의 평균이 $\overline{x}$, $\overline{p}$, 분산이 $\mathsf{V}_x$, $\mathsf{V}_p$이고 $\mathsf{C}$가 [[uncertainty-principle-in-l2|𝐋² 에서의 불확정성 부등식]]의 것이면, 모든 $t$에서 $U(t)Jg$의 위치의 평균은 $\overline{x}\cos t + \overline{p}\sin t$이고 분산은
   $$
   \begin{aligned}
   &\mathsf{V}_x\cos^2t + 2\,\mathsf{C}\sin t\cos t \\
   &\quad + \mathsf{V}_p\sin^2t
   \end{aligned}
   $$
   이다. $g = f$이면 이것은 $q(t)$와 $\frac12|z(t)|^2$이다.
:::

:::english
Let $s > 0$, $q_0$, $p_0$ be real and
$$
\begin{aligned}
f(x) &= (\pi s^2)^{-1/4} \\
&\quad \cdot \exp\Bigl(ip_0x - \frac{(x - q_0)^2}{2s^2}\Bigr).
\end{aligned}
$$
We solve the Schrödinger equation with initial state $Jf$ and potential $\frac12\omega^2x^2$, $\omega \ge 0$. Here $\mathbf{L}^2 = \mathbf{L}^2(\mathbb{R}; \mathbb{C})$ and $J$ are those of the entry on complex-valued $\mathbf{L}^2$ and Sobolev spaces.

**The unitary group.** For $\omega > 0$ let $A_\omega$ and $S_\omega$ be as in (5) of the entry on the quantum harmonic oscillator, let $U$ be the group of its part (4), and put $U_\omega(t) = S_\omega U(\omega t)S_\omega^{-1}$. This is the unitary group with generator $A_\omega$, and $U_1 = U$. For $\omega = 0$ let $A_0$ and $U_0$ be those of the free Schrödinger equation.

**Functions used in the answer.** Put $C(t) = \cos\omega t$, and let $S(t)$ be $\frac{1}{\omega}\sin\omega t$ for $\omega > 0$ and $t$ for $\omega = 0$. Then $S' = C$, $C' = -\omega^2S$ and $C^2 + \omega^2S^2 = 1$. Put
$$
\begin{aligned}
q(t) &= q_0C(t) + p_0S(t), \\
p(t) &= q'(t) = p_0C(t) - \omega^2q_0S(t), \\
z(t) &= sC(t) + \tfrac{i}{s}S(t).
\end{aligned}
$$
$z(t)$ never vanishes; $z(t)^{-1/2}$ is the square root that equals $s^{-1/2}$ at $t = 0$ and is continuous in $t$.

Then the following hold.

1. (**The answer**, by ordinary differential equations for a Gaussian ansatz) The function
   $$
   \begin{aligned}
   &u(x, t) = \pi^{-1/4}z(t)^{-1/2} \\
   &\ \cdot \exp\bigl(ip(t)x\bigr) \\
   &\ \cdot \exp\Bigl(-\tfrac i2\bigl(p(t)q(t) - p_0q_0\bigr)\Bigr) \\
   &\ \cdot \exp\Bigl(\frac{iz'(t)}{2z(t)}(x - q(t))^2\Bigr)
   \end{aligned}
   $$
   solves the Schrödinger equation with potential $\frac12\omega^2x^2$ on $\mathbb{R}^2$, $u(x, 0) = f(x)$, and $U_\omega(t)Jf = Ju(\cdot, t)$ for all $t$. The probability density $|u(\cdot, t)|^2$ is that of the normal distribution with mean $q(t)$ and variance $\frac12|z(t)|^2$.

In (2)–(5), $\omega = 1$ and $u$ is the function of (1). The case of frequency $\omega > 0$ is carried to this one by $U_\omega(t) = S_\omega U(\omega t)S_\omega^{-1}$.

2. (**Lens transform**) If $v(x, \tau)$ is the function of (1) for $\omega = 0$, then for $|t| < \frac\pi2$
   $$
   \begin{aligned}
   &u(x, t) = (\cos t)^{-1/2} \\
   &\ \cdot e^{-\frac i2x^2\tan t}\,v\Bigl(\frac{x}{\cos t}, \tan t\Bigr).
   \end{aligned}
   $$
3. (**Propagator**) If $G_t$ is that of the entry on the Mehler kernel and the oscillator propagator, then for $0 < |t| < \pi$
   $$
   u(x, t) = \int_{\mathbb{R}}G_t(x, y)f(y)\,dy .
   $$
4. (**Series of Hermite functions**) If $c_n = \langle Jf, e_n \rangle$, then
   $$
   \begin{aligned}
   &c_0 = \Bigl(\frac{2s}{1 + s^2}\Bigr)^{1/2} \\
   &\ \cdot \exp\Bigl(-\frac{q_0^2 + s^2p_0^2 - 2iq_0p_0}{2(1 + s^2)}\Bigr)
   \end{aligned}
   $$
   and for $n \ge 0$
   $$
   \begin{aligned}
   &(1 + s^2)\sqrt{n + 1}\,c_{n+1} \\
   &\ = (s^2 - 1)\sqrt n\,c_{n-1} \\
   &\quad + \sqrt2\,(q_0 + is^2p_0)c_n,
   \end{aligned}
   $$
   where for $n = 0$ the first term on the right is $0$. For all $t$ and $N \ge 1$
   $$
   \begin{aligned}
   &\Bigl\lVert Ju(\cdot, t) - \sum_{n=0}^{N-1}e^{-i(n + \frac12)t}c_ne_n \Bigr\rVert^2 \\
   &\quad = 1 - \sum_{n=0}^{N-1}|c_n|^2 ,
   \end{aligned}
   $$
   and the right-hand side does not depend on $t$ and tends to $0$ as $N \to \infty$.
5. (**Following only the mean and the variance**) Let $g \in \mathcal{S}(\mathbb{R})$ with $\lVert Jg \rVert = 1$. If position and momentum in the state $Jg$ have means $\overline{x}$, $\overline{p}$ and variances $\mathsf{V}_x$, $\mathsf{V}_p$, and $\mathsf{C}$ is as in the entry on the uncertainty principle in $\mathbf{L}^2$, then for every $t$ the position in the state $U(t)Jg$ has mean $\overline{x}\cos t + \overline{p}\sin t$ and variance
   $$
   \begin{aligned}
   &\mathsf{V}_x\cos^2t + 2\,\mathsf{C}\sin t\cos t \\
   &\quad + \mathsf{V}_p\sin^2t .
   \end{aligned}
   $$
   For $g = f$ these are $q(t)$ and $\frac12|z(t)|^2$.
:::

## 직관

용수철에 묶인 입자를 가우스 함수로 시작하게 하면 답은 끝까지 가우스 함수입니다. 가운데는 고전역학의 구슬이 가는 길 $q(t)$를 따르고, 폭은 복소수 $z(t)$의 크기로 정해집니다. 이 답에 이르는 길이 여럿이고, 길마다 잘 보이는 것이 다릅니다.

| 방법 | 먼저 알아야 하는 것 | 잘 보이는 것 | 쓸 수 있는 범위 |
|---|---|---|---|
| 가우스 꼴 가정 | 답이 가우스 꼴이라는 짐작 | 가운데와 폭 | 이차식인 퍼텐셜과 가우스 함수 |
| 렌즈 변환 | 자유 입자의 해 | 자유 입자와의 관계 | $\lvert t\rvert < \frac\pi2$, 처음 상태는 아무것이나 |
| 전파핵 | 핵의 식 | 한 자리의 값 | $0 < \lvert t\rvert < \pi$, 적분할 수 있는 처음 상태 |
| 에르미트 급수 | 에너지 준위 | 주기, 에너지의 분포 | 모든 시각, 모든 처음 상태 |
| 평균과 분산 | 처음의 다섯 수 | 봉우리가 있는 곳 | 모든 시각, 파동함수는 나오지 않는다 |

해가 하나뿐이므로 답이 같은 것은 놀랍지 않습니다. 견주는 까닭은 둘입니다. 하나는 계산을 확인하는 것입니다. 서로 다른 길로 얻은 수가 맞으면 계산을 믿을 수 있습니다. 다른 하나는 문제가 조금 바뀌었을 때 어느 길이 남는지 아는 것입니다. 처음 상태가 가우스 함수가 아니면 첫째 길은 막히고 나머지 넷이 남습니다(급수의 계수는 새로 구해야 합니다). 퍼텐셜에 $x^4$이 더해지면 다섯 길을 모두 그대로는 쓸 수 없고, 예시에 있는 수치 방법이 남습니다.

(4)의 급수에서 오차가 시각에 상관없다는 것은 [[heat-equation-in-n-variables|열방정식]]과 다른 점입니다. 열방정식에서는 시간이 지나면 몇 항이면 되지만, 여기서는 처음에 필요했던 항의 수가 끝까지 필요합니다.

## 증명

:::idea
(1)은 결맞은 상태의 항목에서 만든 해에 상수를 맞추고, 그것이 유니터리 군이 주는 해와 같다는 것을 유일성으로 보인다. (2)와 (3)은 두 식의 지수를 견주는 계산이다. (4)는 $f$가 만족하는 일차 미분방정식을 계수의 점화식으로 바꾼다. (5)는 자유 입자의 퍼짐을 렌즈 변환으로 옮긴다.
:::

:::hint[(1)에서 위상을 어떻게 맞춥니까?]
$\theta = \frac12(pq - p_0q_0)$을 미분하면 $\frac12(p^2 + q''q) = \frac12\bigl((q')^2 - \omega^2q^2\bigr)$입니다.
:::

:::hint[(3)에서 적분한 결과를 어떻게 정리합니까?]
$y^2$의 계수는 $-\frac12\bigl(\frac{1}{s^2} - i\frac{\cos t}{\sin t}\bigr)$이고, 괄호 안은 $\frac{-iz}{s\sin t}$입니다. $w = \frac{q_0}{s} + isp_0$으로 쓰면 $i(pz - qz') = w$입니다.
:::

:::hint[(4)의 점화식은 어디서 나옵니까?]
$f' = \bigl(ip_0 - \frac{x - q_0}{s^2}\bigr)f$를 내림 연산자와 올림 연산자로 적습니다.
:::

:::proof
**(1).** $z' = -\omega^2sS + \frac isC$이고 $z'' = -\omega^2z$, $q'' = -\omega^2q$이다. $\operatorname{Im}(z'\overline z)$는 상수이고 $t = 0$에서 $\frac is \cdot s$의 허수부 $1$이므로 늘 $1$이다. 따라서 $z$는 $0$이 되지 않는다. $\theta = \frac12(pq - p_0q_0)$이면 $\theta' = \frac12(p^2 + p'q) = \frac12\bigl((q')^2 - \omega^2q^2\bigr)$이다. 그러므로 [[coherent-states|결맞은 상태]]의 (5)에 $\kappa = \omega^2$, $g = 0$을 넣으면 $u$는 그 항목의 해에 상수 $\pi^{-1/4}$을 곱한 것이고, 퍼텐셜이 $\frac12\omega^2x^2$인 방정식의 해이다. 같은 곳에서 $\varpi = 1$이므로
$$
\begin{aligned}
&|u(x, t)|^2 = \frac{\pi^{-1/2}}{|z(t)|} \\
&\quad \cdot \exp\Bigl(-\frac{(x - q(t))^2}{|z(t)|^2}\Bigr)
\end{aligned}
$$
이고, 이것은 평균이 $q(t)$, 분산이 $\frac12|z(t)|^2$인 정규분포의 밀도이다([[gaussian-integral-examples|가우스 적분으로 구하는 적분]]의 (1)과 (3)). $t = 0$에서 $z = s$, $z' = \frac is$이므로 $\frac{iz'}{2z} = -\frac{1}{2s^2}$이고 $u(x, 0) = f(x)$이다.

군이 주는 해와 같다는 것을 보이자. $T > 0$이라 하고 $|t| \le T$만 본다. $|z(t)|$는 이 구간에서 위로 유계이므로, 위의 식에서 어떤 $\varepsilon, K > 0$이 있어 $|u(x, t)| \le Ke^{-\varepsilon x^2}$이다. $\partial_tu$, $\partial_t^2u$는 $u$에, 계수가 $t$의 연속함수인 $x$의 다항식을 곱한 것이다. 따라서 $|\partial_t^ju(x, t)|$($j = 1, 2$)은 $K'(1 + x^4)e^{-\varepsilon x^2}$ 이하이고, 이 함수를 $\Gamma$라 하면 $\Gamma$는 제곱적분가능하다. $t$와 $t + h$가 구간에 들면 [[integral-of-a-banach-valued-function|적분]]으로 적은 테일러 공식에서
$$
\begin{aligned}
&|u(x, t + h) - u(x, t) \\
&\quad - h\,\partial_tu(x, t)| \le \tfrac12h^2\,\Gamma(x), \\
&|\partial_tu(x, t + h) - \partial_tu(x, t)| \\
&\quad \le |h|\,\Gamma(x)
\end{aligned}
$$
이다. 그러므로 $u(t) = Ju(\cdot, t)$는 $\mathbf{L}^2$의 값을 갖는 C¹ 함수이고 그 도함수는 $J\partial_tu(\cdot, t)$이다.

$u(\cdot, t)$는 [[rapidly-decreasing-functions-on-rn|급감소함수]]이므로([[free-schrodinger-propagator|자유 입자의 전파핵과 분산 어림]]의 (1)의 가우스 함수를 옮기고 $e^{ipx}$를 곱한 것이다) $u(t)$와 그 두 번까지의 약한 도함수, $x^2u(t)$가 모두 $\mathbf{L}^2$에 있다([[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 (6)의 (iv), [[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]]의 (2)의 (ii)). 따라서 $u(t) \in D(A_\omega)$이고 $iu'(t) = A_\omega u(t)$이다. $v \in D(A_\omega)$이면 $A_\omega$의 대칭에서
$$
\begin{aligned}
&i\frac{d}{dt}\langle u(t), v \rangle = \langle A_\omega u(t), v \rangle \\
&\quad = \langle u(t), A_\omega v \rangle
\end{aligned}
$$
이므로 [[unitary-groups-and-their-generators|유니터리 군과 생성작용소]]의 (4)에 의해 $u(t) = U_\omega(t)Jf$이다. $\omega > 0$일 때 $U_\omega$의 생성작용소가 $A_\omega$인 것은, $U(\omega t)$의 생성작용소가 $\omega A$이고 $S_\omega(\omega A)S_\omega^{-1} = A_\omega$이기 때문이다(같은 항목의 (6)의 (iv)와 [[quantum-harmonic-oscillator|양자 조화진동자]]의 (5)).

이제 $\omega = 1$이고 $c = \cos t$, $\sigma = \sin t$로 줄여 쓴다. $q = q_0c + p_0\sigma$, $p = p_0c - q_0\sigma$, $z = sc + \frac is\sigma$, $z' = -s\sigma + \frac isc$이다.

**(2).** [[mehler-kernel-and-oscillator-propagator|멜러 핵과 조화진동자의 전파핵]]의 (2)의 (i)에 의해 오른쪽은 $|t| < \frac\pi2$에서 퍼텐셜이 $\frac12x^2$인 방정식의 해이고 처음값이 $f$이며, 그 (2)의 (ii)와 (1)에 의해 $\mathbf{L}^2$의 원소로는 $U(t)Jf$이다. (1)에 의해 이것은 $Ju(\cdot, t)$이고, 두 함수가 모두 연속이므로 점마다 같다.

식으로도 확인할 수 있다. $\tau = \tan t = \frac\sigma c$에서 자유 입자의 $z$는 $s + \frac{i\tau}{s} = \frac zc$이고 가운데는 $q_0 + p_0\tau = \frac qc$이다. 그래서 오른쪽의 지수에서 $(x - q)^2$의 계수는 $-\frac{1}{2scz}$이고, $iz' + \frac{i\sigma}{c}z = -\frac cs - \frac{\sigma^2}{sc} = -\frac{1}{sc}$이므로
$$
-\frac{1}{2scz} = \frac{iz'}{2z} + \frac{i\sigma}{2c}
$$
이다. 나머지 항은 $\frac{p_0}{c} - \frac{\sigma}{c}q = p$를 쓰면 $ipx - \frac i2(pq - p_0q_0)$으로 모인다.

**(3).** $f$는 절대적분가능하고 $f \in \mathcal{R}^2(\mathbb{R}; \mathbb{C})$이므로, 같은 항목의 (3)에 의해 오른쪽은 연속이고 $U(t)Jf$를 준다. (1)에 의해 $u(\cdot, t)$도 그렇고 연속이므로 둘은 같다.

적분을 직접 해서 지수를 견주어 볼 수도 있다. 앞의 상수가 같다는 것은 방금 보인 등식에서 나온다. 지수에서 $y^2$의 계수를 $-a$, $y$의 계수를 $b$라 하면
$$
\begin{aligned}
a &= \frac12\Bigl(\frac{1}{s^2} - \frac{ic}{\sigma}\Bigr) = \frac{-iz}{2s\sigma}, \\
b &= \frac{q_0}{s^2} + ip_0 - \frac{ix}{\sigma}
\end{aligned}
$$
이고 $\operatorname{Re}a > 0$이다. 자유 입자의 전파핵의 (1)에 의해, 실수 $\xi$에서 $\int e^{-ay^2 + i\xi y}dy = (\pi/a)^{1/2}e^{-\xi^2/(4a)}$이다. $b$의 실수부 $\frac{q_0}{s^2}$ 때문에 이 식을 바로 쓸 수는 없지만, $\int e^{-ay^2 + by}dy$와 $(\pi/a)^{1/2}e^{b^2/(4a)}$은 모두 모든 복소수 $b$에서 수렴하는 $b$의 멱급수이다(앞의 것은 $\int e^{-(\operatorname{Re}a)y^2 + |b||y|}dy$가 유한하므로 $e^{by}$의 급수를 항마다 적분한다). 둘은 $b$가 순허수일 때 같으므로 계수가 같고, 모든 $b$에서 같다. 여기서 제곱근은 실수부가 양수인 것이다. $w = \frac{q_0}{s} + isp_0$으로 쓰면 $b = \frac ws - \frac{ix}{\sigma}$이고 $\frac{1}{4a} = \frac{is\sigma}{2z}$이다. 지수는
$$
\begin{aligned}
&\frac{is\sigma}{2z}\Bigl(\frac ws - \frac{ix}{\sigma}\Bigr)^2 \\
&\quad + \frac{icx^2}{2\sigma} - \frac{q_0^2}{2s^2}
\end{aligned}
$$
이다. $x^2$의 계수는 $cz - s = \sigma z'$이므로 $\frac{i(cz - s)}{2\sigma z} = \frac{iz'}{2z}$이고, $x$의 계수는 $\frac wz$이다. 한편 $pz - qz' = -\frac is q_0 + sp_0$이므로 $i(pz - qz') = w$이고, (1)의 지수에서 $x$의 계수 $ip - \frac{iqz'}{z}$도 $\frac wz$이다. 상수항은 (1)에서 $\frac i2p_0q_0 - \frac{qw}{2z}$이고 여기서 $\frac{i\sigma w^2}{2sz} - \frac{q_0^2}{2s^2}$인데,
$$
\begin{aligned}
&\frac{i\sigma}{s}w^2 - \frac{q_0^2}{s^2}z - ip_0q_0z \\
&\quad = w\Bigl(\frac{i\sigma}{s}w - \frac{q_0}{s}z\Bigr) = -wq
\end{aligned}
$$
이므로 둘은 같다.

**(4).** $f \in \mathcal{S}(\mathbb{R})$이고 $f' = \bigl(ip_0 - \frac{x - q_0}{s^2}\bigr)f$이다. 양자 조화진동자의 $\mathsf{a}$, $\mathsf{a}^*$로 적으면 $xf = \frac{1}{\sqrt2}(\mathsf{a}f + \mathsf{a}^*f)$, $f' = \frac{1}{\sqrt2}(\mathsf{a}f - \mathsf{a}^*f)$이므로, $s^2$을 곱해 정리하면
$$
\begin{aligned}
(1 + s^2)\mathsf{a}f &= (s^2 - 1)\mathsf{a}^*f \\
&\quad + \sqrt2(q_0 + is^2p_0)f
\end{aligned}
$$
이다. 그 항목의 (1)과 부분적분에 의해 $\langle J\mathsf{a}f, e_n \rangle = \langle Jf, J\mathsf{a}^*\eta_n \rangle = \sqrt{n + 1}\,c_{n+1}$이고 $\langle J\mathsf{a}^*f, e_n \rangle = \langle Jf, J\mathsf{a}\eta_n \rangle = \sqrt n\,c_{n-1}$이다. 이것을 넣으면 점화식이 나온다.

$c_0 = \pi^{-1/2}s^{-1/2}\int\exp\bigl(-\frac{1 + s^2}{2s^2}x^2 + \frac wsx - \frac{q_0^2}{2s^2}\bigr)dx$이다. (3)에서 쓴 적분의 식에서 $a = \frac{1 + s^2}{2s^2}$, $b = \frac ws$로 두면 상수는 $\pi^{-1/2}s^{-1/2}\bigl(\frac{2\pi s^2}{1 + s^2}\bigr)^{1/2} = \bigl(\frac{2s}{1 + s^2}\bigr)^{1/2}$이고 지수는
$$
\begin{aligned}
&\frac{w^2}{2(1 + s^2)} - \frac{q_0^2}{2s^2} \\
&\quad = \frac{2iq_0p_0 - s^2p_0^2 - q_0^2}{2(1 + s^2)}
\end{aligned}
$$
이다. 마지막 등식은 양자 조화진동자의 (4)와 (1)에서 $c_n(Ju(\cdot, t)) = e^{-i(n + \frac12)t}c_n$이고 $\{e_n\}$이 [[orthonormal-basis-of-a-hilbert-space|정규직교 기저]]이며 $\lVert Jf \rVert = 1$이기 때문이다.

**(5).** 먼저 $|t| < \frac\pi2$라 하자. 멜러 핵의 항목의 (2)의 (ii)에 의해 $U(t)Jg = \mathsf{M}_{\exp(-\frac i2x^2\tan t)}T_cU_0(\tan t)Jg$이다. $\tau = \tan t$이고 $U_0(\tau)Jg$의 함수를 $v$라 하면([[free-schrodinger-equation|자유 슈뢰딩거 방정식]]의 (2)의 (i)에 의해 급감소함수이다) $U(t)Jg$의 확률밀도는 $c^{-1}|v(x/c)|^2$이다. 불확정성 부등식의 (3)에 의해 $|v|^2$의 평균은 $\overline{x} + \tau\overline{p}$, 분산은 $\mathsf{V}_x + 2\tau\mathsf{C} + \tau^2\mathsf{V}_p$이다. 자리를 $c$배로 늘이면 평균은 $c$배, 분산은 $c^2$배가 되고 $c\tau = \sin t$이므로 적은 식이 나온다.

$t = \frac\pi2$이면 같은 항목의 (4)에 의해 $U(\frac\pi2)Jg = e^{-i\pi/4}\mathbf{G}Jg$이고 그 확률밀도는 $\frac{1}{2\pi}\bigl|\mathsf{F}g(\frac{x}{2\pi})\bigr|^2$이다. [[fourier-transform-on-l2-of-rn|𝐋²(ℝⁿ) 의 푸리에 변환]]에서 $-i\mathsf{D}$는 $2\pi\xi$를 곱하는 것이 되므로, 이 밀도의 평균과 분산은 $\overline{p}$와 $\mathsf{V}_p$이다. 이것은 식에 $t = \frac\pi2$를 넣은 값이다. 끝으로 멜러 핵의 항목의 (4)에서 $U(\pi) = -iR$이므로 $U(t + \pi)Jg$의 밀도는 $U(t)Jg$의 밀도를 뒤집은 것이고, 평균은 부호가 바뀌고 분산은 그대로이다. 적은 식도 $t$를 $t + \pi$로 바꾸면 그렇게 되므로, $(-\frac\pi2, \frac\pi2]$에서 성립하면 모든 $t$에서 성립한다.

$g = f$이면 [[gaussian-wave-packets|가우스 파동묶음의 퍼짐]]의 (2)와 (3)에서 $t = 0$일 때를 $q_0$만큼 옮겨 $\overline{x} = q_0$, $\overline{p} = p_0$, $\mathsf{V}_x = \frac{s^2}{2}$, $\mathsf{V}_p = \frac{1}{2s^2}$이다. $-if' - p_0f = \frac{i(x - q_0)}{s^2}f$에서 $\langle xJf - q_0Jf, -i\mathsf{D}Jf - p_0Jf \rangle$는 순허수이므로 $\mathsf{C} = 0$이고, 분산은 $\frac12\bigl(s^2\cos^2t + \frac{\sin^2t}{s^2}\bigr) = \frac12|z|^2$이다.
:::

## 예시와 반례

:::example[한 시각에서 본 다섯 방법의 수]
$\omega = 1$, $q_0 = 2$, $p_0 = 1$, $s = \frac12$이라 합시다. 오른쪽으로 달리는, 좁은 묶음입니다. 시각 $1$에서
$$
\begin{aligned}
q &= 1.92208, \quad p = -1.14264, \\
z &= 0.27015 + 1.68294\,i
\end{aligned}
$$
이고 분산은 $\frac12|z|^2 = 1.45264$입니다. 처음 분산 $0.125$의 열 배가 넘습니다. (1)의 식에 넣은 값은 다음과 같습니다.

| $x$ | $u(x, 1)$ |
|---|---|
| $0$ | $-0.239674 + 0.188050\,i$ |
| $1$ | $0.436376 + 0.237905\,i$ |
| $2$ | $0.361207 - 0.447036\,i$ |
| $3$ | $-0.058208 - 0.467444\,i$ |

렌즈 변환의 식에 넣은 값은 이 수들과 $10^{-15}$ 안에서 같고, 전파핵의 적분을 구간 $[-6, 10]$에서 점 $20001$개로 더한 값은 $10^{-12}$ 안에서 같습니다. 앞의 것은 반올림, 뒤의 것은 반올림과 적분의 어림에서 온 차이입니다.

에르미트 급수의 오차는 (4)의 식이 줍니다. $N$항까지 더했을 때의 오차는 모든 시각에서 다음과 같습니다.

| $N$ | $10$ | $20$ | $40$ | $60$ |
|---|---|---|---|---|
| 오차 | $0.134$ | $0.0139$ | $1.38 \times 10^{-4}$ | $1.27 \times 10^{-6}$ |

(5)로는 $q$와 분산이 그대로 나옵니다. $u$의 값은 나오지 않습니다.
:::

:::example[수치 방법 둘과 견주기]
같은 문제를 구간 $[-12, 12]$에서 계산해 시각 $1$의 값을 (1)의 식과 견주었습니다. 오차는 격자점에서의 차의 제곱합에 간격을 곱하고 제곱근을 취한 것이고, "평균"은 계산한 확률밀도의 평균입니다. 참값은 $1.92208$입니다.

| 방법 | 점의 간격 | 걸음 $k$ | 오차 | 평균 |
|---|---|---|---|---|
| 스트랭 | $24/256$ | $1/10$ | $2.04 \times 10^{-3}$ | $1.92265$ |
| 스트랭 | $24/256$ | $1/20$ | $5.09 \times 10^{-4}$ | $1.92222$ |
| 스트랭 | $24/256$ | $1/40$ | $1.27 \times 10^{-4}$ | $1.92211$ |
| 크랭크–니컬슨 | $1/20$ | $1/20$ | $6.87 \times 10^{-2}$ | $1.92700$ |
| 크랭크–니컬슨 | $1/40$ | $1/40$ | $1.92 \times 10^{-2}$ | $1.92341$ |
| 크랭크–니컬슨 | $1/80$ | $1/80$ | $4.91 \times 10^{-3}$ | $1.92242$ |

[[strang-splitting-for-the-schrodinger-equation|스트랭 분해 방법]]과 [[crank-nicolson-for-the-schrodinger-equation|크랭크–니컬슨 방법]] 모두 걸음을 반으로 줄이면 오차가 $\frac14$쯤이 됩니다. 이 표의 수는 계산한 것이고 증명한 오차의 한계가 아닙니다. 두 항목의 오차의 정리는 원이나 유한한 구간의 문제에 대한 것이고, 여기서는 직선 위의 문제를 잘라서 풀었기 때문입니다. 자리마다 매끄러운 이 문제에서는 점을 $256$개만 쓴 스트랭 분해가, 점을 $1920$개 쓰고 걸음도 더 잘게 나눈 크랭크–니컬슨 방법보다 정확합니다. 푸리에 계수로 자리를 다루면 자리의 오차가 거의 없기 때문입니다.
:::

:::counterexample[평균과 분산이 같으면 같은 상태이다]
$q_0 = p_0 = 0$, $s = 1$이면 (1)의 $|u|^2$은 시각에 상관없이 $\pi^{-1/2}e^{-x^2}$이고 평균은 $0$, 분산은 $\frac12$입니다. 이제 $\frac{1}{\sqrt2}(e_0 + e_3)$을 가로로 늘이거나 줄여 분산이 $\frac12$이 되게 한 상태를 생각합시다. 처음에 늘이기 전의 분산은 $\langle x^2 \rangle = \frac12\bigl(\frac12 + \frac72\bigr) = 2$이므로 반으로 줄이면 됩니다. 이 상태의 평균과 분산도 처음에 $0$과 $\frac12$이지만 확률밀도는 가우스 함수가 아닙니다. 평균과 분산은 파동함수의 모양을 정하지 않습니다.
:::

:::counterexample[렌즈 변환을 사분의 일 주기 너머로 쓰기]
$t = 2$는 $\frac\pi2$보다 큽니다. 그래도 (2)의 오른쪽을 $(\cos t)^{-1/2}$의 자리에 $|\cos t|^{-1/2}$을 넣어 계산하면 확률밀도는 맞습니다. $|z|$와 $q$만 나오기 때문입니다. 그러나 위상이 틀립니다. 그 식에서 $v$의 $z^{-1/2}$은 실수부가 양수인 $s + \frac{i\tan t}{s}$의 제곱근이고 참된 $z$는 그것에 음수 $\cos t$를 곱한 것이므로, 두 값의 제곱은 부호가 반대이고 $u$의 비는 $i$나 $-i$입니다. 한 번 지나갈 때마다 생기는 이 차이는 확률밀도만 보아서는 알 수 없고, 다른 파동과 겹칠 때 드러납니다. (1)의 식은 $z^{-1/2}$을 연속으로 이어 가므로 이런 문제가 없습니다.
:::

## 확인 질문

:::check[$s = 1$이면 (4)의 점화식은 무엇이 되고, $|c_n|^2$은 어떤 분포인가?]
$\sqrt{n + 1}\,c_{n+1} = \frac{1}{\sqrt2}(q_0 + ip_0)c_n$입니다. $\alpha = \frac{1}{\sqrt2}(q_0 + ip_0)$로 쓰면 $c_n = \frac{\alpha^n}{\sqrt{n!}}c_0$이고 $|c_0|^2 = e^{-|\alpha|^2}$이므로, $|c_n|^2$은 평균이 $|\alpha|^2$인 푸아송 분포입니다. 결맞은 상태의 (3)과 같습니다.
:::

:::check[$q_0 = p_0 = 0$이면 (4)에서 $0$이 되는 계수는 어느 것인가?]
홀수 번째입니다. 점화식의 둘째 항이 사라지고 $c_1 = 0$이므로 $c_3 = c_5 = \cdots = 0$입니다. $f$가 짝함수이고 $\eta_n$은 $n$이 홀수이면 홀함수라는 것과 맞습니다.
:::

:::check[폭이 가장 좁아지는 시각은 언제인가($\omega = 1$, $s > 1$)?]
$\frac12|z|^2 = \frac12\bigl(s^2\cos^2t + \frac{\sin^2t}{s^2}\bigr)$이므로 $\cos t = 0$인 시각, 곧 $\frac\pi2$의 홀수 배입니다. 그때 분산은 $\frac{1}{2s^2}$으로 처음의 운동량의 분산과 같습니다.
:::
