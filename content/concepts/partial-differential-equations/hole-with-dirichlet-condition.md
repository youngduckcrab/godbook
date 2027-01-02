---
title: 디리클레 조건을 준 구멍
title_en: A Hole with a Dirichlet Condition
aliases: [디리클레 구멍, 구멍에서 0 인 원소의 공간, 디리클레 구멍이 있는 푸아송 방정식, Poisson problem with a Dirichlet hole]
kind: theorem
field: partial-differential-equations
msc: ["35J25", "35J05", "49Q12"]
level: undergrad
summary: "작은 원판을 도려내고 그 원 위에서도 해를 0으로 묶은 푸아송 문제는, 원판 위에서 0인 원소의 닫힌 부분공간으로 좁힌 약한 문제와 같다. 구멍이 있는 상태는 구멍이 없는 상태의 에너지 사영이고, 선형 범함수의 변화는 두 상태에서 사영이 없애는 부분의 에너지 내적으로 정확히 적힌다. 구멍이 작아지면 구멍이 있는 상태는 구멍이 없는 상태로 수렴한다."
requires: [open-set-in-metric-space, open-ball, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, sobolev-space-h1-zero, weak-derivative, weak-solution-of-the-dirichlet-problem, poincare-friedrichs-inequality, weak-problem-on-a-closed-subspace, adjoint-state, topological-derivative, lipschitz-functions-of-l2-elements, zero-extension-and-zero-on-a-ball, logarithmic-cutoffs-at-a-point, square-integrable-functions-on-an-open-set, weak-derivatives-of-classical-functions, weak-maximum-principle-for-weak-solutions, radial-dirichlet-hole, classical-and-weak-solutions]
proof: full
sources:
  - ref: abatangelo-et-al-small-capacity-sets
    loc: "식 (6) (p.2), 식 (7)–(9)와 Remark 1.3 (p.3), Theorem 1.4 뒤의 문단 (p.4)"
    checked: original
    note: "출처는 콤팩트 집합 K를 뺀 영역에서 f − u가 경계값 0인 f 가운데 에너지의 가장 작은 값을 u-용량이라 하고, 그 값을 주는 함수가 구멍 밖에서 조화이고 K에서 u임을 적는다. 그 함수는 이 항목의 v − P_εv이다. 용량이 0인 집합으로 줄어드는 콤팩트 집합에서 그 함수가 0으로 수렴한다는 것과, 2차원 이상에서 한 점의 용량이 0이라는 것도 적는다. 뒤의 것이 반례 '한 점에만 조건을 줄 수는 없다'의 사실에 해당한다. 이 항목은 원판 구멍으로 좁히고, 수렴을 로그 잘라내기에서 이끌었다."
  - ref: afraites-et-al-dirichlet-obstacle-topological-sensitivity
    loc: "5절의 첫 문단과 5.1절의 첫 문단 (p.9)"
    checked: original
    note: "출처는 파동방정식에서 작은 구멍에 값 0의 디리클레 조건을 주고 비용의 변화를 전개한다. 이 항목은 푸아송 방정식과 선형 범함수를 다루며, 비용의 차의 등식은 사영으로 적었다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$B(z, r)$와 $C(z, r)$는 $\mathbb{R}^2$의 [[open-ball|열린 공과 닫힌 공]]이다. $\mathbf{L}^2(\Omega)$와 $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$와 $\operatorname{ext}_\Omega$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], $\mathsf{D}v$는 [[weak-derivative|약한 도함수]], 약한 해는 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]], 에너지 사영은 [[weak-problem-on-a-closed-subspace|닫힌 부분공간으로 좁힌 약한 문제]], 수반 상태와 컴플라이언스는 [[adjoint-state|수반 상태]], 구멍을 내는 방식은 [[topological-derivative|위상미분]], 원소 사이의 부등호는 [[lipschitz-functions-of-l2-elements|립시츠 함수와의 합성과 부호]]의 것이다.

