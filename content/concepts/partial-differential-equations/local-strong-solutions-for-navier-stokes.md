---
title: 강한 해의 국소 존재
title_en: Local Existence of Strong Solutions
aliases: [나비에–스토크스 방정식의 강한 해, 주기 상자의 강한 해, 강한 해의 유일성, 최대 존재 시각, 갈레르킨 방정식의 수렴, strong solution of the Navier–Stokes equations, local well-posedness in V, maximal existence time, Galerkin approximation]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "35A01", "35A02", "76D05"]
level: grad
summary: 주기 상자에서 처음 속도의 기울기가 제곱적분가능하면 나비에–스토크스 방정식의 강한 해가 어느 시각까지 정확히 하나 있다는 것을 증명한다. 진동수를 자른 상미분방정식의 해가 기울기가 눌리는 동안 수렴한다는 것을 보이므로 부분열을 고르지 않는다. 해가 끝나는 시각이 있으면 그 앞에서 기울기가 정해진 빠르기 이상으로 커진다.
proof: full
requires: [finite-sum-of-reals, solenoidal-spaces, periodic-flows-by-fourier-series, hilbert-space-valued-functions-of-time, interval, improper-integral, continuously-differentiable-maps-are-locally-lipschitz, maximal-solution, maximal-solution-leaves-compact-sets, gronwall-inequality, uniqueness-on-an-interval, scaling-and-critical-norms]
sources:
  - ref: ozanski-pooley-leray-review
    loc: "3.2절, 정의 3.7 (p.28), 보조정리 3.8 (p.29), 정리 3.9 (pp.29–32); 3.3절, 따름정리 3.11, 3.12 (p.35); 3.4절, 정의 3.15, 보조정리 3.16 (p.37), 정리 3.17 (pp.38–39)"
    checked: original
    note: "출처는 전체 공간 ℝ³, ν = 1 에서 L² 와 L^∞ 에 드는 처음 속도로 강한 해를 정하고, 오센 핵을 쓴 반복으로 국소 존재와 유일성을, 이어서 T₀ > C/‖∇u₀‖⁴ 와 ‖∇u(t)‖ ≥ C/(T₀−t)^{1/4} 을 얻는다. 기울기가 제곱적분가능한 처음 속도에서는 정리 3.17 이 반강한 해가 C/‖∇u₀‖⁴ 까지 하나 있다는 것을 보이고, 이것이 이 항목의 (3), (4)에 가장 가깝다. 이 항목은 주기 상자를 쓰고, 해의 정의도 푸리에 계수에 맞게 다르다. 상수와 증명은 이 사이트에서 썼다."
  - ref: leray-viscous-liquid-translation
    loc: "§24 (원문 pp.228–230, PDF pp.73–77)"
    checked: original
    note: "출처는 전체 공간에서 속도와 기울기가 제곱적분가능하고 발산이 0 인 처음 상태에 반정칙인 해가 있고 그 시간이 ν³/‖∇u₀‖⁴ 의 상수배 이상이라는 것을 증명한다. 상수의 값은 적지 않는다."
  - ref: schoeffel-fluid-mechanics
    loc: "§14 (pp.74–75)"
    checked: original
    note: "출처는 3차원에서 ‖∇v‖² 의 미분이 ‖∇v‖⁶ 의 상수배 이하라는 부등식에서 1/‖∇v₀‖⁴ 에 비례하는 시간을 얻는다. 이 항목의 (1)의 부등식에서 (3)의 시간이 나오는 까닭과 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \in \{2, 3\}$, $\nu > 0$이고 힘은 $0$이다. 주기 상자의 $H_{\mathrm{per}}$, $V_{\mathrm{per}}$는 [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 것이고, $\lVert u \rVert_s$, $V^s_{\mathrm{per}}$, $\mathsf{A}(u)$, $\operatorname{lap} u$, $\mathsf{B}(u, v)$, $\mathcal{V}_M$, $\mathsf{T}_M$은 [[periodic-flows-by-fourier-series|주기 흐름의 푸리에 계수]]의 것이다. $V_{\mathrm{per}}$에서 $\lVert u \rVert_1 = \lVert \mathsf{D}u \rVert$이다. 시각의 함수의 연속과 미분은 [[hilbert-space-valued-functions-of-time|시각의 힐베르트 공간 값 함수]]의 것이다.

**강한 해.** $J$가 $0$을 가장 작은 원소로 갖고 점이 둘 이상인 [[interval|구간]]이고 $J_0 = J - \{0\}$이라 하자. $u : J \to V_{\mathrm{per}}$가 $J$ 위의 **강한 해**(strong solution)라는 것은 정확히 다음이 모두 성립할 때이다.

