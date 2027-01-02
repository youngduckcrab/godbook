---
title: 파동방정식에서 방법이 통하지 않는 예
title_en: Where Methods for the Wave Equation Fail
aliases: [방법이 통하지 않는 예, 파동방정식 풀이법의 한계, 파동방정식의 반례 모음, failure of methods for the wave equation]
kind: proposition
field: partial-differential-equations
msc: ["35L05", "35L20", "35L71", "65M12"]
level: grad
summary: "반사, 변수분리, 푸리에 변환, 급수의 항별 미분, 도약법의 오차 어림, 하위헌스 원리, 겹치기가 저마다 어떤 문제에서 무너지는지를 일곱 가지 예로 증명한다. 예마다 깨진 가정이 무엇이고 대신 무엇을 쓰는지 적는다."
requires: [wave-equation-in-several-dimensions, dalembert-formula, exponential-function, derivative-and-monotonicity, boundary-data-on-a-half-line, linear-independence, dimension-of-subspace, infimum-exists, integral-on-an-open-set, fourier-transform-on-rn, kirchhoff-formula-for-the-wave-equation, method-of-spherical-means, trigonometric-addition-formulas, vibrating-string, weak-solutions-of-the-wave-equation-on-the-line, cosine-and-sine-series-examples, leapfrog-scheme, convergence-of-the-leapfrog-scheme, wave-equation-in-the-plane, polar-coordinates-in-rn, huygens-principle, method-of-descent, reflection-method-for-waves, laplace-transform-method-for-waves, semilinear-wave-equation-on-the-line, global-solutions-of-a-defocusing-wave-equation, wave-equation-examples, dirichlet-convergence-at-a-jump, one-wave-problem-by-three-methods]
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in One-Dimension 장, Over a Finite Interval 소절의 예 (wave_equ.tex:340–388)"
    checked: original
    note: "끝의 값이 주어진 구간의 문제에서 자료가 두 번 미분한 것까지 맞아야 고전적 해가 된다는 것을 적은 예이다. (4)의 배경이 이것이다. 세모꼴 처음 모양과 항별 미분의 계산은 이 사이트에서 썼다."
  - ref: jakobsen-introduction-to-pdes
    loc: "11.3.1 The wave equation on a half interval (pp.206–207); 10.2절의 vi) (p.133)"
    checked: original
    note: "끝의 값이 시각의 함수인 반직선의 문제를 라플라스 변환으로 푸는 절이다. (2)의 문제가 이것이고, 유한 개의 곱의 합으로 적히지 않는다는 진술과 증명은 이 사이트에서 썼다. p.133 은 급수를 항별로 두 번 미분할 수 있으면 고전적 해이고 자료가 덜 매끄러우면 고전적이지 않은 일반화된 해가 된다고 말한다. (4)는 뒤의 경우의 예이다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "2.3.6절의 세모꼴 처음 모양 (pp.134–135), 2.9절 Exercise 2.10: Explain why numerical noise occurs (p.177)"
    checked: original
    note: "세모꼴로 당긴 줄을 도약법으로 계산하며, 곧은 선분이어야 할 모양이 수치 근사 때문에 조금 물결치고 쿠란트 수가 1 이면 정확한 해가 보인다고 적은 예와, 쿠란트 수가 1 보다 작을 때 계단이나 반쪽 코사인 모양의 파동에 생기는 잡음을 수치 분산 관계로 설명하라는 문제이다. (5)의 현상이 이것이고, 첫 걸음의 오차를 식으로 적은 것은 이 사이트의 것이다."
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in Rⁿ 장, Huygens Principle 절, wave_equ_Rn.tex:1069–1120"
    checked: original
    note: "초깃값의 받침이 콤팩트일 때 3차원에서는 그 소리가 유한한 시간만 들리고 2차원에서는 한번 들리기 시작하면 계속 들린다고 설명한다. (6)이 견주는 것이 이 둘이고, 2차원의 값의 위아래 어림은 이 사이트에서 계산했다."
proof: full
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$c$는 양의 실수이고 $s_+ = \max(s, 0)$으로 쓴다. 해, 초깃값, 외력은 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 것이다. (4)와 (5)에서 $f(x) = \min\{x, 1 - x\}$($0 \le x \le 1$)이고 $\widetilde{f}$는 그 [[vibrating-string|홀인 2-주기 연장]]이다.

