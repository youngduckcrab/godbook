---
title: 다양체인 것과 아닌 것
title_en: "Examples and Non-examples of Manifolds"
aliases: ["구면은 다양체이다", "원환면", "뾰족한 곡선", "sphere as a manifold", "cusp", "torus"]
kind: proposition
field: low-dimensional-topology
msc: ["57R40", "58A05"]
level: undergrad
summary: "단위구면, 매끄러운 사상의 그래프, 원환면, 옮긴 부분공간은 다양체이고 그 접공간을 계산한다. 만나는 두 직선, 뾰족한 곡선, 원뿔은 원점에서의 속도를 견주어 어떤 차원의 다양체도 아님을 보인다."
requires: [smooth-manifold-in-rn, tangent-space-of-a-manifold, smooth-map-on-a-subset, unit-sphere-in-rn, standard-inner-product, subspace, homeomorphism, jacobian-matrix, local-parametrization-of-a-manifold, rn-identifications-and-concatenation, extension-to-a-basis, interior-extremum, heine-borel-in-rn]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "2.1, p. 41–42; Example 2.9, p. 44–45; Lemma 2.10, p. 46; Example 2.11, p. 47"
    checked: original
    note: "출처는 구면이 다양체라는 것을 극사영, 그래프, 정칙값의 역상의 세 가지로 보인다. 이 항목의 (1)은 방정식으로 잘라 내는 길이다. 그래프, 부분공간, 곱은 출처 p. 42 의 예이고 그래프의 접공간은 Lemma 2.10 에 있다. (5)의 세 집합이 다양체가 아니라는 증명은 접공간의 차원과 곡선의 속도로 쓴 것이다. (1)의 접공간의 식은 출처의 Example 2.11 에 접다발의 꼴로 있고, 확인은 독자에게 맡긴다."
  - ref: petrunin-curves-and-surfaces
    loc: "1 Definitions, E Implicitly defined curves, Exercise 1.8, p.14, curves.tex:267–272; 8 Definitions, E Implicitly defined surfaces, 8.3 Exercise, p.78, surfaces-def.tex:113–116; Semisolutions 8.3, p.193, sol-new.tex:1150–1162"
    checked: original
    note: "Exercise 1.8 은 y² = x³ 으로 주어진 집합이 단순곡선인지, 매끄러운 곡선인지 묻는다. (5)의 (ii)와 같은 집합이다. 8.3 은 x² + y² − z² = ℓ 이 매끄러운 곡면인 ℓ 을 묻고, 풀이는 ℓ = 0 일 때의 원뿔((5)의 (iii))이 원점의 근방에서 어느 좌표로도 그래프가 아니라는 것으로 답한다. 이 항목은 원점의 접공간으로 보인다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$m$차원 다양체와 곱 $M \frown L$은 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 것이고, 접공간 $T_pM$은 [[tangent-space-of-a-manifold|다양체의 접공간]], 매끄러운 사상과 매끄러운 미분동형은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이다. $n$은 $0$ 이상인 정수이고 $N$, $P$는 자연수, $m$은 자연수이며, 구면 $\mathbb{S}^n \subseteq \mathbb{R}^{n+1}$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 것이다. $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이다. 다음이 성립한다.

1. (구면) $\mathbb{S}^n$은 $\mathbb{R}^{n+1}$ 안의 $n$차원 콤팩트 다양체이고, 모든 $x \in \mathbb{S}^n$에서
   $$
   T_x\mathbb{S}^n = \{v \in \mathbb{R}^{n+1} : \langle x, v \rangle = 0\}
   $$
   이다.
