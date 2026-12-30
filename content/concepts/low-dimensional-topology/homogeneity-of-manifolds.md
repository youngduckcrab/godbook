---
title: 연결 다양체의 동질성
title_en: "Homogeneity of Connected Manifolds"
aliases: ["다양체의 동질성", "점을 옮기는 미분동형", "homogeneity lemma", "diffeomorphism moving a point"]
kind: theorem
field: low-dimensional-topology
msc: ["57R50", "57R35"]
level: undergrad
summary: "연결 다양체의 어느 두 점도, 항등사상에서 출발해 매끄러운 미분동형으로만 움직이는 매끄러운 호모토피로 옮길 수 있다. 움직임은 콤팩트 집합 밖에서 멈추어 있게 잡을 수 있다."
requires: [smooth-map-on-a-subset, smooth-manifold-in-rn, smooth-homotopy, connected-space, compact-space, components-of-a-manifold, local-parametrization-of-a-manifold, smooth-bump-functions, heine-borel-in-rn, operator-norm, mean-value-inequality, contraction-mapping, banach-fixed-point-theorem, convergence-and-completeness-of-rn, invertible-linear-maps, continuous-image-of-compact, compact-subset-of-hausdorff-is-closed, equivalence-relation, total-derivative]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "§2.5, Theorem 2.14, p. 51; §1.15, Proposition 1.18 and Theorem 1.19, p. 39–40"
    checked: original
    note: "Theorem 2.14 는 연결 다양체의 두 점을 옮기는, 콤팩트 집합 밖에서 멈춘 미분동형의 움직임이 있다고 말하고, 증명은 유클리드 공간의 연결 열린집합에 대한 Theorem 1.19 의 것이 그대로 넘어간다고 적는다. Proposition 1.18 은 유클리드 공간의 한 점을 다른 점으로 옮기되 두 점을 품는 공 밖은 움직이지 않게 하며, 범프 함수로 자른 벡터장의 흐름을 쓴다. Theorem 1.19 는 이것을 써서, 옮길 수 있다는 관계의 동치류가 열려 있다는 것을 보인다. 이 항목은 Theorem 1.19 의 논법을 따르되, 작은 공 안의 움직임을 흐름 대신 x + tβ(x)v 라는 식으로 적고 바나흐 고정점 정리로 전단사임을 보인다. 예시 '직선에서 점 옮기기'의 평행이동은 Proposition 1.18 의 증명이 시작하는 x + tv 의 1차원 경우이다."
  - ref: martelli-geometric-topology
    loc: "1.1.9 Isotopy and ambient isotopy, Theorem 1.1.10, p.12"
    checked: original
    note: "콤팩트 다양체의 두 매장이 매장들로 이어지면 과녁 전체의 미분동형의 움직임으로도 이어진다는 정리를 증명 없이 적는다. 콤팩트 다양체를 한 점으로 두면, 연결인 다양체의 두 점은 곡선으로 이어지므로 (1)의 (i)과 (ii)가 나온다. 콤팩트 집합 밖을 움직이지 않는다는 (iii)은 출처의 진술에 없다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
매끄러운 미분동형은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이고, 다양체는 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]], 매끄러운 호모토피와 그 단면 $h_t$, 집합 $Z_P$는 [[smooth-homotopy|매끄러운 호모토피]]의 것이다. 연결은 [[connected-space|연결공간]], 콤팩트는 [[compact-space|콤팩트 공간]]의 것이다. $N$은 자연수, $n$은 $0$ 이상인 정수이고 $P \subseteq \mathbb{R}^N$은 $n$차원 다양체이다. $i_P$는 $P$의 항등사상이다. 다음이 성립한다.

1. (점 옮기기) $P$가 연결이고 $y, z \in P$라 하자. 그러면 매끄러운 사상 $H : Z_P \to P$와 콤팩트 집합 $K \subseteq P$가 있어, $H$의 단면 $h_t : P \to P$가 다음을 만족한다.
   - (i) $h_0 = i_P$이고 $h_1(y) = z$이다.
   - (ii) $0 \le t \le 1$인 모든 $t$에서 $h_t$는 매끄러운 미분동형이다.
   - (iii) $0 \le t \le 1$인 모든 $t$와 모든 $x \in P - K$에서 $h_t(x) = x$이다.

   특히 $h_1 : P \to P$는 $y$를 $z$로 옮기는 매끄러운 미분동형이고 $i_P$와 매끄럽게 호모토픽이다.
