---
title: SU(2) 는 SO(3) 의 피복 공간이다
title_en: SU(2) Is a Covering Space of SO(3)
aliases: [회전군의 두 겹 피복, SU(2) 의 단일연결, 회전의 연속 경로를 사원수로 들어올리기, double cover of SO(3), SU(2) is simply connected]
kind: theorem
field: algebraic-topology
msc: ["57M10", "22E15"]
level: undergrad
summary: 단위 사원수에 그 켤레 작용이 주는 회전을 대응시키는 함수는 SU(2) 에서 SO(3) 로 가는 피복 사상이고, 회전 하나 위의 섬유는 부호만 다른 단위 사원수 둘이다. SU(2) 는 단일연결이다. 회전의 연속 경로 하나는 부호만 다른 두 방법으로 단위 사원수의 연속 경로로 들어올려진다.
requires: [unit-quaternions, conjugation-by-unit-quaternions, su2-to-so3, special-unitary-group, rotation-group, rotation-about-an-axis, trace, matrix-space-metric, closed-matrix-group, compactness-of-matrix-groups, group-homomorphism, metric-space-is-hausdorff, topological-space, subspace-topology, composition-of-continuous-maps, homeomorphism, continuous-image-of-compact, connected-space, path-connected-space, continuous-path, covering-map, path-lifting, simply-connected-space, sphere-is-simply-connected, cosine-and-sine]
proof: full
sources:
  - ref: hall-groups-and-representations
    loc: "5장 9절 Covering Groups, Definition 5.36, pp.94–95; 9.1절 Examples, p.95; 5장 Lemma 5.32, p.90"
    checked: original
    note: "출처는 연결인 행렬 리 군의 보편 피복군을, 단일연결인 리 군과 거기서 오는 전사인 준동형 가운데 항등원의 근방 하나를 항등원의 근방 하나로 위상동형으로 보내는 것으로 정의한다. 9.1절은 SO(3) 의 보편 피복이 SU(2) 이고 사영은 Lemma 5.32 의 준동형이라고 적는다. (1), (2), (4)에 있는 것이다. 이 항목의 피복 사상은 모든 점의 둘레에 판의 족이 있다는 위상수학의 뜻이고, (1)은 그것을 점마다 보인다. 9.1절의 SO(n) 과 스핀 군 이야기는 이 강의가 다루지 않는다."
  - ref: etingof-lie-groups
    loc: "3.1절 A crash course on coverings, p.21; 3.2절 Coverings of Lie groups, Exercise 3.9 (ii), p.24"
    checked: original
    note: "Exercise 3.9 (ii) 는 준동형 ϕ : SU(2) → SO(3) 이 전사이고 핵이 ±1 이며 보편 피복 사상임을, SU(2) = S³ 이 단일연결이라는 것을 써서 보이라고 한다. (1), (2), (4)에 있는 것이다. 3.1절의 피복은 공간이 하우스도르프이고 국소적으로 경로연결일 때의 정의이다. 이 항목은 항목 피복 사상의 정의를 쓰고 그런 가정을 두지 않는다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "8절 Universal covering spaces of topological groups, Lemma 8.3 과 그 앞의 문단, p.28"
    checked: original
    note: "출처는 노름이 1 인 사원수의 군 Sp(1) 이 α · v = αvα⁻¹ 로 작용하게 하여 π : Sp(1) → SO(3) 을 만들고, 핵이 {±1} 이라 이것이 'double covering space' 라고 적는다. Lemma 8.3 은 Sp(1) = S³ 이 단일연결이므로 π 가 SO(3) 의 보편 피복 사상이라고 진술한다. (1), (2), (4)에 있는 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$은 [[conjugation-by-unit-quaternions|단위 사원수의 켤레 작용]]의 연속인 군 준동형이고, $\operatorname{SU}(2)$는 단위 사원수 전체의 군이다([[unit-quaternions|단위 사원수와 SU(2)]]의 (1)). $\mathbf{1}, \mathbf{i}, \mathbf{j}, \mathbf{k}$는 사원수의 단위, $\operatorname{tr}$은 [[trace|대각합]]이다. 두 군에는 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 거리를 준다. 피복 사상, 판의 족, 고르게 덮인 열린집합, 들어올림은 [[covering-map|피복 사상]]의 것이고, 연속 경로는 [[continuous-path|연속 경로]], 단일연결 공간은 [[simply-connected-space|단일연결 공간]], 열린 사상과 닫힌 사상은 [[homeomorphism|위상동형사상]]의 것이다.

