---
title: 구면 위의 홀함수의 법 2 감음수
title_en: "Odd Maps of Spheres Have Odd Winding Number"
aliases: ["홀함수의 법 2 차수", "보르수크의 홀함수 정리", "Borsuk's odd mapping theorem modulo 2", "odd map of spheres"]
kind: theorem
field: low-dimensional-topology
msc: ["55M25", "57R35"]
level: undergrad
summary: "k차원 구면에서 (k + 1)차원 유클리드 공간으로 가는 매끄러운 홀함수가 0 을 값으로 갖지 않으면 0 둘레의 법 2 감음수는 1 이다. 따라서 구면에서 자기 자신으로 가는 매끄러운 홀함수의 법 2 차수는 1 이고, 연속인 홀함수는 영호모토픽이 아니다."
requires: [smooth-map-on-a-subset, unit-sphere-in-rn, mod-2-degree, mod-2-winding-number, homotopy-of-maps, smooth-homotopy, sard-theorem-for-manifolds, regular-value-of-a-smooth-map, manifold-with-boundary, smooth-manifold-examples, orthonormal-basis-exists, orthonormal-basis, rn-identifications-and-concatenation, smooth-approximation-on-compact-sets, mathematical-induction, homotopy-is-an-equivalence-relation]
proof: full
sources:
  - ref: allcock-shivkumar-differential-topology
    loc: "§2.5, Lemma 2.5.3, p. 28–29"
    checked: original
    note: "증명은 법 2 감음수를 거쳐 이 보조정리에 기댄다. 홀함수에 관한 (1)–(3)의 진술은 이 절에 없다."
  - ref: benedetti-differential-topology
    loc: "§12.7, p. 223–225"
    checked: original
    note: "출처는 대척점을 대척점으로 보내는 구면 사이의 사상을 다루고 보르수크–울람 정리를 이끌어 낸다. 차원이 하나 낮은 구면으로 가는 그런 사상이 없다는 것을 S¹ 에서는 연결성으로, S² 에서는 기본군으로, 그 위의 차원에서는 코보디즘 환의 계산으로 증명한다. 이 항목은 차원에 대한 귀납법과 역상의 점을 세는 방법으로 증명한다."
  - ref: carbery-brouwer-borsuk-ulam
    loc: "§2.1, p. 2–3"
    checked: original
    note: "매끄러운 홀함수 S¹ → S¹ 이 반 바퀴 동안 지나는 호의 부호 있는 길이가 π 의 홀수 배라는 것을 보인다. 한 바퀴 동안의 회전수가 홀수라는 말이므로 (2)의 k = 1 인 경우에 해당한다. 출처는 적분으로 계산하고, 이 항목은 역상의 점을 센다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
매끄러운 사상은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이고, $\mathbb{S}^k$는 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]], 법 2 차수 $\deg_2$는 [[mod-2-degree|법 2 차수]], 법 2 감음수 $W_2$는 [[mod-2-winding-number|법 2 감음수]], 호모토픽과 영호모토픽은 [[homotopy-of-maps|연속사상의 호모토피]]의 것이다. $k$는 자연수이다.

**홀함수.** $l$이 자연수이고 $Y \subseteq \mathbb{R}^l$일 때, 함수 $f : \mathbb{S}^k \to Y$가 **홀함수**라는 것은 정확히 모든 $x \in \mathbb{S}^k$에서 $f(-x) = -f(x)$일 때이다. $k = 0$일 때도 같은 말을 쓴다.

다음이 성립한다.

1. (감음수는 $1$) $f : \mathbb{S}^k \to \mathbb{R}^{k+1}$이 매끄러운 홀함수이고 모든 $x \in \mathbb{S}^k$에서 $f(x) \ne 0_{\mathbb{R}^{k+1}}$이면 $W_2(f, 0_{\mathbb{R}^{k+1}}) = 1$이다.
2. (법 2 차수는 $1$) $f : \mathbb{S}^k \to \mathbb{S}^k$가 매끄러운 홀함수이면 $\deg_2 f = 1$이다.
3. (연속인 홀함수) $f : \mathbb{S}^k \to \mathbb{S}^k$가 연속인 홀함수이면 $f$는 영호모토픽이 아니다. 따라서 $f$는 전사이다.
:::

