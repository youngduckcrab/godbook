---
title: 지표합의 계산
title_en: "Computing the Index Sum of a Manifold"
aliases: ["다양체의 지표합의 예", "구면의 지표합", "곱의 지표합", "index sum of a sphere", "index sum of a product"]
kind: theorem
field: low-dimensional-topology
msc: ["57R25", "57R19"]
level: undergrad
summary: "콤팩트 다양체의 지표합을 알맞은 접벡터장 하나로 셈한다. 구면은 차원이 짝수이면 2, 홀수이면 0 이고, 홀수 차원의 다양체는 모두 0 이며, 곱의 지표합은 지표합의 곱이다. 원환면과 크기가 2 이상인 직교군은 0 이다. 이것으로 2차원 구면과 원환면이 미분동형이 아님을 안다."
requires: [sphere-is-simply-connected, euler-characteristic-of-a-complex, poincare-hopf-theorem, tangent-vector-field-on-a-manifold, smooth-manifold-in-rn, unit-sphere-in-rn, preimage-examples, rotation-group, compact-space, smooth-manifold-examples, heine-borel-in-rn, tangent-fields-with-nondegenerate-zeros, tangent-space-of-a-manifold, block-triangular-determinant, sum-over-a-finite-set, matrix-space-metric]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "Corollary 14.1, p. 238; §14.5, p. 241–242; §14.8 첫 문단, p. 245; §14.9 첫 문단, p. 246"
    checked: original
    note: "Corollary 14.1 은 (2)와 같은 결론이고, 모스 함수 f 와 1 − f 의 임계점을 견주어 증명한다. 이 항목의 증명은 모스 함수를 쓰지 않고 접벡터장 v 와 −v 를 견준다. §14.5 는 구면의 특성수가 1 + (−1)ⁿ 이라는 것, 짝수 차원 구면에 영점이 없는 접벡터장이 없다는 것, 곱의 특성수가 특성수의 곱이라는 것을 적는다. (1), (6)의 첫 문장, (3)이 이것이고, (3)의 증명은 출처처럼 두 벡터장을 이어 붙인다. (1)은 출처가 임계점이 둘인 모스 함수로 얻는다. §14.8 첫 문단은 구면 S² 의 특성수가 2 이고 S¹ × S¹ 의 특성수가 0 이라고 적는다. (1)과 (4)의 값과 같다. 예시 '오일러 지표와 견주기'의 정사면체는 §14.9 가 드는 볼록다면체의 겉면의 한 경우이다."
  - ref: allcock-shivkumar-differential-topology
    loc: "Example 2.7.2 와 그 뒤 문단, p. 34; Example 2.7.5, p. 35; Theorem 2.8.2 옆의 여백, p. 38"
    checked: original
    note: "p. 34 는 홀수 차원이면 특성수가 0 이라는 것을 대각선의 자기 교차수의 부호로 보이고, p. 35 는 구면의 특성수가 1 + (−1)ⁿ 이라는 것을 북극에서 남극으로 흐르는 사상의 고정점 둘로 셈한다. (2)와 (1)에 해당한다. p. 38 의 여백은 Theorem 2.8.2 가 짝수 차원 구면에 영점이 없는 벡터장이 없다는 것을 증명한다고 적는다. (6)의 첫 문장이 같은 결론이고, 이 항목은 연속인 접벡터장에 대해 적는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2026-12-30
---

:::statement
콤팩트 다양체 $M$의 지표합 $I(M)$은 [[poincare-hopf-theorem|지표의 합은 벡터장에 따르지 않는다]]의 것이고, 연속 접벡터장은 [[tangent-vector-field-on-a-manifold|다양체 위의 매끄러운 접벡터장]], 곱 $M \frown P$는 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]], $\mathbb{S}^n$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 것이다. 원환면 $T = \{x \in \mathbb{R}^3 : (\sqrt{x_1^2 + x_2^2} - 2)^2 + x_3^2 = 1\}$과 행렬의 집합 $\mathcal{A}$를 벡터의 집합으로 옮긴 $\operatorname{vec}(\mathcal{A})$는 [[preimage-examples|정칙값의 역상의 예]], $\operatorname{O}(n)$과 $\operatorname{SO}(n)$은 [[rotation-group|직교군과 회전군]]의 것이다. $M \subseteq \mathbb{R}^N$은 [[compact-space|콤팩트]] $m$차원 다양체이고 $m \ge 0$이다. 다음이 성립한다.

