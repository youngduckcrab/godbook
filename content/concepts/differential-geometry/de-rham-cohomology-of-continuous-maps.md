---
title: 연속사상과 드람 코호몰로지의 위상 불변성
title_en: "Continuous Maps and Topological Invariance of De Rham Cohomology"
aliases: ["드람 코호몰로지의 위상 불변성", "연속사상이 드람 코호몰로지에 유도하는 사상", "콤팩트 다양체 사이의 연속사상의 매끄러운 근사", "topological invariance of de Rham cohomology", "smooth approximation of continuous maps between compact manifolds"]
kind: theorem
field: differential-geometry
msc: ["58A12", "55P10", "57R12"]
level: grad
summary: "콤팩트 다양체 사이의 연속사상이 매끄러운 사상과 호모토픽이라는 것과, 호모토픽인 두 매끄러운 사상이 매끄럽게 호모토픽이라는 것을 관 근방으로 증명한다. 그래서 연속사상도 드람 코호몰로지에 사상을 유도하고, 호모토피 동치인 콤팩트 다양체의 드람 코호몰로지는 같다."
requires: [abstract-smooth-manifold, smooth-map-between-abstract-manifolds, submanifold-of-an-abstract-manifold, embedded-and-abstract-manifolds-agree, whitney-embedding-theorem, tubular-neighbourhood-theorem, smooth-map-on-a-subset, smooth-bump-functions, homotopy-of-maps, homotopy-is-an-equivalence-relation, homotopy-equivalence, de-rham-cohomology, homotopy-invariance-of-de-rham-cohomology, de-rham-cohomology-of-spheres, cohomology-of-a-finite-quotient, real-projective-space-and-grassmannian, orbit-space-examples, homotopy-equivalence-induces-isomorphism]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Poincaré lemma, 9-cohomology.tex:197–237, 283–302"
    checked: original
    note: "호모토피 동치인 다양체의 코호몰로지가 같다는 진술(227–237행)과 위상 불변량이라는 언급이 있다. 연속사상을 매끄러운 사상으로 바꾸는 근사 정리는 다른 책의 정리를 증명 없이 인용한다(210–212행). 이 항목은 콤팩트한 경우에 관 근방 정리로 그 걸음을 증명한다."
  - ref: chua-differential-geometry
    loc: "De Rham cohomology, dg.tex:2559"
    checked: original
    note: "위상공간으로서 호모토피 동치인 두 다양체가 근사에 의해 매끄럽게도 호모토피 동치라는 것과, 그래서 드람 코호몰로지가 호모토피형에만 달려 있다는 것을 말로 적은 곳이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$H^k$와 매끄러운 사상이 유도하는 사상은 [[de-rham-cohomology|드람 코호몰로지]], 매끄럽게 호모토픽이라는 말은 [[homotopy-invariance-of-de-rham-cohomology|드람 코호몰로지의 호모토피 불변성]]의 것이고, 연속함수의 호모토피와 호모토픽은 [[homotopy-of-maps|연속사상의 호모토피]], 호모토피 동치와 호모토피 동치사상은 [[homotopy-equivalence|호모토피 동치]]의 것이다. $M$, $N$, $P$는 콤팩트한 [[abstract-smooth-manifold|매끄러운 다양체]]이고 차원은 달라도 된다.

1. (매끄러운 사상으로 바꾸기)
   - (i) 모든 연속함수 $f : M \to N$은 어떤 매끄러운 사상 $M \to N$과 호모토픽이다.
   - (ii) 매끄러운 $g, h : M \to N$이 연속함수로서 호모토픽이면 매끄럽게 호모토픽이다.
2. (연속사상이 유도하는 사상) $f : M \to N$이 연속이면, $f$와 호모토픽인 모든 매끄러운 $g$에서 $g^* : H^k(N) \to H^k(M)$은 같다. 이것을 $f^*$로 쓴다.
   - (i) $f$가 매끄러우면 이 $f^*$는 앞의 것과 같다. 모든 $f^*$는 선형이고 류의 곱을 보존한다.
   - (ii) $f, f' : M \to N$이 호모토픽이면 $f^* = f'^*$이다.
   - (iii) $f : M \to N$과 $u : N \to P$가 연속이면 $(u \circ f)^* = f^* \circ u^*$이다.
