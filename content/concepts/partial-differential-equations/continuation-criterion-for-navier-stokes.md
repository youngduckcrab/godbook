---
title: 해가 끝나는 조건
title_en: A Continuation Criterion for the Navier–Stokes Equations
aliases: [강한 해의 연장 조건, 해가 끝나는 시각의 판정, 나비에–스토크스 방정식의 폭발 판정, 폭발의 빠르기, continuation criterion, blow-up criterion for the Navier–Stokes equations, blow-up rate, latest possible blow-up time]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "35B44", "76D05"]
level: grad
summary: 주기 상자의 강한 해가 어느 시각에서 끝나는 것은 그 앞에서 기울기가 무한히 커지는 것과 같고, 속도의 최댓값의 제곱의 적분이나 기울기의 네제곱의 적분이 무한한 것과도 같다는 것을 증명한다. 끝난다면 여러 크기가 적어도 얼마나 빨리 커져야 하는지와, 처음 에너지로 정해지는 시각 뒤에는 처음으로 끝날 수 없다는 것도 상수까지 적는다.
proof: full
requires: [local-strong-solutions-for-navier-stokes, periodic-flows-by-fourier-series, smoothness-of-strong-solutions, helmholtz-leray-decomposition, improper-integral, gronwall-inequality, taylor-green-vortex]
sources:
  - ref: ozanski-pooley-leray-review
    loc: "따름정리 3.12 (p.35), 정리 4.12 의 증명의 앞부분 (p.53)"
    checked: original
    note: "출처는 전체 공간 ℝ³, ν = 1 에서 강한 해가 끝날 때 속도의 최댓값과 기울기가 커지는 빠르기를 아래에서 누르고, 이것을 에너지 부등식에 넣어 끝나는 시각이 C‖u₀‖⁴ 이하라는 것을 얻는다. (3)의 (i)의 첫 부등식과 (4)의 첫 어림이 이에 해당한다. 주기 상자에서의 상수와 로그로 고친 어림, (1)과 (2)의 진술, 모든 증명은 이 사이트에서 썼다."
  - ref: leray-viscous-liquid-translation
    loc: "§21 (영어 번역은 PDF p.71 의 second characterisation of irregularities), §34, 식 (6.4) (PDF p.109)"
    checked: original
    note: "출처는 전체 공간에서 같은 두 사실을 상수의 값을 적지 않고 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \in \{2, 3\}$, $\nu > 0$이고 힘은 $0$이다. $u_0 \in V_{\mathrm{per}}$이고, $T_* \in (0, \infty]$와 $u : [0, T_*) \to V_{\mathrm{per}}$는 [[local-strong-solutions-for-navier-stokes|강한 해의 국소 존재]]의 (5)의 최대 존재 시각과 강한 해이다. $\lVert u \rVert_s$와 $\mathsf{A}(u)$는 [[periodic-flows-by-fourier-series|주기 흐름의 푸리에 계수]]의 것이고 $\lVert u \rVert_1 = \lVert \mathsf{D}u \rVert$이다. $0 < t < T_*$이면 $u(t)$는 [[smoothness-of-strong-solutions|강한 해는 매끄럽다]]의 (2)의 매끄러운 벡터장 $\widetilde{u}(\cdot, t)$가 주는 원소이다.
$$
\mathsf{m}(t) = \max_{x \in \mathbb{R}^n}|\widetilde{u}(x, t)|
$$
로 쓴다. $\mathsf{m}$은 $(0, T_*)$에서 연속이고 $\mathsf{m}(t) \le \mathsf{A}(u(t))$이다.

$E \ge 0$에 대하여 $\xi = \dfrac{27E^4}{32\nu^4}$으로 두고
$$
\Theta_\nu(E) = \begin{cases} \dfrac{\xi}{4\nu} & (\xi \le 1) \\[2ex] \dfrac{1 + \ln\xi}{4\nu} & (\xi > 1) \end{cases}
$$
로 쓴다. 언제나 $\Theta_\nu(E) \le \dfrac{\xi}{4\nu} = \dfrac{27E^4}{128\nu^5}$이다. 다음이 성립한다.

