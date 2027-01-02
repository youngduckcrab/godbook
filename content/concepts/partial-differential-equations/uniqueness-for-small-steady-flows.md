---
title: 작은 자료의 정상해는 하나뿐이다
title_en: Uniqueness of Small Steady Flows
aliases: [정상 나비에–스토크스 방정식의 유일성, 작은 레이놀즈 수의 정상해, 피카르 반복, uniqueness of steady solutions for small data, Picard iteration for steady flows]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "76D05", "35A02"]
level: grad
summary: "힘이 점성의 제곱에 견주어 작으면 정상 나비에–스토크스 방정식의 약한 해가 하나뿐이고 힘에 연속으로 따르며, 선형 문제를 되풀이해 푸는 방법이 그 해로 수렴한다는 것을 증명한다. 정사각형과 정육면체에서 조건을 수로 적어 보고, 그것이 실제 유체에서 얼마나 작은 힘을 뜻하는지 계산한다."
requires:
  - solenoidal-spaces
  - trilinear-form-of-navier-stokes
  - existence-of-steady-navier-stokes-solutions
  - lax-milgram-theorem
  - poincare-friedrichs-inequality
  - weak-solution-of-the-stokes-problem
proof: full
sources:
  - ref: schoeffel-fluid-mechanics
    loc: "§12 의 정상 나비에–스토크스 방정식과 레이놀즈 수가 작은 경우의 설명 (pp.50–51)"
    checked: original
    note: "출처는 레이놀즈 수가 작을 때 정상 방정식의 비선형항을 작은 것으로 본다. 이 항목은 힘과 점성으로 적은 조건에서 해가 하나뿐이라는 것을 증명한다. 상수와 증명은 이 사이트에서 썼다."
  - ref: ozanski-pooley-leray-review
    loc: "3.1절, 보조정리 3.5 의 증명 (pp.26–27)"
    checked: original
    note: "출처는 시간에 따르는 두 해의 차에 대한 식을 적고 비선형항을 나누어 누른다. 이 항목은 정상 문제에서 같은 방식으로 차를 다룬다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \in \{2, 3\}$이고 $\nu > 0$이다. 두 틀 (D), (P)와 $V$, $\lambda_1$은 [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 것, $b$와 상수 $\kappa$는 [[trilinear-form-of-navier-stokes|나비에–스토크스의 삼중선형 형식]]의 (1)의 것, 정상 약한 해와 $\lVert \ell \rVert_*$는 [[existence-of-steady-navier-stokes-solutions|정상해의 존재]]의 것이다. 곧 모든 $u, v, w \in V$에서
$$
\begin{aligned}
&|b(u, v, w)| \\
&\quad \le \kappa\lVert \mathsf{D}u \rVert\lVert \mathsf{D}v \rVert\lVert \mathsf{D}w \rVert
\end{aligned}
$$
이다. $\ell$, $\ell_1$, $\ell_2$는 $V$의 유계인 선형함수이다. 다음이 성립한다.

1. (작은 해가 있으면 그것뿐이다) 힘이 $\ell$인 정상 약한 해 $u$가 $\kappa\lVert \mathsf{D}u \rVert < \nu$를 만족하면 힘이 $\ell$인 정상 약한 해는 $u$뿐이다.
2. (작은 힘) $\kappa\lVert \ell \rVert_* < \nu^2$이면 힘이 $\ell$인 정상 약한 해는 정확히 하나이다.
3. (힘에 대한 연속성) $\kappa\lVert \ell_1 \rVert_* < \nu^2$이고 $u_1$, $u_2$가 힘이 각각 $\ell_1$, $\ell_2$인 정상 약한 해이면
   $$
   \begin{aligned}
   &\lVert \mathsf{D}(u_1 - u_2) \rVert \\
   &\quad \le \frac{\lVert \ell_1 - \ell_2 \rVert_*}{\nu - \kappa\lVert \ell_1 \rVert_*/\nu}
   \end{aligned}
   $$
   이다. $\ell_2$가 작다는 가정은 없다.