3. (위상 불변성) $f : M \to N$이 호모토피 동치사상이면 모든 $k$에서 $f^* : H^k(N) \to H^k(M)$은 동형사상이다. 특히 콤팩트한 두 다양체가 위상동형이면 미분동형이 아니어도 모든 $k$에서 드람 코호몰로지가 동형이다.
4. (호모토피 동치가 아닌 다양체)
   - (i) $n \ge 2$이면 $\mathbb{S}^n$과 $(\mathbb{S}^1)^n$은 호모토피 동치가 아니다.
   - (ii) $\mathbb{S}^2 \times \mathbb{S}^2$과 $\mathbb{S}^4$는 호모토피 동치가 아니다.
   - (iii) $n \ge 1$이고 $n$이 짝수이면 $\mathbb{R}\mathrm{P}^n$은 $n$차원 구면과도, 원 $n$개의 곱과도 호모토피 동치가 아니다.
:::

:::english
Let $M$, $N$, $P$ be compact smooth manifolds.

1. (Smoothing) Every continuous $f : M \to N$ is homotopic to a smooth map, and smooth maps that are homotopic as continuous maps are smoothly homotopic.
2. (Induced maps) For continuous $f : M \to N$ all smooth $g$ homotopic to $f$ induce the same map, denoted $f^* : H^k(N) \to H^k(M)$. It agrees with the earlier $f^*$ for smooth $f$, is linear and multiplicative, depends only on the homotopy class of $f$, and satisfies $(u \circ f)^* = f^* \circ u^*$.
3. (Topological invariance) A homotopy equivalence induces isomorphisms. In particular homeomorphic compact manifolds have isomorphic de Rham cohomology.
4. (Manifolds that are not homotopy equivalent) $\mathbb{S}^n$ and $(\mathbb{S}^1)^n$ for $n \ge 2$; $\mathbb{S}^2 \times \mathbb{S}^2$ and $\mathbb{S}^4$; and, for even $n \ge 1$, $\mathbb{R}\mathrm{P}^n$ and either $\mathbb{S}^n$ or $(\mathbb{S}^1)^n$.
:::

## 직관

형식을 당기려면 사상을 미분해야 합니다. 그래서 정의만 보면 드람 코호몰로지는 매끄러운 구조에 매여 있습니다. 그런데 호모토피 불변성에 따르면 사상을 조금 움직여도 유도하는 사상이 바뀌지 않습니다. 연속사상 가까이에는 매끄러운 사상이 있으므로, 연속사상을 그 가까이의 매끄러운 사상으로 바꾸어 당기면 됩니다.

바꾸는 방법이 여럿이라는 것이 문제입니다. (1)의 (ii)가 그것을 해결합니다. 같은 연속사상에서 나온 두 매끄러운 사상은 연속적으로 이어져 있고, 콤팩트한 다양체에서는 그 이음도 매끄럽게 고칠 수 있습니다.

정의에는 다양체를 유클리드 공간에 넣는 방법이 들어가지 않습니다. 매장은 (1)의 증명에서만 쓰이고, $f^*$는 $f$와 호모토픽인 매끄러운 사상이면 어느 것으로 계산해도 됩니다.

## 증명

:::idea
휘트니의 매장으로 두 다양체를 유클리드 공간 안으로 옮기고 관 근방 정리의 (7)을 쓴다. 나머지는 호모토피가 동치관계이고 합성과 맞는다는 것에서 나온다.
:::

:::hint
$f$와 호모토픽인 매끄러운 사상이 $g$와 $g'$이면 $g$와 $g'$은 어떤 관계인가?
:::

:::proof
**(1).** $M = \emptyset$이면 $M \to N$인 함수는 하나뿐이고 매끄럽다. $M \ne \emptyset$이라 하자. $f$나 $g$가 있으므로 $N \ne \emptyset$이다. [[whitney-embedding-theorem|휘트니의 매장 정리]]의 (3)과 [[embedded-and-abstract-manifolds-agree|ℝᴺ 안의 다양체와의 일치]]의 (6)에 의해, 유클리드 공간 안의 콤팩트한 다양체 $X \subseteq \mathbb{R}^L$과 $Y \subseteq \mathbb{R}^Q$, 미분동형 $a : M \to X$와 $b : N \to Y$가 있다. [[tubular-neighbourhood-theorem|콤팩트 다양체의 관 근방]]의 (4)에 의해 $Y$의 관 반지름이 있고, 그 항목의 (7)을 $X$에서 $Y$로 가는 사상에 쓸 수 있다. $Z = \{te_1 \frown x : 0 \le t \le 1,\ x \in X\}$라 하자.