$q_0 \in \operatorname{SU}(2)$와 $Q_0 = \Phi_{\mathrm{rot}}(q_0)$에 대하여
$$
\begin{aligned}
\mathcal{U}_0 &= \{Q \in \operatorname{SO}(3) : \\
&\qquad \operatorname{tr}(Q_0^{-1}Q) > -1\}, \\
\mathcal{W}_0 &= \{q_0 q : q \in \operatorname{SU}(2),\ \operatorname{tr} q > 0\}, \\
-\mathcal{W}_0 &= \{-q : q \in \mathcal{W}_0\}
\end{aligned}
$$
으로 둔다. [[su2-to-so3|SU(2) 에서 SO(3) 로의 두 겹 준동형]]의 (6)의 (iv)의 집합이다.

1. (피복 사상) $\Phi_{\mathrm{rot}}$는 피복 사상이다. 자세히는, 모든 $q_0 \in \operatorname{SU}(2)$에서 $\mathcal{U}_0$은 $Q_0$이 드는 열린집합이고 $\{\mathcal{W}_0, -\mathcal{W}_0\}$은 $\mathcal{U}_0$ 위의 판의 족이다.
2. (섬유) $q \in \operatorname{SU}(2)$이면 $\Phi_{\mathrm{rot}}(q)$ 위의 섬유, 곧 $\Phi_{\mathrm{rot}}$의 값이 $\Phi_{\mathrm{rot}}(q)$인 단위 사원수 전체의 집합은 $\{q, -q\}$이고 원소가 정확히 둘이다. 특히 $I_3$ 위의 섬유는 $\operatorname{Ker} \Phi_{\mathrm{rot}} = \{\mathbf{1}, -\mathbf{1}\}$이다.
3. (열린 사상, 닫힌 사상) $\Phi_{\mathrm{rot}}$는 열린 사상이고 닫힌 사상이다.
4. (단일연결) $\operatorname{SU}(2)$는 단일연결 공간이다.
5. (두 들어올림) $\gamma$가 $\operatorname{SO}(3)$의 연속 경로이고 $q \in \operatorname{SU}(2)$가 $\Phi_{\mathrm{rot}}(q) = \gamma(0)$을 만족한다고 하자. $q$에서 시작하는 $\gamma$의 들어올림을 $\tilde\gamma$라 하면, $\gamma$의 들어올림은 정확히 둘이고 $\tilde\gamma$와, $t$에서의 값이 $-\tilde\gamma(t)$인 함수이다. 뒤의 것은 $-q$에서 시작한다.
:::

:::english
$\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$ is the continuous group homomorphism of the entry on conjugation by unit quaternions, and $\operatorname{SU}(2)$ is the group of all unit quaternions. $\mathbf{1}, \mathbf{i}, \mathbf{j}, \mathbf{k}$ are the quaternion units and $\operatorname{tr}$ is the trace. Both groups have the metric of the matrix space. Covering maps, families of sheets, evenly covered open sets, lifts, paths, simply connected spaces, open maps and closed maps are those of the corresponding entries.

For $q_0 \in \operatorname{SU}(2)$ and $Q_0 = \Phi_{\mathrm{rot}}(q_0)$ put $\mathcal{U}_0 = \{Q \in \operatorname{SO}(3) : \operatorname{tr}(Q_0^{-1}Q) > -1\}$, $\mathcal{W}_0 = \{q_0 q : q \in \operatorname{SU}(2),\ \operatorname{tr} q > 0\}$ and $-\mathcal{W}_0 = \{-q : q \in \mathcal{W}_0\}$. These are the sets of (6)(iv) of the entry on the two-to-one homomorphism.

1. (Covering map) $\Phi_{\mathrm{rot}}$ is a covering map. In detail, for every $q_0 \in \operatorname{SU}(2)$, $\mathcal{U}_0$ is an open set containing $Q_0$ and $\{\mathcal{W}_0, -\mathcal{W}_0\}$ is a family of sheets over $\mathcal{U}_0$.
2. (Fibres) If $q \in \operatorname{SU}(2)$, then the fibre over $\Phi_{\mathrm{rot}}(q)$, that is, the set of all unit quaternions at which $\Phi_{\mathrm{rot}}$ takes the value $\Phi_{\mathrm{rot}}(q)$, is $\{q, -q\}$ and has exactly two elements. In particular the fibre over $I_3$ is $\operatorname{Ker} \Phi_{\mathrm{rot}} = \{\mathbf{1}, -\mathbf{1}\}$.
3. (Open and closed) $\Phi_{\mathrm{rot}}$ is an open map and a closed map.
4. (Simply connected) $\operatorname{SU}(2)$ is a simply connected space.
5. (Two lifts) Let $\gamma$ be a path in $\operatorname{SO}(3)$ and let $q \in \operatorname{SU}(2)$ satisfy $\Phi_{\mathrm{rot}}(q) = \gamma(0)$. If $\tilde\gamma$ is the lift of $\gamma$ starting at $q$, then $\gamma$ has exactly two lifts, namely $\tilde\gamma$ and the function whose value at $t$ is $-\tilde\gamma(t)$. The latter starts at $-q$.
:::