:::english
Let $k \ge 1$. For $l \ge 1$ and $Y \subseteq \mathbb{R}^l$, a function $f : \mathbb{S}^k \to Y$ is called **odd** if $f(-x) = -f(x)$ for all $x \in \mathbb{S}^k$. The same word is used for $k = 0$.

1. If $f : \mathbb{S}^k \to \mathbb{R}^{k+1}$ is smooth and odd and $f(x) \ne 0_{\mathbb{R}^{k+1}}$ for all $x \in \mathbb{S}^k$, then $W_2(f, 0_{\mathbb{R}^{k+1}}) = 1$.
2. If $f : \mathbb{S}^k \to \mathbb{S}^k$ is smooth and odd, then $\deg_2 f = 1$.
3. If $f : \mathbb{S}^k \to \mathbb{S}^k$ is continuous and odd, then $f$ is not null-homotopic. Hence $f$ is surjective.
:::

## 직관

원 위의 홀함수를 떠올려 봅시다. 위쪽 반원을 따라 걷는 동안 $f$의 값은 $f(e_1)$에서 정반대인 $-f(e_1)$까지 갑니다. 원점을 지나지 않고 반대편으로 갔으니 원점 둘레를 반 바퀴, 또는 거기에 몇 바퀴를 더한 만큼 돌았습니다. 아래쪽 반원에서는 같은 움직임이 부호만 바뀌어 되풀이되므로 같은 만큼을 더 돕니다. 반 바퀴의 홀수 배를 두 번 더하면 바퀴 수는 홀수입니다.

차원이 높으면 바퀴를 셀 수 없지만, 반쪽만 보고 두 배로 생각한다는 방법은 그대로 쓸 수 있습니다. 어떤 방향 $a$로 가는 점의 개수를 세는 대신, 위쪽 반구에서 $a$나 $-a$로 가는 점의 개수를 셉니다. 홀함수이므로 두 수는 같습니다. 그런데 "$a$나 $-a$로 간다"는 것은 $a$에 수직인 성분이 모두 $0$이라는 뜻이므로, 위쪽 반구에서 차원이 하나 낮은 공간으로 가는 함수의 영점을 세는 일이 됩니다. 영점의 개수의 짝홀은 반구의 테두리에서의 법 2 감음수이고, 테두리는 차원이 하나 낮은 구면입니다. 거기에서도 함수는 홀함수이므로 한 차원 낮은 같은 문제로 돌아갑니다.

$k = 1$인 경우는 [[odd-maps-of-circle|원 위의 홀함수]]의 (1), (2)와 견줄 만합니다. 그 항목은 감는 수라는 정수가 홀수임을 연속 로그로 보이고, 여기서는 법 2 감음수가 $1$임을 점을 세어 보입니다.

## 증명

:::idea
$\varphi = \rho \circ f$의 정칙값 $a$를, 적도로 제한한 사상의 정칙값이기도 하도록 잡는다. 적도의 차원이 모자라므로 $a$와 $-a$로 가는 적도의 점은 없다. $\#\varphi^{-1}(a)$는 위쪽 반구에서 $a$나 $-a$로 가는 점의 개수이고, 이것은 $f$에서 $a$ 방향의 성분을 버린 함수 $g$의 영점의 개수이다. 영점의 개수의 짝홀은 적도에서의 $g$의 법 2 감음수이므로 귀납 가정을 쓴다. $k = 1$이면 적도는 두 점이고 $g$의 부호가 서로 반대이다.
:::

:::hint
$x$가 아래쪽 반구에 있고 $\varphi(x) = a$이면 $-x$는 어디에 있고 $\varphi(-x)$는 무엇인가?
:::