1. (**로뱅 벽에서의 반사**) $\beta \ne 0$과 $\varepsilon$은 실수이고, $f_0 : [0, \infty) \to \mathbb{R}$는 두 번 연속미분가능하며 영함수가 아니고, $0 < a < b$인 $a$, $b$가 있어 $[a, b]$ 밖에서 $0$이라 하자. $x \ge 0$에서 $f_0(x)$, $x < 0$에서 $\varepsilon f_0(-x)$인 함수를 $F$라 하고, $u$를 초깃값이 $F$, $0$인 $\mathbb{R} \times \mathbb{R}$의 파동방정식의 해라 하자. 그러면 모든 $t \ge 0$에서 $\partial_1u(0, t) = \beta u(0, t)$인 것은 불가능하다.
2. (**끝을 흔드는 반직선의 변수분리**) $p : [0, \infty) \to \mathbb{R}$는 두 번 연속미분가능하고 $p(0) = p'(0) = p''(0) = 0$이며 영함수가 아니라 하자. $u$를 초깃값이 $0$이고 $u(0, t) = p(t)$인 [[boundary-data-on-a-half-line|반직선의 해]]라 하자.
   - (i) 함수 $\varphi_j, \psi_j : [0, \infty) \to \mathbb{R}$($j = 1, 2, \dots$)가 모든 $j$에서 $\varphi_j(0) = 0$을 만족하면, $\sum_j \varphi_j(x)\psi_j(t)$가 $x, t \ge 0$인 모든 점에서 $u(x, t)$로 수렴하는 일은 없다.
   - (ii) $\varphi_j(0) = 0$을 요구하지 않아도, $x, t \ge 0$인 모든 점에서 $u(x, t) = \sum_{j=1}^{N} \varphi_j(x)\psi_j(t)$인 자연수 $N$과 함수 $\varphi_j$, $\psi_j$는 없다.
3. (**평면파의 푸리에 변환**) $\mathbb{R}^3 \times \mathbb{R}$에서 $u(x, t) = \cos(x_1 - ct)$는 초깃값이 $f(x) = \cos x_1$, $g(x) = c\sin x_1$인 하나뿐인 해이다. $f$와 $g$는 $\mathbb{R}^3$에서 절대적분가능하지 않으므로 [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]]이 정해지지 않는다. 그러나 [[kirchhoff-formula-for-the-wave-equation|키르히호프 공식]]의 오른쪽을 계산하면 $u$가 나온다.
4. (**꺾인 줄의 급수**) $\mathbb{R}^2$에서 $u(x, t) = \frac{1}{2}\bigl(\widetilde{f}(x + ct) + \widetilde{f}(x - ct)\bigr)$라 하자.
   - (i) $u$는 [[weak-solutions-of-the-wave-equation-on-the-line|연속인 약한 해]]이고 모든 $t$에서 $u(0, t) = u(1, t) = 0$이며, $\mathbb{R}^2$의 모든 점에서
     $$
     \begin{aligned}
     &u(x, t) = \sum_{k=1}^{\infty} v_k(x, t), \\
     &v_k(x, t) = \frac{4(-1)^{k-1}}{\pi^2m^2} \\
     &\quad \cdot \cos(m\pi ct)\sin(m\pi x) \\
     &\qquad (m = 2k - 1)
     \end{aligned}
     $$
     이다. 이 급수는 절대수렴한다.
   - (ii) $v_k$는 모두 파동방정식의 해이지만, 모든 $k$에서 $\partial_1\partial_1v_k(\frac{1}{2}, 0) = -4$이다. 따라서 두 번 항별로 미분한 급수는 $(\frac{1}{2}, 0)$에서 수렴하지 않는다.
   - (iii) 처음 모양이 $f$이고 처음 속도가 $0$인 줄의 해는 없다.
5. (**꺾인 줄의 도약법**) $0 < r < 1$이고 $N \ge 2$는 짝수이며 $h = \frac{1}{N}$, $k = \frac{rh}{c}$라 하자. 처음 모양 $f$, 처음 속도 $0$에서 시작하는 [[leapfrog-scheme|도약법]]의 첫 걸음과 (4)의 $u$의 차는 줄의 가운데에서
   $$
   U^1_{N/2} - u\bigl(\tfrac{1}{2}, k\bigr) = r(1 - r)h
   $$
   이다. 따라서 $r$을 고정하면, 모든 짝수 $N$에서 $|U^1_{N/2} - u(\frac{1}{2}, k)| \le Kh^2$인 실수 $K$는 없다.
6. (**평면에서의 하위헌스 원리**) $n$이 $2$이거나 $3$이고 $u_n$을 $\mathbb{R}^n \times \mathbb{R}$에서 초깃값이 $0$, $(1 - \lVert x \rVert^2)_+^3$인 파동방정식의 해라 하자. $ct > 1$이면 $u_3(0, t) = 0$이지만
   $$
   \begin{aligned}
   \frac{1}{8c^2t} &\le u_2(0, t) \\
   &\le \frac{1}{8c\sqrt{c^2t^2 - 1}}
   \end{aligned}
   $$
   이다.
