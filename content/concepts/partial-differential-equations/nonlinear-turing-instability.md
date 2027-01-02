---
title: 비선형 방정식의 튜링 불안정성
title_en: Nonlinear Turing Instability
aliases: [튜링 불안정성과 비선형 방정식, 선형화한 불안정에서 비선형 불안정으로, 가장 빨리 자라는 물결, 선형화 안정성 원리, nonlinear instability, fastest growing mode, linearized instability implies nonlinear instability]
kind: theorem
field: partial-differential-equations
msc: ["35B35", "35K57", "35B36"]
level: grad
summary: 구간에서 선형화한 방정식에 자라는 코사인 꼴의 물결이 있으면 본래의 비선형 방정식에서도 고른 상태가 불안정하다는 것을 증명한다. 아무리 작은 흔들림도 정해진 크기까지 자라고, 그때까지의 모양은 가장 빨리 자라는 물결이다. 모든 물결이 줄어들면 고른 상태는 안정하다.
requires: [turing-instability-in-reaction-diffusion, turing-instability-criterion, reflection-method-for-reaction-diffusion, global-existence-for-reaction-diffusion-systems, large-diffusion-forces-homogeneity, energy-functional-for-reaction-diffusion, stability-of-linear-systems, linear-system-existence-and-uniqueness, gronwall-inequality, uniqueness-of-fourier-coefficients, fourier-cosine-and-sine-series, weierstrass-m-test, second-order-taylor-theorem-in-rn, complex-roots-of-characteristic-polynomial, classical-reaction-diffusion-systems, parameter-integrals-over-open-sets]
proof: full
sources:
  - ref: dilao-reaction-diffusion-morphogenesis
    loc: "II.A절 식 (7), (8) (p.5), 식 (9)–(12)와 그 아래 문단 (p.6), 튜링 불안정성의 정의 (p.7)"
    checked: original
    note: "출처에서 본 것은 반응확산 방정식 (7)과 선형화 (8), 노이만 조건에서의 코사인 꼴의 해, 모든 물결의 고윳값의 실수부의 상한 Λ (12), 그리고 불안정한 물결이 비선형 방정식의 해의 대칭을 깨뜨린다는 설명이다. Λ는 이 항목의 가장 큰 증가율에 해당한다. (1)–(4)의 진술과 증명은 이 사이트에서 썼다."
  - ref: krause-et-al-turing-systems
    loc: "2절 (a)의 끝 (p.5), 3절 (a) Figure 1 의 설명 (p.8)"
    checked: original
    note: "p.5 는 실수부가 양수인 물결이 처음에는 지수함수로 자라지만, 선형 이론은 그 뒤의 모양을 말해 주지 않으며 불안정한 물결이 여럿이면 서로 겨룬다고 적는다. 확인 질문 '(2)에서 자라기는 하지만 가장 빠르지는 않은 물결로 시작하면 증명의 어디가 달라집니까?'와 같은 발상이다. 예시 '슈나켄베르크 모형에서 자라는 물결'은 Figure 1 에서 계산한 것과 같은 모형이며, 상수와 영역은 다르다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\ell > 0$, $d_1, d_2 > 0$이고 $f : \mathbb{R}^2 \to \mathbb{R}^2$는 두 번 연속미분가능하며 $f(q) = 0$이다. $J = Df(q)$는 $\operatorname{tr} J < 0 < \det J$를 만족한다. 곧 공간이 없는 방정식에서 $q$는 점근 안정이다. $[0, \ell]$에서 노이만 조건을 준
$$
\begin{aligned}
&\partial_tu_i = d_i\partial_x\partial_xu_i + f_i(u) \\
&\qquad (i = 1, 2)
\end{aligned} \quad (\mathrm{R})
$$
의 [[reflection-method-for-reaction-diffusion|상자의 문제의 해]]를 본다. $D = \operatorname{diag}(d_1, d_2)$이고, 정수 $k \ge 0$마다 $\rho(k) = (k\pi/\ell)^2$, $J_{\rho(k)} = J - \rho(k)D$는 [[turing-instability-in-reaction-diffusion|확산이 만드는 불안정]]의 것이다. $y \in \mathbb{R}^2$의 크기는 $|y| = \max(|y_1|, |y_2|)$로, $[0, \ell]$에서 연속인 $w$의 크기는 $|w|_\infty = \max_x|w(x)|$로 잰다. 시각 $t$에서의 함수를 $w(t)$로 쓴다.

