---
title: 로그 볼록성과 거꾸로의 유일성
title_en: Logarithmic Convexity and Backward Uniqueness
aliases: [열방정식의 거꾸로의 유일성, 로그 볼록성, 현재가 과거를 정한다, 디리클레 몫의 단조성, backward uniqueness, logarithmic convexity, Dirichlet quotient]
kind: theorem
field: partial-differential-equations
msc: ["35K05", "35R25", "35B45"]
level: grad
summary: "유계 영역에서 열흐름의 크기의 로그는 시각의 볼록함수이다. 그래서 가운데 시각의 크기는 처음과 끝의 크기로 눌리고, 지금의 온도가 같으면 과거의 온도도 같다. 과거가 하나로 정해져도 아무 온도나 과거를 갖는 것은 아니며, 어떤 온도가 과거를 갖는지를 계수로 적는다."
requires: [euclidean-metric-on-rn, open-set-in-metric-space, heat-equation-in-n-variables, l2-space-of-an-open-set, weak-derivative, sobolev-space-h1, sobolev-space-h1-zero, compact-operator, dirichlet-eigenvalues-of-a-bounded-open-set, neumann-eigenvalues, boundary-continuity-by-barriers, dirichlet-heat-problem-on-a-domain, neumann-heat-flow-on-a-domain, orthonormal-basis-of-a-hilbert-space, hilbert-space, weighted-am-gm-inequality, real-power, natural-logarithm, convex-function, convexity-by-derivatives, derivative-and-monotonicity, weierstrass-m-test, termwise-differentiation-of-series, cauchy-schwarz-inequality, exponential-function, exponential-power-series]
proof: full
sources:
  - ref: jakobsen-introduction-to-pdes
    loc: "7.6절 Stability theory, energy conservation and dispersion 의 거꾸로 된 열방정식 (pp.96–97)"
    checked: original
    note: "출처는 거꾸로 된 열방정식을 시각을 거슬러 열방정식을 푸는 것으로 보고, 초깃값에 대한 안정성이 없음을 지수함수 꼴의 해로 보인다. 로그 볼록성과 거꾸로의 유일성은 진술의 틀이 널리 알려진 것이고, 고유함수의 계수에 가중 산술–기하 평균 부등식을 쓰는 증명은 이 사이트에서 썼다."
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, Addendum 절 (heat.tex:1793–1800)"
    checked: original
    note: "출처는 열방정식이 t 를 −t 로 바꾸면 그대로가 아니고 시각을 거슬러 갈 수 없다고 적는다. 이 항목은 과거가 하나로 정해진다는 것과 모든 온도에 과거가 있지는 않다는 것을 나누어 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\Omega \subseteq \mathbb{R}^n$은 공집합이 아닌 유계 [[open-set-in-metric-space|열린집합]]이다. 연결이 아니어도 되고 경계에 대해서는 (2)의 (ii)에서만 가정한다. $\mathbf{L}^2(\Omega)$와 $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 것이다. $(\lambda_k)_{k \in \mathbb{N}}$은 $\Omega$의 [[dirichlet-eigenvalues-of-a-bounded-open-set|디리클레 고윳값]]을 중복도만큼 되풀이하여 작은 것부터 늘어놓은 것이고 $(e_k)$는 그 고유벡터로 된 정규직교 기저, $E_\lambda(\Omega)$는 $\lambda$의 고유벡터와 $0$으로 된 공간이다. 약한 기울기의 크기 $\lVert \mathsf{D}v \rVert$도 그 항목의 것이다.

$f \in \mathbf{L}^2(\Omega)$이고 $f_k = \langle f, e_k \rangle$일 때 $t \ge 0$에서
$$
\begin{aligned}
u(t) &= \sum_{k=1}^{\infty} e^{-\lambda_kt}f_k\,e_k, \\
E(t) &= \lVert u(t) \rVert^2 \\
&= \sum_{k=1}^{\infty} e^{-2\lambda_kt}f_k^2
\end{aligned}
$$
로 둔다. $u(0) = f$이고, $t > 0$에서 $u(t)$는 $f$의 열흐름이 주는 원소이다([[dirichlet-heat-problem-on-a-domain|유계 영역의 디리클레 문제]]의 (5)). $T > 0$이다.

1. (**가운데 시각의 어림**) $0 < t < T$이면
   $$
   E(t) \le E(0)^{1 - t/T}\,E(T)^{t/T}
   $$
   이다. 여기서 $r > 0$일 때 $0^r = 0$으로 둔다.
