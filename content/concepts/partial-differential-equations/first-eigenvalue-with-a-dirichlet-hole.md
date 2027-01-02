---
title: 디리클레 구멍이 있는 영역의 첫 고윳값
title_en: The First Eigenvalue with a Dirichlet Hole
aliases: [구멍이 있는 영역의 첫 고윳값의 위쪽 어림, 사영으로 어림한 첫 고윳값, first eigenvalue of a domain with a small Dirichlet hole, upper bound for the first eigenvalue]
kind: theorem
field: partial-differential-equations
msc: ["35P15", "35J25", "35B25"]
level: undergrad
summary: "디리클레 조건의 작은 구멍을 내면 첫째 고윳값은 줄지 않고, 늘어나는 양은 첫째 고유벡터에서 구멍이 없애는 부분의 에너지로 위에서 눌린다. 그래서 늘어나는 양은 고유함수의 그 자리의 값의 제곱에 2π를 곱하고 로그로 나눈 것과 그보다 작은 오차의 합을 넘지 않는다."
requires: [hole-with-dirichlet-condition, part-removed-by-a-dirichlet-hole, logarithmic-profile, weak-problem-on-a-closed-subspace, dirichlet-eigenvalues-of-a-bounded-open-set, smoothness-of-eigenfunctions, small-holes-and-the-first-eigenvalue, zero-extension-and-zero-on-a-ball, min-max-and-domain-monotonicity, limits-of-exponential-logarithm-and-powers, connected-space, first-dirichlet-eigenfunction]
proof: full
sources:
  - ref: abatangelo-et-al-small-capacity-sets
    loc: "1절, Theorem 1.4 (p.3), Theorem 1.7 (p.4)"
    checked: original
    note: "출처는 단순한 고윳값의 변화가 고유함수의 용량과 같은 크기라는 것을 연결인 영역의 모든 번째 고윳값과 모든 차원에서 전개식으로 적는다. Theorem 1.7은 평면에서 그 용량을 뺀 집합의 지름의 로그로 적은 것이다. 이 항목은 첫째 고윳값과 원판 구멍만 다루고, 고윳값이 단순하다고 가정하지 않는 대신 위쪽 어림만 증명한다. 이 항목의 δ_ε이 출처의 용량 Cap(K, u)에 해당한다."
  - ref: felli-liverani-ognibene-neumann-small-holes
    loc: "1. Introduction, 디리클레 조건의 구멍에 관한 앞선 결과의 소개 (pp.2–3), 식 (1.5) 뒤의 문단 (p.4)"
    checked: original
    note: "디리클레 구멍에서 고윳값이 변하는 크기에 관한 앞선 결과들을 소개한 곳이다. 증명은 없다. p.4 에는 디리클레 조건에서 영역이 작아지면 고윳값이 커지므로 변화가 늘 양수이고, 노이만 조건에서는 부호가 정해지지 않는다고 적혀 있다. 앞의 것이 이 항목의 (1)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$, $z$, $\rho_0$과 내적 $a(v, w) = \langle \mathsf{D}v, \mathsf{D}w \rangle$, $\Omega_\varepsilon = \Omega - C(z, \varepsilon)$, 부분공간 $W_\varepsilon$, 에너지 사영 $P_\varepsilon$은 [[hole-with-dirichlet-condition|디리클레 조건을 준 구멍]]의 설정을 따른다. 하중은 쓰지 않는다. $L_\varepsilon = \ln\frac1\varepsilon + \kappa_z$는 [[logarithmic-profile|로그 윤곽 함수와 로뱅 상수]]의 것이다. 첫째 디리클레 고윳값 $\lambda_1(\cdot)$과 $E_\lambda(\Omega)$는 [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 것이고
$$
\lambda_1 = \lambda_1(\Omega)
$$
로 쓴다. $\Omega$는 연결이 아니어도 된다.

$u_1 \in E_{\lambda_1}(\Omega)$이고 $\lVert u_1 \rVert = 1$이라 하자. $U_1 : \Omega \to \mathbb{R}$는 $u_1$을 주는 매끄러운 함수([[smoothness-of-eigenfunctions|고유함수의 매끄러움]]의 (2)의 (ii))이다. $0 < \varepsilon \le \rho_0$에서
$$
\delta_\varepsilon = \lVert \mathsf{D}(u_1 - P_\varepsilon u_1) \rVert^2
$$
으로 둔다.

1. (단조성) $\Omega_\varepsilon$은 공집합이 아니고 $\lambda_1(\Omega_\varepsilon) = \lambda_1(W_\varepsilon)$이다. $0 < \varepsilon_1 \le \varepsilon_2 \le \rho_0$이면
   $$
   \lambda_1 \le \lambda_1(\Omega_{\varepsilon_1}) \le \lambda_1(\Omega_{\varepsilon_2})
   $$
   이다.