7. (**비선형 방정식의 겹치기**) $F : \mathbb{R} \to \mathbb{R}$가 함수이고 $I$는 열린구간이며, $u$와 $v$가 $\mathbb{R}^n \times I$에서 $\partial_t\partial_tu = c^2\operatorname{lap} u + F(u)$의 해라 하자. $u + v$도 이 방정식의 해인 것은 정확히 모든 점에서 $F(u + v) = F(u) + F(v)$일 때이다. $F(s) = -s^3$이면 이것은 모든 점에서 $uv(u + v) = 0$이라는 것과 같다. 특히 이 $F$에서 $u$가 영함수가 아닌 해이면 $2u$는 해가 아니다.
:::

:::english
Let $c$ be a positive real number and write $s_+ = \max(s, 0)$. Solutions, initial data and forcing terms are those of the entry on the wave equation in several dimensions. In (4) and (5), $f(x) = \min\{x, 1 - x\}$ ($0 \le x \le 1$) and $\widetilde{f}$ is its odd $2$-periodic extension.

1. (Reflection at a Robin wall) Let $\beta \ne 0$ and $\varepsilon$ be real numbers, and let $f_0 : [0, \infty) \to \mathbb{R}$ be twice continuously differentiable, not identically zero, and zero outside $[a, b]$ for some $0 < a < b$. Let $F$ be $f_0(x)$ for $x \ge 0$ and $\varepsilon f_0(-x)$ for $x < 0$, and let $u$ be the solution of the wave equation on $\mathbb{R} \times \mathbb{R}$ with initial data $F$, $0$. Then it is impossible that $\partial_1u(0, t) = \beta u(0, t)$ for all $t \ge 0$.
2. (Separation of variables on a half-line with a moving end) Let $p : [0, \infty) \to \mathbb{R}$ be twice continuously differentiable with $p(0) = p'(0) = p''(0) = 0$ and not identically zero. Let $u$ be the solution on the half-line with initial data $0$ and $u(0, t) = p(t)$.
   - (i) If functions $\varphi_j, \psi_j : [0, \infty) \to \mathbb{R}$ ($j = 1, 2, \dots$) satisfy $\varphi_j(0) = 0$ for all $j$, then $\sum_j \varphi_j(x)\psi_j(t)$ does not converge to $u(x, t)$ at every point with $x, t \ge 0$.
   - (ii) Even without requiring $\varphi_j(0) = 0$, there are no positive integer $N$ and functions $\varphi_j$, $\psi_j$ with $u(x, t) = \sum_{j=1}^{N} \varphi_j(x)\psi_j(t)$ at every point with $x, t \ge 0$.
3. (The Fourier transform of a plane wave) On $\mathbb{R}^3 \times \mathbb{R}$ the function $u(x, t) = \cos(x_1 - ct)$ is the only solution with initial data $f(x) = \cos x_1$, $g(x) = c\sin x_1$. Since $f$ and $g$ are not absolutely integrable on $\mathbb{R}^3$, the Fourier transform is not defined for them. Computing the right-hand side of Kirchhoff's formula nevertheless gives $u$.
4. (The series of a string with a corner) On $\mathbb{R}^2$ let $u(x, t) = \frac{1}{2}\bigl(\widetilde{f}(x + ct) + \widetilde{f}(x - ct)\bigr)$.
   - (i) $u$ is a continuous weak solution with $u(0, t) = u(1, t) = 0$ for all $t$, and at every point of $\mathbb{R}^2$
     $$
     \begin{aligned}
     &u(x, t) = \sum_{k=1}^{\infty} v_k(x, t), \\
     &v_k(x, t) = \frac{4(-1)^{k-1}}{\pi^2m^2} \\
     &\quad \cdot \cos(m\pi ct)\sin(m\pi x) \\
     &\qquad (m = 2k - 1) .
     \end{aligned}
     $$
     This series converges absolutely.
   - (ii) Every $v_k$ is a solution of the wave equation, but $\partial_1\partial_1v_k(\frac{1}{2}, 0) = -4$ for all $k$. Hence the series differentiated twice term by term does not converge at $(\frac{1}{2}, 0)$.
   - (iii) There is no solution for the string with initial shape $f$ and initial velocity $0$.
5. (The leapfrog scheme for a string with a corner) Let $0 < r < 1$, let $N \ge 2$ be even, $h = \frac{1}{N}$ and $k = \frac{rh}{c}$. The first step of the leapfrog scheme started from initial shape $f$ and initial velocity $0$ differs from the $u$ of (4) at the middle of the string by
   $$
   U^1_{N/2} - u\bigl(\tfrac{1}{2}, k\bigr) = r(1 - r)h .
   $$
   Hence, for fixed $r$, there is no real number $K$ with $|U^1_{N/2} - u(\frac{1}{2}, k)| \le Kh^2$ for all even $N$.