**가장 큰 증가율.** 모든 $k \ge 0$에 걸친 $J_{\rho(k)}$의 [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]의 실수부 가운데 가장 큰 것을 $\Lambda_0$이라 한다(아래 증명에서 최댓값이 있음을 보인다). $\Lambda_0 > 0$이면 $\Lambda_0$은 어떤 $k_0 \ge 1$에서 $J_{\rho(k_0)}$의 고윳값이다. 그때 $J_{\rho(k_0)}v = \Lambda_0v$, $|v| = 1$인 $v$를 잡고
$$
\phi(x) = v\cos\frac{k_0\pi x}{\ell}
$$
로 둔다. 다음이 성립한다.

1. (**선형방정식의 어림**) $\varrho > \Lambda_0$이면 $\ell$, $D$, $J$, $\varrho$만으로 정해지는 $C_\varrho \ge 1$이 있다. $T > 0$, $g : [0, \ell] \times [0, T] \to \mathbb{R}^2$가 연속이고, 연속함수 $w : [0, \ell] \times [0, T] \to \mathbb{R}^2$의 성분이 $C^{2,1}([0, \ell] \times (0, T])$에 들며
   $$
   \begin{gathered}
   \partial_tw = D\partial_x\partial_xw + Jw + g, \\
   \partial_xw(0, t) = \partial_xw(\ell, t) = 0
   \end{gathered}
   $$
   이 $0 < t \le T$에서 성립하면, $0 \le t \le T$에서
   $$
   \begin{aligned}
   &|w(t)|_\infty \le C_\varrho e^{\varrho t}|w(0)|_\infty \\
   &\quad + C_\varrho\int_0^t e^{\varrho(t - s)}|g(s)|_\infty\,ds
   \end{aligned}
   $$
   이다.
2. (**불안정**) $\Lambda_0 > 0$이라 하자. $f$, $q$, $D$, $\ell$만으로 정해지는 $\delta_0 \in (0, \frac{1}{2}]$가 있어, $0 < \varepsilon < \delta_0$이면 처음 값이 $q + \varepsilon\phi$인 (R)의 해 $u$가 시각
   $$
   t_\varepsilon = \frac{1}{\Lambda_0}\ln\frac{\delta_0}{\varepsilon}
   $$
   까지 있고 $|u(t_\varepsilon) - q|_\infty \ge \frac{\delta_0}{2}$이다.
3. (**그때까지의 모양**) (2)에서 $0 \le t \le t_\varepsilon$이면
   $$
   \begin{aligned}
   &|u(t) - q - \varepsilon e^{\Lambda_0t}\phi|_\infty \\
   &\quad \le \frac{(\varepsilon e^{\Lambda_0t})^2}{2\delta_0}
   \end{aligned}
   $$
   이다. $|v_i| = 1$인 성분에서는 $|u_i(0, t_\varepsilon) - u_i(\ell/k_0, t_\varepsilon)| \ge \delta_0$이다.
4. (**모든 물결이 줄어들면**) $\Lambda_0 < 0$이고 $\Lambda_0 < \varrho < 0$이면, $C = C_\varrho$에 대하여 $\varepsilon_0 > 0$이 있어, $|u_0 - q|_\infty < \varepsilon_0$인 모든 연속인 처음 값 $u_0$에서 (R)의 해는 모든 시각에 있고
   $$
   |u(t) - q|_\infty \le 2Ce^{\varrho t}|u_0 - q|_\infty
   $$
   이다.
:::

:::english
Let $\ell > 0$, $d_1, d_2 > 0$, let $f : \mathbb{R}^2 \to \mathbb{R}^2$ be twice continuously differentiable with $f(q) = 0$, and let $J = Df(q)$ satisfy $\operatorname{tr} J < 0 < \det J$; thus $q$ is asymptotically stable for the equation without space. Consider solutions of the box problem for (R): $\partial_tu_i = d_i\partial_x\partial_xu_i + f_i(u)$ ($i = 1, 2$) on $[0, \ell]$ with Neumann conditions. Let $D = \operatorname{diag}(d_1, d_2)$ and, for integers $k \ge 0$, $\rho(k) = (k\pi/\ell)^2$ and $J_{\rho(k)} = J - \rho(k)D$. Write $|y| = \max(|y_1|, |y_2|)$ for $y \in \mathbb{R}^2$ and $|w|_\infty = \max_x|w(x)|$ for continuous $w$ on $[0, \ell]$, and $w(t)$ for the function at time $t$.

