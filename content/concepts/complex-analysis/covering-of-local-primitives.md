---
title: 국소 원시함수가 만드는 피복 공간
title_en: The Covering Space of Local Primitives
aliases: [원시함수의 피복 공간, covering space of local primitives]
kind: theorem
field: complex-analysis
msc: ["30", "55"]
level: undergrad
summary: "G 가 복소평면의 열린집합이고 f 가 G 위의 정칙함수이면, 원판 위의 f 의 원시함수의 그래프 전체는 집합 G × ℂ 위에 곱위상과 다른 위상의 기저를 이루고, 첫째 성분을 취하는 함수는 그 위상에서 G 로 가는 피복 사상이다. 열린 부분집합 위의 함수 F 에 대해 z 를 (z, F(z)) 로 보내는 함수가 연속인 것은 정확히 F 가 f 의 원시함수일 때이고, C¹ 경로의 들어올림의 끝점은 경로 적분을 읽어 낸다."
requires: [complex-number, complex-field, complex-conjugate, complex-plane-as-metric-space, open-set-in-metric-space, cartesian-product, power-set, family-of-sets, adding-or-removing-an-element, topological-space, topology-examples, basis-for-a-topology, subspace-topology, comparing-topologies, product-topology, continuous-map, subspace-and-continuity, homeomorphism, complex-derivative, zero-derivative-on-a-region, holomorphic-derivatives-and-cauchy-estimates, primitive-and-path-integral, cauchy-theorem-for-star-shaped-sets, path-in-the-complex-plane, path-integral, derivative-of-complex-valued-function, integral-of-complex-valued-function, fundamental-theorem-for-complex-valued-functions, integrals-over-circles, definition-of-pi, continuous-path, covering-map, path-lifting]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "10.2.1절 Definition, Definition 10.2.1, Proposition 10.2.3 (p.224); 10.2.2절 Unrestricted continuation, Definition 10.2.5 와 그 뒤의 글, Definition 10.2.7 (p.226), Proposition 10.2.11 과 증명, Exercise 10.2.8 (p.227); 4.3절, Theorem 4.3.3 과 증명 (p.100); 4.1.1절 The logarithm, Figure 4.1 과 원을 따라 로그를 이어 가는 글 (p.92–93); 4.1.2절 Winding numbers, Proposition 4.1.2 와 증명 (p.94–95)"
    checked: original
    note: "출처 10.2절은 정의역의 한 점 가까이에서 정한 정칙함수를 연속인 경로를 따라 원판에서 원판으로 이어 가는 것(analytic continuation along a path)을 다루고, 226쪽에서 'The logarithm, and in general every primitive (exercise below), admits unrestricted continuation in the domain where the derivative is defined.' 라고 적으며 그 확인을 Exercise 10.2.8(p.227)에 둔다. 이 항목의 (2)와 (4)는 원시함수에 대한 그 이어 가기를 피복 사상과 들어올림으로 말한 것이다. 출처 Definition 10.2.7 의 정칙 피복 사상은 ℂ 의 열린집합에서 ℂ 의 열린집합으로 가는 정칙함수이고, 이 항목의 p_f 는 정의역이 집합 G × ℂ 에 새 위상을 준 공간이므로 그 정의의 것이 아니다. 출처 Proposition 10.2.11 은 정칙 피복 사상의 국소적인 역함수를 모든 경로를 따라 이어 갈 수 있다는 것이고, 경로를 유한 개의 원판으로 나누어 앞 원판의 것과 맞는 가지를 차례로 정한다. 출처 Theorem 4.3.3(p.100)은 단일연결 영역 위의 원시함수를 한 점에서 z 로 가는 경로를 따른 적분으로 정하고, 이 항목은 원시함수를 하나로 정하지 않고 원판 위의 원시함수를 모두 모은다. 출처 4.1.1절은 log 1 = 0 에서 시작해 단위원을 따라 로그의 값을 이어 가면 다시 1 에 왔을 때 2πi 가 되는 것을 보이고 Figure 4.1 에 그 허수부를 나선으로 그린다. 예시 '원점을 뺀 평면 위의 1/z' 와 겹친다. Proposition 4.1.2 의 증명은 닫힌 경로를 유한 개의 원판으로 덮고 원판마다 log(z − p) 의 가지를 앞의 것과 맞게 잡아, 적분이 처음 가지와 마지막 가지의 값의 차라는 것을 얻는다. (4)를 f(z) = 1/(z − p) 에 쓴 것과 발상이 같다."
  - ref: isabelle-hol-complex-analysis
    loc: "보조정리 global_primitive, Riemann_Mapping.thy:442–554"
    checked: original
    note: "출처의 global_primitive 는 연결인 열린집합 S 에서 모든 정칙함수의 모든 닫힌 경로 위의 적분이 0 이라고 가정하고, 정한 점에서 z 로 가는 경로를 선택 연산자로 하나 골라 그 경로를 따른 적분으로 S 위의 원시함수를 정한다. 이 항목의 피복 공간은 경로를 고르지 않고 원시함수에 이르기 위한 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이다. $\mathbb{C}$의 거리와 위상, 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, $\mathbb{C}$의 부분집합에는 부분공간 위상([[subspace-topology]])을 준다. 정칙함수와 복소 미분계수는 [[complex-derivative|복소 미분]], 복소 원시함수는 [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 것이다. 함수의 제한 $f|_D$는 [[adding-or-removing-an-element]], 곱집합은 [[cartesian-product]], 집합족은 [[family-of-sets]], 멱집합 $\mathscr{P}$는 [[power-set]]의 것이다. 위상의 기저와 생성한 위상은 [[basis-for-a-topology|위상의 기저와 생성된 위상]], "섬세하다"는 [[comparing-topologies|위상의 비교]], 곱위상은 [[product-topology|두 공간의 곱위상]], 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 판의 족, 고르게 덮인 열린집합, 피복 사상, 들어올림은 [[covering-map|피복 사상]], "$y_0$에서 시작하는 들어올림"은 [[path-lifting|경로 들어올림]]의 (1)의 것이다. C¹ 경로는 [[path-in-the-complex-plane|경로]], 경로 적분은 [[path-integral|경로 적분]]의 것이다.

