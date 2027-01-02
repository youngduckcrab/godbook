---
title: 산란 진폭과 산란 단면적
title_en: Scattering Amplitude and Cross Sections
aliases: [산란 진폭, 산란 단면적, 흡수 단면적, 소멸 단면적, 미분 산란 단면적, scattering cross section, absorption cross section, extinction cross section, differential cross section]
kind: definition
field: partial-differential-equations
msc: ["35P25", "76Q05"]
level: grad
summary: 평면파가 물체나 고르지 않은 매질에 부딪힐 때 방향마다 퍼져 나가는 크기를 산란 진폭으로, 모두 얼마나 퍼지고 얼마나 흡수되는지를 단면적으로 정한다. 물체를 늘이거나 옮길 때 이 값들이 바뀌는 방식과, 평면파를 겹친 파동의 진폭을 구한다.
requires: [bounded-domain-with-smooth-boundary, time-harmonic-waves, energy-flux-of-time-harmonic-waves, combined-field-integral-equation, exterior-problems-on-a-truncated-domain, radiation-condition, far-field-pattern, boundary-trace-on-smooth-domains, complex-valued-integrals-over-open-sets, surface-integral-on-a-smooth-boundary, divergence-theorem-on-smooth-domains, dirichlet-to-neumann-map-on-a-sphere, approximation-on-smooth-domains, product-and-change-of-variables-in-h1, mean-value-property-for-the-helmholtz-equation, analyticity-of-helmholtz-solutions, spherical-mean-in-rn, smooth-bump-functions, scattering-by-a-soft-sphere, scattering-by-a-hard-sphere, scattering-by-a-penetrable-sphere, orthogonal-matrix]
sources:
  - ref: mansuripur-scattering-tutorial
    loc: "8절 식 (92)–(93) pp.21–22, 10절 식 (110)–(111)과 그 아래 p.24"
    checked: original
    note: "p.24 에서 진폭의 제곱을 미분 산란 단면적이라 하고 모든 방향에 대한 적분을 전체 단면적이라 한다. pp.21–22 는 전자기파에서, 물체를 둘러싼 면으로 들어오는 에너지의 흐름이 흡수된 일률이라는 것을 쓰고, 흡수된 일률과 산란된 일률의 합을 들어오는 파의 세기로 나눈 것을 산란 단면적이라 부른다. 이 항목에서는 그 몫이 소멸 단면적이다. 식 (92)에 들어오는 파동과 산란파가 함께 든 항이 있고, 반례 '에너지의 흐름은 겹친 파동에서 더해지지 않는다'가 그 항에 대한 것이다. 음향의 벽과 매질로 옮긴 꼴과 (1)–(6)의 증명은 이 사이트에서 썼다."
  - ref: hyvonen-schatzle-inverse-born-scattering
    loc: "2절 식 (2.1)–(2.5) p.3"
    checked: original
    note: "평면에서 고르지 않은 매질의 산란 문제와, 평면파를 겹친 파동을 그 먼 곳의 모양으로 보내는 작용소 (2.5)를 견주었다. (4)의 (ii)가 그 작용소의 식을 물체의 경우에 증명한 것이다. 출처의 대비 q 는 이 사이트의 q − 1 이다."
  - ref: rosu-elementary-quantum-mechanics
    loc: "7장 식 (3)–(5) p.134, 식 (11) p.135, p.143"
    checked: original
    note: "양자역학에서 들어오는 입자의 흐름에 대한 비로 미분 산란 단면적을 정하고, 모든 방향에 대한 적분을 전체 단면적이라 한다. 진폭의 절댓값의 제곱이 미분 단면적이라는 것도 적는다. 벽이나 매질이 에너지를 삼키는 경우의 흡수 단면적은 이 사이트에서 더했다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인을 거쳤다. 증명의 부호와 상수, 예시의 값을 다시 계산했다."
updated: 2027-01-02
added: 2027-01-02
---

:::statement
공간의 차원은 $3$이고 $k > 0$이며 시간 인수는 [[time-harmonic-waves|한 진동수로 진동하는 파]]의 $e^{-i\sigma t}$이다. $r = \lVert x \rVert$, $\hat{x} = r^{-1}x$, $S_R = \{x : \lVert x \rVert = R\}$이고 $\mathbb{S}^2 = S_1$이다. $d \in \mathbb{S}^2$일 때 $d$ 방향으로 나아가는 평면파를
$$
\mathsf{p}_d(x) = e^{ik\langle x, d \rangle}
$$
로 쓴다. 들어오는 파동 $u^i$가 다음 (가) 또는 (나)에 부딪힌다.

**(가) 물체.** $D \subset \mathbb{R}^3$은 공집합이 아닌 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]이고 $E = \mathbb{R}^3 - \overline{D}$는 연결이며, $\nu$는 $D$의 바깥쪽, 곧 $E$로 들어가는 쪽의 단위법벡터이다. $u^i$는 $\overline{D}$를 품는 열린집합에서 $\operatorname{lap} u^i + k^2u^i = 0$의 매끄러운 해이다. 산란파 $u^s$는 다음과 같이 정한다.

- 부드러운 벽: [[combined-field-integral-equation|결합 적분방정식과 바깥 디리클레 문제]]의 (3)의 $u^s$이다. $\partial D$에서 $u^s = -u^i$이다. 이때 $\beta = 0$으로 둔다.
- 임피던스 벽: $\beta : \partial D \to \mathbb{C}$는 연속이고 $\operatorname{Re}\beta \ge 0$이며, $u^s$는 [[exterior-problems-on-a-truncated-domain|바깥 문제를 유계 영역의 문제로]]의 (3)에서 $f = 0$, $h = -(\partial_\nu u^i + ik\beta u^i)$일 때의 $U$이다. $\beta = 0$이면 단단한 벽이다.