2. (그래프) $U \subseteq \mathbb{R}^m$이 열린집합이고 $h : U \to \mathbb{R}^P$가 매끄러우면, 그래프 $G = \{u \frown h(u) : u \in U\} \subseteq \mathbb{R}^{m+P}$는 $m$차원 다양체이고, $u$에서의 값이 $u \frown h(u)$인 함수 $U \to G$는 매끄러운 미분동형이며, $T_{u \frown h(u)}G = \{v \frown Dh(u)v : v \in \mathbb{R}^m\}$이다.
3. (원환면) $\mathbb{S}^1 \frown \mathbb{S}^1 = \{x \in \mathbb{R}^4 : x_1^2 + x_2^2 = 1,\ x_3^2 + x_4^2 = 1\}$은 $\mathbb{R}^4$ 안의 $2$차원 콤팩트 다양체이다.
4. (부분공간) $V$가 $\mathbb{R}^N$의 [[subspace|부분공간]]이고 $a \in \mathbb{R}^N$이면 $\{a + v : v \in V\}$는 $\dim V$차원 다양체이고, 그 모든 점에서의 접공간은 $V$이다.
5. (다양체가 아닌 것) 다음 세 집합은 $0$ 이상인 어떤 정수 $d$에 대해서도 $d$차원 다양체가 아니다.
   - (i) (두 직선의 합집합) $\{x \in \mathbb{R}^2 : x_1x_2 = 0\}$
   - (ii) (뾰족한 곡선) $\{x \in \mathbb{R}^2 : x_1^3 = x_2^2\}$
   - (iii) (원뿔) $\{x \in \mathbb{R}^3 : x_3^2 = x_1^2 + x_2^2\}$

   (ii)의 집합은 $t$에서의 값이 $(t^2, t^3)$인 사상에 의해 $\mathbb{R}$과 [[homeomorphism|위상동형]]이다.
6. (가장 큰 차원) $\mathbb{R}^N$ 안의 $N$차원 다양체가 콤팩트이면 그것은 공집합이다.
:::

:::english
Let $n \ge 0$ be an integer and let $m$, $N$, $P$ be natural numbers.

1. (Spheres) $\mathbb{S}^n$ is a compact $n$-dimensional manifold in $\mathbb{R}^{n+1}$, and $T_x\mathbb{S}^n = \{v \in \mathbb{R}^{n+1} : \langle x, v \rangle = 0\}$ for every $x \in \mathbb{S}^n$.
2. (Graphs) For $U \subseteq \mathbb{R}^m$ open and $h : U \to \mathbb{R}^P$ smooth, the graph $G = \{u \frown h(u) : u \in U\}$ is an $m$-dimensional manifold, the map with value $u \frown h(u)$ at $u$ is a smooth diffeomorphism $U \to G$, and $T_{u \frown h(u)}G = \{v \frown Dh(u)v : v \in \mathbb{R}^m\}$.
3. (Torus) $\mathbb{S}^1 \frown \mathbb{S}^1 = \{x \in \mathbb{R}^4 : x_1^2 + x_2^2 = 1, x_3^2 + x_4^2 = 1\}$ is a compact $2$-dimensional manifold in $\mathbb{R}^4$.
4. (Affine subspaces) For a linear subspace $V$ of $\mathbb{R}^N$ and $a \in \mathbb{R}^N$, the set $\{a + v : v \in V\}$ is a manifold of dimension $\dim V$ whose tangent space at every point is $V$.
5. (Non-manifolds) For no integer $d \ge 0$ is any of the following a $d$-dimensional manifold: (i) the union of two lines $\{x \in \mathbb{R}^2 : x_1x_2 = 0\}$; (ii) the cusp $\{x \in \mathbb{R}^2 : x_1^3 = x_2^2\}$; (iii) the cone $\{x \in \mathbb{R}^3 : x_3^2 = x_1^2 + x_2^2\}$. The set in (ii) is homeomorphic to $\mathbb{R}$ by the map with value $(t^2, t^3)$ at $t$.
6. (Top dimension) A compact $N$-dimensional manifold in $\mathbb{R}^N$ is empty.
:::

## 직관

방정식 하나로 잘라 낸 집합이 늘 다양체인 것은 아닙니다. 구면의 방정식은 구면의 어느 점에서나 전미분이 $0$이 아니어서 매끄러운 집합을 줍니다. 두 직선, 뾰족한 곡선, 원뿔의 방정식은 원점에서 전미분이 $0$이 됩니다. 전미분이 $0$이라는 것만으로 다양체가 아니라고 할 수는 없으므로, 실제로 아니라는 것은 따로 보여야 합니다.