- (가) $u$는 노름 $\lVert \cdot \rVert_1$로 연속이다.
- (나) $t \in J_0$이면 $\lVert u(t) \rVert_2 < \infty$이고, $\operatorname{lap} u : J_0 \to H_{\mathrm{per}}$는 연속이며, $\tau \in J_0$이면 [[improper-integral|이상적분]] $\int_0^\tau\lVert u(t) \rVert_2^2\,dt$가 수렴한다.
- (다) $u : J_0 \to H_{\mathrm{per}}$는 연속미분가능하고 $J_0$에서
  $$
  u' = \nu\operatorname{lap} u - \mathsf{B}(u, u)
  $$
  이다.

$u(0)$을 처음 속도라 한다. 다음이 성립한다.

1. (**갈레르킨 방정식**) $u_0 \in H_{\mathrm{per}}$이면 자연수 $M$마다
   $$
   \begin{aligned}
   &u_M' = \nu\operatorname{lap} u_M \\
   &\qquad - \mathsf{T}_M\mathsf{B}(u_M, u_M), \\
   &u_M(0) = \mathsf{T}_Mu_0
   \end{aligned}
   $$
   인 연속미분가능한 $u_M : [0, \infty) \to \mathcal{V}_M$이 정확히 하나 있다. 모든 $t \ge 0$에서
   $$
   \begin{aligned}
   &\lVert u_M(t) \rVert^2 + 2\nu\int_0^t\lVert u_M(s) \rVert_1^2\,ds \\
   &\quad = \lVert \mathsf{T}_Mu_0 \rVert^2
   \end{aligned}
   $$
   이고 $y = \lVert u_M \rVert_1^2$은
   $$
   y' + \nu\lVert u_M \rVert_2^2 \le \frac{27}{16\nu^3}\,y^3
   $$
   을 만족한다.
2. (**기울기가 눌리면 수렴한다**) $u_0 \in H_{\mathrm{per}}$, $T > 0$, $B \ge 0$이고 모든 자연수 $M$과 $t \in [0, T]$에서 $\lVert u_M(t) \rVert_1 \le B$라 하자. 그러면 $u_0 \in V_{\mathrm{per}}$이고 다음이 성립한다.
   - (i) $[0, T]$ 위의 강한 해 $u$가 있어 $u(0) = u_0$이고, $M$과 관계없는 수 $C$가 있어 $\sup_{0 \le t \le T}\lVert u_M(t) - u(t) \rVert \le C/M$이다. $0 < \delta < T$이고 $s \ge 0$이면 $\sup_{\delta \le t \le T}\lVert u_M(t) - u(t) \rVert_s \to 0$이다.
   - (ii) $0$ 이상인 정수 $j$마다 $\nu$, $T$, $B$, $j$만으로 정해지고 $T$와 $B$에 대하여 단조증가인 수 $K_j$가 있어, $0 < t \le T$에서
     $$
     t^j\lVert u(t) \rVert_{j+1}^2 \le K_jB^2
     $$
     이다.
3. (**국소 존재**) $u_0 \in V_{\mathrm{per}}$이면 강한 해가 있다. $u_0 \ne 0$이면
   $$
   0 < \tau < \frac{8\nu^3}{27\lVert u_0 \rVert_1^4}
   $$
   인 모든 $\tau$에서 (2)의 가정이 $T = \tau$와
   $$
   B = \Bigl(\lVert u_0 \rVert_1^{-4} - \frac{27\tau}{8\nu^3}\Bigr)^{-1/4}
   $$
   으로 성립한다. $u_0 = 0$이면 $u = 0$이 $[0, \infty)$ 위의 강한 해이다.
4. (**유일성**) $u$와 $v$가 각각 $J$와 $J'$ 위의 강한 해이면 $t \in J \cap J'$에서
   $$
   \begin{aligned}
   &\lVert u(t) - v(t) \rVert^2 \le \lVert u(0) - v(0) \rVert^2 \\
   &\quad \cdot \exp\Bigl(\frac{1}{2\nu}\int_0^t\lVert v(s) \rVert_2^2\,ds\Bigr)
   \end{aligned}
   $$
   이다. 특히 처음 속도가 같으면 $J \cap J'$에서 $u = v$이다.
5. (**최대 존재 시각**) $u_0 \in V_{\mathrm{per}}$이면 $T_* \in (0, \infty]$와 $[0, T_*)$ 위의 강한 해 $u$가 있어, $u(0) = u_0$이고 처음 속도가 $u_0$인 모든 강한 해는 $u$의 제한이다. $T_* < \infty$이면 $0 \le t < T_*$에서
   $$
   \lVert u(t) \rVert_1^4 \ge \frac{8\nu^3}{27(T_* - t)}
   $$
   이다.
:::

:::english
Let $n \in \{2, 3\}$ and $\nu > 0$, with no force. The spaces $H_{\mathrm{per}}$, $V_{\mathrm{per}}$ of the periodic box are those of the entry on divergence-free fields, and $\lVert u \rVert_s$, $V^s_{\mathrm{per}}$, $\mathsf{A}(u)$, $\operatorname{lap} u$, $\mathsf{B}(u, v)$, $\mathcal{V}_M$, $\mathsf{T}_M$ are those of the entry on the Fourier coefficients of periodic flows. On $V_{\mathrm{per}}$ we have $\lVert u \rVert_1 = \lVert \mathsf{D}u \rVert$. Continuity and derivatives of functions of time are those of the entry on Hilbert-space-valued functions.