**The largest growth rate.** Let $\Lambda_0$ be the largest real part of the complex roots of the characteristic polynomials of $J_{\rho(k)}$ over all $k \ge 0$ (the proof shows that the maximum exists). If $\Lambda_0 > 0$, then $\Lambda_0$ is an eigenvalue of $J_{\rho(k_0)}$ for some $k_0 \ge 1$. In that case take $v$ with $J_{\rho(k_0)}v = \Lambda_0v$, $|v| = 1$ and put $\phi(x) = v\cos\frac{k_0\pi x}{\ell}$. Then:

1. (**Estimate for the linear equation**) For $\varrho > \Lambda_0$ there is $C_\varrho \ge 1$ depending only on $\ell$, $D$, $J$, $\varrho$ such that the following holds. Let $T > 0$, let $g : [0, \ell] \times [0, T] \to \mathbb{R}^2$ be continuous, and let the continuous function $w : [0, \ell] \times [0, T] \to \mathbb{R}^2$ have components in $C^{2,1}([0, \ell] \times (0, T])$ and satisfy $\partial_tw = D\partial_x\partial_xw + Jw + g$, $\partial_xw(0, t) = \partial_xw(\ell, t) = 0$ for $0 < t \le T$. Then $|w(t)|_\infty \le C_\varrho e^{\varrho t}|w(0)|_\infty + C_\varrho\int_0^t e^{\varrho(t - s)}|g(s)|_\infty\,ds$ for $0 \le t \le T$.
2. (**Instability**) Let $\Lambda_0 > 0$. There is $\delta_0 \in (0, \frac{1}{2}]$ depending only on $f$, $q$, $D$, $\ell$ such that for $0 < \varepsilon < \delta_0$ the solution $u$ of (R) with initial value $q + \varepsilon\phi$ exists up to the time $t_\varepsilon = \frac{1}{\Lambda_0}\ln\frac{\delta_0}{\varepsilon}$ and $|u(t_\varepsilon) - q|_\infty \ge \frac{\delta_0}{2}$.
3. (**The shape until then**) In (2), for $0 \le t \le t_\varepsilon$, $|u(t) - q - \varepsilon e^{\Lambda_0t}\phi|_\infty \le (\varepsilon e^{\Lambda_0t})^2/(2\delta_0)$. For a component with $|v_i| = 1$, $|u_i(0, t_\varepsilon) - u_i(\ell/k_0, t_\varepsilon)| \ge \delta_0$.
4. (**When all waves decay**) If $\Lambda_0 < 0$ and $\Lambda_0 < \varrho < 0$, then with $C = C_\varrho$ there is $\varepsilon_0 > 0$ such that for every continuous initial value $u_0$ with $|u_0 - q|_\infty < \varepsilon_0$ the solution of (R) exists for all times and $|u(t) - q|_\infty \le 2Ce^{\varrho t}|u_0 - q|_\infty$.
:::

## 직관

고른 상태에 아주 작은 물결을 얹습니다. 선형화한 방정식에 따르면 어떤 물결은 지수적으로 자랍니다. 그런데 본래의 방정식에는 버린 항이 있습니다. 그 항이 물결을 붙잡지는 않을까요?

물결의 크기가 $A$이면 버린 항의 크기는 $A^2$의 상수배 이하입니다. $A$가 작은 동안에는 견줄 것이 못 됩니다. 걱정할 것은 하나입니다. 버린 항이 다른 물결들을 만들어 내고, 그것들이 저마다 자라 본래의 물결을 덮는 일입니다. 그러나 다른 물결은 아무리 빨라도 본래의 물결보다 빨리 자라지 못합니다. 본래의 물결을 가장 빨리 자라는 것으로 골랐기 때문입니다. 버린 항의 상계는 그 비율의 두 배로 커지므로, 옛날에 생긴 오차가 자라는 것보다 새로 생기는 몫이 더 빨리 커지고 쌓인 오차는 $A^2$의 상수배에 머뭅니다.