2. (위쪽 어림) $\delta_\varepsilon < \frac{\lambda_1}{2}$이면
   $$
   \lambda_1(\Omega_\varepsilon) - \lambda_1 \le \frac{\delta_\varepsilon}{1 - 2\delta_\varepsilon/\lambda_1}
   $$
   이다.
3. (없어지는 에너지) $\varepsilon$에 따르지 않는 실수 $A$가 있어 $0 < \varepsilon \le \rho_0/8$에서
   $$
   \Bigl| \delta_\varepsilon - \frac{2\pi U_1(z)^2}{L_\varepsilon} \Bigr| \le A\varepsilon^2
   $$
   이다.
4. (구멍이 작을 때) $\varepsilon$에 따르지 않는 양수 $C$와 $\varepsilon_0 \le \rho_0/8$이 있어, $0 < \varepsilon \le \varepsilon_0$인 모든 $\varepsilon$에서
   $$
   \lambda_1(\Omega_\varepsilon) - \lambda_1 \le \frac{2\pi U_1(z)^2}{L_\varepsilon} + \frac{C}{L_\varepsilon^2}
   $$
   이다. $U_1(z) = 0$이면 $0 < \varepsilon \le \varepsilon_0$에서 $\lambda_1(\Omega_\varepsilon) - \lambda_1 \le C\varepsilon^2$이게 할 수 있다.
:::

:::english
Let $\Omega$, $z$, $\rho_0$, the inner product $a(v, w) = \langle \mathsf{D}v, \mathsf{D}w \rangle$, $\Omega_\varepsilon = \Omega - C(z, \varepsilon)$, the subspace $W_\varepsilon$ and the energy projection $P_\varepsilon$ be as in the entry on a hole with a Dirichlet condition; no load is used. Let $L_\varepsilon = \ln\frac1\varepsilon + \kappa_z$ with the Robin constant $\kappa_z$, and write $\lambda_1 = \lambda_1(\Omega)$ for the first Dirichlet eigenvalue. $\Omega$ need not be connected.

Let $u_1 \in E_{\lambda_1}(\Omega)$ with $\lVert u_1 \rVert = 1$, let $U_1 : \Omega \to \mathbb{R}$ be the smooth function giving $u_1$, and put $\delta_\varepsilon = \lVert \mathsf{D}(u_1 - P_\varepsilon u_1) \rVert^2$ for $0 < \varepsilon \le \rho_0$.

1. (Monotonicity) $\Omega_\varepsilon$ is not empty and $\lambda_1(\Omega_\varepsilon) = \lambda_1(W_\varepsilon)$. If $0 < \varepsilon_1 \le \varepsilon_2 \le \rho_0$, then $\lambda_1 \le \lambda_1(\Omega_{\varepsilon_1}) \le \lambda_1(\Omega_{\varepsilon_2})$.
2. (Upper bound) If $\delta_\varepsilon < \frac{\lambda_1}{2}$, then
   $$
   \lambda_1(\Omega_\varepsilon) - \lambda_1 \le \frac{\delta_\varepsilon}{1 - 2\delta_\varepsilon/\lambda_1}.
   $$
3. (Energy removed) There is a real number $A$ independent of $\varepsilon$ such that for $0 < \varepsilon \le \rho_0/8$
   $$
   \Bigl| \delta_\varepsilon - \frac{2\pi U_1(z)^2}{L_\varepsilon} \Bigr| \le A\varepsilon^2.
   $$
4. (Small holes) There are positive numbers $C$ and $\varepsilon_0 \le \rho_0/8$ independent of $\varepsilon$ such that for all $0 < \varepsilon \le \varepsilon_0$
   $$
   \lambda_1(\Omega_\varepsilon) - \lambda_1 \le \frac{2\pi U_1(z)^2}{L_\varepsilon} + \frac{C}{L_\varepsilon^2}.
   $$
   If $U_1(z) = 0$, one can have $\lambda_1(\Omega_\varepsilon) - \lambda_1 \le C\varepsilon^2$ for $0 < \varepsilon \le \varepsilon_0$.
:::

## 직관

북의 막을 가는 막대로 눌러 그 자리를 고정하면 가장 낮은 소리는 낮아지지 않습니다. 얼마나 높아지는지를 위에서 누르려면, 구멍에서 $0$인 모양 하나를 골라 그 에너지의 비를 셈하면 됩니다. 첫째 고윳값은 모든 모양의 비 가운데 가장 작은 것이기 때문입니다.

