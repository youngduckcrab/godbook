---
title: 첫 고윳값의 점근 전개
title_en: Asymptotic Expansion of the First Eigenvalue
aliases: [디리클레 구멍에 대한 첫 고윳값의 위상미분, 구멍이 작을 때의 첫 고윳값, topological derivative of the first eigenvalue, eigenvalue asymptotics for a small Dirichlet hole]
kind: theorem
field: partial-differential-equations
msc: ["35P15", "35P20", "49Q12"]
level: undergrad
summary: "첫째 디리클레 고윳값이 둘째보다 작은 평면의 영역에 반지름이 ε인 디리클레 구멍을 내면, 첫째 고윳값은 고유함수의 그 자리의 값의 제곱에 2π를 곱하고 ln(1/ε)으로 나눈 만큼 늘어나고 오차는 로그의 제곱의 역수의 상수배 이하이다. 영역이 연결이면 가정이 저절로 성립하고 늘어나는 양의 첫 계수는 양수이다."
requires: [first-eigenvalue-with-a-dirichlet-hole, hole-with-dirichlet-condition, logarithmic-profile, dirichlet-eigenvalues-of-a-bounded-open-set, first-dirichlet-eigenfunction, connected-space, topological-derivative, weak-problem-on-a-closed-subspace, cauchy-schwarz-inequality, limits-of-exponential-logarithm-and-powers, part-removed-by-a-dirichlet-hole]
proof: full
sources:
  - ref: abatangelo-et-al-small-capacity-sets
    loc: "1절, Theorem 1.4 (pp.3–4), Theorem 1.7 (p.4), Theorem 1.14 와 Remark 1.15 (p.6)"
    checked: original
    note: "Theorem 1.7은 평면의 유계이고 연결인 열린집합에서 한 점으로 모이는 연결인 콤팩트 집합을 뺄 때, 단순한 고윳값이 고유함수의 그 점의 값의 제곱에 2π/|log δ|를 곱한 만큼 늘고 나머지가 1/|log δ|보다 작은 차수임을 적는다(δ는 뺀 집합의 지름이고 고유함수의 값은 0이 아니라고 가정한다). Theorem 1.14는 원판 구멍의 경우이고, 고유함수의 값이 0이 아니면 첫 항이 2πu²/|log ε|, 그 점에서 처음으로 0이 아닌 차수가 k ≥ 1이면 2kπβ²ε^{2k}이라고 적는다. 이 항목은 첫째 고윳값과 원판 구멍으로 좁힌 대신 나머지를 로그의 제곱의 역수의 상수배로 누르고, 영역이 연결이라고 가정하지 않는다. 출처의 부록은 스펙트럼 정리로 Theorem 1.4를 증명하고, 이 항목은 고유벡터의 전개와 사영으로 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
설정과 기호 $\Omega$, $z$, $\rho_0$, $\Omega_\varepsilon$, $W_\varepsilon$, $P_\varepsilon$, $\lambda_1$, $u_1$, $U_1$, $\delta_\varepsilon$은 [[first-eigenvalue-with-a-dirichlet-hole|디리클레 구멍이 있는 영역의 첫 고윳값]]의 것이다. $\lambda_2 = \lambda_2(\Omega)$는 [[dirichlet-eigenvalues-of-a-bounded-open-set|둘째 디리클레 고윳값]]이고
$$
\lambda_1 < \lambda_2
$$
라고 가정한다. $\Omega$가 [[connected-space|연결]]이면 [[first-dirichlet-eigenfunction|첫째 고유함수의 부호]]의 (1)에 의해 이 가정은 성립한다. 이 가정에서 $E_{\lambda_1}(\Omega)$는 $1$차원이므로 $u_1$은 부호를 빼고 하나로 정해지고, $U_1(z)^2$은 $u_1$을 고르는 방법에 따르지 않는다.

1. (고윳값) $\varepsilon$에 따르지 않는 양수 $C$와 $\varepsilon_0 < 1$이 있어, $0 < \varepsilon \le \varepsilon_0$인 모든 $\varepsilon$에서
   $$
   \begin{aligned}
   &\Bigl| \lambda_1(\Omega_\varepsilon) - \lambda_1 - \frac{2\pi U_1(z)^2}{\ln(1/\varepsilon)} \Bigr| \\
   &\quad \le \frac{C}{(\ln(1/\varepsilon))^2}
   \end{aligned}
   $$
   이다.