6. (Huygens' principle in the plane) Let $n$ be $2$ or $3$ and let $u_n$ be the solution of the wave equation on $\mathbb{R}^n \times \mathbb{R}$ with initial data $0$, $(1 - \lVert x \rVert^2)_+^3$. If $ct > 1$, then $u_3(0, t) = 0$, whereas
   $$
   \begin{aligned}
   \frac{1}{8c^2t} &\le u_2(0, t) \\
   &\le \frac{1}{8c\sqrt{c^2t^2 - 1}} .
   \end{aligned}
   $$
7. (Superposition for a nonlinear equation) Let $F : \mathbb{R} \to \mathbb{R}$ be a function, $I$ an open interval, and let $u$ and $v$ be solutions of $\partial_t\partial_tu = c^2\operatorname{lap} u + F(u)$ on $\mathbb{R}^n \times I$. Then $u + v$ is a solution of this equation if and only if $F(u + v) = F(u) + F(v)$ at every point. For $F(s) = -s^3$ this means that $uv(u + v) = 0$ at every point. In particular, for this $F$, if $u$ is a solution that is not identically zero, then $2u$ is not a solution.
:::

## 직관

일곱 예는 모두 앞에서 잘 통하던 방법입니다. 무너지는 자리에는 늘 빠진 가정이 하나 있습니다.

| 예 | 깨진 가정 | 대신 쓸 것 |
|---|---|---|
| (1) | 벽의 조건이 디리클레나 노이만이다 | 아래 예시의 고친 연장, 끝에서 보낸 신호이면 [[boundary-data-on-a-half-line\|반직선의 경계에서 보낸 신호]]의 (4) |
| (2) | 경계의 값이 $0$이고 영역이 유계이다 | 같은 항목의 (1), [[laplace-transform-method-for-waves\|라플라스 변환법]] |
| (3) | 자료가 멀리서 작아진다 | 구면 평균이나 달랑베르 공식 |
| (4) | 두 번 미분한 급수가 고르게 수렴한다 | 연속인 약한 해, 반사 |
| (5) | 해가 네 번 미분가능하다 | 상수 속력이면 $r = 1$, 아니면 격자를 더 잘게 |
| (6) | [[method-of-descent\|올린 자료]]도 공 밖에서 $0$이다 | 평면의 푸아송 공식 |
| (7) | 방정식이 선형이다 | 고정점과 에너지 |

(1)은 반사가 하는 일을 뒤집어 보면 분명합니다. 홀연장은 벽의 값을 지우고 짝연장은 벽의 기울기를 지웁니다. 로뱅 조건은 값과 기울기를 섞어 놓았으므로 거울상에 수 하나를 곱하는 것으로는 둘을 함께 맞출 수 없습니다.

(2)의 해는 모양을 바꾸지 않고 나아가는 신호 $p(t - \frac{x}{c})$입니다. 자리마다 시작하는 때가 달라서, 서로 다른 자리의 기록들이 서로 독립입니다. 곱의 유한 합은 시각의 함수를 유한 개만 쓸 수 있으므로 이것을 담지 못합니다.

(4)와 (5)는 같은 모서리에서 나옵니다. 모서리에서 두 번 미분하면 한 점에 몰린 아주 큰 값이 되어야 하고, 급수는 그것을 흩어진 $-4$들로, 도약법은 $\frac{1}{h}$ 크기의 차분으로 흉내 냅니다.

## 증명

:::idea
(1)은 벽에서의 값과 기울기를 계산해 $f_0$의 일계 상미분방정식을 얻습니다. (2)는 서로 다른 자리에서 잰 시각의 함수가 얼마든지 많이 일차독립임을 봅니다. (3)은 구면 평균의 표로 계산합니다. (4)와 (5)는 가운데 한 점의 계산입니다. (6)은 푸아송 공식을 중심에서 적고 분모를 양쪽에서 누릅니다. (7)은 두 방정식을 더하는 것이 전부입니다.
:::

:::hint[(1)에서 벽의 값과 기울기는 얼마입니까?]
달랑베르 공식에서 $u(0, t) = \frac{1 + \varepsilon}{2}f_0(ct)$, $\partial_1u(0, t) = \frac{1 - \varepsilon}{2}f_0'(ct)$입니다.
:::

:::hint[(2)의 (ii)에서 일차독립인 함수를 어떻게 고릅니까?]
$p$가 처음으로 $0$이 아니게 되는 때를 $a$라 하면, 자리 $x = ci$의 기록은 $a + i$까지 $0$이다가 그 직후에 $0$이 아니게 됩니다. $i = 0, 1, \dots, N$을 봅니다.
:::

:::proof
**(1).** $f_0$은 $0$ 가까이에서 $0$이므로 $F$는 $\mathbb{R}$에서 두 번 연속미분가능하고, $s \ge 0$에서 $F(-s) = \varepsilon f_0(s)$, $F'(-s) = -\varepsilon f_0'(s)$이다($s = 0$에서는 모두 $0$이다). [[dalembert-formula|달랑베르 공식]]의 (1)에 의해 $t \ge 0$에서
$$
\begin{aligned}
u(0, t) &= \tfrac{1}{2}(1 + \varepsilon)f_0(ct), \\
\partial_1u(0, t) &= \tfrac{1}{2}(1 - \varepsilon)f_0'(ct)
\end{aligned}
$$
이다. 모든 $t \ge 0$에서 $\partial_1u(0, t) = \beta u(0, t)$라 하면 $[0, \infty)$에서 $(1 - \varepsilon)f_0' = \beta(1 + \varepsilon)f_0$이다. $\varepsilon = 1$이면 $2\beta f_0 = 0$이므로 $f_0 = 0$이 되어 모순이다. $\varepsilon \ne 1$이면 $\lambda = \frac{\beta(1 + \varepsilon)}{1 - \varepsilon}$으로 $f_0' = \lambda f_0$이다. 그러면 $e^{-\lambda s}f_0(s)$의 도함수가 $0$이므로 이 함수는 상수이고([[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)), $f_0(0) = 0$이므로 $f_0 = 0$이다. 이것도 모순이다.

**(2).** (i) $x = 0$에서 급수의 항은 모두 $0$이므로 합은 모든 $t$에서 $0$이다. $p$는 영함수가 아니므로 $u(0, t) = p(t) \ne 0$인 $t$가 있다.

(ii) 반직선의 경계에서 보낸 신호의 (1)에 의해, $\tau \ge 0$에서 $p(\tau)$이고 $\tau < 0$에서 $0$인 함수 $\Psi$로 $u(x, t) = \Psi(t - \frac{x}{c})$이다. $p(\tau) \ne 0$인 $\tau$ 전체의 [[infimum-exists|하한]]을 $a \ge 0$이라 하자. $\tau < a$이면 $\Psi(\tau) = 0$이고 연속성에 의해 $\Psi(a) = 0$이다. 또 모든 $\delta > 0$에서 $\Psi(\tau) \ne 0$인 $\tau \in (a, a + \delta)$가 있다.

그런 $N$과 $\varphi_j$, $\psi_j$가 있다고 하자. $i = 0, 1, \dots, N$에서 $y_i(t) = u(ci, t) = \Psi(t - i)$로 두면 $y_i$는 모두 $\psi_1, \dots, \psi_N$의 일차결합이다. $[0, \infty)$ 위의 함수 $y_0, \dots, y_N$이 [[linear-independence|일차독립]]임을 보이자. $\sum_i \alpha_iy_i = 0$이고 $\alpha_i$가 모두 $0$인 것은 아니라 하고, $\alpha_i \ne 0$인 가장 작은 $i$를 $i_0$이라 하자. $a + i_0 < t < a + i_0 + 1$이고 $i > i_0$이면 $t - i < a$이므로 $y_i(t) = 0$이다. 따라서 이 구간에서 $\alpha_{i_0}\Psi(t - i_0) = 0$인데, $\Psi(t - i_0) \ne 0$인 $t$가 그 안에 있으므로 모순이다. 따라서 [[dimension-of-subspace|부분공간의 차원]]의 (4)에 의해 $y_0, \dots, y_N$이 생성하는 공간의 차원은 $N + 1$이다. 그런데 이 공간은 차원이 $N$ 이하인, $\psi_1, \dots, \psi_N$이 생성하는 공간에 포함되므로 같은 항목의 (5)에 어긋난다.

**(3).** $u$가 해라는 것은 여러 차원의 파동방정식의 (3)의 (i)이고, $u(x, 0) = \cos x_1$, $\partial_tu(x, 0) = c\sin x_1$이다. 유일성은 키르히호프 공식의 (1)이다.

$m$이 자연수이고 $B_m = \{x : |x_i| < \pi m\}$이면 $|\cos x_1| \ge (\cos x_1)^2$이므로
$$
\begin{aligned}
&\int_{B_m} |\cos x_1|\,dx \\
&\ge (2\pi m)^2\int_{-\pi m}^{\pi m} (\cos s)^2\,ds \\
&= 4\pi^3m^3
\end{aligned}
$$
이다. $m$이 커지면 한없이 커지므로 $f$는 [[integral-on-an-open-set|절대적분가능]]하지 않다. $g$도 $\cos$을 $\sin$으로 바꾸면 같다.

[[method-of-spherical-means|구면 평균의 방법]]의 (1)의 (iii)에서 $\xi = (1, 0, 0)$, $r = ct \ne 0$으로 두면
$$
\begin{aligned}
t\,\mathsf{m}\bigl(f(x + ct\omega)\bigr) &= \cos x_1\,\frac{\sin ct}{c}, \\
t\,\mathsf{m}\bigl(g(x + ct\omega)\bigr) &= \sin x_1\sin ct
\end{aligned}
$$
이고 $t = 0$에서도 양쪽이 $0$으로 같다. 첫 식을 $t$로 미분해 둘째 식에 더하면
$$
\begin{aligned}
&\cos x_1\cos ct + \sin x_1\sin ct \\
&\quad = \cos(x_1 - ct)
\end{aligned}
$$
이다.

**(4).** (i) $\widetilde{f}$는 연속이므로 연속함수의 약한 해와 평행사변형 등식의 (5)에 의해 $u$는 연속인 약한 해이다. $\widetilde{f}$가 홀함수이고 주기가 $2$이므로 $u(0, t) = 0$이고, $\widetilde{f}(1 + s) = -\widetilde{f}(-1 - s) = -\widetilde{f}(1 - s)$이므로 $u(1, t) = 0$이다.

[[cosine-and-sine-series-examples|코사인 급수와 사인 급수의 예]]의 (2)에 의해 $|y| \le \pi$에서
$$
|y| = \frac{\pi}{2} - \frac{4}{\pi}\sum_{k=1}^{\infty} \frac{\cos(my)}{m^2}
$$
이다($m = 2k - 1$). $0 \le x \le 1$에서 $y = \pi x - \frac{\pi}{2}$로 두면 $|y| \le \frac{\pi}{2}$이고 $\cos(m\pi x - \frac{m\pi}{2}) = (-1)^{k-1}\sin(m\pi x)$이므로
$$
\begin{aligned}
f(x) &= \frac{1}{2} - \bigl|x - \tfrac{1}{2}\bigr| \\
&= \frac{4}{\pi^2}\sum_{k=1}^{\infty} \frac{(-1)^{k-1}\sin(m\pi x)}{m^2}
\end{aligned}
$$
이다. 오른쪽은 모든 실수 $x$에서 절대수렴하고 홀함수이며 주기가 $2$이므로 모든 실수 $x$에서 $\widetilde{f}(x)$와 같다. $\frac{1}{2}\bigl(\sin m\pi(x + ct) + \sin m\pi(x - ct)\bigr) = \cos(m\pi ct)\sin(m\pi x)$이므로 $u$의 급수를 얻는다. $|v_k| \le \frac{4}{\pi^2m^2}$이므로 절대수렴한다.

(ii) $v_k$는 사인과 코사인의 곱의 상수배이고, $\partial_t\partial_tv_k = -m^2\pi^2c^2v_k = c^2\,\partial_1\partial_1v_k$이다. 또
$$
\begin{aligned}
&\partial_1\partial_1v_k\bigl(\tfrac{1}{2}, 0\bigr) \\
&= -m^2\pi^2 \cdot \frac{4(-1)^{k-1}}{\pi^2m^2}\sin\frac{m\pi}{2} \\
&= -4
\end{aligned}
$$
이다. 항이 $0$으로 가지 않으므로 급수는 수렴하지 않는다.

(iii) $f$는 $x = \frac{1}{2}$에서 미분가능하지 않으므로 [[vibrating-string|양 끝을 붙잡은 줄]]의 (3)에 의해 그런 줄의 해는 없다.

**(5).** $i = \frac{N}{2}$라 하자. $F_i = \frac{1}{2}$, $F_{i \pm 1} = \frac{1}{2} - h$이므로 $(\delta^2F)_i = -2h$이고
$$
\begin{aligned}
U^1_i &= F_i + \tfrac{r^2}{2}(\delta^2F)_i \\
&= \tfrac{1}{2} - r^2h
\end{aligned}
$$
이다. $ck = rh < h \le \frac{1}{2}$이므로 $\frac{1}{2} \pm rh$는 $[0, 1]$에 들고
$$
\begin{aligned}
&u\bigl(\tfrac{1}{2}, k\bigr) \\
&= \tfrac{1}{2}\bigl(f(\tfrac{1}{2} + rh) + f(\tfrac{1}{2} - rh)\bigr) \\
&= \tfrac{1}{2} - rh
\end{aligned}
$$
이다. 차는 $rh - r^2h$이다. 모든 짝수 $N$에서 $r(1 - r)h \le Kh^2$이면 $r(1 - r) \le \frac{K}{N}$인데, $N$이 커지면 오른쪽이 $0$으로 가므로 $r(1 - r) > 0$에 어긋난다.

**(6).** $u_3(0, t) = 0$은 [[huygens-principle|하위헌스 원리]]의 (1)의 (i)에서 $R = 1$로 둔 것이다. $n = 2$이면 [[wave-equation-in-the-plane|평면의 파동방정식의 푸아송 공식]]의 (1)과 (2)에 의해, $ct > 1$일 때
$$
\begin{aligned}
&u_2(0, t) \\
&= \frac{1}{2\pi c}\int_{B(0, 1)} \tfrac{(1 - \lVert y \rVert^2)^3}{\sqrt{c^2t^2 - \lVert y \rVert^2}}\,dy \\
&= \frac{1}{c}\int_0^1 \frac{s(1 - s^2)^3}{\sqrt{c^2t^2 - s^2}}\,ds
\end{aligned}
$$
이다. 둘째 등식은 [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (3)과 $2\kappa_2 = 2\pi$이다. $0 \le s \le 1$에서 $\sqrt{c^2t^2 - 1} \le \sqrt{c^2t^2 - s^2} \le ct$이고 $\int_0^1 s(1 - s^2)^3\,ds = \frac{1}{8}$이므로 두 부등식을 얻는다.

**(7).** $u + v$는 두 번 연속미분가능하고
$$
\begin{aligned}
&\partial_t\partial_t(u + v) - c^2\operatorname{lap}(u + v) \\
&\quad = F(u) + F(v)
\end{aligned}
$$
이다. 따라서 $u + v$가 해인 것은 정확히 오른쪽이 모든 점에서 $F(u + v)$일 때이다. $F(s) = -s^3$이면 $F(u) + F(v) - F(u + v) = 3uv(u + v)$이다. $v = u$로 두면 이것은 $6u^3$이고, 모든 점에서 $0$인 것은 $u = 0$일 때뿐이다.
:::

## 예시와 반례

:::example[로뱅 벽에 맞게 고친 연장]
(1)의 실패는 거울상에 수를 곱하는 것만으로는 안 된다는 뜻이고, 연장이 아예 없다는 뜻은 아닙니다. $G = F' - \beta F$가 홀함수가 되도록 $x < 0$의 값을 정하면 됩니다. 달랑베르 공식에서
$$
\begin{aligned}
&\partial_1u(0, t) - \beta u(0, t) \\
&= \tfrac{1}{2}\bigl(G(ct) + G(-ct)\bigr) = 0
\end{aligned}
$$
이기 때문입니다.

$x > 0$에서 $G = f_0' - \beta f_0$이므로, $x < 0$에서 $G(x) = -(f_0' - \beta f_0)(-x)$로 두고 일계 방정식 $F' - \beta F = G$, $F(0) = 0$을 풉니다. 곧
$$
F(x) = e^{\beta x}\int_0^x e^{-\beta s}G(s)\,ds
$$
입니다. $f_0$이 $[a, b]$ 밖에서 $0$이므로 $G$는 연속미분가능하고 $F$는 두 번 연속미분가능합니다. $x < -b$에서는
$$
F(x) = -2\beta e^{\beta x}\int_a^b e^{\beta y}f_0(y)\,dy
$$
이므로, 예를 들어 $f_0 \ge 0$이면 $F$는 여기서 $0$이 아닙니다. 반사된 파동 뒤에 지수 꼴의 꼬리가 붙는 것입니다.
:::

:::example[꺾인 줄과 매끄러운 줄의 오차를 수로 견주기]
$c = 1$, $r = \frac{1}{2}$로 두고 $0 \le t \le 1$인 격자점 전체에서 도약법과 $\frac{1}{2}(\widetilde{f}(x + t) + \widetilde{f}(x - t))$의 차의 최댓값을 계산하면 다음과 같습니다. 둘째 칸은 (5)의 $f$이고, 셋째 칸은 [[one-wave-problem-by-three-methods|파동방정식의 한 문제를 여러 방법으로 풀기]]의 처음 모양 $(\sin \pi x)^3$입니다.

| $N$ | $\min\{x, 1 - x\}$ | $(\sin \pi x)^3$ |
|---|---|---|
| $20$ | $0.0268$ | $0.0145$ |
| $40$ | $0.0195$ | $0.00361$ |
| $80$ | $0.0120$ | $0.000904$ |
| $160$ | $0.00787$ | $0.000226$ |

간격을 반으로 줄일 때마다 오른쪽은 $\frac{1}{4}$ 가까이로 줄지만 왼쪽은 그보다 훨씬 느리게 줄어듭니다. 오른쪽은 [[convergence-of-the-leapfrog-scheme|도약법의 안정성과 수렴]]의 (6)이 말하는 대로입니다. 왼쪽이 정확히 어떤 거듭제곱으로 주는지는 이 강의에서 증명하지 않습니다. (5)가 말하는 것은 $h^2$일 수 없다는 것까지입니다. $r = 1$로 두면 왼쪽도 격자점에서 오차가 없습니다([[leapfrog-scheme|파동방정식의 도약법]]의 (3)의 (i)).
:::

:::counterexample[두 번 미분한 급수가 수렴해도 이계도함수는 아니다]
(4)의 (ii)를 보고 "두 번 미분한 급수가 점마다 수렴하기만 하면 괜찮다"고 생각하기 쉽습니다. 포물선 $x(1 - x)$에서 놓은 줄은 그렇지 않다는 것을 보입니다. 그 급수는
$$
\frac{8}{\pi^3}\sum_{k=1}^{\infty} \frac{\cos(m\pi ct)\sin(m\pi x)}{m^3}
$$
이고, 두 번 미분한 급수는
$$
\begin{aligned}
&-\frac{4}{\pi}\sum_{k=1}^{\infty} \frac{1}{m}\bigl(\sin m\pi(x + ct) \\
&\qquad + \sin m\pi(x - ct)\bigr)
\end{aligned}
$$
입니다. $\frac{4}{\pi}\sum_k \frac{\sin m\pi y}{m}$는 사각파의 급수이므로 [[dirichlet-convergence-at-a-jump|점프에서의 수렴]]의 (1)에 의해 모든 실수 $y$에서 수렴합니다. 그래서 두 번 미분한 급수도 모든 점에서 수렴합니다. 그런데 $x - ct$와 $x + ct$ 가운데 정확히 하나가 정수인 점에서는 급수의 합 $W$의 이계도함수 $\partial_1\partial_1W$가 없습니다. 길이가 $\pi$인 줄로 적은 것이 [[wave-equation-examples|파동방정식의 예]]의 (3)입니다. 점마다의 수렴이 아니라 고른 수렴처럼 항별 미분을 허락하는 조건이 있어야 합니다.
:::

:::counterexample[꼭지각이 맞지 않는 쐐기]
디리클레 벽이어도 반사가 안 될 때가 있습니다. 꼭지각이 $\frac{2\pi}{3}$인 쐐기에서는 두 벽에 번갈아 세 번 반사한 거울상이 부호가 바뀐 채 쐐기 안으로 들어옵니다. [[reflection-method-for-waves|반사와 영상]]의 (3)의 (ii)가 이런 쐐기에서는 벽마다 홀인 연장을 갖지 못하는 자료가 있다는 것을 보입니다. 로뱅 벽에서는 거울상에 곱할 수가 없었고, 여기서는 벽마다 곱할 수는 있지만 서로 어긋납니다.
:::

## 확인 질문

:::check[(1)에서 $\beta = 0$이면 증명의 어느 걸음이 달라지는가?]
$\beta = 0$이면 $(1 - \varepsilon)f_0' = 0$이고, $\varepsilon = 1$일 때 모순이 생기지 않습니다. 노이만 조건의 짝연장입니다. $\beta \ne 0$이라는 가정은 $\varepsilon = 1$인 경우를 없앨 때 쓰였습니다.
:::

:::check[(2)의 (ii)는 길이가 $1$이고 양 끝을 붙잡은 줄에도 성립하는가?]
모든 해에 대해서는 아닙니다. $\cos(\pi ct)\sin(\pi x)$는 곱 하나입니다. 그러나 (4)의 $u$처럼 사인 계수가 무한히 많이 $0$이 아니면 유한 개의 곱의 합으로는 안 됩니다. 줄에서 변수분리가 통하는 것은 유한 합으로 충분해서가 아니라, 경계조건이 동차이고 영역이 유계여서 셀 수 있는 정상파의 급수로 모든 자료를 적을 수 있기 때문입니다.
:::

:::check[(7)의 $F(s) = -s^3$에서 자료를 나누어 풀 수 없다면 무엇부터 해야 하는가?]
직선이라면 먼저 [[semilinear-wave-equation-on-the-line|1차원 반선형 파동방정식의 국소 존재]]의 고정점으로 짧은 시간의 해를 얻습니다. 그다음 에너지가 해의 크기를 누르는지 봅니다. $F(s) = -s^3$의 퍼텐셜 $\frac{1}{4}s^4$은 $0$ 이상이므로, 초깃값이 어떤 구간 밖에서 $0$이면 [[global-solutions-of-a-defocusing-wave-equation|에너지가 막아 주는 반선형 파동방정식의 전체 해]]의 (2)에 의해 해가 모든 시각 $t \ge 0$에 있습니다.
:::
