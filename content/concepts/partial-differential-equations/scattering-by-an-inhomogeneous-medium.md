---
title: 고르지 않은 매질에 의한 산란
title_en: Scattering by an Inhomogeneous Medium
aliases: [매질 산란 문제의 존재와 유일성, 변하는 굴절률에 의한 산란, scattering by an inhomogeneous medium, medium scattering problem, compactly supported unique continuation]
kind: theorem
field: partial-differential-equations
msc: ["35P25", "35A02", "76Q05"]
level: grad
summary: 굴절률이 유계이고 먼 곳에서 1 이며 에너지를 만들지 않으면, 모든 파수에서 산란 문제의 해가 정확히 하나라는 것을 증명한다. 콤팩트 집합 밖에서 0 인 해는 어디서나 0 이라는 보조정리를 지수함수를 곱한 적분의 부등식으로 얻어 쓴다.
requires: [scattering-amplitude-and-cross-sections, scattering-by-a-penetrable-sphere, lippmann-schwinger-equation-for-acoustic-scattering, outgoing-volume-potential, rellich-lemma-for-the-helmholtz-equation, sobolev-spaces-on-rn-by-fourier, complex-l2-and-sobolev-spaces, mollification-in-l2, poincare-friedrichs-inequality, riesz-theory-of-compact-operators, separable-normed-space, stone-weierstrass-theorem, space-of-bounded-functions-is-banach, dirichlet-eigenvalues-of-a-bounded-open-set, helmholtz-equation-in-a-ball]
proof: full
sources:
  - ref: hyvonen-schatzle-inverse-born-scattering
    loc: "2절 p.3"
    checked: original
    note: "평면에서 대비가 유계이고 콤팩트 집합 밖에서 0 이며 −1 보다 큰 실숫값일 때 약한 해가 하나뿐이라는 것을 증명 없이 다른 책을 들어 말한다. (2)는 공간의 경우이고 실수부의 부호를 가정하지 않는다. 증명은 이 사이트에서 썼다."
  - ref: ortiz-saavedra-londono-cartesian-pml
    loc: "3.2절 명제 3.3 pp.13–14"
    checked: original
    note: "평면에서 계수가 실숫값인 산란 문제의 존재와 유일성을, 유일성을 먼저 보이고 콤팩트 작용소의 이론으로 존재를 얻는 순서로 증명한다. 먼 곳에서 0 인 해를 안으로 잇는 데에는 유일한 연속성의 정리를 인용한다. 여기서는 그 자리에 (1)을 증명하여 쓴다."
  - ref: moiola-spence-acoustic-transmission
    loc: "2.2절 정의 2.4 p.5, 보조정리 2.2 p.6"
    checked: original
    note: "매질이 물체 안에서 상수인 투과 문제에서, 산란파의 방정식을 들어온 파동이 원천인 꼴로 고쳐 적고 해가 하나뿐이라는 것을 적는다. 밀도에 해당하는 계수가 안팎에서 같으면 이 항목의 조각마다 상수인 매질의 경우이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인을 거쳤다. 증명의 부호와 상수, 예시의 값을 다시 계산했다."
updated: 2027-01-02
added: 2027-01-02
---

:::statement
(1)에서 $n$은 자연수이고, (2)–(5)에서 공간의 차원은 $3$이다. $\mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$와 유계 함수를 곱하는 $\mathsf{M}_V$는 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]], $\mathbf{H}^2(\mathbb{R}^n; \mathbb{C})$와 $\operatorname{lap} w$는 [[sobolev-spaces-on-rn-by-fourier|푸리에 변환으로 보는 ℝⁿ 의 소볼레프 공간]]의 (2)의 것이다. $k > 0$이고 매질 $q$, 전체 파동, $\mathsf{p}_d$, 단면적은 [[scattering-amplitude-and-cross-sections|산란 진폭과 산란 단면적]]의 것이다. 그 항목의 $R_*$을 $R$로, $m = q - 1$, $\overline{Q} = C(0, R)$로 쓴다. 다음이 성립한다.

1. (**콤팩트 집합 밖에서 $0$인 해**) $V : \mathbb{R}^n \to \mathbb{C}$가 유계이고 상자마다 적분가능하다고 하자. $w \in \mathbf{H}^2(\mathbb{R}^n; \mathbb{C})$가 어떤 콤팩트 집합 밖에서 $0$이고
   $$
   \operatorname{lap} w = \mathsf{M}_Vw
   $$
   이면 $w = 0$이다.