두 경우에 $u^s$는 $E$의 매끄러운 [[radiation-condition|방사하는 해]]이다. $\operatorname{Trc}_D$는 $\partial D$에서의 [[boundary-trace-on-smooth-domains|경계 자취]]이고 $t = u^i|_{\partial D} + \operatorname{Trc}_Du^s \in \mathbf{L}^2(\partial D; \mathbb{C})$로 둔다. 부드러운 벽에서는 $t = 0$이다. $R_* > 0$은 $\overline{D} \subset B(0, R_*)$인 수이다.

**(나) 매질.** $q : \mathbb{R}^3 \to \mathbb{C}$는 유계이고 [[complex-valued-integrals-over-open-sets|상자마다 적분가능]]하며 $\operatorname{Im}q \ge 0$이고, $R_* > 0$이 있어 $\lVert x \rVert > R_*$에서 $q = 1$이다. $u^i$는 $\mathbb{R}^3$ 전체에서 $\operatorname{lap} u^i + k^2u^i = 0$의 해이다. $u^i$에 대한 **전체 파동**이란 연속미분가능한 $u : \mathbb{R}^3 \to \mathbb{C}$로서, 콤팩트 집합 밖에서 $0$이고 연속미분가능한 모든 $\varphi : \mathbb{R}^3 \to \mathbb{C}$에서
$$
\int_{\mathbb{R}^3}\bigl(\operatorname{grad} u \cdot \operatorname{grad}\varphi - k^2qu\varphi\bigr) = 0
$$
이고 $u^s = u - u^i$가 $r > R_*$에서 방사하는 해인 것이다. $q$를 굴절률이라 한다. 이 항목은 전체 파동이 있다거나 하나뿐이라고 주장하지 않는다. 매질에 대해 아래에서 말하는 것은 $d$마다 $u^i = \mathsf{p}_d$에 대한 전체 파동이 하나 주어져 있을 때의 것이다.

**진폭과 단면적.** $u^i = \mathsf{p}_d$일 때의 $u^s$의 [[far-field-pattern|먼 곳에서의 모양]]을 $A(\cdot, d) : \mathbb{S}^2 \to \mathbb{C}$로 쓰고 **산란 진폭**(scattering amplitude)이라 한다. $|A(\hat{x}, d)|^2$을 **미분 산란 단면적**이라 한다. $u = u^i + u^s$이고 $R > R_*$일 때
$$
\begin{aligned}
&\Sigma_{\mathrm{sc}}(d) = \int_{\mathbb{S}^2}|A(\hat{x}, d)|^2\,d\sigma(\hat{x}), \\
&\Sigma_{\mathrm{abs}}(d) = -\frac1k\int_{S_R}\operatorname{Im}(\overline{u}\,\partial_ru)\,d\sigma, \\
&\Sigma_{\mathrm{ext}}(d) = \Sigma_{\mathrm{sc}}(d) + \Sigma_{\mathrm{abs}}(d)
\end{aligned}
$$
를 차례로 **산란 단면적**(scattering cross section), **흡수 단면적**(absorption cross section), **소멸 단면적**(extinction cross section)이라 한다. 다음이 성립한다.

1. (**에너지**) $\Sigma_{\mathrm{abs}}(d)$는 $R > R_*$을 어떻게 고르든 같다.
   - (i) 물체에서
     $$
     \Sigma_{\mathrm{abs}}(d) = \langle \mathsf{M}_{\operatorname{Re}\beta}\,t, t \rangle_{\partial D} \ge 0
     $$
     이고, 매질에서
     $$
     \begin{aligned}
     &\Sigma_{\mathrm{abs}}(d) \\
     &\ = k\int_{B(0, R_*)}\operatorname{Im}q\,|u|^2 \ge 0
     \end{aligned}
     $$
     이다. 부드러운 벽, 단단한 벽, 실숫값인 $q$에서는 $0$이다.
   - (ii) 밀도가 $\rho_0$이고 음속이 $c$인 소리에서 $\Sigma_{\mathrm{sc}}(d)$는 산란파가 $S_R$을 지나 내보내는 평균 일률을, $\Sigma_{\mathrm{abs}}(d)$는 전체 파동이 $S_R$을 지나 안으로 들여보내는 평균 일률을, 평면파가 단위넓이로 나르는 평균 일률 $\frac{1}{2\rho_0c}$로 나눈 것이다.
2. (**닮음**) $\lambda > 0$이라 하자. $D$, $\beta$, $q$를 $T(x) = \lambda x$로 옮기고 $k$를 $k/\lambda$로 바꾸면 $A$는 $\lambda A$가 되고 세 단면적은 $\lambda^2$배가 된다.
3. (**옮기기와 돌리기**) $b \in \mathbb{R}^3$이고 $P$가 [[orthogonal-matrix|직교행렬]]이라 하자.
   - (i) $T(x) = x + b$로 옮긴 것의 진폭은 $e^{ik\langle b, d - \hat{x} \rangle}A(\hat{x}, d)$이다.
   - (ii) $T(x) = Px$로 옮긴 것의 진폭은 $A(P^{-1}\hat{x}, P^{-1}d)$이다.

   매질에서 옮긴 매질의 전체 파동은 주어진 전체 파동을 함께 옮긴 것으로 한다((2)에서도 같다).