2. (고유벡터) 같은 $\varepsilon$에서, $v \in E_{\lambda_1(\Omega_\varepsilon)}(W_\varepsilon)$이고 $\lVert v \rVert = 1$, $\langle v, u_1 \rangle \ge 0$이면
   $$
   \lVert v - u_1 \rVert \le \frac{C}{\ln(1/\varepsilon)}
   $$
   이다.
3. (위상미분) $s(\varepsilon) = 1/\ln(1/\varepsilon)$이라 하자. [[hole-with-dirichlet-condition|디리클레 조건을 준 구멍]]을 낼 때 첫째 고윳값의 $z$에서의 $s$에 대한 [[topological-derivative|위상미분]]은
   $$
   2\pi U_1(z)^2
   $$
   이다. $\Omega$가 연결이면 이 수는 모든 $z \in \Omega$에서 양수이다.
:::

:::english
Keep the setting and notation $\Omega$, $z$, $\rho_0$, $\Omega_\varepsilon$, $W_\varepsilon$, $P_\varepsilon$, $\lambda_1$, $u_1$, $U_1$, $\delta_\varepsilon$ of the entry on the first eigenvalue with a Dirichlet hole. Let $\lambda_2 = \lambda_2(\Omega)$ be the second Dirichlet eigenvalue and assume $\lambda_1 < \lambda_2$. This holds if $\Omega$ is connected. Under this assumption $E_{\lambda_1}(\Omega)$ is one-dimensional, so $u_1$ is determined up to sign and $U_1(z)^2$ does not depend on the choice of $u_1$.

1. (Eigenvalue) There are positive numbers $C$ and $\varepsilon_0 < 1$ independent of $\varepsilon$ such that for all $0 < \varepsilon \le \varepsilon_0$
   $$
   \begin{aligned}
   &\Bigl| \lambda_1(\Omega_\varepsilon) - \lambda_1 - \frac{2\pi U_1(z)^2}{\ln(1/\varepsilon)} \Bigr| \\
   &\quad \le \frac{C}{(\ln(1/\varepsilon))^2}.
   \end{aligned}
   $$
2. (Eigenvector) For the same $\varepsilon$, if $v \in E_{\lambda_1(\Omega_\varepsilon)}(W_\varepsilon)$, $\lVert v \rVert = 1$ and $\langle v, u_1 \rangle \ge 0$, then $\lVert v - u_1 \rVert \le \frac{C}{\ln(1/\varepsilon)}$.
3. (Topological derivative) Let $s(\varepsilon) = 1/\ln(1/\varepsilon)$. For holes with a Dirichlet condition the topological derivative of the first eigenvalue at $z$ with respect to $s$ is $2\pi U_1(z)^2$. If $\Omega$ is connected, this number is positive for all $z \in \Omega$.
:::

## 직관

앞의 정리는 늘어나는 양을 위에서만 눌렀습니다. 아래에서도 누르려면 구멍이 있는 영역의 실제 고유벡터 $v$가 어떻게 생겼는지 알아야 합니다. $\lambda_1 < \lambda_2$이면 $v$는 $u_1$에서 멀어질 수 없습니다. 에너지의 비가 $\lambda_1$에 가까운 모양은 $u_1$ 방향뿐이고, 다른 방향의 성분은 에너지를 적어도 $\lambda_2$의 비율로 쓰기 때문입니다.

$v$가 $u_1$에 가깝다는 것을 알면 늘어난 양은 등식 하나에서 읽을 수 있습니다. $v$와 $u_1$의 고유벡터 등식을 서로 시험하면, 늘어난 양은 $v$와 $\psi = u_1 - P_\varepsilon u_1$의 내적에 거의 비례합니다. $v$를 $u_1$로 바꾸면 이 내적은 $\psi$의 에너지를 $\lambda_1$로 나눈 것이 됩니다.