**디리클레 구멍의 설정.** $\Omega$는 $\mathbb{R}^2$의 유계 [[open-set-in-metric-space|열린집합]], $z \in \Omega$이고 $\rho_0$은 $C(z, \rho_0) \subseteq \Omega$인 양수이다. $v, w \in \mathbf{H}^1_0(\Omega)$에 대하여
$$
a(v, w) = \langle \mathsf{D}v, \mathsf{D}w \rangle
$$
로 둔다. [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (3)에 의해 이것은 $\mathbf{H}^1_0(\Omega)$의 내적이고, $\mathbf{H}^1_0(\Omega)$는 이 내적으로 힐베르트 공간이다. 이 내적에서 벡터 $v$의 노름은 $\lVert \mathsf{D}v \rVert$이다. $f, h \in \mathbf{L}^2(\Omega)$에 대하여 $u$는 $-\operatorname{lap} u = f$의, $q$는 $-\operatorname{lap} q = h$의 디리클레 문제의 약한 해이다. 곧 모든 $v \in \mathbf{H}^1_0(\Omega)$에서
$$
\begin{aligned}
a(v, u) &= \langle v, f \rangle, \\
a(v, q) &= \langle v, h \rangle
\end{aligned}
$$
이다. $v \in \mathbf{H}^1_0(\Omega)$에서 $J(v) = \langle h, v \rangle$로 두면 $q$는 $a$와 $J$의 수반 상태이다. $0 < \varepsilon \le \rho_0$일 때
$$
\begin{aligned}
\Omega_\varepsilon &= \Omega - C(z, \varepsilon), \\
W_\varepsilon &= \{v \in \mathbf{H}^1_0(\Omega) : \\
&\qquad \operatorname{res}_{B(z, \varepsilon)}v = 0\}
\end{aligned}
$$
로 쓴다. 범함수 $J$와 사상 $J_\Omega$는 글자가 비슷하지만 다른 것이다.

1. (구멍에서 $0$인 원소) $W_\varepsilon = \operatorname{ext}_\Omega(\mathbf{H}^1_0(\Omega_\varepsilon))$이고, 이것은 $\mathbf{H}^1_0(\Omega)$의 닫힌 부분공간이다. $0 < \varepsilon_1 \le \varepsilon_2 \le \rho_0$이면 $W_{\varepsilon_2} \subseteq W_{\varepsilon_1}$이다.

**구멍이 있는 상태.** (1)에 의해 $W_\varepsilon$으로의 에너지 사영 $P_\varepsilon : \mathbf{H}^1_0(\Omega) \to \mathbf{H}^1_0(\Omega)$가 있다. $u_\varepsilon = P_\varepsilon u$로 쓰고 **구멍이 있는 상태**라 한다.

2. (구멍이 있는 문제) $w_\varepsilon \in \mathbf{H}^1_0(\Omega_\varepsilon)$이 $\Omega_\varepsilon$에서 $-\operatorname{lap} w = \operatorname{res}_{\Omega_\varepsilon}f$의 디리클레 문제의 약한 해이면 $u_\varepsilon = \operatorname{ext}_\Omega w_\varepsilon$이고
   $$
   J(u_\varepsilon) = \langle \operatorname{res}_{\Omega_\varepsilon}h, w_\varepsilon \rangle
   $$
   이다. 따라서 $\varepsilon$에 $J(u_\varepsilon)$을 대응시키는 것은 위상미분의 정의의 (나)의 방식으로 구멍을 내는 것이다.
3. (범함수의 차)
   $$
   \begin{aligned}
   &J(u_\varepsilon) - J(u) \\
   &\quad = -a(u - P_\varepsilon u,\, q - P_\varepsilon q)
   \end{aligned}
   $$
   이다. 특히 $h = f$이면 $J(u_\varepsilon) - J(u) = -\lVert \mathsf{D}(u - u_\varepsilon) \rVert^2 \le 0$이고, $0 < \varepsilon_1 \le \varepsilon_2 \le \rho_0$일 때 $J(u_{\varepsilon_2}) \le J(u_{\varepsilon_1})$이다.
4. (구멍이 작아질 때) 모든 $v \in \mathbf{H}^1_0(\Omega)$에서 $\varepsilon \to 0^+$일 때 $\lVert \mathsf{D}(v - P_\varepsilon v) \rVert$는 $0$으로 수렴한다. 따라서 $J(u_\varepsilon)$은 $J(u)$로 수렴한다.
5. (하중의 부호) $f \ge 0$이면 $0 \le u_\varepsilon \le u$이다. $f \ge 0$이고 $h \ge 0$이면 $J(u_\varepsilon) \le J(u)$이다.
:::

:::english
**Setting.** Let $\Omega \subseteq \mathbb{R}^2$ be a bounded open set, $z \in \Omega$ and $C(z, \rho_0) \subseteq \Omega$ with $\rho_0 > 0$. Put $a(v, w) = \langle \mathsf{D}v, \mathsf{D}w \rangle$ on $\mathbf{H}^1_0(\Omega)$; this is an inner product which makes $\mathbf{H}^1_0(\Omega)$ a Hilbert space. For $f, h \in \mathbf{L}^2(\Omega)$ let $u$ and $q$ be the weak solutions of the Dirichlet problems for $-\operatorname{lap} u = f$ and $-\operatorname{lap} q = h$, and let $J(v) = \langle h, v \rangle$; then $q$ is the adjoint state. For $0 < \varepsilon \le \rho_0$ put $\Omega_\varepsilon = \Omega - C(z, \varepsilon)$ and $W_\varepsilon = \{v \in \mathbf{H}^1_0(\Omega) : \operatorname{res}_{B(z, \varepsilon)}v = 0\}$.

1. $W_\varepsilon = \operatorname{ext}_\Omega(\mathbf{H}^1_0(\Omega_\varepsilon))$ is a closed subspace of $\mathbf{H}^1_0(\Omega)$, and $W_{\varepsilon_2} \subseteq W_{\varepsilon_1}$ for $\varepsilon_1 \le \varepsilon_2$.

Let $P_\varepsilon$ be the energy projection onto $W_\varepsilon$ and $u_\varepsilon = P_\varepsilon u$, the **state with the hole**.

2. If $w_\varepsilon \in \mathbf{H}^1_0(\Omega_\varepsilon)$ is the weak solution of the Dirichlet problem for $-\operatorname{lap} w = \operatorname{res}_{\Omega_\varepsilon}f$ in $\Omega_\varepsilon$, then $u_\varepsilon = \operatorname{ext}_\Omega w_\varepsilon$ and $J(u_\varepsilon) = \langle \operatorname{res}_{\Omega_\varepsilon}h, w_\varepsilon \rangle$.
3. $J(u_\varepsilon) - J(u) = -a(u - P_\varepsilon u, q - P_\varepsilon q)$. If $h = f$, this is $-\lVert \mathsf{D}(u - u_\varepsilon) \rVert^2 \le 0$, and $J(u_{\varepsilon_2}) \le J(u_{\varepsilon_1})$ for $\varepsilon_1 \le \varepsilon_2$.
4. For every $v \in \mathbf{H}^1_0(\Omega)$, $\lVert \mathsf{D}(v - P_\varepsilon v) \rVert \to 0$ as $\varepsilon \to 0^+$. Hence $J(u_\varepsilon) \to J(u)$.
5. If $f \ge 0$, then $0 \le u_\varepsilon \le u$. If $f \ge 0$ and $h \ge 0$, then $J(u_\varepsilon) \le J(u)$.
:::

## 직관

테두리에 고정한 막에서 작은 원판을 도려내고, 도려낸 가장자리도 높이 $0$에 고정합니다. 이렇게 만든 모양을 원판 안에서 $0$으로 늘이면 원래 영역 위의 모양이 됩니다. 그러니 구멍이 있는 문제는 영역을 바꾼 문제이면서, 같은 영역에서 원판 위의 값이 $0$인 모양만 허락한 문제이기도 합니다.

영역이 $\varepsilon$마다 다르면 두 해를 빼기도 어렵습니다. 둘째 시각에서는 모든 해가 같은 공간 $\mathbf{H}^1_0(\Omega)$에 있고, 구멍을 내는 일은 부분공간 $W_\varepsilon$으로 사영하는 일이 됩니다. 범함수의 변화는 사영이 $u$와 $q$에서 없애는 부분끼리의 내적입니다. 그래서 이 단원의 나머지는 없어지는 부분 $u - P_\varepsilon u$가 어떤 모양이고 얼마나 큰지를 셈하는 데 쓰입니다.

## 증명

:::idea
(1)은 공 위에서 $0$인 원소에 관한 정리를 인용합니다. (2)와 (3)은 약한 문제를 닫힌 부분공간으로 좁히는 정리를 $W_\varepsilon$에 씁니다. (4)에서는 한 점을 지워도 공간이 작아지지 않는다는 것을 쓰고, (5)에서는 $u - u_\varepsilon$이 구멍 밖에서 만족하는 방정식에 비교 원리를 씁니다.
:::

:::hint
(4)에서 $v$를, $z$의 둘레에서 $0$인 시험함수로 어림하세요. 그런 시험함수는 $\varepsilon$이 작으면 $W_\varepsilon$의 원소입니다.
:::

:::hint
(5)에서 $\operatorname{res}_{\Omega_\varepsilon}u - w_\varepsilon$의 하중은 $0$입니다. 이 원소와 $\operatorname{res}_{\Omega_\varepsilon}u$의 차가 $\mathbf{H}^1_0(\Omega_\varepsilon)$에 드는 것을 보세요.
:::

:::proof
$a$는 내적이므로 대칭이고, 이 내적의 노름에 대하여 $|a(v, w)| \le \lVert \mathsf{D}v \rVert\,\lVert \mathsf{D}w \rVert$, $a(v, v) = \lVert \mathsf{D}v \rVert^2$이다. 따라서 [[weak-problem-on-a-closed-subspace|닫힌 부분공간으로 좁힌 약한 문제]]의 가정이 $H = \mathbf{H}^1_0(\Omega)$(내적 $a$)와 $c = C = 1$로 성립하고 에너지 노름은 $\lVert \mathsf{D}v \rVert$이다. 푸앵카레–프리드릭스 부등식의 (3)에 의해 이 노름과 $\mathbf{H}^1$의 노름은 서로의 상수배로 눌리므로 닫힌 부분공간은 두 노름에서 같고, $v$를 $\langle f, v \rangle$, $\langle h, v \rangle$로 보내는 범함수는 유계이다.

**1의 증명.** $C(z, \varepsilon) \subseteq C(z, \rho_0) \subseteq \Omega$이므로 [[zero-extension-and-zero-on-a-ball|영 연장과 공 위에서 0 인 원소]]의 (2)에 의해 $W_\varepsilon = \operatorname{ext}_\Omega(\mathbf{H}^1_0(\Omega_\varepsilon))$이고, 그 항목의 (1)의 (i)에 의해 닫힌 부분공간이다. $\varepsilon_1 \le \varepsilon_2$이고 $v \in W_{\varepsilon_2}$이면 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (5)에 의해 $\operatorname{res}_{B(z, \varepsilon_1)}v$는 $\operatorname{res}_{B(z, \varepsilon_2)}v = 0$을 제한한 것이므로 $0$이다.

**2의 증명.** $w \in W_\varepsilon$이라 하자. (1)에 의해 $w = \operatorname{ext}_\Omega\psi$인 $\psi \in \mathbf{H}^1_0(\Omega_\varepsilon)$이 있다. 영 연장은 약한 도함수와 순서를 바꿀 수 있고(영 연장과 공 위에서 0 인 원소의 (1)의 (i)) 내적을 보존하므로
$$
\begin{aligned}
a(w, \operatorname{ext}_\Omega w_\varepsilon) &= \langle \mathsf{D}\psi, \mathsf{D}w_\varepsilon \rangle \\
&= \langle \psi, \operatorname{res}_{\Omega_\varepsilon}f \rangle \\
&= \langle \operatorname{ext}_\Omega\psi, f \rangle \\
&= \langle w, f \rangle
\end{aligned}
$$
이다. 둘째 등식은 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 (1)이고, 셋째는 제한과 영 연장의 (2)의 (ii)이다. $\operatorname{ext}_\Omega w_\varepsilon \in W_\varepsilon$이므로 이것은 $W_\varepsilon$으로 좁힌 문제의 해이고, 닫힌 부분공간으로 좁힌 약한 문제의 (3)에 의해 $P_\varepsilon u$와 같다. $J(u_\varepsilon) = \langle h, \operatorname{ext}_\Omega w_\varepsilon \rangle = \langle \operatorname{res}_{\Omega_\varepsilon}h, w_\varepsilon \rangle$이다.

**3의 증명.** 등식은 닫힌 부분공간으로 좁힌 약한 문제의 (4)에서 $b = 0$, $m = J$, $d = 0$으로 둔 것이다. $h = f$이면 약한 해의 유일성에 의해 $q = u$이므로 오른쪽은 $-a(u - u_\varepsilon, u - u_\varepsilon)$이다. 마지막 부등식은 (1)의 $W_{\varepsilon_2} \subseteq W_{\varepsilon_1}$과 그 항목의 (5)에서 나온다.

**4의 증명.** $\eta > 0$이라 하자. [[logarithmic-cutoffs-at-a-point|한 점을 지우는 잘라내기]]의 (2)에 의해 $v = \operatorname{ext}_\Omega v_0$인 $v_0 \in \mathbf{H}^1_0(\Omega - \{z\})$가 있다. $\mathbf{H}^1_0$의 정의에 의해 $\lVert v_0 - J_{\Omega - \{z\}}\varphi \rVert_{\mathbf{H}^1} < \eta$인 $\varphi \in C_c^\infty(\Omega - \{z\})$가 있다. $\varphi$가 콤팩트 집합 $K \subseteq \Omega - \{z\}$ 밖에서 $0$이라 하고 $\varphi$를 $z$에서 $0$으로 늘인 함수를 $\widetilde{\varphi}$라 하면, [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (5)에 의해 $\widetilde{\varphi} \in C_c^\infty(\Omega)$이고, 제한과 영 연장의 (2)의 (i)에 의해 $\operatorname{ext}_\Omega(J_{\Omega - \{z\}}\varphi) = J_\Omega\widetilde{\varphi}$이다. 영 연장은 $\mathbf{H}^1$의 노름을 보존하므로
$$
\lVert \mathsf{D}(v - J_\Omega\widetilde{\varphi}) \rVert < \eta
$$
이다. $K$는 닫힌집합이고 $z \notin K$이므로 $B(z, \delta) \cap K = \emptyset$인 양수 $\delta \le \rho_0$이 있다. $0 < \varepsilon \le \delta$이면 $\widetilde{\varphi}$는 $B(z, \varepsilon)$에서 $0$이므로 $J_\Omega\widetilde{\varphi} \in W_\varepsilon$이고, 닫힌 부분공간으로 좁힌 약한 문제의 (2)의 (ii)에 의해
$$
\begin{aligned}
\lVert \mathsf{D}(v - P_\varepsilon v) \rVert &\le \lVert \mathsf{D}(v - J_\Omega\widetilde{\varphi}) \rVert \\
&< \eta
\end{aligned}
$$
이다. (3)과 $|a(v, w)| \le \lVert \mathsf{D}v \rVert\,\lVert \mathsf{D}w \rVert$에 의해 $|J(u_\varepsilon) - J(u)| \le \lVert \mathsf{D}(u - P_\varepsilon u) \rVert\,\lVert \mathsf{D}(q - P_\varepsilon q) \rVert$이므로 $J(u_\varepsilon)$은 $J(u)$로 수렴한다.

**5의 증명.** $f \ge 0$이면 $\operatorname{res}_{\Omega_\varepsilon}f \ge 0$이므로, [[weak-maximum-principle-for-weak-solutions|약한 해의 비교 원리]]의 (2)에 의해 $u \ge 0$이고 $w_\varepsilon \ge 0$이다. 따라서 $u_\varepsilon = \operatorname{ext}_\Omega w_\varepsilon \ge 0$이다(립시츠 함수와의 합성과 부호의 (4)의 (iv)).

$r = \operatorname{res}_{\Omega_\varepsilon}u - w_\varepsilon \in \mathbf{H}^1(\Omega_\varepsilon)$이라 하자. 디리클레 문제의 약한 해의 (5)의 (i)에 의해 $\operatorname{res}_{\Omega_\varepsilon}u$는 $\Omega_\varepsilon$에서 $-\operatorname{lap} u = \operatorname{res}_{\Omega_\varepsilon}f$를 약한 꼴로 만족하므로 $r$는 $-\operatorname{lap} r = 0$을 약한 꼴로 만족한다. $\operatorname{res}_{\Omega_\varepsilon}u \ge 0$이고 $r - \operatorname{res}_{\Omega_\varepsilon}u = -w_\varepsilon \in \mathbf{H}^1_0(\Omega_\varepsilon)$이므로 비교 원리의 (1)에 의해 $r^- \in \mathbf{H}^1_0(\Omega_\varepsilon)$이고 $r \ge 0$이다.

$\{x : \lVert x - z \rVert = \varepsilon\}$은 $\Omega$에서 뺄 수 있는 집합이다([[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (2)의 (ii)). $u - u_\varepsilon$을 $\Omega_\varepsilon$으로 제한한 것은 $r$이고 $B(z, \varepsilon)$으로 제한한 것은 $\operatorname{res}_{B(z, \varepsilon)}u$이므로, 제한과 영 연장의 (3)에 의해
$$
\begin{aligned}
u - u_\varepsilon &= \operatorname{ext}_\Omega r \\
&\quad + \operatorname{ext}_\Omega(\operatorname{res}_{B(z, \varepsilon)}u)
\end{aligned}
$$
이다. 두 항이 모두 $0$ 이상이므로 $u_\varepsilon \le u$이다. $h \ge 0$이기도 하면 $J(u) - J(u_\varepsilon) = \langle h, u - u_\varepsilon \rangle \ge 0$이다(립시츠 함수와의 합성과 부호의 (4)의 (ii)).
:::

## 예시와 반례

:::example[원판의 가운데 구멍]
$\Omega = B((0, 0), R)$, $z = (0, 0)$이고 $f = h = J_\Omega1$이면 $u$는 $\frac{R^2 - \lVert x \rVert^2}{4}$이 주는 원소입니다. 구멍이 있는 상태 $u_\varepsilon$은 구멍 밖에서 [[radial-dirichlet-hole|동심원 디리클레 구멍]]의 $u_\varepsilon$이고 구멍 안에서는 $0$입니다. 그 함수는 $\Omega_\varepsilon$에서 고전적 해이므로 [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 약한 해를 주기 때문입니다. 동심원 디리클레 구멍의 (2)가 이 경우의 $J(u_\varepsilon) - J(u)$입니다. $\varepsilon$이 작아지면 그 값은 음수인 채 $0$으로 가지만 아주 느립니다.
:::

:::counterexample[한 점에만 조건을 줄 수는 없다]
"$z$에서 $0$"이라는 조건만 주면 어떻게 될까요? $z$의 둘레에서 $0$인 시험함수들이 주는 원소의 집합을 생각하면, (4)의 증명에서 보았듯이 그 폐포는 $\mathbf{H}^1_0(\Omega)$ 전체입니다. 곧 이 공간에서 한 점의 조건은 아무것도 막지 못하고, 그렇게 좁힌 문제의 해는 여전히 $u$입니다. 막을 못 하나로 눌러 두는 그림은 이 모형에서 구멍의 반지름이 $0$인 경우를 나타내지 않습니다. 반지름이 양수인 구멍은 아무리 작아도 $u \notin W_\varepsilon$인 한 해를 바꿉니다.
:::

:::counterexample[두 하중의 부호가 다르면 커질 수 있다]
(5)의 가정 $h \ge 0$을 버리면 결론이 깨질 수 있습니다. $f = J_\Omega1$, $h = -f$이면 $J(u_\varepsilon) - J(u) = \lVert \mathsf{D}(u - u_\varepsilon) \rVert^2$입니다. $\Omega = B((0, 0), R)$이고 $z = (0, 0)$이면 $u$가 구멍 위에서 $0$이 아니므로 $u \ne u_\varepsilon$이고 이 수는 양수입니다.
:::

## 확인 질문

:::check[(3)에서 q − P_εq 대신 q를 써도 되는가?]
됩니다. $P_\varepsilon q \in W_\varepsilon$이고 $u - P_\varepsilon u$는 $W_\varepsilon$의 모든 원소와 $a$에 대하여 직교하므로 $a(u - P_\varepsilon u, P_\varepsilon q) = 0$입니다. 두 쪽을 모두 없어지는 부분으로 적은 꼴이 셈에는 더 좋습니다. 두 인자가 함께 작아지는 것이 보이기 때문입니다.
:::

:::check[f = 0이면 (3)은 무엇을 말하는가?]
$u = 0$이므로 $u_\varepsilon = 0$이고 양쪽이 모두 $0$입니다. 움직이지 않는 막에 구멍을 내고 고정해도 아무 일이 없습니다.
:::
