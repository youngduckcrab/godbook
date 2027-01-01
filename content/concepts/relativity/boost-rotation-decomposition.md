---
title: 부스트와 회전으로 분해하기
title_en: Decomposition into a Boost and a Rotation
aliases: [로런츠 변환의 분해, 로런츠 변환의 극분해, 부스트 회전 분해, boost-rotation decomposition, polar decomposition of a Lorentz transformation]
kind: theorem
field: relativity
msc: ["83A05", "22E43", "15A23"]
level: undergrad
summary: 시간 방향을 지키는 로런츠 변환은 부스트 하나와 공간의 직교변환 하나의 곱으로 꼭 한 가지로 쓰이고, 이것은 행렬의 극분해와 같다. 그래서 제한 로런츠 군은 ℝⁿ 과 회전군의 곱과 위상동형이고 경로연결이다. 길이가 1 인 두 미래 벡터는 제한 로런츠 변환으로 서로 옮겨진다.
requires: [minkowski-form, causal-vectors, lorentz-group, orthochronous-lorentz-group, lorentz-boost, rotation-group, rotation-group-is-path-connected, positive-semidefinite-square-root, polar-decomposition, matrix-space-metric, product-topology, maps-into-a-product, homeomorphism, composition-of-continuous-maps, continuity-of-maps-into-rn, continuity-of-sum-and-product, continuity-agrees-with-analysis, power-function-is-continuous, continuous-path, path-connected-space, group-isomorphism, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses]
proof: full
sources:
  - ref: giulini-algebraic-geometric-structures-sr
    loc: "4.2절 Polar decomposition, Proposition 1–2, p.15; 식 (39)–(44), p.16; 식 (47)–(49)와 그 뒤, p.17; 4.4절 Composing boosts, 식 (56)–(57), p.20, 그림 1, p.22"
    checked: original
    note: "출처는 가역행렬의 극분해를 일반적으로 증명한 뒤, 공간의 차원이 3 일 때 제한 로런츠 변환의 두 인자를 성분으로 적고 곱해서 확인한다. 이 항목은 순서를 바꾸어 L_u⁻¹Λ 가 e₀ 을 고정한다는 것에서 분해를 먼저 얻고 극분해와 같다는 것을 나중에 보인다. 출처는 극분해가 한 가지라는 것과 순서를 바꾸면 회전은 그대로이고 부스트의 방향만 달라진다는 것을 p.17 에 적는다. 예시 '방향이 다른 두 부스트의 곱을 분해하기'는 (57)과 수직인 두 속도를 그린 그림 1 과 같은 대상이다."
  - ref: oblak-lorentz-celestial-sphere
    loc: "1.5절 Standard decomposition theorem, 식 (1.24)와 그 증명, p.14–15; 그 뒤의 Remark, p.16; 1.6절 Connected components of the Lorentz group, p.16–17"
    checked: original
    note: "출처의 정리는 회전 둘 사이에 첫째 축 방향의 부스트를 끼운 꼴 (1.24)이고 한 변환에 그런 분해가 여럿 있다고 적는다. 이 항목의 분해는 회전을 하나만 쓰고 한 가지뿐이다. 출처는 제한 로런츠 군이 연결이라는 것을 (1.24)에서 얻는다."
  - ref: physlib-relativity
    loc: "Physlib/Relativity/LorentzGroup/Restricted/FromBoostRotation.lean:72, 110"
    checked: original
    note: "출처는 제한 로런츠 군에서, 길이가 1 인 미래 벡터의 공간과 회전군의 곱으로 가는 위상동형사상을 만든다. (4)에 해당한다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 행렬식이 1인 까닭의 근거와 경계에서 거짓이던 설명 문장 여섯을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 민코프스키 형식과 $q$, 표준기저 $e_0, \dots, e_n$은 [[minkowski-form|민코프스키 공간]], 미래 벡터는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]]의 것이다. $\operatorname{diag}(1, R)$은 [[lorentz-group|로런츠 군]], $\operatorname{O}^{+}(1, n)$과 $\operatorname{SO}^{+}(1, n)$은 [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]], 부스트 $L_u$와 $L(\chi, \mathbf{e})$는 [[lorentz-boost|로런츠 부스트]], $\operatorname{O}(n)$과 $\operatorname{SO}(n)$은 [[rotation-group|직교군과 회전군]]의 것이다. 행렬의 집합에는 [[matrix-space-metric|행렬 공간]]의 부분공간 위상을, 두 공간의 곱집합에는 [[product-topology|곱위상]]을 준다.