1. (**기울기의 어림**) $0 < a \le t < T_*$이면
   $$
   \begin{aligned}
   &\frac{\lVert \mathsf{D}u(t) \rVert^2}{\lVert \mathsf{D}u(a) \rVert^2} \le \exp\Bigl(\frac{1}{2\nu}\int_a^t\mathsf{m}^2\,ds\Bigr), \\
   &\frac{\lVert \mathsf{D}u(t) \rVert^2}{\lVert \mathsf{D}u(a) \rVert^2} \\
   &\ \le \exp\Bigl(\frac{27}{16\nu^3}\int_a^t\lVert \mathsf{D}u \rVert^4\,ds\Bigr)
   \end{aligned}
   $$
   이다. $u(a) = 0$이면 $u(t) = 0$이고, 이때는 분모를 곱한 꼴로 읽는다.
2. (**이어지는 조건**) $0 < a < b < \infty$이고 $b \le T_*$라 하자. 다음은 서로 같은 말이다. (마)–(사)의 적분은 $b$에서의 [[improper-integral|이상적분]]이다.
   - (가) $b < T_*$이다.
   - (나) $\lVert \mathsf{D}u \rVert$가 $[a, b)$에서 유계이다.
   - (다) 어떤 $s \ge 1$에서 $\lVert u \rVert_s$가 $[a, b)$에서 유계이다.
   - (라) 모든 $s \ge 0$에서 $\lVert u \rVert_s$가 $[a, b)$에서 유계이다.
   - (마) $\int_a^b\lVert \mathsf{D}u \rVert^4\,dt$가 수렴한다.
   - (바) $\int_a^b\mathsf{A}(u)^2\,dt$가 수렴한다.
   - (사) $\int_a^b\mathsf{m}^2\,dt$가 수렴한다.

   그러므로 $T_* < \infty$이면 $b = T_*$일 때 세 적분은 모두 발산하고, 모든 $s \ge 1$에서 $\lVert u \rVert_s$는 $[a, T_*)$에서 유계가 아니다.
3. (**끝나는 빠르기**) $T_* < \infty$라 하자.
   - (i) $0 \le t < T_*$이고 $s \ge 1$이면
     $$
     \begin{aligned}
     &\lVert u_0 \rVert^{s-1}\lVert u(t) \rVert_s \\
     &\ \ge \Bigl(\frac{8\nu^3}{27(T_* - t)}\Bigr)^{s/4}
     \end{aligned}
     $$
     이다. $s = 1$이면 $\lVert u_0 \rVert^{s-1} = 1$이다.
   - (ii) $0 < a \le t < T_*$이면
     $$
     \begin{aligned}
     &\int_a^t\mathsf{m}^2\,ds \ge \nu\ln\frac{8\nu^3}{27(T_* - t)} \\
     &\quad - 4\nu\ln\lVert \mathsf{D}u(a) \rVert
     \end{aligned}
     $$
     이다.
4. (**끝날 수 있는 가장 늦은 시각**) $T_* < \infty$이면 $0 \le t < T_*$에서
   $$
   T_* - t \le \frac{27\lVert u(t) \rVert^4}{128\nu^5}
   $$
   이고
   $$
   T_* \le \Theta_\nu(\lVert u_0 \rVert)
   $$
   이다. 그러므로 $T_* > \Theta_\nu(\lVert u_0 \rVert)$이면 $T_* = \infty$이다.
:::

:::english
Let $n \in \{2, 3\}$ and $\nu > 0$, with no force. Let $u_0 \in V_{\mathrm{per}}$, and let $T_* \in (0, \infty]$ and $u : [0, T_*) \to V_{\mathrm{per}}$ be the maximal time of existence and the strong solution of (5) of the entry on local existence. The norms $\lVert u \rVert_s$ and $\mathsf{A}(u)$ are those of the entry on periodic flows, and $\lVert u \rVert_1 = \lVert \mathsf{D}u \rVert$. For $0 < t < T_*$ the element $u(t)$ is given by the smooth field $\widetilde{u}(\cdot, t)$ of (2) of the entry on the smoothness of strong solutions. Put $\mathsf{m}(t) = \max_x|\widetilde{u}(x, t)|$; this is continuous on $(0, T_*)$ and $\mathsf{m}(t) \le \mathsf{A}(u(t))$.

