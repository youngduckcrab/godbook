---
title: SL(2, ℂ)는 로런츠 군의 피복 공간이다
title_en: SL(2, C) Covers the Restricted Lorentz Group
aliases: [로런츠 군의 두 겹 피복, 제한 로런츠 군의 기본군, SL(2 C)의 단일연결성, double cover of the Lorentz group, fundamental group of the restricted Lorentz group, SL(2 C) is simply connected]
kind: theorem
field: algebraic-topology
msc: ["57M10", "22E43", "83A05"]
level: undergrad
summary: 행렬식이 1 인 2 × 2 복소 행렬의 군은 3차원 공간과 특수 유니터리 군의 곱과 위상동형이어서 단일연결이다. 이 군은 제한 로런츠 군을 두 겹으로 덮고, 제한 로런츠 군의 기본군은 원소가 둘인 군이다. 공간을 한 바퀴 돌리는 경로는 로런츠 변환을 섞어 움직여도 풀리지 않고 두 바퀴 돌리는 경로는 풀린다.
requires: [hermitian-matrices-and-minkowski-space, sl2c-to-lorentz-group, sl2c-onto-the-lorentz-group, lorentz-group, orthochronous-lorentz-group, boost-rotation-decomposition, su2-to-so3, su2-covers-so3, conjugation-by-unit-quaternions, unit-quaternions, quaternion, rotation-about-an-axis, rotation-group, special-linear-group, special-unitary-group, matrix-space-metric, continuity-of-maps-into-rn, continuity-of-sum-and-product, continuity-agrees-with-analysis, power-function-is-continuous, composition-of-continuous-maps, product-topology, maps-into-a-product, homeomorphism, covering-map, path-lifting, lifting-correspondence, continuous-path, path-connected-space, path-homotopy, fundamental-group, fundamental-group-of-a-product, simply-connected-space, groups-of-small-order, group-isomorphism]
proof: full
sources:
  - ref: oblak-lorentz-celestial-sphere
    loc: "2.3.1절 Properties of SL(2, C), Lemma 와 그 증명, p.24; 2.3.2절 정리 (2.22), p.25"
    checked: original
    note: "출처는 행렬을 대각성분이 양수인 아래삼각행렬과 특수 유니터리 행렬의 곱으로 써서 연결이고 단일연결임을 보인다. 이 항목은 아래삼각행렬 대신 양의 정부호 에르미트 행렬을 쓴다. 정리 (2.22)는 SL(2, ℂ)가 제한 로런츠 군의 두 겹 피복이자 보편 피복이라고 진술한다. 출처의 증명은 준동형의 상과 핵을 구하는 것이고, 이 항목은 고르게 덮인 열린집합을 적어 피복 사상임을 확인한다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$SL_2(\mathbb{C})$는 [[special-linear-group|특수선형군]], $\operatorname{SU}(2)$는 [[special-unitary-group|특수 유니터리 군]], $\operatorname{SO}^{+}(1, 3)$은 [[orthochronous-lorentz-group|제한 로런츠 군]], $\operatorname{diag}(1, R)$은 [[lorentz-group|로런츠 군]]의 것이다. $\Phi$는 [[sl2c-to-lorentz-group|SL(2, ℂ)에서 로런츠 군으로]]의 준동형이고, [[sl2c-onto-the-lorentz-group|SL(2, ℂ)의 상과 부스트의 들어올림]]의 (4)에 의해 $\Phi : SL_2(\mathbb{C}) \to \operatorname{SO}^{+}(1, 3)$으로 본다. $P(u)$는 같은 항목의 것이다. $\mathbf{u} \in \mathbb{R}^3$이면 $\hat{u} = \bigl(\sqrt{1 + \lVert \mathbf{u} \rVert^2},\, \mathbf{u}\bigr)$로 둔다. $\operatorname{Rot}(\mathbf{e}, \theta)$는 [[rotation-about-an-axis|축과 각으로 정한 회전]], $\mathbf{1}$과 $\widehat{\mathbf{e}}$는 [[quaternion|사원수]]의 것이다. 행렬의 집합에는 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 거리를, 곱집합에는 [[product-topology|곱위상]]을 준다. 피복 사상은 [[covering-map|피복 사상]], 연속 경로는 [[continuous-path|연속 경로]], 경로 호모토픽은 [[path-homotopy|경로 호모토피와 경로류]], 기본군과 닫힌 연속 경로는 [[fundamental-group|기본군]], $y$에서 시작하는 들어올림은 [[path-lifting|경로 들어올림]]의 것이다.