아래에서 $G$는 $\mathbb{C}$의 열린집합이고 $f : G \to \mathbb{C}$는 정칙함수이다. $G$는 연결이 아니어도 되고 공집합이어도 된다. **원판**은 복소수 $a$와 양의 실수 $r$에 대한 열린 공 $B(a, r)$이다. $W$가 $G$의 부분집합인 열린집합일 때, $W$ 위의 $f|_W$의 복소 원시함수를 "$W$ 위의 $f$의 원시함수"라 한다.

**국소 원시함수의 그래프.** $D$가 $D \subseteq G$인 원판이고 $F : D \to \mathbb{C}$가 $D$ 위의 $f$의 원시함수일 때
$$
V(D, F) = \{(z, F(z)) : z \in D\}
$$
로 쓴다. 이것은 집합 $G \times \mathbb{C}$의 부분집합이다. 이런 집합 전체의 집합족을
$$
\begin{aligned}
\mathcal{B}_f = \{&V \in \mathscr{P}(G \times \mathbb{C}) : \\
&D \subseteq G \text{인 원판 } D \text{와} \\
&D \text{ 위의 } f \text{의 원시함수 } F \text{가} \\
&\text{있어 } V = V(D, F)\}
\end{aligned}
$$
라 한다. $(z, w) \in G \times \mathbb{C}$에서의 값이 $z$인 함수를 $p_f : G \times \mathbb{C} \to G$라 한다.

다음이 성립한다.

1. (위상의 기저) $\mathcal{B}_f$는 집합 $G \times \mathbb{C}$ 위의 위상의 기저이다. 이것이 생성한 위상을 $\mathcal{T}_f$라 하고, 위상공간 $(G \times \mathbb{C}, \mathcal{T}_f)$를 $Y_f$라 한다. $Y_f$의 위상은 곱위상이 아니다(아래 (5)).
2. (피복 사상) $p_f : Y_f \to G$는 피복 사상이다. 구체적으로, $D \subseteq G$인 모든 원판 $D$에 대하여
   $$
   \begin{aligned}
   \mathcal{V}_D &= \{V \in \mathcal{B}_f : \\
   &\quad D \text{ 위의 } f \text{의 원시함수 } F \text{가} \\
   &\quad \text{있어 } V = V(D, F)\}
   \end{aligned}
   $$
   는 $D$ 위의 판의 족이다. 또 $D$ 위의 $f$의 원시함수 $F$ 하나를 정하고 $z$에서의 값이 $F(z) + c$인 함수를 $F + c$라 하면, $\mathcal{V}_D$의 원소는 정확히 복소수 $c$에 대한 $V(D, F + c)$이고, 서로 다른 $c$는 서로 다른 원소를 준다.