그래서 $A$가 정해진 크기 $\delta_0$에 이를 때까지는 선형화한 방정식의 그림이 맞습니다. 그 뒤에 무늬가 어떤 모양으로 자리 잡는지는 이 정리가 말하지 않습니다.

## 증명

:::idea
(1)이 준비의 전부이다. 짧은 시간의 어림은 비교로, 긴 시간의 어림은 코사인 계수로 얻고, $g$가 있는 경우는 시간을 잘게 나누어 이어 붙인다. (2)–(4)는 이차의 나머지를 $g$로 보고, 바라는 부등식이 처음 깨지는 시각이 없음을 보인다.
:::

:::hint
$t \ge 1$이면 큰 $k$의 계수는 $e^{-d\rho(k)/2}$을 곱한 만큼 작다. 남는 것은 유한 개의 행렬 지수이다.
:::

:::hint
시간을 길이 $h$인 토막으로 나눈다. 토막 하나에서 $g$가 만드는 차이는 그 토막에서의 $|g|_\infty$의 적분의 상수배 이하이고, 그 뒤에는 $g$ 없는 방정식에 따라 움직인다.
:::

:::hint
(2)에서 $\varrho = \frac{3}{2}\Lambda_0$으로 둔다. $e^{\varrho(t - s)}e^{2\Lambda_0s}$의 적분은 $e^{2\Lambda_0t}$의 상수배 이하이다.
:::

:::proof
$d = \min(d_1, d_2)$라 하자.

**$\Lambda_0$.** [[large-diffusion-forces-homogeneity|확산이 세면 해는 고르게 된다]]의 (4)에 의해 $J_{\rho(k)}$의 근의 실수부는 $\lVert J \rVert_{\mathrm{op}} - d\rho(k)$ 이하이고 이것은 $k \to \infty$일 때 $-\infty$로 간다. 그래서 $k = 0$의 것보다 큰 실수부는 유한 개의 $k$에서만 나오고 최댓값이 있다. $\Lambda_0 > 0$이면 [[turing-instability-criterion|튜링 불안정성의 판정]]의 (1)에 의해 그 근은 $\det J_{\rho(k_0)} < 0$인 $k_0$의 양수인 고윳값이다. $\det J_0 = \det J > 0$이므로 $k_0 \ge 1$이다.

**1의 증명.** *첫째 단계: 짧은 시간.* $\mathcal{J} = \max_i\sum_j|J_{i,j}|$라 하자. $g$와 $w$는 콤팩트 집합에서 고르게 연속이므로 $|g(s)|_\infty$와 $|w(s)|_\infty$는 $s$의 연속함수이다. $G = Jw + g$로 두면 $w_i$는 $\partial_tw_i = d_i\partial_x\partial_xw_i + G_i(x, t)$의 해이고
$$
\pm\Bigl(|w(0)|_\infty + \int_0^t |G(s)|_\infty\,ds\Bigr)
$$
는 이 방정식의 윗해와 아랫해이다. 반사법의 (5)의 (i)에 의해 $|w(t)|_\infty$는 괄호 안의 값 이하이고, $|G(s)|_\infty \le \mathcal{J}|w(s)|_\infty + |g(s)|_\infty$이므로 [[gronwall-inequality|그론월 부등식]]의 (1)에 의해
$$
\begin{aligned}
&|w(t)|_\infty \le e^{\mathcal{J}t}\Bigl(|w(0)|_\infty \\
&\qquad + \int_0^t |g(s)|_\infty\,ds\Bigr) \quad (\mathrm{A})
\end{aligned}
$$
이다.

