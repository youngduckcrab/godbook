---
title: 슈뢰딩거 방정식에서 방법이 통하지 않는 예
title_en: Where Methods Fail for the Schrödinger Equation
aliases: [슈뢰딩거 방정식의 반례 모음, 섭동급수의 발산, 사차 비조화진동자, failure of methods for the Schrödinger equation, divergence of perturbation series, quartic anharmonic oscillator]
kind: proposition
field: partial-differential-equations
msc: ["35Q41", "81Q15", "65M12"]
level: grad
summary: "슈뢰딩거 방정식의 여러 방법이 통하지 않는 경우 아홉 가지를 구체적인 문제로 보인다. 더할 수 없는 영상, 확률이 1을 넘는 일차 섭동, 수렴하지 않는 시간의 급수와 결합상수의 급수, 전환점에서 커지는 WKB 어림, 오일러 방법과 큰 걸음, 벽에 부딪친 계산, 폭발한 뒤의 수치해를 다루고, 저마다 깨진 가정과 대신 쓸 것을 적는다."
requires: [free-schrodinger-propagator, heat-kernel, images-for-the-schrodinger-equation, time-dependent-perturbation, nonuniqueness-for-the-schrodinger-equation, rayleigh-ritz-method, quantum-harmonic-oscillator, liouville-green-approximation, airy-function, explicit-schemes-for-the-schrodinger-equation, crank-nicolson-for-the-schrodinger-equation, domain-truncation-for-the-schrodinger-equation, pseudo-conformal-transformation, split-step-method-for-the-nonlinear-schrodinger-equation, periodic-sobolev-spaces-and-trigonometric-interpolation, complex-l2-and-sobolev-spaces]
proof: full
sources:
  - ref: simon-kato-work-on-quantum-mechanics
    loc: "3절 Example 3.1, 식 (3.1)–(3.3) (pp.17–18)"
    checked: original
    note: "출처는 −d²/dx² + x² + βx⁴ 의 바닥상태의 에너지를 β 의 급수로 적고, 수렴 반지름이 0이라고 말한다. β < 0이면 식이 자기수반작용소를 정하지 않는다는 것은 까닭을 짐작하게 하지만 증명은 아니라고 적고, 계수가 n! 의 크기로 자란다는 식 (3.3)은 다른 논문의 결과로 든다. 이 항목의 g 와 에너지는 β = 2g, 출처의 에너지의 반이다. (4)의 아래쪽 한계 |E_n| ≥ n!/4 와 그 증명은 이 사이트에서 썼다."
  - ref: rosu-elementary-quantum-mechanics
    loc: "4장 (pp.79–81)"
    checked: original
    note: "전환점에는 WKB 해가 없고, WKB 해가 전환점에서 발산한다고 적은 곳이다. (5)가 일차함수인 퍼텐셜에서 그것을 에어리 함수와 견준다."
  - ref: mennemann-juengel-pml-and-transparent-boundaries
    loc: "1절 Introduction (p.2)"
    checked: original
    note: "알맞지 않은 이산화는 경계에서 강한 되비침을 만들 수 있다고 적은 곳이다. (7)의 아래쪽 한계는 이 사이트에서 계산했다."
  - ref: holmer-roudenko-blow-up-cubic-nls
    loc: "1절 Introduction (pp.1–2)"
    checked: original
    note: "3차원의 삼차 방정식에서 최대 해와 폭발하는 시각을 정하는 곳이다. (9)는 이와 다른 1차원의 오차 방정식을 쓰며, 예로 든 해와 수치 실험은 이 사이트의 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
아래의 번호마다 문제와 방법을 하나씩 정하고, 방법이 통하지 않는다는 것을 적는다. $\mathbf{L}^2$과 $J$는 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 것이다.

1. (**영상으로 만든 핵**) 구간 $(0, 1)$의 전파핵을 [[images-for-the-schrodinger-equation|영상법]]의 (3)의 식으로 만들려고 한다. $\ell = 1$, $x = \frac{3}{10}$, $y = \frac12$, $t = \frac{1}{10}$이면 둘씩 묶은 항도 $m \to \infty$일 때 $0$으로 가지 않으므로, 영상의 합은 수렴하지 않는다.
2. (**오래 지난 뒤의 일차 섭동**) [[time-dependent-perturbation|시간에 따르는 섭동과 페르미의 황금률]]의 (4)에서 $\Delta = 0$, $g > 0$이면 참된 전이확률은 $\sin^2gt$이고 일차의 확률은 $g^2t^2$이다. $t = \frac\pi g$에서 참값은 $0$이고 일차의 값은 $\pi^2$이다.
3. (**시간의 거듭제곱 급수**) $A_0 = -\frac12\mathsf{D}\mathsf{D}$, $u_0 = J(e^{-\pi x^2})$이라 하자. 급수 $\sum_m\frac{(-it)^m}{m!}A_0^mu_0$은 $|t| > \frac{1}{2\pi}$이면 발산한다. 해 $e^{-itA_0}u_0$은 모든 시각에 있다.
4. (**결합상수의 거듭제곱 급수**) $\mathcal{Y} = \{u \in \mathbf{H}^1(\mathbb{R}; \mathbb{C}) : x^2u \in \mathbf{L}^2\}$이라 하고, 실수 $g$에 대하여
   $$
   \begin{aligned}
   \mathsf{h}_g(u) &= \tfrac12\lVert \mathsf{D}u \rVert^2 + \tfrac12\lVert xu \rVert^2 \\
   &\quad + g\lVert x^2u \rVert^2, \\
   E(g) &= \inf_{u \in \mathcal{Y},\ \lVert u \rVert = 1}\mathsf{h}_g(u)
   \end{aligned}
   $$
   로 둔다.
   - (i) $g < 0$이면 $E(g) = -\infty$이다.
   - (ii) $g \ge 0$이면 $\frac12 \le E(g) \le \frac12 + \frac34g$이고, $g > 0$이면 $E(g)$는 퍼텐셜이 $\frac12x^2 + gx^4$인 [[rayleigh-ritz-method|레일리–리츠 방법]]의 (4)의 (i)의 가장 낮은 준위이다.
   - (iii) 실수 $E_0 = \frac12$, $E_1 = \frac34$, $E_2 = -\frac{21}{8}$, $E_3, \dots$이 있어, 정수 $N \ge 0$마다 실수 $C$와 $g_0 > 0$이 있고 $0 < g \le g_0$에서
     $$
     \Bigl|E(g) - \sum_{n=0}^{N}E_ng^n\Bigr| \le Cg^{N+1}
     $$
     이다.
   - (iv) 모든 $n \ge 0$에서 $|E_n| \ge \frac{n!}{4}$이다. 따라서 $\sum_nE_ng^n$은 $0$이 아닌 모든 $g$에서 발산한다. 나아가 어떤 $r > 0$에서도, $0 < g < r$에서 $E(g)$로 수렴하는 $g$의 멱급수는 없다.