1. (분해) $\Lambda \in \operatorname{O}^{+}(1, n)$이면
   $$
   \Lambda = L_u \operatorname{diag}(1, R)
   $$
   이고 $q(u) = -1$인 미래 벡터 $u$와 $R \in \operatorname{O}(n)$의 짝이 꼭 하나 있다. 이때 $u = \Lambda e_0$이다. $\Lambda \in \operatorname{SO}^{+}(1, n)$인 것은 정확히 $R \in \operatorname{SO}(n)$일 때이다.
2. (다른 순서) (1)의 $u$와 $R$에 대하여 $\Lambda = \operatorname{diag}(1, R)L_{(u_0,\, R^{-1}\mathbf{u})}$이고 $\Lambda^{-1}e_0 = (u_0, -R^{-1}\mathbf{u})$이다.
3. (극분해) (1)의 $L_u$는 $\Lambda\Lambda^T$의 [[positive-semidefinite-square-root|양의 준정부호 제곱근]]이다. 곧 (1)은 $\Lambda$를 대칭이고 양의 정부호인 행렬과 직교행렬의 곱으로 쓴 것이고, 그렇게 쓰는 방법은 이것뿐이다.
4. (위상) $\mathbf{u} \in \mathbb{R}^n$일 때 $\hat{u} = \bigl(\sqrt{1 + \lVert \mathbf{u} \rVert^2},\, \mathbf{u}\bigr)$로 두자. $(\mathbf{u}, R)$에서의 값이 $L_{\hat{u}}\operatorname{diag}(1, R)$인 함수는 $\mathbb{R}^n \times \operatorname{O}(n)$에서 $\operatorname{O}^{+}(1, n)$으로 가는 [[homeomorphism|위상동형사상]]이고, $\mathbb{R}^n \times \operatorname{SO}(n)$에서 $\operatorname{SO}^{+}(1, n)$으로 가는 위상동형사상이기도 하다. $\operatorname{SO}^{+}(1, n)$은 [[path-connected-space|경로연결]]이다.
5. (추이성) $u$, $u'$이 $q(u) = q(u') = -1$인 미래 벡터이면 $\Lambda u = u'$인 $\Lambda \in \operatorname{SO}^{+}(1, n)$이 있다. $\Lambda u = u$인 $\Lambda \in \operatorname{SO}^{+}(1, n)$ 전체의 집합은
   $$
   \{L_u \operatorname{diag}(1, R) L_u^{-1} : R \in \operatorname{SO}(n)\}
   $$
   이다.
6. ($n = 1$) $\operatorname{SO}^{+}(1, 1)$의 원소는 모두 부스트이다. 실수 $\chi$에서의 값이 $L(\chi, (1))$인 함수는 덧셈군 $\mathbb{R}$에서 $\operatorname{SO}^{+}(1, 1)$로 가는 [[group-isomorphism|군의 동형사상]]이면서 위상동형사상이다.
:::

:::english
Let $n$ be a natural number. The Minkowski form on $\mathbb{R}^{1+n}$, $q$ and the standard basis $e_0, \dots, e_n$ are those of Minkowski space. The matrices $\operatorname{diag}(1, R)$ are as in the definition of the Lorentz group, $\operatorname{O}^{+}(1, n)$ and $\operatorname{SO}^{+}(1, n)$ are the orthochronous and the restricted Lorentz groups, $L_u$ and $L(\chi, \mathbf{e})$ are boosts, and $\operatorname{O}(n)$ and $\operatorname{SO}(n)$ are the orthogonal group and the rotation group. Sets of matrices carry the subspace topology of the space of matrices, and products of two spaces carry the product topology.