2. (더 큰 다양체로 늘리기) $Q \subseteq \mathbb{R}^N$이 다양체이고 $P$가 $Q$에서 열린집합이며, 매끄러운 $H : Z_P \to P$와 콤팩트 집합 $K \subseteq P$가 (1)의 (i), (ii), (iii)을 만족한다고 하자. $x \in P$이면 $\tilde{H}(te_1 \frown x) = H(te_1 \frown x)$, $x \in Q - P$이면 $\tilde{H}(te_1 \frown x) = x$로 정한 $\tilde{H} : Z_Q \to Q$는 매끄럽고, 그 단면은 모두 매끄러운 미분동형 $Q \to Q$이다. 시각 $0$에서의 단면은 $i_Q$이고, 시각 $1$에서의 단면은 $y$를 $z$로 옮긴다.
:::

:::english
Let $P \subseteq \mathbb{R}^N$ be an $n$-dimensional smooth manifold, $n \ge 0$, and let $i_P$ be its identity map.

1. Let $P$ be connected and $y, z \in P$. Then there are a smooth map $H : Z_P \to P$ and a compact set $K \subseteq P$ such that the slices $h_t : P \to P$ satisfy:
   - (i) $h_0 = i_P$ and $h_1(y) = z$;
   - (ii) $h_t$ is a smooth diffeomorphism for every $0 \le t \le 1$;
   - (iii) $h_t(x) = x$ for every $0 \le t \le 1$ and every $x \in P - K$.

   In particular $h_1$ is a smooth diffeomorphism taking $y$ to $z$ and is smoothly homotopic to $i_P$.
2. Let $Q \subseteq \mathbb{R}^N$ be a manifold in which $P$ is open, and let a smooth $H : Z_P \to P$ and a compact $K \subseteq P$ satisfy (i), (ii), (iii) of 1. Define $\tilde{H} : Z_Q \to Q$ by $\tilde{H}(te_1 \frown x) = H(te_1 \frown x)$ for $x \in P$ and $\tilde{H}(te_1 \frown x) = x$ for $x \in Q - P$. Then $\tilde{H}$ is smooth and all its slices are smooth diffeomorphisms $Q \to Q$. The slice at time $0$ is $i_Q$ and the slice at time $1$ takes $y$ to $z$.
:::

## 직관

고무판에 점 $y$를 찍고 손가락으로 눌러 옆의 점 $z$까지 밀어 봅시다. 손가락에서 먼 곳은 움직이지 않고, 가까운 곳은 조금씩 따라옵니다. 너무 세게 밀지 않으면 고무판은 접히지 않으므로, 미는 도중의 모든 순간에 판에서 판으로 가는 미분동형입니다. 이런 밀기로 갈 수 있는 거리는 짧지만 되풀이할 수 있습니다. 다양체가 연결이면 작은 밀기를 이어 어느 점이든 다른 점까지 옮길 수 있습니다.

그래서 연결 다양체에는 특별한 점이 없습니다. 어느 점의 근방도 미분동형으로 다른 점의 근방에 옮길 수 있습니다. 이런 뜻에서 다양체가 동질적이라고 합니다. 색칠 문제에서 모든 변의 색이 같은 집합을 동질이라 하는 것과는 다른 말입니다.

(iii)은 움직임이 콤팩트 집합 안에서만 일어난다는 뜻이고, (2)처럼 다양체의 작은 조각에서 한 일을 전체로 늘릴 때 쓰입니다. 조각의 가장자리 가까이에서는 아무것도 움직이지 않으므로, 조각 밖을 그대로 두어도 매끄럽게 이어집니다.

## 증명

:::idea
좌표로 본 단위공 안에서 $x$를 $x + t\beta(x)v$로 보낸다. $\beta$는 가운데에서 $1$이고 가장자리에서 $0$인 범프 함수이다. $v$가 작으면 $t\beta(x)v$는 축소 사상이어서 이것은 전단사이고 미분도 가역이다. 이렇게 한 점은 가까운 모든 점으로 옮겨진다. "옮길 수 있다"는 동치관계이고 동치류가 모두 열려 있으므로, 연결이면 동치류는 하나뿐이다.
:::