5. (**전환점에서의 WKB**) $\beta > 0$, $h > 0$이고 $V(x) - E = \beta x$라 하자. [[liouville-green-approximation|리우빌–그린 어림]]의 (5)에서 $c = 0$인 기호를 쓰면, $x$가 왼쪽에서 $0$으로 갈 때
   $$
   \frac{A}{\sqrt{q(x)}}\sin\Bigl(\frac{T(x)}{h} + \frac\pi4\Bigr) \to \infty
   $$
   이고 참된 해 $\operatorname{Ai}(\mu x)$는 $\operatorname{Ai}(0) > 0$으로 간다.
6. (**오일러 방법**) [[explicit-schemes-for-the-schrodinger-equation|양함수 방법이 안 되는 까닭과 되는 조건]]의 기호로 $V = 0$, $J \ge 3$이라 하자. $\varepsilon > 0$이고 오일러 방법을 $U^0 = Z^1 + \varepsilon Z^{J-1}$에서 시작하면
   $$
   \begin{aligned}
   \lVert U^m \rVert_h^2 &= (1 + k^2\mu_1^2)^m \\
   &\quad + \varepsilon^2(1 + k^2\mu_*^2)^m
   \end{aligned}
   $$
   이다.
7. (**파동이 벽에 닿은 뒤의 상자**) $s = \frac12$, $f(x) = (\pi s^2)^{-1/4}e^{-x^2/(2s^2)}$이고 $u$가 처음 상태가 $Jf$인 자유 입자의 해, $\ell = 5$라 하자. $|x| \le 4$에서 $\chi = 1$인 [[domain-truncation-for-the-schrodinger-equation|영역 자르기]]의 $\chi$로 만든 $u_\ell$은, $t \ge 20$인 모든 $t$에서
   $$
   \begin{aligned}
   &\lVert \operatorname{res}u(t) - u_\ell(t) \rVert_{I_\ell} > 0.6, \\
   &\lVert \operatorname{res}u(t) \rVert_{I_\ell} < 0.4
   \end{aligned}
   $$
   이다.
8. (**크랭크–니컬슨 방법의 큰 걸음**) [[crank-nicolson-for-the-schrodinger-equation|크랭크–니컬슨 방법]]에서 $V = 0$, $U^0 = Z^1$, $k = \frac{2\pi}{\mu_1}$이라 하자. 자리만 격자로 바꾼 방정식 $iy' = L_hy$의 해는 시각 $k$에 $Z^1$로 돌아오지만
   $$
   \begin{aligned}
   \lVert U^1 - Z^1 \rVert_h &= \frac{2\pi}{\sqrt{1 + \pi^2}} \\
   &> 1.9
   \end{aligned}
   $$
   이다. 그런데도 $\lVert U^m \rVert_h$와 $\langle L_hU^m, U^m \rangle_h$는 변하지 않는다.
9. (**폭발한 뒤의 계산**)
   - (i) $T > 0$이면 방정식 $i\partial_tw = -\frac12\partial_x^2w - |w|^4w$에는 시각 $0$에서 시작하고 $t$가 $T$로 갈 때
     $$
     \begin{aligned}
     &\max_x|w(x, t)| \\
     &\ = \Bigl(\frac38\Bigr)^{1/4}(T - t)^{-1/2} \\
     &\ \to \infty
     \end{aligned}
     $$
     인 해가 있다.
   - (ii) [[split-step-method-for-the-nonlinear-schrodinger-equation|분할 단계 방법]]의 (2)의 (iii)의 $\Psi_{k,M}$은, $w_0 \in \mathcal{T}_M$과 걸음의 수 $m$, $k > 0$이 무엇이든
     $$
     \begin{aligned}
     &\max_x|(\Psi_{k,M}^m(w_0))(x)| \\
     &\quad \le \Bigl(\frac{2M + 1}{2\pi}\Bigr)^{1/2}\lVert w_0 \rVert
     \end{aligned}
     $$
     을 만족한다. 곧 이 방법은 참된 해가 폭발하더라도 멈추지 않고 유계인 수를 낸다.
:::

:::english
Each part fixes a problem and a method and states how the method fails. $\mathbf{L}^2$ and $J$ are those of the entry on complex-valued $\mathbf{L}^2$ and Sobolev spaces.