[[small-holes-and-the-first-eigenvalue|작은 구멍과 첫째 고윳값]]에서는 원래의 모양에 로그 모양의 함수를 곱한 것을 골랐습니다. 여기서는 원래의 모양 $u_1$을 구멍에서 $0$인 모양들 위로 사영한 $P_\varepsilon u_1$을 고릅니다. 이것은 에너지로 재어 $u_1$에 가장 가까운 모양이므로 더 나은 어림이 나옵니다. 앞의 어림에서 로그의 역수에 곱해지는 수는 구멍 가까이에서 $|U_1|$의 최댓값의 제곱의 $4\pi$배에 가까웠는데, 여기서는 중심에서의 값의 제곱의 $2\pi$배입니다.

(4)는 위쪽 어림입니다. 이 값만큼 실제로 늘어나는지는 말하지 않습니다.

## 증명

:::idea
$P_\varepsilon u_1$을 최솟값의 식에 넣습니다. 고유벡터의 등식 덕분에 사영이 없애는 부분 $\psi$의 에너지 하나로 분자와 분모가 모두 어림됩니다.
:::

:::hint
$\psi = u_1 - P_\varepsilon u_1$이라 하면 $a(\psi, u_1)$을 두 방법으로 셈할 수 있습니다. 하나는 사영의 직교이고, 다른 하나는 고유벡터의 등식입니다.
:::

:::hint
(4)에서는 $0 \le t \le \frac12$일 때 $\frac{1}{1 - t} \le 1 + 2t$임을 씁니다.
:::

:::proof
**1의 증명.** $z + (\rho_0, 0) \in \Omega$이고 $\Omega$는 열린집합이므로 $\rho_0$보다 조금 큰 $t$에서 $z + (t, 0) \in \Omega_\varepsilon$이다. [[zero-extension-and-zero-on-a-ball|영 연장과 공 위에서 0 인 원소]]의 (1)의 (i)과 디리클레 조건을 준 구멍의 (1)에 의해 $\operatorname{ext}_\Omega$는 $\mathbf{H}^1_0(\Omega_\varepsilon)$을 $W_\varepsilon$ 위로 옮기고 $\lVert w \rVert$와 $\lVert \mathsf{D}w \rVert$를 바꾸지 않는다. 그러므로 유계 열린집합의 디리클레 고윳값의 (1)의 (ii)의 최솟값은 두 공간에서 같다. 왼쪽 부등식은 [[min-max-and-domain-monotonicity|최소최대 원리와 영역의 단조성]]의 (3)의 (i)이고, $\Omega_{\varepsilon_2} \subseteq \Omega_{\varepsilon_1}$이므로 오른쪽 부등식도 그러하다.

**2의 증명.** $v = P_\varepsilon u_1$, $\psi = u_1 - v$, $\delta = \delta_\varepsilon$으로 쓰자. $v \in W_\varepsilon$이고 $a(\psi, v) = 0$이므로 $a(\psi, u_1) = a(\psi, \psi) = \delta$이다. 한편 $u_1$은 $\lambda_1$의 고유벡터이므로 $a(\psi, u_1) = \lambda_1\langle \psi, u_1 \rangle$이다. 따라서
$$
\langle \psi, u_1 \rangle = \frac{\delta}{\lambda_1}
$$
이다. $\lVert \mathsf{D}u_1 \rVert^2 = \lambda_1$이므로
$$
\begin{aligned}
\lVert \mathsf{D}v \rVert^2 &= \lVert \mathsf{D}u_1 \rVert^2 - \lVert \mathsf{D}\psi \rVert^2 \\
&= \lambda_1 - \delta, \\
\lVert v \rVert^2 &= 1 - 2\langle \psi, u_1 \rangle + \lVert \psi \rVert^2 \\
&\ge 1 - \frac{2\delta}{\lambda_1} > 0
\end{aligned}
$$
이다([[weak-problem-on-a-closed-subspace|닫힌 부분공간으로 좁힌 약한 문제]]의 (2)의 (ii)). $v$는 $W_\varepsilon$의 $0$이 아닌 원소이므로
$$
\begin{aligned}
\lambda_1(W_\varepsilon) &\le \frac{\lVert \mathsf{D}v \rVert^2}{\lVert v \rVert^2} \le \frac{\lambda_1 - \delta}{1 - 2\delta/\lambda_1} \\
&= \lambda_1 + \frac{\delta}{1 - 2\delta/\lambda_1}
\end{aligned}
$$
이다.

**3의 증명.** $U_1$은 매끄러우므로 $u_1$은 [[part-removed-by-a-dirichlet-hole|디리클레 구멍이 없애는 부분]]의 뜻으로 $z$의 둘레에서 매끈하다. 그 (2)에서 $w = w' = u_1$로 둔다.