*둘째 단계: $g = 0$인 경우.* 반응항 $Jy$는 일차로 자라므로 [[global-existence-for-reaction-diffusion-systems|모든 시간의 존재를 얻는 네 가지 방법]]의 (1)에 의해, 연속인 $\varphi : [0, \ell] \to \mathbb{R}^2$마다 처음 값이 $\varphi$이고 반응항이 $Jy$인 노이만 문제의 해가 모든 시각에 있다. 시각 $t$의 값을 $S(t)\varphi$로 쓴다. 해가 하나뿐이므로 $S(t)$는 선형이고 $S(t + s) = S(t)S(s)$이다. $|S(t)\varphi|_\infty \le C'e^{\varrho t}|\varphi|_\infty$인 $C' \ge 1$이 있음을 보이자. $t \le 1$이면 $(\mathrm{A})$에서 나온다. $t \ge 1$이라 하자.
$$
c_k(t) = \int_0^\ell (S(t)\varphi)(x)\cos\frac{k\pi x}{\ell}\,dx
$$
는 $[0, \infty)$에서 연속이고([[parameter-integrals-over-open-sets|매개변수 적분]]의 (1)), $t > 0$에서 미분할 수 있으며(같은 항목의 (4)), $\cos\frac{k\pi x}{\ell}$의 도함수도 양 끝에서 $0$이므로 [[energy-functional-for-reaction-diffusion|반응확산 방정식의 에너지]]의 (7)을 두 번 써서 $c_k' = J_{\rho(k)}c_k$를 얻는다. [[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]에 의해 $c_k(t) = \exp(tJ_{\rho(k)})c_k(0)$이고, $\lVert c_k(0) \rVert \le 2\ell|\varphi|_\infty$이다. $\rho(k) \to \infty$이므로 $k_1 \ge 1$을 $k \ge k_1$이면 $\lVert J \rVert_{\mathrm{op}} - d\rho(k) \le \varrho - \frac{d}{2}\rho(k)$가 되게 잡는다. 이때 확산이 세면 해는 고르게 된다의 (4)에 의해
$$
\begin{aligned}
\lVert c_k(t) \rVert &\le 2\ell e^{\varrho t}e^{-\frac{d}{2}\rho(k)t}|\varphi|_\infty \\
&\le 2\ell e^{\varrho t}e^{-\frac{d}{2}\rho(k)}|\varphi|_\infty
\end{aligned}
$$
이다. $k < k_1$이면 $J_{\rho(k)} - \varrho I$의 근의 실수부는 모두 음수이므로 [[stability-of-linear-systems|선형 연립 방정식의 점근 안정]]의 (2)에 의해 $\lVert c_k(t) \rVert$는 $e^{\varrho t}|\varphi|_\infty$의 상수배 이하이다. $\sum_k e^{-\frac{d}{2}\rho(k)}$는 수렴하므로 급수
$$
\frac{c_0(t)}{\ell} + \frac{2}{\ell}\sum_{k=1}^\infty c_k(t)\cos\frac{k\pi x}{\ell}
$$
는 [[weierstrass-m-test|바이어슈트라스 M 판정법]]에 의해 $x$에 대해 고르게 수렴하고 그 합은 크기가 $C'e^{\varrho t}|\varphi|_\infty$ 이하인 연속함수이다. $x = \ell\vartheta/\pi$로 바꾸고 $\vartheta$의 짝인 주기적 연장을 보면, 이 합과 $S(t)\varphi$는 [[fourier-cosine-and-sine-series|코사인 급수]]의 계수가 모두 같다. 연속함수이므로 [[uniqueness-of-fourier-coefficients|푸리에 계수의 유일성]]의 (1)에 의해 둘은 같다.

*셋째 단계: 이어 붙이기.* $0 < t \le T$를 고정하고 자연수 $N$에 대하여 $h = t/N$, $I_j = [(j - 1)h, jh]$라 하자.
$$
y_j = w(jh) - S(h)w((j - 1)h)
$$
로 두면, $I_j$에서 $w$와 $g$ 없는 해의 차는 시작할 때 $0$이고 같은 $g$를 갖는 방정식의 해이므로 $(\mathrm{A})$에 의해 $|y_j|_\infty \le e^{\mathcal{J}h}\int_{I_j}|g(s)|_\infty\,ds$이다. 차례로 넣으면
$$
\begin{aligned}
w(t) &= S(t)w(0) \\
&\quad + \sum_{j=1}^N S((N - j)h)y_j
\end{aligned}
$$
이다. $s \in I_j$이면 $(N - j)h$와 $t - s$의 차는 $h$ 이하이므로 $e^{\varrho(N - j)h} \le e^{|\varrho|h}e^{\varrho(t - s)}$이고
$$
\begin{aligned}
&|w(t)|_\infty \le C'e^{\varrho t}|w(0)|_\infty \\
&\ + C'e^{(\mathcal{J} + |\varrho|)h}\int_0^t e^{\varrho(t - s)}|g(s)|_\infty\,ds
\end{aligned}
$$
이다. $N \to \infty$로 보내면 $C_\varrho = C'$으로 (1)을 얻는다.