1. ($SL_2(\mathbb{C})$의 모양) $(\mathbf{u}, p)$에서의 값이 $P(\hat{u})\,p$인 함수 $\mathbb{R}^3 \times \operatorname{SU}(2) \to SL_2(\mathbb{C})$는 [[homeomorphism|위상동형사상]]이다.
2. (단일연결) $SL_2(\mathbb{C})$는 [[simply-connected-space|단일연결 공간]]이다.
3. (두 겹 피복) $\Phi : SL_2(\mathbb{C}) \to \operatorname{SO}^{+}(1, 3)$은 피복 사상이고, 모든 $\Lambda \in \operatorname{SO}^{+}(1, 3)$ 위의 섬유 $\Phi^{-1}(\{\Lambda\})$는 원소가 정확히 둘이다.
4. (기본군) $\pi_1(\operatorname{SO}^{+}(1, 3), I_4)$는 원소가 정확히 둘이고 $\mathbb{Z}_2$와 [[group-isomorphism|동형]]이다. $\operatorname{SO}^{+}(1, 3)$은 단일연결이 아니다. $I_4$에서의 닫힌 연속 경로 $\gamma$가 상수 연속 경로와 경로 호모토픽인 것은 정확히 $I_2$에서 시작하는 $\gamma$의 들어올림이 $I_2$에서 끝날 때이고, 그렇지 않으면 그 들어올림은 $-I_2$에서 끝난다.
5. ($n$바퀴 도는 경로) $\mathbf{e} \in \mathbb{R}^3$이 단위벡터이고 $n$이 정수일 때, $t \in [0, 1]$에서의 값이 $\operatorname{diag}\bigl(1, \operatorname{Rot}(\mathbf{e}, 2\pi nt)\bigr)$인 $\operatorname{SO}^{+}(1, 3)$의 닫힌 연속 경로가 상수 연속 경로와 경로 호모토픽인 것은 정확히 $n$이 짝수일 때이다.
:::

:::english
Here $SL_2(\mathbb{C})$ is the special linear group, $\operatorname{SU}(2)$ the special unitary group, $\operatorname{SO}^{+}(1, 3)$ the restricted Lorentz group, and $\operatorname{diag}(1, R)$ is as in the definition of the Lorentz group. The homomorphism $\Phi$ from $SL_2(\mathbb{C})$ to the Lorentz group has image $\operatorname{SO}^{+}(1, 3)$, and we regard it as $\Phi : SL_2(\mathbb{C}) \to \operatorname{SO}^{+}(1, 3)$. The matrices $P(u)$ are the lifts of boosts. For $\mathbf{u} \in \mathbb{R}^3$ put $\hat{u} = \bigl(\sqrt{1 + \lVert \mathbf{u} \rVert^2},\, \mathbf{u}\bigr)$. The rotations $\operatorname{Rot}(\mathbf{e}, \theta)$ and the quaternions $\mathbf{1}$ and $\widehat{\mathbf{e}}$ are as usual. Sets of matrices carry the metric of the space of matrices, and products carry the product topology. Covering maps, continuous paths, path homotopy, the fundamental group, closed paths and the lift starting at $y$ are as usual.

