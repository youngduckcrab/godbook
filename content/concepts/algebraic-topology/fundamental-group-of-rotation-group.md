---
title: SO(3) 의 기본군
title_en: The Fundamental Group of SO(3)
aliases: [회전군의 기본군, 두 바퀴 돌리기, 한 바퀴는 풀리지 않고 두 바퀴는 풀린다, fundamental group of the rotation group, Dirac belt trick]
kind: theorem
field: algebraic-topology
msc: ["57M05", "22E15"]
level: undergrad
summary: 회전군 SO(3) 의 기본군은 원소가 정확히 둘인 군이다. 닫힌 연속 경로가 어느 원소인지는 단위 사원수로 들어올렸을 때 끝점이 1 인지 −1 인지로 읽는다. 한 축 둘레로 한 바퀴 도는 경로는 상수 연속 경로와 경로 호모토픽이 아니고 두 바퀴 도는 경로는 경로 호모토픽이며, 축을 바꾸어도 같은 경로류이다.
requires: [unit-quaternions, conjugation-by-unit-quaternions, su2-to-so3, su2-covers-so3, rotation-group, rotation-about-an-axis, rotation-group-is-path-connected, closed-matrix-group, matrix-space-metric, continuity-of-maps-into-rn, group, subgroup, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, groups-of-small-order, number-groups, power-in-a-group, periodicity-of-trigonometric-functions, definition-of-pi, cosine-and-sine, injective-surjective-bijective, even-and-odd, composition-of-continuous-maps, continuous-path, path-connected-space, path-homotopy, fundamental-group, change-of-base-point, covering-map, path-lifting, lifting-correspondence, simply-connected-space, fundamental-group-of-circle]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "8절 Universal covering spaces of topological groups, Lemma 8.3 과 그 증명, p.28; Lemma 8.2, p.28"
    checked: original
    note: "Lemma 8.3 은 π₁(SO(3), E) = {±1} 이 닫힌 경로 ω(t) = πα(t) 로 생성된다고 진술한다. 여기서 α(t) = cos(πt) + sin(πt)k 이고 ω(t) 는 z축 둘레의 각 2πt 인 회전이다. (1), (2)와 (3)의 u = e₃, n = 1 인 경우에 있는 것이다. 출처는 군의 구조를 보편 피복 공간의 곱에서 얻고, 그 앞의 Lemma 8.2 가 경로의 이음과 점마다의 곱이 호모토픽임을 보인다. 이 항목은 들어올림의 끝점이 곱을 지킨다는 것을 직접 확인한다. Lemma 8.3 다음의 문단은 n ≥ 3 인 SO(n) 을 말하는데 이 강의는 다루지 않는다."
  - ref: etingof-lie-groups
    loc: "3.2절 Coverings of Lie groups, Proposition 3.5 (ii), p.24; Exercise 3.9 (ii)와 그 뒤의 문단, p.24"
    checked: original
    note: "Exercise 3.9 (ii) 는 π₁(SO(3)) = Z/2 를 끌어내라고 한다. (2)에 있는 것이다. Proposition 3.5 (ii) 는 보편 피복 사상의 핵이 π₁(G) 와 자연스럽게 동형이라는 진술이고 증명은 Exercise 3.6 으로 남긴다. (2)는 그 G = SO(3) 인 경우이다. 뒤의 문단은 이 사실을 보여 주는 것으로 'the famous Dirac belt trick' 을 든다. 직관의 띠 이야기는 이것이다."
  - ref: hall-groups-and-representations
    loc: "5장 9.1절 Examples, p.95"
    checked: original
    note: "출처는 SO(3) 의 보편 피복이 SU(2) 이고 n ≥ 3 인 SO(n) 의 보편 피복은 두 겹이라고 적는다. (5)의 뒤 문장, 곧 SO(3) 이 단일연결이 아니라는 것에 있는 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$과 사원수의 기호 $\mathbf{1}$, $\widehat{u}$는 [[conjugation-by-unit-quaternions|단위 사원수의 켤레 작용]]에서와 같고, $\operatorname{Rot}(u, \theta)$는 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 것이다. $\Phi_{\mathrm{rot}}$는 [[su2-covers-so3|SU(2) 는 SO(3) 의 피복 공간이다]]에 의해 피복 사상이다. 연속 경로, 이은 연속 경로 $\gamma \ast \delta$, 상수 연속 경로는 [[continuous-path|연속 경로]]의 것이고, 경로 호모토픽과 경로류 $[\gamma]$는 [[path-homotopy|경로 호모토피와 경로류]], 닫힌 연속 경로와 기본군은 [[fundamental-group|기본군]]의 것이다. 밑점은 단위행렬 $I_3$으로 한다.