:::hint
$\pi : \mathbb{R}^{k+1} \to \mathbb{R}^k$이 핵이 $\{ca : c \in \mathbb{R}\}$인 전사 선형사상이면, $\pi(f(x)) = 0_{\mathbb{R}^k}$인 것은 $\varphi(x)$에 대해 무엇을 뜻하는가?
:::

:::proof
$0$은 문맥에 맞는 공간의 영벡터나 실수 $0$이다. $\alpha(x) = -x$로 정한 $\alpha : \mathbb{S}^k \to \mathbb{S}^k$는 매끄러운 미분동형이고 자기 자신의 역함수이다.

**(1).** $k$에 대한 [[mathematical-induction|수학적 귀납법]]을 쓴다. $k = 1$이거나, $k \ge 2$이고 $k - 1$에서 (1)이 성립한다고 하자. 공통인 준비를 먼저 한다.

*정칙값 고르기.* $\varphi = \rho \circ f : \mathbb{S}^k \to \mathbb{S}^k$는 매끄럽고([[smooth-homotopy|매끄러운 호모토피]]의 (4)의 (i)) $\rho(-v) = -\rho(v)$이므로 홀함수이다. 정의에 의해 $W_2(f, 0) = \deg_2 \varphi$이다. $j(u) = u \frown 0_{\mathbb{R}^1}$([[rn-identifications-and-concatenation|이어 붙인 벡터]])로 정한 $j : \mathbb{S}^{k-1} \to \mathbb{S}^k$은 매끄럽고, 상은 $x_{k+1} = 0$인 점 전체의 집합이다. $\mathbb{S}^k$와 $\mathbb{S}^{k-1}$은 $k$차원과 $k - 1$차원 다양체이다([[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (1)). [[sard-theorem-for-manifolds|정칙값은 조밀하다]]의 (5)에 의해 $\varphi$와 $\varphi \circ j$ 모두의 정칙값 $a \in \mathbb{S}^k$가 있다. $k - 1 < k$이므로 $a$는 $\varphi \circ j$의 값이 아니다([[regular-value-of-a-smooth-map|정칙점과 정칙값]]의 (2)). $\varphi \circ j$도 홀함수이므로 $-a$도 그 값이 아니다. 곧
$$
\begin{aligned}
&x \in \mathbb{S}^k,\ x_{k+1} = 0 \text{이면} \\
&\varphi(x) \ne a,\ \varphi(x) \ne -a
\end{aligned}
$$
이다. 이것을 (가)라 하자. $\alpha \circ \varphi \circ \alpha = \varphi$이므로 정칙점과 정칙값의 (7)에 의해 $-a = \alpha(a)$도 $\varphi$의 정칙값이다.

*반구에서 세기.* $T = \{x \in \mathbb{S}^k : x_{k+1} > 0,\ \varphi(x) = a \text{이거나 } \varphi(x) = -a\}$라 하자. (가)에 의해 $\varphi^{-1}(a)$의 점은 $x_{k+1} > 0$이거나 $x_{k+1} < 0$이다. $\alpha$는 $x_{k+1} < 0$이고 $\varphi(x) = a$인 점들을 $x_{k+1} > 0$이고 $\varphi(x) = -a$인 점들로 옮기는 전단사이다. $a \ne -a$이므로 $\#\varphi^{-1}(a) = \#T$이고
$$
W_2(f, 0) \equiv \#T \pmod 2
$$
이다. 이것을 (나)라 하자.

*$a$ 방향의 성분 버리기.* [[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]의 (2)에 의해 $a, a_1, \dots, a_k$가 $\mathbb{R}^{k+1}$의 정규직교 기저인 $a_1, \dots, a_k$가 있다. $\pi(v) = (\langle v, a_1 \rangle, \dots, \langle v, a_k \rangle)$로 정한 $\pi : \mathbb{R}^{k+1} \to \mathbb{R}^k$은 선형사상이다. [[orthonormal-basis|정규직교 기저]]의 (2)에 의해 $\pi(v) = 0$인 것은 정확히 $v = \langle v, a \rangle a$일 때이다. $\pi(a_i) = e_i$이므로 $\pi$는 $a$의 직교 여공간을 $\mathbb{R}^k$ 위로 보낸다.

$D = \{x \in \mathbb{S}^k : x_{k+1} \ge 0\}$은 경계가 있는 콤팩트 $k$차원 다양체이고 $\operatorname{bdry} D = j(\mathbb{S}^{k-1})$이다([[manifold-with-boundary|경계가 있는 다양체]]의 (9)의 (iii). $D$는 콤팩트 집합 $\mathbb{S}^k$에서 닫혀 있다). $g = \pi \circ f|_D : D \to \mathbb{R}^k$이라 하자. $f(x) \ne 0$이므로 $g(x) = 0$인 것은 정확히 $f(x)$가 $a$의 $0$이 아닌 배수일 때, 곧 $\varphi(x) = a$이거나 $\varphi(x) = -a$일 때이다. (가)에 의해 $\operatorname{bdry} D$에는 그런 점이 없으므로 $g^{-1}(0) = T$이다.

*$0$은 $g$의 정칙값이다.* $x \in T$라 하자. $x \notin \operatorname{bdry} D$이므로 $T_xD = T_x\mathbb{S}^k$이다. $f(w) = \lVert f(w) \rVert \varphi(w)$를 $x$에서 미분하면, $v \in T_x\mathbb{S}^k$에 대하여 $d_xf(v)$는 $\varphi(x)$의 배수와 $\lVert f(x) \rVert\, d_x\varphi(v)$의 합이다. $\varphi(x)$는 $a$나 $-a$이고 $\pi(a) = 0$이므로
$$
d_xg(v) = \lVert f(x) \rVert\, \pi(d_x\varphi(v))
$$
이다. $\varphi(x)$는 $\varphi$의 정칙값이므로 $d_x\varphi$의 상은 $T_{\varphi(x)}\mathbb{S}^k$, 곧 $a$의 직교 여공간이고(다양체인 것과 아닌 것의 (1)) $\pi$는 이것을 $\mathbb{R}^k$ 위로 보낸다. 따라서 $d_xg$는 전사이다.

*$k \ge 2$인 경우.* [[mod-2-winding-number|법 2 감음수]]의 (3)을 $W = D$, $F = g$, $z = 0$에 쓰면 $\#T \equiv W_2(g|_{\operatorname{bdry} D}, 0) \pmod 2$이다. $j : \mathbb{S}^{k-1} \to \operatorname{bdry} D$는 매끄러운 미분동형이므로 법 2 감음수의 (2)에 의해 오른쪽은 $W_2(g \circ j, 0)$과 같다. $g \circ j = \pi \circ f \circ j : \mathbb{S}^{k-1} \to \mathbb{R}^k$은 매끄럽고, 홀함수들과 선형사상의 합성이므로 홀함수이며, $0$을 값으로 갖지 않는다. 귀납 가정에 의해 $W_2(g \circ j, 0) = 1$이다. (나)에 의해 $W_2(f, 0)$은 홀수이고, 따라서 $1$이다.

*$k = 1$인 경우.* $\operatorname{bdry} D = \{e_1, -e_1\} \subseteq \mathbb{R}^2$이다. $g$의 값은 $\mathbb{R}^1$에 있으므로 $g(x) = g_1(x)e_1$로 쓴다. 법 2 감음수의 (4)를 $W = D$와 $g_1$에 쓰면 $\#T$는 $\{e_1, -e_1\}$ 가운데 $g_1 > 0$인 점의 개수와 법 $2$로 합동이다. $f$가 홀함수이고 $\pi$가 선형이므로 $g_1(-e_1) = -g_1(e_1)$이고 이 값은 $0$이 아니다. 따라서 그런 점은 정확히 하나이고, (나)에 의해 $W_2(f, 0) = 1$이다.

**(2).** $f$를 $\mathbb{R}^{k+1}$으로의 사상으로 보면 $0$을 값으로 갖지 않는 매끄러운 홀함수이고 $\rho \circ f = f$이다. 따라서 $\deg_2 f = W_2(f, 0) = 1$이다.

**(3).** [[smooth-approximation-on-compact-sets|콤팩트 집합 위의 연속 사상의 매끄러운 근사]]의 (2)에 의해, 모든 $x \in \mathbb{S}^k$에서 $\lVert F(x) - f(x) \rVert < 1$이고 $F(-x) = -F(x)$인 매끄러운 $F : \mathbb{S}^k \to \mathbb{R}^{k+1}$이 있다. 매끄러운 호모토피의 (4)의 (iii)에 의해 $\rho \circ F : \mathbb{S}^k \to \mathbb{S}^k$는 매끄럽고 $f$와 호모토픽이다. $\rho \circ F$는 홀함수이므로 (2)에 의해 법 2 차수가 $1$이다. $f$가 영호모토픽이면 $\rho \circ F$는 어떤 상수 사상과 호모토픽이고(호모토픽은 [[homotopy-is-an-equivalence-relation|동치관계]]이다), [[mod-2-degree|법 2 차수]]의 (4)와 (5)에 의해 $\deg_2(\rho \circ F) = 0$이다. 이것은 모순이다. 전사가 아닌 연속함수 $\mathbb{S}^k \to \mathbb{S}^k$는 영호모토픽이므로([[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (4)) $f$는 전사이다.
:::

## 예시와 반례

:::example[항등사상과 대척점으로 보내는 사상]
$f(x) = x$와 $f(x) = -x$는 $\mathbb{S}^k$에서 $\mathbb{S}^k$로 가는 매끄러운 홀함수입니다. 둘 다 미분동형이므로 법 2 차수가 $1$이고, (2)에 맞습니다.
:::

:::example[원을 세 번 도는 사상]
$f(\cos\theta, \sin\theta) = (\cos 3\theta, \sin 3\theta)$는 $\theta$에 $\pi$를 더하면 $3\theta$에 $3\pi$가 더해지므로 홀함수입니다. $e_1$로 가는 점은 $\theta = 0, 2\pi/3, 4\pi/3$의 세 개이고 홀수입니다. 증명대로 위쪽 반원에서 $e_1$이나 $-e_1$로 가는 점을 세려면 끝점을 피해야 하므로 $a = e_2$를 씁니다. $0 < \theta < \pi$에서 $\sin 3\theta = \pm 1$인 $\theta$는 $\pi/6, \pi/2, 5\pi/6$의 세 개입니다.
:::

:::counterexample[짝함수에서는 성립하지 않는다]
모든 $x$에서 $f(-x) = f(x)$인 함수에는 (2)와 같은 결론이 없습니다. $f(\cos\theta, \sin\theta) = (\cos 2\theta, \sin 2\theta)$는 이런 함수이고, 모든 점의 역상이 두 점이므로 법 2 차수가 $0$입니다. 상수 사상도 이런 함수이고 영호모토픽입니다.
:::

## 확인 질문

:::check[증명에서 $a$가 $\varphi \circ j$의 정칙값이기도 하다는 것은 어디에 쓰이는가?]
적도에 $a$나 $-a$로 가는 점이 없다는 (가)를 얻는 데 쓰입니다. (가)는 두 번 쓰입니다. $\varphi^{-1}(a)$의 점을 위쪽과 아래쪽으로 빠짐없이 나눌 때, 그리고 $g$가 $D$의 경계에서 $0$이 아니어서 법 2 감음수의 (3), (4)를 쓸 수 있음을 확인할 때입니다.
:::

:::check[$k = 0$이면 $\mathbb{S}^0$에서 $\mathbb{S}^0$으로 가는 홀함수는 무엇인가?]
$\mathbb{S}^0 = \{e_1, -e_1\}$이므로 항등함수와 두 점을 맞바꾸는 함수뿐입니다. 둘 다 전단사입니다. 그러나 $\mathbb{S}^0$은 연결이 아니어서 법 2 차수를 정할 수 없으므로 정리는 $k \ge 1$에서 말합니다.
:::