1. (The shape of $SL_2(\mathbb{C})$) The function $\mathbb{R}^3 \times \operatorname{SU}(2) \to SL_2(\mathbb{C})$ with value $P(\hat{u})\,p$ at $(\mathbf{u}, p)$ is a homeomorphism.
2. (Simply connected) $SL_2(\mathbb{C})$ is a simply connected space.
3. (Double cover) $\Phi : SL_2(\mathbb{C}) \to \operatorname{SO}^{+}(1, 3)$ is a covering map, and the fibre $\Phi^{-1}(\{\Lambda\})$ over every $\Lambda \in \operatorname{SO}^{+}(1, 3)$ has exactly two elements.
4. (Fundamental group) $\pi_1(\operatorname{SO}^{+}(1, 3), I_4)$ has exactly two elements and is isomorphic to $\mathbb{Z}_2$. The space $\operatorname{SO}^{+}(1, 3)$ is not simply connected. A closed path $\gamma$ at $I_4$ is path homotopic to the constant path if and only if the lift of $\gamma$ starting at $I_2$ ends at $I_2$; otherwise that lift ends at $-I_2$.
5. (Paths turning $n$ times) Let $\mathbf{e} \in \mathbb{R}^3$ be a unit vector and $n$ an integer. The closed path in $\operatorname{SO}^{+}(1, 3)$ with value $\operatorname{diag}\bigl(1, \operatorname{Rot}(\mathbf{e}, 2\pi nt)\bigr)$ at $t \in [0, 1]$ is path homotopic to the constant path if and only if $n$ is even.
:::

## 직관

물체를 한 바퀴 돌리는 움직임은, 처음과 끝을 묶어 둔 채 조금씩 고쳐서는 없앨 수 없습니다. 두 바퀴 돌리는 것은 없앨 수 있습니다. 이것이 회전군의 기본군 이야기였습니다. 이제 중간에 부스트까지 해도 된다고 합시다. 움직일 여지가 훨씬 커졌으니 한 바퀴도 풀 수 있지 않을까요? 이 정리의 답은 여전히 풀 수 없다는 것입니다.

까닭은 부스트 쪽이 밋밋하기 때문입니다. 부스트는 $\mathbb{R}^3$의 벡터 하나로 정해지고, $\mathbb{R}^3$에는 걸릴 만한 구멍이 없습니다. 로런츠 변환을 부스트와 회전으로 나누어 놓으면 구멍에 관한 일은 모두 회전 쪽에서 일어납니다. $2 \times 2$ 행렬 쪽에서도 똑같이 나누어지므로, $\operatorname{SU}(2)$가 $\operatorname{SO}(3)$을 두 겹으로 덮는 그림에 $\mathbb{R}^3$을 곱한 것이 이 정리의 그림입니다.

## 증명

:::idea
부스트와 회전의 분해를 두 군에서 나란히 쓴다. 두 군은 각각 $\mathbb{R}^3 \times \operatorname{SU}(2)$, $\mathbb{R}^3 \times \operatorname{SO}(3)$과 위상동형이고, 그 사이에서 $\Phi$는 앞 인자를 그대로 두고 뒤 인자에 $\Phi_{\mathrm{rot}}$를 쓰는 함수이다.
:::

:::hint
$N = P(\hat{u})p$이면 $\Phi(N) = L_{\hat{u}}\operatorname{diag}(1, \Phi_{\mathrm{rot}}(p))$입니다. 회전군에서 고르게 덮인 열린집합 $\mathcal{U}_0$을 알면 로런츠 군에서는 어떤 집합을 잡으면 되겠습니까?
:::

:::proof
"상의 ($k$)"는 [[sl2c-onto-the-lorentz-group|SL(2, ℂ)의 상과 부스트의 들어올림]], "분해의 ($k$)"는 [[boost-rotation-decomposition|부스트와 회전으로 분해하기]]의 번호이다. $\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$은 [[conjugation-by-unit-quaternions|단위 사원수의 켤레 작용]]의 준동형이다. (1)의 함수를 $F$라 하자.