결과를 읽어 보면, 고유함수가 크게 움직이는 자리를 고정할수록 소리가 많이 높아집니다. 로그 때문에 이 효과는 구멍을 가늘게 해도 천천히 줄어듭니다.

## 증명

:::idea
구멍이 있는 영역의 고유벡터 $v$에서 $u_1$의 사영을 뺀 $y$는 $W_\varepsilon$의 원소이면서 $u_1$과 거의 직교합니다. 그런 벡터의 에너지는 $\lambda_2$의 비율 이상이라는 것에서 $y$가 작다는 것을 얻고, 늘어난 양의 정확한 등식에 넣습니다.
:::

:::hint
$m = \lambda_1(\Omega_\varepsilon) - \lambda_1$, $c = \langle v, u_1 \rangle$이라 하고 $a(v, P_\varepsilon u_1)$을 두 방법으로 셈해 $mc$의 식을 구하십시오.
:::

:::hint
$y = v - cP_\varepsilon u_1$에 대하여 $\lVert \mathsf{D}y \rVert^2 - \lambda_1\lVert y \rVert^2$을 위와 아래에서 어림하십시오.
:::

:::proof
$L = \ln(1/\varepsilon)$, $\mu = \lambda_1(\Omega_\varepsilon) = \lambda_1(W_\varepsilon)$, $m = \mu - \lambda_1 \ge 0$, $\psi = u_1 - P_\varepsilon u_1$, $\delta = \delta_\varepsilon = \lVert \mathsf{D}\psi \rVert^2$, $\gamma = \lambda_2 - \lambda_1 > 0$으로 쓴다.

**준비.** $0^+$에서 $L$은 $\infty$로 발산하고 $L_\varepsilon/L$은 $1$로, $\varepsilon L$은 $0$으로 수렴한다([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)). [[logarithmic-profile|로그 윤곽 함수와 로뱅 상수]]의 $L_\varepsilon = L + \kappa_z$에서
$$
\Bigl| \frac{1}{L_\varepsilon} - \frac{1}{L} \Bigr| = \frac{|\kappa_z|}{L_\varepsilon L}
$$
이므로, 앞 정리의 (3)과 (4)와 [[part-removed-by-a-dirichlet-hole|디리클레 구멍이 없애는 부분]]의 (3)에 의해 실수 $B \ge 1$과 $\varepsilon_1 < 1$이 있어 $0 < \varepsilon \le \varepsilon_1$인 모든 $\varepsilon$에서 $L \ge 1$이고
$$
\begin{gathered}
\Bigl| \delta - \frac{2\pi U_1(z)^2}{L} \Bigr| \le \frac{B}{L^2}, \\
\delta \le \frac{B}{L}, \quad m \le \frac{B}{L}, \quad \lVert \psi \rVert \le \frac{B}{L}
\end{gathered}
$$
이다. 앞 정리의 (2)의 증명에서 $\langle \psi, u_1 \rangle = \frac{\delta}{\lambda_1}$이다.

**2의 증명.** $v$를 진술의 벡터라 하고 $c = \langle v, u_1 \rangle$로 쓰자. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $0 \le c \le 1$이다.
$$
y = v - cP_\varepsilon u_1, \qquad r = v - cu_1
$$
로 두면 $y \in W_\varepsilon$이고 $y = r + c\psi$이다. $v$는 $\mu$의 고유벡터이므로 $a(y, v) = \mu\langle y, v \rangle$이고, $y \in W_\varepsilon$이므로 $a(y, P_\varepsilon u_1) = a(y, u_1) = \lambda_1\langle y, u_1 \rangle$이다([[weak-problem-on-a-closed-subspace|닫힌 부분공간으로 좁힌 약한 문제]]의 에너지 사영의 정의). 따라서
$$
\begin{aligned}
\lVert \mathsf{D}y \rVert^2 &= a(y, v) - c\,a(y, P_\varepsilon u_1) \\
&= \mu\langle y, v \rangle - c\lambda_1\langle y, u_1 \rangle \\
&= \lambda_1\langle y, r \rangle + m\langle y, v \rangle \\
&= \lambda_1\lVert y \rVert^2 - c\lambda_1\langle y, \psi \rangle \\
&\quad + m\langle y, v \rangle
\end{aligned}
$$
이고
$$
\begin{aligned}
&\lVert \mathsf{D}y \rVert^2 - \lambda_1\lVert y \rVert^2 \\
&\quad \le (\lambda_1\lVert \psi \rVert + m)\lVert y \rVert \\
&\quad \le (\lambda_1 + 1)\frac{B}{L}\lVert y \rVert
\end{aligned}
$$
이다.