For $E \ge 0$ let $\xi = \frac{27E^4}{32\nu^4}$, and let $\Theta_\nu(E)$ be $\frac{\xi}{4\nu}$ if $\xi \le 1$ and $\frac{1 + \ln\xi}{4\nu}$ if $\xi > 1$. Always $\Theta_\nu(E) \le \frac{\xi}{4\nu} = \frac{27E^4}{128\nu^5}$. The following hold.

1. (Bounds for the gradient) If $0 < a \le t < T_*$, then $\lVert \mathsf{D}u(t) \rVert^2/\lVert \mathsf{D}u(a) \rVert^2$ is at most $\exp(\frac{1}{2\nu}\int_a^t\mathsf{m}^2)$ and at most $\exp(\frac{27}{16\nu^3}\int_a^t\lVert \mathsf{D}u \rVert^4)$. If $u(a) = 0$, then $u(t) = 0$, and the inequalities are read with the denominator multiplied out.
2. (When the solution continues) Let $0 < a < b < \infty$ and $b \le T_*$. The following are equivalent; the integrals in (e)–(g) are improper at $b$.
   - (a) $b < T_*$.
   - (b) $\lVert \mathsf{D}u \rVert$ is bounded on $[a, b)$.
   - (c) For some $s \ge 1$, $\lVert u \rVert_s$ is bounded on $[a, b)$.
   - (d) For all $s \ge 0$, $\lVert u \rVert_s$ is bounded on $[a, b)$.
   - (e) $\int_a^b\lVert \mathsf{D}u \rVert^4\,dt$ converges.
   - (f) $\int_a^b\mathsf{A}(u)^2\,dt$ converges.
   - (g) $\int_a^b\mathsf{m}^2\,dt$ converges.

   Hence, if $T_* < \infty$, all three integrals diverge for $b = T_*$, and $\lVert u \rVert_s$ is unbounded on $[a, T_*)$ for every $s \ge 1$.
3. (The rate at which a solution ends) Let $T_* < \infty$.
   - (i) If $0 \le t < T_*$ and $s \ge 1$, then $\lVert u_0 \rVert^{s-1}\lVert u(t) \rVert_s \ge (\frac{8\nu^3}{27(T_* - t)})^{s/4}$. For $s = 1$ we have $\lVert u_0 \rVert^{s-1} = 1$.
   - (ii) If $0 < a \le t < T_*$, then $\int_a^t\mathsf{m}^2\,ds \ge \nu\ln\frac{8\nu^3}{27(T_* - t)} - 4\nu\ln\lVert \mathsf{D}u(a) \rVert$.
4. (The latest time at which a solution can end) If $T_* < \infty$, then $T_* - t \le \frac{27\lVert u(t) \rVert^4}{128\nu^5}$ for $0 \le t < T_*$, and $T_* \le \Theta_\nu(\lVert u_0 \rVert)$. Hence $T_* = \infty$ if $T_* > \Theta_\nu(\lVert u_0 \rVert)$.
:::

## 직관

강한 해가 어느 시각에서 끝난다면 무엇이 잘못된 것일까요? 여러 가지가 차례로 무너질 수도 있을 것 같습니다. 어떤 때는 속도가 무한히 커지고, 어떤 때는 속도는 괜찮은데 열 번째 도함수가 무한히 커지는 식으로 말입니다. (2)는 그렇지 않다고 말합니다. 이 크기들은 함께 눌려 있거나 함께 끝없이 커지므로, 기울기나 속도의 최댓값 가운데 하나만 지켜보면 됩니다. 병이 여럿이어도 체온계 하나로 알 수 있는 것과 비슷합니다. 체온계는 (사)의 적분이고, 이 적분이 유한하면 모든 차수의 노름이 정상입니다.