그 방법은 속도를 세는 것입니다. 원점에서 떠나는 속도가 너무 많으면 접공간이 둘레의 공간 전체가 되어야 하고, 그러면 집합은 열린집합이어야 합니다. 두 직선과 원뿔이 그렇습니다. 뾰족한 곡선은 반대입니다. 원점을 지나는 매끄러운 곡선은 원점에서 속도가 $0$일 수밖에 없어서, $1$차원이라면 있어야 할 접벡터가 없습니다. 이 곡선은 직선과 위상동형이므로, $\mathbb{R}^2$ 안의 매끄러운 다양체인지는 위상만으로 정해지지 않는다는 예이기도 합니다.

## 증명

:::idea
다양체라는 쪽은 방정식, 매개화, 곱, 펴는 미분동형 가운데 하나로 보인다. 다양체가 아니라는 쪽은 차원 $d$의 경우를 나눈다. 열린집합이 아니면 $d$는 둘레의 공간의 차원이 아니고, 고립점이 아니면 $d \ne 0$이다. 남는 경우는 원점의 접공간을 계산해 어긋남을 찾는다.
:::

:::hint
뾰족한 곡선 안의 매끄러운 곡선 $\gamma$가 $\gamma(0) = (0, 0)$이면 $\gamma_1$은 $0$에서 최솟값을 갖는다. 왜 그런가? 그다음 $t^{-1}\gamma_2(t)$를 제곱해 보라.
:::