2. (**존재와 유일성**) 모든 $k > 0$과 $\mathbb{R}^3$ 전체의 모든 해 $u^i$에 대하여 전체 파동 $u$가 정확히 하나 있다. $k$와 $q$, $R$로 정해지는 $C$가 있어 $\mathbb{R}^3$에서
   $$
   |u - u^i| \le C\max_{\overline{Q}}|u^i|
   $$
   이다. $\operatorname{Im}q \ge 0$ 말고는 $q$의 값에 대한 가정이 없다. $\operatorname{Re}q$가 음수인 곳이 있어도 되고, $k$가 커도 된다.
3. (**흡수**) $u^i = \mathsf{p}_d$이면
   $$
   \Sigma_{\mathrm{abs}}(d) = k\int_{B(0, R)}\operatorname{Im}m\,|u|^2
   $$
   이고, $m$이 실숫값이면 $0$이다.
4. (**공명이 없다**) $q_1 > 0$이고 $r < R$에서 $q = q_1$, $r \ge R$에서 $q = 1$이라 하자. $k^2q_1$이 $B(0, R)$의 [[dirichlet-eigenvalues-of-a-bounded-open-set|디리클레 고윳값]]이면, $B(0, R)$에서 $\operatorname{lap} v + k^2q_1v = 0$이고 구면에서 $0$인 $v \ne 0$이 있다. 그때에도 산란 문제의 전체 파동은 $u^i$마다 정확히 하나이다.
5. (**고른 공**) (4)의 $q$와 $u^i = \mathsf{p}_d$에서 전체 파동은, $a = R$, $\rho_1 = \rho_0$, $k_1 = k\sqrt{q_1}$일 때의 [[scattering-by-a-penetrable-sphere|소리가 지나가는 공에 의한 산란]]의 해이다.
:::

:::english
In (1) $n$ is a natural number; in (2)–(5) the space dimension is $3$. Let $\mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$ and the multiplication $\mathsf{M}_V$ by a bounded function be as in the item on complex-valued Lebesgue and Sobolev spaces, and $\mathbf{H}^2(\mathbb{R}^n; \mathbb{C})$ and $\operatorname{lap} w$ as in (2) of the item on Sobolev spaces on $\mathbb{R}^n$ by the Fourier transform. Let $k > 0$, and let the medium $q$, total waves, $\mathsf{p}_d$ and the cross sections be those of the item on the scattering amplitude and cross sections. Write $R$ for the $R_*$ of that item, $m = q - 1$ and $\overline{Q} = C(0, R)$. The following hold.

1. (**Solutions that vanish outside a compact set**) Let $V : \mathbb{R}^n \to \mathbb{C}$ be bounded and integrable on every box. If $w \in \mathbf{H}^2(\mathbb{R}^n; \mathbb{C})$ vanishes outside some compact set and
   $$
   \operatorname{lap} w = \mathsf{M}_Vw ,
   $$
   then $w = 0$.
2. (**Existence and uniqueness**) For every $k > 0$ and every solution $u^i$ in all of $\mathbb{R}^3$ there is exactly one total wave $u$. There is a $C$ determined by $k$, $q$ and $R$ such that in $\mathbb{R}^3$
   $$
   |u - u^i| \le C\max_{\overline{Q}}|u^i| .
   $$
   Apart from $\operatorname{Im}q \ge 0$ nothing is assumed about the values of $q$: $\operatorname{Re}q$ may be negative in places, and $k$ may be large.
3. (**Absorption**) For $u^i = \mathsf{p}_d$
   $$
   \Sigma_{\mathrm{abs}}(d) = k\int_{B(0, R)}\operatorname{Im}m\,|u|^2 ,
   $$
   which is $0$ if $m$ is real-valued.
4. (**No resonance**) Let $q_1 > 0$, $q = q_1$ for $r < R$ and $q = 1$ for $r \ge R$. If $k^2q_1$ is a Dirichlet eigenvalue of $B(0, R)$, there is a $v \ne 0$ with $\operatorname{lap} v + k^2q_1v = 0$ in $B(0, R)$ that vanishes on the sphere. Even then the scattering problem has exactly one total wave for each $u^i$.
5. (**A homogeneous ball**) For the $q$ of (4) and $u^i = \mathsf{p}_d$ the total wave is the solution of the item on scattering by a penetrable sphere with $a = R$, $\rho_1 = \rho_0$ and $k_1 = k\sqrt{q_1}$.
:::

## 직관

대비가 작으면 튀는 일을 되풀이해 더하는 급수로 답을 얻습니다. 대비가 크거나 파장이 짧으면 급수가 발산할 수 있는데, 그때에도 답이 있을까요? 상자 안에 갇힌 소리라면 공명하는 진동수에서 답이 없거나 여럿입니다. 고르지 않은 매질에서도 그런 일이 생기지 않을까 걱정하게 됩니다.