2. (**거꾸로의 유일성**)
   - (i) $\tilde{f} \in \mathbf{L}^2(\Omega)$로 만든 것을 $\tilde{u}$라 하자. $u(T) = \tilde{u}(T)$이면 $f = \tilde{f}$이고, 모든 $t \ge 0$에서 $u(t) = \tilde{u}(t)$이다.
   - (ii) $\Omega$가 모든 경계점에서 [[boundary-continuity-by-barriers|바깥 공 조건]]을 만족하고, $v, w : \overline{\Omega} \times [0, T] \to \mathbb{R}$가 연속이며 $\Omega \times (0, T)$에서 같은 열원 $F$의 방정식 $\partial_tv = \operatorname{lap} v + F$의 해라 하자. $\partial\Omega \times [0, T]$에서 $v = w$이고 $\overline{\Omega}$에서 $v(\cdot, T) = w(\cdot, T)$이면, $\overline{\Omega} \times [0, T]$에서 $v = w$이다.
3. (**로그 볼록성**) $f \ne 0$이라 하자. 모든 $t \ge 0$에서 $E(t) > 0$이고, $t$에서의 값이 $\ln E(t)$인 함수는 $[0, \infty)$에서 [[convex-function|볼록]]하다. $t > 0$이면 $u(t) \in \mathbf{H}^1_0(\Omega)$이고
   $$
   N(t) = \frac{\lVert \mathsf{D}u(t) \rVert^2}{\lVert u(t) \rVert^2}
   $$
   은 $(0, \infty)$에서 단조감소이며 $N(t) \ge \lambda_1$이다. $0 < s \le t$이면
   $$
   E(t) \ge E(s)\,e^{-2N(s)(t - s)}
   $$
   이다.
4. (**등호**) $f \ne 0$이라 하자. $0 < t < T$인 어떤 $t$에서 (1)의 등호가 성립하는 것은 정확히 $f$가 어떤 하나의 $E_\lambda(\Omega)$의 원소일 때이다. 그때 모든 $t \ge 0$에서 $u(t) = e^{-\lambda t}f$이다.
5. (**과거가 있는 온도**) $g \in \mathbf{L}^2(\Omega)$라 하자. $u(T) = g$인 $f \in \mathbf{L}^2(\Omega)$가 있는 것은 정확히
   $$
   \sum_{k=1}^{\infty} e^{2\lambda_kT}\langle g, e_k \rangle^2 < \infty
   $$
   일 때이다. 그때 $f$는 하나뿐이다.
6. (**노이만 조건**) 포함사상 $\mathbf{H}^1(\Omega) \to \mathbf{L}^2(\Omega)$가 [[compact-operator|콤팩트 작용소]]라 하자. $(\lambda_k)$, $(e_k)$, $E_\lambda(\Omega)$, $\mathbf{H}^1_0(\Omega)$의 자리에 [[neumann-eigenvalues|노이만 고윳값]] $(\mu_k)$와 그 고유벡터, $N_\mu(\Omega)$, $\mathbf{H}^1(\Omega)$를 넣으면 (1), (2)의 (i), (3), (4), (5)가 그대로 성립한다. 이때 $u$는 $f$의 [[neumann-heat-flow-on-a-domain|노이만 열흐름]]이다. (3)의 $N(t) \ge \lambda_1$은 $N(t) \ge 0$이 된다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^n$ be a nonempty bounded open set, let $(\lambda_k)$ be its Dirichlet eigenvalues with multiplicity in increasing order, $(e_k)$ an orthonormal basis of $\mathbf{L}^2(\Omega)$ of eigenvectors and $E_\lambda(\Omega)$ the eigenspaces. For $f \in \mathbf{L}^2(\Omega)$ with $f_k = \langle f, e_k \rangle$ put $u(t) = \sum_k e^{-\lambda_kt}f_ke_k$ and $E(t) = \lVert u(t) \rVert^2$ for $t \ge 0$. Let $T > 0$.

