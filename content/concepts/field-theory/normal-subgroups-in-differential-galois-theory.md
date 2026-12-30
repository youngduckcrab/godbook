---
title: 미분 갈루아 대응과 정규부분군
title_en: Normal Subgroups in the Differential Galois Correspondence
aliases: [정규부분군과 중간 미분체, 미분 자기동형의 제한, normal subgroups in differential Galois theory]
kind: theorem
field: field-theory
msc: ["12H05", "12F10"]
level: undergrad
summary: 미분 갈루아 대응에서 정규부분군은 모든 미분 자기동형이 자기 자신으로 보내는 중간 미분체에 대응한다. 이때 제한이 정하는 준동형은 전사이고, 중간 미분체의 미분 자기동형의 군은 몫군과 동형이며 그 고정체는 바닥 미분체이다.
requires: [differential-galois-correspondence, differential-galois-group, picard-vessiot-extension, solution-ring-is-simple, fixed-field-of-the-differential-galois-group, coordinate-ring-of-invertible-matrices, fixed-field, normal-subgroup, first-isomorphism-theorem, derivations-on-a-rational-function-field, algebraically-closed-field]
proof: full
sources:
  - ref: singer-differential-galois
    loc: "1.3절, Theorem 1.3.9 의 2), p.14"
    checked: original
    note: "출처의 정리는 정규부분군에 대응하는 중간 미분체가 다시 어떤 방정식의 피카르–베시오 확대라는 것까지 말하고 증명을 다른 책의 1.3장에 맡긴다. 이 항목은 그 부분을 진술에 넣지 않고, 중간 미분체의 미분 자기동형이 모두 늘어난다는 것과 그 고정체를 유일성 정리로 증명한다."
  - ref: dyckerhoff-inverse-differential-galois
    loc: "4절 The Galois Correspondence, Proposition 4.3, p.13–14; Theorem 4.4 의 (2), p.15"
    checked: original
    note: "닫힌 정규부분군 H 의 고정체가 군이 G/H 인 피카르–베시오 확대라는 진술과 증명이다. 군이 G/H 라는 부분이 (3)에 해당한다. 출처는 군이 작용하는 스킴의 몫과 힐베르트의 정리 90 을 쓴다."
status: reviewed
review_note: "2026-12-30 자기 검토(줄 단위 재독, 인용 번호 대조, 경계값 대입)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\operatorname{Aut}^{\delta}$는 [[differential-galois-group|미분 갈루아 군]], 자리스키 닫힌 부분군과 중간 미분체는 [[differential-galois-correspondence|미분 갈루아 대응]], 고정체 $E^H$는 [[fixed-field|고정체]], 정규부분군은 [[normal-subgroup|정규부분군]]의 것이다. $\operatorname{Aut}^{\delta}(L/K)$는 $L$이 $K$의 미분 확대체이면 $K$의 원소를 고정하는 미분 동형사상 $L \to L$ 전체의 군이다.

$n$은 자연수, $K$는 표수가 $0$이고 $C = \operatorname{Const}(K)$가 [[algebraically-closed-field|대수적으로 닫힌 체]]인 미분체, $A \in M_{n \times n}(K)$, $E$는 $K$ 위의 $Y' = AY$의 [[picard-vessiot-extension|피카르–베시오 확대]], $G = \operatorname{Aut}^{\delta}(E/K)$이다. $H$는 $G$의 자리스키 닫힌 부분군이고 $L = E^H$이다.

다음이 성립한다.

1. (정규부분군의 조건) $\sigma \in G$이면 $\operatorname{Aut}^{\delta}(E/\sigma(L)) = \sigma H \sigma^{-1}$이다. $H$가 $G$의 정규부분군인 것은 정확히 모든 $\sigma \in G$에서 $\sigma(L) = L$일 때이다.
2. (연장) $H$가 정규부분군이 아니어도, 모든 $\tau \in \operatorname{Aut}^{\delta}(L/K)$에 대하여 $L$에서 $\tau$와 같은 $\sigma \in G$가 있다.
3. (제한) $H$가 $G$의 정규부분군이라 하자. $\sigma$를 $L$로 제한한 것 $\sigma|_L$로 보내는 함수 $G \to \operatorname{Aut}^{\delta}(L/K)$는 전사인 군 준동형이고 핵은 $H$이다. 따라서 $\operatorname{Aut}^{\delta}(L/K)$는 $G/H$와 동형이다. $L^{\operatorname{Aut}^{\delta}(L/K)} = K$이다.
:::

:::english
If $L$ is a differential extension field of $K$, $\operatorname{Aut}^{\delta}(L/K)$ is the group of all differential isomorphisms $L \to L$ fixing the elements of $K$.