(2)는 그런 일이 없다고 말합니다. 까닭은 에너지입니다. 들어오는 파동이 없는데 혼자 떨고 있는 파동이 있다고 해 봅시다. 매질은 에너지를 만들지 않으므로 먼 곳으로 나가는 에너지가 없습니다. 나가는 에너지가 없는 파동은 매질 밖에서 $0$입니다. 그러면 파동이 매질 안에만 갇혀 있어야 합니다. 벽이 없는데 가두어 둘 수 있을까요?

그럴 수 없다는 것이 (1)입니다. 어떤 방향으로 가파르게 커지는 지수함수 $e^{tx_1}$을 곱해 봅시다. 콤팩트 집합 밖에서 $0$인 함수는 $t$가 클수록, 곱한 뒤의 라플라시안이 본래의 크기보다 훨씬 커집니다. 그런데 방정식은 라플라시안이 함수의 크기의 상수배를 넘지 못한다고 말합니다. $t$를 키우면 두 말이 함께 참일 수 없습니다.

이 보조정리는 어느 작은 공에서만 $0$인 해가 어디서나 $0$이라는 더 센 정리를 주지 않습니다. 콤팩트 집합 밖 전체에서 $0$이라는 가정이 있어 짧은 증명으로 충분합니다.

## 증명

:::idea
(1)은 $e^{tx_1}$을 곱한 라플라시안의 적분을 부분적분하여 $t$에 비례하는 아래 한계를 얻는 것이다. (2)는 리프만–슈윙거 방정식의 작용소가 콤팩트이므로 단사이기만 하면 가역이라는 것과, 단사라는 것을 에너지와 렐리히 보조정리와 (1)로 보이는 것이다.
:::

:::hint[1]
$v = e^{tx_1}\varphi$이면 $e^{tx_1}\operatorname{lap}\varphi = (\operatorname{lap} v + t^2v) - 2t\partial_1v$이다. 두 부분의 내적의 실수부를 구한다.
:::

:::hint[2]
$v = k^2\operatorname{VP}_k(mv)$인 $v$의 유량은 $-k^2\int\operatorname{Im}m\,|v|^2$이다.
:::

:::proof
**1의 증명.** $|V| \le M$이라 하고, $w$가 콤팩트 집합 $K$ 밖에서 $0$이라 하자. 노름은 $\mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$의 것이다.

