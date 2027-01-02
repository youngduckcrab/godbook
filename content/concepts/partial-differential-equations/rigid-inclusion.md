---
title: 그래디언트가 0 인 원판
title_en: A Disc on Which the Gradient Is Zero
aliases: [완전한 도체 원판, 전도율이 무한대인 원판, 단단한 포함물, rigid inclusion, perfectly conducting inclusion, disc of infinite conductivity]
kind: theorem
field: partial-differential-equations
msc: ["35B40", "35J25", "49Q12"]
level: undergrad
summary: "작은 원판 위에서 기울기가 0인 함수만 허용하는 문제를 푼다. 이것은 원판의 전도율을 끝없이 키운 극한이다. 해로 정해지는 수의 변화를 원판의 넓이로 나눈 극한은 처음 해와 수반 상태의 기울기의 내적의 −2배이다. 벌칙항의 정리와 에너지 사영으로 증명한다."
requires: [conductivity-inclusion-problem, disc-in-a-uniform-field, estimate-for-an-inclusion, penalization-to-a-closed-subspace, weak-problem-on-a-closed-subspace, topological-derivative, polarization-factor, local-approximation-in-h1, smooth-bump-functions, sobolev-space-h1-zero, sobolev-space-h1, mean-value-inequality, radial-dirichlet-hole, poincare-friedrichs-inequality]
proof: full
sources:
  - ref: ammari-kang-voltage-potential-expansions
    loc: "1절 (pp.3–4), 4절, Theorem 4.2 (p.16)"
    checked: original
    note: "출처는 전도율이 무한대인 물체(perfect conductor)에서도 전개가 성립한다고 적는다. 층 퍼텐셜을 쓰는 방법이고, 바깥 경계에 노이만 조건을 준 경우(Theorem 1.1)와 값을 준 경우(Theorem 4.2)를 다루며 오른쪽 변은 0 이다. 이 항목은 원판에서 기울기가 0 인 닫힌 부분공간으로 좁힌 문제로 정하고 에너지 사영으로 증명한다."
  - ref: clason-finite-element-methods
    loc: "3장, Theorem 3.1 (p.25)"
    checked: original
    note: "닫힌 부분공간으로 좁힌 약한 문제의 해가 하나 있다는 정리이다. 이 항목의 (1)은 부분공간이 원판에서 기울기가 0 인 원소들로 이루어진 경우이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$, $z$, $\rho_0$, $B_\varepsilon$, $\operatorname{res}_\varepsilon$, $a$, $f$, $h$, $u$, $q$, $J$는 [[conductivity-inclusion-problem|전도율이 다른 원판의 문제]]의 것이고 $0 < \varepsilon \le \frac{\rho_0}{4}$라 하자. 전도율이 $k$일 때의 그 항목의 해 $u_\varepsilon$을 여기서는 $u_{\varepsilon,k}$로 쓴다.
$$
\mathbf{U}_\varepsilon = \{v \in \mathbf{H}^1_0(\Omega) : \operatorname{res}_\varepsilon\mathsf{D}v = 0\}
$$
으로 둔다($\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 것).

1. (문제) $\mathbf{U}_\varepsilon$은 $\mathbf{H}^1_0(\Omega)$의 닫힌 부분공간이다. $v \in \mathbf{U}_\varepsilon$이면 $\operatorname{res}_{B_\varepsilon}v = J_{B_\varepsilon}c$인 실수 $c$가 정확히 하나 있다. 모든 $v \in \mathbf{U}_\varepsilon$에서
   $$
   a(v, u_{\varepsilon,\infty}) = \langle v, f \rangle
   $$
   인 $u_{\varepsilon,\infty} \in \mathbf{U}_\varepsilon$이 정확히 하나 있다.