**(1)의 증명.** $\hat{u}$는 공간 성분이 $\mathbf{u}$이고 $q$의 값이 $-1$인 하나뿐인 미래 벡터이므로 상의 (3)에 의해 $F$는 전단사이다.

$P(\hat{u})$의 성분은 $\mathbf{u}$의 성분과 $\sqrt{1 + \lVert \mathbf{u} \rVert^2}$의 일차식에 $1/\sqrt{2(1 + \hat{u}_0)}$을 곱한 것이다. [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)–(4)에 의해 좌표와 $1 + \lVert \mathbf{u} \rVert^2$은 연속이고, 제곱근([[power-function-is-continuous|제곱근 함수의 연속]])과 $0$이 아닌 연속함수의 역수([[continuity-of-sum-and-product|연속함수의 몫]]의 (3))도 연속이며, 이 연속은 [[continuity-agrees-with-analysis|위상의 뜻의 연속]]과 같다. 이것을 [[composition-of-continuous-maps|합성]]하고 행렬 공간의 노름과 거리의 (3)의 (ii)와 (4)의 (i)을 쓰면 $\mathbf{u}$에서의 값이 $P(\hat{u})$인 함수는 연속이다. [[maps-into-a-product|곱의 사영]]은 연속이므로 다시 행렬 공간의 노름과 거리의 (4)의 (i)에 의해 $F$는 연속이다.

거꾸로 $N = F(\mathbf{u}, p)$라 하자. 상의 (3)에 의해 $H(\hat{u}) = NN^*$이므로 $\mathbf{u}$의 성분은 $NN^*$의 성분의 실수부와 허수부의 일차식이고 $N$에 대해 연속이다. 상의 (1)에 의해 $P(\hat{u})^{-1}$은 $-\mathbf{u}$로 만든 $P$이므로 $p = P(\hat{u})^{-1}N$도 $N$에 대해 연속이다. 곱으로 가는 함수의 (2)에 의해 $F$의 역함수는 연속이다.

**(2)의 증명.** [[simply-connected-space|단일연결 공간]]의 (4)의 (iii)에 의해 $\mathbb{R}$은 단일연결이므로, [[fundamental-group-of-a-product|곱공간의 기본군]]의 (5)의 (i)을 두 번 쓰면 $\mathbb{R} \times (\mathbb{R} \times \mathbb{R})$도 단일연결이다. $(a, (b, c))$를 $(a, b, c)$로 보내는 전단사는 $\mathbb{R}^3$으로 가는 위상동형사상이다. ℝᵐ 값 함수의 연속의 (1)에 의해 연속이고, 좌표 함수가 연속이므로 곱으로 가는 함수의 (2)에 의해 역함수도 연속이기 때문이다. 단일연결 공간의 (3)에 의해 $\mathbb{R}^3$은 단일연결이다. [[su2-covers-so3|SU(2) 는 SO(3) 의 피복 공간이다]]의 (4)에 의해 $\operatorname{SU}(2)$는 단일연결이므로 $\mathbb{R}^3 \times \operatorname{SU}(2)$도 단일연결이고, (1)에 의해 $SL_2(\mathbb{C})$도 그렇다.

**(3)의 증명.** $(\mathbf{u}, R)$에서의 값이 $L_{\hat{u}}\operatorname{diag}(1, R)$인 함수를 $G : \mathbb{R}^3 \times \operatorname{SO}(3) \to \operatorname{SO}^{+}(1, 3)$이라 하자. 분해의 (4)에 의해 $G$는 위상동형사상이다. 상의 (2)와 [[sl2c-to-lorentz-group|SL(2, ℂ)에서 로런츠 군으로]]의 (2), (5)에 의해 모든 $(\mathbf{u}, p)$에서
$$
\Phi(F(\mathbf{u}, p)) = G(\mathbf{u}, \Phi_{\mathrm{rot}}(p))
$$
이다. $\Phi$는 연속이고 상의 (4)에 의해 전사이며, $\Phi(N) = \Lambda$인 $N$은 정확히 둘이다.