4. (**방향에 대한 연속과 겹치기**) 물체라 하자.
   - (i) $A : \mathbb{S}^2 \times \mathbb{S}^2 \to \mathbb{C}$는 연속이다.
   - (ii) $g : \mathbb{S}^2 \to \mathbb{C}$가 연속이면 $v_g(x) = \int_{\mathbb{S}^2}g(d)\,\mathsf{p}_d(x)\,d\sigma(d)$는 $\mathbb{R}^3$ 전체의 해이고, $u^i = v_g$일 때의 $u^s$의 먼 곳에서의 모양은
     $$
     \int_{\mathbb{S}^2}A(\hat{x}, d)\,g(d)\,d\sigma(d)
     $$
     이다.
5. (**전체 파동의 약한 식**) $u^i$가 $\mathbb{R}^3$ 전체의 해이고 $R > R_*$라 하자.
   - (i) 물체에서 $\Omega_R = E \cap B(0, R)$이라 하고 $V_R$을 바깥 문제를 유계 영역의 문제로의 것이라 하자. $u|_{\Omega_R}$가 주는 원소는 $V_R$에 들고, 모든 $v \in V_R$에서
     $$
     \begin{aligned}
     &\langle \mathsf{D}u, \mathsf{D}v \rangle - k^2\langle u, v \rangle \\
     &\qquad - ik\langle \mathsf{M}_\beta\,t, \operatorname{Trc}_Dv \rangle_{\partial D} \\
     &\quad = \langle \partial_ru, \operatorname{Trc}_Rv \rangle_{S_R}
     \end{aligned}
     $$
     이다. $\operatorname{Trc}_R$은 $S_R$에서의 경계 자취이다.
   - (ii) 매질에서 $v : \mathbb{R}^3 \to \mathbb{C}$가 연속미분가능하면
     $$
     \begin{aligned}
     &\int_{B(0, R)}\bigl(\operatorname{grad} u \cdot \operatorname{grad}\overline{v} \\
     &\qquad\qquad - k^2qu\overline{v}\bigr) \\
     &\quad = \int_{S_R}\partial_ru\,\overline{v}\,d\sigma
     \end{aligned}
     $$
     이다.
6. (**공에서**) $D = B(0, a)$이고 $u^i = \mathsf{p}_d$라 하자. 부드러운 벽과 단단한 벽의 $u^s$는 [[scattering-by-a-soft-sphere|부드러운 공에 의한 산란]]과 [[scattering-by-a-hard-sphere|단단한 공에 의한 산란]]의 것이다. $q_1 > 0$이고 $r < a$에서 $q = q_1$, $r \ge a$에서 $q = 1$이면, $\rho_1 = \rho_0$, $k_1 = k\sqrt{q_1}$일 때의 [[scattering-by-a-penetrable-sphere|소리가 지나가는 공에 의한 산란]]의 해를 이은 것이 전체 파동이다. 따라서 그 항목들의 $A$와 $\Sigma_{\mathrm{sc}}$는 여기서 정한 것과 같다.
:::

:::english
The space dimension is $3$, $k > 0$, and the time factor is $e^{-i\sigma t}$. Write $r = \lVert x \rVert$, $\hat{x} = r^{-1}x$, $S_R = \{x : \lVert x \rVert = R\}$, $\mathbb{S}^2 = S_1$, and for $d \in \mathbb{S}^2$ let $\mathsf{p}_d(x) = e^{ik\langle x, d \rangle}$ be the plane wave travelling in the direction $d$. An incident wave $u^i$ meets (a) or (b).

**(a) An obstacle.** $D \subset \mathbb{R}^3$ is a nonempty bounded open set with smooth boundary, $E = \mathbb{R}^3 - \overline{D}$ is connected, and $\nu$ is the unit normal pointing out of $D$, that is, into $E$. The incident wave is a smooth solution of $\operatorname{lap} u^i + k^2u^i = 0$ in an open set containing $\overline{D}$. The scattered wave $u^s$ is as follows.

- Soft wall: $u^s$ is that of (3) of the item on the combined field integral equation; $u^s = -u^i$ on $\partial D$. Here put $\beta = 0$.
- Impedance wall: $\beta : \partial D \to \mathbb{C}$ is continuous with $\operatorname{Re}\beta \ge 0$, and $u^s$ is the function $U$ of (3) of the item on exterior problems on a truncated domain with $f = 0$ and $h = -(\partial_\nu u^i + ik\beta u^i)$. For $\beta = 0$ the wall is hard.

In both cases $u^s$ is a smooth outgoing solution in $E$. Let $\operatorname{Trc}_D$ be the boundary trace on $\partial D$ and $t = u^i|_{\partial D} + \operatorname{Trc}_Du^s \in \mathbf{L}^2(\partial D; \mathbb{C})$; for a soft wall $t = 0$. Let $R_* > 0$ satisfy $\overline{D} \subset B(0, R_*)$.

**(b) A medium.** $q : \mathbb{R}^3 \to \mathbb{C}$ is bounded and integrable on every box, $\operatorname{Im}q \ge 0$, and $q = 1$ for $\lVert x \rVert > R_*$, where $R_* > 0$. The incident wave is a solution of $\operatorname{lap} u^i + k^2u^i = 0$ in all of $\mathbb{R}^3$. A **total wave** for $u^i$ is a continuously differentiable $u : \mathbb{R}^3 \to \mathbb{C}$ such that
$$
\int_{\mathbb{R}^3}\bigl(\operatorname{grad} u \cdot \operatorname{grad}\varphi - k^2qu\varphi\bigr) = 0
$$
for all continuously differentiable $\varphi : \mathbb{R}^3 \to \mathbb{C}$ vanishing outside a compact set, and such that $u^s = u - u^i$ is an outgoing solution for $r > R_*$. We call $q$ the refractive index. This item does not claim that a total wave exists or is unique. What is said about media below refers to the situation where for each $d$ one total wave for $u^i = \mathsf{p}_d$ is given.