1. (**Intermediate times**) $E(t) \le E(0)^{1 - t/T}E(T)^{t/T}$ for $0 < t < T$, where $0^r = 0$ for $r > 0$.
2. (**Backward uniqueness**)
   - (i) If $\tilde{u}$ is built from $\tilde{f} \in \mathbf{L}^2(\Omega)$ and $u(T) = \tilde{u}(T)$, then $f = \tilde{f}$ and $u = \tilde{u}$.
   - (ii) Let $\Omega$ satisfy the exterior ball condition at every boundary point and let $v$, $w$ be continuous on $\overline{\Omega} \times [0, T]$ and solve $\partial_tv = \operatorname{lap} v + F$ on $\Omega \times (0, T)$ with the same $F$. If $v = w$ on $\partial\Omega \times [0, T]$ and $v(\cdot, T) = w(\cdot, T)$ on $\overline{\Omega}$, then $v = w$.
3. (**Logarithmic convexity**) Let $f \ne 0$. Then $E > 0$ and $\ln E$ is convex on $[0, \infty)$. For $t > 0$, $u(t) \in \mathbf{H}^1_0(\Omega)$ and $N(t) = \lVert \mathsf{D}u(t) \rVert^2/\lVert u(t) \rVert^2$ is decreasing with $N(t) \ge \lambda_1$; for $0 < s \le t$, $E(t) \ge E(s)e^{-2N(s)(t - s)}$.
4. (**Equality**) Let $f \ne 0$. Equality holds in (1) for some $0 < t < T$ exactly when $f$ belongs to a single eigenspace $E_\lambda(\Omega)$; then $u(t) = e^{-\lambda t}f$ for all $t \ge 0$.
5. (**Which temperatures have a past**) For $g \in \mathbf{L}^2(\Omega)$ there is $f \in \mathbf{L}^2(\Omega)$ with $u(T) = g$ exactly when $\sum_k e^{2\lambda_kT}\langle g, e_k \rangle^2 < \infty$; then $f$ is unique.
6. (**Neumann condition**) If the inclusion $\mathbf{H}^1(\Omega) \to \mathbf{L}^2(\Omega)$ is compact, then (1), (2)(i), (3), (4), (5) hold with the Neumann eigenvalues, eigenvectors and eigenspaces and with $\mathbf{H}^1(\Omega)$ in place of $\mathbf{H}^1_0(\Omega)$, where $u$ is the Neumann heat flow of $f$; the bound in (3) becomes $N(t) \ge 0$.
:::

## 직관

온도를 고유함수의 물결로 나누면 물결마다 저마다의 빠르기로 줄어듭니다. 잔물결은 빨리, 큰 물결은 천천히 줄어듭니다. 그래서 전체의 크기는 처음에는 가파르게, 나중에는 완만하게 줄어듭니다. 로그를 취한 그래프가 아래로 볼록하다는 것이 이 말입니다. 물결이 한 종류뿐이면 그래프는 직선입니다.

볼록한 그래프는 끝점을 이은 선분 아래에 있습니다. 그것이 (1)입니다. 오른쪽 끝이 $-\infty$로 떨어지면 가운데도 떨어져야 하므로, $T$에서 $0$인 온도는 그 앞에서도 $0$입니다. 이것이 거꾸로의 유일성입니다. 여기서는 계수마다 $e^{\lambda_kT}$을 곱해 되돌리면 되므로 더 쉽게 나오지만, (1)은 더 많은 것을 말합니다. 끝의 온도가 $0$은 아니고 아주 작기만 할 때도, 처음의 크기에 한계가 있으면 가운데의 온도가 작다는 것입니다.

하나로 정해진다는 것과 되찾을 수 있다는 것은 다릅니다. $e^{\lambda_kT}$은 $k$와 함께 엄청나게 커지므로, 지금의 온도를 조금만 잘못 재어도 과거가 크게 달라집니다.

## 증명

:::idea
$E(t)$는 지수함수의 양의 무게의 합입니다. 항마다 $e^{-2\lambda_kt} = 1^{1 - t/T}(e^{-2\lambda_kT})^{t/T}$이므로 가중 산술–기하 평균 부등식이 맞습니다. 미리 $E(0)$과 $E(T)$로 나누어 두면 합이 깨끗하게 $1$이 됩니다.
:::