**들어올림의 끝점.** 피복 사상 $\Phi_{\mathrm{rot}}$와 점 $\mathbf{1}$에 대한 [[lifting-correspondence|들어올림 대응]]을
$$
\phi_{\mathbf{1}} : \pi_1(\operatorname{SO}(3), I_3) \to \{\mathbf{1}, -\mathbf{1}\}
$$
로 쓴다. 곧 $\phi_{\mathbf{1}}([\gamma])$는 $\mathbf{1}$에서 시작하는 $\gamma$의 들어올림의 끝점이다. $\{\mathbf{1}, -\mathbf{1}\} = \operatorname{Ker} \Phi_{\mathrm{rot}}$는 $\operatorname{SU}(2)$의 부분군이다.

**$n$바퀴 도는 경로.** 단위벡터 $u \in \mathbb{R}^3$과 정수 $n$에 대하여 $t \in [0, 1]$에서의 값이
$$
\varrho_{u,n}(t) = \operatorname{Rot}(u, 2\pi n t)
$$
인 함수 $\varrho_{u,n} : [0, 1] \to \operatorname{SO}(3)$을 둔다.

1. (전단사) $\phi_{\mathbf{1}}$은 전단사이다. 따라서 $\pi_1(\operatorname{SO}(3), I_3)$의 원소는 정확히 둘이다. $I_3$에서의 닫힌 연속 경로 $\gamma$가 상수 연속 경로와 경로 호모토픽인 것은 정확히 $\mathbf{1}$에서 시작하는 $\gamma$의 들어올림이 $\mathbf{1}$에서 끝날 때이다.
2. (군의 동형) $\phi_{\mathbf{1}}$은 군 $\pi_1(\operatorname{SO}(3), I_3)$에서 군 $\{\mathbf{1}, -\mathbf{1}\}$로의 [[group-isomorphism|동형사상]]이다. 따라서 $\pi_1(\operatorname{SO}(3), I_3) \cong \mathbb{Z}_2$이고, $I_3$에서의 모든 닫힌 연속 경로 $\gamma$에서 $\gamma \ast \gamma$는 상수 연속 경로와 경로 호모토픽이다.
3. ($n$바퀴) $\varrho_{u,n}$은 $I_3$에서의 닫힌 연속 경로이고, $\mathbf{1}$에서 시작하는 그 들어올림은 $t$에서의 값이
   $$
   \cos(\pi n t)\,\mathbf{1} + \sin(\pi n t)\,\widehat{u}
   $$
   인 함수이다. 그 끝점은 $n$이 짝수이면 $\mathbf{1}$, 홀수이면 $-\mathbf{1}$이다. 따라서 $\varrho_{u,n}$이 상수 연속 경로와 경로 호모토픽인 것은 정확히 $n$이 짝수일 때이다. 특히 한 바퀴 도는 경로 $\varrho_{u,1}$은 그렇지 않고, 두 바퀴 도는 경로 $\varrho_{u,2} = \varrho_{u,1} \ast \varrho_{u,1}$은 그렇다.
4. (축과 무관) $u$, $u'$이 단위벡터이고 $m$, $n$이 정수이면, $\varrho_{u,m}$이 $\varrho_{u',n}$과 경로 호모토픽인 것은 정확히 $m - n$이 짝수일 때이다. 특히 한 바퀴 도는 경로는 축이 무엇이든 모두 같은 경로류이고, 이것이 $\pi_1(\operatorname{SO}(3), I_3)$에서 항등원이 아닌 하나뿐인 원소이다.
5. (다른 밑점) 모든 $Q \in \operatorname{SO}(3)$에서 $\pi_1(\operatorname{SO}(3), Q) \cong \mathbb{Z}_2$이다. 따라서 $\operatorname{SO}(3)$은 [[simply-connected-space|단일연결 공간]]이 아니다.
:::