2. (전도율이 끝없이 커질 때) $\varepsilon$을 고정하고 $k$가 끝없이 커지면 $\lVert \mathsf{D}(u_{\varepsilon,k} - u_{\varepsilon,\infty}) \rVert$는 $0$으로 수렴하고 $J(u_{\varepsilon,k})$는 $J(u_{\varepsilon,\infty})$로 수렴한다.
3. (점근 전개) $f$와 $h$가 [[estimate-for-an-inclusion|전도율이 다른 원판에서 보정한 해의 어림]]의 뜻으로 $z$ 가까이에서 매끄러우면, $\varepsilon$에 관계없는 실수 $C$가 있어
   $$
   \begin{aligned}
   &\bigl| J(u_{\varepsilon,\infty}) - J(u) \\
   &\quad + 2\pi\varepsilon^2 \\
   &\qquad \cdot \langle \operatorname{grad} u(z), \operatorname{grad} q(z) \rangle \bigr| \\
   &\quad \le C\varepsilon^3
   \end{aligned}
   $$
   이다. 따라서 $\varepsilon$에서의 값이 $J(u_{\varepsilon,\infty})$인 함수의 $J(u)$에서의 $\pi\varepsilon^2$에 대한 [[topological-derivative|첫 계수]]는
   $$
   -2\langle \operatorname{grad} u(z), \operatorname{grad} q(z) \rangle
   $$
   이다.
4. (컴플라이언스) $\langle f, u_{\varepsilon,\infty} \rangle \le \langle f, u \rangle$이다. $h = f$이면 (3)의 첫 계수는 $-2\lVert \operatorname{grad} u(z) \rVert^2$이다.
:::

:::english
Let $\Omega$, $z$, $\rho_0$, $B_\varepsilon$, $\operatorname{res}_\varepsilon$, $a$, $f$, $h$, $u$, $q$, $J$ be as in the entry on the problem with a disc of different conductivity, and let $0 < \varepsilon \le \frac{\rho_0}{4}$. The solution $u_\varepsilon$ of that entry for conductivity $k$ is written $u_{\varepsilon,k}$ here. Put
$$
\mathbf{U}_\varepsilon = \{v \in \mathbf{H}^1_0(\Omega) : \operatorname{res}_\varepsilon\mathsf{D}v = 0\}
$$
(with $\mathbf{H}^1_0(\Omega)$ as in its own entry).

1. (The problem) $\mathbf{U}_\varepsilon$ is a closed subspace of $\mathbf{H}^1_0(\Omega)$. If $v \in \mathbf{U}_\varepsilon$, there is exactly one real number $c$ with $\operatorname{res}_{B_\varepsilon}v = J_{B_\varepsilon}c$. There is exactly one $u_{\varepsilon,\infty} \in \mathbf{U}_\varepsilon$ such that for all $v \in \mathbf{U}_\varepsilon$
   $$
   a(v, u_{\varepsilon,\infty}) = \langle v, f \rangle.
   $$
2. (Conductivity growing without bound) For fixed $\varepsilon$, as $k$ grows without bound, $\lVert \mathsf{D}(u_{\varepsilon,k} - u_{\varepsilon,\infty}) \rVert$ converges to $0$ and $J(u_{\varepsilon,k})$ converges to $J(u_{\varepsilon,\infty})$.
3. (Asymptotic expansion) If $f$ and $h$ are smooth near $z$ in the sense of the entry on the estimate for the corrected solution with an inclusion, there is a real number $C$ not depending on $\varepsilon$ with
   $$
   \begin{aligned}
   &\bigl| J(u_{\varepsilon,\infty}) - J(u) \\
   &\quad + 2\pi\varepsilon^2 \\
   &\qquad \cdot \langle \operatorname{grad} u(z), \operatorname{grad} q(z) \rangle \bigr| \\
   &\quad \le C\varepsilon^3.
   \end{aligned}
   $$
   Hence the function whose value at $\varepsilon$ is $J(u_{\varepsilon,\infty})$ has at $J(u)$ the first coefficient
   $$
   -2\langle \operatorname{grad} u(z), \operatorname{grad} q(z) \rangle
   $$
   with respect to $\pi\varepsilon^2$.
4. (Compliance) $\langle f, u_{\varepsilon,\infty} \rangle \le \langle f, u \rangle$. If $h = f$, the first coefficient in (3) is $-2\lVert \operatorname{grad} u(z) \rVert^2$.
:::

## 직관

전도율이 아주 큰 원판 안에서는 온도가 거의 고릅니다. 조금이라도 차이가 있으면 열이 곧바로 흘러 차이를 없애기 때문입니다. 극한에서는 원판 전체의 온도가 하나의 수입니다. 그 수가 얼마인지는 미리 정하지 않습니다. 둘레의 온도와 하중이 정합니다.

처음 해의 기울기가 $z$의 가까이에서 거의 $b$이면 원판 위에서 그것을 지워야 합니다. 그래서 더하는 것은 고른 장의 보정 함수의 $-1$배이고, 그 에너지는 거의 $2\pi\varepsilon^2\lVert b \rVert^2$입니다. 절반은 원판 안에서 지운 기울기이고 절반은 원판 밖에서 흐름이 휜 것입니다. 계수의 $2$는 여기에서 옵니다.