**2, 3의 증명.** $f$가 두 번 연속미분가능하므로 [[second-order-taylor-theorem-in-rn|다변수 이계 테일러 정리]]의 (1)에 의해 $K > 0$이 있어 $|y| \le 1$이면 $\mathcal{N}(y) = f(q + y) - Jy$의 크기가 $K|y|^2$ 이하이다. $\lambda = \Lambda_0$, $\varrho = \frac{3}{2}\lambda$, $C = C_\varrho$라 하고
$$
\delta_0 = \min\Bigl(\frac{1}{2},\ \frac{\lambda}{16CK}\Bigr)
$$
로 둔다. $0 < \varepsilon < \delta_0$이고 $A(t) = \varepsilon e^{\lambda t}$라 하자. $t \le t_\varepsilon$인 것은 $A(t) \le \delta_0$인 것과 같다. $A(t)\phi$는 $g = 0$인 선형방정식의 해이므로 $e(t) = u(t) - q - A(t)\phi$는 $e(0) = 0$이고 $g = \mathcal{N}(u - q)$인 (1)의 방정식을 만족한다.

$0 < t_1 < T^*$, $t_1 \le t_\varepsilon$이고 $[0, t_1]$에서 $|u - q|_\infty \le 2A$라 하자. $2A \le 2\delta_0 \le 1$이므로 $|g(s)|_\infty \le 4KA(s)^2$이고, $0 \le t \le t_1$에서
$$
\begin{aligned}
|e(t)|_\infty &\le 4CK\varepsilon^2\int_0^t e^{\frac{3}{2}\lambda(t - s)}e^{2\lambda s}\,ds \\
&\le \frac{8CK}{\lambda}A(t)^2 \le \frac{A(t)^2}{2\delta_0} \\
&\le \frac{A(t)}{2}
\end{aligned}
$$
이다. 그러면 $|\phi|_\infty = 1$이므로 $|u - q|_\infty \le \frac{3}{2}A < 2A$이다. 처음에 $|u - q|_\infty = \varepsilon < 2A(0)$이고 양쪽이 연속이므로, $|u - q|_\infty \le 2A$는 $t_\varepsilon$ 이하이고 $T^*$보다 작은 모든 시각에 성립한다(처음으로 깨지는 시각이 있으면 그 시각까지 위의 논증을 써서 어긋난다). 그동안 $u$는 유계이므로 반사법의 (1)에 의해 $T^* > t_\varepsilon$이고, (3)의 첫 부등식이 $[0, t_\varepsilon]$에서 성립한다.

$t = t_\varepsilon$에서는 $A = \delta_0$이므로 $|e|_\infty \le \frac{\delta_0}{2}$이고, $|u - q|_\infty \ge |\delta_0\phi|_\infty - \frac{\delta_0}{2} = \frac{\delta_0}{2}$이다. $|v_i| = 1$이면 $\phi_i(0) - \phi_i(\ell/k_0) = 2v_i$이므로 $|u_i(0, t_\varepsilon) - u_i(\ell/k_0, t_\varepsilon)| \ge 2\delta_0 - 2 \cdot \frac{\delta_0}{2} = \delta_0$이다.

**4의 증명.** 위의 $K$에 대하여
$$
\varepsilon_0 = \min\Bigl(\frac{1}{2C},\ \frac{|\varrho|}{4C^2K}\Bigr)
$$
로 두고 $\varepsilon = |u_0 - q|_\infty < \varepsilon_0$이라 하자. $\varepsilon = 0$이면 $u = q$이다. $\varepsilon > 0$이고 $[0, t_1]$에서 $|u - q|_\infty \le 2C\varepsilon e^{\varrho t}$이면 이 값은 $1$ 이하이므로, $w = u - q$, $g = \mathcal{N}(w)$로 (1)을 써서
$$
\begin{aligned}
&|w(t)|_\infty \le C\varepsilon e^{\varrho t} \\
&\quad + 4C^3K\varepsilon^2\int_0^t e^{\varrho(t - s)}e^{2\varrho s}\,ds \\
&\ \le C\varepsilon e^{\varrho t}\Bigl(1 + \frac{4C^2K\varepsilon}{|\varrho|}\Bigr) \\
&\ < 2C\varepsilon e^{\varrho t}
\end{aligned}
$$
이다. 처음에 $\varepsilon < 2C\varepsilon$이므로 앞과 같은 논증으로 부등식은 $T^*$보다 작은 모든 시각에 성립하고, $u$가 유계이므로 $T^* = \infty$이다.
:::