$\Lambda = G(\mathbf{u}_0, Q_0) \in \operatorname{SO}^{+}(1, 3)$이라 하자. [[su2-to-so3|SU(2) 에서 SO(3) 로의 두 겹 준동형]]의 (2)에 의해 $\Phi_{\mathrm{rot}}(q_0) = Q_0$인 $q_0 \in \operatorname{SU}(2)$가 있다. SU(2) 는 SO(3) 의 피복 공간이다의 (1)에 의해 $Q_0$이 드는 열린집합 $\mathcal{U}_0$과 그 위의 판의 족 $\{\mathcal{W}_0, -\mathcal{W}_0\}$이 있다.
$$
\begin{aligned}
\mathcal{D} &= G(\mathbb{R}^3 \times \mathcal{U}_0), \\
\mathcal{V}_{\pm} &= F\bigl(\mathbb{R}^3 \times (\pm\mathcal{W}_0)\bigr)
\end{aligned}
$$
으로 둔다. 곱위상의 (4)에 의해 열린집합의 곱은 열려 있고 $F$와 $G$는 위상동형사상이므로 $\mathcal{D}$와 $\mathcal{V}_{+}$, $\mathcal{V}_{-}$는 열린집합이며 $\Lambda \in \mathcal{D}$이다. $\mathcal{W}_0$과 $-\mathcal{W}_0$이 서로소이므로 $\mathcal{V}_{+}$와 $\mathcal{V}_{-}$도 서로소이다. 위의 등식에 의해 $F(\mathbf{u}, p) \in \Phi^{-1}(\mathcal{D})$인 것은 정확히 $\Phi_{\mathrm{rot}}(p) \in \mathcal{U}_0$일 때이므로 $\mathcal{V}_{+} \cup \mathcal{V}_{-} = \Phi^{-1}(\mathcal{D})$이다. 끝으로 $\Phi_{\mathrm{rot}}$는 $\pm\mathcal{W}_0$에서 $\mathcal{U}_0$으로 가는 위상동형사상을 주므로, 곱으로 가는 함수의 (2)에 의해 $(\mathbf{u}, p)$를 $(\mathbf{u}, \Phi_{\mathrm{rot}}(p))$로 보내는 함수는 $\mathbb{R}^3 \times (\pm\mathcal{W}_0)$에서 $\mathbb{R}^3 \times \mathcal{U}_0$으로 가는 위상동형사상이다. 앞뒤에 $F^{-1}$과 $G$를 합성하면 $\Phi$가 $\mathcal{V}_{\pm}$에서 $\mathcal{D}$로 가는 위상동형사상을 준다. 따라서 $\{\mathcal{V}_{+}, \mathcal{V}_{-}\}$는 $\mathcal{D}$ 위의 판의 족이고, $\Phi$는 피복 사상이다.

**(4)의 증명.** (2)에 의해 $SL_2(\mathbb{C})$는 경로연결이고 기본군의 원소가 하나뿐이므로, [[lifting-correspondence|들어올림 대응]]의 (4)에 의해 $[\gamma]$를 $I_2$에서 시작하는 $\gamma$의 들어올림의 끝점으로 보내는 함수
$$
\pi_1(\operatorname{SO}^{+}(1, 3), I_4) \to \{I_2, -I_2\}
$$
는 전단사이다. 따라서 이 기본군은 원소가 둘이고, [[groups-of-small-order|위수가 작은 군의 분류]]의 (4)에 의해 $\mathbb{Z}_2$와 동형이다. 원소가 하나가 아니므로 $\operatorname{SO}^{+}(1, 3)$은 단일연결이 아니다. 상수 연속 경로의 들어올림은 경로 들어올림의 (4)에 의해 $I_2$에서 끝나므로, 전단사라는 것에서 마지막 문장이 나온다.

