---
title: 거꾸로 푸는 문제의 정칙화
title_en: Regularization of the Backward Heat Problem
aliases: [거꾸로 된 열방정식의 정칙화, 스펙트럼 끊기, 준가역법, 잘 놓이지 않은 문제, regularization of an ill-posed problem, spectral cut-off, quasi-reversibility, backward heat equation]
kind: method
field: partial-differential-equations
msc: ["35R25", "35R30", "35K05"]
level: grad
summary: "지금의 온도를 재어 과거의 온도를 되찾는 문제에서는 잔물결의 오차가 엄청나게 커진다. 처음 온도의 크기에 한계를 알면, 오차의 크기에 맞추어 잔물결을 버리고 나머지만 되돌린다. 얻는 정확도와 그것이 어떤 방법으로도 상수배 넘게는 좋아지지 않는 까닭, 처음 시각에서 막히는 까닭을 적는다."
requires: [euclidean-metric-on-rn, open-set-in-metric-space, l2-space-of-an-open-set, dirichlet-eigenvalues-of-a-bounded-open-set, orthonormal-basis-of-a-hilbert-space, dirichlet-heat-problem-on-a-domain, backward-uniqueness-for-the-heat-equation, natural-logarithm, real-power, exponential-function, exponential-power-series]
sources:
  - ref: jakobsen-introduction-to-pdes
    loc: "7.6절 Stability theory, energy conservation and dispersion 의 거꾸로 된 열방정식 (pp.96–97)"
    checked: original
    note: "출처는 거꾸로 된 열방정식의 해가 자료에 연속으로 따르지 않음을 e^{ikx+λt} 꼴의 해로 보인다. 유계 영역에서는 (1)이 같은 말이다. 잔물결을 버리는 방법과 준가역법의 틀은 널리 알려진 것이고, 오차의 상수와 (3)의 증명은 이 사이트에서 썼다."
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, Addendum 절 (heat.tex:1793–1800)"
    checked: original
    note: "출처는 열방정식이 t 를 −t 로 바꾸면 그대로가 아니고 시각을 거슬러 갈 수 없다고 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\Omega \subseteq \mathbb{R}^n$은 공집합이 아닌 유계 [[open-set-in-metric-space|열린집합]]이다. $\mathbf{L}^2(\Omega)$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $(\lambda_k)_{k \in \mathbb{N}}$과 정규직교 기저 $(e_k)$는 [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 것이다. $f \in \mathbf{L}^2(\Omega)$와 $f_k = \langle f, e_k \rangle$에 대하여
$$
u(t) = \sum_{k=1}^{\infty} e^{-\lambda_kt}f_k\,e_k \quad (t \ge 0)
$$
로 둔다. $f$의 [[dirichlet-heat-problem-on-a-domain|열흐름]]이다. $T > 0$이다.

**문제.** $f$는 모른다. 시각 $T$의 온도를 잰 $g^\delta \in \mathbf{L}^2(\Omega)$와 실수 $\delta$, $M$을 알고
$$
\begin{gathered}
\lVert g^\delta - u(T) \rVert \le \delta, \quad \lVert f \rVert \le M, \\
0 < \delta \le M
\end{gathered}
$$
이다. $0 \le t < T$에서 $u(t)$를 어림하려고 한다. $M$을 **선험 한계**(a priori bound)라 한다.

**쓸 수 있는 때.** 고윳값과 고유함수를 알거나 계산할 수 있고, 잰 것의 오차의 크기 $\delta$와 선험 한계 $M$을 알 때이다. 물리에서 처음 온도가 어떤 온도를 넘을 수 없다는 것을 아는 경우가 그렇다.

**절차.**

- 첫째, 끊는 자리를 정한다.
  $$
  \Lambda = \frac{1}{T}\ln\frac{M}{\delta}
  $$
- 둘째, $\lambda_k \le \Lambda$인 유한 개의 $k$에서 계수 $\langle g^\delta, e_k \rangle$를 구한다.
- 셋째, 그 계수만 되돌린다.
  $$
  \begin{aligned}
  &u_\delta(t) \\
  &\ = \sum_{\lambda_k \le \Lambda} e^{\lambda_k(T - t)}\langle g^\delta, e_k \rangle\,e_k
  \end{aligned}
  $$