Let $n$ be a natural number, $K$ a differential field of characteristic $0$ whose field of constants $C = \operatorname{Const}(K)$ is algebraically closed, $A \in M_{n \times n}(K)$, $E$ a Picard–Vessiot extension of $K$ for $Y' = AY$, and $G = \operatorname{Aut}^{\delta}(E/K)$. Let $H$ be a Zariski closed subgroup of $G$ and $L = E^H$.

The following hold.

1. (The condition for normality) If $\sigma \in G$, then $\operatorname{Aut}^{\delta}(E/\sigma(L)) = \sigma H \sigma^{-1}$. The subgroup $H$ is normal in $G$ if and only if $\sigma(L) = L$ for all $\sigma \in G$.
2. (Extension) Even if $H$ is not normal, for every $\tau \in \operatorname{Aut}^{\delta}(L/K)$ there is $\sigma \in G$ agreeing with $\tau$ on $L$.
3. (Restriction) Let $H$ be a normal subgroup of $G$. The function $G \to \operatorname{Aut}^{\delta}(L/K)$ sending $\sigma$ to its restriction $\sigma|_L$ is a surjective group homomorphism with kernel $H$. Hence $\operatorname{Aut}^{\delta}(L/K)$ is isomorphic to $G/H$. Moreover $L^{\operatorname{Aut}^{\delta}(L/K)} = K$.
:::

## 직관

회사의 한 부서가 어떤 인사이동에도 부서째로 그대로 남는다면, 그 부서 안에서 일어나는 일만 따로 볼 수 있습니다. 중간 미분체 $L$도 모든 $\sigma \in G$가 $L$을 $L$로 보내면 $L$ 안의 움직임만 따로 볼 수 있습니다. 그 조건이 바로 $H$가 정규부분군이라는 것입니다.

(2)는 $L$ 안에서 일어나는 움직임이 모두 $E$ 전체의 움직임에서 온다고 말합니다. 방정식 $Y' = AY$의 계수가 $K$에 있으므로, $L$을 $\tau$로 바꾸어 놓고 보아도 $E$는 같은 방정식의 피카르–베시오 확대입니다. 같은 방정식의 피카르–베시오 확대는 동형을 빼고 하나뿐이므로 두 모습을 잇는 동형이 있고, 그것이 $\tau$를 늘인 것입니다.

## 증명

:::idea
(1)은 켤레의 고정체와 대응 정리에서 나온다. (2)는 $L$을 $\tau$를 거쳐 $E$에 넣은 확대도 $L$ 위의 같은 방정식의 피카르–베시오 확대라는 것을 보고 유일성을 쓴다.
:::

:::hint
$\tau : L \to L$을 거쳐 $E$를 $L$의 확대로 보면 $A$의 성분은 어떻게 보이나요?
:::

:::proof
**1.** 고정체의 (7)에 의해 $\sigma(L) = E^{\sigma H\sigma^{-1}}$이다. $F$가 $E$를 생성하는 기본해 행렬이고 $\sigma(F) = Fg$이면 $\sigma H \sigma^{-1}$의 상은 $gH_Fg^{-1}$이므로, [[coordinate-ring-of-invertible-matrices|가역행렬의 좌표환]]의 (5)의 (iii)에 의해 $\sigma H \sigma^{-1}$도 자리스키 닫힌 부분군이다. 미분 갈루아 대응의 (1)에 의해 $\operatorname{Aut}^{\delta}(E/\sigma(L)) = \sigma H\sigma^{-1}$이다. 같은 대응에 의해 $\sigma(L) = L$인 것은 정확히 $\sigma H\sigma^{-1} = H$일 때이다. 이것이 모든 $\sigma \in G$에서 성립하는 것이 $H$가 정규부분군이라는 것이다.

**2.** $\tau$를 $L$에서 $E$로의 단사인 환 준동형으로 보고 [[derivations-on-a-rational-function-field|유리함수체의 미분]]의 (2)를 쓰면, $L$을 부분체로 갖는 체 $M$과 환 동형사상 $\gamma : E \to M$으로서 모든 $a \in L$에서 $\gamma(\tau(a)) = a$인 것이 있다. $M$에 $\gamma(x)$를 $\gamma(x')$으로 보내는 미분을 준다. $a \in L$의 $M$에서의 미분은
$$
\gamma\bigl(\tau(a)'\bigr) = \gamma\bigl(\tau(a')\bigr) = a'
$$
이므로 $M$은 $L$의 미분 확대체이다.

$M$은 $L$ 위의 $Y' = AY$의 피카르–베시오 확대이다. 실제로 $A$의 성분은 $K$에 있어 $\gamma(A) = \gamma(\tau(A)) = A$이므로, $E$를 생성하는 기본해 행렬 $F$에 대하여 $\gamma(F)' = A\gamma(F)$이다. $\gamma$는 $K$의 원소를 고정하므로 $M = \gamma(K(F)) = K(\gamma(F))$이고 $M = L(\gamma(F))$이다. $\operatorname{Const}(M) = \gamma(C) = C = \operatorname{Const}(L)$이다.

