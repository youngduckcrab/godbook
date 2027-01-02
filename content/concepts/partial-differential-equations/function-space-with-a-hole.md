---
title: 구멍 바깥의 함수공간
title_en: The Function Space Outside a Hole
aliases: [구멍 난 영역의 에너지 공간, 바깥 경계에서만 0 인 원소, 공간 V_ε, energy space of a perforated domain, functions vanishing on the outer boundary]
kind: definition
field: partial-differential-equations
msc: ["46E35", "35A15"]
level: undergrad
summary: "작은 닫힌 원판을 뺀 영역 Ω_ε 에서, Ω 의 시험함수를 제한한 것들의 𝐇¹(Ω_ε) 에서의 폐포를 𝐕_ε 으로 정한다. 바깥 경계에서는 0 이고 구멍의 원에서는 아무 조건도 없는 원소들의 공간이다. 힐베르트 공간이고 𝐇¹₀(Ω) 의 원소의 제한과 𝐇¹₀(Ω_ε) 을 모두 포함하며, 𝐇¹₀(Ω_ε) 보다 크다."
requires: [open-set-in-metric-space, open-ball, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, weak-derivative, sobolev-space-h1, sobolev-space-h1-zero, interior-and-closure, hilbert-space, smooth-bump-functions, weak-derivatives-of-classical-functions, classical-and-weak-solutions, area-of-a-disc]
sources:
  - ref: felli-liverani-ognibene-neumann-small-holes
    loc: "2절, 정의 2.1 과 섭동된 문제 (2.3) (p.5)"
    checked: original
    note: "출처는 바깥 경계에도 노이만 조건을 주므로 𝐇¹(Ω_ε) 전체를 쓰고, 구멍은 일반의 립시츠 집합이다. 이 항목은 바깥 경계에서 0 인 경우의 공간을 시험함수의 폐포로 정하고 (2)–(4)를 직접 증명한다."
  - ref: sturm-topological-sensitivities
    loc: "5.1절, 식 (5.2)와 그다음 줄 (p.20)"
    checked: original
    note: "출처는 구멍 바깥의 𝐇¹ 가운데 바깥 경계에서만 0 인 함수의 공간을 쓴다. 구멍은 립시츠 경계를 가진 단순연결 영역이고, 바깥 경계의 조건은 자취로 적는다. 이 항목의 𝐕_ε 은 구멍이 원판인 경우의 같은 꼴의 공간을 시험함수의 폐포로 정한 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^2$의 유계 [[open-set-in-metric-space|열린집합]]이고 $z \in \Omega$이다. $B(z, r)$와 $C(z, r)$는 [[open-ball|열린 공과 닫힌 공]]이다. 양수 $\rho_0$과 $R$는 $C(z, \rho_0) \subseteq \Omega \subseteq B(z, R)$인 수이고 $0 < \varepsilon \le \frac{\rho_0}{2}$이다.
$$
\begin{aligned}
B_\varepsilon &= B(z, \varepsilon), \\
\Omega_\varepsilon &= \Omega - C(z, \varepsilon)
\end{aligned}
$$
으로 쓴다. $\Omega_\varepsilon$은 열린집합이고, $\rho_0 < R$이므로 $\frac{R}{\varepsilon} > 2$이다. $C_c^1(\Omega)$은 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $J_V$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $\mathsf{D}_jv$와 $\mathsf{D}v$는 [[weak-derivative|약한 도함수]], $\mathbf{H}^1(V)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\mathbf{H}^1_0(V)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 것이다. $V$가 $\varphi$의 정의역에 포함되는 열린집합일 때 $\varphi$를 $V$로 제한한 함수가 주는 원소도 $J_V\varphi$로 쓴다.

**공간 $\mathbf{V}_\varepsilon$.** $\varphi \in C_c^1(\Omega)$이면 $J_{\Omega_\varepsilon}\varphi \in \mathbf{H}^1(\Omega_\varepsilon)$이다. 이런 원소 전체의 집합의 $\mathbf{H}^1(\Omega_\varepsilon)$에서의 [[interior-and-closure|폐포]]를 $\mathbf{V}_\varepsilon$으로 쓴다. 시험함수 $\varphi$는 $\Omega$의 경계 가까이에서 $0$이지만 구멍의 원 $\{x : \lVert x - z \rVert = \varepsilon\}$에서는 어떤 값이든 가질 수 있다.