## 직관

회전 하나에는 단위 사원수가 둘 있고, 그 둘은 구면의 맞은편 두 점입니다. 회전을 조금 움직이면 두 사원수도 조금씩 움직입니다. 둘은 늘 맞은편에 있으므로 서로 가까워지거나 섞이지 않습니다. 그래서 회전 하나의 둘레에 충분히 작은 열린집합을 잡으면, 그 위에 똑같은 모양의 조각 두 장이 떨어져 놓여 있습니다. (1)은 그 "충분히 작은" 열린집합을 식으로 적은 것입니다. $Q_0$에서 $180°$만큼 더 돌린 회전들을 뺀 나머지면 됩니다.

조각이 두 장으로 갈라져 보이는 것은 가까이서 볼 때뿐입니다. $\operatorname{SU}(2)$ 전체는 한 덩어리이고, (4)에 의해 그 안의 닫힌 연속 경로는 모두 한 점으로 줄어듭니다.

(5)는 움직임을 따라가는 규칙입니다. 물체가 연속으로 돌고 있을 때 처음 순간의 사원수를 $q$와 $-q$ 가운데 하나로 정해 두면, 그 뒤의 사원수는 연속이라는 조건만으로 모두 정해집니다. 반대쪽으로 시작하면 끝까지 반대쪽입니다.

## 증명

:::idea
(1)은 두 겹 준동형의 (6)의 (iv)에 $q_0$과 $-q_0$을 넣은 것이다. (4)는 $\operatorname{SU}(2)$가 $\mathbb{S}^3$과 위상동형이라는 것으로 구면의 정리에 넘긴다. (5)에서는 $-\tilde\gamma$도 들어올림이라는 것을 확인하고 경로 들어올림의 유일성을 쓴다.
:::

:::hint
$-\mathcal{W}_0$을 $q_0$ 대신 다른 단위 사원수로 만든 $\mathcal{W}_0$으로 볼 수 있는가? 그때 $\mathcal{U}_0$은 바뀌는가?
:::

:::hint
열린 사상인지는 점마다 따지면 된다. $q_0 \in W$이면 $W \cap \mathcal{W}_0$의 상은 어디에서 열려 있는가?
:::

:::proof
아래에서 "두 겹 준동형"은 [[su2-to-so3|SU(2) 에서 SO(3) 로의 두 겹 준동형]]이다.

**(2)의 증명.** 두 겹 준동형의 (3)에 의해 $p \in \operatorname{SU}(2)$에서 $\Phi_{\mathrm{rot}}(p) = \Phi_{\mathrm{rot}}(q)$인 것은 정확히 $p = q$이거나 $p = -q$일 때이다. 단위 사원수의 (1)에 의해 $q \ne -q$이다. $q = \mathbf{1}$로 두면 $\Phi_{\mathrm{rot}}(\mathbf{1}) = I_3$이므로 마지막 문장이 나온다.

**(1)의 증명.** $\Phi_{\mathrm{rot}}$는 켤레 작용의 (5)에 의해 연속이고 두 겹 준동형의 (2)에 의해 전사이다. $q_0 \in \operatorname{SU}(2)$라 하자. 두 겹 준동형의 (6)의 (iv)에 의해 $\mathcal{U}_0$은 $Q_0$이 드는 열린집합이고, $\mathcal{W}_0$과 $-\mathcal{W}_0$은 서로소인 열린집합이며, 그 합집합은 $\mathcal{U}_0$의 역상이다. 이것이 판의 족의 조건 (a), (b), (c)이다. 또 $\Phi_{\mathrm{rot}}$를 $\mathcal{W}_0$으로 제한하고 공역을 $\mathcal{U}_0$으로 둔 함수는 위상동형사상이다. $q_0$ 대신 $-q_0$을 넣어 보자. $\Phi_{\mathrm{rot}}(-q_0) = Q_0$이므로 $\mathcal{U}_0$은 그대로이고, $(-q_0)q = -(q_0q)$이므로 $\mathcal{W}_0$의 자리에는 $-\mathcal{W}_0$이 온다. 따라서 $\Phi_{\mathrm{rot}}$를 $-\mathcal{W}_0$으로 제한한 함수 $-\mathcal{W}_0 \to \mathcal{U}_0$도 위상동형사상이다. 조건 (d)도 성립하므로 $\{\mathcal{W}_0, -\mathcal{W}_0\}$은 $\mathcal{U}_0$ 위의 판의 족이다.