:::english
$\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$ and the quaternion symbols $\mathbf{1}$, $\widehat{u}$ are as in the entry on conjugation by unit quaternions, and $\operatorname{Rot}(u, \theta)$ is the rotation given by an axis and an angle. By the entry on the covering of $\operatorname{SO}(3)$, $\Phi_{\mathrm{rot}}$ is a covering map. Paths, concatenation $\gamma \ast \delta$, constant paths, path homotopy, path classes $[\gamma]$, loops and the fundamental group are those of the corresponding entries. The base point is the identity matrix $I_3$.

**Endpoint of the lift.** The lifting correspondence of the covering map $\Phi_{\mathrm{rot}}$ and the point $\mathbf{1}$ is written $\phi_{\mathbf{1}} : \pi_1(\operatorname{SO}(3), I_3) \to \{\mathbf{1}, -\mathbf{1}\}$. Thus $\phi_{\mathbf{1}}([\gamma])$ is the endpoint of the lift of $\gamma$ starting at $\mathbf{1}$. $\{\mathbf{1}, -\mathbf{1}\} = \operatorname{Ker} \Phi_{\mathrm{rot}}$ is a subgroup of $\operatorname{SU}(2)$.

**Paths turning $n$ times.** For a unit vector $u \in \mathbb{R}^3$ and an integer $n$, let $\varrho_{u,n} : [0, 1] \to \operatorname{SO}(3)$ be the function whose value at $t \in [0, 1]$ is $\varrho_{u,n}(t) = \operatorname{Rot}(u, 2\pi n t)$.

1. (Bijection) $\phi_{\mathbf{1}}$ is a bijection. Hence $\pi_1(\operatorname{SO}(3), I_3)$ has exactly two elements. A loop $\gamma$ based at $I_3$ is path homotopic to the constant path exactly when the lift of $\gamma$ starting at $\mathbf{1}$ ends at $\mathbf{1}$.
2. (Isomorphism of groups) $\phi_{\mathbf{1}}$ is an isomorphism from the group $\pi_1(\operatorname{SO}(3), I_3)$ to the group $\{\mathbf{1}, -\mathbf{1}\}$. Hence $\pi_1(\operatorname{SO}(3), I_3) \cong \mathbb{Z}_2$, and for every loop $\gamma$ based at $I_3$, $\gamma \ast \gamma$ is path homotopic to the constant path.
3. ($n$ turns) $\varrho_{u,n}$ is a loop based at $I_3$, and its lift starting at $\mathbf{1}$ is the function whose value at $t$ is $\cos(\pi n t)\,\mathbf{1} + \sin(\pi n t)\,\widehat{u}$. Its endpoint is $\mathbf{1}$ if $n$ is even and $-\mathbf{1}$ if $n$ is odd. Hence $\varrho_{u,n}$ is path homotopic to the constant path exactly when $n$ is even. In particular the path $\varrho_{u,1}$ turning once is not, and the path $\varrho_{u,2} = \varrho_{u,1} \ast \varrho_{u,1}$ turning twice is.
4. (Independence of the axis) If $u$, $u'$ are unit vectors and $m$, $n$ are integers, then $\varrho_{u,m}$ is path homotopic to $\varrho_{u',n}$ exactly when $m - n$ is even. In particular the paths turning once all belong to the same path class whatever the axis, and this is the only element of $\pi_1(\operatorname{SO}(3), I_3)$ other than the identity.
5. (Other base points) $\pi_1(\operatorname{SO}(3), Q) \cong \mathbb{Z}_2$ for every $Q \in \operatorname{SO}(3)$. Hence $\operatorname{SO}(3)$ is not a simply connected space.
:::

## 직관