**Strong solutions.** Let $J$ be an interval with more than one point whose smallest element is $0$, and let $J_0 = J - \{0\}$. A function $u : J \to V_{\mathrm{per}}$ is a strong solution on $J$ exactly when all of the following hold.

- (a) $u$ is continuous for the norm $\lVert \cdot \rVert_1$.
- (b) For $t \in J_0$ we have $\lVert u(t) \rVert_2 < \infty$, the map $\operatorname{lap} u : J_0 \to H_{\mathrm{per}}$ is continuous, and for $\tau \in J_0$ the improper integral $\int_0^\tau\lVert u(t) \rVert_2^2\,dt$ converges.
- (c) $u : J_0 \to H_{\mathrm{per}}$ is continuously differentiable and $u' = \nu\operatorname{lap} u - \mathsf{B}(u, u)$ on $J_0$.

We call $u(0)$ the initial velocity. The following hold.

1. (The Galerkin equations) If $u_0 \in H_{\mathrm{per}}$, then for each natural number $M$ there is exactly one continuously differentiable $u_M : [0, \infty) \to \mathcal{V}_M$ with $u_M' = \nu\operatorname{lap} u_M - \mathsf{T}_M\mathsf{B}(u_M, u_M)$ and $u_M(0) = \mathsf{T}_Mu_0$. For all $t \ge 0$, $\lVert u_M(t) \rVert^2 + 2\nu\int_0^t\lVert u_M(s) \rVert_1^2\,ds = \lVert \mathsf{T}_Mu_0 \rVert^2$, and $y = \lVert u_M \rVert_1^2$ satisfies $y' + \nu\lVert u_M \rVert_2^2 \le \frac{27}{16\nu^3}y^3$.
2. (Convergence while the gradient is bounded) Let $u_0 \in H_{\mathrm{per}}$, $T > 0$, $B \ge 0$, and suppose $\lVert u_M(t) \rVert_1 \le B$ for all natural numbers $M$ and $t \in [0, T]$. Then $u_0 \in V_{\mathrm{per}}$ and the following hold.
   - (i) There is a strong solution $u$ on $[0, T]$ with $u(0) = u_0$, and a number $C$ independent of $M$ with $\sup_{0 \le t \le T}\lVert u_M(t) - u(t) \rVert \le C/M$. If $0 < \delta < T$ and $s \ge 0$, then $\sup_{\delta \le t \le T}\lVert u_M(t) - u(t) \rVert_s \to 0$.
   - (ii) For each integer $j \ge 0$ there is a number $K_j$, determined by $\nu$, $T$, $B$, $j$ alone and increasing in $T$ and $B$, with $t^j\lVert u(t) \rVert_{j+1}^2 \le K_jB^2$ for $0 < t \le T$.
3. (Local existence) If $u_0 \in V_{\mathrm{per}}$, there is a strong solution. If $u_0 \ne 0$, then for every $\tau$ with $0 < \tau < \frac{8\nu^3}{27\lVert u_0 \rVert_1^4}$ the hypothesis of (2) holds with $T = \tau$ and $B = (\lVert u_0 \rVert_1^{-4} - \frac{27\tau}{8\nu^3})^{-1/4}$. If $u_0 = 0$, then $u = 0$ is a strong solution on $[0, \infty)$.
4. (Uniqueness) If $u$ and $v$ are strong solutions on $J$ and $J'$, then for $t \in J \cap J'$ we have $\lVert u(t) - v(t) \rVert^2 \le \lVert u(0) - v(0) \rVert^2\exp(\frac{1}{2\nu}\int_0^t\lVert v(s) \rVert_2^2\,ds)$. In particular, if the initial velocities agree, then $u = v$ on $J \cap J'$.
5. (The maximal time of existence) If $u_0 \in V_{\mathrm{per}}$, there are $T_* \in (0, \infty]$ and a strong solution $u$ on $[0, T_*)$ with $u(0) = u_0$ such that every strong solution with initial velocity $u_0$ is a restriction of $u$. If $T_* < \infty$, then $\lVert u(t) \rVert_1^4 \ge \frac{8\nu^3}{27(T_* - t)}$ for $0 \le t < T_*$.
:::

## 직관