1. (Decomposition) If $\Lambda \in \operatorname{O}^{+}(1, n)$, there is exactly one pair consisting of a future vector $u$ with $q(u) = -1$ and $R \in \operatorname{O}(n)$ such that
   $$
   \Lambda = L_u \operatorname{diag}(1, R).
   $$
   Here $u = \Lambda e_0$. We have $\Lambda \in \operatorname{SO}^{+}(1, n)$ if and only if $R \in \operatorname{SO}(n)$.
2. (The other order) For $u$ and $R$ as in (1), $\Lambda = \operatorname{diag}(1, R)L_{(u_0,\, R^{-1}\mathbf{u})}$ and $\Lambda^{-1}e_0 = (u_0, -R^{-1}\mathbf{u})$.
3. (Polar decomposition) The matrix $L_u$ in (1) is the positive semidefinite square root of $\Lambda\Lambda^T$. In other words, (1) writes $\Lambda$ as a product of a symmetric positive definite matrix and an orthogonal matrix, and this is the only way to do so.
4. (Topology) For $\mathbf{u} \in \mathbb{R}^n$ put $\hat{u} = \bigl(\sqrt{1 + \lVert \mathbf{u} \rVert^2},\, \mathbf{u}\bigr)$. The function with value $L_{\hat{u}}\operatorname{diag}(1, R)$ at $(\mathbf{u}, R)$ is a homeomorphism from $\mathbb{R}^n \times \operatorname{O}(n)$ to $\operatorname{O}^{+}(1, n)$, and also from $\mathbb{R}^n \times \operatorname{SO}(n)$ to $\operatorname{SO}^{+}(1, n)$. The group $\operatorname{SO}^{+}(1, n)$ is path-connected.
5. (Transitivity) If $u$ and $u'$ are future vectors with $q(u) = q(u') = -1$, there is $\Lambda \in \operatorname{SO}^{+}(1, n)$ with $\Lambda u = u'$. The set of all $\Lambda \in \operatorname{SO}^{+}(1, n)$ with $\Lambda u = u$ is
   $$
   \{L_u \operatorname{diag}(1, R) L_u^{-1} : R \in \operatorname{SO}(n)\}.
   $$
6. ($n = 1$) All elements of $\operatorname{SO}^{+}(1, 1)$ are boosts. The function with value $L(\chi, (1))$ at the real number $\chi$ is both a group isomorphism and a homeomorphism from the additive group $\mathbb{R}$ to $\operatorname{SO}^{+}(1, 1)$.
:::

## 직관

로런츠 변환 $\Lambda$가 시간 축 $e_0$을 어디로 보내는지 먼저 봅니다. 간 곳을 $u$라 하면, 같은 일을 하는 가장 단순한 변환이 부스트 $L_u$입니다. 그러니 $L_u$를 되돌리고 나면 시간 축은 제자리에 있고, 남은 것은 공간의 축을 돌리거나 뒤집는 일뿐입니다. 분해의 증명은 이 두 문장이 거의 전부입니다.

[[polar-decomposition|극분해]]에 따르면 가역행렬은 모두 양의 정부호 행렬과 직교행렬의 곱으로 쓰입니다. 앞의 것은 서로 직교하는 방향마다 늘이거나 줄이는 일을 하고, 뒤의 것은 길이를 바꾸지 않습니다. 로런츠 변환에서는 늘이고 줄이는 일을 부스트가 맡습니다. 두 인자가 모두 로런츠 군 안에 남는다는 것이 특별한 점입니다.

