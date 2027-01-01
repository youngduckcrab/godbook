---
title: 로런츠 군의 네 성분
title_en: The Four Components of the Lorentz Group
aliases: [로런츠 군의 연결 성분, 로런츠 군의 경로 성분, connected components of the Lorentz group, identity component of the Lorentz group]
kind: theorem
field: relativity
msc: ["83A05", "22E43", "54D05"]
level: undergrad
summary: 로런츠 군은 행렬식의 부호와 시간 방향의 부호에 따라 네 조각으로 나뉘고, 조각마다 경로연결이며 서로 이어지지 않는다. 단위행렬이 든 조각이 제한 로런츠 군이다. 행렬식이 1 인 로런츠 변환만 모아도 여전히 두 조각이다.
requires: [lorentz-group, orthochronous-lorentz-group, boost-rotation-decomposition, rotation-group-is-path-connected, left-coset, matrix-space-metric, continuous-map, continuous-image-of-path-connected, path-connected-space, path-component, connected-component, clopen-sets-and-components]
proof: full
sources:
  - ref: oblak-lorentz-celestial-sphere
    loc: "1.6절 Connected components of the Lorentz group, 명제와 그 증명, p.16; 네 성분의 표와 그 뒤의 Remark, p.17"
    checked: original
    note: "출처는 위상군에서 단위원의 성분이 정규부분군이고 성분 전체가 그 몫군과 같다는 명제를 먼저 보이고, 제한 로런츠 군이 연결이라는 것을 표준 분해 (1.24)에서 얻어 네 성분을 적는다. 출처의 연결 성분은 경로로 이어지는 점 전체이다. 이 항목은 제한 로런츠 군이 경로연결이라는 것을 부스트와 회전의 분해에서 얻고, 경로 성분과 연결 성분이 같다는 것을 네 조각이 열린집합이라는 것으로 보인다. p.17의 Remark 는 공간의 차원이 다를 때도 성분이 넷이라고 적는다. 반례 '전체 공간을 뒤집는 행렬이 늘 P 와 같은 조각에 드는 것은 아니다'는 이 Remark 와, 예시 '조각 하나를 더해 만든 부분군'은 p.17 에서 성분을 합쳐 얻는 부분군과 같은 대상이다."
  - ref: physlib-relativity
    loc: "Physlib/Relativity/LorentzGroup/Restricted/Connected.lean:61, 78, 90"
    checked: original
    note: "출처는 제한 로런츠 군이 경로연결이라는 것(61행), 단위원의 연결 성분이라는 것(78행), 두 변환이 같은 연결 성분에 드는 것이 행렬식과 시간 방향이 각각 같을 때라는 것(90행)을 보인다."
  - ref: giulini-algebraic-geometric-structures-sr
    loc: "4.1절 The Lorentz and the Galilei group, 식 (28)과 그 앞뒤, p.13"
    checked: original
    note: "출처는 공간의 차원이 3 일 때 네 성분으로 나뉜다는 것을 증명 없이 적는다."
  - ref: jovanovic-affine-geometry-relativity
    loc: "7.2절 Pseudo-Euclidean isometries, Proposition 21 과 그 뒤, p.17–18"
    checked: original
    note: "출처는 시공간의 차원이 2 일 때 네 조각을 행렬로 적고 그것이 연결 성분이라고 적는다. 예시 '평면에서 본 네 조각'과 같은 대상이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 경계(n = 1, χ = 0, 단위행렬)를 넣어 설명 문장 여섯과 인용 번호 하나를 고쳤다. 지휘자가 진술·증명과 예시의 행렬을 다시 계산했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이다. $\operatorname{O}(1, n)$과 $\operatorname{SO}(1, n)$은 [[lorentz-group|로런츠 군]], $\operatorname{O}^{+}(1, n)$과 $\operatorname{SO}^{+}(1, n)$, 첫 성분 $\Lambda_{0,0}$의 부호 $\sigma(\Lambda)$, 행렬 $P = \operatorname{diag}(1, -1, 1, \dots, 1)$은 [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]의 것이고 $J = \operatorname{diag}(-1, 1, \dots, 1)$이다. $\operatorname{O}(1, n)$에는 [[matrix-space-metric|행렬 공간]]의 부분공간 위상을 준다. $\varepsilon, \delta \in \{1, -1\}$에 대하여
$$
\begin{aligned}
C_{\varepsilon, \delta} = \{&\Lambda \in \operatorname{O}(1, n) \\
&: \det \Lambda = \varepsilon,\ \sigma(\Lambda) = \delta\}
\end{aligned}
$$
로 둔다. $C_{1,1} = \operatorname{SO}^{+}(1, n)$이다.