물체를 한 축 둘레로 한 바퀴 돌리면 처음 자세로 돌아옵니다. 그 움직임 전체를 하나의 닫힌 연속 경로로 봅시다. 처음과 끝의 자세는 묶어 두고 중간의 움직임만 조금씩 고쳐서, 아예 움직이지 않는 경로로 바꿀 수 있을까요? 한 바퀴는 안 되고 두 바퀴는 됩니다.

까닭은 사원수에서 보입니다. 회전의 각은 사원수의 각의 두 배입니다. 회전이 한 바퀴를 도는 동안 사원수는 구면 위에서 $\mathbf{1}$에서 맞은편 $-\mathbf{1}$까지 갑니다. 움직임을 연속으로 고쳐도 끝점은 $\mathbf{1}$과 $-\mathbf{1}$ 가운데 하나여야 하므로 한쪽에서 다른 쪽으로 건너뛸 수 없습니다. 두 바퀴를 돌면 사원수도 $\mathbf{1}$로 돌아와 닫힌 연속 경로가 되고, 구면 위의 닫힌 연속 경로는 한 점으로 줄어듭니다.

띠로 비유할 수 있습니다. 띠의 한쪽 끝을 벽에 붙이고 다른 쪽 끝을 든 채, 띠를 따라가며 자세가 어떻게 바뀌는지 읽으면 회전의 연속 경로가 됩니다. 손에 든 끝을 두 바퀴 비튼 뒤 그 끝의 방향은 그대로 두고 자리만 옮겨 띠를 넘기면 비틀림이 풀립니다. 한 바퀴만 비튼 것은 그렇게 풀리지 않습니다. 비유가 정리와 맞는 곳은 끝의 방향을 바꾸지 않는다는 조건이고, 이것이 경로 호모토피에서 두 끝점을 고정하는 것에 해당합니다.

평면의 회전에서는 이런 일이 없습니다. 원 $\mathbb{T}$에서는 두 바퀴도 세 바퀴도 줄어들지 않습니다. 공간에서는 축을 기울일 수 있다는 점이 다릅니다. 아래의 첫 예시에서 축을 $e_3$에서 $-e_3$까지 기울여 보면 두 바퀴가 풀리는 것을 사원수 없이도 볼 수 있습니다.

## 증명

:::idea
$\operatorname{SU}(2)$가 단일연결이므로 들어올림 대응은 전단사이다. 곱을 지키는지 보려면 이은 경로를 들어올린다. 앞 경로의 들어올림이 $p$에서 끝나면 뒤 경로는 $p$에서 시작하여 들어올려야 하는데, $p$가 핵에 들므로 $\mathbf{1}$에서 시작하는 들어올림에 $p$를 곱하면 된다.
:::

:::hint
(2)에서 $\tilde\delta$가 $\mathbf{1}$에서 시작하는 $\delta$의 들어올림이고 $p \in \{\mathbf{1}, -\mathbf{1}\}$이면, $t$에서의 값이 $p\,\tilde\delta(t)$인 함수는 어떤 경로의 들어올림인가?
:::

:::hint
(3)의 들어올림은 반각 공식에서 바로 읽힌다. $\theta = 2\pi n t$를 넣는다.
:::

:::proof
아래에서 "들어올림"은 $\Phi_{\mathrm{rot}}$를 통한 것이다.

**(1)의 증명.** [[su2-covers-so3|SU(2) 는 SO(3) 의 피복 공간이다]]의 (2)에 의해 $I_3$ 위의 섬유는 $\{\mathbf{1}, -\mathbf{1}\}$이고 원소가 둘이다. 같은 항목의 (4)에 의해 $\operatorname{SU}(2)$는 단일연결이므로, 경로연결이고 $\pi_1(\operatorname{SU}(2), \mathbf{1})$의 원소는 하나뿐이다. 따라서 [[lifting-correspondence|들어올림 대응]]의 (4)에 의해 $\phi_{\mathbf{1}}$은 전단사이다. $I_3$의 상수 연속 경로 $c$의, $\mathbf{1}$에서 시작하는 들어올림은 $\mathbf{1}$의 상수 연속 경로이므로([[path-lifting|경로 들어올림]]의 (4)) $\phi_{\mathbf{1}}([c]) = \mathbf{1}$이다. $\phi_{\mathbf{1}}$이 단사이므로 $[\gamma] = [c]$인 것은 정확히 $\phi_{\mathbf{1}}([\gamma]) = \mathbf{1}$일 때이다. $[\gamma] = [c]$는 $\gamma$가 $c$와 경로 호모토픽이라는 말이다([[fundamental-group|기본군]]의 (1)).