피카르–베시오 확대의 (3)에 의해 $E$도 $L$ 위의 $Y' = AY$의 피카르–베시오 확대이다. [[solution-ring-is-simple|해가 생성하는 환과 피카르–베시오 확대의 유일성]]의 (4)의 (ii)에 의해 $L$의 원소를 고정하는 미분 동형사상 $\omega : M \to E$가 있다. $\rho = \omega \circ \gamma$로 두면 $\rho \in G$이고, $a \in L$에서 $\rho(\tau(a)) = \omega(a) = a$이다. 따라서 $\sigma = \rho^{-1} \in G$는 $L$에서 $\tau$와 같다.

**3.** (1)에 의해 $\sigma \in G$이면 $\sigma(L) = L$이므로 $\sigma|_L \in \operatorname{Aut}^{\delta}(L/K)$이고, 제한은 합성을 합성으로 보낸다. 핵은 $\operatorname{Aut}^{\delta}(E/L) = H$이고, (2)에 의해 전사이다. [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 $\operatorname{Aut}^{\delta}(L/K)$는 $G/H$와 동형이다. $x \in L$을 $\operatorname{Aut}^{\delta}(L/K)$의 모든 원소가 고정하면 모든 $\sigma \in G$가 $x$를 고정하므로 [[fixed-field-of-the-differential-galois-group|미분 갈루아 군의 고정체]]의 (3)에 의해 $x \in K$이다.
:::

## 예시와 반례

:::example[아벨군인 경우]
$K = \mathbb{C}(z)$, $z' = 1$이고 $E = K(y)$, $y' = y$, $\Gamma_F = \mathbb{C}^{\times}$라 합시다. $H = \{1, -1\}$은 정규부분군이고 $L = K(y^2)$입니다. $c \in \mathbb{C}^{\times}$를 $L$로 제한하면 $y^2$를 $c^2y^2$로 보냅니다. $c^2$은 $\mathbb{C}^{\times}$의 모든 원소가 되므로 제한은 전사이고, $\operatorname{Aut}^{\delta}(L/K)$는 $\mathbb{C}^{\times}/\{1, -1\}$과 동형입니다. $u = y^2$은 $u' = 2u$를 만족합니다.
:::

:::example[몫이 덧셈군인 경우]
$F = \begin{pmatrix} y & y\eta \\ 0 & y \end{pmatrix}$이고 $y' = y$, $\eta' = \dfrac{1}{z}$이라 합시다. $F$는 $A = \begin{pmatrix} 1 & 1/z \\ 0 & 1 \end{pmatrix}$의 기본해 행렬입니다. $\sigma(y) = cy$이면 $\sigma(\eta) - \eta$는 상수이므로 $\Gamma_F$의 원소는 $c\begin{pmatrix} 1 & b \\ 0 & 1 \end{pmatrix}$ 꼴이고 군은 아벨군입니다. $\eta$를 고정하는 부분군은 정규부분군이고 $L = K(\eta)$입니다.
:::

:::counterexample[정규부분군이 아닌 닫힌 부분군]
$G$가 상삼각행렬의 군 $\left\{\begin{pmatrix} c & b \\ 0 & c^{-1} \end{pmatrix} : c \in \mathbb{C}^{\times}, b \in \mathbb{C}\right\}$와 동형인 피카르–베시오 확대가 있다고 하면, 대각행렬로 된 부분군 $H$는 자리스키 닫힌 부분군이지만 정규부분군이 아닙니다. $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$로 켤레를 취하면 대각행렬이 아닌 원소가 나옵니다. 이때 (1)에 의해 $\sigma(L) \ne L$인 $\sigma \in G$가 있어 $\sigma$를 $L$의 자기동형으로 제한할 수 없습니다.
:::

## 확인 질문

:::check[(2)에서 A 의 성분이 K 에 있다는 것은 어디에 쓰이는가?]
$\gamma(A) = A$에 쓰입니다. $A$의 성분이 $L$에만 있었다면 $\gamma(F)$는 $\tau^{-1}$로 옮긴 계수의 다른 방정식을 만족하고 유일성을 쓸 수 없습니다.
:::

:::check[H 가 정규부분군이 아니면 (3)의 어느 부분이 먼저 무너지는가?]
$\sigma|_L$의 값이 $L$에 있다는 것입니다. $\sigma(L) \ne L$인 $\sigma$가 있으므로 제한이 $\operatorname{Aut}^{\delta}(L/K)$의 원소를 주지 않습니다.
:::