아래쪽 어림을 하자. $\dim E_{\lambda_1}(\Omega) = 1$이므로 유계 열린집합의 디리클레 고윳값의 (1)의 (i)에서 $e_1 = u_1$로 둘 수 있다. $c_1 = \langle y, u_1 \rangle$이라 하면
$$
\begin{aligned}
\lVert \mathsf{D}y \rVert^2 &\ge \lambda_1c_1^2 + \lambda_2\bigl(\lVert y \rVert^2 - c_1^2\bigr) \\
&= \lambda_1\lVert y \rVert^2 + \gamma\bigl(\lVert y \rVert^2 - c_1^2\bigr)
\end{aligned}
$$
이다. $c_1 = c - c\langle P_\varepsilon u_1, u_1 \rangle = c\langle \psi, u_1 \rangle = \frac{c\delta}{\lambda_1}$이므로 $|c_1| \le \frac{B}{\lambda_1L}$이다. 두 어림을 합치면
$$
\lVert y \rVert^2 \le \frac{(\lambda_1 + 1)B}{\gamma L}\lVert y \rVert + \frac{B^2}{\lambda_1^2L^2}
$$
이다. $\alpha, \beta \ge 0$이고 $t^2 \le \alpha t + \beta^2$이면 $t \le \alpha + \beta$이므로($t > \alpha + \beta$이면 $t^2 > \alpha t + \beta t \ge \alpha t + \beta^2$이다)
$$
\begin{aligned}
\lVert y \rVert &\le \frac{B_1}{L}, \\
B_1 &= \Bigl( \frac{\lambda_1 + 1}{\gamma} + \frac{1}{\lambda_1} \Bigr)B
\end{aligned}
$$
이다. 그러므로 $B_2 = B_1 + B$로 두면 $\lVert r \rVert \le \lVert y \rVert + \lVert \psi \rVert \le \frac{B_2}{L}$이다.

$\lVert r \rVert^2 = 1 - c^2$이고 $0 \le c \le 1$이므로 $1 - c \le 1 - c^2 = \lVert r \rVert^2$이다. 따라서
$$
\begin{aligned}
\lVert v - u_1 \rVert^2 &= 2 - 2c \\
&\le 2\lVert r \rVert^2 \le \frac{2B_2^2}{L^2}
\end{aligned}
$$
이고, $C \ge \sqrt2\,B_2$이면 (2)가 성립한다.

**1의 증명.** $0 < \varepsilon \le \varepsilon_1$이고 $\frac{B_2^2}{L^2} \le \frac12$이 되게 $\varepsilon_0 \le \varepsilon_1$을 잡는다. $W_\varepsilon \ne \{0\}$이므로 유계 열린집합의 디리클레 고윳값의 (1)의 (ii)에 의해 (2)와 같은 $v$가 있다. 부호는 바꾸면 된다. 그 $v$에서 $c \ge 1 - \lVert r \rVert^2 \ge \frac12$이다.

$v \in W_\varepsilon$이므로 $a(v, \psi) = 0$이고 $a(v, P_\varepsilon u_1) = a(v, u_1) = \lambda_1c$이다. 한편 $P_\varepsilon u_1 \in W_\varepsilon$이므로
$$
\begin{aligned}
a(v, P_\varepsilon u_1) &= \mu\langle v, P_\varepsilon u_1 \rangle \\
&= \mu\bigl(c - \langle v, \psi \rangle\bigr)
\end{aligned}
$$
이다. 두 식에서
$$
mc = \mu\langle v, \psi \rangle
$$
를 얻는다. $v = cu_1 + r$이므로 $\langle v, \psi \rangle = \frac{c\delta}{\lambda_1} + \langle r, \psi \rangle$이고
$$
m = \frac{\mu}{\lambda_1}\delta + \frac{\mu}{c}\langle r, \psi \rangle
$$
이다. $\mu = \lambda_1 + m$이고 $m \le B$, $c \ge \frac12$이므로
$$
\begin{aligned}
|m - \delta| &\le \frac{m\delta}{\lambda_1} + 2\mu\lVert r \rVert\,\lVert \psi \rVert \\
&\le \frac{B^2}{\lambda_1L^2} + \frac{2(\lambda_1 + B)BB_2}{L^2}
\end{aligned}
$$
이다. 준비의 첫 부등식과 더하고 $C$를 (2)의 것과 함께 충분히 크게 잡으면 (1)이다.