왜 속도의 최댓값이면 충분할까요? 기울기를 키우는 것은 대류항뿐이고, 대류항은 속도와 기울기의 곱입니다. 속도가 $\mathsf{m}$ 이하이면 대류항이 기울기를 키우는 비율은 점성이 먹고 남은 $\mathsf{m}^2/(2\nu)$ 이하입니다. 이자율이 눌려 있으면 돈이 유한한 시간에 무한히 불어나지 못하는 것과 같습니다.

에너지 등식이 누르는 것은 $\int\lVert \mathsf{D}u \rVert^2\,dt$입니다. (마)에 필요한 것은 네제곱의 적분입니다. $n = 3$일 때 이 틈을 메우는 방법은 알려져 있지 않습니다. (3)의 빠르기 $(T_* - t)^{-1/4}$은 제곱하면 적분되고 네제곱하면 적분되지 않으므로, 에너지 등식과 부딪치지 않습니다.

그래도 에너지는 (4)를 줍니다. 끝나려면 기울기가 미리부터 커져 있어야 하고, 끝나는 시각이 늦을수록 그동안 써야 하는 에너지가 많습니다. 에너지는 처음에 가진 것뿐이므로 끝나는 시각에는 한계가 있습니다. 주기 상자에서는 에너지가 지수적으로 줄기도 하므로 그 한계는 처음 에너지의 로그로 누를 수 있습니다.

(1)–(4)는 $n = 2$에서도 참입니다. 다만 [[global-regularity-in-the-plane|평면에서는]] 언제나 $T_* = \infty$이므로 (3)과 (4)의 부등식은 쓸 일이 없습니다. $n = 3$에서 $T_* < \infty$인 처음 속도가 있는지는 풀리지 않은 문제입니다. 이 항목은 그런 해가 있다고도 없다고도 말하지 않습니다.

## 증명

:::idea
$\lVert \mathsf{D}u \rVert^2$의 미분을 대류항의 두 어림으로 눌러 (1)을 얻는다. (1)은 적분의 유한함을 기울기의 유계로 바꾸고, 기울기가 유계이면 국소 존재 정리 때문에 해가 이어진다. 끝나는 빠르기의 아래쪽 어림을 에너지 등식에 넣으면 (4)이다.
:::

:::hint
$\lVert \mathsf{B}(u, u) \rVert \le \mathsf{m}\,\lVert \mathsf{D}u \rVert$이다.
:::

:::hint
(3)의 (i)에서는 무게 $|\widehat{u}(k)|^2$으로 잰 $|k|^2$의 평균과 $|k|^{2s}$의 평균을 견준다.
:::

:::hint
(4)에서는 시각 $0$이 아니라 시각 $c$부터 에너지를 재고, $c$를 가장 좋게 잡는다.
:::

:::proof
강한 해의 국소 존재, 강한 해는 매끄럽다, 푸리에 계수 항목의 번호를 차례로 국소 (5), 매끄러움 (1), 계수 (4)처럼 부른다. $y = \lVert u \rVert_1^2$, $z = \lVert u \rVert_2$로 쓴다.