**(2)의 증명.** $a = [\gamma]$, $b = [\delta]$가 $\pi_1(\operatorname{SO}(3), I_3)$의 원소라 하고 $p = \phi_{\mathbf{1}}(a)$라 하자. $\tilde\delta$를 $\mathbf{1}$에서 시작하는 $\delta$의 들어올림이라 하고, $t \in [0, 1]$에서의 값이 $p\,\tilde\delta(t)$인 함수 $\tau$를 보자. 왼쪽에 $p$를 곱하는 함수는 [[closed-matrix-group|닫힌 행렬군]]의 (5)의 (ii)에 의해 연속이므로 $\tau$는 연속이다. $p \in \operatorname{Ker} \Phi_{\mathrm{rot}}$이므로
$$
\begin{aligned}
\Phi_{\mathrm{rot}}(\tau(t)) &= \Phi_{\mathrm{rot}}(p)\,\Phi_{\mathrm{rot}}(\tilde\delta(t)) \\
&= \delta(t)
\end{aligned}
$$
이다. $\tau(0) = p\mathbf{1} = p$이므로 $\tau$는 $p$에서 시작하는 $\delta$의 들어올림이다. 들어올림 대응의 (7)에 의해 $\phi_{\mathbf{1}}(ab)$는 $\tau$의 끝점이므로
$$
\begin{aligned}
\phi_{\mathbf{1}}(ab) &= p\,\tilde\delta(1) \\
&= \phi_{\mathbf{1}}(a)\,\phi_{\mathbf{1}}(b)
\end{aligned}
$$
이다. 따라서 $\phi_{\mathbf{1}}$은 준동형이고, (1)에 의해 전단사이므로 동형사상이다. $\pi_1(\operatorname{SO}(3), I_3)$은 원소가 $2$개인 군이므로 [[groups-of-small-order|위수가 작은 군의 분류]]의 (4)에 의해 $\mathbb{Z}_2$와 동형이다. 또 $(-\mathbf{1})(-\mathbf{1}) = \mathbf{1}$이므로 모든 $a = [\gamma]$에서 $\phi_{\mathbf{1}}(aa) = \phi_{\mathbf{1}}(a)^2 = \mathbf{1}$이다. $aa = [\gamma \ast \gamma]$이므로 (1)에 의해 $\gamma \ast \gamma$는 상수 연속 경로와 경로 호모토픽이다.