(i) $b \circ f \circ a^{-1} : X \to Y$는 연속이므로 관 근방의 (7)의 (i)에 의해 매끄러운 $g_0 : X \to Y$와, $H(0 \frown x) = b(f(a^{-1}(x)))$, $H(e_1 \frown x) = g_0(x)$인 연속인 $H : Z \to Y$가 있다. 여기의 매끄러움은 유클리드 공간의 부분집합 사이의 뜻이고, 일치의 (2)의 (i)에 의해 다양체 사이의 뜻과 같다. $g = b^{-1} \circ g_0 \circ a$는 매끄럽고, $(p, t)$를 $b^{-1}(H(te_1 \frown a(p)))$로 보내는 것은 $f$에서 $g$로의 호모토피이다.

(ii) $(p, t)$에서의 값이 $G(p, t)$인 호모토피가 $g$에서 $h$로 간다고 하자. $te_1 \frown x$를 $b(G(a^{-1}(x), t))$로 보내는 함수 $Z \to Y$는 연속이고 양 끝에서 매끄러운 $b \circ g \circ a^{-1}$, $b \circ h \circ a^{-1}$이다. 관 근방의 (7)의 (iii)에 의해 양 끝이 같은 매끄러운 $H : Z \to Y$가 있다. $\sigma$가 $0$에서 $1$까지의 [[smooth-bump-functions|이음 함수]]일 때
$$
\begin{aligned}
&F : \mathbb{R} \times M \to N, \\
&F(t, p) = b^{-1}\bigl(H(\sigma(t)e_1 \frown a(p))\bigr)
\end{aligned}
$$
라 하자. $F(0, p) = g(p)$이고 $F(1, p) = h(p)$이다.