:::hint
(3)의 볼록은 $\ln E$의 이계도함수의 분자가 $E''E - (E')^2$이라는 것에서 나옵니다. 코시–슈바르츠 부등식을 어떤 두 수열에 쓸지 찾아 보세요.
:::

:::hint
(3)의 아래쪽 어림에는 $(\ln E)' = -2N$과 $N$의 단조감소만 있으면 됩니다.
:::

:::proof
$\theta = \frac{t}{T}$로 쓴다. $f \ne 0$이면 $f_k \ne 0$인 $k$가 있으므로([[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]]의 (1)) 모든 $t \ge 0$에서 $E(t) > 0$이다.

**1과 4의 증명.** $f = 0$이면 (1)의 양쪽이 $0$이다. $f \ne 0$이라 하고 $K = \{k : f_k \ne 0\}$으로 둔다. $0 < \theta < 1$이다. $k \in K$이면
$$
\alpha_k = \frac{f_k^2}{E(0)}, \quad \beta_k = \frac{e^{-2\lambda_kT}f_k^2}{E(T)}
$$
은 양수이고 $\sum_{k \in K} \alpha_k = \sum_{k \in K} \beta_k = 1$이다. [[weighted-am-gm-inequality|가중 산술–기하 평균 부등식과 횔더 부등식]]의 (1)에 의해
$$
\begin{aligned}
&\frac{e^{-2\lambda_kt}f_k^2}{E(0)^{1 - \theta}E(T)^\theta} = \alpha_k^{1 - \theta}\beta_k^\theta \\
&\quad \le (1 - \theta)\alpha_k + \theta\beta_k
\end{aligned}
$$
이다. $k \in K$에 대해 더하면 오른쪽의 합은 $1$이므로 (1)을 얻는다.

등호가 성립하면 $0$ 이상인 수 $(1 - \theta)\alpha_k + \theta\beta_k - \alpha_k^{1-\theta}\beta_k^\theta$의 합이 $0$이므로 모든 $k \in K$에서 등호이고, 같은 부등식의 등호 조건에 의해 $\alpha_k = \beta_k$, 곧 $e^{-2\lambda_kT} = E(T)/E(0)$이다. 따라서 $k \in K$인 $\lambda_k$는 모두 같은 수 $\lambda$이다. $f$는 $\lambda_k = \lambda$인 유한 개의 $e_k$의 일차결합이므로 $f \in E_\lambda(\Omega)$이다. 거꾸로 $f \in E_\lambda(\Omega)$이면 $\lambda_k \langle f, e_k \rangle = \langle \mathsf{D}f, \mathsf{D}e_k \rangle = \lambda\langle f, e_k \rangle$이므로 $k \in K$에서 $\lambda_k = \lambda$이다. 그러면 $u(t) = e^{-\lambda t}f$이고 $E(t) = e^{-2\lambda t}E(0)$이므로 (1)은 등식이다.

**2의 증명.** (i) 모든 $k$에서 $e^{-\lambda_kT}f_k = e^{-\lambda_kT}\langle \tilde{f}, e_k \rangle$이므로 $f_k = \langle \tilde{f}, e_k \rangle$이고 $f = \tilde{f}$이다.

(ii) $z = v - w$는 $\overline{\Omega} \times [0, T]$에서 연속이고 $\Omega \times (0, T)$에서 열방정식의 해이며 $\partial\Omega$에서 $0$이다. $z(\cdot, 0)$은 연속이고 $\partial\Omega$에서 $0$이므로, 유계 영역의 디리클레 문제의 (1)에 의해 $z$는 $z(\cdot, 0)$의 열흐름을 $[0, T]$로 제한한 것이다. 그 항목의 (5)에 의해 $J_\Omega z(\cdot, T)$는 $f = J_\Omega z(\cdot, 0)$으로 만든 $u(T)$이고, 가정에 의해 $0$이다. (i)에 의해 $f = 0$이고, $z(\cdot, 0)$은 연속이므로 $0$이다(열린집합의 𝐋² 공간의 (2)의 (iii)). 열흐름의 유일성에 의해 $z = 0$이다.

**3의 증명.** $f \ne 0$이라 하자. $E$의 급수의 항은 $[0, \infty)$에서 $f_k^2$ 이하이고 $\sum f_k^2 < \infty$이므로 급수는 고르게 수렴하고([[weierstrass-m-test|바이어슈트라스 M 판정법]]) $E$는 $[0, \infty)$에서 연속이다. $\tau > 0$이라 하자. $s \ge 0$이면 $e^s \ge s$이고 $e^s \ge \frac{s^2}{2}$이므로([[exponential-power-series|지수함수의 멱급수]]), $t \ge \tau$에서
$$
\begin{aligned}
2\lambda_ke^{-2\lambda_kt} &\le \frac{1}{\tau}, \\
4\lambda_k^2e^{-2\lambda_kt} &\le \frac{2}{\tau^2}
\end{aligned}
$$
이다. 따라서 $E$의 급수를 항별로 한 번, 두 번 미분한 급수는 $[\tau, \infty)$에서 고르게 수렴하고, [[termwise-differentiation-of-series|함수항 급수의 항별 미분]]의 (1)에 의해 $E$는 $(0, \infty)$에서 $2$번 미분가능하며, $a_k = e^{-2\lambda_kt}f_k^2$으로 쓰면
$$
\begin{aligned}
E &= \sum_k a_k, \quad E' = -\sum_k 2\lambda_ka_k, \\
E'' &= \sum_k 4\lambda_k^2a_k
\end{aligned}
$$
이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]을 유한 합의 수열 $\sqrt{a_k}$와 $2\lambda_k\sqrt{a_k}$에 쓰고 항의 수를 키우면 $(E')^2 \le E\,E''$이다. 그러므로 $(0, \infty)$에서
$$
(\ln E)'' = \frac{E''E - (E')^2}{E^2} \ge 0
$$
이고, [[convexity-by-derivatives|도함수로 보는 볼록]]의 (4)에 의해 $\ln E$는 $(0, \infty)$에서 볼록하다. $E$가 $[0, \infty)$에서 연속이고 양수이므로 볼록의 부등식에서 한 점을 $0$으로 보내면 $[0, \infty)$에서도 볼록하다.

$t > 0$이라 하고 $v_m = \sum_{k=1}^{m} e^{-\lambda_kt}f_ke_k$라 하자. $v_m \in \mathbf{H}^1_0(\Omega)$이고, 디리클레 고윳값 항목의 (1)의 (i)에 의해 $l < m$이면
$$
\begin{aligned}
&\lVert v_m - v_l \rVert^2 + \lVert \mathsf{D}v_m - \mathsf{D}v_l \rVert^2 \\
&\quad = \sum_{k=l+1}^{m} (1 + \lambda_k)a_k
\end{aligned}
$$
이다. $\sum_k \lambda_ka_k < \infty$이므로 $(v_m)$은 [[hilbert-space|힐베르트 공간]] $\mathbf{H}^1_0(\Omega)$([[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (2))의 코시 수열이고 수렴한다. 극한은 $\mathbf{L}^2(\Omega)$에서의 극한 $u(t)$와 같다. 그러므로 $u(t) \in \mathbf{H}^1_0(\Omega)$이고 $\lVert \mathsf{D}u(t) \rVert^2 = \sum_k \lambda_ka_k = -\frac{1}{2}E'(t)$이다. 따라서
$$
N(t) = -\frac{E'(t)}{2E(t)} = -\frac{1}{2}(\ln E)'(t)
$$
이고, $(\ln E)'$이 단조증가이므로 $N$은 단조감소이다. 모든 $k$에서 $\lambda_k \ge \lambda_1$이므로 $N(t) \ge \lambda_1$이다. $0 < s \le t$이면 $[s, t]$에서 $\ln E(r) + 2N(s)r$의 $r$에 대한 도함수 $2(N(s) - N(r))$은 $0$ 이상이므로, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $\ln E(t) + 2N(s)t \ge \ln E(s) + 2N(s)s$이다. 이것이 마지막 부등식이다.

**5의 증명.** $g_k = \langle g, e_k \rangle$이라 하자. $u(T) = g$이면 $f_k = e^{\lambda_kT}g_k$이고 $\sum f_k^2 = \lVert f \rVert^2 < \infty$이다. 거꾸로 $\sum e^{2\lambda_kT}g_k^2 < \infty$이면 힐베르트 공간의 정규직교 기저의 (3)에 의해 $\langle f, e_k \rangle = e^{\lambda_kT}g_k$인 $f \in \mathbf{L}^2(\Omega)$가 있고, 이때 $u(T)$와 $g$의 계수가 같으므로 $u(T) = g$이다. 하나뿐이라는 것은 (2)의 (i)이다.

**6의 증명.** 위에서 고윳값과 고유벡터에 대해 쓴 것은 $(e_k)$가 정규직교 기저라는 것, 모든 $\lambda_k$가 $0$ 이상이고 한없이 커져 한 수가 유한 번만 되풀이된다는 것, 유한 일차결합의 기울기의 크기의 식과 고유벡터의 정의식뿐이다. 모두 노이만 고윳값의 (1)과 정의에 있다. $N(t) \ge 0$은 분명하다.
:::

## 예시와 반례

:::example[두 물결로 확인하기]
$\Omega = (0, \pi)$이면 $\lambda_k = k^2$입니다. $f = e_1 + e_2$라 하면 $E(t) = e^{-2t} + e^{-8t}$입니다. $T = 1$, $t = \frac{1}{2}$에서 (1)의 왼쪽은 $e^{-1} + e^{-4} \approx 0.386$이고 오른쪽은
$$
\sqrt{2(e^{-2} + e^{-8})} \approx 0.521
$$
입니다. $N$은 처음에 $\frac{1 + 4}{2} = 2.5$로 가고($t \to 0+$), $t = \frac{1}{2}$에서는
$$
\frac{e^{-1} + 4e^{-4}}{e^{-1} + e^{-4}} \approx 1.14
$$
로 줄어듭니다. 잔물결이 먼저 사라져 $\lambda_1 = 1$에 가까워집니다.
:::

:::example[지금의 모양으로 미래의 온도를 아래에서 어림하기]
(3)의 마지막 부등식은 온도가 너무 빨리 사라질 수 없다는 말입니다. 지금의 크기 $E(s)$와 기울기의 비 $N(s)$만 재면 앞으로 모든 시각의 크기의 하한을 얻습니다. 위의 예에서 $s = \frac{1}{2}$로 두면 $t \ge \frac{1}{2}$에서 $E(t) \ge E\bigl(\tfrac{1}{2}\bigr)e^{-2N(1/2)(t - 1/2)}$이고 지수의 계수는 약 $2.28$입니다. 참인 빠르기는 오래 지나면 $2$입니다.
:::

:::counterexample[고른 온도는 과거가 없다]
$\Omega = (0, \pi)$의 두 끝을 $0$으로 묶고 $g = J_\Omega1$이라 합시다. $k$가 홀수이면 $\langle g, e_k \rangle = \sqrt{\frac{2}{\pi}}\,\frac{2}{k}$이므로
$$
\sum_{k} e^{2k^2T}\langle g, e_k \rangle^2
$$
의 항은 $0$으로 가지 않습니다. (5)에 의해 어떤 $T > 0$에서도 $u(T) = g$인 처음 온도는 없습니다. 양쪽 끝이 $0$인 막대가 얼마 동안 식은 뒤에 안쪽이 어디나 $1$도일 수는 없습니다.
:::

:::counterexample[반응항이 있으면 현재가 과거를 정하지 못할 수 있다]
전체 공간에서 $\partial_tu = \operatorname{lap} u - 2\sqrt{|u|}$를 봅시다. $s > 0$마다
$$
\begin{aligned}
u_s(x, t) &= (s - t)^2 \quad (0 \le t \le s), \\
u_s(x, t) &= 0 \quad (t > s)
\end{aligned}
$$
은 연속미분가능하고 $t \le s$에서 $\partial_tu_s = -2(s - t) = -2\sqrt{|u_s|}$이므로 해입니다. $T > s$인 시각에는 $s$가 무엇이든 온도가 $0$입니다. 지금 $0$이라는 것만으로는 언제 식었는지 알 수 없습니다. 이 항목의 증명은 해를 고유벡터로 나누는 데 기대므로 이런 방정식에는 쓸 수 없습니다.
:::

## 확인 질문

:::check[E(0) 을 모르고 E(T) 가 작다는 것만 알면 E(t) 가 작다고 할 수 있는가? 0 < t < T 이다.]
할 수 없습니다. $f = e^{\lambda_kt}e_k$이면 $E(t) = 1$이지만 $E(T) = e^{-2\lambda_k(T - t)}$은 $k$가 크면 얼마든지 작습니다. 이때 $E(0) = e^{2\lambda_kt}$이 크므로 (1)에는 어긋나지 않습니다. 가운데를 누르려면 처음의 크기에 대한 한계가 꼭 필요합니다.
:::

:::check[영역이 두 조각으로 떨어져 있고 f 가 한 조각의 첫 고유함수와 다른 조각의 첫 고유함수의 합이면 (1)의 등호가 성립하는가?]
두 조각의 첫 고윳값이 같으면 성립하고 다르면 성립하지 않습니다. (4)의 조건은 $f$가 하나의 $E_\lambda(\Omega)$의 원소라는 것뿐이고, 고유공간의 차원이 둘 이상이어도 됩니다. 크기가 같은 두 공이 떨어져 있으면 합도 같은 고유공간에 듭니다.
:::