4. (선형 문제의 되풀이) $\theta = \kappa\lVert \ell \rVert_*/\nu^2 < 1$이고 $u$가 (2)의 해라 하자. $u_0 \in V$가 $\lVert \mathsf{D}u_0 \rVert \le \lVert \ell \rVert_*/\nu$를 만족하면, 모든 $m \ge 0$과 $v \in V$에서
   $$
   \begin{aligned}
   &\nu\langle \mathsf{D}u_{m+1}, \mathsf{D}v \rangle \\
   &\quad + b(u_m, u_{m+1}, v) = \ell(v)
   \end{aligned}
   $$
   인 $V$의 수열 $(u_m)$이 정확히 하나 있고
   $$
   \begin{aligned}
   &\lVert \mathsf{D}(u_m - u) \rVert \\
   &\quad \le \theta^m\lVert \mathsf{D}(u_0 - u) \rVert
   \end{aligned}
   $$
   이다.
5. (수로 적은 조건) (D)에서 $\ell(v) = \langle f, v \rangle$, $f \in \mathbf{L}^2(\Omega)^n$이라 하자. $\Omega$가 변의 길이가 $L$인 열린 정사각형($n = 2$)이면
   $$
   \lVert f \rVert < \frac{2\sqrt2\,\pi^2\nu^2}{L^2}
   $$
   일 때, 변의 길이가 $L$인 열린 정육면체($n = 3$)이면
   $$
   \lVert f \rVert < \frac{3\sqrt3\,\pi^{3/2}\nu^2}{L^{3/2}}
   $$
   일 때 (2)의 가정이 성립한다.
:::

:::english
Let $n \in \{2, 3\}$ and $\nu > 0$. The frames (D) and (P), $V$ and $\lambda_1$ are those of the item on the spaces $H$ and $V$, $b$ and $\kappa$ those of (1) of the item on the trilinear form, and steady weak solutions and $\lVert \ell \rVert_*$ those of the item on existence. Let $\ell$, $\ell_1$, $\ell_2$ be bounded linear functions on $V$.

1. (A small solution is the only one) If a steady weak solution $u$ with force $\ell$ satisfies $\kappa\lVert \mathsf{D}u \rVert < \nu$, it is the only one with force $\ell$.
2. (Small forces) If $\kappa\lVert \ell \rVert_* < \nu^2$, there is exactly one steady weak solution with force $\ell$.
3. (Continuity in the force) If $\kappa\lVert \ell_1 \rVert_* < \nu^2$ and $u_1$, $u_2$ are steady weak solutions with forces $\ell_1$, $\ell_2$, then $\lVert \mathsf{D}(u_1 - u_2) \rVert \le \lVert \ell_1 - \ell_2 \rVert_*/(\nu - \kappa\lVert \ell_1 \rVert_*/\nu)$. No smallness of $\ell_2$ is assumed.
4. (Iterating linear problems) Let $\theta = \kappa\lVert \ell \rVert_*/\nu^2 < 1$, let $u$ be the solution of (2), and let $\lVert \mathsf{D}u_0 \rVert \le \lVert \ell \rVert_*/\nu$. There is exactly one sequence $(u_m)$ in $V$ with $\nu\langle \mathsf{D}u_{m+1}, \mathsf{D}v \rangle + b(u_m, u_{m+1}, v) = \ell(v)$ for all $m \ge 0$ and $v \in V$, and $\lVert \mathsf{D}(u_m - u) \rVert \le \theta^m\lVert \mathsf{D}(u_0 - u) \rVert$.
5. (The condition in numbers) In (D) let $\ell(v) = \langle f, v \rangle$. The hypothesis of (2) holds if $\Omega$ is an open square of side $L$ and $\lVert f \rVert < 2\sqrt2\,\pi^2\nu^2/L^2$, or an open cube of side $L$ and $\lVert f \rVert < 3\sqrt3\,\pi^{3/2}\nu^2/L^{3/2}$.
:::

## 직관

두 정상해의 차 $w$를 봅니다. 점성은 $w$를 없애려 하고, 비선형항은 한 흐름의 기울기에서 에너지를 얻어 $w$를 키우려 합니다. 앞의 것은 $\nu\lVert \mathsf{D}w \rVert^2$이고 뒤의 것은 많아야 $\kappa\lVert \mathsf{D}u \rVert\lVert \mathsf{D}w \rVert^2$입니다. 그러므로 흐름의 기울기가 $\nu/\kappa$보다 작으면 $w$는 $0$일 수밖에 없습니다.

(2)의 수 $\theta = \kappa\lVert \ell \rVert_*/\nu^2$은 단위가 없는 수이고, 레이놀즈 수처럼 비선형항과 점성항의 비를 잽니다. 속도를 미리 알지 못하고 힘만 알 때 쓰는 꼴이라서 점성이 제곱으로 들어갑니다.