에너지 등식은 흐름의 전체 크기를 누르지만 잔물결을 누르지 못합니다. 매끄러운 해를 얻으려면 기울기의 크기 $\lVert u \rVert_1$을 눌러야 합니다. 그 변화에는 두 힘이 있습니다. 점성은 $-\nu\lVert u \rVert_2^2$만큼 줄이고, 대류항은 많아야 $\lVert u \rVert_1^{3/2}\lVert u \rVert_2^{3/2}$만큼 늘립니다. $\lVert u \rVert_2$의 거듭제곱이 점성 쪽이 크므로 점성이 대류항의 대부분을 먹고, 남는 것은 $\lVert u \rVert_1^6$입니다. 그래서 $y' \le Cy^3$이라는 상미분방정식의 부등식이 나옵니다. 이런 $y$는 유한한 시각에 무한대로 갈 수도 있지만, 그 전까지의 얼마 동안은 확실히 눌립니다. 국소 존재의 "국소"가 이 시간입니다.

해를 만드는 방법은 진동수를 $M$까지만 남긴 방정식을 푸는 것입니다. 이것은 유한 개의 수에 대한 상미분방정식입니다. 보통은 $M$을 키우며 부분열을 골라 극한을 얻습니다. 여기서는 그럴 필요가 없습니다. $\lVert u_M \rVert_1$이 눌려 있으면 잘라 낸 부분의 크기가 $1/M$쯤이므로 두 어림해의 차이를 바로 계산할 수 있고, 어림해 전체가 코시 열이 됩니다.

(2)의 (ii)는 점성이 매끄럽게 만드는 힘을 보여 줍니다. 처음에는 기울기만 제곱적분가능해도, 시각이 $0$을 조금만 지나면 몇 번을 미분한 크기든 유한합니다. 대신 $t \to 0$일 때는 커질 수 있고, 그 빠르기가 $t^{-j/2}$입니다.

(5)의 마지막 식은 해가 끝난다면 어떻게 끝나는지를 말합니다. 기울기는 끝나는 시각 앞에서 적어도 $(T_* - t)^{-1/4}$의 빠르기로 커져야 합니다. 그런 $T_*$가 3차원에서 실제로 있는지는 알려져 있지 않습니다.

:::figure{name="local-strong-solutions-for-navier-stokes" alt="시각에 대한 그래프이다. 파랑 곡선은 처음 기울기에서 시작해 점점 가파르게 커져 세로 점선에서 위로 끝없이 올라간다. 초록 곡선은 같은 점에서 시작해 0으로 줄어든다."}
파랑 곡선은 (3)의 어림에서 나온 상한 $(\lVert u_0 \rVert_1^{-4} - \frac{27t}{8\nu^3})^{-1/4}$입니다. 점선의 시각에 무한대로 가는 것은 상한이지 해가 아닙니다. 예시의 정확한 해 $e^{-\nu t}u_0$의 크기(초록)는 그 뒤에도 줄기만 합니다. 처음 기울기를 조금만 키워도 어림이 있는 시간이 아주 짧아집니다.
:::

## 증명

:::idea
진동수를 자른 방정식을 풀고 $\lVert u_M \rVert_1$의 부등식을 얻는다. 기울기가 눌리면 $\int\mathsf{A}(u_M)^2$이 눌리고, 이 수 하나로 어림해의 차이, 높은 노름, 유일성을 모두 그론월 부등식으로 다룬다.
:::

:::hint
$N > M$일 때 $w = u_N - u_M$의 식에는 $\mathsf{T}_M$으로 잘린 대류항이 남는다. 그것은 $w$의 진동수가 $M$보다 큰 부분하고만 곱해지고, 그 부분은 $M^{-1}\lVert w \rVert_1$ 이하이다.
:::

:::hint
$t = 0$에서 높은 노름이 유한하지 않으므로 $t^j\lVert u_M \rVert_{j+1}^2$을 미분한다. 새로 생기는 $jt^{j-1}\lVert u_M \rVert_{j+1}^2$의 적분은 앞 단계에서 눌려 있다.
:::

:::hint
시각 $0$에서 $\lVert \cdot \rVert_1$로 연속인 것은 두 가지에서 나온다. 계수마다 수렴한다는 것과 $\lVert u(t) \rVert_1$의 위쪽 극한이 $\lVert u_0 \rVert_1$ 이하라는 것이다.
:::

:::proof
푸리에 계수 항목의 (1), (2), (4)를 여기서는 계수 (1), 계수 (2), 계수 (4)로 부른다. 계수 (1)의 (iii)과 계수 (2)의 (i)에 의해
$$
\mathsf{A}(u)^2 \le \lVert u \rVert_1\lVert u \rVert_2 \le \lVert u \rVert_2^2 \quad (\mathrm{a})
$$
이다. 또 $a, b \ge 0$, $c > 0$이면 $2ab \le ca^2 + c^{-1}b^2$이다.