3. (연속과 원시함수) $W \subseteq G$가 열린집합이고 $F : W \to \mathbb{C}$가 함수라 하자. $z$에서의 값이 $(z, F(z))$인 함수 $W \to Y_f$가 연속인 것은 정확히 $F$가 $W$ 위의 $f$의 원시함수일 때이다.
4. (C¹ 경로의 들어올림) $\gamma : [0, 1] \to \mathbb{C}$가 상이 $G$의 부분집합인 C¹ 경로이고 $w_0$이 복소수라 하자. $t \in [0, 1]$에서
   $$
   h(t) = w_0 + \int_0^t f(\gamma(s))\,\gamma'(s)\,ds
   $$
   로 두면, $(\gamma(0), w_0)$에서 시작하는 $\gamma$의 ($p_f$를 통한) 들어올림은 $t$에서의 값이 $(\gamma(t), h(t))$인 함수이다. 그 끝점은 $\bigl(\gamma(1),\ w_0 + \int_\gamma f\bigr)$이다.
5. (곱위상과의 비교) $\mathcal{T}_f$는 $G \times \mathbb{C}$의 곱위상보다 섬세하다. $G \ne \emptyset$이면 진짜로 더 섬세하다. 이때 $\mathcal{B}_f$의 원소는 하나도 곱위상에서 열려 있지 않다.
:::

:::english
Let $G$ be an open subset of $\mathbb{C}$ and $f : G \to \mathbb{C}$ a holomorphic function. $G$ need not be connected and may be empty. A **disk** is an open ball $B(a, r)$ with $a$ a complex number and $r$ a positive real number. For an open set $W \subseteq G$, a complex primitive of $f|_W$ on $W$ is called a "primitive of $f$ on $W$".

**Graphs of local primitives.** For a disk $D \subseteq G$ and a primitive $F : D \to \mathbb{C}$ of $f$ on $D$ we write
$$
V(D, F) = \{(z, F(z)) : z \in D\},
$$
a subset of the set $G \times \mathbb{C}$. Let $\mathcal{B}_f$ be the family of all these sets, and let $p_f : G \times \mathbb{C} \to G$ be the function whose value at $(z, w)$ is $z$.

1. (Basis for a topology) $\mathcal{B}_f$ is a basis for a topology on the set $G \times \mathbb{C}$. The topology it generates is denoted by $\mathcal{T}_f$, and $Y_f$ denotes the space $(G \times \mathbb{C}, \mathcal{T}_f)$. Its topology is not the product topology (see (5)).
2. (Covering map) $p_f : Y_f \to G$ is a covering map. More precisely, for every disk $D \subseteq G$, the family $\mathcal{V}_D$ of the sets $V(D, F)$, where $F$ runs over the primitives of $f$ on $D$, is a family of sheets over $D$. If one primitive $F$ of $f$ on $D$ is fixed and $F + c$ denotes the function whose value at $z$ is $F(z) + c$, the elements of $\mathcal{V}_D$ are exactly the sets $V(D, F + c)$, one for each complex number $c$, and different $c$ give different elements.
3. (Continuity and primitives) Let $W \subseteq G$ be open and $F : W \to \mathbb{C}$ a function. The function $W \to Y_f$ whose value at $z$ is $(z, F(z))$ is continuous if and only if $F$ is a primitive of $f$ on $W$.
4. (Lifts of C¹ paths) Let $\gamma : [0, 1] \to \mathbb{C}$ be a C¹ path whose image is a subset of $G$, and let $w_0$ be a complex number. With
   $$
   h(t) = w_0 + \int_0^t f(\gamma(s))\,\gamma'(s)\,ds,
   $$
   the lift of $\gamma$ (through $p_f$) starting at $(\gamma(0), w_0)$ is the function whose value at $t$ is $(\gamma(t), h(t))$. Its end point is $\bigl(\gamma(1),\ w_0 + \int_\gamma f\bigr)$.
5. (Comparison with the product topology) $\mathcal{T}_f$ is finer than the product topology on $G \times \mathbb{C}$. If $G \ne \emptyset$, it is strictly finer, and no element of $\mathcal{B}_f$ is open in the product topology.
:::

## 직관

정칙함수 $f$는 원판 위에서는 언제나 원시함수를 갖습니다. 문제는 그것들을 이어 붙일 때입니다. 원판마다 원시함수가 하나가 아니라 상수만큼 다른 것이 끝없이 많고, 어느 것을 골라야 옆 원판의 것과 맞는지 미리 알 수 없습니다. 이 항목은 고르지 않습니다. 원판 위의 원시함수를 **전부** 모아 하나의 공간으로 만듭니다.