1. (네 조각) $\operatorname{O}(1, n)$은 서로 만나지 않는 네 집합 $C_{1,1}$, $C_{-1,1}$, $C_{-1,-1}$, $C_{1,-1}$의 합집합이다. 네 집합은 차례로 $I_{n+1}$, $P$, $J$, $PJ$를 원소로 갖고, 저마다 $\operatorname{O}(1, n)$의 열린집합이면서 닫힌집합이고 [[path-connected-space|경로연결]]이다. $\Lambda \in C_{\varepsilon, \delta}$이면 $C_{\varepsilon, \delta}$는 [[left-coset|왼쪽 잉여류]] $\Lambda\operatorname{SO}^{+}(1, n)$이다.
2. (성분) $\operatorname{O}(1, n)$의 [[path-component|경로 성분]]은 정확히 이 네 집합이고, [[connected-component|연결 성분]]도 이 네 집합이다. 따라서 $\Lambda$에서 $\Lambda'$으로 가는 $\operatorname{O}(1, n)$의 연속 경로가 있는 것은 정확히 $\det \Lambda = \det \Lambda'$이고 $\sigma(\Lambda) = \sigma(\Lambda')$일 때이다. 단위행렬을 포함하는 성분은 $\operatorname{SO}^{+}(1, n)$이다.
3. (몇 조각만 모은 집합) $H$가 네 집합 가운데 하나 이상의 합집합이면 $H$의 경로 성분과 연결 성분은 모두 정확히 그 집합들이다. 특히 $\operatorname{O}^{+}(1, n)$의 성분은 $C_{1,1}$과 $C_{-1,1}$의 둘이고, $\operatorname{SO}(1, n)$의 성분은 $C_{1,1}$과 $C_{1,-1}$의 둘이다. 따라서 $\operatorname{SO}(1, n)$은 연결이 아니다.
:::

:::english
Let $n$ be a natural number. The groups $\operatorname{O}(1, n)$ and $\operatorname{SO}(1, n)$ are those of the Lorentz group, and $\operatorname{O}^{+}(1, n)$, $\operatorname{SO}^{+}(1, n)$, the sign $\sigma(\Lambda)$ of the first entry $\Lambda_{0,0}$ and the matrix $P = \operatorname{diag}(1, -1, 1, \dots, 1)$ are those of orthochronous Lorentz transformations; $J = \operatorname{diag}(-1, 1, \dots, 1)$. Give $\operatorname{O}(1, n)$ the subspace topology of the space of matrices. For $\varepsilon, \delta \in \{1, -1\}$ put
$$
\begin{aligned}
C_{\varepsilon, \delta} = \{&\Lambda \in \operatorname{O}(1, n) \\
&: \det \Lambda = \varepsilon,\ \sigma(\Lambda) = \delta\}.
\end{aligned}
$$
We have $C_{1,1} = \operatorname{SO}^{+}(1, n)$.

1. (Four pieces) $\operatorname{O}(1, n)$ is the union of the four pairwise disjoint sets $C_{1,1}$, $C_{-1,1}$, $C_{-1,-1}$, $C_{1,-1}$. They contain $I_{n+1}$, $P$, $J$, $PJ$ respectively, and each of them is open and closed in $\operatorname{O}(1, n)$ and path-connected. If $\Lambda \in C_{\varepsilon, \delta}$, then $C_{\varepsilon, \delta}$ is the left coset $\Lambda\operatorname{SO}^{+}(1, n)$.
2. (Components) The path components of $\operatorname{O}(1, n)$ are exactly these four sets, and so are its connected components. Hence there is a continuous path in $\operatorname{O}(1, n)$ from $\Lambda$ to $\Lambda'$ if and only if $\det \Lambda = \det \Lambda'$ and $\sigma(\Lambda) = \sigma(\Lambda')$. The component containing the identity matrix is $\operatorname{SO}^{+}(1, n)$.
3. (Unions of some of the pieces) If $H$ is the union of one or more of the four sets, then the path components and the connected components of $H$ are exactly those sets. In particular $\operatorname{O}^{+}(1, n)$ has the two components $C_{1,1}$ and $C_{-1,1}$, and $\operatorname{SO}(1, n)$ has the two components $C_{1,1}$ and $C_{1,-1}$. Hence $\operatorname{SO}(1, n)$ is not connected.
:::

## 직관

변환을 조금씩 바꾸어 갈 때 바뀔 수 없는 것이 둘 있습니다. 행렬식은 $1$이거나 $-1$이고, 첫 성분 $\Lambda_{0,0}$은 $1$ 이상이거나 $-1$ 이하입니다. 둘 다 연속으로 변하는 수인데 사이의 값이 비어 있으니, 한쪽에서 출발한 경로는 그쪽을 벗어나지 못합니다. 그래서 조각은 적어도 넷입니다.

더 많지 않다는 것은 앞의 분해 정리에서 나옵니다. 제한 로런츠 변환은 부스트와 회전의 곱이므로, 부스트의 신속도를 $0$까지 줄이고 회전을 천천히 되돌리면 단위행렬에 닿습니다. 나머지 세 조각은 이 조각에 $P$, $J$, $PJ$를 곱해 옮겨 놓은 것이어서 모양이 같습니다.

직교군 $\operatorname{O}(n)$은 두 조각이고, 행렬식을 $1$로 정하면 하나로 이어집니다([[rotation-group-is-path-connected|회전군의 경로연결성]]). 로런츠 군에서는 행렬식만 정해서는 모자랍니다. 시간과 공간 한 축을 함께 뒤집으면 행렬식이 $1$이지만, 시간의 방향이 뒤집혀 있으므로 단위행렬까지 이어 갈 수 없습니다.

## 증명

:::idea
$\operatorname{SO}^{+}(1, n)$이 열려 있고 닫혀 있고 경로연결이라는 것을 이미 안다. 로런츠 변환 하나를 곱하는 것은 위상을 지키므로 네 잉여류가 모두 그렇다. 열려 있고 연결인 조각들로 나누면 그 조각들이 성분이다.
:::

:::hint
$\Lambda_0 \in C_{\varepsilon, \delta}$를 하나 잡으면 $C_{\varepsilon, \delta}$의 원소는 모두 $\Lambda_0\Lambda$($\Lambda \in \operatorname{SO}^{+}(1, n)$) 꼴입니다.
:::

:::proof
**(1)의 증명.** 로런츠 변환의 행렬식과 $\sigma$의 값은 $1$이거나 $-1$이므로 $\operatorname{O}(1, n)$은 네 집합의 합집합이고, 네 집합은 서로 만나지 않는다. [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]의 (4)에 의해 $I_{n+1}$, $P$, $J$, $PJ$가 차례로 네 집합에 든다. 같은 (4)에 의해 두 원소의 행렬식과 $\sigma$의 값이 각각 같은 것은 정확히 두 원소가 $\operatorname{SO}^{+}(1, n)$의 같은 왼쪽 잉여류에 들 때이다. 따라서 $\Lambda_0 \in C_{\varepsilon, \delta}$이면 $C_{\varepsilon, \delta} = \Lambda_0\operatorname{SO}^{+}(1, n)$이다.

$\Lambda_0 \in C_{\varepsilon, \delta}$를 잡고, $\operatorname{O}(1, n)$의 $\Lambda$에서의 값이 $\Lambda_0\Lambda$인 함수를 $f$, $\Lambda_0^{-1}\Lambda$인 함수를 $g$라 하자. [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (4)의 (i)에 의해 둘 다 [[continuous-map|연속]]이다. $C_{\varepsilon, \delta}$는 $g$의 값이 $\operatorname{SO}^{+}(1, n)$에 드는 점 전체의 집합이고, $\operatorname{SO}^{+}(1, n)$은 시간 방향을 지키는 로런츠 변환의 (5)에 의해 $\operatorname{O}(1, n)$의 열린집합이면서 닫힌집합이다. 따라서 $C_{\varepsilon, \delta}$도 그렇다. 또 [[boost-rotation-decomposition|부스트와 회전으로 분해하기]]의 (4)에 의해 $\operatorname{SO}^{+}(1, n)$은 경로연결이고 $C_{\varepsilon, \delta}$는 그 $f$에 의한 상이므로, [[continuous-image-of-path-connected|경로연결 공간의 연속 상]]의 (2)에 의해 경로연결이다.

**(3)의 증명.** $H$가 네 집합 가운데 하나 이상의 합집합이고, 그 집합들 전체의 집합족을 $\mathcal{A}$라 하자. $H$에 부분공간 위상을 준다. (1)에 의해 $\mathcal{A}$의 원소는 공집합이 아니고, 서로 만나지 않으며, $H$의 열린집합이고, 경로연결이므로 [[path-connected-space|경로연결 공간]]의 (3)에 의해 연결이다. [[clopen-sets-and-components|열린집합이면서 닫힌집합인 것과 성분]]의 (3)에 의해 $H$의 연결 성분은 정확히 $\mathcal{A}$의 원소들이다.

$C \in \mathcal{A}$이고 $\Lambda \in C$라 하자. [[path-component|경로 성분]]의 (5)에 의해 $\Lambda$를 포함하는 $H$의 경로 성분은 경로연결 부분집합 $C$를 포함하고, 같은 항목의 (9)에 의해 $\Lambda$를 포함하는 연결 성분 $C$에 포함된다. 따라서 그것은 $C$이다. $H$의 모든 점은 $\mathcal{A}$의 어떤 원소에 들므로 $H$의 경로 성분도 정확히 $\mathcal{A}$의 원소들이다.

$\operatorname{O}^{+}(1, n) = C_{1,1} \cup C_{-1,1}$이고 $\operatorname{SO}(1, n) = C_{1,1} \cup C_{1,-1}$이므로 뒤의 문장들이 나온다. 연결 성분이 둘인 공간은 [[connected-component|연결 성분]]의 (7)에 의해 연결이 아니다.

**(2)의 증명.** $H = \operatorname{O}(1, n)$일 때의 (3)이다. 둘째 문장은 경로 성분의 (2)에서, 셋째 문장은 $I_{n+1} \in C_{1,1}$에서 나온다.
:::

## 예시와 반례

:::example[평면에서 본 네 조각]
$n = 1$이면 $\operatorname{SO}^{+}(1, 1)$은 신속도 $\chi$로 매겨지는 직선 하나와 위상동형이고, 나머지 세 조각도 그렇습니다. 첫 열은
$$
\begin{aligned}
&(\cosh \chi, \sinh \chi), \\
&(-\cosh \chi, -\sinh \chi)
\end{aligned}
$$
꼴이어서 쌍곡선 $x_0^2 - x_1^2 = 1$의 두 가지 가운데 하나 위에 있습니다. 가지를 고르는 것이 $\sigma$이고, 첫 열이 정해진 다음 둘째 열의 부호를 고르는 것이 행렬식입니다. 그래서 $2 \times 2 = 4$개의 직선이 나옵니다.
:::

:::example[조각 하나를 더해 만든 부분군]
$\operatorname{SO}^{+}(1, n)$에 다른 조각 하나를 더하면 언제나 부분군이 됩니다. $P$를 더한 것이 $\operatorname{O}^{+}(1, n)$, $PJ$를 더한 것이 $\operatorname{SO}(1, n)$입니다. $J$를 더한 $C_{1,1} \cup C_{-1,-1}$은 $\det \Lambda = \sigma(\Lambda)$인 로런츠 변환 전체이고, $\det$과 $\sigma$가 모두 군 준동형이므로 역시 부분군입니다. 이 셋은 저마다 성분이 둘입니다.
:::

:::counterexample[행렬식이 1 이어도 단위행렬과 이어지지 않는다]
$n = 1$에서 $-I_2$는 행렬식이 $1$이지만 $\sigma(-I_2) = -1$이므로 $I_2$와 다른 성분에 듭니다. 회전군에서는 사정이 다릅니다. $2 \times 2$ 행렬 $-I_2$는 각이 $\pi$인 회전이어서 $\operatorname{SO}(2)$ 안에서 $I_2$까지 이어집니다. 같은 행렬이라도 어느 군 안에서 움직이는지에 따라 답이 달라집니다.
:::

:::counterexample[전체 공간을 뒤집는 행렬이 늘 P 와 같은 조각에 드는 것은 아니다]
공간 좌표의 부호를 모두 바꾸는 $\operatorname{diag}(1, -I_n)$의 행렬식은 $(-1)^n$입니다. $n$이 홀수이면 $P$와 같은 조각에 들지만, $n$이 짝수이면 $\operatorname{SO}^{+}(1, n)$에 듭니다. 예컨대 $n = 2$이면 공간을 $180$도 돌리는 회전입니다.
:::

## 확인 질문

:::check[$\operatorname{O}(1, n)$의 원소 $\Lambda$의 제곱 $\Lambda^2$은 어느 조각에 드는가?]
$\det$과 $\sigma$는 준동형이고 값이 $1$이거나 $-1$이므로 $\det \Lambda^2 = 1$이고 $\sigma(\Lambda^2) = 1$입니다. 따라서 언제나 $\operatorname{SO}^{+}(1, n)$에 듭니다.
:::

:::check[두 로런츠 변환 $\Lambda$, $\Lambda'$이 같은 조각에 들면 $\Lambda^T$와 $\Lambda'$도 같은 조각에 드는가?]
그렇습니다. $\det \Lambda^T = \det \Lambda$이고, 전치해도 첫 성분 $\Lambda_{0,0}$은 그대로이므로 $\sigma(\Lambda^T) = \sigma(\Lambda)$입니다. 그래서 $\Lambda$와 $\Lambda^T$는 늘 같은 조각에 있습니다.
:::