## 예시와 반례

:::example[슈나켄베르크 모형에서 자라는 물결]
[[classical-reaction-diffusion-systems|슈나켄베르크 모형]]에서 $a = 0.1$, $b = 0.9$, $d_1 = 1$, $d_2 = 10$이고 $\ell = \sqrt{3}\pi$라 합시다. $q = (1, 0.9)$이고 $\rho(k) = \frac{k^2}{3}$입니다.
$$
\begin{aligned}
J &= \begin{pmatrix} 0.8 & 1 \\ -1.8 & -1 \end{pmatrix}, \\
\det J_\rho &= 10\rho^2 - 7\rho + 1 \\
&= (5\rho - 1)(2\rho - 1)
\end{aligned}
$$
이므로 행렬식이 음수인 것은 $\frac{1}{5} < \rho < \frac{1}{2}$일 때이고, 여기에 드는 $\rho(k)$는 $\rho(1) = \frac{1}{3}$뿐입니다. $J_{1/3}$의 행렬식은 $-\frac{2}{9}$, 대각합은 $-\frac{58}{15}$이므로 $\Lambda_0 \approx 0.05664$이고 $v \approx (1, -0.4100)$입니다. 선형화한 방정식에서 물결이 열 배로 자라는 데에 시간이 약 $40.7$ 걸립니다.

$\varepsilon = 0.001$로 방정식을 수치로 풀어 $|u - q|_\infty$를 $\varepsilon e^{\Lambda_0t}$와 견주면 다음과 같습니다.

| $t$ | $\varepsilon e^{\Lambda_0t}$ | 계산한 크기 |
|---|---|---|
| $40$ | $0.00964$ | $0.00964$ |
| $80$ | $0.0929$ | $0.0911$ |
| $120$ | $0.895$ | $0.388$ |
| $400$ | (매우 크다) | $0.432$ |

처음에는 선형화한 방정식의 값과 거의 같습니다. 크기가 $0.1$을 넘으면 버린 항이 드러나고, 이 계산에서는 성장이 멈춰 고르지 않은 상태가 남습니다. 멈춘다는 것은 계산의 결과이고 (2)와 (3)의 결론이 아닙니다.
:::

:::counterexample[같은 모형이라도 구간이 짧으면]
위의 예시에서 $\ell < \sqrt{2}\pi$이면 $k \ge 1$인 모든 $\rho(k)$가 $\frac{1}{2}$보다 크고 모든 $J_{\rho(k)}$의 행렬식이 양수이므로 $\Lambda_0 < 0$입니다. (4)에 의해 고른 상태는 안정합니다. $(J, D)$에 튜링 불안정성이 있다는 것만으로는 그 구간에서 무늬가 자란다고 말할 수 없습니다. $\ell = \sqrt{2}\pi$이면 $\Lambda_0 = 0$이고 (2)도 (4)도 말하지 않습니다.
:::

## 확인 질문

:::check[(2)에서 자라기는 하지만 가장 빠르지는 않은 물결로 시작하면 증명의 어디가 달라집니까?]
그 물결의 증가율이 $\lambda' < \Lambda_0$이면 (1)에서 쓸 수 있는 $\varrho$는 $\Lambda_0$보다 커야 합니다. $\varrho < 2\lambda'$으로 잡을 수 있을 때만, 곧 $\Lambda_0 < 2\lambda'$일 때만 같은 계산이 오차를 $A^2$의 상수배로 누릅니다. 그렇지 않으면 버린 항이 만든 더 빠른 물결이 먼저 커지는 것을 이 계산으로 막을 수 없습니다.
:::

:::check[처음 값이 상수이면 어떻게 됩니까?]
해는 $x$에 따르지 않고 공간이 없는 방정식을 따릅니다. $q$에 충분히 가까운 상수에서 출발하면 $q$로 돌아옵니다. (2)는 이것과 어긋나지 않습니다. 얼마든지 가까운 곳에 멀어지는 처음 값이 있다는 말이지, 모든 처음 값이 멀어진다는 말이 아닙니다.
:::