**(3)의 증명.** 실수 $\varphi$에서의 값이 $h(\varphi) = (\cos\varphi)\mathbf{1} + (\sin\varphi)\widehat{u}$인 함수 $h : \mathbb{R} \to \operatorname{SU}(2)$는 [[unit-quaternions|단위 사원수와 SU(2)]]의 (5)에 의해 연속인 군 준동형이다. $t \in [0, 1]$에서의 값이 $\sigma(t) = h(\pi n t)$인 함수 $\sigma$는 연속이고 $\sigma(0) = h(0) = \mathbf{1}$이다. [[su2-to-so3|SU(2) 에서 SO(3) 로의 두 겹 준동형]]의 (1)에 $\theta = 2\pi n t$를 넣으면 $\Phi_{\mathrm{rot}}(\sigma(t)) = \operatorname{Rot}(u, 2\pi n t) = \varrho_{u,n}(t)$이다. 따라서 $\varrho_{u,n}$은 연속이고, $\sigma$는 $\mathbf{1}$에서 시작하는 $\varrho_{u,n}$의 들어올림이다. $\varrho_{u,n}(0) = \operatorname{Rot}(u, 0) = I_3$이고, [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (5)의 (iii)에 의해 $\varrho_{u,n}(1) = \operatorname{Rot}(u, 2\pi n) = I_3$이므로 $\varrho_{u,n}$은 닫힌 연속 경로이다.

[[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $\cos\pi = -1$, $\sin\pi = 0$이므로 $h(\pi) = -\mathbf{1}$이다. $h$가 덧셈군 $\mathbb{R}$에서 나가는 준동형이므로 $\sigma(1) = h(\pi n) = h(\pi)^n = (-\mathbf{1})^n$이다([[group-homomorphism|군 준동형]]의 (3)). $(-\mathbf{1})^2 = \mathbf{1}$이므로 이것은 $n$이 짝수이면 $\mathbf{1}$, 홀수이면 $-\mathbf{1}$이다. (1)에 의해 $\varrho_{u,n}$이 상수 연속 경로와 경로 호모토픽인 것은 정확히 $n$이 짝수일 때이다.

끝으로 $0 \le t \le \frac{1}{2}$이면 $\varrho_{u,1}(2t) = \operatorname{Rot}(u, 4\pi t) = \varrho_{u,2}(t)$이고, $\frac{1}{2} \le t \le 1$이면
$$
\begin{aligned}
\varrho_{u,1}(2t - 1) &= \operatorname{Rot}(u, 4\pi t - 2\pi) \\
&= \operatorname{Rot}(u, 4\pi t) \\
&= \varrho_{u,2}(t)
\end{aligned}
$$
이다. 따라서 $\varrho_{u,1} \ast \varrho_{u,1} = \varrho_{u,2}$이다.

**(4)의 증명.** (3)에 의해 $\phi_{\mathbf{1}}([\varrho_{u,m}]) = (-\mathbf{1})^m$이고 $\phi_{\mathbf{1}}([\varrho_{u',n}]) = (-\mathbf{1})^n$이다. $-\mathbf{1} \ne \mathbf{1}$이므로 두 값이 같은 것은 정확히 $m$과 $n$이 둘 다 짝수이거나 둘 다 홀수일 때, 곧 $m - n$이 짝수일 때이다. $\phi_{\mathbf{1}}$이 단사이므로 이것이 두 경로가 경로 호모토픽일 조건이다. $m = n = 1$이면 뒤의 문장이 나온다. $[\varrho_{u,1}]$은 (3)에 의해 항등원이 아니고, 기본군의 원소는 둘뿐이다.

**(5)의 증명.** [[rotation-group-is-path-connected|회전군의 경로연결성]]의 (2)에 의해 $\operatorname{SO}(3)$은 경로연결이다. 따라서 [[change-of-base-point|밑점 바꾸기]]의 (7)과 (2)에 의해 $\pi_1(\operatorname{SO}(3), Q) \cong \pi_1(\operatorname{SO}(3), I_3) \cong \mathbb{Z}_2$이다. 이 군의 원소는 둘이므로 단일연결 공간의 조건 (ii)가 성립하지 않는다.
:::

## 예시와 반례

:::example[축을 기울여 두 바퀴 풀기]
$s \in [0, 1]$마다 $u_s = (\sin \pi s,\ 0,\ \cos \pi s)$라 합시다. $u_s$는 단위벡터이고 $u_0 = e_3$, $u_1 = -e_3$입니다. $(t, s)$에서의 값이
$$
F(t, s) = \operatorname{Rot}(u_s, 2\pi t)
$$
인 함수를 봅시다. 성분이 $t$와 $s$의 연속함수의 합과 곱이므로 $F$는 연속입니다. 모든 $s$에서 $F(0, s) = F(1, s) = I_3$입니다. 그래서 $F$는 $\varrho_{e_3, 1}$에서 $\varrho_{-e_3, 1}$로의 경로 호모토피입니다. 그런데 $\operatorname{Rot}(-e_3, 2\pi t) = \operatorname{Rot}(e_3, -2\pi t) = \operatorname{Rot}(e_3, 2\pi(1 - t))$이므로 $\varrho_{-e_3, 1}$은 $\varrho_{e_3, 1}$을 거꾸로 가는 경로입니다. 한 바퀴의 경로류 $a$가 자신의 역원과 같으니 $a^2$은 항등원입니다. 이 계산은 두 바퀴가 풀린다는 것만 보여 주고, 한 바퀴가 풀리지 않는다는 것은 보여 주지 않습니다.
:::

:::example[세 축의 반 바퀴를 이은 경로]
$I_3$에서 출발하여 $e_1$, $e_2$, $e_3$ 둘레로 차례로 반 바퀴씩 돌립니다. 나중에 하는 회전을 왼쪽에 곱하므로 세 구간의 식은 $\operatorname{Rot}(e_1, \pi t)$, $\operatorname{Rot}(e_2, \pi t)\operatorname{Rot}(e_1, \pi)$, $\operatorname{Rot}(e_3, \pi t)\operatorname{Rot}(e_2, \pi)\operatorname{Rot}(e_1, \pi)$입니다. 세 회전의 곱은 $I_3$이므로 닫힌 연속 경로입니다.

$\mathbf{1}$에서 시작하는 들어올림은 $\mathbf{i}$, $\mathbf{j}\mathbf{i} = -\mathbf{k}$를 거쳐 $\mathbf{k}(-\mathbf{k}) = \mathbf{1}$에서 끝납니다. 이 경로는 상수 연속 경로와 경로 호모토픽입니다. 순서를 $e_3$, $e_2$, $e_1$로 바꾸면 들어올림은 $\mathbf{i}\mathbf{j}\mathbf{k} = -\mathbf{1}$에서 끝나고, 이 경로는 한 바퀴 도는 경로와 같은 경로류입니다. 지나는 회전의 끝 자세만 보아서는 둘을 구별할 수 없습니다.
:::

:::counterexample[축을 $e_3$으로 묶어 둔 두 바퀴]
축이 $e_3$인 회전 전체의 집합을 $A$라 하고 부분공간 위상을 줍시다. $Q \in A$에서의 값이 $Q_{1,1} + Q_{2,1}\,i$인 함수 $A \to \mathbb{T}$는 연속이고, $\operatorname{Rot}(e_3, \theta)$를 $\exp(i\theta)$로 보냅니다. $\varrho_{e_3, 2}$가 $A$ 안에서 상수 연속 경로와 경로 호모토픽이라면, 이 함수와 합성한 $\mathbb{T}$의 두 바퀴 경로도 그래야 합니다. [[fundamental-group-of-circle|원의 기본군]]의 (1), (2)에 의해 그렇지 않습니다. (3)의 경로 호모토피는 축이 다른 회전을 반드시 지나갑니다.
:::

## 확인 질문

:::check[$t$에서의 값이 $\operatorname{Rot}(e_3, \pi t)$인 경로와 $\operatorname{Rot}(e_3, -\pi t)$인 경로는 경로 호모토픽인가?]
아닙니다. 둘 다 $I_3$에서 $\operatorname{Rot}(e_3, \pi)$로 갑니다. 앞의 것에 뒤의 것을 거꾸로 이은 닫힌 연속 경로를 보면, 앞부분에서 각이 $0$에서 $\pi$까지 늘고 뒷부분에서 $-\pi$에서 $0$까지 늡니다. $\operatorname{Rot}(e_3, \pi) = \operatorname{Rot}(e_3, -\pi)$이므로 이것은 $\varrho_{e_3, 1}$입니다. 두 경로가 경로 호모토픽이라면 이 닫힌 연속 경로는 상수 연속 경로와 경로 호모토픽이어야 하는데 (3)과 어긋납니다. 왼쪽으로 반 바퀴와 오른쪽으로 반 바퀴는 끝 자세가 같아도 다른 움직임입니다.
:::

:::check[$e_1$ 둘레로 세 바퀴, $e_2$ 둘레로 두 바퀴, $e_3$ 둘레로 한 바퀴를 이어 돌면 풀리는가?]
풀립니다. 세 경로 $\varrho_{e_1, 3}$, $\varrho_{e_2, 2}$, $\varrho_{e_3, 1}$은 모두 $I_3$에서의 닫힌 연속 경로이고, (2)와 (3)에 의해 이은 경로의 $\phi_{\mathbf{1}}$의 값은 $(-\mathbf{1})(\mathbf{1})(-\mathbf{1}) = \mathbf{1}$입니다. 바퀴 수의 합 $6$이 짝수인지만 보면 됩니다.
:::