다음이 성립한다.

1. (힐베르트 공간) $\mathbf{V}_\varepsilon$은 $\mathbf{H}^1(\Omega_\varepsilon)$의 닫힌 부분공간이고, $\mathbf{H}^1(\Omega_\varepsilon)$의 내적으로 [[hilbert-space|힐베르트 공간]]이다.
2. (구멍이 없는 영역에서의 제한) $v \in \mathbf{H}^1_0(\Omega)$이면 $\operatorname{res}_{\Omega_\varepsilon}v \in \mathbf{V}_\varepsilon$이고, $\mathsf{D}_j(\operatorname{res}_{\Omega_\varepsilon}v) = \operatorname{res}_{\Omega_\varepsilon}(\mathsf{D}_jv)$이다.
3. (구멍 안에서는 정해지지 않은 함수) $0 < \varepsilon_1 < \varepsilon$이고
   $$
   w : \{x \in \Omega : \lVert x - z \rVert > \varepsilon_1\} \to \mathbb{R}
   $$
   가 연속미분가능하며, $\Omega$에 포함되는 어떤 콤팩트 집합 밖에서 $w = 0$이라 하자. 그러면 $\lVert x - z \rVert \ge \varepsilon$인 모든 $x \in \Omega$에서 $\varphi(x) = w(x)$인 $\varphi \in C_c^1(\Omega)$가 있다. 따라서 $J_{\Omega_\varepsilon}w \in \mathbf{V}_\varepsilon$이고 $\mathsf{D}_j(J_{\Omega_\varepsilon}w) = J_{\Omega_\varepsilon}(\partial_jw)$이다.
4. (원에서 조건이 없다) $\mathbf{H}^1_0(\Omega_\varepsilon) \subseteq \mathbf{V}_\varepsilon$이다. $\varphi \in C_c^1(\Omega)$가 $C(z, \varepsilon)$의 모든 점에서 $1$이면 $J_{\Omega_\varepsilon}\varphi$는 $\mathbf{V}_\varepsilon$의 원소이지만 $\mathbf{H}^1_0(\Omega_\varepsilon)$의 원소가 아니다. 이런 $\varphi$는 있다.
:::

:::english
Let $\Omega$ be a bounded open set in $\mathbb{R}^2$ and $z \in \Omega$. Open and closed balls are written $B(z, r)$ and $C(z, r)$. Let $\rho_0$ and $R$ be positive numbers with $C(z, \rho_0) \subseteq \Omega \subseteq B(z, R)$ and let $0 < \varepsilon \le \frac{\rho_0}{2}$. Write
$$
\begin{aligned}
B_\varepsilon &= B(z, \varepsilon), \\
\Omega_\varepsilon &= \Omega - C(z, \varepsilon).
\end{aligned}
$$
The set $\Omega_\varepsilon$ is open, and $\frac{R}{\varepsilon} > 2$ since $\rho_0 < R$. The notation $C_c^1(\Omega)$, $J_V$, $\operatorname{res}_V$, $\mathsf{D}_jv$, $\mathsf{D}v$, $\mathbf{H}^1(V)$ and $\mathbf{H}^1_0(V)$ is that of the entries on square-integrable functions on an open set, the $\mathbf{L}^2$ space of an open set, restriction and zero extension in $\mathbf{L}^2$, weak derivatives, the Sobolev space $\mathbf{H}^1(\Omega)$ and the space $\mathbf{H}^1_0(\Omega)$. If $V$ is an open set contained in the domain of $\varphi$, the element given by the restriction of $\varphi$ to $V$ is also written $J_V\varphi$.

**The space $\mathbf{V}_\varepsilon$.** If $\varphi \in C_c^1(\Omega)$, then $J_{\Omega_\varepsilon}\varphi \in \mathbf{H}^1(\Omega_\varepsilon)$. The closure in $\mathbf{H}^1(\Omega_\varepsilon)$ of the set of all these elements is written $\mathbf{V}_\varepsilon$. A test function $\varphi$ is $0$ near the boundary of $\Omega$, but on the circle $\{x : \lVert x - z \rVert = \varepsilon\}$ of the hole it may take any values.