$F$가 매끄럽다는 것을 보인다. $(t_0, p_0)$을 잡고 $z_0 = \sigma(t_0)e_1 \frown a(p_0) \in Z$라 하자. [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 정의에 의해 $z_0$의 열린 근방 $O \subseteq \mathbb{R}^{1+L}$과 매끄러운 $\widehat{H} : O \to \mathbb{R}^Q$가 있어 $O \cap Z$에서 $\widehat{H} = H$이다. $(t, p)$를 $\sigma(t)e_1 \frown a(p)$로 보내는 것은 $\mathbb{R} \times M$에서 $\mathbb{R}^{1+L}$로 가는 [[smooth-map-between-abstract-manifolds|매끄러운 사상]]이고 값이 $Z$에 든다. 그러므로 $(t_0, p_0)$의 근방에서 $b \circ F$는 $\widehat{H}$와 이것의 합성이고 $\mathbb{R}^Q$로 가는 매끄러운 사상이다. $Y$는 $\mathbb{R}^Q$의 부분다양체이므로 [[submanifold-of-an-abstract-manifold|초기 성질]]에 의해 $b \circ F$는 $Y$로 가는 매끄러운 사상이고, $b^{-1}$을 합성해도 매끄럽다.

**(2).** (1)의 (i)에 의해 $f$와 호모토픽인 매끄러운 사상이 있다. $g$, $g'$이 그런 사상이면 [[homotopy-is-an-equivalence-relation|호모토픽이라는 것은 동치관계이므로]] $g$와 $g'$은 호모토픽이고, (1)의 (ii)에 의해 매끄럽게 호모토픽이다. 호모토피 불변성의 (2)에 의해 $g^* = g'^*$이다.

(i) $f$가 매끄러우면 $g = f$로 잡을 수 있다. 선형성과 곱의 보존은 $g^*$의 성질이다. (ii) $f$와 호모토픽인 매끄러운 사상은 $f'$과도 호모토픽이다. (iii) $g$가 $f$와, $v$가 $u$와 호모토픽인 매끄러운 사상이면 동치관계의 항목의 (6)에 의해 $v \circ g$는 $u \circ f$와 호모토픽이고 매끄럽다. 그러므로 $(u \circ f)^* = (v \circ g)^* = g^* \circ v^* = f^* \circ u^*$이다.

**(3).** $u : N \to M$이 연속이고 $u \circ f$와 $f \circ u$가 항등함수와 호모토픽이다고 하자. (2)에 의해 $f^* \circ u^*$와 $u^* \circ f^*$는 항등사상이 유도하는 사상, 곧 항등사상이다. 위상동형사상은 호모토피 동치사상이다.

**(4).** 여기의 다양체는 모두 콤팩트하므로 (3)에 의해 어느 차수의 차원이 다른 것을 보이면 된다. [[de-rham-cohomology-of-spheres|구면과 원환면의 드람 코호몰로지]]의 (1)과 (4)를 쓴다. (i) $n \ge 2$이면 $H^1(\mathbb{S}^n) = \{0\}$이고 $\dim H^1((\mathbb{S}^1)^n) = n$이다. (ii) $H^2(\mathbb{S}^4) = \{0\}$이다. $\pi : \mathbb{S}^2 \times \mathbb{S}^2 \to \mathbb{S}^2$이 첫째 사영이고 $y$가 $\mathbb{S}^2$의 점이며 $i(x) = (x, y)$이면 $\pi \circ i$가 항등사상이므로 $i^* \circ \pi^*$도 그렇다. $\pi^*$가 단사이므로 $H^2(\mathbb{S}^2 \times \mathbb{S}^2) \ne \{0\}$이다. (iii) $n$이 짝수이면 [[cohomology-of-a-finite-quotient|유한군으로 나눈 몫의 드람 코호몰로지]]의 (4)에 의해 [[real-projective-space-and-grassmannian|실사영공간]]의 $H^n(\mathbb{R}\mathrm{P}^n) = \{0\}$이고, $H^n(\mathbb{S}^n)$과 $H^n((\mathbb{S}^1)^n)$은 $1$차원이다.
:::

## 예시와 반례

:::example[모서리가 있는 사상을 당기기]
$\mathbb{S}^1$의 점을 $e(s) = (\cos 2\pi s, \sin 2\pi s)$로 적습니다. $0 \le s \le \frac{1}{2}$이면 $f(e(s)) = e(2s)$, $\frac{1}{2} \le s \le 1$이면 $f(e(s)) = e(1)$인 연속함수 $f$는 $e(0)$과 $e(\frac{1}{2})$에서 미분할 수 없습니다. 한 바퀴를 빨리 돌고 멈추어 있는 사상입니다. $h_t(s)$를 $(1 - t)\min(2s, 1) + ts$로 두면 $h_t(0) = 0$, $h_t(1) = 1$이므로 $e(h_t(s))$는 $f$에서 항등사상으로의 호모토피입니다. 그래서 $f$를 미분하지 않고도 $f^*$가 $H^1(\mathbb{S}^1)$의 항등사상이라는 것을 압니다.
:::

:::example[짝수 차원 구면의 대척 사상]
$n \ge 2$가 짝수이면 $\mathbb{S}^n$의 대척 사상은 $H^n(\mathbb{S}^n)$에 $-1$배로 작용합니다. (2)의 (ii)에 의해 이 사상은 연속인 호모토피로도 항등사상과 이을 수 없습니다.
:::

:::counterexample[코호몰로지가 같아도 호모토피 동치가 아닐 수 있다]
(3)의 거꾸로는 성립하지 않습니다. $\mathbb{R}\mathrm{P}^2$과 한 점은 콤팩트하고 모든 $k$에서 $H^k$의 차원이 같습니다. 그러나 [[homotopy-equivalence-induces-isomorphism|호모토피 동치사상은 기본군의 동형을 유도하는데]], $\mathbb{R}\mathrm{P}^2$의 기본군은 [[orbit-space-examples|원소가 둘]]이고 한 점의 기본군은 원소가 하나입니다.
:::

## 확인 질문

:::check[$M$과 $N$ 가운데 하나만 콤팩트하면 이 항목을 그대로 쓸 수 있는가?]
그대로는 쓸 수 없습니다. 증명에서 $M$의 콤팩트성은 관 근방의 (7)의 $X$에, $N$의 콤팩트성은 관 반지름이 있다는 데에 쓰였습니다.
:::

:::check[$f : \mathbb{S}^2 \to (\mathbb{S}^1)^2$이 연속이면 $f^* : H^2((\mathbb{S}^1)^2) \to H^2(\mathbb{S}^2)$은 무엇인가?]
$0$입니다. $H^2((\mathbb{S}^1)^2)$은 $[\lambda_1] \wedge [\lambda_2]$가 생성하고, $f^*$는 곱을 보존하며 $f^*[\lambda_1] \in H^1(\mathbb{S}^2) = \{0\}$입니다.
:::