**$\mathsf{m}$에 대하여.** 계수 (2)의 (ii)에 의해 $\mathsf{m}(t) \le \mathsf{A}(u(t))$이고 $|\mathsf{m}(t) - \mathsf{m}(t')| \le \mathsf{A}(u(t) - u(t'))$이다. 계수 (2)의 (i)과 (1)의 (iii)에 의해 이것은 $\lVert u(t) - u(t') \rVert_2$ 이하이고, 매끄러움 (1)에 의해 $t' \to t$일 때 $0$으로 간다.

**1의 증명.** $0 < t < T_*$라 하자. 매끄러움 (1)의 등식에서 $s = 1$로 두면
$$
y' = -2\nu z^2 - 2\langle \mathsf{B}(u, u), u \rangle_1 \quad (\mathrm{a})
$$
이다. 계수 (4)의 (i)에 의해 $\mathsf{B}(u, u) = \mathbb{P}J_Q((\widetilde{u} \cdot \nabla)\widetilde{u})$이고, $\mathbb{P}$는 직교사영이며([[helmholtz-leray-decomposition|르레 사영]]) 점마다 $|(\widetilde{u} \cdot \nabla)\widetilde{u}| \le |\widetilde{u}||D\widetilde{u}|$이므로 $\lVert \mathsf{B}(u, u) \rVert \le \mathsf{m}\,y^{1/2}$이다. 무게 $|k|^2$을 한쪽에 몰아 코시–슈바르츠 부등식을 쓰면
$$
\begin{aligned}
&2|\langle \mathsf{B}(u, u), u \rangle_1| \\
&\ \le 2\mathsf{m}\,y^{1/2}z \le 2\nu z^2 + \frac{\mathsf{m}^2}{2\nu}y
\end{aligned}
$$
이다. 그러므로 $y' \le \frac{\mathsf{m}^2}{2\nu}y$이고, [[gronwall-inequality|그론월 부등식]]의 (1)에서 첫 어림이 나온다.

한편 계수 (4)의 (iv)에 의해 $2|\langle \mathsf{B}(u, u), u \rangle_1| \le 2y^{3/4}z^{3/2}$이다. $z \ge 0$의 함수 $2y^{3/4}z^{3/2} - \nu z^2$은 $z^{1/2} = \frac{3}{2\nu}y^{3/4}$에서 최댓값 $\frac{27}{16\nu^3}y^3$을 가지므로
$$
y' + \nu z^2 \le \frac{27}{16\nu^3}y^3 \quad (\mathrm{b})
$$
이다. 오른쪽을 $\frac{27}{16\nu^3}y^2 \cdot y$로 읽고 그론월 부등식을 쓰면 둘째 어림이 나온다.

**2의 증명.** (가)이면 $[a, b] \subset (0, T_*)$이고 매끄러움 (1)에 의해 모든 $\lVert u \rVert_s$는 $[a, b]$에서 연속이므로 (라)이다. (라)이면 (다)이다. $s \ge 1$이면 $\lVert u \rVert_1 \le \lVert u \rVert_s$이므로(계수 (1)의 (iii)) (다)이면 (나)이다.

(나)이면 $b - a < \infty$이므로 (마)이다. 또 (b)를 $[a, t]$에서 적분하면 $\nu\int_a^tz^2$이 $t < b$와 관계없이 눌리고, $\mathsf{A}(u)^2 \le \lVert u \rVert_1\lVert u \rVert_2 \le z^2$이므로 (바)이다. $\mathsf{m} \le \mathsf{A}(u)$이므로 (바)이면 (사)이다. (마)나 (사)이면 (1)에 의해 (나)이다.

(나)이면 (가)이다. 아니라면 $b = T_* < \infty$이고, 국소 (5)에 의해 $t \to T_*$일 때 $\lVert u(t) \rVert_1$이 끝없이 커지므로 어긋난다. 이것으로 일곱이 모두 이어졌다. 마지막 말은 $b = T_*$이면 (가)가 거짓이므로 나머지도 모두 거짓이라는 것이다.

**3의 증명.** $T_* < \infty$이므로 모든 $t < T_*$에서 국소 (5)에 의해 $u(t) \ne 0$이다.

(i) $s = 1$이면 국소 (5)이다. $s > 1$이라 하고 시각 $t$를 고정하자. $p_k = (2\pi)^n|\widehat{u}(k)|^2/\lVert u \rVert^2$으로 두면 $\sum_{k \in \Lambda}p_k = 1$이고 $X = \sum_kp_k|k|^2 = \lVert u \rVert_1^2/\lVert u \rVert^2$이다. $r \ge 0$의 함수 $r^s$은 볼록하므로 접선 위에 있다. 곧 $r^s \ge X^s + sX^{s-1}(r - X)$이다. $r = |k|^2$으로 두고 $p_k$를 곱해 더하면 $\sum_kp_k|k|^{2s} \ge X^s$이고
$$
\lVert u \rVert_1^s \le \lVert u \rVert^{s-1}\lVert u \rVert_s
$$
이다($\lVert u \rVert_s = \infty$이면 분명하다). $\lVert u(t) \rVert \le \lVert u_0 \rVert$이므로(매끄러움 (4)) $s = 1$인 경우에서 나온다.

(ii) (1)의 첫 어림을 제곱하고 국소 (5)를 쓰면
$$
\begin{aligned}
&\exp\Bigl(\frac1\nu\int_a^t\mathsf{m}^2\Bigr) \ge \frac{\lVert \mathsf{D}u(t) \rVert^4}{\lVert \mathsf{D}u(a) \rVert^4} \\
&\quad \ge \frac{8\nu^3}{27\lVert \mathsf{D}u(a) \rVert^4(T_* - t)}
\end{aligned}
$$
이다. 로그를 취하고 $\nu$를 곱한다.

**4의 증명.** $0 \le c < t < T_*$라 하자. 매끄러움 (4)의 에너지 등식을 $c$와 $t$에서 적어 빼면 $2\nu\int_c^t\lVert u \rVert_1^2 \le \lVert u(c) \rVert^2$이다. 국소 (5)의 제곱근을 넣고 $t \to T_*$로 보내면
$$
\begin{aligned}
&\lVert u(c) \rVert^2 \\
&\ \ge 2\nu\Bigl(\frac{8\nu^3}{27}\Bigr)^{1/2}\int_c^{T_*}\frac{ds}{(T_* - s)^{1/2}} \\
&\ = 4\nu\Bigl(\frac{8\nu^3}{27}\Bigr)^{1/2}(T_* - c)^{1/2}
\end{aligned}
$$
이다. 제곱하여 정리하면 첫 식이다.

매끄러움 (1)의 등식에서 $s = 0$으로 두면 $\langle \mathsf{B}(u, u), u \rangle = 0$이고 $\lVert u \rVert_1 \ge \lVert u \rVert$이므로 $\frac{d}{dt}\lVert u \rVert^2 \le -2\nu\lVert u \rVert^2$이다. 그래서 $\lVert u(c) \rVert \le e^{-\nu c}\lVert u_0 \rVert$이다. $\xi$를 $E = \lVert u_0 \rVert$의 것이라 하면 $0 \le c < T_*$에서
$$
T_* \le c + \frac{\xi}{4\nu}e^{-4\nu c} \quad (\mathrm{c})
$$
이고, $c \ge T_*$이면 (c)는 분명하다. 그러므로 (c)는 모든 $c \ge 0$에서 성립한다. $\xi \le 1$이면 $c = 0$으로, $\xi > 1$이면 $c = \frac{\ln\xi}{4\nu}$로 둔다. 진술의 $\Theta_\nu(E) \le \frac{\xi}{4\nu}$는 $1 + \ln\xi \le \xi$이다.
:::

## 예시와 반례

:::example[적분이 유한한 흐름]
$n = 3$이고
$$
\begin{aligned}
&\widetilde{u}(x, t) = e^{-2\nu t} \\
&\ \cdot (\sin x_1\cos x_2, -\cos x_1\sin x_2, 0)
\end{aligned}
$$
인 흐름([[taylor-green-vortex|테일러–그린 소용돌이]]에 셋째 좌표를 붙인 것)에서는 $|\widetilde{u}|^2 \le e^{-4\nu t}$이고 $x = (\frac{\pi}{2}, 0, 0)$에서 등호이므로 $\mathsf{m}(t) = e^{-2\nu t}$입니다. $\int_0^\infty\mathsf{m}^2\,dt = \frac{1}{4\nu}$이므로 (1)의 첫 어림은 $\lVert \mathsf{D}u \rVert^2$이 처음의 $e^{1/(8\nu^2)}$배를 넘지 않는다고 말합니다. 실제로는 $\lVert \mathsf{D}u \rVert^2$이 $e^{-4\nu t}$배로 줄어듭니다. (1)은 위쪽 어림일 뿐입니다.
:::

:::example[끝날 수 있는 시각의 크기]
$\nu = 1$이고 $\lVert u_0 \rVert = 10$이면 $\xi = 8437.5$이고
$$
\Theta_1(10) = \frac{1 + \ln 8437.5}{4} \approx 2.51
$$
입니다. 에너지의 감소를 쓰지 않은 어림 $\frac{27}{128} \cdot 10^4$은 약 $2109$입니다. $\lVert u_0 \rVert$를 $100$으로 키워도 $\Theta_1(100) \approx 4.81$입니다. 그러므로 $\nu = 1$, $\lVert u_0 \rVert = 10$인 강한 해가 시각 $2.52$까지 있다는 것을 알면, 그 해는 언제까지나 있습니다.
:::

:::example[로그는 천천히 자란다]
$\nu = 1$이고 $\lVert \mathsf{D}u(a) \rVert = 2$인 해가 $T_*$에서 끝난다고 합시다. (3)의 (ii)의 오른쪽은 $\ln\frac{1}{54(T_* - t)}$입니다. $T_* - t = 10^{-6}$이면 약 $9.83$이고 $10^{-12}$이어도 약 $23.6$입니다. $\int\mathsf{m}^2$은 무한히 커져야 하지만, 이 어림이 요구하는 만큼은 아주 천천히 커집니다. 계산으로 얻은 적분의 값이 크지 않다는 것만 보고 해가 끝나지 않는다고 할 수는 없습니다.
:::

:::counterexample[에너지 등식만으로는 모자란다]
$T_* = 1$이고 $g(t) = (1 - t)^{-1/4}$이면 $\int_0^1g^2 = 2$이지만 $\int_0^1g^4$은 발산합니다. 그래서 $\int\lVert \mathsf{D}u \rVert^2$이 유한하다는 것에서 (마)를 얻을 수 없습니다. $g$는 두 적분이 다르다는 것을 보이는 함수일 뿐이고, 이렇게 커지는 해가 있다는 말은 아닙니다.
:::

:::counterexample[낮은 차수의 노름으로는 판정할 수 없다]
(다)에서 $s \ge 1$을 $s = 0$으로 바꾸면 (가)와 같은 말이라는 증명이 통하지 않습니다. $\lVert u \rVert$는 어떤 강한 해에서나 $\lVert u_0 \rVert$ 이하이므로, $s = 0$인 조건은 늘 참입니다. 그 조건이 (가)와 같은 말이면 $T_* = \infty$가 언제나 성립한다는 뜻이 되고, $n = 3$에서 그것은 풀리지 않은 문제입니다.
:::

## 확인 질문

:::check[$\nu = 1$이고 $1 \le t < 2$에서 $\mathsf{m}(t) \le (2 - t)^{-1/3}$인 강한 해가 있다. 해는 시각 $2$를 지나 이어지는가? 기울기의 제곱은 많아야 몇 배가 되는가?]
$\int_1^2(2 - t)^{-2/3}\,dt = 3$이므로 (사)가 성립하고 해는 이어집니다. (1)에 의해 $[1, 2)$에서 $\lVert \mathsf{D}u \rVert^2$은 시각 $1$의 값의 $e^{3/2} \approx 4.48$배 이하입니다.
:::

:::check[$\lVert u \rVert_s$가 커지는 빠르기는 $s$가 클수록 빠르다. (3)의 (i)에서 이것은 어디에서 나오는가?]
에너지가 눌려 있기 때문입니다. $\lVert u \rVert$가 더 커질 수 없는데 $\lVert u \rVert_1$이 커지려면 진동수의 평균이 커져야 하고, $|k|$의 높은 거듭제곱으로 잰 크기는 그만큼 더 커집니다. 부등식으로는 $\lVert u \rVert_s \ge \lVert u \rVert_1^s/\lVert u \rVert^{s-1}$입니다.
:::