## 증명

:::idea
(2)는 $b(v, w) = \langle \operatorname{res}_\varepsilon\mathsf{D}v, \operatorname{res}_\varepsilon\mathsf{D}w \rangle$를 벌칙항으로 쓴 것이다. (3)에서는 $\mathbf{U}_\varepsilon$으로의 에너지 사영 $P$에 대하여 $u - Pu$를 구한다. 원판에서 $u$와 기울기가 같은 원소이면 무엇으로 바꾸어도 되므로, 보정 함수에 작은 항을 더한 것으로 바꾼다.
:::

:::hint
원판 위에서 기울기가 $0$인 $w$에 대하여 $a(w, Y_b) = \langle w, G_b \rangle$이다.
:::

:::hint
$u$에서 일차식을 뺀 나머지는 $z$에서 거리의 제곱의 크기이다. 여기에 반지름이 $2\varepsilon$인 원판 밖에서 $0$인 함수를 곱해도 기울기의 노름은 $\varepsilon^2$의 상수배 이하이다.
:::

:::proof
$v, w \in \mathbf{H}^1_0(\Omega)$에 대하여 $d(v, w) = \langle \operatorname{res}_\varepsilon\mathsf{D}v, \operatorname{res}_\varepsilon\mathsf{D}w \rangle$로 쓴다. $a$는 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (3)에 의해 유계이고 대칭이며 강압적인 쌍선형 형식이고, $d$는 유계이고 대칭이며 $d(v, v) = \lVert \operatorname{res}_\varepsilon\mathsf{D}v \rVert^2 \ge 0$이다.

**(1).** $\mathbf{U}_\varepsilon$은 $d(v, v) = 0$인 $v$ 전체의 집합이므로 [[penalization-to-a-closed-subspace|벌칙항과 닫힌 부분공간]]의 (1)에 의해 닫힌 부분공간이다. $v \in \mathbf{U}_\varepsilon$이면 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]]의 (2)의 (i)에 의해 $\operatorname{res}_{B_\varepsilon}v \in \mathbf{H}^1(B_\varepsilon)$이고 그 약한 기울기는 $\operatorname{res}_\varepsilon\mathsf{D}v = 0$이다. $B_\varepsilon$은 연결이고 유계이므로 [[local-approximation-in-h1|매끄러운 함수로 하는 안쪽 어림]]의 (3)에 의해 $c$가 정확히 하나 있다. 마지막 문장은 $a$가 대칭이므로 [[weak-problem-on-a-closed-subspace|닫힌 부분공간으로 좁힌 약한 문제]]의 (3)이다.

**(2).** 전도율이 다른 원판의 문제의 (1)에 의해 전도율이 $k$인 형식은 $a + (k - 1)d$이다. $k \ge 1$이면 $u_{\varepsilon,k}$는 벌칙의 크기가 $k - 1$인 문제의 해이고, $d$가 $0$인 부분공간으로 좁힌 문제의 해는 $u_{\varepsilon,\infty}$이다. 벌칙항과 닫힌 부분공간의 (4)의 (i)과 (iii)을 쓴다.

**(3).** $b = \operatorname{grad} u(z)$, $b' = \operatorname{grad} q(z)$로 쓰고, $P$를 $\mathbf{U}_\varepsilon$으로의 에너지 사영이라 하자. 이 증명에서 $C_3, C_4, \dots$는 $\varepsilon$에 관계없는 실수이다.