**Amplitude and cross sections.** For $u^i = \mathsf{p}_d$ the far field pattern of $u^s$ is written $A(\cdot, d) : \mathbb{S}^2 \to \mathbb{C}$ and called the **scattering amplitude**; $|A(\hat{x}, d)|^2$ is the **differential scattering cross section**. With $u = u^i + u^s$ and $R > R_*$,
$$
\begin{aligned}
&\Sigma_{\mathrm{sc}}(d) = \int_{\mathbb{S}^2}|A(\hat{x}, d)|^2\,d\sigma(\hat{x}), \\
&\Sigma_{\mathrm{abs}}(d) = -\frac1k\int_{S_R}\operatorname{Im}(\overline{u}\,\partial_ru)\,d\sigma, \\
&\Sigma_{\mathrm{ext}}(d) = \Sigma_{\mathrm{sc}}(d) + \Sigma_{\mathrm{abs}}(d)
\end{aligned}
$$
are the **scattering**, **absorption** and **extinction cross sections**. The following hold.

1. (**Energy**) $\Sigma_{\mathrm{abs}}(d)$ does not depend on the choice of $R > R_*$.
   - (i) For an obstacle
     $$
     \Sigma_{\mathrm{abs}}(d) = \langle \mathsf{M}_{\operatorname{Re}\beta}\,t, t \rangle_{\partial D} \ge 0 ,
     $$
     and for a medium
     $$
     \begin{aligned}
     &\Sigma_{\mathrm{abs}}(d) \\
     &\ = k\int_{B(0, R_*)}\operatorname{Im}q\,|u|^2 \ge 0 .
     \end{aligned}
     $$
     It is $0$ for soft walls, for hard walls and for real-valued $q$.
   - (ii) For sound of density $\rho_0$ and speed $c$, $\Sigma_{\mathrm{sc}}(d)$ is the mean power that the scattered wave carries out through $S_R$, and $\Sigma_{\mathrm{abs}}(d)$ is the mean power that the total wave carries in through $S_R$, each divided by the mean power $\frac{1}{2\rho_0c}$ carried by the plane wave through a unit area.
2. (**Scaling**) Let $\lambda > 0$. If $D$, $\beta$, $q$ are transported by $T(x) = \lambda x$ and $k$ is replaced by $k/\lambda$, then $A$ becomes $\lambda A$ and the three cross sections are multiplied by $\lambda^2$.
3. (**Translation and rotation**) Let $b \in \mathbb{R}^3$ and let $P$ be an orthogonal matrix.
   - (i) After transport by $T(x) = x + b$ the amplitude is $e^{ik\langle b, d - \hat{x} \rangle}A(\hat{x}, d)$.
   - (ii) After transport by $T(x) = Px$ the amplitude is $A(P^{-1}\hat{x}, P^{-1}d)$.

   For media the total waves of the transported medium are taken to be the transported given ones, here and in (2).
4. (**Continuity in the direction, and superposition**) Consider an obstacle.
   - (i) $A : \mathbb{S}^2 \times \mathbb{S}^2 \to \mathbb{C}$ is continuous.
   - (ii) If $g : \mathbb{S}^2 \to \mathbb{C}$ is continuous, then $v_g(x) = \int_{\mathbb{S}^2}g(d)\,\mathsf{p}_d(x)\,d\sigma(d)$ is a solution in all of $\mathbb{R}^3$, and for $u^i = v_g$ the far field pattern of $u^s$ is
     $$
     \int_{\mathbb{S}^2}A(\hat{x}, d)\,g(d)\,d\sigma(d) .
     $$
5. (**The weak identity for the total wave**) Let $u^i$ be a solution in all of $\mathbb{R}^3$ and $R > R_*$.
   - (i) For an obstacle let $\Omega_R = E \cap B(0, R)$ and let $V_R$ be the space of the item on exterior problems on a truncated domain. The element given by $u|_{\Omega_R}$ lies in $V_R$, and for all $v \in V_R$
     $$
     \begin{aligned}
     &\langle \mathsf{D}u, \mathsf{D}v \rangle - k^2\langle u, v \rangle \\
     &\qquad - ik\langle \mathsf{M}_\beta\,t, \operatorname{Trc}_Dv \rangle_{\partial D} \\
     &\quad = \langle \partial_ru, \operatorname{Trc}_Rv \rangle_{S_R} ,
     \end{aligned}
     $$
     where $\operatorname{Trc}_R$ is the boundary trace on $S_R$.
   - (ii) For a medium and continuously differentiable $v : \mathbb{R}^3 \to \mathbb{C}$
     $$
     \begin{aligned}
     &\int_{B(0, R)}\bigl(\operatorname{grad} u \cdot \operatorname{grad}\overline{v} \\
     &\qquad\qquad - k^2qu\overline{v}\bigr) \\
     &\quad = \int_{S_R}\partial_ru\,\overline{v}\,d\sigma .
     \end{aligned}
     $$
6. (**Balls**) Let $D = B(0, a)$ and $u^i = \mathsf{p}_d$. For the soft and the hard wall $u^s$ is the one of the items on scattering by a soft sphere and by a hard sphere. If $q_1 > 0$ and $q = q_1$ for $r < a$, $q = 1$ for $r \ge a$, then the solution of the item on scattering by a penetrable sphere with $\rho_1 = \rho_0$ and $k_1 = k\sqrt{q_1}$, joined across $r = a$, is a total wave. Hence $A$ and $\Sigma_{\mathrm{sc}}$ of those items agree with the ones defined here.
:::