$Q \in \operatorname{SO}(3)$이면 전사이므로 $\Phi_{\mathrm{rot}}(q_0) = Q$인 $q_0$이 있고, $Q$는 고르게 덮인 열린집합 $\mathcal{U}_0$에 든다. 따라서 $\Phi_{\mathrm{rot}}$는 피복 사상이다.

**(3)의 증명.** $W$가 $\operatorname{SU}(2)$의 열린집합이고 $q_0 \in W$라 하자. $\mathbf{1} = I_2$의 대각합은 $2$이므로 $q_0 = q_0\mathbf{1} \in \mathcal{W}_0$이다. $W \cap \mathcal{W}_0$은 $\mathcal{W}_0$의 열린집합이므로, (1)의 위상동형사상 $\mathcal{W}_0 \to \mathcal{U}_0$에 의한 상 $\Phi_{\mathrm{rot}}(W \cap \mathcal{W}_0)$은 $\mathcal{U}_0$의 열린집합이다. $\mathcal{U}_0$이 $\operatorname{SO}(3)$에서 열려 있으므로 이 상은 $\operatorname{SO}(3)$의 열린집합이고([[subspace-topology|부분공간 위상]]의 (3)의 (ii)), $\Phi_{\mathrm{rot}}(q_0)$이 들며 $\Phi_{\mathrm{rot}}(W)$에 포함된다. $\Phi_{\mathrm{rot}}(W)$의 점마다 이런 열린집합이 있으므로 $\Phi_{\mathrm{rot}}(W)$는 열린집합이다.