- 넷째, 오차의 한계 $\sqrt{2}\,M^{1 - t/T}\delta^{t/T}$을 함께 적는다.

**안 되는 때.** 선험 한계가 없으면 어떤 방법으로도 오차를 누를 수 없다. $t = 0$에서는 오차의 한계가 $\sqrt{2}M$이어서 아무것도 알려 주지 않는다. 처음 온도를 되찾으려면 $f$에 대해 더 알아야 하고, 기울기의 크기를 아는 (4)의 가정으로 얻는 한계는 $\ln\frac{M}{\delta}$의 거듭제곱으로만 줄어든다.

다음이 성립한다.

1. (**불안정**) 모든 $k$에서 $f = e_k$이면 $\lVert u(0) \rVert = 1$이고 $\lVert u(T) \rVert = e^{-\lambda_kT}$이다. $\lambda_k$는 한없이 커지므로, 모든 $f$에서 $\lVert u(0) \rVert \le C\lVert u(T) \rVert$인 실수 $C$는 없다.
2. (**오차의 한계**) $0 \le t \le T$이면
   $$
   \lVert u_\delta(t) - u(t) \rVert \le \sqrt{2}\,M^{1 - t/T}\delta^{t/T}
   $$
   이다.
3. (**상수배를 빼면 더 좋은 방법은 없다**) $0 \le t \le T$라 하고, $R : \mathbf{L}^2(\Omega) \to \mathbf{L}^2(\Omega)$가 아무 함수라 하자. 어떤 $k$에서 $\delta = Me^{-\lambda_kT}$이면, 문제의 조건을 만족하는 $f$와 $g^\delta$가 있어
   $$
   \lVert R(g^\delta) - u(t) \rVert \ge M^{1 - t/T}\delta^{t/T}
   $$
   이다.