## 직관

방에 있는 물체에 한쪽에서 소리를 비추면 일부는 사방으로 튀고 일부는 물체가 삼킵니다. 얼마나 튀었는지를 재려면 무엇으로 나누어야 할까요? 비춘 소리의 세기는 단위넓이를 지나는 일률입니다. 튄 일률을 이 세기로 나누면 넓이의 차원을 가진 수가 남습니다. "들어오는 파동에서 이만큼의 넓이를 지나는 에너지가 산란되었다"고 읽습니다. 그래서 이름이 단면적입니다.

이 넓이는 물체의 그림자 넓이와 같지 않습니다. 파장과 물체의 재료에 따라 그림자보다 훨씬 작을 수도 있고 더 클 수도 있습니다.

벽 가까이의 파동은 다루기 까다롭습니다. 단단한 벽과 임피던스 벽의 해는 약한 뜻으로만 알기 때문에 벽에서 편미분의 값을 읽을 수 없습니다. 다행히 에너지는 물체 바깥에서 생기거나 사라지지 않습니다. 물체를 둘러싼 큰 구면을 지나는 흐름을 재면 벽에서 잰 것과 같고, 그 구면에서는 해가 매끄럽습니다. 흡수 단면적을 벽이 아니라 $S_R$에서 정한 까닭입니다.

부호도 여기서 확인해 둡시다. $\nu$가 물체에서 밖으로 나오는 쪽이므로 벽으로 들어가는 흐름은 $-\partial_\nu$ 쪽입니다. $\partial_\nu u = -ik\beta u$이면 $-\operatorname{Im}(\overline{u}\,\partial_\nu u) = k\operatorname{Re}\beta\,|u|^2$이고, $\operatorname{Re}\beta \ge 0$이 벽이 에너지를 삼킨다는 뜻이 됩니다.

## 증명

:::idea
큰 구면 위의 흐름을 안쪽으로 밀어 넣는 식이 (5)이다. 거기에 $v = u$를 넣고 허수부를 읽으면 (1)이고, 나머지는 해가 하나뿐이라는 것과 해가 들어오는 파동에 연속으로 따른다는 것에서 나온다.
:::

:::hint[1]
(5)의 (i)에서 $u^s$의 식은 이미 있다. $u^i$에는 그린 항등식을 쓰고 두 식을 더한다. $\partial D$에서 $\Omega_R$의 바깥쪽 법벡터는 $-\nu$이다.
:::

:::hint[2]
(4)에서는 산란파의 진폭이 $\partial D$에서의 $u^i$와 일계 편도함수의 최댓값으로 어림된다는 것을 먼저 보인다. 그러면 평면파의 적분을 유한합으로 바꿀 수 있다.
:::

:::proof
**(5)의 (i).** $u^i$는 $\mathbb{R}^3$에서 매끄럽다. 부드러운 벽이면 바깥 문제를 유계 영역의 문제로의 (5)를 $g = -u^i|_{\partial D}$에 쓰고, 임피던스 벽이면 그 (3)을 쓴다. 두 경우에 $u^s|_{\Omega_R}$가 주는 원소는 $\mathbf{H}^1(\Omega_R; \mathbb{C})$에 들고 모든 $v \in V_R$에서
$$
\begin{aligned}
&a_R(u^s, v) \\
&\quad = \langle \partial_\nu u^i + ik\beta u^i, \operatorname{Trc}_Dv \rangle_{\partial D}
\end{aligned}
$$
이다(부드러운 벽이면 $\operatorname{Trc}_Dv = 0$이므로 오른쪽은 $0$이다). [[dirichlet-to-neumann-map-on-a-sphere|구면의 디리클레–노이만 작용소]]의 (1)의 (ii)에 의해 $S_R$에서 $\operatorname{DtN}_Ru^s = \partial_ru^s$이므로
$$
\begin{aligned}
&\langle \mathsf{D}u^s, \mathsf{D}v \rangle - k^2\langle u^s, v \rangle \\
&\qquad - ik\langle \mathsf{M}_\beta\operatorname{Trc}_Du^s, \operatorname{Trc}_Dv \rangle \\
&\quad = \langle \partial_ru^s, \operatorname{Trc}_Rv \rangle \\
&\qquad + \langle \partial_\nu u^i + ik\beta u^i, \operatorname{Trc}_Dv \rangle
\end{aligned}
$$
이다. 경계 자취의 (3)을 $v$와 $\partial_ju^i$에 쓰고 켤레를 잡으면
$$
\begin{aligned}
&\langle \mathsf{D}u^i, \mathsf{D}v \rangle - k^2\langle u^i, v \rangle \\
&\quad = \langle \partial_ru^i, \operatorname{Trc}_Rv \rangle \\
&\qquad - \langle \partial_\nu u^i, \operatorname{Trc}_Dv \rangle
\end{aligned}
$$
이다. 두 식을 더하면 된다. 부드러운 벽에서는 $\operatorname{Trc}_Du = 0$이므로 $u \in V_R$이다.