The following hold.

1. (Hilbert space) $\mathbf{V}_\varepsilon$ is a closed subspace of $\mathbf{H}^1(\Omega_\varepsilon)$ and a Hilbert space with the inner product of $\mathbf{H}^1(\Omega_\varepsilon)$.
2. (Restriction from the domain without a hole) If $v \in \mathbf{H}^1_0(\Omega)$, then $\operatorname{res}_{\Omega_\varepsilon}v \in \mathbf{V}_\varepsilon$ and $\mathsf{D}_j(\operatorname{res}_{\Omega_\varepsilon}v) = \operatorname{res}_{\Omega_\varepsilon}(\mathsf{D}_jv)$.
3. (Functions not defined inside the hole) Let $0 < \varepsilon_1 < \varepsilon$, let
   $$
   w : \{x \in \Omega : \lVert x - z \rVert > \varepsilon_1\} \to \mathbb{R}
   $$
   be continuously differentiable, and let $w = 0$ outside some compact set contained in $\Omega$. Then there is $\varphi \in C_c^1(\Omega)$ with $\varphi(x) = w(x)$ for all $x \in \Omega$ with $\lVert x - z \rVert \ge \varepsilon$. Hence $J_{\Omega_\varepsilon}w \in \mathbf{V}_\varepsilon$ and $\mathsf{D}_j(J_{\Omega_\varepsilon}w) = J_{\Omega_\varepsilon}(\partial_jw)$.
4. (No condition on the circle) $\mathbf{H}^1_0(\Omega_\varepsilon) \subseteq \mathbf{V}_\varepsilon$. If $\varphi \in C_c^1(\Omega)$ is $1$ at all points of $C(z, \varepsilon)$, then $J_{\Omega_\varepsilon}\varphi$ is an element of $\mathbf{V}_\varepsilon$ but not of $\mathbf{H}^1_0(\Omega_\varepsilon)$. Such $\varphi$ exist.
:::

## 직관

둘레를 틀에 붙인 막의 안쪽에 둥근 구멍을 오려 냈다고 합시다. 막의 바깥 둘레는 높이 $0$에 묶여 있지만, 구멍의 가장자리는 어디에도 묶여 있지 않아서 마음대로 오르내립니다. $\mathbf{V}_\varepsilon$은 이런 막의 모양을 모은 공간입니다. 구멍의 가장자리까지 높이 $0$에 묶으면 더 작은 공간 $\mathbf{H}^1_0(\Omega_\varepsilon)$이 됩니다.

원에서 조건을 적지 않았다는 것이 이 공간의 요점입니다. 묶지 않은 가장자리에서는 방정식을 푸는 과정에서 조건이 저절로 생기고, 그것이 노이만 조건입니다.

(2)와 (3)은 이 공간의 원소를 만드는 두 방법입니다. 구멍이 없는 막의 모양을 가져와 구멍만큼 잊어버리거나, 구멍의 중심에서 발산하는 함수처럼 구멍 밖에서만 뜻이 있는 함수를 씁니다.

## 증명

:::idea
𝐇¹₀(Ω) 의 원소는 시험함수의 극한이고 제한은 연속이다. 구멍 안에서 정해지지 않은 함수는 구멍 안에서 $0$이 되도록 잘라 내어 시험함수로 바꾼다.
:::

:::hint
(4)에서는 $\varphi(x)(x - z)$의 발산을 적분하여라. $\mathbf{H}^1_0(\Omega_\varepsilon)$의 원소에서는 그 적분에 해당하는 수가 $0$이다.
:::

:::proof
$\varphi \in C_c^1(\Omega)$이면 공간 𝐇¹₀(Ω) 의 (1)의 (i)에 의해 $J_\Omega\varphi \in \mathbf{H}^1_0(\Omega)$이다. 𝐋² 에서의 제한과 영 연장의 (1)에 의해 $J_{\Omega_\varepsilon}\varphi = \operatorname{res}_{\Omega_\varepsilon}(J_\Omega\varphi)$이고, 소볼레프 공간 𝐇¹(Ω) 의 (2)의 (i)에 의해 이것은 $\mathbf{H}^1(\Omega_\varepsilon)$의 원소이다.