**(5)의 증명.** [[unit-quaternions|단위 사원수와 SU(2)]]의 (5)에 의해 $t$에서의 값이
$$
\begin{aligned}
\sigma(t) &= \cos(\pi nt)\,\mathbf{1} \\
&\quad + \sin(\pi nt)\,\widehat{\mathbf{e}}
\end{aligned}
$$
인 함수는 $SL_2(\mathbb{C})$의 연속 경로이고 $\sigma(0) = I_2$이다. SU(2) 에서 SO(3) 로의 두 겹 준동형의 (1)과 SL(2, ℂ)에서 로런츠 군으로의 (5)에 의해 $\Phi(\sigma(t))$는 주어진 경로의 값이다. 따라서 주어진 경로는 연속이고 $\sigma$는 $I_2$에서 시작하는 그 들어올림이다. 끝점 $\sigma(1) = \cos(\pi n)\mathbf{1}$은 $n$이 짝수이면 $I_2$이고 홀수이면 $-I_2$이므로 (4)를 쓴다.
:::

## 예시와 반례

:::example[부스트의 경로는 닫혀 있으면 풀린다]
$t$에서의 값이 늘 부스트인 닫힌 연속 경로 $\gamma(t) = L_{u(t)}$를 생각합시다. $\gamma(0) = \gamma(1) = I_4$라 합시다. $P(u(t))$는 $I_2$에서 시작하는 들어올림이고 양의 정부호 행렬만 지나므로 $-I_2$에서 끝날 수 없습니다. (4)에 의해 이런 경로는 모두 상수 연속 경로와 경로 호모토픽입니다.
:::

:::example[회전하면서 부스트하는 경로]
$n$이 정수이고 $\chi(t)$가 $\chi(0) = \chi(1) = 0$인 연속함수일 때, 값이 $L(\chi(t), \mathbf{e}_1)\operatorname{diag}(1, \operatorname{Rot}(\mathbf{e}_1, 2\pi nt))$인 닫힌 경로를 봅시다. [[sl2c-onto-the-lorentz-group|SL(2, ℂ)의 상과 부스트의 들어올림]]의 (5)에 의해 들어올림은 대각성분이 $\exp(\chi(t)/2)\exp(i\pi nt)$와 그 역수인 대각행렬이고 $t = 1$에서 $(-1)^nI_2$입니다. 중간에 부스트를 얼마나 섞든 풀리는지는 $n$이 짝수인지로만 정해집니다.
:::

:::counterexample[두 겹으로 덮는다고 두 벌로 나뉘지는 않는다]
$SL_2(\mathbb{C})$가 제한 로런츠 군을 두 겹으로 덮지만, $\operatorname{SO}^{+}(1, 3)$과 두 점의 곱 $\operatorname{SO}^{+}(1, 3) \times \{1, -1\}$과 위상동형인 것은 아닙니다. 뒤의 공간은 경로연결이 아니고 $SL_2(\mathbb{C})$는 경로연결입니다. 그래서 $\Lambda$마다 두 원상 가운데 하나를 $\Lambda$에 대해 연속이 되게 고르는 방법은 없습니다. 그런 방법이 있으면 한 바퀴 도는 경로를 들어올린 것이 닫힌 경로가 되어 (5)와 어긋납니다.
:::

## 확인 질문

:::check[로런츠 군 $\operatorname{O}(1, 3)$ 전체의 네 조각은 모두 기본군이 같은가?]
같습니다. 나머지 세 조각은 행렬 $A$ 하나를 곱한 $\{A\Lambda : \Lambda \in \operatorname{SO}^{+}(1, 3)\}$ 꼴이고, $A$를 곱하는 함수는 연속이며 역함수는 $A^{-1}$을 곱하는 것입니다. 그래서 네 조각은 서로 위상동형입니다.
:::

:::check[$SL_2(\mathbb{C})$는 콤팩트인가?]
아닙니다. 대각성분이 $r$과 $1/r$인 대각행렬은 $r > 0$을 키우면 노름이 얼마든지 커집니다. (1)에서도 $\mathbb{R}^3$이라는 인자가 콤팩트하지 않습니다.
:::