**1의 증명.** $\mathcal{V}_M$은 유한차원이고, 정규직교 기저의 좌표로 적으면 방정식의 오른쪽은 좌표의 다항식이다. 국소 립시츠이므로([[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 국소 립시츠]]의 (3)) [[maximal-solution|최대 해]]가 하나 있다. $u_M \in \mathcal{V}_M$이므로 $\langle \mathsf{T}_M\mathsf{B}(u_M, u_M), u_M \rangle = \langle \mathsf{B}(u_M, u_M), u_M \rangle = 0$이고(계수 (4)의 (ii)), 따라서 $\frac{d}{dt}\lVert u_M \rVert^2 = -2\nu\lVert u_M \rVert_1^2$이다. $\lVert u_M \rVert$은 늘지 않으므로 [[maximal-solution-leaves-compact-sets|최대 해는 콤팩트 집합을 벗어난다]]의 (4)의 (ii)에 의해 해는 $[0, \infty)$에서 있고, 적분하면 적힌 등식이다.

방정식의 계수에 $|k|^2$을 곱해 $u_M$과 내적하면, 계수 (4)의 (iv)에 의해
$$
\begin{aligned}
&\tfrac12y' + \nu\lVert u_M \rVert_2^2 \\
&\ \le y^{3/4}\lVert u_M \rVert_2^{3/2} \\
&\ \le \frac{\nu}{2}\lVert u_M \rVert_2^2 + \frac{27}{32\nu^3}y^3
\end{aligned}
$$
이다. 마지막 줄은 $z \ge 0$에서 $y^{3/4}z^{3/2} - \frac{\nu}{2}z^2$의 최댓값이 $z^{1/2} = \frac{3}{2\nu}y^{3/4}$일 때의 $\frac{27}{32\nu^3}y^3$이라는 것이다. 두 배 하면 적힌 부등식이다.

**2의 증명: 준비.** $\lVert \mathsf{T}_Mu_0 \rVert_1 \le B$이므로 유한 부분합의 상한을 취하면 $\lVert u_0 \rVert_1 \le B$이다. (1)의 부등식을 적분하면 $\nu\int_0^T\lVert u_M \rVert_2^2 \le B^2 + \frac{27}{16\nu^3}B^6T$이고 (a)에 의해
$$
\begin{aligned}
&\int_0^T\mathsf{A}(u_M)^2\,dt \le E, \\
&E = \frac{1}{\nu}\Bigl(B^2 + \frac{27}{16\nu^3}B^6T\Bigr) \quad (\mathrm{b})
\end{aligned}
$$
이다.

**2의 증명: 높은 노름.** $s = j + 1$이라 하자. 계수 (4)의 (iii)에 의해
$$
\begin{aligned}
&\frac{d}{dt}\lVert u_M \rVert_s^2 \\
&\ \le -2\nu\lVert u_M \rVert_{s+1}^2 \\
&\quad + 2 \cdot 2^s\mathsf{A}(u_M)\lVert u_M \rVert_s\lVert u_M \rVert_{s+1} \\
&\ \le -\nu\lVert u_M \rVert_{s+1}^2 \\
&\quad + \frac{4^s}{\nu}\mathsf{A}(u_M)^2\lVert u_M \rVert_s^2 \quad (\mathrm{c})
\end{aligned}
$$
이다. $\varphi_j = t^j\lVert u_M \rVert_{j+1}^2$이라 하고, $K_0 = 1 + 4E/\nu$, $j \ge 1$에서 $e_j = 4^{j+1}E/\nu$,
$$
K_j = \frac{j}{\nu}K_{j-1}(1 + e_j)\exp(e_j)
$$
로 두자. 모든 $M$과 $0 \le t \le T$에서
$$
\begin{aligned}
&\varphi_j(t) \le K_jB^2, \\
&\nu\int_0^Tt^j\lVert u_M \rVert_{j+2}^2\,dt \le K_jB^2 \quad (\mathrm{d})
\end{aligned}
$$
임을 $j$에 대한 귀납법으로 보인다. $j = 0$이면 앞의 것은 가정이고, 뒤의 것은 (c)를 적분하고 (b)를 쓴 것이다. $j \ge 1$이면 (c)에 의해
$$
\begin{aligned}
&\varphi_j' + \nu t^j\lVert u_M \rVert_{j+2}^2 \\
&\ \le jt^{j-1}\lVert u_M \rVert_{j+1}^2 \\
&\quad + \frac{4^{j+1}}{\nu}\mathsf{A}(u_M)^2\varphi_j
\end{aligned}
$$
이다. $\varphi_j(0) = 0$이고 오른쪽 첫 항의 적분은 앞 단계에 의해 $\frac{j}{\nu}K_{j-1}B^2$ 이하이다. [[gronwall-inequality|그론월 부등식]]의 (1)에 의해 $\varphi_j \le \frac{j}{\nu}K_{j-1}B^2\exp(e_j)$이고, 이것을 적분한 부등식에 다시 넣으면 둘째 어림이 나온다. $E$는 $T$와 $B$에 대하여 단조증가이므로 $K_j$도 그렇다.