:::proof
**(1).** $\mathbb{R}^{n+1}$ 위의 매끄러운 사상 $g(x) = (x_1^2 + \cdots + x_{n+1}^2 - 1)e_1$에 대하여 $\mathbb{S}^n = \{x : g(x) = 0_{\mathbb{R}^1}\}$이다. 편도함수를 계산하면 $Dg(x)v = 2\langle x, v \rangle e_1$이고([[jacobian-matrix|야코비 행렬]]의 (4)), $x \in \mathbb{S}^n$이면 $Dg(x)x = 2e_1$이므로 $Dg(x)$는 전사이다. [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (1)의 (ii)에 의해 $\mathbb{S}^n$은 $n$차원 다양체이고, [[tangent-space-of-a-manifold|다양체의 접공간]]의 (3)에 의해 $T_x\mathbb{S}^n = \operatorname{Ker} Dg(x)$이다. 콤팩트인 것은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (1)이다.

**(2).** $\psi(u) = u \frown h(u)$로 정한 $\psi : U \to \mathbb{R}^{m+P}$는 매끄럽다. 앞의 $m$개 좌표를 취하는 선형사상을 $G$로 제한한 것이 $\psi : U \to G$의 역함수이므로 $\psi : U \to G$는 매끄러운 미분동형이다. $W = \{x \in \mathbb{R}^{m+P} : (x_1, \dots, x_m) \in U\}$는 열린집합이고 $W \cap G = G$이므로, 국소 매개화, 그래프, 방정식의 (1)의 (iii)이 항등사상 $\rho$로 모든 점에서 성립한다. 따라서 $G$는 $m$차원 다양체이다. 같은 항목의 (3)에 의해 $\psi$는 $G$의 국소 매개화이고 $D\psi(u)v = v \frown Dh(u)v$이므로 접공간의 식은 다양체의 접공간의 (2)이다.

**(3).** $\mathbb{S}^1$은 $1$차원 다양체이므로 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 (3)에 의해 $\mathbb{S}^1 \frown \mathbb{S}^1$은 $2$차원 다양체이고, [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 (vii)에 의해 콤팩트이다. 등식은 이어 붙이기의 정의이다.

**(4).** $d = \dim V$라 하자. $V$의 기저 $v_1, \dots, v_d$를 $\mathbb{R}^N$의 기저 $v_1, \dots, v_N$으로 늘리고([[extension-to-a-basis|일차독립인 열을 기저로 늘리기]]의 (2)), $y$를 $y_1v_1 + \cdots + y_Nv_N$으로 보내는 동형사상을 $C : \mathbb{R}^N \to \mathbb{R}^N$이라 하자. $\Phi(x) = C^{-1}(x - a)$로 정한 $\Phi : \mathbb{R}^N \to \mathbb{R}^N$은 매끄러운 미분동형이고 $\{a + v : v \in V\}$를 $C^{-1}(V) = E_d^N$으로 보낸다. 따라서 이 집합은 $d$차원 다양체이고, 다양체의 접공간의 (1)에 의해 접공간은 $\{v : C^{-1}v \in E_d^N\} = V$이다.

**(5).** 집합을 차례로 $X$, $Y$, $Z$라 하고 원점을 $0$으로 쓰자. 이들이 $d$차원 다양체라고 가정한다. 공집합이 아니므로 $d$는 둘레의 공간의 차원 이하이다. 셋은 모두 열린집합이 아니다. $s > 0$이 아무리 작아도 $(s, s) \notin X$, $(-s, 0) \notin Y$, $(0, 0, s) \notin Z$이기 때문이다. 따라서 ℝᴺ 안의 매끄러운 다양체의 (1)의 (i)에 의해 $X$, $Y$에서는 $d \ne 2$, $Z$에서는 $d \ne 3$이다.

$t$에서의 값이 $(t, 0)$, $(0, t)$인 곡선은 $X$ 안에 있으므로 $e_1, e_2 \in T_0X$이고 $T_0X = \mathbb{R}^2$이다. $\dim T_0X = d$이므로 $d = 2$가 되어 어긋난다. 같은 방법으로 $t$에서의 값이 $(t, 0, t)$, $(0, t, t)$, $(-t, 0, t)$인 곡선은 $Z$ 안에 있으므로 $e_1 + e_3$, $e_2 + e_3$, $-e_1 + e_3$이 $T_0Z$에 든다. 첫째와 셋째의 합과 차에서 $e_3$과 $e_1$을, 둘째에서 $e_2$를 얻으므로 $T_0Z = \mathbb{R}^3$이고 $d = 3$이 되어 어긋난다.

$Y$에서 $d$는 $0$이나 $1$이다. $t \ne 0$이면 $(t^2, t^3) \in Y$는 원점이 아니고 $t$를 줄이면 원점에 얼마든지 가까우므로 $d \ne 0$이다. $d = 1$이면 $T_0Y$에 영벡터가 아닌 $\gamma'(0)$이 있다. 모든 $t$에서 $\gamma_1(t)^3 = \gamma_2(t)^2 \ge 0$이므로 $\gamma_1(t) \ge 0 = \gamma_1(0)$이고, [[interior-extremum|극값에서 미분계수는 0 이다]]의 (3)에 의해 $\gamma_1'(0) = 0$이다. $t \ne 0$이면
$$
\begin{aligned}
&\bigl(t^{-1}\gamma_2(t)\bigr)^2 \\
&= \bigl(t^{-1}\gamma_1(t)\bigr)^2\gamma_1(t)
\end{aligned}
$$
이다. $t$가 $0$으로 갈 때 왼쪽은 $\gamma_2'(0)^2$으로, 오른쪽은 $\gamma_1'(0)^2 \cdot \gamma_1(0) = 0$으로 수렴하므로 $\gamma_2'(0) = 0$이다. $\gamma'(0)$이 영벡터가 되어 어긋난다.

마지막으로 $\alpha(t) = (t^2, t^3)$으로 정한 $\alpha : \mathbb{R} \to Y$는 연속이다. $x \in Y$이고 $x_1 = 0$이면 $x_2 = 0$이므로 $x = \alpha(0)$이다. $x_1 \ne 0$이면 $t = x_2x_1^{-1}$에서 $t^2 = x_2^2x_1^{-2} = x_1$이고 $t^3 = x_1 \cdot x_2x_1^{-1} = x_2$이므로 $x = \alpha(t)$이다. 거꾸로 $t \ne 0$이면 $\alpha(t)$의 둘째 성분을 첫째 성분으로 나눈 값이 $t$이므로, $x_1 \ne 0$이면 $x_2x_1^{-1}$이고 $x_1 = 0$이면 $0$인 함수 $\beta : Y \to \mathbb{R}$가 $\alpha$의 역함수이다. $\beta$는 $x_1 \ne 0$인 점의 근방에서 연속함수의 몫이고, 모든 $x \in Y$에서 $\beta(x)^2 = x_1$이므로 원점에서도 연속이다. 따라서 $\alpha$는 위상동형사상이다.

**(6).** $M$이 콤팩트인 $N$차원 다양체이고 공집합이 아니라고 하자. [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)에 의해 첫째 좌표 $x_1$이 가장 큰 점 $x \in M$이 있다. $M$은 열린집합이므로 어떤 $s > 0$에 대하여 $x + se_1 \in M$이고, 그 첫째 좌표는 $x_1 + s > x_1$이어서 어긋난다.
:::

## 예시와 반례

:::example[$n = 0$일 때의 구면과 그 접공간]
$\mathbb{S}^0 = \{e_1, -e_1\} \subseteq \mathbb{R}^1$은 두 점으로 된 $0$차원 다양체입니다. (1)의 식은 $x = e_1$과 $x = -e_1$에서 모두 $\{v \in \mathbb{R}^1 : v_1 = 0\} = \{0_{\mathbb{R}^1}\}$을 주고, 이것은 $0$차원 다양체의 접공간과 맞습니다.
:::

:::example[꼭짓점을 뺀 원뿔]
$Z = \{x \in \mathbb{R}^3 : x_3^2 = x_1^2 + x_2^2\}$에서 원점을 뺀 $Z - \{0\}$은 $2$차원 다양체입니다. 열린집합 $\mathbb{R}^3 - \{0\}$ 위에서 $g(x) = (x_3^2 - x_1^2 - x_2^2)e_1$의 전미분은
$$
\begin{aligned}
&Dg(p)v \\
&= 2(p_3v_3 - p_1v_1 - p_2v_2)e_1
\end{aligned}
$$
이고, $p \ne 0$이면 $v = (-p_1, -p_2, p_3)$에서 $2\lVert p \rVert^2e_1$이므로 전사입니다. $Z$가 다양체가 아닌 까닭은 원점 하나에 있습니다.
:::

:::counterexample[상이 다양체인지는 사상이 매끄러운지만으로 정해지지 않는다]
$u$에서의 값이 $(u_1u_2, 0)$인 사상 $\mathbb{R}^2 \to \mathbb{R}^2$의 상은 $\{x \in \mathbb{R}^2 : x_2 = 0\}$입니다. 상은 $1$차원 다양체이지만 정의역은 $2$차원이고, 이 사상은 상의 매개화가 아닙니다. 거꾸로 (5)의 (ii)의 집합은 $te_1$에서의 값이 $(t^2, t^3)$인 매끄러운 단사 사상의 상이지만 다양체가 아닙니다.
:::

## 확인 질문

:::check[정사각형의 둘레 $\{x \in \mathbb{R}^2 : \max\{|x_1|, |x_2|\} = 1\}$은 $1$차원 다양체인가?]
아닙니다. 점 $(1, 1)$을 지나고 둘레 안에 머무는 매끄러운 곡선 $\gamma$는 두 성분이 모두 $1$ 이하이므로 $\gamma_1$과 $\gamma_2$가 $0$에서 최댓값을 갖고, $\gamma'(0)$은 영벡터입니다. $1$차원 다양체라면 접공간에 영벡터가 아닌 벡터가 있어야 합니다.
:::

:::check[(5)의 세 집합에서 원점을 빼면 모두 다양체가 되는가?]
됩니다. 두 직선에서 원점을 뺀 집합은 열린집합 $\mathbb{R}^2 - \{0\}$ 위의 $g(x) = x_1x_2e_1$로 잘라 낸 것이고 $Dg(p)v = (p_2v_1 + p_1v_2)e_1$은 $p \ne 0$에서 전사입니다. 뾰족한 곡선에서는 $g(x) = (x_1^3 - x_2^2)e_1$의 $Dg(p)v = (3p_1^2v_1 - 2p_2v_2)e_1$이 $p \ne 0$에서 전사입니다. 원뿔도 같습니다. 셋의 차원은 차례로 $1$, $1$, $2$입니다.
:::