1. (구면) $n \ge 0$인 정수 $n$에서 $I(\mathbb{S}^n) = 1 + (-1)^n$이다. 곧 $n$이 짝수이면 $2$, 홀수이면 $0$이다.
2. (홀수 차원) $m$이 홀수이면 $I(M) = 0$이다.
3. (곱) $P \subseteq \mathbb{R}^{N'}$이 콤팩트 $\ell$차원 다양체이고 $\ell \ge 0$이면 $M \frown P$는 콤팩트 $m + \ell$차원 다양체이고 $I(M \frown P) = I(M)\,I(P)$이다.
4. (원환면) $I(T) = I(\mathbb{S}^1 \frown \mathbb{S}^1) = 0$이다.
5. (직교군과 회전군) $n \ge 2$이면 $I(\operatorname{vec}(\operatorname{O}(n))) = I(\operatorname{vec}(\operatorname{SO}(n))) = 0$이다. $n = 1$이면 두 값은 차례로 $2$와 $1$이다.
6. (영점이 있어야 하는 경우) $n$이 짝수이면 $\mathbb{S}^n$ 위의 모든 연속 접벡터장에 영점이 있다. 더 일반으로 $k$가 자연수이고 $n_1, \dots, n_k$가 $0$ 이상인 짝수이면, 곱 $\mathbb{S}^{n_1} \frown \cdots \frown \mathbb{S}^{n_k}$의 지표합은 $2^k$이고 그 위의 모든 연속 접벡터장에 영점이 있다.
7. (구별하기) $\mathbb{S}^2$에서 $T$로 가는 매끄러운 미분동형은 없다. $\mathbb{S}^4$에서 $\mathbb{S}^2 \frown \mathbb{S}^2$로 가는 매끄러운 미분동형도 없다.
:::

:::english
Let $M$ be a compact $m$-manifold and $I(M)$ its index sum.

1. $I(\mathbb{S}^n) = 1 + (-1)^n$ for $n \ge 0$.
2. If $m$ is odd, $I(M) = 0$.
3. $I(M \frown P) = I(M)\,I(P)$ for compact manifolds $M$ and $P$.
4. $I(T) = I(\mathbb{S}^1 \frown \mathbb{S}^1) = 0$ for the torus $T$.
5. The orthogonal and rotation groups have index sum $0$ for $n \ge 2$; for $n = 1$ the values are $2$ and $1$.
6. Every continuous tangent field on an even-dimensional sphere has a zero. A product of $k$ even-dimensional spheres has index sum $2^k$, and every continuous tangent field on it has a zero.
7. $\mathbb{S}^2$ is not diffeomorphic to $T$, and $\mathbb{S}^4$ is not diffeomorphic to $\mathbb{S}^2 \frown \mathbb{S}^2$.
:::

## 직관

어느 접벡터장으로 세어도 답이 같다면, 가장 세기 쉬운 것을 고르면 됩니다. 장부를 검산할 때 어떤 순서로 더해도 합이 같다는 것을 알면 가장 편한 순서로 더하는 것과 같습니다. 구면에서는 한 극으로 몰려가는 접벡터장을 씁니다. 영점은 두 극뿐이고, 흩어지는 쪽의 지표는 $1$, 모여드는 쪽의 지표는 차원에 따라 $1$이나 $-1$입니다.

영점이 하나도 없는 접벡터장을 찾으면 셈은 더 쉽습니다. 원환면은 축 둘레로 돌릴 수 있고, 그때 움직이지 않는 점이 없으므로 답은 $0$입니다. 직교군에서는 행렬을 한쪽에서 곱해 움직이는 것이 같은 일을 합니다.

홀수 차원에서는 아무것도 찾지 않아도 됩니다. 모든 화살표를 뒤집으면 지표의 부호가 모두 바뀌는데 합은 그대로여야 하므로, 합은 $0$일 수밖에 없습니다.

## 증명

:::idea
[[poincare-hopf-theorem|지표의 합은 벡터장에 따르지 않는다]]의 (2)를 알맞은 접벡터장에 쓴다. 곱에서는 두 접벡터장을 이어 붙이고, 영점에서의 미분의 행렬식이 곱으로 나뉜다는 것을 쓴다.
:::

:::hint
$e \in \mathbb{S}^n$일 때 $x$를 $e - \langle e, x \rangle x$로 보내는 접벡터장의 영점은 어디이고, 거기서 접공간 위의 미분은 무엇인가?
:::

:::hint
$X^T = -X$이면 $\operatorname{vec}(AX)$는 $\operatorname{vec} A$에서의 접벡터이다. $A$가 가역이고 $X \ne O$일 때 $AX = O$일 수 있는가?
:::

:::proof
$0$은 그 자리에 맞는 영벡터를 뜻하고, 영점과 지표에 관한 (1)–(8)은 [[tangent-vector-field-on-a-manifold|다양체 위의 매끄러운 접벡터장]]의 것이다.

**(1).** $e = e_1 \in \mathbb{S}^n$이라 하고 $v(x) = e - \langle e, x \rangle x$로 둔다. $\langle v(x), x \rangle = 0$이므로 $v$는 매끄러운 접벡터장이다([[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (1)). $v(x) = 0$이면 $e = \langle e, x \rangle x$이고 노름을 견주면 $\langle e, x \rangle$는 $1$이거나 $-1$이므로 $x = e$이거나 $x = -e$이다. 거꾸로 두 점은 영점이다. $h \in T_x\mathbb{S}^n$에서
$$
d_xv(h) = -\langle e, h \rangle x - \langle e, x \rangle h
$$
이고, $x = e$나 $x = -e$이면 $\langle e, h \rangle = 0$이다. 따라서 $d_ev(h) = -h$이고 $d_{-e}v(h) = h$이다. $n \ge 1$이면 두 행렬식은 $(-1)^n$과 $1$이므로 (3)의 (iii)에 의해 지표의 합은 $1 + (-1)^n$이다. $n = 0$이면 $\mathbb{S}^0 = \{e, -e\}$이고 지표가 모두 $1$이므로 합은 $2$이다.

**(2).** $M$ 위의 영점이 유한 개인 매끄러운 접벡터장 $v$를 잡는다. $-v$의 영점은 $v$의 영점과 같고 $m$이 홀수이므로 (8)에 의해 $\operatorname{ind}_p(-v) = -\operatorname{ind}_p(v)$이다. 두 접벡터장의 지표의 합은 모두 $I(M)$이므로 $I(M) = -I(M)$이고 $I(M) = 0$이다.

**(3).** $M \frown P$는 $m + \ell$차원 다양체이고([[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 (3)), 닫혀 있고 유계이므로 콤팩트이다([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)). $M$이나 $P$가 공집합이면 양쪽이 $0$이다. [[tangent-fields-with-nondegenerate-zeros|영점이 모두 비퇴화인 접벡터장]]의 (5)에 의해 영점이 유한 개이고 모두 비퇴화인 매끄러운 접벡터장 $v$와 $w$를 $M$과 $P$ 위에서 잡고
$$
V(p \frown q) = v(p) \frown w(q)
$$
로 정한다. $T_{p \frown q}(M \frown P)$는 $h \in T_pM$과 $k \in T_qP$에 대한 $h \frown k$ 전체의 집합이므로([[tangent-space-of-a-manifold|다양체의 접공간]]의 (6)) $V$는 매끄러운 접벡터장이다. $V$의 영점은 $v$의 영점 $p$와 $w$의 영점 $q$에 대한 $p \frown q$이고, 거기서
$$
d_{p \frown q}V(h \frown k) = d_pv(h) \frown d_qw(k)
$$
이다. 이것은 단사이므로 $V$의 영점은 모두 비퇴화이다.

$m, \ell \ge 1$이면 $T_pM$의 기저와 $T_qP$의 기저를 이어 붙여 만든 기저에 관한 행렬은 블록 대각행렬이므로 $\det d_{p \frown q}V = \det d_pv \cdot \det d_qw$이다([[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 (4)). 따라서 (3)의 (iii)에 의해 $\operatorname{ind}_{p \frown q}(V) = \operatorname{ind}_p(v)\operatorname{ind}_q(w)$이다. $m = 0$이고 $\ell \ge 1$이면 $d_{p \frown q}V$는 $0 \frown k$를 $0 \frown d_qw(k)$로 보내고 $\operatorname{ind}_p(v) = 1$이므로 같은 등식이 성립한다. $\ell = 0$이고 $m \ge 1$인 경우도 같고, $m = \ell = 0$이면 세 지표가 모두 $1$이다. 영점의 쌍 전체에서 더하면([[sum-over-a-finite-set|유한집합 위의 합]]의 (8)) $I(M \frown P) = I(M)\,I(P)$이다.

**(4).** $x \in T$에서 $v(x) = (-x_2, x_1, 0)$으로 둔다. $x$를 셋째 축 둘레로 각 $t$만큼 돌린 점은 $\sqrt{x_1^2 + x_2^2}$과 $x_3$이 $x$의 것과 같으므로 $T$에 들고, $t$에 대한 이 곡선의 $t = 0$에서의 속도가 $v(x)$이다. 따라서 $v$는 매끄러운 접벡터장이다. $x_1 = x_2 = 0$이면 $(0 - 2)^2 + x_3^2 \ge 4$이므로 $x \notin T$이다. 그러므로 $v$에는 영점이 없고 $I(T) = 0$이다. $\mathbb{S}^1 \frown \mathbb{S}^1$에서 $T$로 가는 매끄러운 미분동형이 있으므로([[preimage-examples|정칙값의 역상의 예]]의 (3)) 지표의 합은 벡터장에 따르지 않는다의 (3)에 의해 $I(\mathbb{S}^1 \frown \mathbb{S}^1) = 0$이다.

**(5).** $\operatorname{vec}(\operatorname{O}(n))$은 콤팩트 다양체이고 $\operatorname{vec} A$에서의 접공간은 $\{\operatorname{vec}(AX) : X^T = -X\}$이다(정칙값의 역상의 예의 (1)). $\det$는 $\operatorname{O}(n)$에서 $1$과 $-1$만을 값으로 갖는 연속함수이므로([[matrix-space-metric|행렬 공간의 노름과 거리]]의 (4)의 (i)) $\operatorname{vec}(\operatorname{SO}(n))$은 $\operatorname{vec}(\operatorname{O}(n))$에서 열려 있고 닫혀 있다. 따라서 콤팩트 다양체이고 접공간은 같다.

$n \ge 2$라 하고, $(2, 1)$ 성분이 $1$, $(1, 2)$ 성분이 $-1$이고 나머지 성분이 $0$인 $n \times n$ 행렬을 $X$라 하자. $X^T = -X$이고 $X \ne O$이다. $\operatorname{vec} A$를 $\operatorname{vec}(AX)$로 보내는 사상은 선형사상의 제한이므로 매끄럽고, 두 다양체 위의 접벡터장이다. $A$가 가역이므로 $AX \ne O$이고 영점이 없다. 따라서 두 지표합은 $0$이다. $n = 1$이면 $\operatorname{O}(1) = \{(1), (-1)\}$, $\operatorname{SO}(1) = \{(1)\}$이므로 지표의 합은 벡터장에 따르지 않는다의 (5)에 의해 지표합은 $2$와 $1$이다.

**(6).** 짝수 차원 구면의 지표합은 (1)에 의해 $2$이고, (3)을 되풀이해 쓰면 곱의 지표합은 $2^k$이다. $0$이 아니므로 지표의 합은 벡터장에 따르지 않는다의 (4)에 의해 연속 접벡터장에 영점이 있다. 첫 문장은 $k = 1$인 경우이다.

**(7).** 매끄러운 미분동형이 있으면 지표합이 같아야 한다(지표의 합은 벡터장에 따르지 않는다의 (3)). 그러나 $I(\mathbb{S}^2) = 2$이고 $I(T) = 0$이다. 또 $I(\mathbb{S}^4) = 2$이고 $I(\mathbb{S}^2 \frown \mathbb{S}^2) = 4$이다.
:::

## 예시와 반례

:::example[작은 차원의 표]
| 다양체 | 차원 | 지표합 |
|---|---|---|
| 점 $k$개 | $0$ | $k$ |
| $\mathbb{S}^1$ | $1$ | $0$ |
| $\mathbb{S}^2$ | $2$ | $2$ |
| $T$ | $2$ | $0$ |
| $\mathbb{S}^2 \frown \mathbb{S}^1$ | $3$ | $0$ |
| $\mathbb{S}^2 \frown \mathbb{S}^2$ | $4$ | $4$ |

$\mathbb{S}^0 \frown \mathbb{S}^2$는 구면 두 개를 떼어 놓은 것이고 지표합은 $2 \cdot 2 = 4$입니다. 조각별로 더한 $2 + 2$와 같습니다.
:::

:::example[오일러 지표와 견주기]
정사면체의 겉면은 꼭짓점 $4$개, 변 $6$개, 면 $4$개이고 [[euler-characteristic-of-a-complex|오일러 지표]]는 $4 - 6 + 4 = 2$입니다. 공처럼 부풀리면 구면이 되는 모양이고, $I(\mathbb{S}^2) = 2$와 같은 수입니다. 원환면 모양으로 이어 붙인 꼭짓점 $7$개, 변 $21$개, 삼각형 $14$개인 복합체에서는 $7 - 21 + 14 = 0$이고 $I(T) = 0$과 같습니다.

여기서는 두 예에서 두 수가 같다는 것을 보았을 뿐입니다. 삼각형으로 나눈 다양체에서 오일러 지표와 지표합이 늘 같다는 일반 정리는 이 사이트에서 증명하지 않았고, 이 강의의 어떤 증명에도 쓰지 않습니다. 삼각형으로 나누는 대신 드람 코호몰로지의 차원을 번갈아 더하고 빼서 정한 오일러 표수가 콤팩트한 다양체의 지표합과 같다는 것은 뒤의 강의의 [[morse-inequalities-and-euler-characteristic|모스 부등식과 드람 오일러 표수]]의 (4)에 있습니다.
:::

:::counterexample[지표합이 같아도 같은 다양체는 아니다]
$\mathbb{S}^1$과 $\mathbb{S}^3$과 $T$의 지표합은 모두 $0$입니다. 차원이 같은 것끼리도 그렇습니다. $\mathbb{S}^3$과 $\mathbb{S}^1 \frown \mathbb{S}^2$는 둘 다 $3$차원이고 지표합이 $0$입니다. 앞의 것은 [[sphere-is-simply-connected|단일연결]]입니다. 뒤의 것은 첫 성분을 읽어 $\mathbb{S}^1$로 보낼 수 있고, $\mathbb{S}^1$을 한 바퀴 도는 닫힌 곡선이 한 점으로 줄어들지 않으므로 단일연결이 아닙니다. 그래서 두 다양체는 미분동형이 아닙니다. 지표합은 다른 것을 다르다고 말해 줄 때만 쓸모가 있습니다.
:::

:::counterexample[콤팩트라는 가정이 없으면]
$\mathbb{R}^3$에는 영점이 없는 상수 벡터장도 있고, $v(x) = x$처럼 영점 하나의 지표가 $1$인 것도 있습니다. 홀수 차원에서 지표의 합이 $0$이라는 (2)는 콤팩트한 다양체에 대한 말입니다.
:::

## 확인 질문

:::check[$\mathbb{S}^2 \frown \mathbb{S}^3$ 위의 접벡터장의 영점이 모두 비퇴화이면 영점의 개수는 짝수인가 홀수인가?]
짝수입니다. 지표합은 $2 \cdot 0 = 0$이고 지표는 $1$이나 $-1$이므로 $1$인 것과 $-1$인 것의 개수가 같습니다.
:::

:::check[짝수 차원 구면의 접벡터장에 영점이 있다는 것은 대척 사상의 차수로도 증명했다. 두 증명은 어떻게 다른가?]
차수의 증명은 영점이 없다고 하고 항등사상을 대척 사상으로 변형해 모순을 얻습니다. $x$와 $-x$를 잇는 구면의 모양에 기댄 논법입니다. 여기서는 지표합이 $0$이 아니라는 것만 쓰므로, 지표합을 알기만 하면 구면이 아닌 다양체에도 같은 말을 할 수 있습니다. $\mathbb{S}^2 \frown \mathbb{S}^2$가 그런 예입니다.
:::