**2의 증명: 코시 열.** $N > M$이고 $w = u_N - u_M$이라 하자. 계수 (4)의 (i)의 식은 두 벡터장에 대하여 각각 선형이므로 $\mathsf{B}(u_N, u_N) - \mathsf{B}(u_M, u_M) = \mathsf{B}(u_N, w) + \mathsf{B}(w, u_M)$이다. $w \in \mathcal{V}_N$이고, $u_M$의 식의 $\mathsf{T}_M$은 내적에서 $w$ 쪽으로 옮길 수 있다. $w^\sharp = w - \mathsf{T}_Mw$로 쓰면
$$
\begin{aligned}
&\tfrac12\frac{d}{dt}\lVert w \rVert^2 + \nu\lVert w \rVert_1^2 \\
&\ = -\langle \mathsf{B}(w, u_M), w \rangle \\
&\quad - \langle \mathsf{B}(u_M, u_M), w^\sharp \rangle
\end{aligned}
$$
이다. $\langle \mathsf{B}(u_N, w), w \rangle = 0$을 썼다. 첫 항은 계수 (4)의 (ii)에 의해 $\mathsf{A}(u_M)\lVert w \rVert\lVert w \rVert_1$ 이하이다. 둘째 항은 $\mathsf{A}(u_M)\lVert u_M \rVert_1\lVert w^\sharp \rVert \le \mathsf{A}(u_M)BM^{-1}\lVert w \rVert_1$ 이하이다. 그러므로
$$
\begin{aligned}
&\frac{d}{dt}\lVert w \rVert^2 + \nu\lVert w \rVert_1^2 \\
&\ \le \frac{2}{\nu}\mathsf{A}(u_M)^2\Bigl(\lVert w \rVert^2 + \frac{B^2}{M^2}\Bigr)
\end{aligned}
$$
이다. $\lVert w(0) \rVert \le \lVert u_0 - \mathsf{T}_Mu_0 \rVert \le B/M$이므로 그론월 부등식을 $\lVert w \rVert^2 + B^2M^{-2}$에 쓰면
$$
\sup_{0 \le t \le T}\lVert w(t) \rVert \le \frac{C}{M}, \quad C = \sqrt2\,Be^{E/\nu}
$$
이다. 그러므로 $(u_M)$은 $C([0, T]; H_{\mathrm{per}})$의 코시 열이고 극한 $u$가 있으며($C([0, T]; H)$의 완비성) $\lVert u_M - u \rVert \le C/M$이다. 계수마다 수렴하므로 (d)와 가정은 유한 부분합을 거쳐 $u$로 넘어간다. 곧 $\lVert u(t) \rVert_1 \le B$이고 $t^j\lVert u(t) \rVert_{j+1}^2 \le K_jB^2$이다. 이것이 (ii)이다. $s$가 정수가 아니어도 $0 < \delta \le t \le T$에서 $\lVert u(t) \rVert_s$와 $\lVert u_M(t) \rVert_s$는 $t$와 $M$에 관계없이 눌린다. 계수 (1)의 (iii)에 의해 $\lVert u_M - u \rVert_s^2 \le \lVert u_M - u \rVert\lVert u_M - u \rVert_{2s}$이므로 $[\delta, T]$에서 고르게 $0$으로 간다.

**2의 증명: 방정식.** $s = 2$로 쓰면 $\operatorname{lap} u_M \to \operatorname{lap} u$가 $[\delta, T]$에서 고르게 $H_{\mathrm{per}}$에서 수렴하고, $\operatorname{lap} u$는 $(0, T]$에서 연속이다. (d)의 $j = 0$에서 $\nu\int_\delta^T\lVert u \rVert_2^2 \le K_0B^2$이므로 이상적분도 수렴한다. 계수 (4)의 (i)과 (a)에 의해
$$
\begin{aligned}
&\lVert \mathsf{B}(u, u) - \mathsf{B}(u_M, u_M) \rVert \\
&\ \le \mathsf{A}(u)\lVert u - u_M \rVert_1 \\
&\quad + \mathsf{A}(u - u_M)\lVert u_M \rVert_1
\end{aligned}
$$
이고 이것도 $[\delta, T]$에서 고르게 $0$으로 간다. 같은 어림으로 $\mathsf{B}(u, u)$는 $(0, T]$에서 연속이다. 계수 (4)의 (iii)에서 $s = 2$로 두면 $\lVert \mathsf{B}(u, u) \rVert_1$은 $[\delta, T]$에서 눌리므로 $\lVert \mathsf{B}(u, u) - \mathsf{T}_M\mathsf{B}(u, u) \rVert$도 고르게 $0$으로 간다. 따라서 $g = \nu\operatorname{lap} u - \mathsf{B}(u, u)$로 쓰면 $u_M' \to g$가 고르게 수렴한다. $h \in H_{\mathrm{per}}$마다 $\langle u_M, h \rangle$의 적분의 식에서 극한을 취하면 $\langle u(t), h \rangle - \langle u(\delta), h \rangle = \int_\delta^t\langle g, h \rangle$이고, 힐베르트 공간 값 함수 항목의 (2)의 (ii)에 의해 $u$는 $(0, T]$에서 연속미분가능하며 $u' = g$이다.