:::hint
$q : \mathbb{R}^n \to \mathbb{R}^n$이 축소 사상이면 주어진 $w$에 대해 $x + q(x) = w$인 $x$는 몇 개인가? $x$를 $w - q(x)$의 고정점으로 보라.
:::

:::hint
동치류 하나의 여집합은 나머지 동치류의 합집합이다. 모든 동치류가 열려 있으면 각 동치류는 닫혀 있기도 한가?
:::

:::proof
**(1).** $n = 0$이면 [[components-of-a-manifold|다양체의 연결 성분]]의 (4)에 의해 $P$는 한 점이고 $y = z$이다. $h_t = i_P$, $K = P$로 두면 된다. $n \ge 1$이라 하자. 진술의 $H$와 $K$가 있을 때 $y$를 $z$로 옮길 수 있다고 하자.

*공 안에서 옮기기.* $\beta : \mathbb{R}^n \to \mathbb{R}$를 $C(0_{\mathbb{R}^n}, 1/3)$과 $B(0_{\mathbb{R}^n}, 2/3)$의 범프 함수라 하자([[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (2)). $D = C(0_{\mathbb{R}^n}, 2/3)$으로 쓴다. $\beta$는 열린집합 $\mathbb{R}^n - D$에서 $0$이므로 거기서 [[total-derivative|전미분]] $D\beta(x)$는 영사상이다. $D$는 콤팩트이고 $\beta$의 편도함수들은 연속이므로, [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)에 의해 편도함수들의 절댓값은 $D$에서 어떤 수를 넘지 않는다. 따라서 $L \ge 0$이 있어 모든 $x, h \in \mathbb{R}^n$에서 $|D\beta(x)h| \le L\lVert h \rVert$이다. $c$를 $1/3$과 $(2(L + 1))^{-1}$ 가운데 작은 것으로 둔다.

$v \in \mathbb{R}^n$이 $\lVert v \rVert < c$이고 $0 \le t \le 1$이라 하자. $q(x) = t\beta(x)v$, $\varphi_t(x) = x + q(x)$로 정한 $q, \varphi_t : \mathbb{R}^n \to \mathbb{R}^n$은 매끄럽다. $Dq(x)h = t(D\beta(x)h)v$이므로 $\lVert Dq(x)h \rVert \le L\lVert v \rVert \lVert h \rVert \le \frac{1}{2}\lVert h \rVert$이다. 따라서 $\lVert Dq(x) \rVert_{\mathrm{op}} \le 1/2$이고([[operator-norm|선형사상의 연산자 노름]]의 (2)), [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (1)에 의해 모든 $x$, $x'$에서 $\lVert q(x) - q(x') \rVert \le \frac{1}{2}\lVert x - x' \rVert$이다.

$w \in \mathbb{R}^n$이면 $x$를 $w - q(x)$로 보내는 사상은 [[contraction-mapping|축소 사상]]이다. $\mathbb{R}^n$은 완비이므로([[convergence-and-completeness-of-rn|ℝⁿ 의 성분별 수렴과 완비성]]의 (4)) [[banach-fixed-point-theorem|바나흐 고정점 정리]]의 (2)에 의해 $w - q(x) = x$, 곧 $\varphi_t(x) = w$인 $x$가 정확히 하나 있다. 따라서 $\varphi_t$는 전단사이다. $D\varphi_t(x)$와 항등사상의 차 $Dq(x)$의 연산자 노름은 $1/2$ 이하이고 항등사상의 연산자 노름은 $1$이므로(연산자 노름의 (4)) [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (3)에 의해 $D\varphi_t(x)$는 가역이다. [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (1)의 (iii)에 의해 $\varphi_t^{-1}$은 각 점의 근방에서 매끄럽고, (7)에 의해 매끄럽다. 곧 $\varphi_t$는 매끄러운 미분동형이다. $x \notin B(0_{\mathbb{R}^n}, 2/3)$이면 $\beta(x) = 0$이고 $\varphi_t(x) = x$이다. $\varphi_t$는 전단사이고 $B(0_{\mathbb{R}^n}, 2/3)$ 밖의 점을 모두 고정하므로 $B(0_{\mathbb{R}^n}, 2/3)$를 자기 자신 위로 보내고, $B = B(0_{\mathbb{R}^n}, 1)$도 자기 자신 위로 보낸다. 또 $\varphi_0(x) = x$이고 $\varphi_1(0_{\mathbb{R}^n}) = v$이다.

*가까운 점으로 옮기기.* $p \in P$라 하자. [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (6)과 (3)에 의해 $\psi(0_{\mathbb{R}^n}) = p$이고 $P$에서 열린집합 $\psi(B)$ 위로의 매끄러운 미분동형인 국소 매개화 $\psi : B \to \mathbb{R}^N$이 있다. $K_p = \psi(D)$는 콤팩트이므로([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)) $P$에서 닫혀 있다([[compact-subset-of-hausdorff-is-closed|하우스도르프 공간의 콤팩트 부분집합]]의 (2)). $\lVert v \rVert < c$인 $v$에 대하여 $H : Z_P \to P$를
$$
\begin{aligned}
&H(te_1 \frown x) \\
&= \begin{cases} \psi(\varphi_t(\psi^{-1}(x))) & (x \in \psi(B)) \\ x & (x \in P - K_p) \end{cases}
\end{aligned}
$$
로 정한다. $x \in \psi(B) - K_p$이면 $\psi^{-1}(x) \notin D$이므로 두 식의 값이 같다. $x \in \psi(B)$인 부분과 $x \in P - K_p$인 부분은 $Z_P$에서 열려 있고 합집합이 $Z_P$이다. 첫째 부분에서 $H$는 $te_1 \frown u$를 $u + t\beta(u)v$로 보내는 매끄러운 사상과 $\psi$, $\psi^{-1}$로 만든 합성이므로 매끄럽고, 둘째 부분에서는 선형사상의 제한이다. 따라서 $H$는 매끄럽다. 단면 $h_t$는 $\psi(B)$를 자기 자신 위로, 나머지 점을 자기 자신으로 보내는 전단사이고, $h_t^{-1}$은 $\varphi_t$를 $\varphi_t^{-1}$로 바꾼 같은 꼴이므로 역시 매끄럽다. $h_0 = i_P$이고, $K_p$ 밖에서 $h_t(x) = x$이며, $h_1(p) = \psi(v)$이다. 그러므로 $p$를 $\psi(B(0_{\mathbb{R}^n}, c))$의 모든 점으로 옮길 수 있다. 이 집합은 $p$를 품고 $P$에서 열려 있다.

*동치관계.* $p$를 $p$로 옮길 수 있다($h_t = i_P$, $K = \emptyset$). $H$와 $K$가 $p$를 $p'$으로 옮기면, $te_1 \frown x$에서의 값이
$$
\begin{aligned}
&h_{1-t}\bigl(h_1^{-1}(x)\bigr) \\
&= H\bigl((1 - t)e_1 \frown h_1^{-1}(x)\bigr)
\end{aligned}
$$
인 사상은 매끄럽고, 단면은 미분동형의 합성이며, 시각 $0$에서 $i_P$이고 시각 $1$에서 $h_1^{-1}$이므로 $p'$을 $p$로 옮긴다. $x \notin K$이면 $h_1(x) = x$이므로 $h_1^{-1}(x) = x$이고 단면은 $x$를 고정한다. $H'$과 $K'$이 $p'$을 $p''$으로 옮기고 단면이 $h_t'$이면, $te_1 \frown x$에서의 값이 $h_t'(h_t(x)) = H'(te_1 \frown H(te_1 \frown x))$인 사상은 매끄럽고 그 단면 $h_t' \circ h_t$는 미분동형이며, 시각 $0$에서 $i_P$이고 $h_1'(h_1(p)) = p''$이다. $K \cup K'$은 콤팩트이고 그 밖의 점은 고정된다. 따라서 옮길 수 있다는 것은 $P$ 위의 [[equivalence-relation|동치관계]]이다.

*결론.* $y$의 동치류를 $A$라 하자. 앞의 결과에 의해 $A$의 모든 점은 $A$에 포함되고 $P$에서 열린 근방을 갖는다. 곧 $A$는 $P$에서 열려 있다. 다른 동치류도 모두 열려 있으므로 그 합집합 $P - A$도 열려 있다. $A \ne \emptyset$이고 $P$가 연결이므로 [[connected-space|연결공간]]의 (1)에 의해 $A = P$이다. 따라서 $z \in A$이다. 마지막 문장은 매끄러운 호모토피의 정의이다.

**(2).** $K$는 콤팩트이므로 $Q$에서 닫혀 있다. $Z_Q$는 $x \in P$인 부분과 $x \in Q - K$인 부분의 합집합이고 두 부분은 $Z_Q$에서 열려 있다. 첫째 부분에서 $\tilde{H}$는 $H$이고, 둘째 부분에서는 (iii)에 의해 $\tilde{H}(te_1 \frown x) = x$이다. 따라서 $\tilde{H}$는 매끄럽다. 단면은 $P$를 $h_t$로 $P$ 위로 보내고 $Q - P$의 점을 고정하므로 전단사이다. 그 역은 $P$에서 $h_t^{-1}$이고 $Q - K$에서 항등이다. $x \in P - K$이면 $h_t^{-1}(x) = x$이기 때문이다. $P$와 $Q - K$는 $Q$에서 열려 있으므로 역도 매끄럽다. 시각 $0$과 $1$에 관한 말은 (i)에서 나온다.
:::

## 예시와 반례

:::example[직선에서 점 옮기기]
$P = \mathbb{R}^1$에서 $h_t(x) = x + t(z - y)$로 두면 단면은 모두 평행이동이고 $h_1(y) = z$입니다. (i)과 (ii)는 성립하지만, $y \ne z$이면 $t > 0$에서 움직이지 않는 점이 없으므로 (iii)은 성립하지 않습니다. 정리는 $y$와 $z$를 품는 어떤 유계 집합 밖에서는 아무 점도 움직이지 않게 할 수 있다고 말합니다.
:::

:::example[구면의 회전]
$P = \mathbb{S}^1 \subseteq \mathbb{R}^2$에서는 회전으로 어느 점이든 다른 점으로 옮길 수 있습니다. 각을 $0$에서부터 매끄럽게 키우면 항등사상에서 출발하는 매끄러운 호모토피가 됩니다. $\mathbb{S}^1$ 자신이 콤팩트이므로 $K = \mathbb{S}^1$로 두면 (iii)은 따질 점이 없습니다.
:::

:::counterexample[연결이 아니면 옮길 수 없는 점이 있다]
$P$가 $\mathbb{R}^2$에서 $x_2 = 0$인 직선과 $x_2 = 1$인 직선의 합집합이라 합시다. $P$는 연결이 아닌 $1$차원 다양체입니다. $h_0 = i_P$인 매끄러운 호모토피에서 점 $y$의 자취 $t$에서의 값 $h_t(y)$는 $P$ 안의 연속 경로이므로 $y$와 같은 직선에 머뭅니다. 따라서 $(0, 0)$을 $(0, 1)$로 옮길 수 없습니다. 항등사상에서 출발하지 않아도 된다면, 두 직선을 맞바꾸는 미분동형은 있습니다.
:::

## 확인 질문

:::check[증명에서 $\lVert v \rVert < c$라는 조건을 빼면 무엇이 깨질 수 있는가?]
$x + t\beta(x)v$가 단사가 아닐 수 있습니다. $n = 1$이고 $v = 2$이면 $\varphi_1(0) = 2$인데 $x = 1$에서는 $\beta(1) = 0$이므로 $\varphi_1(1) = 1$입니다. $0 < 1$인데 값의 순서가 뒤집혔고, 큰 $x$에서는 $\varphi_1(x) = x$이므로 사잇값 정리에 의해 같은 값을 두 번 갖습니다. 고무판이 접힌 것입니다.
:::

:::check[$n = 0$일 때 $P$가 연결이라는 가정은 무엇을 뜻하는가?]
연결인 $0$차원 다양체는 공집합이거나 한 점입니다. $y \in P$이므로 $P$는 한 점이고 $y = z$입니다. 두 점으로 된 $\mathbb{S}^0$은 연결이 아니므로 이 정리의 대상이 아닙니다.
:::