나선 계단이 있는 주차 건물을 떠올려 보세요. 평면도 $G$의 한 점 위에는 높이 $w$가 다른 자리가 많이 있습니다. 어떤 자리에서 출발하든, 바닥의 기울기 $f$가 정해져 있으면 발을 떼는 순간 어느 높이로 가야 하는지가 정해집니다. 원시함수의 그래프 $V(D, F)$는 원판 $D$ 위에 놓인 바닥 한 장입니다. 가까운 두 자리란 같은 바닥 위에 있는 자리이고, 평면도에서 겹쳐 보여도 다른 바닥에 있으면 가깝지 않습니다.

그래서 이 공간의 위상은 $G \times \mathbb{C}$의 곱위상이 아닙니다. 곱위상에서는 높이를 조금 바꾼 점도 가까운 점이지만, 여기서는 높이만 바꾸면 다른 바닥으로 넘어가 버립니다. (5)가 이 차이를 말합니다.

이렇게 두면 원시함수를 찾는 일이 연속함수를 찾는 일로 바뀝니다. (3)에 의해 $W$ 위의 원시함수를 찾는 것은 $W$의 점마다 그 점 바로 위의 자리를 하나씩 정하되 연속이 되게 하는 것과 같습니다. 그리고 (4)에 의해 경로를 따라 걸을 때 높이가 얼마나 변했는지가 바로 경로 적분입니다. 한 바퀴 돌아 제자리로 왔는데 높이가 달라졌다면, 그것이 적분이 $0$이 아닌 닫힌 경로입니다.

## 증명

:::idea
원판 위에서는 원시함수가 있고, 두 원시함수의 차는 상수입니다. 이 두 사실이 증명의 거의 전부입니다. 첫째 사실로 모든 점 $(z, w)$를 지나는 그래프가 있다는 것을 얻고, 둘째 사실로 두 그래프가 한 점에서 만나면 그 가까이에서 겹친다는 것을 얻습니다. 앞의 것이 기저의 덮기 조건과 "역상을 판이 덮는다", 뒤의 것이 기저의 교집합 조건과 "판이 서로소이다"가 됩니다.

(3)과 (4)에서는 연속을 확인할 점 하나를 잡고, 그 점을 지나는 그래프 하나와 비교합니다.
:::

:::hint
원판 $D \subseteq G$와 점 $z \in D$, 복소수 $w$를 정하면 $F(z) = w$인 $D$ 위의 $f$의 원시함수 $F$가 정확히 하나 있습니다. 이것을 먼저 보이세요.
:::

:::hint
$V(D_1, F_1)$과 $V(D_2, F_2)$가 점 $(z, w)$를 함께 가지면, $z$를 중심으로 하는 작은 원판에서 $F_1$과 $F_2$를 비교하세요.
:::

:::proof
**준비: 한 점을 지나는 원시함수.** $D \subseteq G$인 원판 $D$, 점 $z_1 \in D$, 복소수 $w_1$에 대하여 다음을 보인다.

(가) $F(z_1) = w_1$인 $D$ 위의 $f$의 원시함수 $F$가 정확히 하나 있다.