**2의 증명: 시각 $0$.** $(0, T]$에서 $\lVert \cdot \rVert_1$로 연속인 것은 보았다. (1)의 부등식에서 $\lVert u_M(t) \rVert_1^2 \le \lVert u_0 \rVert_1^2 + \frac{27}{16\nu^3}B^6t$이고 $M \to \infty$로 보내면 $u$도 그렇다. 자연수 $r$에 대하여
$$
\begin{aligned}
&\lVert u(t) - u_0 \rVert_1^2 \\
&\ = \lVert u(t) \rVert_1^2 + \lVert u_0 \rVert_1^2 \\
&\quad - 2\langle u(t), u_0 \rangle_1 \\
&\ \le 2\lVert u_0 \rVert_1^2 + \frac{27}{16\nu^3}B^6t \\
&\quad - 2\langle u(t), \mathsf{T}_ru_0 \rangle_1 \\
&\quad + 2B\lVert u_0 - \mathsf{T}_ru_0 \rVert_1
\end{aligned}
$$
이다. $r$를 고정하고 $t \to 0^+$로 보내면 $H_{\mathrm{per}}$에서 $u(t) \to u_0$이므로 $\langle u(t), \mathsf{T}_ru_0 \rangle_1 \to \lVert \mathsf{T}_ru_0 \rVert_1^2$이다. 그래서 왼쪽의 위쪽 극한은 $2\lVert u_0 - \mathsf{T}_ru_0 \rVert_1^2 + 2B\lVert u_0 - \mathsf{T}_ru_0 \rVert_1$ 이하이고, $r$를 키우면 $0$이다. (i)이 나왔다.

**3의 증명.** $u_0 \ne 0$이고 $\mathsf{T}_Mu_0 \ne 0$이라 하자. 상수함수 $0$도 갈레르킨 방정식의 해이고 [[uniqueness-on-an-interval|구간 전체에서의 유일성]]의 (3)에 의해 두 해의 그래프는 만나지 않으므로 $y > 0$이다. (1)에 의해 $(y^{-2})' = -2y^{-3}y' \ge -\frac{27}{8\nu^3}$이고
$$
\begin{aligned}
y(t)^{-2} &\ge y(0)^{-2} - \frac{27t}{8\nu^3} \\
&\ge \lVert u_0 \rVert_1^{-4} - \frac{27\tau}{8\nu^3} > 0
\end{aligned}
$$
이므로 $t \le \tau$에서 $\lVert u_M(t) \rVert_1 \le B$이다. $\mathsf{T}_Mu_0 = 0$이면 $u_M = 0$이다. (2)를 쓰면 강한 해가 나온다.

**4의 증명.** $w = u - v$라 하자. $\mathsf{B}(u, u) - \mathsf{B}(v, v) = \mathsf{B}(u, w) + \mathsf{B}(w, v)$이므로 $t \in J \cap J'$, $t > 0$에서
$$
\begin{aligned}
&\tfrac12\frac{d}{dt}\lVert w \rVert^2 \\
&\ \le -\nu\lVert w \rVert_1^2 + \mathsf{A}(v)\lVert w \rVert\lVert w \rVert_1 \\
&\ \le \frac{1}{4\nu}\mathsf{A}(v)^2\lVert w \rVert^2
\end{aligned}
$$
이다. (a)에 의해 $\mathsf{A}(v)^2 \le \lVert v \rVert_2^2$이고 이것은 $t > 0$에서 연속이므로, $0 < \delta < t$에서 그론월 부등식을 쓰고 $\delta \to 0^+$로 보낸다. $\lVert w(\delta) \rVert \to \lVert w(0) \rVert$이고 지수는 이상적분으로 간다.

**5의 증명.** 방정식에 시각이 직접 나오지 않으므로 강한 해를 시각 $t_0 \in J$부터 본 것 $u(t_0 + \cdot)$도 강한 해이다. 처음 속도가 $u_0$인 강한 해가 있는 $[0, T]$의 $T$ 전체의 상한을 $T_*$라 하자. (4)에 의해 두 해는 함께 있는 곳에서 같으므로, $t < T_*$에서 $t \le T$인 아무 해의 값으로 $u(t)$를 정하면 $[0, T_*)$ 위의 강한 해가 된다.