1. (**Kernel by images**) For the interval $(0, 1)$ and $\ell = 1$, $x = \frac{3}{10}$, $y = \frac12$, $t = \frac{1}{10}$, the image terms in (3) of the entry on the method of images, even taken in pairs, do not tend to $0$ as $m \to \infty$, so the sum of images does not converge.
2. (**First-order perturbation at late times**) In (4) of the entry on time-dependent perturbation with $\Delta = 0$, $g > 0$, the true transition probability is $\sin^2gt$ and the first-order one is $g^2t^2$. At $t = \frac\pi g$ they are $0$ and $\pi^2$.
3. (**Power series in time**) Let $A_0 = -\frac12\mathsf{D}\mathsf{D}$ and $u_0 = J(e^{-\pi x^2})$. The series $\sum_m\frac{(-it)^m}{m!}A_0^mu_0$ diverges for $|t| > \frac{1}{2\pi}$, while the solution $e^{-itA_0}u_0$ exists for all times.
4. (**Power series in the coupling constant**) Let $\mathcal{Y} = \{u \in \mathbf{H}^1(\mathbb{R}; \mathbb{C}) : x^2u \in \mathbf{L}^2\}$ and for real $g$
   $$
   \begin{aligned}
   \mathsf{h}_g(u) &= \tfrac12\lVert \mathsf{D}u \rVert^2 + \tfrac12\lVert xu \rVert^2 \\
   &\quad + g\lVert x^2u \rVert^2, \\
   E(g) &= \inf_{u \in \mathcal{Y},\ \lVert u \rVert = 1}\mathsf{h}_g(u).
   \end{aligned}
   $$
   - (i) If $g < 0$, then $E(g) = -\infty$.
   - (ii) If $g \ge 0$, then $\frac12 \le E(g) \le \frac12 + \frac34g$; for $g > 0$, $E(g)$ is the lowest level in (4)(i) of the entry on the Rayleigh–Ritz method for the potential $\frac12x^2 + gx^4$.
   - (iii) There are real numbers $E_0 = \frac12$, $E_1 = \frac34$, $E_2 = -\frac{21}{8}$, $E_3, \dots$ such that for each integer $N \ge 0$ there are $C$ and $g_0 > 0$ with $|E(g) - \sum_{n=0}^{N}E_ng^n| \le Cg^{N+1}$ for $0 < g \le g_0$.
   - (iv) $|E_n| \ge \frac{n!}{4}$ for all $n \ge 0$. Hence $\sum_nE_ng^n$ diverges for every $g \ne 0$. Moreover, for no $r > 0$ is there a power series in $g$ that converges to $E(g)$ for $0 < g < r$.