4. (**처음 시각**) $\delta < M$이고 $\Lambda' = \frac{1}{2T}\ln\frac{M}{\delta}$라 하자. $f^\delta = \sum_{\lambda_k \le \Lambda'} e^{\lambda_kT}\langle g^\delta, e_k \rangle\,e_k$라 하면
   $$
   \lVert f^\delta - f \rVert^2 \le M\delta + \sum_{\lambda_k > \Lambda'} f_k^2
   $$
   이다. 따라서 $f$와 $M$을 고정하고 $\delta \to 0$으로 보내면 $f^\delta$는 $f$로 수렴한다. 실수 $M_1$이 $\sum_{k=1}^{\infty} \lambda_kf_k^2 \le M_1^2$, $M_1 \ge 0$을 만족하면
   $$
   \begin{aligned}
   &\lVert f^\delta - f \rVert \\
   &\ \le \sqrt{M\delta} + M_1\Bigl(\frac{2T}{\ln(M/\delta)}\Bigr)^{1/2}
   \end{aligned}
   $$
   이다.
5. (**준가역법**) $\varepsilon > 0$이라 하자. 끊는 대신 $0 \le t \le T$에서
   $$
   \begin{aligned}
   &w_\varepsilon(t) \\
   &\ = \sum_{k=1}^{\infty} e^{(\lambda_k - \varepsilon\lambda_k^2)(T - t)}\langle g^\delta, e_k \rangle\,e_k
   \end{aligned}
   $$
   로 둔다. 이 급수는 $\mathbf{L}^2(\Omega)$에서 수렴하고, $0 < t \le T$이면
   $$
   \begin{aligned}
   &\lVert w_\varepsilon(t) - u(t) \rVert \\
   &\ \le e^{(T - t)/(4\varepsilon)}\,\delta + \frac{2\varepsilon(T - t)}{t^2}M
   \end{aligned}
   $$
   이다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^n$ be a nonempty bounded open set with Dirichlet eigenvalues $(\lambda_k)$ and orthonormal basis $(e_k)$ of eigenvectors, let $T > 0$, and for $f \in \mathbf{L}^2(\Omega)$ let $u(t) = \sum_k e^{-\lambda_kt}f_ke_k$ with $f_k = \langle f, e_k \rangle$.

**Problem.** $f$ is unknown. Given are a measurement $g^\delta \in \mathbf{L}^2(\Omega)$ and numbers $0 < \delta \le M$ with $\lVert g^\delta - u(T) \rVert \le \delta$ and $\lVert f \rVert \le M$ (the **a priori bound**). Approximate $u(t)$ for $0 \le t < T$.

**When it applies.** When the eigenvalues and eigenfunctions are known or computable and $\delta$ and $M$ are known.

**Procedure.** Put $\Lambda = T^{-1}\ln(M/\delta)$; compute $\langle g^\delta, e_k \rangle$ for the finitely many $k$ with $\lambda_k \le \Lambda$; set $u_\delta(t) = \sum_{\lambda_k \le \Lambda} e^{\lambda_k(T - t)}\langle g^\delta, e_k \rangle e_k$; report the error bound $\sqrt{2}M^{1 - t/T}\delta^{t/T}$.

**When it fails.** Without an a priori bound no method controls the error. At $t = 0$ the bound is $\sqrt{2}M$ and says nothing; to recover the initial temperature more must be known about $f$, and the bound obtained under the gradient assumption in (4) decreases only like a power of $\ln(M/\delta)$.

1. (**Instability**) For $f = e_k$, $\lVert u(0) \rVert = 1$ and $\lVert u(T) \rVert = e^{-\lambda_kT}$; hence no $C$ satisfies $\lVert u(0) \rVert \le C\lVert u(T) \rVert$ for all $f$.
2. (**Error bound**) $\lVert u_\delta(t) - u(t) \rVert \le \sqrt{2}\,M^{1 - t/T}\delta^{t/T}$ for $0 \le t \le T$.
3. (**No method does better, up to a constant factor**) Let $0 \le t \le T$ and let $R : \mathbf{L}^2(\Omega) \to \mathbf{L}^2(\Omega)$ be any function. If $\delta = Me^{-\lambda_kT}$ for some $k$, there are $f$ and $g^\delta$ satisfying the conditions of the problem with $\lVert R(g^\delta) - u(t) \rVert \ge M^{1 - t/T}\delta^{t/T}$.
4. (**The initial time**) Let $\delta < M$, $\Lambda' = (2T)^{-1}\ln(M/\delta)$ and $f^\delta = \sum_{\lambda_k \le \Lambda'} e^{\lambda_kT}\langle g^\delta, e_k \rangle e_k$. Then $\lVert f^\delta - f \rVert^2 \le M\delta + \sum_{\lambda_k > \Lambda'} f_k^2$, so $f^\delta \to f$ as $\delta \to 0$ with $f$ and $M$ fixed. If $\sum_k \lambda_kf_k^2 \le M_1^2$ with $M_1 \ge 0$, then $\lVert f^\delta - f \rVert \le \sqrt{M\delta} + M_1\bigl(2T/\ln(M/\delta)\bigr)^{1/2}$.
5. (**Quasi-reversibility**) For $\varepsilon > 0$ and $0 \le t \le T$ put $w_\varepsilon(t) = \sum_k e^{(\lambda_k - \varepsilon\lambda_k^2)(T - t)}\langle g^\delta, e_k \rangle e_k$. The series converges in $\mathbf{L}^2(\Omega)$, and for $0 < t \le T$, $\lVert w_\varepsilon(t) - u(t) \rVert \le e^{(T - t)/(4\varepsilon)}\delta + 2\varepsilon(T - t)t^{-2}M$.
:::

## 직관

지금의 온도에서 과거를 되찾으려면 물결마다 $e^{\lambda_k(T - t)}$을 곱해 되키워야 합니다. 큰 물결에서는 이 배율이 얌전하지만 잔물결에서는 상상하기 어려울 만큼 큽니다. 잰 온도에는 언제나 오차가 있고 오차에는 잔물결이 섞여 있으므로, 그대로 되키우면 오차만 남습니다.

한편 진짜 온도의 잔물결은 시각 $T$에는 거의 사라지고 없습니다. 처음에 많아야 $M$이었으니 $T$에는 많아야 $e^{-\lambda_kT}M$입니다. 이 값이 재는 오차 $\delta$보다 작아지는 물결은 재어도 오차밖에 보이지 않습니다. 그 경계가 $e^{-\Lambda T}M = \delta$, 곧 절차의 $\Lambda$입니다. 경계보다 잔 물결은 재지 않은 셈 치고 버립니다. 버려서 생기는 오차와 되키워서 생기는 오차가 이 자리에서 같아집니다.

버리는 대신 부드럽게 누르는 방법도 있습니다. 거꾸로 가는 방정식에 아주 작은 이중라플라시안 항을 더하면 배율이 $e^{(\lambda - \varepsilon\lambda^2)(T - t)}$이 되어 아무리 잔 물결도 정해진 배율을 넘지 못합니다. 이렇게 거꾸로 풀 수 있는 가까운 방정식으로 바꾸는 것을 **준가역법**(quasi-reversibility)이라 합니다.

:::figure{name="regularized-backward-heat-problem" alt="위는 시각 0.05의 참인 온도와, 시각 0.5에 잰 온도에서 물결 네 개를 되돌려 얻은 곡선이 눈에 띄게 어긋난 모양. 아래는 물결마다 남을 수 있는 가장 큰 크기를 로그 눈금에 찍은 점들과 오차 δ의 가로선으로, 넷째 점부터 선 아래에 있다."}
아래 예시의 $f(x) = \sin x + \frac{1}{2}\sin 3x$, $T = 0.5$, $M = 1.5$입니다. 잰 값의 오차는 $k \le 12$인 계수마다 크기 $\delta/\sqrt{12}$, 부호 $(-1)^k$로 정했습니다. 절차는 $Me^{-\lambda_kT}$이 $\delta$ 이상인 물결만 남깁니다. $K$를 그보다 키우면 되찾은 곡선이 크게 흔들리고, 시각 $t$가 $0$에 가까울수록 더 심합니다. 오차 $\delta$를 줄이면 남길 수 있는 물결이 늘어납니다.
:::

## 왜 올바른가

$g_k = \langle g^\delta, e_k \rangle$로 씁니다. $(e_k)$가 정규직교 기저이므로 벡터의 크기의 제곱은 계수의 제곱의 합입니다([[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]]의 (1)). 특히
$$
\sum_{k=1}^{\infty} (g_k - e^{-\lambda_kT}f_k)^2 \le \delta^2
$$
입니다.

**(1)** 정의에서 바로 나옵니다. $\lambda_k$가 한없이 커지는 것은 유계 열린집합의 디리클레 고윳값의 (1)의 (i)입니다.

**(2)** $e_k$의 계수를 견줍니다. $\lambda_k \le \Lambda$이면 $u_\delta(t) - u(t)$의 계수는 $e^{\lambda_k(T - t)}(g_k - e^{-\lambda_kT}f_k)$이고, $\lambda_k > \Lambda$이면 $-e^{-\lambda_kt}f_k$입니다. 따라서
$$
\begin{aligned}
&\lVert u_\delta(t) - u(t) \rVert^2 \\
&\quad \le e^{2\Lambda(T - t)}\delta^2 + e^{-2\Lambda t}M^2
\end{aligned}
$$
입니다. $e^{\Lambda T} = \frac{M}{\delta}$이므로
$$
\begin{aligned}
e^{\Lambda(T - t)}\delta &= \Bigl(\frac{M}{\delta}\Bigr)^{1 - t/T}\delta, \\
e^{-\Lambda t}M &= \Bigl(\frac{\delta}{M}\Bigr)^{t/T}M
\end{aligned}
$$
이고 둘 다 $M^{1 - t/T}\delta^{t/T}$입니다.

**(3)** $g^\delta = 0$으로 두고 $f^{+} = Me_k$, $f^{-} = -Me_k$를 봅니다. 두 경우 모두 $\lVert f^{\pm} \rVert = M$이고 시각 $T$의 온도의 크기는 $Me^{-\lambda_kT} = \delta$이므로 문제의 조건을 만족합니다. 시각 $t$의 온도는 $\pm Me^{-\lambda_kt}e_k$이고 둘 사이의 거리는 $2Me^{-\lambda_kt}$이므로, $R(0)$은 적어도 하나와 $Me^{-\lambda_kt}$ 이상 떨어져 있습니다. $e^{-\lambda_kt} = \bigl(\frac{\delta}{M}\bigr)^{t/T}$이므로 이 수는 $M^{1 - t/T}\delta^{t/T}$입니다. 방법은 같은 자료에서 같은 답을 내므로 두 과거를 가를 수 없습니다.

**(4)** (2)의 계산에서 $t = 0$으로 두고 $\Lambda$를 $\Lambda'$으로 바꾸면 첫 항은 $e^{2\Lambda'T}\delta^2 = M\delta$입니다. $\delta \to 0$이면 $\Lambda' \to \infty$이고 $\sum f_k^2$이 수렴하므로 둘째 항도 $0$으로 갑니다. $\delta < M$이므로 $\Lambda' > 0$이고, $\lambda_k > \Lambda'$이면 $f_k^2 \le \frac{1}{\Lambda'}\lambda_kf_k^2$이므로 둘째 항은 $\frac{M_1^2}{\Lambda'} = \frac{2TM_1^2}{\ln(M/\delta)}$ 이하입니다. 끝으로 $\sqrt{p + q} \le \sqrt{p} + \sqrt{q}$를 씁니다.

**(5)** $\lambda - \varepsilon\lambda^2 = \frac{1}{4\varepsilon} - \varepsilon\bigl(\lambda - \frac{1}{2\varepsilon}\bigr)^2 \le \frac{1}{4\varepsilon}$이므로 곱하는 수는 모두 $e^{(T - t)/(4\varepsilon)}$ 이하이고 급수는 수렴합니다. $g^\delta$ 대신 $u(T)$를 넣은 것을 $\tilde{w}(t)$라 하면 $\lVert w_\varepsilon(t) - \tilde{w}(t) \rVert \le e^{(T - t)/(4\varepsilon)}\delta$입니다. $\tilde{w}(t) - u(t)$의 계수는
$$
e^{-\lambda_kt}\bigl(e^{-\varepsilon\lambda_k^2(T - t)} - 1\bigr)f_k
$$
입니다. $0 \le 1 - e^{-s} \le s$($s \ge 0$)이고 $e^{\lambda_kt} \ge \frac{1}{2}\lambda_k^2t^2$이므로([[exponential-power-series|지수함수의 멱급수]]) 그 크기는
$$
\varepsilon(T - t)\lambda_k^2e^{-\lambda_kt}|f_k| \le \frac{2\varepsilon(T - t)}{t^2}|f_k|
$$
이하입니다. 제곱해 더하면 둘째 항이 나옵니다.

[[backward-uniqueness-for-the-heat-equation|로그 볼록성과 거꾸로의 유일성]]의 (1)을 두 후보의 차에 쓰면 (2)의 수가 어디에서 나오는지 볼 수 있습니다. 문제의 조건을 만족하는 두 $f$의 차는 크기가 $2M$ 이하이고 시각 $T$에서 $2\delta$ 이하이므로, 시각 $t$에서 $2M^{1 - t/T}\delta^{t/T}$ 이하입니다.

## 예시와 반례

:::example[막대의 온도를 시각 0.5 에서 앞으로 되돌리기]
$\Omega = (0, \pi)$, $T = 0.5$이고 참인 처음 온도가 $f(x) = \sin x + \frac{1}{2}\sin 3x$라 합시다. $\lambda_k = k^2$, $e_k$는 $\sqrt{\frac{2}{\pi}}\sin kx$가 주는 원소이고 $\lVert f \rVert = \sqrt{\frac{\pi}{2} \cdot \frac{5}{4}} \approx 1.40$입니다. $f$는 모르고 $M = 1.5$, $\delta = 10^{-3}$만 안다고 합시다.

첫째, $\Lambda = 2\ln 1500 \approx 14.63$입니다. 둘째, $k^2 \le 14.63$인 $k = 1, 2, 3$의 계수만 구합니다. 셋째, 시각 $t$의 온도를
$$
\begin{aligned}
&u_\delta(t) = e^{0.5 - t}g_1e_1 \\
&\quad + e^{4(0.5 - t)}g_2e_2 + e^{9(0.5 - t)}g_3e_3
\end{aligned}
$$
로 적습니다($g_k = \langle g^\delta, e_k \rangle$). 넷째, $t = 0.25$에서 오차는 $\sqrt{2}\sqrt{1.5 \cdot 10^{-3}} \approx 0.055$ 이하입니다.

배율 $e^{k^2T}$은 $k = 1, 3, 5, 10$에서 약 $1.65$, $90.0$, $2.68 \times 10^5$, $5.18 \times 10^{21}$입니다. $k = 5$를 남겨 두었다면 크기 $10^{-3}$의 오차가 처음 시각에서 $268$이 될 수 있습니다. 이 $f$에는 $k > 3$인 물결이 없으므로 처음 시각의 오차도 실제로는 $90.0 \cdot 10^{-3} \approx 0.09$ 이하입니다. 그러나 그것은 $f$를 알기 때문에 하는 말이고, $M$만 아는 사람이 적을 수 있는 한계는 $\sqrt{2} \cdot 1.5 \approx 2.12$입니다.
:::

:::counterexample[선험 한계가 없으면]
$0 \le t < T$이고 $\delta > 0$이라 합시다. $f = \delta e^{\lambda_kT}e_k$이면 시각 $T$의 온도의 크기는 $\delta$이므로 $g^\delta = 0$은 조건에 맞는 잰 값입니다. 영함수도 마찬가지입니다. 그런데 시각 $t$에서 둘의 거리는 $\delta e^{\lambda_k(T - t)}$이고 $k$를 키우면 한없이 커집니다. 잰 값이 아무리 정확해도 $M$이 없으면 과거의 온도에 대해 할 수 있는 말이 없습니다.
:::

:::counterexample[모든 계수를 되돌리는 급수]
$\Omega = (0, \pi)$에서 잰 값의 오차가 $k$마다 계수 $\frac{c}{k}$이고 $c > 0$은 아주 작다고 합시다. 오차의 크기의 제곱 $c^2\sum k^{-2}$은 유한하고 작습니다. 끊지 않고 모든 계수에 $e^{k^2(T - t)}$을 곱하면 $t < T$인 어느 시각에서도 오차의 급수의 항이 한없이 커지므로 답이 $\mathbf{L}^2(\Omega)$의 원소조차 되지 않습니다.
:::

## 확인 질문

:::check[재는 오차를 100분의 1로 줄이면 시각 t = T/2 와 t = 0 에서 얻는 것은 어떻게 다른가?]
$t = \frac{T}{2}$에서 (2)의 한계는 $\sqrt{2M\delta}$이므로 $10$분의 $1$이 됩니다. $t = 0$에서 (2)의 한계는 $\sqrt{2}M$ 그대로입니다. 처음 온도가 더 매끄럽다는 것을 알면 (4)를 쓸 수 있지만, 둘째 항은 $\ln\frac{M}{\delta}$에 $\ln 100 \approx 4.6$을 더한 만큼만 좋아집니다.
:::

:::check[δ = M 이면 이 방법은 무엇을 답하는가?]
$\Lambda = 0$이고 모든 $\lambda_k$가 양수이므로 남는 항이 없어 $u_\delta = 0$입니다. 오차가 신호의 가장 큰 크기만 하면 잰 값을 쓰지 않는 것과 같습니다. 이때 (2)의 한계는 모든 $t$에서 $\sqrt{2}M$이고, 실제로 $\lVert u(t) \rVert \le M$이므로 맞습니다.
:::