(부등식) $\alpha \in \mathbb{R}$, $\ell > 0$이고 $\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$가 띠 $\{x : \alpha < x_1 < \alpha + \ell\}$에 포함되는 콤팩트 집합 밖에서 $0$이면, 모든 $t > 0$에서
$$
\frac{2\pi t}{\ell}\lVert e^{tx_1}\varphi \rVert \le \lVert e^{tx_1}\operatorname{lap}\varphi \rVert \quad (*)
$$
임을 보이자. $v = e^{tx_1}\varphi$로 두면 $\varphi = e^{-tx_1}v$에서
$$
\begin{aligned}
&e^{tx_1}\operatorname{lap}\varphi = X - 2t\,\partial_1v, \\
&X = \operatorname{lap} v + t^2v
\end{aligned}
$$
이다. $v$는 콤팩트 집합 밖에서 $0$이므로 부분적분하면
$$
\begin{aligned}
&\operatorname{Re}\langle v, \partial_1v \rangle = \frac12\int\partial_1|v|^2 = 0, \\
&\operatorname{Re}\langle \operatorname{lap} v, \partial_1v \rangle \\
&\ = -\frac12\sum_{j=1}^{n}\int\partial_1|\partial_jv|^2 = 0
\end{aligned}
$$
이다. 따라서 $\operatorname{Re}\langle X, \partial_1v \rangle = 0$이고
$$
\begin{aligned}
&\lVert e^{tx_1}\operatorname{lap}\varphi \rVert^2 \\
&\quad = \lVert X \rVert^2 + 4t^2\lVert \partial_1v \rVert^2 \\
&\quad \ge 4t^2\lVert \partial_1v \rVert^2
\end{aligned}
$$
이다. [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (1)을 띠와 $v$의 실수부, 허수부에 쓰면 $\lVert v \rVert \le \frac{\ell}{\pi}\lVert \partial_1v \rVert$이므로 $(*)$가 나온다.

($w$로 옮기기) $K$와 그 거리 $1$ 이내의 점이 모두 드는 띠를 잡고 너비를 $\ell$이라 하자. $0 < \varepsilon < 1$에서 $w$의 실수부와 허수부를 [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]로 매끄럽게 한 것을 $w^{[\varepsilon]}$이라 하면, 이것은 $C_c^\infty(\mathbb{R}^n; \mathbb{C})$에 들고 그 띠의 한 콤팩트 집합 밖에서 $0$이다. 그 핵을 $\varrho_\varepsilon$이라 하면
$$
\begin{aligned}
&\operatorname{lap} w^{[\varepsilon]}(x) \\
&\ = \langle w, J(\operatorname{lap}\psi) \rangle = \langle \operatorname{lap} w, J\psi \rangle \\
&\ = (\operatorname{lap} w)^{[\varepsilon]}(x)
\end{aligned}
$$
이다. 여기서 $\psi(y) = \varrho_\varepsilon(x - y)$이고, 둘째 등호는 푸리에 변환으로 보는 소볼레프 공간의 (2)의 (iii)이다. $\varepsilon \to 0$일 때 $w^{[\varepsilon]} \to w$, $\operatorname{lap} w^{[\varepsilon]} \to \operatorname{lap} w$가 $\mathbf{L}^2$에서 성립하고(𝐋² 의 원소를 매끄럽게 하기의 (2)), 이 함수들이 모두 $0$인 곳의 여집합에서 $e^{tx_1}$은 유계이다. $(*)$를 $w^{[\varepsilon]}$에 쓰고 극한을 잡으면
$$
\begin{aligned}
&\frac{2\pi t}{\ell}\lVert e^{tx_1}w \rVert \le \lVert e^{tx_1}\operatorname{lap} w \rVert \\
&\quad = \lVert e^{tx_1}\mathsf{M}_Vw \rVert \le M\lVert e^{tx_1}w \rVert
\end{aligned}
$$
이다. $t > \frac{M\ell}{2\pi}$로 잡으면 $e^{tx_1}w = 0$이고 $w = 0$이다.

**2의 증명.** $X = C(\overline{Q}, \mathbb{C})$에 최대 노름을 준다. 바나흐 공간이고([[space-of-bounded-functions-is-banach|유계 함수의 공간은 바나흐 공간이다]]), 좌표의 다항식들이 조밀하므로([[stone-weierstrass-theorem|스톤–바이어슈트라스 정리]]의 (6)의 (i)) 가분이다([[separable-normed-space|가분 거리공간과 가분 노름공간]]의 (7)). $Kg$를 $k^2\operatorname{VP}_k(mg)$의 $\overline{Q}$로의 제한이라 하면 $K : X \to X$는 콤팩트 작용소이다([[outgoing-volume-potential|나가는 부피 퍼텐셜]]의 (3)의 (ii)).

($i_X - K$는 단사이다) $v \in X$이고 $v = Kv$라 하자. $v$를 $\mathbb{R}^3$에서 $v = k^2\operatorname{VP}_k(mv)$로 늘린다. [[lippmann-schwinger-equation-for-acoustic-scattering|리프만–슈윙거 방정식]]의 (1)에 의해 $v$는 $u^i = 0$에 대한 전체 파동이다. 나가는 부피 퍼텐셜의 (1)의 (iv)에서 $r > R$이면
$$
\begin{aligned}
&\int_{\lVert x \rVert = r}\operatorname{Im}(\overline{v}\,\partial_rv)\,d\sigma \\
&\quad = -k^2\int_{B(0, R)}\operatorname{Im}m\,|v|^2 \le 0
\end{aligned}
$$
이다. $v$는 $r > R$에서 방사하는 해이므로 [[rellich-lemma-for-the-helmholtz-equation|렐리히 보조정리]]의 (2)에 의해 $r > R$에서 $v = 0$이다. 그러므로 $v$는 $\overline{Q}$ 밖에서 $0$인 연속함수이고 $\mathbf{L}^2(\mathbb{R}^3; \mathbb{C})$의 원소 $w$를 준다. $\varphi \in C_c^\infty(\mathbb{R}^3; \mathbb{C})$이면 전체 파동의 식에 $\overline{\varphi}$를 넣고 부분적분하여
$$
\begin{aligned}
&\langle w, J\operatorname{lap}\varphi \rangle \\
&\quad = -\int\operatorname{grad} v \cdot \operatorname{grad}\overline{\varphi} \\
&\quad = -k^2\int qv\overline{\varphi}
\end{aligned}
$$
를 얻는다. 소볼레프 공간의 (2)의 (iii)에 의해 $w \in \mathbf{H}^2$이고 $\operatorname{lap} w = \mathsf{M}_Vw$, $V = -k^2q$이다. (1)에 의해 $w = 0$이고 $v = 0$이다.

(존재) [[riesz-theory-of-compact-operators|콤팩트 작용소의 리스 이론]]의 (5)와 (7)에 의해 $i_X - K$는 가역이다. 그러므로 리프만–슈윙거 방정식 $u - Ku = u^i|_{\overline{Q}}$의 해가 정확히 하나이고, 그 항목의 (1)에 의해 전체 파동도 그렇다. $|m| \le M$이라 하면 나가는 부피 퍼텐셜의 (3)의 (i)에 의해 $\mathbb{R}^3$에서
$$
\begin{aligned}
&|u - u^i| \le \frac{k^2R^2M}{2}\max_{\overline{Q}}|u| \\
&\ \le \frac{k^2R^2M}{2} \\
&\quad \cdot \lVert (i_X - K)^{-1} \rVert_{\mathrm{op}}\max_{\overline{Q}}|u^i|
\end{aligned}
$$
이다.

**3의 증명.** 산란 진폭과 산란 단면적의 (1)의 (i)이고 $\operatorname{Im}q = \operatorname{Im}m$이다.

**4의 증명.** [[helmholtz-equation-in-a-ball|공에서의 헬름홀츠 방정식]]의 (1)이 $v$를 준다. 전체 파동이 하나라는 것은 (2)이다.

**5의 증명.** 산란 진폭과 산란 단면적의 (6)에 의해 그 해는 전체 파동이고, (2)에 의해 하나뿐이다.
:::

## 예시와 반례

:::example[공명하는 진동수에서도 해는 하나이다]
$R = 1$, $k = 1$, $q_1 = \pi^2$이라 합시다. 공 안의 파수는 $\pi$이고 $\pi^2$은 단위공의 가장 작은 디리클레 고윳값입니다. 구면에서 $0$인 벽이 있으면 $\frac{\sin(\pi r)}{r}$가 들어오는 파동 없이도 떨 수 있습니다. 벽이 없으면 그럴 수 없습니다. 이 함수를 밖에서 $0$으로 이으면 $r = 1$에서 기울기가 끊어져 전체 파동의 식을 만족하지 않습니다. 이때 $\frac{k^2R^2M}{2} = \frac{\pi^2 - 1}{2}$이고 이것은 $1$보다 크므로, 대비가 작을 때의 급수의 정리는 쓸 수 없습니다.
:::

:::example[굴절률이 음수인 층]
(2)는 어떤 껍질에서 $q = -5$여도 성립합니다. 그런 곳에서 방정식은 $\operatorname{lap} u = 5k^2u$이고 해가 지수함수처럼 커지거나 줄어듭니다. 에너지를 만들지 않으므로 증명은 바뀌지 않습니다.
:::

:::counterexample[에너지를 만드는 매질]
$\operatorname{Im}q \ge 0$을 빼면 증명이 멈춥니다. $\operatorname{Im}m < 0$인 곳이 있으면 혼자 떠는 파동이 먼 곳으로 에너지를 내보낼 수 있어서, 매질 밖에서 $0$이라는 결론이 나오지 않습니다. 소리를 키우는 장치가 들어 있는 방에서 아무도 말하지 않는데 울리는 소리가 나는 일이 이것에 해당합니다.
:::

:::counterexample[콤팩트 집합 밖에서 0 이라는 가정을 뺄 수 없다]
(1)에서 그 가정을 빼면 결론이 거짓입니다. $n = 1$이고 $w(x) = \frac{1}{1 + x^2}$이면 $w$는 $\mathbf{H}^2(\mathbb{R}; \mathbb{C})$에 들고 $w'' = Vw$인 $V(x) = \frac{6x^2 - 2}{(1 + x^2)^2}$는 유계이지만 $w \ne 0$입니다.
:::

## 확인 질문

:::check[증명에서 t 를 크게 잡을 수 있는 까닭은 무엇인가요?]
$e^{tx_1}$을 곱한 적분이 유한해야 하기 때문에 $w$가 콤팩트 집합 밖에서 $0$이라는 가정을 씁니다. 그러면 모든 $t$에서 부등식이 성립하고, $M$과 $\ell$은 $t$와 상관없는 수이므로 $t$만 키울 수 있습니다.
:::

:::check[q 가 실숫값이면 산란파는 모든 에너지를 그대로 내보내나요?]
그렇습니다. (3)에서 $\Sigma_{\mathrm{abs}} = 0$이므로 $S_r$($r > R$)로 들어간 에너지와 나온 에너지가 같습니다. 방향만 바뀝니다.
:::