5. (**WKB at a turning point**) Let $\beta, h > 0$ and $V(x) - E = \beta x$. In the notation of (5) of the entry on the Liouville–Green approximation with $c = 0$, as $x \to 0$ from the left, $\frac{A}{\sqrt{q(x)}}\sin\bigl(\frac{T(x)}{h} + \frac\pi4\bigr) \to \infty$, while the true solution $\operatorname{Ai}(\mu x)$ tends to $\operatorname{Ai}(0) > 0$.
6. (**Euler's method**) In the notation of the entry on explicit schemes let $V = 0$, $J \ge 3$, $\varepsilon > 0$. Euler's method started from $U^0 = Z^1 + \varepsilon Z^{J-1}$ gives
   $$
   \begin{aligned}
   \lVert U^m \rVert_h^2 &= (1 + k^2\mu_1^2)^m \\
   &\quad + \varepsilon^2(1 + k^2\mu_*^2)^m .
   \end{aligned}
   $$
7. (**A box after the wave has reached the wall**) Let $s = \frac12$, $f(x) = (\pi s^2)^{-1/4}e^{-x^2/(2s^2)}$, let $u$ be the free solution with initial state $Jf$, and $\ell = 5$. If $u_\ell$ is formed as in the entry on domain truncation with a $\chi$ that equals $1$ for $|x| \le 4$, then for all $t \ge 20$
   $$
   \begin{aligned}
   &\lVert \operatorname{res}u(t) - u_\ell(t) \rVert_{I_\ell} > 0.6, \\
   &\lVert \operatorname{res}u(t) \rVert_{I_\ell} < 0.4 .
   \end{aligned}
   $$
8. (**Large steps in the Crank–Nicolson method**) Let $V = 0$, $U^0 = Z^1$, $k = \frac{2\pi}{\mu_1}$. The solution of $iy' = L_hy$ returns to $Z^1$ at time $k$, but $\lVert U^1 - Z^1 \rVert_h = \frac{2\pi}{\sqrt{1 + \pi^2}} > 1.9$. Nevertheless $\lVert U^m \rVert_h$ and $\langle L_hU^m, U^m \rangle_h$ do not change.
9. (**Computing past a blow-up**)
   - (i) For $T > 0$ the equation $i\partial_tw = -\frac12\partial_x^2w - |w|^4w$ has a solution starting at time $0$ with $\max_x|w(x, t)| = (\frac38)^{1/4}(T - t)^{-1/2} \to \infty$ as $t \to T$.
   - (ii) The map $\Psi_{k,M}$ of (2)(iii) of the entry on the split-step method satisfies, for all $w_0 \in \mathcal{T}_M$, all numbers $m$ of steps and all $k > 0$,
     $$
     \begin{aligned}
     &\max_x|(\Psi_{k,M}^m(w_0))(x)| \\
     &\quad \le \Bigl(\frac{2M + 1}{2\pi}\Bigr)^{1/2}\lVert w_0 \rVert .
     \end{aligned}
     $$
     So the method does not stop and returns bounded numbers even when the true solution blows up.
:::

## 직관

방법이 통하지 않을 때 나타나는 모습은 셋입니다. 계산이 멈추거나, 터무니없는 수가 나오거나, 그럴듯하지만 틀린 수가 나옵니다. 마지막 것이 가장 위험합니다. (7), (8), (9)가 그렇습니다. 노름과 에너지가 정확히 보존되어도 답은 틀릴 수 있습니다.

| 예 | 깨진 가정 | 대신 쓸 것 |
|---|---|---|
| (1) 핵의 영상 | 핵이 멀리서 작아진다 | 매끄러운 처음값을 영상으로 늘이기, 고유함수 급수 |
| (2) 일차 섭동 | 결합의 세기와 시간의 곱이 작다 | 두 준위만 남긴 정확한 식, [[dyson-series-for-time-dependent-potentials\|다이슨 급수]]의 더 높은 차수 |
| (3) 시간의 급수 | 생성작용소가 유계이다 | 푸리에 변환, 유니터리 군 |
| (4) 결합상수의 급수 | 섭동이 유계이다 | 처음 몇 항만 쓰기, 레일리–리츠 방법 |
| (5) WKB | $E - V$가 $0$에서 떨어져 있다 | 전환점 둘레에서는 에어리 함수 |
| (6) 오일러 | 한 걸음이 길이를 늘이지 않는다 | [[strang-splitting-for-the-schrodinger-equation\|스트랭 분해]], 크랭크–니컬슨 |
| (7) 상자 | 파동이 벽에 닿지 않았다 | 더 긴 상자, 흡수 퍼텐셜, 투명 경계 조건 |
| (8) 큰 걸음 | 에너지와 걸음의 곱이 작다 | 걸음을 줄이고 반으로 나누어 견주기 |
| (9) 폭발 | 해가 그 시각까지 있다 | 최댓값을 지켜보고, 걸음과 격자를 바꾸어 견주기 |

(1)과 (3)은 열방정식에 익숙할 때 빠지기 쉬운 잘못입니다. 열핵은 멀리서 빨리 작아져 영상을 더할 수 있지만, 슈뢰딩거 방정식의 핵은 모든 자리에서 크기가 같습니다.

(4)는 놀랍습니다. 해마다 더 많은 항을 계산해도 급수는 답에 다가가지 않습니다. 그러나 (iii)은 처음 몇 항이 작은 $g$에서 좋은 어림이라고 말합니다. 수렴하지 않는 급수도 쓸모가 있습니다. (i)은 그 까닭을 짐작하게 합니다. 수렴하는 멱급수라면 음수인 작은 $g$에서도 값이 있을 텐데, 그때 $x$가 커지면 퍼텐셜이 끝없이 내려가 바닥이 없습니다. 이 짐작은 증명이 아니므로, 증명에서는 계수의 크기를 직접 잽니다. [[perturbation-of-an-isolated-eigenvalue|고립된 고윳값의 섭동]]의 급수는 섭동이 유계일 때의 것이고 $x^4$은 유계가 아니므로 여기에 쓸 수 없습니다.

## 증명

:::idea
(4) 밖의 것은 앞 항목의 식에 수를 넣거나 한 줄을 더하면 된다. (4)의 계수는 $\psi = e^{-\Phi}$로 놓고 $\Phi'$이 만족하는 일계 방정식을 $g$의 차수마다 푼다. 부호를 바꾸면 모든 계수가 양수인 다항식이 나오므로 서로 지워지지 않고, 아래쪽 한계를 바로 읽을 수 있다.
:::

:::hint[(4)의 계수는 어떻게 정해집니까?]
$\psi' = -W\psi$로 두면 $W' - W^2 = 2E - x^2 - 2gx^4$입니다. $W = x + \sum_{n \ge 1}g^nW_n$을 넣고 $P_n = (-1)^{n+1}W_n$을 봅니다.
:::

:::hint[급수의 계수가 참된 에너지의 것임은 어떻게 압니까?]
$N$차까지 자른 함수는 방정식을 $g^{N+1}$의 크기의 나머지로 만족합니다. 고유벡터의 기저로 전개하면 나머지의 크기가 가장 가까운 준위까지의 거리를 누릅니다.
:::

:::proof
**(1).** $\frac{2x\ell}{t} = 6$은 $\pi$의 정수배가 아니다. 영상법의 (3)에 의해 둘씩 묶은 항이 $0$으로 가지 않는다.

**(2).** $\Delta = 0$이면 $\Omega = 2g$이므로 라비의 공식은 $\sin^2gt$이다. 이때 $\omega = \nu$이므로 $|I_t(0)| = t$이고 일차의 확률은 $g^2t^2$이다.

**(3).** [[nonuniqueness-for-the-schrodinger-equation|슈뢰딩거 방정식의 해가 하나가 아닌 경우]]의 (5)의 (i)이다.

**(4)의 (i).** $v_R(x) = \pi^{-1/4}e^{-(x - R)^2/2}$은 $\mathcal{Y}$의 원소를 주고 노름이 $1$이다. $|v_R|^2$은 평균이 $R$, 분산이 $\frac12$인 정규분포의 밀도이므로
$$
\begin{aligned}
&\mathsf{h}_g(Jv_R) = \tfrac12 + \tfrac12R^2 \\
&\quad + g\bigl(R^4 + 3R^2 + \tfrac34\bigr)
\end{aligned}
$$
이고, $g < 0$이면 $R \to \infty$일 때 $-\infty$로 간다.

**(4)의 (ii).** $\mathcal{Y} \subseteq \mathcal{X}$이므로 [[quantum-harmonic-oscillator|양자 조화진동자]]의 (3)의 (i)에서 $\mathsf{h}_g(u) \ge \frac12\lVert u \rVert^2$이다. 위의 식에 $R = 0$을 넣으면 $E(g) \le \frac12 + \frac34g$이다. $g > 0$이면 $V_g = \frac12x^2 + gx^4$은 레일리–리츠 방법의 (4)의 (i)의 가정을 만족한다. $V_g^{1/2}$은 어떤 양수 $c$, $C$로 $cx^2$ 이상이고 $C(1 + x^2)$ 이하이므로 거기의 $X$는 $\mathcal{Y}$이고, $\kappa = \frac12$일 때의 형식은 $a(u, u) = \mathsf{h}_g(u)$이다. 그러므로 $E(g) = \mu_1$이다.

**다항식 $P_n$.** $x$의 홀수 차수의 항만 갖는 실계수 다항식 $P_n = \sum_{j=0}^{n}c_{n,j}x^{2j+1}$과 실수 $\epsilon_n$을 $n = 1, 2, \dots$의 순서로 정한다. $P_1 = x^3 + \frac32x$, $\epsilon_1 = \frac32$이면 $P_1' - 2xP_1 = \epsilon_1 - 2x^4$이다. $n \ge 2$이고 $P_1, \dots, P_{n-1}$이 정해졌다고 하자. $\sum_{p=1}^{n-1}P_pP_{n-p} = \sum_{j=1}^{n+1}s_{n,j}x^{2j}$이다.
$$
\begin{aligned}
&P_n' - 2xP_n \\
&\quad = \epsilon_n - \sum_{p=1}^{n-1}P_pP_{n-p}
\end{aligned}
$$
의 양쪽에서 $x^{2j}$의 계수를 견주면
$$
\begin{aligned}
c_{n,n} &= \tfrac12s_{n,n+1}, \\
c_{n,j-1} &= \tfrac12\bigl((2j + 1)c_{n,j} + s_{n,j}\bigr) \\
&\qquad (j = n, \dots, 1), \\
\epsilon_n &= c_{n,0}
\end{aligned}
$$
이고, 이 차례로 정해진다. 모든 $c_{n,j}$가 양수라는 것과 $c_{n,n} \ge \frac12$이라는 것을 보이자. $n = 1$에서는 $c_{1,1} = 1$, $c_{1,0} = \frac32$이다. $n \ge 2$이고 $n$보다 작은 번호에서 성립하면, $s_{n,j}$는 양수들의 곱의 합이므로 $s_{n,j} > 0$이고 식에서 모든 $c_{n,j}$가 양수이다. $c_{2,2} = \frac12c_{1,1}^2 = \frac12$이고, $n \ge 3$이면 $s_{n,n+1} = \sum_pc_{p,p}c_{n-p,n-p}$에서 $p = 1$과 $p = n - 1$의 두 항만 남겨 $c_{n,n} \ge c_{1,1}c_{n-1,n-1} \ge \frac12$이다.

$E_0 = \frac12$, $E_n = \frac12(-1)^{n+1}\epsilon_n$($n \ge 1$)으로 정한다. $s_{n,j} \ge 0$을 버리면 $c_{n,j-1} \ge (j + \frac12)c_{n,j}$이므로
$$
\begin{aligned}
2|E_n| = c_{n,0} &\ge c_{n,n}\prod_{j=1}^{n}\bigl(j + \tfrac12\bigr) \\
&\ge \tfrac12\,n!
\end{aligned}
$$
이다. $|E_0| = \frac12 \ge \frac14$이므로 모든 $n$에서 $|E_n| \ge \frac{n!}{4}$이다. 처음 둘은 $E_1 = \frac12\epsilon_1 = \frac34$이고, $P_1^2 = x^6 + 3x^4 + \frac94x^2$에서 $c_{2,2} = \frac12$, $c_{2,1} = \frac12\bigl(\frac52 + 3\bigr) = \frac{11}{4}$, $c_{2,0} = \frac12\bigl(\frac{33}{4} + \frac94\bigr) = \frac{21}{4}$이므로 $E_2 = -\frac{21}{8}$이다.

**(4)의 (iii).** $W_0 = x$, $W_n = (-1)^{n+1}P_n$으로 두면 $W_0' - W_0^2 = 2E_0 - x^2$이고, $n \ge 1$에서
$$
\begin{aligned}
&W_n' - \sum_{p=0}^{n}W_pW_{n-p} \\
&\quad = 2E_n - 2\delta_nx^4
\end{aligned}
$$
이다. 여기서 $\delta_1 = 1$이고 $n \ge 2$이면 $\delta_n = 0$이다. 다항식 $B_n$을 $B_0 = 1$, $B_n' = -\sum_{p=1}^{n}W_pB_{n-p}$, $B_n(0) = 0$으로 정하고 $b_n = B_ne^{-x^2/2}$으로 두면 $b_n' = -\sum_{p=0}^{n}W_pb_{n-p}$이다. 한 번 더 미분해 위의 식을 넣으면
$$
\begin{aligned}
&-\tfrac12b_n'' + \tfrac12x^2b_n + x^4b_{n-1} \\
&\quad = \sum_{p=0}^{n}E_pb_{n-p}
\end{aligned}
$$
이다($b_{-1} = 0$). $N \ge 0$을 정하고 $S(g) = \sum_{n=0}^{N}E_ng^n$, $\psi_g = \sum_{n=0}^{N}g^nb_n$으로 두자. $g^0, \dots, g^N$의 계수가 모두 지워지므로
$$
\begin{aligned}
\rho_g &= -\tfrac12\psi_g'' + V_g\psi_g - S(g)\psi_g \\
&= g^{N+1}R(g, x)e^{-x^2/2}
\end{aligned}
$$
이고 $R$은 다항식이다. 그러므로 $0 < g \le 1$에서 $\lVert J\rho_g \rVert \le C_1g^{N+1}$이다. $g \to 0$일 때 $\lVert J\psi_g \rVert \to \lVert Jb_0 \rVert > 0$이다.

$g > 0$이고 $e_1, e_2, \dots$와 $\mu_1 \le \mu_2 \le \cdots$가 레일리–리츠 방법의 (4)의 (i)의 것이라 하자. 부분적분하면 $\langle J\rho_g, e_j \rangle = a(J\psi_g, e_j) - S(g)\langle J\psi_g, e_j \rangle = (\mu_j - S(g))\langle J\psi_g, e_j \rangle$이므로
$$
\begin{aligned}
&\lVert J\rho_g \rVert^2 \\
&\quad = \sum_j(\mu_j - S(g))^2|\langle J\psi_g, e_j \rangle|^2 \\
&\quad \ge \min_j(\mu_j - S(g))^2\,\lVert J\psi_g \rVert^2
\end{aligned}
$$
이다. 따라서 작은 $g$에서, 어떤 $j$로 $|\mu_j - S(g)| \le C_2g^{N+1}$이다. 이 $j$가 $1$임을 보이자. $F$가 $\mathcal{Y}$의 2차원 부분공간이면 $F$에는 에르미트 함수 $J\eta_0$에 수직이고 노름이 $1$인 $u$가 있고, 양자 조화진동자의 (3)의 (i)에 의해 $\mathsf{h}_g(u) \ge \frac32$이다. 그러므로 $\mu_2 \ge \frac32$이다. $g \to 0$이면 $S(g) \to \frac12$이므로 작은 $g$에서 $j \ge 2$일 수 없다. 따라서 $|E(g) - S(g)| \le C_2g^{N+1}$이다.

**(4)의 (iv).** 아래쪽 한계는 보였다. $g \ne 0$이면 $|E_ng^n| \ge \frac14n!|g|^n \to \infty$이므로 급수는 발산한다. $r > 0$이고 $0 < g < r$에서 $E(g) = \sum_na_ng^n$이라 하자. 그러면 모든 $N$에서 $g \to 0$일 때 $E(g) - \sum_{n \le N}a_ng^n$도 $g^{N+1}$의 상수배로 눌린다. $a_m \ne E_m$인 가장 작은 $m$이 있으면, $N = m$으로 두고 두 식을 빼서 $|a_m - E_m|g^m \le C'g^{m+1}$이 작은 모든 $g > 0$에서 성립하므로 모순이다. 그러므로 모든 $n$에서 $a_n = E_n$인데 $\sum_nE_ng^n$은 발산하므로 모순이다.

**(5).** $x \to 0$이면 $q(x) \to 0$, $T(x) \to 0$이므로 사인은 $\frac{1}{\sqrt2}$로 가고 앞의 인수는 $\infty$로 간다. [[airy-function|에어리 함수]]는 연속이고 그 항목의 (1)에 의해 $\operatorname{Ai}(0) > 0$이다.

**(6).** $V = 0$이면 크랭크–니컬슨 방법의 (1)의 (ii)에서 $0 < \mu_1 < \dots < \mu_{J-1} = \mu_*$이다. $U^m = (1 - ik\mu_1)^mZ^1 + \varepsilon(1 - ik\mu_*)^mZ^{J-1}$이고 두 벡터는 서로 수직이며 길이가 $1$이다.

**(7).** $\int|f| = \sqrt2\,\pi^{1/4}s^{1/2} < 1.332$이다. 영역 자르기의 (3)을 쓴다. $|x| \ge 4$에서 $4x^2 \ge 16|x|$이므로
$$
\begin{aligned}
&1 - \lVert \mathsf{M}_\chi u(0) \rVert^2 \\
&\quad \le \frac{4}{\sqrt\pi}\int_4^\infty e^{-16x}\,dx < e^{-64}
\end{aligned}
$$
이고 $\lVert \mathsf{M}_\chi u(0) \rVert > 0.999$이다. $t \ge 20$이면 $\bigl(\frac{5}{\pi t}\bigr)^{1/2} < 0.283$이고 $0.283 \cdot 1.332 < 0.378$이므로 왼쪽의 차는 $0.999 - 0.378 > 0.6$보다 크다. 또 [[free-schrodinger-propagator|자유 입자의 전파핵과 분산 어림]]의 (3)에서 $|u(x, t)| \le (2\pi t)^{-1/2}\int|f|$이므로 길이가 $2\ell$인 구간에서 $\lVert \operatorname{res}u(t) \rVert_{I_\ell} \le \bigl(\frac{\ell}{\pi t}\bigr)^{1/2}\int|f| < 0.378$이다.

**(8).** $iy' = L_hy$, $y(0) = Z^1$의 해는 $e^{-i\mu_1t}Z^1$이고 $e^{-i\mu_1k} = e^{-2\pi i} = 1$이다. 한편 크랭크–니컬슨 방법의 (1)의 (iii)에서 $U^1 = g_1Z^1$이고
$$
\begin{aligned}
|g_1 - 1| &= \frac{k\mu_1}{|1 + ik\mu_1/2|} \\
&= \frac{2\pi}{\sqrt{1 + \pi^2}}
\end{aligned}
$$
이다. 보존은 그 (1)의 (i)이다.

**(9).** (i)은 [[pseudo-conformal-transformation|유사등각 변환과 폭발하는 해의 식]]의 (3)의 (iv)의 $w$이다. $|w(x, t)| = (T - t)^{-1/2}Q\bigl(\frac{x}{T - t}\bigr)$이고 $Q$는 $x = 0$에서 가장 크다. (ii) $v \in \mathcal{T}_M$이면 [[periodic-sobolev-spaces-and-trigonometric-interpolation|주기적 소볼레프 공간과 삼각다항식 보간]]의 정의에서 $\lVert v \rVert^2 = 2\pi\sum_{|\nu| \le M}|\widehat v(\nu)|^2$이므로, 코시–슈바르츠 부등식에 의해
$$
\begin{aligned}
|v(x)| &\le \sum_{|\nu| \le M}|\widehat v(\nu)| \\
&\le \Bigl(\frac{2M + 1}{2\pi}\Bigr)^{1/2}\lVert v \rVert
\end{aligned}
$$
이다. 분할 단계 방법의 (2)의 (iii)에 의해 $\lVert \Psi_{k,M}^m(w_0) \rVert = \lVert w_0 \rVert$이다.
:::

## 예시와 반례

:::example[영상의 합의 항을 열핵과 견주기]
(1)의 수를 넣어 $m$번째의 묶은 항의 크기를 계산하면 다음과 같습니다. 셋째 줄은 같은 자리와 시각에서 확산계수가 $\frac12$인 [[heat-kernel|열핵]]의 묶은 항입니다.

| $m$ | $1$ | $2$ | $10$ | $100$ | $1000$ |
|---|---|---|---|---|---|
| 슈뢰딩거 | $2.466$ | $2.220$ | $2.343$ | $2.441$ | $2.351$ |
| 열 | $9.4 \times 10^{-4}$ | $7 \times 10^{-23}$ | $0$ | $0$ | $0$ |

열핵의 $0$은 계산기가 나타낼 수 있는 가장 작은 수보다 작다는 뜻입니다. 슈뢰딩거 방정식의 항은 천 번째에서도 첫째 항만 합니다.
:::

:::example[일차 섭동의 확률]
(2)에서 $g = 0.1$이면 다음과 같습니다.

| $t$ | $1$ | $5$ | $5\pi$ | $20$ | $10\pi$ |
|---|---|---|---|---|---|
| 참값 | $0.00997$ | $0.2298$ | $1$ | $0.8268$ | $0$ |
| 일차 | $0.01$ | $0.25$ | $2.467$ | $4$ | $9.870$ |

처음에는 잘 맞고, 늦은 시각에는 확률이 $1$을 넘습니다. 일차의 식이 틀렸다는 것을 식 스스로가 알려 주는 드문 경우입니다.
:::

:::example[시간의 급수의 항의 크기]
(3)에서 급수의 $m$번째 항의 노름은 다음과 같습니다. 경계 $\frac{1}{2\pi}$은 $0.159$입니다.

| $t$ | $m = 5$ | $m = 10$ | $m = 20$ |
|---|---|---|---|
| $0.1$ | $0.0172$ | $0.0012$ | $8.2 \times 10^{-6}$ |
| $0.2$ | $0.549$ | $1.23$ | $8.56$ |
| $0.3$ | $4.17$ | $70.8$ | $2.85 \times 10^4$ |

시각 $0.2$에서 처음 다섯 항까지만 보면 줄어드는 것처럼 보입니다. 급수를 몇 항 계산해 보고 수렴을 짐작하면 안 됩니다.
:::

:::example[결합상수의 급수를 몇 항까지 쓰는가]
$E_3 = \frac{333}{16}$, $E_4 = -\frac{30885}{128}$입니다. $E(g)$를 에르미트 함수 $290$개로 레일리–리츠 방법을 써서 계산하고 부분합과 견주었습니다.

| $g$ | 계산한 $E(g)$ | 가장 좋은 차수 $N$ | 그때의 오차 | $N = 12$의 부분합 |
|---|---|---|---|---|
| $0.1$ | $0.559146$ | $2$ | $0.010$ | $-21.1$ |
| $0.05$ | $0.532643$ | $6$ | $4.9 \times 10^{-4}$ | $0.528$ |
| $0.02$ | $0.514086$ | $8$ | $4 \times 10^{-7}$ | $0.514086$ |

$g$가 작을수록 더 많은 항을 쓸 수 있고 더 정확합니다. 그러나 어느 $g$에서도 항을 계속 더하면 나빠집니다. $g = 0.05$일 때 $N = 25$의 부분합은 $2550$입니다. 이 표의 수는 계산한 것이고, 증명한 것은 (4)의 진술입니다.
:::

:::example[전환점 가까이의 WKB]
(5)에서 $\beta = 1$, $h = 0.1$일 때의 값입니다.

| $x$ | WKB | $\operatorname{Ai}(\mu x)$ |
|---|---|---|
| $-1$ | $-0.257$ | $-0.255$ |
| $-0.5$ | $-0.358$ | $-0.352$ |
| $-0.1$ | $0.570$ | $0.492$ |
| $-0.01$ | $0.819$ | $0.370$ |
| $-10^{-6}$ | $8.11$ | $0.355$ |

$x = -1$에서 차이는 $1\%$쯤입니다. 어림이 나빠지는 곳은 $T(x)$가 $h$와 비슷해지는 자리이고, 여기서는 $x = -0.2$ 근처입니다.
:::

:::example[오일러 방법과 반올림]
(6)에서 $\ell = \pi$, $J = 100$이면 $\mu_* = 2025.9$이고, $k = 10^{-3}$일 때 가장 높은 성분은 한 걸음에 $2.259$배가 됩니다. $50$걸음, 곧 $t = 0.05$에 $5 \times 10^{17}$배입니다. 걸음을 $k = 10^{-4}$으로 줄이면 한 걸음에 $1.0203$배에 지나지 않지만 $3000$걸음, 곧 $t = 0.3$에서 $1.6 \times 10^{26}$배입니다.

처음 상태를 $Z^1$로 두면 식으로는 $\varepsilon = 0$이고 길이가 거의 변하지 않습니다. 그러나 계산기로 돌리면 반올림이 작은 $\varepsilon$을 만듭니다. 한 번 계산한 결과는 $k = 10^{-3}$일 때 $t = 0.05$에서 길이가 $10.2$, $t = 0.07$에서 $1.1 \times 10^8$이었습니다. 이 수는 반올림의 방식에 따라 달라집니다.
:::

:::counterexample[노름과 에너지가 보존되면 계산이 맞다]
(8)에서 계산한 상태는 노름과 에너지가 처음과 정확히 같은데, 노름이 $1$인 두 상태의 거리로 가능한 가장 큰 값 $2$에 가까운 $1.906$만큼 틀립니다. 걸음을 줄이면 틀린 정도가 작아집니다. $\ell = \pi$, $J = 100$이고 참된 해가 처음으로 돌아오는 시각까지 계산하면 걸음이 $1.05$일 때 오차가 $0.138$, $0.52$일 때 $0.0355$, $0.26$일 때 $0.0089$로, 걸음을 반으로 줄일 때마다 약 $\frac14$이 됩니다.

(7)도 마찬가지입니다. 상자 속의 계산은 노름을 처음의 값으로 지키지만, 참된 파동은 대부분 상자 밖에 있습니다. $t = 20$에서 계산한 차이는 $0.794$입니다.
:::

:::example[수치 실험, 폭발하는 시각을 지나서]
이것은 수치 실험이고 정리가 아닙니다. (9)의 (i)의 $w$를 $T = 1$로 잡고, 길이가 $40$인 원에서 스트랭 분해로 계산했습니다. 원의 길이를 바꾸는 것은 자리와 시각의 단위를 바꾸는 것입니다. 표는 $|w|$의 최댓값입니다.

| 점의 수, $k$ | $t = 0.5$ | $t = 0.9$ | $t = 1$ | $t = 1.2$ | $t = 1.5$ |
|---|---|---|---|---|---|
| $1024$, $10^{-3}$ | $1.107$ | $2.47$ | $5.48$ | $1.76$ | $1.11$ |
| $2048$, $5 \times 10^{-4}$ | $1.107$ | $2.47$ | $4.02$ | $1.60$ | $1.06$ |
| $4096$, $2.5 \times 10^{-4}$ | $1.107$ | $2.47$ | $4.50$ | $1.63$ | $1.07$ |
| 참값 | $1.107$ | $2.475$ | 없음 | 없음 | 없음 |

질량은 세 계산 모두에서 끝까지 $1.923825$로 보존되었습니다. $t = 0.9$까지는 참값과 맞습니다. 폭발한 뒤에는 봉우리가 다시 낮아져 아무 일도 없었던 것처럼 보입니다. 그러나 $t = 1.2$에서 둘째, 셋째 계산의 결과는 서로 $2.77$만큼 떨어져 있습니다. 노름이 $1.387$인 두 상태의 거리로 가능한 가장 큰 값이 $2.774$이므로, 두 계산은 더는 같은 것을 계산하고 있지 않습니다. 에너지도 $2.373$으로 시작해 $t = 1.2$에서 세 계산이 $2.37$, $10.03$, $5.13$이었습니다. 그림 하나만 보아서는 알 수 없고, 걸음과 격자를 바꾸어 견주어야 드러납니다.
:::

## 확인 질문

:::check[(1)에서 $y = 0$이면 묶은 항은 어떻게 되는가?]
$|\sin\frac{2m\ell x}{t}|$에 비례합니다. $x = \frac{3}{10}$, $t = \frac{1}{10}$이면 $\frac{2x\ell}{t} = 6$이 $\pi$의 정수배가 아니므로 여전히 $0$으로 가지 않습니다.
:::

:::check[(4)의 (iv)에서 $|E_n| \ge \frac{n!}{4}$ 대신 $|E_n| \ge 2^n$만 알면 무엇을 말할 수 있는가?]
$|g| \ge \frac12$에서 급수가 발산한다는 것까지입니다. 작은 $g$에서 수렴하지 않는다고는 말할 수 없습니다.
:::

:::check[(6)에서 $k$를 $J$에 따라 줄여 오일러 방법을 쓸 수 있게 하려면 얼마나 줄여야 하는가?]
양함수 방법의 항목의 (1)의 (ii)에 의해 $k \le Ch^4$입니다. 간격을 반으로 줄일 때마다 걸음의 수가 $16$배가 되므로 쓸 만하지 않습니다.
:::

:::check[(9)의 (ii)는 원 위의 참된 해가 유계라는 뜻인가?]
아닙니다. 오른쪽은 $M$을 키우면 한없이 커지므로 참된 해에 대하여 아무것도 말하지 않습니다. 계산이 유한한 수를 낸다는 것뿐입니다.
:::