$\operatorname{SU}(2)$는 [[compactness-of-matrix-groups|행렬군의 콤팩트성]]의 (2)에 의해 콤팩트이고, 거리공간 $\operatorname{SO}(3)$은 [[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (1)에 의해 하우스도르프 공간이다. 따라서 [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (2)에 의해 $\Phi_{\mathrm{rot}}$는 닫힌 사상이다.

**(4)의 증명.** 단위 사원수의 (2)에 의해 $\operatorname{SU}(2)$는 $\mathbb{S}^3$과 위상동형이다. [[sphere-is-simply-connected|구면 𝕊ⁿ (n ≥ 2) 은 단일연결이다]]의 (4)에 의해 $\mathbb{S}^3$은 단일연결이므로, 단일연결 공간의 (3)에 의해 $\operatorname{SU}(2)$도 그렇다.

**(5)의 증명.** [[path-lifting|경로 들어올림]]의 (1)에 의해 $q$에서 시작하는 $\gamma$의 들어올림 $\tilde\gamma$가 정확히 하나 있다. $-\tilde\gamma(t) = (-\mathbf{1})\tilde\gamma(t)$이고, 왼쪽에 $-\mathbf{1}$을 곱하는 함수 $\operatorname{SU}(2) \to \operatorname{SU}(2)$는 [[closed-matrix-group|닫힌 행렬군]]의 (5)의 (ii)에 의해 연속이므로 $-\tilde\gamma$는 연속이다. $\Phi_{\mathrm{rot}}(-\tilde\gamma(t)) = \Phi_{\mathrm{rot}}(\tilde\gamma(t)) = \gamma(t)$이므로 $-\tilde\gamma$는 $-q$에서 시작하는 들어올림이다. 거꾸로 $\gamma$의 들어올림의 시작점은 $\gamma(0)$ 위의 섬유에 들므로 (2)에 의해 $q$이거나 $-q$이다. 경로 들어올림의 (1)에 의해 시작점마다 들어올림은 하나뿐이므로 $\gamma$의 들어올림은 이 둘뿐이고, 시작점이 다르므로 서로 다르다.
:::

## 예시와 반례

:::example[$\operatorname{diag}(-1, -1, 1)$ 둘레의 두 판]
$q_0 = \mathbf{k}$라 합시다. $Q_0 = \Phi_{\mathrm{rot}}(\mathbf{k}) = \operatorname{Rot}(e_3, \pi) = \operatorname{diag}(-1, -1, 1)$입니다. $q = t\mathbf{1} + w_1\mathbf{i} + w_2\mathbf{j} + w_3\mathbf{k}$이면 $\mathbf{k}q$의 $\mathbf{k}$의 계수는 $t$입니다. 그래서 $\mathcal{W}_0$은 $\mathbf{k}$의 계수가 양수인 단위 사원수 전체이고, $-\mathcal{W}_0$은 그 계수가 음수인 것 전체입니다.

아래쪽 열린집합은 $\operatorname{tr}(Q_0^{-1}Q) = -Q_{1,1} - Q_{2,2} + Q_{3,3} > -1$인 회전 $Q$의 집합입니다. $Q = \Phi_{\mathrm{rot}}(q)$이면 이 값은 $4w_3^2 - 1$입니다. $\mathbf{k}$의 계수가 $0$이 아니라는 조건과 맞습니다.
:::

:::example[$90°$ 회전까지 가는 경로의 두 들어올림]
$\gamma(t) = \operatorname{Rot}(e_1, \pi t/2)$는 $I_3$에서 $90°$ 회전까지 가는 연속 경로입니다. $\mathbf{1}$에서 시작하는 들어올림은
$$
\tilde\gamma(t) = \cos\frac{\pi t}{4}\,\mathbf{1} + \sin\frac{\pi t}{4}\,\mathbf{i}
$$
이고 끝점은 $\frac{1}{\sqrt{2}}(\mathbf{1} + \mathbf{i})$입니다. $-\mathbf{1}$에서 시작하는 들어올림은 $-\tilde\gamma$이고 끝점은 $-\frac{1}{\sqrt{2}}(\mathbf{1} + \mathbf{i})$입니다.
:::

:::counterexample[$\operatorname{SO}(3)$ 전체 위의 판의 족]
$\operatorname{SO}(3)$ 전체는 고르게 덮여 있지 않습니다. 전체 위의 판의 족 $\mathcal{V}$가 있다고 해 봅시다. $\operatorname{SU}(2)$는 경로연결이고 따라서 연결입니다. 피복 사상의 (1)의 (iii)에 의해 $\operatorname{SU}(2) \subseteq V$인 판 $V \in \mathcal{V}$가 있어야 하고, 그러면 $V = \operatorname{SU}(2)$입니다. 그런데 판 위에서 $\Phi_{\mathrm{rot}}$는 단사여야 하는데 $\Phi_{\mathrm{rot}}(\mathbf{1}) = \Phi_{\mathrm{rot}}(-\mathbf{1})$입니다. 그래서 (1)은 점마다 열린집합을 따로 둡니다.
:::

## 확인 질문

:::check[$q_0 = \mathbf{1}, \mathbf{i}, \mathbf{j}, \mathbf{k}$에 대한 네 열린집합 $\mathcal{U}_0$은 $\operatorname{SO}(3)$을 덮는가?]
덮습니다. $Q = \Phi_{\mathrm{rot}}(q)$이고 $q = t\mathbf{1} + w_1\mathbf{i} + w_2\mathbf{j} + w_3\mathbf{k}$라 합시다. $t^2 + w_1^2 + w_2^2 + w_3^2 = 1$이므로 네 계수 가운데 $0$이 아닌 것이 있습니다. 예시에서처럼 $q_0$이 어떤 단위이면 $\mathcal{W}_0$은 그 단위의 계수가 양수인 곳이므로, $0$이 아닌 계수의 단위를 $q_0$으로 하면 $q$는 $\mathcal{W}_0$이나 $-\mathcal{W}_0$에 들고 $Q \in \mathcal{U}_0$입니다.
:::

:::check[$\gamma(t) = \operatorname{Rot}(e_3, \pi t)$의 들어올림 가운데 $-\mathbf{1}$에서 시작하는 것의 끝점은?]
$-\mathbf{k}$입니다. $\mathbf{1}$에서 시작하는 들어올림은 $\cos\frac{\pi t}{2}\,\mathbf{1} + \sin\frac{\pi t}{2}\,\mathbf{k}$이고 끝점은 $\mathbf{k}$입니다. (5)에 의해 $-\mathbf{1}$에서 시작하는 것은 이것의 부호를 바꾼 것입니다.
:::