(4)는 군의 모양을 알려 줍니다. 부스트 쪽은 $\mathbb{R}^n$만큼 넓게 펼쳐져 있고, 회전 쪽은 콤팩트합니다. $n = 3$이면 부스트를 정하는 데 수 셋, 회전을 정하는 데 수 셋이 들어 모두 여섯입니다.

## 증명

:::idea
$u = \Lambda e_0$이면 $L_u^{-1}\Lambda$는 $e_0$을 고정하므로 $\operatorname{diag}(1, R)$ 꼴이다. 극분해라는 것은 부스트가 대칭이고 양의 정부호라는 것에서, 위상은 두 인자를 $\Lambda$의 성분으로 적을 수 있다는 것에서 나온다.
:::

:::hint
$L_u e_0 = u$입니다. $\Lambda e_0 = u$이면 $L_u^{-1}\Lambda$는 $e_0$을 어디로 보냅니까?
:::

:::proof
"군의 ($k$)"는 [[lorentz-group|로런츠 군]], "방향의 ($k$)"는 [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]], "부스트의 ($k$)"는 [[lorentz-boost|로런츠 부스트]]의 번호이다.

**(1)의 증명.** $u = \Lambda e_0$이면 $q(u) = q(e_0) = -1$이고 방향의 (2)에 의해 $u$는 미래 벡터이다. 부스트의 (3)에 의해 $L_u e_0 = u$이므로 $L_u^{-1}\Lambda$는 $e_0$을 고정하는 로런츠 변환이고, 군의 (6)에 의해 $L_u^{-1}\Lambda = \operatorname{diag}(1, R)$인 $R \in \operatorname{O}(n)$이 하나뿐이다. 거꾸로 $\Lambda = L_{w}\operatorname{diag}(1, R')$이면 $\Lambda e_0 = L_w e_0 = w$이므로 $w = u$이고 $R' = R$이다. $\det L_u = 1$이므로 군의 (6)에 의해 $\det \Lambda = \det R$이고 마지막 문장이 나온다.

**(2)의 증명.** 부스트의 (7)에 $Q = R^{-1}$을 쓰면 $\operatorname{diag}(1, R)^{-1}L_u\operatorname{diag}(1, R) = L_{(u_0,\, R^{-1}\mathbf{u})}$이다. 왼쪽에 $\operatorname{diag}(1, R)$을 곱한다. 또 부스트의 (3)에 의해
$$
\begin{aligned}
\Lambda^{-1}e_0 &= \operatorname{diag}(1, R)^{-1}L_{(u_0, -\mathbf{u})}e_0 \\
&= (u_0, -R^{-1}\mathbf{u})
\end{aligned}
$$
이다.

**(3)의 증명.** 부스트의 (3)에 의해 $L_u$는 대칭이고 양의 정부호이며, $\operatorname{diag}(1, R)$은 직교행렬이므로 $\Lambda\Lambda^T = L_u L_u$이다. 따라서 양의 준정부호 제곱근의 (1)에 의해 $L_u = \sqrt{\Lambda\Lambda^T}$이다. $\Lambda = BU$이고 $B$가 대칭이고 양의 정부호, $U$가 직교행렬이면 마찬가지로 $BB = \Lambda\Lambda^T$이므로 $B = L_u$이고 $U = L_u^{-1}\Lambda$이다.

**(4)의 증명.** 이 함수를 $\Phi$라 하자. $\hat{u}$는 공간 성분이 $\mathbf{u}$이고 $q$의 값이 $-1$인 하나뿐인 미래 벡터이므로, (1)에 의해 $\Phi$는 $\mathbb{R}^n \times \operatorname{O}(n)$에서 $\operatorname{O}^{+}(1, n)$으로 가는 전단사이고 $\mathbb{R}^n \times \operatorname{SO}(n)$의 상은 $\operatorname{SO}^{+}(1, n)$이다.

먼저 $\mathbf{u}$에서의 값이 $L_{\hat{u}}$인 함수가 연속임을 보인다. [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)–(4)에 의해 $u_j$, $u_j u_k$, $1 + \lVert \mathbf{u} \rVert^2$은 $\mathbf{u}$에 대해 연속이다. $[0, \infty)$의 $t$에서의 값이 $\sqrt{t}$와 $1/(1 + \sqrt{t})$인 함수는 [[power-function-is-continuous|제곱근 함수의 연속]]과 [[continuity-of-sum-and-product|연속함수의 몫]]의 (3)에 의해 연속이고, 이 연속은 [[continuity-agrees-with-analysis|위상의 뜻의 연속]]과 같다. 이것을 [[composition-of-continuous-maps|합성]]하면 $L_{\hat{u}}$의 모든 성분이 연속이고, [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (3)의 (ii)에 의해 $L_{\hat{u}}$가 연속이다.

[[maps-into-a-product|곱의 사영]]은 연속이므로 $L_{\hat{u}}$와 $\operatorname{diag}(1, R)$은 $(\mathbf{u}, R)$에 대해 연속이고, 같은 항목의 (4)의 (i)에 의해 그 곱 $\Phi$도 연속이다. 거꾸로 $\Lambda = \Phi(\mathbf{u}, R)$이면 $\mathbf{u}$는 $\Lambda$의 첫 열의 공간 성분이므로 $\Lambda$에 대해 연속이고, $\operatorname{diag}(1, R) = L_{(u_0, -\mathbf{u})}\Lambda$는 $-\mathbf{u}$에서의 부스트와 $\Lambda$의 곱이므로 연속이며, $R$의 성분은 그 성분이다. [[maps-into-a-product|곱으로 가는 함수]]의 (2)에 의해 $\Phi$의 역함수도 연속이다. $\mathbb{R}^n \times \operatorname{SO}(n)$으로 제한해도 마찬가지이다.

$\Lambda = \Phi(\mathbf{u}, R) \in \operatorname{SO}^{+}(1, n)$이라 하자. $t \in [0, 1]$에서의 값이 $\Phi(t\mathbf{u}, R)$인 함수는 $\operatorname{diag}(1, R)$에서 $\Lambda$로 가는 [[continuous-path|연속 경로]]이다. [[rotation-group-is-path-connected|회전군의 경로연결성]]의 (2)에 의해 $I_n$에서 $R$로 가는 $\operatorname{SO}(n)$의 연속 경로가 있고, 그 값을 $\operatorname{diag}(1, \cdot)$에 넣으면 $I_{n+1}$에서 $\operatorname{diag}(1, R)$로 가는 연속 경로가 된다. 둘을 이으면 $I_{n+1}$에서 $\Lambda$로 가는 $\operatorname{SO}^{+}(1, n)$의 연속 경로이므로 [[path-connected-space|경로연결 공간]]의 (2)에 의해 $\operatorname{SO}^{+}(1, n)$은 경로연결이다.

**(5)의 증명.** $\Lambda = L_{u'}L_u^{-1}$은 $\operatorname{SO}^{+}(1, n)$의 원소이고 $\Lambda u = L_{u'}e_0 = u'$이다. $\Lambda \in \operatorname{SO}^{+}(1, n)$에 대하여 $\Lambda u = u$인 것은 정확히 $L_u^{-1}\Lambda L_u$가 $e_0$을 고정할 때이고, 군의 (6)에 의해 정확히 $L_u^{-1}\Lambda L_u = \operatorname{diag}(1, R)$인 $R \in \operatorname{O}(n)$이 있을 때이다. 양변의 행렬식을 견주면 $\det R = 1$이다. 거꾸로 $R \in \operatorname{SO}(n)$이면 $L_u\operatorname{diag}(1, R)L_u^{-1}$은 $\operatorname{SO}^{+}(1, n)$의 원소의 곱이고 $u$를 고정한다.

**(6)의 증명.** $\operatorname{SO}(1) = \{(1)\}$이므로 (1)에 의해 $\operatorname{SO}^{+}(1, 1)$의 원소는 모두 부스트이고, $L(\chi, (-1)) = L(-\chi, (1))$이므로 모두 $L(\chi, (1))$ 꼴이다. 부스트의 (4)에 의해 이 함수는 준동형이고, $L(\chi, (1))$의 $(1, 0)$ 성분이 $\sinh \chi$이므로 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (5)에 의해 단사이다. [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]은 연속이므로 이 함수는 연속이고, 역함수는 $\Lambda$를 $\operatorname{arsinh}(\Lambda_{1,0})$으로 보내므로 연속이다.
:::

## 예시와 반례

:::example[방향이 다른 두 부스트의 곱을 분해하기]
$n = 2$에서 신속도가 $\ln 2$이고 방향이 첫째 축과 둘째 축인 두 부스트를 차례로 $A$, $B$라 하면
$$
\Lambda = AB = \frac{1}{16}\begin{pmatrix} 25 & 12 & 15 \\ 15 & 20 & 9 \\ 12 & 0 & 20 \end{pmatrix}
$$
입니다. 첫 열에서 $u = \frac{1}{16}(25, 15, 12)$이고, $L_u^{-1}\Lambda$를 계산하면 $\operatorname{diag}(1, R)$이며
$$
R = \frac{1}{41}\begin{pmatrix} 40 & 9 \\ -9 & 40 \end{pmatrix}
$$
입니다. $40^2 + 9^2 = 41^2$이므로 $R$은 회전입니다. 부스트만 두 번 했는데 회전이 섞여 나옵니다.
:::

:::example[같은 시간 축을 쓰는 로런츠 변환]
$\Lambda e_0 = \Lambda' e_0$인 $\Lambda, \Lambda' \in \operatorname{O}^{+}(1, n)$은 부스트 인자가 같고 $\Lambda' = \Lambda\operatorname{diag}(1, Q)$인 $Q \in \operatorname{O}(n)$이 있습니다. 곧 시간 축을 정하고 나면 공간의 축을 고르는 일만 남습니다.
:::

:::counterexample[시간 방향을 뒤집는 변환에는 이런 분해가 없다]
$\Lambda = J$이면 $\Lambda e_0 = -e_0$은 과거 벡터입니다. $L_u\operatorname{diag}(1, R)$은 $e_0$을 미래 벡터 $u$로 보내므로 $J$는 이 꼴이 아닙니다. $J$는 직교행렬이므로 극분해는 $J = I_{n+1}J$이고, 직교행렬인 인자가 $\operatorname{diag}(-1, I_n)$ 꼴이 됩니다.
:::

:::counterexample[공간꼴 벡터에서는 n = 1일 때 추이성이 깨진다]
$n = 1$에서 $e_1$과 $-e_1$은 $q$의 값이 $1$로 같지만, $\operatorname{SO}^{+}(1, 1)$의 원소는 $e_1$을 $(\sinh \chi, \cosh \chi)$로 보내므로 $-e_1$로 보내지 못합니다. (5)는 미래 시간꼴 벡터에 관한 것입니다.
:::

## 확인 질문

:::check[$\Lambda$가 부스트인 것을 $R$로 판정할 수 있는가?]
그렇습니다. 분해가 한 가지뿐이므로 $\Lambda \in \operatorname{O}^{+}(1, n)$이 부스트인 것은 정확히 $R = I_n$일 때입니다. 부스트의 (3)과 (6)에 의해 $\Lambda$가 대칭이고 양의 정부호인 것과도 같습니다.
:::

:::check[(2)에서 순서를 바꾸면 신속도는 달라지는가?]
달라지지 않습니다. 두 부스트의 시간 성분은 모두 $u_0 = \cosh \chi$입니다. 달라지는 것은 방향이고, $\mathbf{u}$가 $R^{-1}\mathbf{u}$로 바뀝니다.
:::