**4의 증명.** $L_\varepsilon$은 $0^+$에서 $\infty$로 발산하고, [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 $\varepsilon L_\varepsilon$은 $0$으로 수렴한다. 그러므로 $\varepsilon_0 \le \rho_0/8$을 작게 잡아 $0 < \varepsilon \le \varepsilon_0$에서 $L_\varepsilon \ge 1$, $\varepsilon L_\varepsilon \le 1$, $\delta_\varepsilon \le \frac{\lambda_1}{4}$이게 할 수 있다. 마지막 것은 (3)에서 나온다. $B = 2\pi U_1(z)^2 + A$로 두면 $\varepsilon^2 \le L_\varepsilon^{-2} \le L_\varepsilon^{-1}$이므로 $\delta_\varepsilon \le B/L_\varepsilon$이다. $t = 2\delta_\varepsilon/\lambda_1 \le \frac12$이므로 (2)에 의해
$$
\begin{aligned}
\lambda_1(\Omega_\varepsilon) - \lambda_1 &\le \delta_\varepsilon\Bigl(1 + \frac{4\delta_\varepsilon}{\lambda_1}\Bigr) \\
&\le \frac{2\pi U_1(z)^2}{L_\varepsilon} + A\varepsilon^2 \\
&\quad + \frac{4B^2}{\lambda_1L_\varepsilon^2}
\end{aligned}
$$
이고 $\varepsilon^2 \le L_\varepsilon^{-2}$이므로 첫 부등식이 성립한다. $U_1(z) = 0$이면 $\delta_\varepsilon \le A\varepsilon^2$이고 (2)의 오른쪽은 $2\delta_\varepsilon$ 이하이므로, $C$를 $2A$ 이상으로 잡으면 된다.
:::

## 예시와 반례

:::example[두 원판 가운데 하나에 낸 구멍]
$\Omega = B((-2, 0), 1) \cup B((2, 0), 1)$이고 $z$가 오른쪽 원판의 점이라 합시다. 두 조각의 첫째 고윳값이 같으므로 $\lambda_1$의 고유공간은 $2$차원이고 $u_1$을 여러 가지로 고를 수 있습니다. 왼쪽 원판에서만 $0$이 아닌 $u_1$을 고르면 $u_1 \in W_\varepsilon$이므로 $\delta_\varepsilon = 0$이고, (1)과 (2)에 의해 $\lambda_1(\Omega_\varepsilon) = \lambda_1$입니다. 오른쪽 원판에서만 $0$이 아닌 $u_1$을 고르면 (4)의 오른쪽은 양수여서, 참이지만 쓸모가 적은 어림이 됩니다. (4)는 고유벡터를 어떻게 골라도 성립하므로 가장 작은 것을 고르면 됩니다.
:::

:::example[연결인 영역]
$\Omega$가 [[connected-space|연결]]이면 [[first-dirichlet-eigenfunction|첫째 고유함수의 부호]]의 (1)에 의해 $U_1$은 $\Omega$의 어디에서도 $0$이 아닙니다. 그래서 $U_1(z) = 0$인 경우는 $\Omega$가 연결이 아닐 때에만 생깁니다. 이를테면 $\Omega = B((0, 0), 2) \cup B((4, 0), 1)$이고 $z = (4, 0)$이면, 첫째 고유함수는 작은 원판에서 모두 $0$이므로 $U_1(z) = 0$입니다.
:::

:::counterexample[사영한 모양의 비를 고윳값으로 여기기]
$P_\varepsilon u_1$은 대개 $\Omega_\varepsilon$의 고유벡터가 아닙니다. 그래서 (2)는 부등식입니다. 앞의 첫 예에서 $u_1$이 오른쪽 원판에서만 $0$이 아니라고 합시다. 사영은 조각마다 따로 하는 것과 같으므로 $P_\varepsilon u_1$도 왼쪽 원판에서 $0$입니다. 그래서 그 비는 구멍을 낸 오른쪽 원판의 첫째 고윳값 이상이고, 첫째 고유함수의 부호의 (4)에 의해 이것은 $\lambda_1$보다 큽니다. 그런데 $\lambda_1(\Omega_\varepsilon)$은 $\lambda_1$입니다.
:::

## 확인 질문

:::check[(2)에서 $\delta_\varepsilon = 0$이면 무엇을 알 수 있는가?]
$u_1 = P_\varepsilon u_1 \in W_\varepsilon$이고 $\lambda_1(\Omega_\varepsilon) = \lambda_1$입니다. 고유함수 $U_1$이 구멍 위에서 $0$인 경우입니다. 연결인 영역에서는 일어나지 않습니다.
:::

:::check[(4)의 첫 부등식에서 $L_\varepsilon$을 $\ln(1/\varepsilon)$으로 바꾸면 거짓이 되는가?]
$C$와 $\varepsilon_0$을 다시 잡으면 참입니다. $\frac{1}{L_\varepsilon}$과 $\frac{1}{\ln(1/\varepsilon)}$의 차는 $\frac{-\kappa_z}{L_\varepsilon\ln(1/\varepsilon)}$이어서 $\frac{1}{(\ln(1/\varepsilon))^2}$의 상수배 이하이기 때문입니다.
:::