(4)는 계산법이기도 합니다. 나르는 흐름을 앞 단계의 것으로 고정하면 선형 문제가 되고, 이것을 되풀이합니다. 한 번 되풀이할 때마다 오차가 $\theta$배 이하로 줄어듭니다. $\theta$가 $1$에 가까워지면 느려지고, $1$을 넘으면 이 정리는 아무것도 보장하지 않습니다.

조건이 얼마나 센지는 수를 넣어 보아야 압니다. 첫 예에서 보듯 일상의 유체는 대부분 이 조건 밖에 있습니다. 조건 밖에서 해가 반드시 여럿이라는 말은 아닙니다.

## 증명

:::idea
두 해의 등식을 빼고 차를 시험장으로 쓴다. 삼중선형 형식의 차의 등식이 한 항만 남긴다. 되풀이의 수렴도 같은 계산이고, 단계마다의 선형 문제는 랙스–밀그램 정리로 푼다.
:::

:::hint
$b(u_1, u_1, w) - b(u_2, u_2, w)$를 $w = u_1 - u_2$와 $u_1$만으로 적어 보세요.
:::

:::proof
**1, 2, 3의 증명.** $u_1$, $u_2$가 힘이 $\ell_1$, $\ell_2$인 정상 약한 해이고 $w = u_1 - u_2$라 하자. 두 등식에 $v = w$를 넣어 빼고 삼중선형 형식의 (4)를 쓰면
$$
\begin{aligned}
&\nu\lVert \mathsf{D}w \rVert^2 + b(w, u_1, w) \\
&\quad = (\ell_1 - \ell_2)(w)
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&(\nu - \kappa\lVert \mathsf{D}u_1 \rVert)\lVert \mathsf{D}w \rVert^2 \\
&\quad \le \lVert \ell_1 - \ell_2 \rVert_*\lVert \mathsf{D}w \rVert \qquad (*)
\end{aligned}
$$
이다. $\ell_1 = \ell_2 = \ell$이고 $\kappa\lVert \mathsf{D}u_1 \rVert < \nu$이면 $w = 0$이므로 (1)이다. 정상해의 존재의 (1)에 의해 해가 있고 모든 해는 $\lVert \mathsf{D}u_1 \rVert \le \lVert \ell_1 \rVert_*/\nu$이므로, $\kappa\lVert \ell_1 \rVert_* < \nu^2$이면 $(*)$의 괄호가 $\nu - \kappa\lVert \ell_1 \rVert_*/\nu > 0$ 이상이다. 이것이 (2)와 (3)이다.

**4의 증명.** $u_m \in V$가 정해졌다고 하자. $v, z \in V$에서 $a_m(v, z) = \nu\langle \mathsf{D}z, \mathsf{D}v \rangle + b(u_m, z, v)$는 유계이고 $a_m(v, v) = \nu\lVert \mathsf{D}v \rVert^2$이므로 [[lax-milgram-theorem|랙스–밀그램 정리]]의 (3)에 의해 $u_{m+1}$이 정확히 하나 있다. $v = u_{m+1}$로 두면 $\lVert \mathsf{D}u_{m+1} \rVert \le \lVert \ell \rVert_*/\nu$이다. $z_m = u_m - u$로 두자. 두 등식을 빼면
$$
\begin{aligned}
&\nu\langle \mathsf{D}z_{m+1}, \mathsf{D}v \rangle + b(u_m, z_{m+1}, v) \\
&\quad + b(z_m, u, v) = 0
\end{aligned}
$$
이고, $v = z_{m+1}$로 두면 가운데 항이 $0$이므로
$$
\begin{aligned}
&\nu\lVert \mathsf{D}z_{m+1} \rVert^2 \\
&\quad \le \kappa\lVert \mathsf{D}z_m \rVert\lVert \mathsf{D}u \rVert\lVert \mathsf{D}z_{m+1} \rVert
\end{aligned}
$$
이다. $\lVert \mathsf{D}u \rVert \le \lVert \ell \rVert_*/\nu$를 넣으면 $\lVert \mathsf{D}z_{m+1} \rVert \le \theta\lVert \mathsf{D}z_m \rVert$이다.