**(5)의 (ii).** $R_* < R' < R'' < R$을 잡고, $r \le R'$에서 $1$이고 $r \ge R''$에서 $0$인 매끄러운 $\eta : \mathbb{R}^3 \to [0, 1]$을 잡는다([[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]). $\varphi = \eta\overline{v}$는 전체 파동의 식에 넣을 수 있고 그 값은 $0$이다. $w = (1 - \eta)\overline{v}$는 $r \le R'$에서 $0$이고, $u$는 $r > R_*$에서 매끄러운 해이다. $R' < r < R$에서 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]을 쓰면
$$
\begin{aligned}
&\int_{B(0, R)}\bigl(\operatorname{grad} u \cdot \operatorname{grad} w - k^2quw\bigr) \\
&\quad = \int_{S_R}w\,\partial_ru\,d\sigma
\end{aligned}
$$
이고 $S_R$에서 $w = \overline{v}$이다. 더하면 된다.

**(1)의 (i).** $r > R_*$에서 $u$는 매끄러운 해이므로 $\int_{S_R}\operatorname{Im}(\overline{u}\,\partial_ru)\,d\sigma$는 $R$와 상관없다(방사 조건의 (4)의 (i)). (5)에서 $v = u$로 두고 허수부를 잡는다. 물체에서 $\operatorname{Trc}_Du = t$이고 $\langle \mathsf{D}u, \mathsf{D}u \rangle$와 $\langle u, u \rangle$는 실수이므로
$$
\begin{aligned}
&\int_{S_R}\operatorname{Im}(\overline{u}\,\partial_ru)\,d\sigma \\
&\quad = -k\operatorname{Re}\langle \mathsf{M}_\beta t, t \rangle \\
&\quad = -k\langle \mathsf{M}_{\operatorname{Re}\beta}t, t \rangle
\end{aligned}
$$
이다. 매질에서는 같은 값이 $-k^2\int_{B(0, R)}\operatorname{Im}q\,|u|^2$이다. 경계 자취의 (8)에 의해 $\langle \mathsf{M}_{\operatorname{Re}\beta}t, t \rangle \ge 0$이다.

**(1)의 (ii).** [[energy-flux-of-time-harmonic-waves|진동하는 파의 에너지 흐름]]에서 진폭 $w$의 평균 흐름은 $\frac{1}{2\sigma\rho_0}\operatorname{Im}(\overline{w}\operatorname{grad} w)$이고 $\sigma = ck$이다. 산란파가 내보내는 일률은 먼 곳에서의 모양의 (2)에 의해
$$
\begin{aligned}
&\frac{1}{2\sigma\rho_0}\int_{S_R}\operatorname{Im}(\overline{u^s}\,\partial_ru^s)\,d\sigma \\
&\quad = \frac{k}{2\sigma\rho_0}\Sigma_{\mathrm{sc}}(d) = \frac{\Sigma_{\mathrm{sc}}(d)}{2\rho_0c}
\end{aligned}
$$
이다. 전체 파동이 들여보내는 일률도 정의에서 같은 셈으로 $\frac{\Sigma_{\mathrm{abs}}(d)}{2\rho_0c}$이다. 평면파의 흐름의 크기는 그 항목의 (4)의 (i)에서 $\frac{1}{2\rho_0c}$이다.

**(2)와 (3).** $T(y) = \lambda Py + b$라 하고 $D' = T(D)$, $\beta' = \beta \circ T^{-1}$, $q' = q \circ T^{-1}$, $k' = k/\lambda$로 쓰자. $d \in \mathbb{S}^2$일 때
$$
\langle T^{-1}x, P^{-1}d \rangle = \frac{1}{\lambda}\langle x - b, d \rangle
$$
이므로, 본래의 파수 $k$에서 방향이 $P^{-1}d$인 평면파를 들여보냈을 때의 $u$, $u^s$로
$$
u'(x) = e^{ik'\langle b, d \rangle}u(T^{-1}x)
$$
를 만들면 들어오는 부분은 $e^{ik'\langle x, d \rangle}$이다. 같은 인수를 곱해 옮긴 산란파를 $w$라 하자. $w$는 파수 $k'$의 방사하는 해이다. 늘이기와 돌리기에서는 구면 위의 적분을 바꾸어 적으면 되고, 옮기기에서는 먼 곳에서의 모양의 (5)이다. 이것이 $D'$의 산란파임을 보이자.

부드러운 벽이면 $w$는 $\overline{T(E)}$에서 연속이고 $\partial D'$에서 $-e^{ik'\langle x, d \rangle}$이므로 결합 적분방정식과 바깥 디리클레 문제의 (3)의 유일성에서 나온다. 매질이면 변수를 바꾸어 $u'$이 전체 파동의 식을 만족하는 것을 본다.