**3의 증명.** (1)의 양변에 $L$을 곱하면 오른쪽은 $\frac{C}{L}$이고 $0$으로 간다. $\lambda_1(\Omega_\varepsilon)$은 $\Omega_\varepsilon$의 경계에서 $0$이라는 조건으로 정한 값이므로 이것은 위상미분의 정의의 (나)의 방식이다. $\Omega$가 연결이면 첫째 고유함수의 부호의 (1)에 의해 $U_1(z) \ne 0$이다.
:::

## 예시와 반례

:::example[정사각형의 가운데]
$\Omega = \{x \in \mathbb{R}^2 : 0 < x_1 < 1,\ 0 < x_2 < 1\}$이면 $\lambda_1 = 2\pi^2$이고
$$
U_1(x) = 2\sin(\pi x_1)\sin(\pi x_2)
$$
입니다(유계 열린집합의 디리클레 고윳값의 (5)). $z$가 가운데 점이면 $U_1(z)^2 = 4$이므로 위상미분은 $8\pi$입니다. $z = (\frac14, \frac14)$이면 $U_1(z) = 1$이므로 $2\pi$입니다. 같은 크기의 구멍을 낼 때 늘어나는 양은 구멍이 작아질수록 가운데의 것이 뒤의 것의 네 배에 가까워집니다.
:::

:::counterexample[첫째와 둘째 고윳값이 같을 때]
$\Omega = B((-2, 0), 1) \cup B((2, 0), 1)$이면 $\lambda_1 = \lambda_2$입니다. $z = (2, 0)$이고 $u_1$을 오른쪽 원판에서만 $0$이 아닌 고유벡터로 고르면 $2\pi U_1(z)^2 > 0$입니다. 그러나 구멍이 없는 왼쪽 원판이 그대로 남아 있으므로 $\lambda_1(\Omega_\varepsilon) = \lambda_1$이고, 위상미분은 $0$입니다. $\lambda_1 < \lambda_2$라는 가정을 뺄 수 없습니다.
:::

:::counterexample[위상미분이 늘 양수라고 하기]
연결이 아니면 (3)의 값이 $0$일 수 있습니다. $\Omega = B((0, 0), 2) \cup B((4, 0), 1)$은 $\lambda_1 < \lambda_2$를 만족하지만, 첫째 고유함수는 작은 원판에서 모두 $0$입니다. $z = (4, 0)$이면 $U_1(z) = 0$이고 구멍은 첫째 고윳값을 바꾸지 않습니다.
:::

## 확인 질문

:::check[(1)을 $\pi\varepsilon^2$으로 나눈 극한으로 적으면 어떻게 되는가? $\Omega$는 연결이라 하자.]
$\frac{\lambda_1(\Omega_\varepsilon) - \lambda_1}{\pi\varepsilon^2}$은 $\infty$로 발산합니다. $U_1(z)^2 > 0$이고 $\varepsilon^2\ln(1/\varepsilon)$은 $0$으로 가기 때문입니다. 디리클레 구멍에서는 넓이가 알맞은 크기 함수가 아닙니다.
:::

:::check[(2)에서 $\langle v, u_1 \rangle \ge 0$이라는 조건을 빼면 어떻게 되는가?]
$-v$도 같은 고유공간의 노름이 $1$인 벡터입니다. $v$가 $u_1$에 가까우면 $-v$는 $-u_1$에 가까우므로 $\lVert -v - u_1 \rVert$는 $2$에 가깝습니다. 부호를 정해 두어야 결론이 맞습니다.
:::