**5의 증명.** [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (2)에 의해 $\lambda_1 \ge \mu$이다. 여기서 $\mu = n\pi^2/L^2$이다. $\lVert \ell \rVert_* \le \mu^{-1/2}\lVert f \rVert$이고 $\kappa = c_n\lambda_1^{-(4-n)/4} \le c_n\mu^{-(4-n)/4}$이므로
$$
\kappa\lVert \ell \rVert_* \le c_n\mu^{-(6-n)/4}\lVert f \rVert
$$
이다. $n = 2$이면 $c_2 = 2^{-1/2}$이고 $\mu = 2\pi^2/L^2$이므로 오른쪽은 $\frac{L^2}{2\sqrt2\,\pi^2}\lVert f \rVert$이다. $n = 3$이면 $c_3 = 3^{-3/4}$이고 $\mu = 3\pi^2/L^2$이므로 오른쪽은 $3^{-3/2}\pi^{-3/2}L^{3/2}\lVert f \rVert$이다.
:::

## 예시와 반례

:::example[물이 든 네모난 그릇]
평면의 정사각형 그릇에서 힘의 크기가 어디서나 $f_0$ 이하이면 $\lVert f \rVert \le f_0L$이므로 (5)의 조건은
$$
\frac{f_0L^3}{\nu^2} < 2\sqrt2\,\pi^2 \approx 27.9
$$
이면 성립합니다. $L = 0.1\,\mathrm{m}$이고 물의 $\nu = 10^{-6}\,\mathrm{m^2/s}$이면
$$
f_0 < \frac{27.9 \times 10^{-12}}{10^{-3}} \approx 2.8 \times 10^{-8}
$$
입니다. 단위는 $\mathrm{m/s^2}$이고, 중력의 $3$억분의 $1$보다 작습니다. $\nu$가 물의 만 배인 시럽이면 조건이 $10^8$배 느슨해져 $f_0 < 2.8\,\mathrm{m/s^2}$이 됩니다. 이 정리는 아주 끈끈하거나 아주 작은 흐름에 대한 것입니다.
:::

:::example[되풀이가 수렴하는 빠르기]
$\theta = \frac12$이면 한 번 되풀이할 때마다 오차가 적어도 절반이 되고, $20$번이면 처음의 $2^{-20} \approx 10^{-6}$배 이하입니다. $u_0 = 0$에서 시작하면 $u_1$은 [[weak-solution-of-the-stokes-problem|스토크스 문제의 약한 해]]입니다. 그러므로 비선형항을 버린 답의 상대적인 오차는 $\theta$ 이하입니다. 곧 $\lVert \mathsf{D}(u_1 - u) \rVert \le \theta\lVert \mathsf{D}u \rVert$입니다.
:::

:::counterexample[조건 밖에서도 해가 하나뿐이라는 것을 기대할 수는 없다]
$\mathbb{R}^2$에서 $F(u) = \nu u + u_1(-u_2, u_1)$을 봅니다. 이차항은 $u$와 직교하므로 나비에–스토크스 방정식의 비선형항과 같은 성질을 가집니다. 그런데 두 점 $u = (\pm\frac12, \nu)$에서
$$
F(u) = \bigl(0,\ \nu^2 + \tfrac14\bigr)
$$
로 값이 같습니다. 직교한다는 것만으로는 해가 있다는 것까지만 나오고 하나뿐이라는 것은 나오지 않습니다. 이차항에 대한 $\kappa$의 구실을 하는 수는 $1$이고, 힘의 크기 $\nu^2 + \frac14$은 $\nu^2$보다 크므로 (2)와 어긋나지 않습니다.
:::

## 확인 질문

:::check[(3)에서 두 해 가운데 하나만 작으면 되는 까닭은 무엇인가?]
$w$를 키우는 항을 $b(w, u_1, w)$로도 $b(w, u_2, w)$로도 적을 수 있기 때문입니다. $b(w, w, w) = 0$이므로 둘은 같고, 작은 쪽의 기울기로 누르면 됩니다.
:::

:::check[κ 를 더 작은 상수로 바꿀 수 있으면 정리는 어떻게 되는가?]
증명에서 쓴 것은 $|b(u, v, w)|$의 어림뿐이므로, 같은 어림을 만족하는 더 작은 상수로도 (1)–(4)가 그대로 성립합니다. 그러면 더 큰 힘까지 유일성을 말할 수 있습니다. 여기서 쓴 $\kappa$가 가장 좋은 값이라는 주장은 없습니다.
:::