임피던스 벽이라 하자. $D'$의 $V_{R'}$의 원소 $v'$을 잡고, $\partial D'$의 둘레에서 $1$이고 $S_{R'}$의 둘레에서 $0$인 매끄러운 $\chi$로 $v' = \chi v' + (1 - \chi)v'$으로 나눈다. $(1 - \chi)v'$에서는 $\partial D'$의 항이 없고, $w$는 그곳에서 매끄러운 방사하는 해이므로 경계 자취의 (3)과 구면의 디리클레–노이만 작용소의 (1)의 (ii)에 의해 형식의 값이 $0$이다. $\chi v'$에서는 $S_{R'}$의 항이 없다. $v = (\chi v') \circ T$는 $0$으로 늘리면 충분히 큰 $R$의 $V_R$의 원소이고($T$에 의한 당김은 [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]) 자취는 함께 옮겨진다. 매끄러운 함수에서는 분명하고 매끄러운 함수가 조밀하기 때문이다([[approximation-on-smooth-domains|매끄러운 영역에서의 어림과 콤팩트 포함]]의 (1)). 변수를 $T$로 바꾸면 $\langle \mathsf{D}w, \mathsf{D}(\chi v') \rangle$은 $\lambda$배, $k'^2\langle w, \chi v' \rangle$은 $\lambda^3\lambda^{-2}$배, $k'\langle \mathsf{M}_{\beta'}w, \chi v' \rangle_{\partial D'}$은 $\lambda^2\lambda^{-1}$배이다([[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 (3)). 경계 자료 $h$의 항도 $\lambda$배이므로, $D$에서의 식에 $\lambda e^{ik'\langle b, d \rangle}$을 곱한 것이 $D'$에서의 식이다. 그러므로 $w$는 $D'$의 문제의 해이다.

$w$의 모양을 구하자. $y = \frac{1}{\lambda}P^{-1}x$를 넣으면 $b = 0$일 때
$$
\frac{e^{ik\lVert y \rVert}}{\lVert y \rVert} = \lambda\frac{e^{ik'r}}{r}
$$
이므로 모양은 $\lambda A(P^{-1}\hat{x}, P^{-1}d)$이다. $b$만큼 옮기면 먼 곳에서의 모양의 (5)에 의해 $e^{-ik'\langle \hat{x}, b \rangle}$이 곱해진다. 그러므로 옮긴 것의 진폭은
$$
\begin{aligned}
&\lambda\,e^{ik'\langle b, d - \hat{x} \rangle} \\
&\quad \cdot A(P^{-1}\hat{x}, P^{-1}d)
\end{aligned}
$$
이다. $P$가 항등행렬이고 $b = 0$이면 (2)의 첫 주장이고, $\lambda = 1$이면 (3)이다. $\Sigma_{\mathrm{sc}}$는 제곱해 적분한 것이고, $\Sigma_{\mathrm{abs}}$는 정의에서 $\frac1k$이 $\lambda$배, 미분이 $\lambda^{-1}$배, 구면의 적분이 $\lambda^2$배가 된다.

**(4).** $N(u^i) = \max_{\partial D}(|u^i| + \lVert \operatorname{grad} u^i \rVert)$로 쓰자. 먼저 $D$, $k$, $\beta$로 정해지는 $C$가 있어, $u^i$의 산란파의 먼 곳에서의 모양 $A[u^i]$가
$$
\max_{\mathbb{S}^2}|A[u^i]| \le C\,N(u^i) \quad (*)
$$
를 만족함을 보인다. 부드러운 벽에서는 결합 적분방정식과 바깥 디리클레 문제의 (3)의 식과 (1)에서 나온다. 임피던스 벽에서는 $R_* < R$을 고정하자. 바깥 문제를 유계 영역의 문제로의 (2)에 의해 $\lVert u^s \rVert_{\mathbf{H}^1(\Omega_R)} \le C_1N(u^i)$이다. $\rho = \frac12(R_* + R)$이고 $\delta > 0$이 $4\delta \le R - R_*$, $2k\delta \le 1$을 만족한다고 하자. $\bigl|\lVert x \rVert - \rho\bigr| < \delta$이면 $B(x, \delta)$는 $R_* < r < R$에 포함되고, [[mean-value-property-for-the-helmholtz-equation|헬름홀츠 방정식의 평균값 성질]]의 (1)의 (i)을 반지름에 대하여 적분하면
$$
\begin{aligned}
&\int_{B(x, \delta)}u^s \\
&\quad = 4\pi u^s(x)\int_0^\delta s^2\frac{\sin(ks)}{ks}\,ds
\end{aligned}
$$
이다. $ks \le \frac12$에서 $\frac{\sin(ks)}{ks} \ge \frac12$이므로 $|u^s(x)| \le C_2\lVert u^s \rVert$이다. [[analyticity-of-helmholtz-solutions|헬름홀츠 방정식의 해의 해석성]]의 (1)의 (ii)에 의해 $S_\rho$에서 일계 편도함수도 $C_3\lVert u^s \rVert$ 이하이다. 먼 곳에서의 모양의 (1)의 (ii)를 $B(0, \rho)$에 쓰면 $(*)$가 나온다.

해가 하나뿐이므로 $A[u^i]$는 $u^i$에 대하여 선형이다. 콤팩트 집합 $\partial D \times \mathbb{S}^2$에서 $\mathsf{p}_d(x)$와 그 일계 편도함수는 고르게 연속이므로
$$
\omega(\delta) = \sup_{\lVert d - d' \rVert \le \delta}N(\mathsf{p}_d - \mathsf{p}_{d'})
$$
은 $\delta \to 0$일 때 $0$으로 간다. $(*)$에서
$$
\begin{aligned}
&\lVert d - d' \rVert \le \delta \text{ 이면} \\
&|A(\hat{x}, d) - A(\hat{x}, d')| \le C\omega(\delta)
\end{aligned}
$$
이다. $d$를 고정하면 $A(\cdot, d)$는 연속이므로 (i)이 나온다.

(ii) $v_g$는 적분 안에서 미분할 수 있으므로([[spherical-mean-in-rn|구면 위의 평균]]의 (5)의 (iii)) $\mathbb{R}^3$의 해이다. $\delta > 0$에 대하여 $\mathbb{S}^2$의 유한개의 점 $d_1, \dots, d_m$을 모든 점이 어느 $d_j$에서 거리 $\delta$ 안에 있게 잡고
$$
p_j(d) = \frac{\max(\delta - \lVert d - d_j \rVert, 0)}{\sum_i\max(\delta - \lVert d - d_i \rVert, 0)}
$$
으로 둔다. $p_j$는 연속이고 합이 $1$이며 $\lVert d - d_j \rVert \ge \delta$이면 $0$이다. $c_j = \int_{\mathbb{S}^2}p_jg\,d\sigma$, $v = \sum_jc_j\mathsf{p}_{d_j}$라 하면
$$
\begin{aligned}
&N(v_g - v) \\
&\ \le \sum_j\int_{\mathbb{S}^2}p_j|g|\,N(\mathsf{p}_d - \mathsf{p}_{d_j})\,d\sigma(d) \\
&\ \le 4\pi\max|g|\,\omega(\delta)
\end{aligned}
$$
이다. 같은 방법으로 $A[v] = \sum_jc_jA(\cdot, d_j)$와 $\int A(\cdot, d)g(d)\,d\sigma(d)$의 차는 $4\pi C\max|g|\,\omega(\delta)$ 이하이다. $(*)$를 $v_g - v$에 쓰면 $A[v_g]$와 그 적분의 차가 $8\pi C\max|g|\,\omega(\delta)$ 이하이고, $\delta$는 임의이다.

**(6).** 부드러운 공의 산란파는 $\overline{E}$에서 연속이고 표면에서 $-u^i$인 방사하는 해이므로 유일성에서 나온다. 단단한 공의 산란파는 일계 편도함수까지 $\overline{E}$의 연속함수로 넓혀지고 $\partial_\nu u^s = -\partial_\nu u^i$이므로 바깥 문제를 유계 영역의 문제로의 (4)에 의해 여기서 정한 것이다. 소리가 지나가는 공에서는 그 항목의 (3)에 의해 이은 함수 $u$가 $\mathbb{R}^3$에서 연속미분가능하다. $r < a$와 $r > a$에서 $\operatorname{lap} u + k^2qu = 0$이므로, 두 곳에서 그린 항등식을 쓰면 $r = a$의 두 항이 지워져 전체 파동의 식이 나온다.
:::

## 예시와 반례

:::example[반지름이 1 인 공에서 벽에 따른 차이]
그림자의 넓이는 $\pi$로 모두 같은데 단면적은 벽에 따라 크게 다릅니다. 아래는 차수마다의 급수를 더해 구한 값입니다. $\beta = 1$은 수직으로 닿은 평면파를 모두 삼키는 벽입니다.

| $k$ | 벽 | $\Sigma_{\mathrm{sc}}$ | $\Sigma_{\mathrm{abs}}$ | $\Sigma_{\mathrm{ext}}$ |
|---|---|---|---|---|
| $1$ | 부드러운 벽 | $10.626$ | $0$ | $10.626$ |
| $1$ | 단단한 벽 | $1.010$ | $0$ | $1.010$ |
| $1$ | $\beta = 1$ | $2.637$ | $7.327$ | $9.965$ |
| $2$ | 부드러운 벽 | $9.422$ | $0$ | $9.422$ |
| $2$ | 단단한 벽 | $2.455$ | $0$ | $2.455$ |
| $2$ | $\beta = 1$ | $3.343$ | $5.977$ | $9.320$ |

$k = 1$일 때 $\beta = 1$인 공은 그림자의 두 배가 넘는 넓이만큼의 에너지를 삼킵니다. 파장이 공보다 길면 옆을 지나는 파동도 공 쪽으로 휘어 들어옵니다.
:::

:::example[닮은 물체의 모형 실험]
(2)에 따르면 물체를 $10$분의 $1$로 줄이고 파장도 $10$분의 $1$로 줄이면 단면적은 $100$분의 $1$이 되고, 방향에 따른 진폭의 비는 그대로입니다. 큰 물체의 산란을 작은 모형으로 재는 근거입니다. 벽의 $\beta$가 진동수에 따라 변하는 재료에서는 바뀐 진동수에서 같은 $\beta$가 되는 재료를 써야 합니다.
:::

:::example[원점을 옮기면 위상만 바뀐다]
공을 $b$만큼 옮기면 진폭에 $e^{ik\langle b, d - \hat{x} \rangle}$이 곱해집니다. 단면적은 그대로입니다. 앞쪽 $\hat{x} = d$에서는 위상도 그대로입니다. 뒤쪽 $\hat{x} = -d$에서는 $e^{2ik\langle b, d \rangle}$이고, 파동이 물체까지 오가는 길이가 그만큼 늘었다는 뜻입니다.
:::

:::counterexample[에너지의 흐름은 겹친 파동에서 더해지지 않는다]
전체 파동의 흐름은 들어오는 파동의 흐름과 산란파의 흐름의 합이 아닙니다. 평면파의 흐름을 $S_R$에서 모두 더하면 $0$이고, 부드러운 벽에서 전체 파동의 흐름도 모두 더하면 $0$입니다. 그런데 산란파의 흐름은 $k\,\Sigma_{\mathrm{sc}}$이고 위의 표에서 양수입니다. 모자라는 몫은 두 파동이 섞인 항에 들어 있습니다.
:::

## 확인 질문

:::check[β 가 순허수인 벽은 에너지를 삼키나요?]
삼키지 않습니다. $\operatorname{Re}\beta = 0$이므로 (1)의 (i)에서 $\Sigma_{\mathrm{abs}} = 0$입니다. 이런 벽은 눌렸다가 되밀어 내기만 합니다. 산란파의 위상은 단단한 벽과 다를 수 있습니다.
:::

:::check[Σ_abs 를 정할 때 산란파가 아니라 전체 파동을 쓰는 까닭은 무엇인가요?]
물체로 들어가는 에너지는 벽에서 실제로 있는 파동, 곧 전체 파동이 나릅니다. 산란파만의 흐름은 언제나 밖으로 나가는 쪽이어서 그것으로는 흡수를 볼 수 없습니다.
:::