(이어 붙이기) $u$가 $[0, T]$ 위의 강한 해이고 $0 \le t' < T$이며 $v$가 $v(0) = u(t')$인 $[0, \tau]$ 위의 강한 해라 하자. (4)에 의해 $t' \le t \le \min\{T, t' + \tau\}$에서 $u(t) = v(t - t')$이다. $t' < T$이므로 겹치는 구간에 점이 둘 이상 있고, 둘을 이은 함수는 $[0, \max\{T, t' + \tau\}]$ 위의 강한 해이다.

$T_* < \infty$이고 강한 해가 $[0, T_*]$에서 있다고 하자. $\lVert u \rVert_1$은 이 구간에서 연속이므로 유계이고, (3)에 의해 모든 $t' \in [0, T_*)$에서 $u(t')$를 처음 속도로 하는 해가 $t'$과 관계없는 길이 $\tau > 0$의 구간에서 있다. $t' > T_* - \tau$로 잡아 이으면 $T_*$의 뜻에 어긋난다. 그러므로 $T_* < \infty$이면 모든 강한 해의 구간은 $[0, T_*)$에 포함된다. $T_* = \infty$일 때도 마찬가지로 모든 강한 해는 $u$의 제한이다.

마지막으로 $T_* < \infty$, $t < T_*$라 하자. $u(t) = 0$이면 (3)에 의해 해가 끝나지 않으므로 $u(t) \ne 0$이다. $\tau < \frac{8\nu^3}{27\lVert u(t) \rVert_1^4}$이면 이어 붙이기에 의해 $t + \tau \le T_*$이다. $\tau$의 상한을 취하면 적힌 부등식이다.
:::

## 예시와 반례

:::example[보장되는 시간]
$n = 3$이고 $\lVert u_0 \rVert_1 = \nu$이면 (3)은 $\frac{8}{27\nu}$보다 짧은 시간을 보장합니다. 처음 기울기가 두 배이면 보장되는 시간은 $16$분의 $1$이 됩니다. 이것은 아래쪽 어림일 뿐이고, 실제로 해가 그때 끝난다는 말이 아닙니다.
:::

:::example[멈추지 않는 정확한 해]
$u_0$가 $(a\sin x_2, 0, 0)$이 주는 원소이면 $u(t) = e^{-\nu t}u_0$이 $[0, \infty)$ 위의 강한 해입니다. 대류항은 $0$입니다. $\lVert u_0 \rVert_1$은 $|a|$에 비례하므로 $|a|$가 크면 (3)이 보장하는 시간은 아주 짧지만, 해는 끝나지 않습니다. (4)에 의해 다른 강한 해는 없습니다.
:::

:::example[해가 끝나는 빠르기를 크기 바꾸기로 보기]
(5)의 부등식은 $\lVert u(t) \rVert_1^4(T_* - t) \ge \frac{8}{27}\nu^3$입니다. 전체 공간의 [[scaling-and-critical-norms|크기 바꾸기]]에서 $n = 3$이면 $\lVert Du \rVert^4$은 $\lambda^2$배가 되고 시간은 $\lambda^{-2}$배가 되므로, 왼쪽의 곱은 변하지 않는 모양입니다.
:::

:::counterexample[거친 처음 속도에서는 이 방법이 멈춘다]
$u_0 \in H_{\mathrm{per}}$이지만 $\lVert u_0 \rVert_1 = \infty$이면 (1)의 $u_M$은 모두 $[0, \infty)$에서 있지만, $\lVert u_M(0) \rVert_1$이 $M$과 함께 끝없이 커지므로 (2)의 가정이 성립하지 않습니다. $|\widehat{u_0}(k)|$가 $|k|^{-2}$쯤이면 $n = 3$에서 그렇습니다. $\sum|k|^{-4}$은 유한하지만 $\sum|k|^{-2}$은 무한하기 때문입니다.
:::

:::counterexample[부등식만으로는 끝나지 않는다고 말할 수 없다]
$c > 0$이고 $y' = cy^3$, $y(0) = y_0 > 0$인 함수는 $y(t) = (y_0^{-2} - 2ct)^{-1/2}$이고 시각 $1/(2cy_0^2)$에서 무한대로 갑니다. 그러므로 (1)의 부등식만 아는 사람은 $\lVert u \rVert_1$이 유한하게 남는다고 말할 수 없습니다. 그렇다고 해가 정말 끝난다는 것도 아닙니다. 부등식은 위쪽만 누릅니다.
:::

## 확인 질문

:::check[(2)에서 부분열을 고르지 않아도 되는 까닭은 무엇인가?]
$N > M$인 모든 두 어림해의 차이가 $C/M$ 이하라는 것을 직접 보였기 때문입니다. 그래서 수열 $(u_M)$ 전체가 완비인 공간 $C([0, T]; H_{\mathrm{per}})$의 코시 열이고 극한이 하나로 정해집니다. 이 어림에는 $\lVert u_M \rVert_1 \le B$가 꼭 쓰입니다.
:::

:::check[강한 해의 정의에서 $\int_0^\tau\lVert u \rVert_2^2\,dt$의 수렴은 유일성의 증명에서 어떻게 쓰이는가?]
그론월 부등식의 지수에 $\frac{1}{2\nu}\int_\delta^t\mathsf{A}(v)^2$이 나오고, $\delta \to 0^+$로 보낼 때 이것이 유한하게 남아야 $\lVert w(0) \rVert = 0$에서 $w = 0$을 얻습니다. $\mathsf{A}(v)^2 \le \lVert v \rVert_2^2$이므로 그 수렴이 이것을 보장합니다.
:::