**(1).** $\varphi$가 $C_c^1(\Omega)$를 움직일 때 $J_{\Omega_\varepsilon}\varphi$ 전체는 부분공간이고, 부분공간의 폐포는 닫힌 부분공간이다. $\mathbf{H}^1(\Omega_\varepsilon)$은 힐베르트 공간이므로(소볼레프 공간 𝐇¹(Ω) 의 (1)) 그 닫힌 부분공간도 힐베르트 공간이다.

**(2).** $\eta > 0$이라 하자. 공간 𝐇¹₀(Ω) 의 (1)의 (i)에 의해 $\lVert v - J_\Omega\varphi \rVert_{\mathbf{H}^1} < \eta$인 $\varphi \in C_c^1(\Omega)$가 있다. 제한은 $\mathbf{H}^1$의 노름을 키우지 않으므로 $\operatorname{res}_{\Omega_\varepsilon}v$와 $J_{\Omega_\varepsilon}\varphi$의 거리도 $\eta$보다 작다. 둘째 말은 약한 도함수의 (5)의 (i)이다.

**(3).** $\varepsilon_2 = \frac{1}{2}(\varepsilon_1 + \varepsilon)$으로 두고 $\psi$를 $C(z, \varepsilon_2)$와 $B(z, \varepsilon)$의 [[smooth-bump-functions|범프 함수]]라 하자. $\varphi$를 $\lVert x - z \rVert > \varepsilon_1$인 $\Omega$의 점에서 $(1 - \psi)w$, 그 밖의 $\Omega$의 점에서 $0$으로 정한다. $\varphi$는 열린집합 $B(z, \varepsilon_2)$에서 $0$이고 $\{x \in \Omega : \lVert x - z \rVert > \varepsilon_1\}$에서 연속미분가능하다. 두 열린집합의 합집합은 $\Omega$이므로 $\varphi$는 $\Omega$에서 연속미분가능하다. $w$가 콤팩트 집합 밖에서 $0$이므로 $\varphi \in C_c^1(\Omega)$이다. $\lVert x - z \rVert \ge \varepsilon$이면 $\psi(x) = 0$이므로 $\varphi(x) = w(x)$이다. 그러므로 $J_{\Omega_\varepsilon}w = J_{\Omega_\varepsilon}\varphi$이고, [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)에 의해 $\mathsf{D}_j(J_{\Omega_\varepsilon}w) = J_{\Omega_\varepsilon}(\partial_jw)$이다.

**(4).** $\varphi_1 \in C_c^1(\Omega_\varepsilon)$을 $C(z, \varepsilon)$에서 $0$으로 늘이면 $C_c^1(\Omega)$의 원소이다. 그러므로 $J_{\Omega_\varepsilon}\varphi_1 \in \mathbf{V}_\varepsilon$이고, $\mathbf{V}_\varepsilon$은 닫혀 있으므로 $\mathbf{H}^1_0(\Omega_\varepsilon) \subseteq \mathbf{V}_\varepsilon$이다.