*바꿀 원소.* $V = B(z, \rho_0)$에서 $u$를 주는 함수를 $U$라 하고 $r(x) = U(x) - U(z) - \langle b, x - z \rangle$로 두자. $r$는 두 번 연속미분가능하고 $r(z) = 0$이며 $\operatorname{grad} r(x) = \operatorname{grad} U(x) - b$이다. 보정한 해의 어림의 (2)에 의해 $C(z, \frac{\rho_0}{2})$에서 $\lVert \operatorname{grad} r(x) \rVert \le M\lVert x - z \rVert$이고, [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (4)를 $C(z, \lVert x - z \rVert)$에 쓰면 $|r(x)| \le M\lVert x - z \rVert^2$이다. $\theta$를 $C(0, 1)$과 $B(0, 2)$의 [[smooth-bump-functions|범프 함수]]라 하고 $\theta_\varepsilon(x) = \theta(\varepsilon^{-1}(x - z))$로 두자. $\lVert \operatorname{grad} \theta \rVert \le M_\theta$이면 $\lVert \operatorname{grad} \theta_\varepsilon \rVert \le M_\theta\varepsilon^{-1}$이다. $2\varepsilon \le \frac{\rho_0}{2}$이므로 $\theta_\varepsilon r$를 $V$ 밖에서 $0$으로 둔 함수는 $C_c^1(\Omega)$의 원소이고, 이것이 주는 원소를 $R \in \mathbf{H}^1_0(\Omega)$라 하자(공간 𝐇¹₀(Ω)의 (1)의 (i)). $B(z, 2\varepsilon)$에서
$$
\begin{aligned}
&\lVert \operatorname{grad}(\theta_\varepsilon r) \rVert \\
&\quad \le 2M\varepsilon + M_\theta\varepsilon^{-1}\cdot 4M\varepsilon^2
\end{aligned}
$$
이고 그 밖에서는 $0$이므로
$$
\lVert \mathsf{D}R \rVert \le C_3\varepsilon^2
$$
이다. $y = Y_b + R$로 두자. $B_\varepsilon$에서 $\theta_\varepsilon = 1$이고, [[disc-in-a-uniform-field|고른 장 속의 원판]]의 (3)에 의해 $\operatorname{res}_\varepsilon\mathsf{D}Y_b = J_{B_\varepsilon}b$이므로 $\operatorname{res}_\varepsilon\mathsf{D}y = \operatorname{res}_\varepsilon\mathsf{D}u$, 곧 $y - u \in \mathbf{U}_\varepsilon$이다. 닫힌 부분공간으로 좁힌 약한 문제의 (2)의 (iv)에 의해
$$
u - Pu = y - Py
$$
이다. $q$에서도 같은 방법으로 $R'$과 $y' = Y_{b'} + R'$을 얻고 $q - Pq = y' - Py'$이다.

*사영의 크기.* $w \in \mathbf{U}_\varepsilon$이면 고른 장 속의 원판의 (4)에서 $k = 1$로 둔 것에 의해 $a(w, Y_b) = \langle w, G_b \rangle$이다. 에너지 노름은 $\lVert w \rVert_a = \lVert \mathsf{D}w \rVert$이고, 푸앵카레–프리드릭스 부등식의 (1)에 의해 $\lVert w \rVert$는 그 상수배 이하이다. 그러므로
$$
\begin{aligned}
|a(w, y)| &\le \lVert w \rVert\,\lVert G_b \rVert + \lVert \mathsf{D}w \rVert\,\lVert \mathsf{D}R \rVert \\
&\le C_4\varepsilon^2\lVert w \rVert_a
\end{aligned}
$$
이고, 닫힌 부분공간으로 좁힌 약한 문제의 (2)의 (iii)에 의해 $\lVert Py \rVert_a \le C_4\varepsilon^2$이다. $y'$에서도 $\lVert Py' \rVert_a \le C_5\varepsilon^2$이다.

*값의 차.* 닫힌 부분공간으로 좁힌 약한 문제의 (4)에 의해 $J(u_{\varepsilon,\infty}) - J(u) = -a(u - Pu, q - Pq)$이다. $y - Py$는 에너지 내적으로 $\mathbf{U}_\varepsilon$에 직교하므로
$$
\begin{aligned}
&a(u - Pu, q - Pq) \\
&\quad = a(y - Py, y' - Py') \\
&\quad = a(y - Py, y') \\
&\quad = a(y, y') - a(Py, Py')
\end{aligned}
$$
이다. 마지막 등호는 $y' - Py'$도 $Py$와 직교한다는 것을 쓴 것이다. $|a(Py, Py')| \le C_4C_5\varepsilon^4$이다. 또
$$
\begin{aligned}
a(y, y') = {}&a(Y_b, Y_{b'}) + a(Y_b, R') \\
&+ a(R, Y_{b'}) + a(R, R')
\end{aligned}
$$
이고, 고른 장 속의 원판의 (5)에 의해 첫째 항과 $2\pi\varepsilon^2\langle b, b' \rangle$의 차는 $\varepsilon^3$의 상수배 이하이며 $\lVert \mathsf{D}Y_b \rVert$와 $\lVert \mathsf{D}Y_{b'} \rVert$는 $\varepsilon$의 상수배 이하이다. 그러므로 둘째와 셋째 항은 $\varepsilon^3$의, 넷째 항은 $\varepsilon^4$의 상수배 이하이다. $\varepsilon \le \frac{\rho_0}{4}$이므로 $\varepsilon^4$은 $\varepsilon^3$의 상수배 이하이고, 모두 더하면 (3)의 부등식이다. $\pi\varepsilon^2$으로 나누면 첫 계수를 얻는다.

**(4).** 첫 부등식은 닫힌 부분공간으로 좁힌 약한 문제의 (5)이다. $h = f$이면 $q = u$이다.
:::

## 예시와 반례

:::example[가운데에서 기울기가 $0$이 아닌 원판]
$\Omega = B(0, 1)$, $z = 0$이고 $f = h$가 함수 $8x_1$로 주어진다고 합시다. $u$를 주는 함수는 $(1 - \lVert x \rVert^2)x_1$입니다. $u_{\varepsilon,\infty}$는 $\lVert x \rVert \le \varepsilon$에서 $0$이고 그 밖에서
$$
\Bigl(1 + \varepsilon^2 - \lVert x \rVert^2 - \frac{\varepsilon^2}{\lVert x \rVert^2}\Bigr)x_1
$$
인 함수가 줍니다. 보정한 해의 어림의 예에서 $k$를 끝없이 키운 식입니다. 점근 전개의 예에 있는 차의 식에서도 $k$를 끝없이 키우면
$$
\begin{aligned}
&J(u_{\varepsilon,\infty}) - J(u) \\
&\quad = -\pi\Bigl(2\varepsilon^2 - 2\varepsilon^4 + \frac{2}{3}\varepsilon^6\Bigr)
\end{aligned}
$$
이고, $\pi\varepsilon^2$으로 나눈 극한은 $-2$입니다. $\operatorname{grad} u(0) = (1, 0)$이므로 (4)와 맞습니다.
:::

:::counterexample[원판의 값을 $0$으로 정한 문제와 같다고 여기기]
$\mathbf{U}_\varepsilon$의 원소는 원판 위에서 상수이면 되고 그 상수가 $0$일 필요는 없습니다. 단위원판에서 $f = h = J_\Omega1$이고 $z = 0$이면 $u_{\varepsilon,\infty}$는 원판 위에서 $\frac{1 - \varepsilon^2}{4}$, 그 밖에서 $\frac{1 - \lVert x \rVert^2}{4}$이고 $J(u_{\varepsilon,\infty}) - J(u) = -\frac{\pi}{8}\varepsilon^4$입니다. 원판을 도려내고 값을 $0$으로 정하면 [[radial-dirichlet-hole|동심원 디리클레 구멍]]의 (4)에 의해 변화를 재는 크기 함수가 $1/\ln(1/\varepsilon)$이 됩니다. 이것은 $\varepsilon^4$보다 훨씬 천천히 $0$으로 갑니다.
:::

:::remark[두 극한의 순서]
(3)의 계수 $-2$는 [[polarization-factor|분극 인수]]가 $k$가 끝없이 커질 때 갖는 극한과 같습니다. 그렇지만 (3)은 그 극한에서 나오지 않습니다. 분극 인수는 $k$를 고정하고 $\varepsilon$을 먼저 $0$으로 보낸 것이고, 여기서는 $\varepsilon$을 고정하고 $k$를 먼저 키웠습니다. 두 순서의 결과가 같다는 것을 따로 증명한 셈입니다.
:::

## 확인 질문

:::check[$\operatorname{res}_\varepsilon\mathsf{D}u = 0$이면 $u_{\varepsilon,\infty}$는 무엇인가?]
$u$ 자신입니다. $u \in \mathbf{U}_\varepsilon$이고 $u$는 더 많은 $v$에서 같은 등식을 만족하므로 (1)의 유일성에 의해 $u_{\varepsilon,\infty} = u$입니다.
:::

:::check[원판 위에도 하중 $f$가 있는데 $a(v, u_{\varepsilon,\infty}) = \langle v, f \rangle$에서 그 하중은 어떻게 쓰이는가?]
$v$가 원판 위에서 상수 $c$이므로 원판 위의 하중은 $c$와 하중의 합계의 곱으로만 들어갑니다. 원판에 들어온 열의 합계는 둘레로 빠져나가야 하지만, 원판 안의 어디에 들어왔는지는 상관없습니다.
:::