$f|_D$는 [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 정칙함수이므로, [[cauchy-theorem-for-star-shaped-sets|별 모양 집합의 원시함수와 코시 정리]]의 (5)에 의해 $D$ 위의 $f$의 원시함수 $F_0$이 있다. [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (5)의 (i)에 의해 $z$에서의 값이 $F_0(z) + (w_1 - F_0(z_1))$인 함수도 원시함수이고, 그 $z_1$에서의 값은 $w_1$이다. 하나뿐인 것을 보이자. $F$, $H$가 $D$ 위의 $f$의 원시함수이면, 원판 $D$는 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (1)의 (ii)에 의해 영역이므로, [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (5)의 (ii)에 의해 $D$의 모든 점에서 $H = F + C$인 복소수 $C$가 있다. $F(z_1) = H(z_1)$이면 $C = 0$이고 $F = H$이다.

이 논법에서 다음도 얻는다.

(나) $D$ 위의 $f$의 두 원시함수가 $D$의 한 점에서 같은 값을 가지면 $D$의 모든 점에서 같다.

또 $F$가 원판 $D \subseteq G$ 위의 $f$의 원시함수이고 $D' \subseteq D$가 원판이면, [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 $F|_{D'}$은 $D'$ 위의 $f$의 원시함수이고 $V(D', F|_{D'}) \subseteq V(D, F)$이다. 아래에서 이것을 말없이 쓴다. $O$가 $\mathbb{C}$의 열린집합이고 $z \in O$이면 $z$를 중심으로 하고 $O$에 포함되는 원판이 있다는 것([[open-set-in-metric-space]]의 정의)도 그렇다.

**(1)의 증명.** [[basis-for-a-topology|위상의 기저와 생성된 위상]]의 두 조건을 확인한다. $G = \emptyset$이면 $G \times \mathbb{C} = \emptyset$이고 $\mathcal{B}_f = \emptyset$이므로 그 항목의 (4)에 의해 기저이다. 아래의 확인은 이 경우에도 맞다.

*덮기 조건.* $(z, w) \in G \times \mathbb{C}$라 하자. $z$를 중심으로 하는 원판 $D \subseteq G$가 있고, (가)에 의해 $F(z) = w$인 $D$ 위의 $f$의 원시함수 $F$가 있다. $(z, w) = (z, F(z)) \in V(D, F)$이다.

*교집합 조건.* $(z, w) \in V(D_1, F_1) \cap V(D_2, F_2)$라 하자. $z \in D_1 \cap D_2$이고 $F_1(z) = w = F_2(z)$이다. $D_1 \cap D_2$는 열린집합이므로 $z$를 중심으로 하는 원판 $D_3 \subseteq D_1 \cap D_2$가 있다. $F_1|_{D_3}$과 $F_2|_{D_3}$은 $D_3$ 위의 $f$의 원시함수이고 $z$에서 값이 같으므로 (나)에 의해 같은 함수이다. 이것을 $F_3$이라 하면 $(z, w) \in V(D_3, F_3)$이고, $V(D_3, F_3)$은 $V(D_1, F_1)$과 $V(D_2, F_2)$ 둘 다에 포함된다.

**(2)의 증명.** [[covering-map|피복 사상]]의 정의의 (i), (ii), (iii)을 확인한다.

*(i) 연속.* $O$를 $G$의 열린집합이라 하자. $G$가 $\mathbb{C}$에서 열려 있으므로 [[subspace-topology]]의 (3)의 (ii)에 의해 $O$는 $\mathbb{C}$의 열린집합이다. $(z, w) \in p_f^{-1}(O)$이면 $z \in O$이므로, $z$를 중심으로 하는 원판 $D \subseteq O$와 $F(z) = w$인 $D$ 위의 $f$의 원시함수 $F$가 있다. $V(D, F)$의 점은 모두 첫째 성분이 $D$에 들므로 $(z, w) \in V(D, F) \subseteq p_f^{-1}(O)$이다. 따라서 $p_f^{-1}(O) \in \mathcal{T}_f$이다.

*(ii) 전사.* $z \in G$이면 $p_f(z, 0) = z$이다.

*(iii) 고르게 덮인 열린집합.* $z \in G$이면 $z$를 중심으로 하는 원판 $D \subseteq G$가 있고, $D$는 $G$의 열린집합이다. 따라서 $D \subseteq G$인 모든 원판 $D$에서 $\mathcal{V}_D$가 $D$ 위의 판의 족임을 보이면 된다. 판의 족의 네 조건을 확인한다.

- (a) $\mathcal{V}_D$의 정의에 의해 $\mathcal{V}_D \subseteq \mathcal{B}_f$이므로, [[basis-for-a-topology|위상의 기저와 생성된 위상]]의 (2)에 의해 $\mathcal{V}_D$의 원소는 $Y_f$의 열린집합이다.
- (b) $V(D, F)$와 $V(D, H)$가 점 $(z, w)$를 함께 가지면 $F(z) = w = H(z)$이고, (나)에 의해 $F = H$이므로 두 집합은 같다. 곧 서로 다른 두 원소는 서로소이다.
- (c) $V(D, F)$의 점의 첫째 성분은 $D$에 들므로 $\bigcup \mathcal{V}_D \subseteq p_f^{-1}(D)$이다. 거꾸로 $(z, w) \in p_f^{-1}(D)$이면 $z \in D$이고, (가)에 의해 $F(z) = w$인 $D$ 위의 $f$의 원시함수 $F$가 있어 $(z, w) \in V(D, F)$이다.
- (d) $V = V(D, F) \in \mathcal{V}_D$라 하고, $p_f$를 $V$로 제한하고 공역을 $D$로 둔 함수를 $q : V \to D$라 하자. $q(z, F(z)) = z$이므로 $q$는 전단사이다. $p_f$가 연속이므로 [[subspace-and-continuity|부분공간 위상과 연속]]의 (2)와 (3)의 (i)에 의해 $q$는 연속이다. $q$가 열린 사상임을 보이자. $S$를 $V$에서 열린 집합이라 하자. (a)에 의해 $V$가 $Y_f$에서 열려 있으므로 [[subspace-topology]]의 (3)의 (ii)에 의해 $S \in \mathcal{T}_f$이다. $z \in q(S)$이면 $(z, F(z)) \in S$이므로 $(z, F(z)) \in V(D_1, F_1) \subseteq S$인 $\mathcal{B}_f$의 원소 $V(D_1, F_1)$이 있다. $D_1$의 모든 점 $z'$에서 $(z', F_1(z')) \in S$이고 $q(z', F_1(z')) = z'$이므로 $z \in D_1 \subseteq q(S)$이다. $D_1$은 $\mathbb{C}$의 열린집합이고 $D$의 부분집합이므로 $D$에서 열려 있다. 따라서 [[topological-space]]의 (3)에 의해 $q(S)$는 $D$의 열린집합이다. [[homeomorphism|위상동형사상]]의 (1)에 의해 $q$는 위상동형사상이다.

이제 $D$ 위의 $f$의 원시함수 $F$ 하나를 정하자. 복소수 $c$마다 $z$에서의 값이 $F(z) + c$인 함수 $F + c$는 원시함수이므로 $V(D, F + c) \in \mathcal{V}_D$이다. 거꾸로 $H$가 $D$ 위의 $f$의 원시함수이면 (가)의 증명에서 본 대로 $H = F + c$인 복소수 $c$가 있다. $c \ne c'$이면 $D$의 중심 $a$에서 $V(D, F + c)$의 첫째 성분이 $a$인 점은 $(a, F(a) + c)$ 하나이고 $V(D, F + c')$의 그런 점은 $(a, F(a) + c')$이므로 두 집합은 다르다.

**(3)의 증명.** $z$에서의 값이 $(z, F(z))$인 함수를 $s : W \to Y_f$라 하자.

$F$가 $W$ 위의 $f$의 원시함수라 하자. $O \in \mathcal{T}_f$이고 $z_1 \in s^{-1}(O)$라 하자. $(z_1, F(z_1)) \in V(D_1, F_1) \subseteq O$인 $\mathcal{B}_f$의 원소 $V(D_1, F_1)$이 있다. $z_1 \in D_1 \cap W$이고 $F_1(z_1) = F(z_1)$이다. $z_1$을 중심으로 하는 원판 $D \subseteq D_1 \cap W$를 잡으면 $F|_D$와 $F_1|_D$는 $D$ 위의 $f$의 원시함수이고 $z_1$에서 값이 같으므로 (나)에 의해 같다. 따라서 $D$의 모든 점 $z$에서 $s(z) = (z, F_1(z)) \in V(D_1, F_1) \subseteq O$이고, $z_1 \in D \subseteq s^{-1}(O)$이다. [[topological-space]]의 (3)에 의해 $s^{-1}(O)$는 열린집합이고, $s$는 연속이다.

거꾸로 $s$가 연속이라 하자. $z_1 \in W$라 하고, $z_1$을 중심으로 하는 원판 $D \subseteq W$와 $F_1(z_1) = F(z_1)$인 $D$ 위의 $f$의 원시함수 $F_1$을 (가)로 얻는다. $V(D, F_1)$은 $Y_f$의 열린집합이므로
$$
\begin{aligned}
&s^{-1}\bigl(V(D, F_1)\bigr) \\
&\quad = \{z \in D : F(z) = F_1(z)\}
\end{aligned}
$$
은 $W$의 열린집합이고, $W$가 $\mathbb{C}$에서 열려 있으므로 $\mathbb{C}$의 열린집합이다. 이 집합은 $z_1$을 원소로 가지므로, $z_1$을 중심으로 하는 원판 $D_2 \subseteq D$가 있어 $D_2$ 위에서 $F = F_1$이다. [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 $F$는 $z_1$에서 복소 미분가능하고 $F'(z_1) = F_1'(z_1) = f(z_1)$이다. $z_1$은 $W$의 아무 점이었으므로 $F$는 $W$ 위의 $f$의 원시함수이다.

**(4)의 증명.** [[continuous-path]]의 (5)에 의해 $\gamma$는 $G$의 연속 경로이다. $f$는 연속이고 $\gamma'$은 연속이므로 $t$에서의 값이 $f(\gamma(t))\gamma'(t)$인 함수 $g : [0, 1] \to \mathbb{C}$는 연속이다([[path-integral|경로 적분]]의 정의). [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (2)에 의해 $h$는 미분가능한 함수이고 $h' = g$이며 $h(0) = w_0$이다. $t$에서의 값이 $(\gamma(t), h(t))$인 함수를 $\lambda : [0, 1] \to Y_f$라 하자. $p_f \circ \lambda = \gamma$이고 $\lambda(0) = (\gamma(0), w_0)$이다.

$\lambda$가 연속임을 보이자. $O \in \mathcal{T}_f$이고 $t_1 \in \lambda^{-1}(O)$라 하자. $\lambda(t_1) \in V(D_1, F_1) \subseteq O$인 $\mathcal{B}_f$의 원소 $V(D_1, F_1)$이 있다. $\gamma(t_1) \in D_1$이고 $F_1(\gamma(t_1)) = h(t_1)$이다. $\gamma$가 연속이므로 실수 $\delta > 0$이 있어 $J = \{t \in [0, 1] : |t - t_1| < \delta\}$의 모든 $t$에서 $\gamma(t) \in D_1$이다. $J$는 구간이다. $J$ 위에서 [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (1)에 의해 $F_1 \circ \gamma|_J$는 미분가능한 함수이고 $t$에서의 미분계수가
$$
F_1'(\gamma(t))\,\gamma'(t) = f(\gamma(t))\,\gamma'(t) = h'(t)
$$
이다(제한의 미분계수는 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (2)에 의해 같다). 그 항목의 (7)에 의해 $J$에서 $F_1 \circ \gamma$와 $h$의 차는 상수이고, $t_1$에서 두 값이 같으므로 $J$의 모든 $t$에서 $F_1(\gamma(t)) = h(t)$이다. 따라서 $t \in J$이면 $\lambda(t) = (\gamma(t), F_1(\gamma(t))) \in V(D_1, F_1) \subseteq O$이다. $J$는 $t_1$을 원소로 갖는 $[0, 1]$의 열린집합이므로 [[topological-space]]의 (3)에 의해 $\lambda^{-1}(O)$는 열린집합이다.

그러므로 $\lambda$는 $\gamma$의 들어올림이고 $(\gamma(0), w_0)$에서 시작한다. [[path-lifting|경로 들어올림]]의 (1)에 의해 그런 들어올림은 하나뿐이다. 끝점은 $\lambda(1) = (\gamma(1), h(1))$이고, 경로 적분의 정의에 의해 $h(1) = w_0 + \int_\gamma f$이다.

**(5)의 증명.** $O$가 곱위상에서 열려 있고 $(z, w) \in O$라 하자. [[product-topology|두 공간의 곱위상]]의 (3)에 의해 $z \in U$, $w \in N$이고 $U \times N \subseteq O$인 $G$의 열린집합 $U$와 $\mathbb{C}$의 열린집합 $N$이 있다. $U$는 $\mathbb{C}$의 열린집합이기도 하므로 $z$를 중심으로 하는 원판 $D \subseteq U$와 $F(z) = w$인 $D$ 위의 $f$의 원시함수 $F$가 있다. $F$는 연속이므로 $z$를 중심으로 하는 원판 $D' \subseteq D$가 있어 $D'$의 모든 점에서 $F$의 값이 $N$에 든다. 그러면 $(z, w) \in V(D', F|_{D'}) \subseteq U \times N \subseteq O$이다. 따라서 $O \in \mathcal{T}_f$이고, [[comparing-topologies|위상의 비교]]의 (2)에 의해 $\mathcal{T}_f$는 곱위상보다 섬세하다.

$V(D, F) \in \mathcal{B}_f$라 하고 $a$를 $D$의 중심이라 하자. $V(D, F)$가 곱위상에서 열려 있다면 [[product-topology|두 공간의 곱위상]]의 (3)에 의해 $a \in U$, $F(a) \in N$이고 $U \times N \subseteq V(D, F)$인 열린집합 $U$, $N$이 있다. $N$은 $F(a)$를 중심으로 하는 원판을 품으므로 $w' \ne F(a)$인 $w' \in N$이 있다. $(a, w') \in U \times N \subseteq V(D, F)$이면 $w' = F(a)$가 되어 모순이다. 따라서 $\mathcal{B}_f$의 원소는 하나도 곱위상에서 열려 있지 않다. $G \ne \emptyset$이면 덮기 조건에 의해 $\mathcal{B}_f$에 원소가 있고, 그 원소는 $\mathcal{T}_f$에는 속하지만 곱위상에는 속하지 않으므로 $\mathcal{T}_f$는 진짜로 더 섬세하다.
:::

## 예시와 반례

:::example[f 가 영함수일 때]
$f$가 $G$ 위의 영함수이면 원판 $D \subseteq G$ 위의 $f$의 원시함수는 정확히 상수함수입니다. 그래서 $V(D, F)$는 복소수 $c$에 대한 $D \times \{c\}$이고, 바닥은 모두 수평입니다. 한 층에서 다른 층으로 가는 길이 없습니다. $\mathcal{T}_f$는 $G$의 위상과 $\mathbb{C}$의 이산위상([[topology-examples]])의 곱위상입니다. 실제로 그 곱위상의 열린집합 $O$와 점 $(z, c) \in O$에 대해 $D \times \{c\} \subseteq O$인 $z$ 중심의 원판 $D$가 있고, 거꾸로 $D \times \{c\}$는 그 곱위상에서 열려 있습니다. $p_f$는 [[covering-map|피복 사상]]의 (4)의 사영입니다.
:::

:::example[원점을 뺀 평면 위의 1/z]
$G = \mathbb{C} - \{0\}$이고 $f(z) = 1/z$라 합시다. $t \in [0, 1]$에서 $\gamma(t) = \exp(2\pi i t)$인 닫힌 C¹ 경로를 $(1, 0)$에서 시작해 들어올립니다. $f(\gamma(s))\gamma'(s) = 2\pi i$이므로 (4)의 $h$는 $h(t) = 2\pi i t$이고, 들어올림은 $t$를 $(\exp(2\pi i t), 2\pi i t)$로 보냅니다. 끝점은 $(1, 2\pi i)$입니다. 평면에서는 제자리로 돌아왔지만 높이는 $2\pi i$만큼 달라졌습니다. 이 차이 $2\pi i$는 [[integrals-over-circles|원 경로 위의 적분]]의 (1)의 값과 같습니다.
:::

:::counterexample[같은 집합에 곱위상을 주면]
$G \ne \emptyset$일 때 집합 $G \times \mathbb{C}$에 $\mathcal{T}_f$ 대신 곱위상을 주면 $p_f$는 피복 사상이 아닙니다. 피복 사상의 섬유는 [[covering-map|피복 사상]]의 (2)에 의해 이산공간이어야 합니다. 그런데 $z \in G$ 위의 섬유 $\{z\} \times \mathbb{C}$에서 한 점 $(z, w)$를 품는 곱위상의 열린집합은 [[product-topology|두 공간의 곱위상]]의 (3)에 의해 $(z, w')$, $w' \ne w$인 점도 품으므로, 한 점 집합이 열려 있지 않습니다.
:::

:::counterexample[정칙이 아닌 함수: 켤레를 취하는 함수]
$f(z) = \overline{z}$([[complex-conjugate]])인 $f : \mathbb{C} \to \mathbb{C}$는 연속이지만, 어느 원판 $D$ 위에도 원시함수가 없습니다. $F' = f|_D$인 정칙함수 $F$가 있다면 [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)에 의해 $f|_D$가 정칙함수입니다. 그 켤레 $\overline{f|_D}$는 $z$를 $z$로 보내는 정칙함수이므로, [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (5)의 (ii)에 의해 $f|_D$는 상수가 되어야 하는데 그렇지 않습니다. 그래서 $\mathcal{B}_f$에 해당하는 집합족은 공집합이고 덮기 조건이 깨집니다. $f$가 정칙이라는 가정은 원판 위의 원시함수를 얻는 데 쓰입니다.
:::

## 확인 질문

:::check[닫힌 경로의 들어올림은 언제 닫혀 있나요?]
$\gamma : [0, 1] \to \mathbb{C}$가 상이 $G$에 드는 닫힌 C¹ 경로이면, (4)에 의해 $(\gamma(0), w_0)$에서 시작하는 들어올림의 끝점은 $(\gamma(0), w_0 + \int_\gamma f)$입니다. 이것이 시작점과 같은 것은 정확히 $\int_\gamma f = 0$일 때입니다. 시작 높이 $w_0$은 상관이 없습니다.
:::

:::check[두 바닥이 한 점에서 만났다가 갈라질 수는 없나요?]
없습니다. $V(D_1, F_1)$과 $V(D_2, F_2)$가 점 $(z, w)$를 함께 가지면 $F_1$과 $F_2$는 $z$ 가까이의 원판에서 미분계수가 같고 $z$에서의 값도 같으므로 그 원판 위에서 같은 함수입니다. 이것이 (1)의 교집합 조건입니다. 다만 $D_1 \cap D_2$ 전체에서 같은지는 $D_1 \cap D_2$가 연결이라는 것까지 써야 나옵니다.
:::

:::check[G 가 연결이 아니어도 되나요?]
됩니다. 증명은 $G$의 점마다 그 점을 중심으로 하는 원판이 $G$에 포함된다는 것만 썼습니다. $G$가 만나지 않는 두 원판의 합집합이면 $Y_f$는 두 원판 위의 부분이 서로 떨어져 있는 공간이 되고, $p_f$는 여전히 피복 사상입니다.
:::