$v \in \mathbf{H}^1(\Omega_\varepsilon)$에 대하여
$$
\begin{aligned}
T(v) = {}&2\langle v, J_{\Omega_\varepsilon}1 \rangle \\
&+ \langle \mathsf{D}_1v, J_{\Omega_\varepsilon}(x_1 - z_1) \rangle \\
&+ \langle \mathsf{D}_2v, J_{\Omega_\varepsilon}(x_2 - z_2) \rangle
\end{aligned}
$$
로 둔다. 여기서 $x_j - z_j$는 점 $x$에서 그 값을 갖는 함수이고, $\Omega_\varepsilon$이 유계이므로 $T$는 뜻이 있고 연속이다. $\varphi_1 \in C_c^1(\Omega_\varepsilon)$이면 [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (4)를 벡터장 $x - z$에 써서 $T(J_{\Omega_\varepsilon}\varphi_1) = 0$을 얻는다. 연속이므로 $\mathbf{H}^1_0(\Omega_\varepsilon)$의 모든 원소에서 $T = 0$이다.

이제 $\varphi \in C_c^1(\Omega)$가 $C(z, \varepsilon)$에서 $1$이라 하자. 같은 등식을 $\Omega$에서 쓰면 $2\varphi + \langle \operatorname{grad} \varphi, x - z \rangle$의 $\Omega$ 위의 적분은 $0$이다. $B_\varepsilon$에서 $\varphi$는 상수이므로 이 함수는 $2$이고, 원 위의 적분은 $0$이다. [[area-of-a-disc|원판의 넓이]]를 쓰면
$$
\begin{aligned}
T(J_{\Omega_\varepsilon}\varphi) &= 0 - \int_{C(z,\varepsilon)} 2 \\
&= -2\pi\varepsilon^2 \ne 0
\end{aligned}
$$
이므로 $J_{\Omega_\varepsilon}\varphi \notin \mathbf{H}^1_0(\Omega_\varepsilon)$이다. $C(z, \varepsilon)$과 $B(z, \rho_0)$의 범프 함수를 $\Omega$로 제한한 것이 이런 $\varphi$이다.
:::

## 예시와 반례

:::example[구멍의 중심에서 발산하는 함수]
$\chi$를 $C(z, \frac{\rho_0}{2})$와 $B(z, \rho_0)$의 범프 함수라 하고, $x \ne z$에서
$$
w(x) = \chi(x)\ln\lVert x - z \rVert
$$
로 둡니다. $w$는 $z$로 다가가면 한없이 작아지므로 $z$를 포함하는 열린집합의 연속함수로 늘일 수 없습니다. 그래도 (3)에 의해 모든 $0 < \varepsilon \le \frac{\rho_0}{2}$에서 $J_{\Omega_\varepsilon}w \in \mathbf{V}_\varepsilon$입니다.
:::

:::counterexample[$\mathbf{V}_\varepsilon$의 원소를 구멍에서 $0$으로 늘이기]
$\mathbf{H}^1_0(\Omega_\varepsilon)$의 원소는 구멍에서 $0$으로 늘여도 $\mathbf{H}^1_0(\Omega)$의 원소입니다. $\mathbf{V}_\varepsilon$의 원소에서는 그렇지 않습니다. $\eta$가 $C(z, \varepsilon)$과 $B(z, \rho_0)$의 범프 함수이고 $W = \operatorname{ext}_\Omega(J_{\Omega_\varepsilon}\eta)$가 $\mathbf{H}^1(\Omega)$에 든다고 해 봅시다. 시험함수 $\eta(x)(x_j - z_j)$로 약한 도함수의 정의를 쓰고 $j = 1, 2$를 더하면
$$
\int_{\Omega_\varepsilon} \operatorname{div}\bigl(\eta^2(x - z)\bigr) = 0
$$
이어야 합니다. $\mathsf{D}_jW$가 $\Omega_\varepsilon$에서 $\partial_j\eta$이고 $B_\varepsilon$에서 $0$이기 때문입니다. 그런데 $\eta^2$도 $C(z, \varepsilon)$에서 $1$이므로 (4)의 증명의 셈에 의해 왼쪽은 $-2\pi\varepsilon^2$입니다. 원에서 값이 $1$에서 $0$으로 뛰는 것이 걸림돌입니다.
:::

## 확인 질문

:::check[$v \in \mathbf{H}^1_0(\Omega)$가 $B_\varepsilon$에서 어떤 값을 갖는지 바꾸면 $\operatorname{res}_{\Omega_\varepsilon}v$가 달라지는가?]
달라지지 않습니다. $\operatorname{res}_{\Omega_\varepsilon}v$는 $\Omega_\varepsilon$에서의 $v$만 봅니다. 그래서 서로 다른 $v$가 $\mathbf{V}_\varepsilon$의 같은 원소를 줄 수 있습니다.
:::

:::check[(3)에서 $\varepsilon_1 < \varepsilon$이라는 여유는 어디에 쓰였는가?]
$w$를 구멍 안에서 $0$으로 서서히 줄이는 데 썼습니다. 그 여유 덕분에 원 위와 그 바깥에서 $w$를 조금도 바꾸지 않고 시험함수를 얻습니다.
:::
