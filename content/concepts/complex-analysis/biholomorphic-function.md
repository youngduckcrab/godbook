---
title: 쌍정칙 함수
title_en: Biholomorphic Functions
aliases: [쌍정칙함수, 쌍정칙 자기동형, 등각사상, biholomorphism, conformal mapping, holomorphic automorphism]
kind: definition
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "두 열린집합 사이의 정칙인 전단사를 쌍정칙 함수라 한다. 역함수는 저절로 정칙이고, 한 열린집합의 쌍정칙 자기동형 전체는 합성으로 군을 이룬다. 쌍정칙 함수는 위상동형사상이라 연결과 단일연결을 옮기고, 원시함수나 제곱근이 있다는 성질도 옮긴다."
requires: [injective-holomorphic-function, holomorphic-derivatives-and-cauchy-estimates, cauchy-theorem-for-star-shaped-sets, integrals-over-circles, complex-derivative, complex-derivative-rules, primitive-and-path-integral, zero-derivative-on-a-region, complex-differentiability-examples, liouville-theorem, simply-connected-space, homeomorphism, continuous-image-of-connected, connected-space, subspace-topology, subspace-and-continuity, topology-examples, group, group-isomorphism, group-homomorphism, binary-operation, function-composition, inverse-function, bijective-iff-inverse-is-a-function, injective-surjective-bijective, composition-preserves-injectivity-and-surjectivity, continuity-of-complex-operations, complex-exponential-function, complex-plane-as-metric-space, open-set-in-metric-space, power-of-a-complex-number, modulus-of-complex-number, complex-conjugate, complex-number, complex-field]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "2.2.3 소절 Inverse function theorem and automorphisms, Definition 2.2.7 과 그 앞뒤, Exercise 2.2.13, 2.2.14 (p.35), Theorem 2.2.8 뒤의 문단 (p.36); 5.6절 Inverses of holomorphic functions, Theorem 5.6.3 (p.147); 6.3.1 소절, Exercise 6.3.3 (p.159)"
    checked: original
    note: "출처 Definition 2.2.7(p.35)은 역함수도 정칙인 전단사를 biholomorphism 이라 하고, 역함수에 대한 조건은 필요 없다는 것을 뒤에 보인다고 각주에 적는다(Theorem 5.6.3). 이 항목은 정칙인 전단사라고만 정의하고 (1)에서 역함수가 정칙임을 진술한다. 출처는 정의역과 공역이 같은 것을 automorphism, 그 전체를 Aut(U) 로 쓴다. 이 사이트에서 Aut 는 군과 체의 자기동형군이라 기호를 Bih 로 바꿨다. (2)의 군은 출처 Exercise 2.2.13(p.35)이 보이게 하는 것이고, 출처는 biholomorphism 을 전통적으로 conformal mapping 이라고도 부른다고 적는다. 반례 '단사가 아닌 전사'의 지수함수는 p.36 의 문단에 있는 예이다. 반례 '복소평면과 단위 원판'은 Exercise 6.3.3(p.159: ℂ 에서 ℂ 가 아닌 단일연결 영역으로 가는 정칙함수는 상수이다)의 한 경우와 결론이 겹친다."
  - ref: isabelle-hol-complex-analysis
    loc: "Conformal_Mappings.thy: holomorphic_has_inverse, 1092–1133행"
    checked: original
    note: "단사인 정칙함수의 역함수가 정칙이라는 (1)과 (4)의 형식 증명이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
정칙함수와 도함수는 [[complex-derivative|복소 미분]]의 것이고, 전단사와 역함수는 [[injective-surjective-bijective|단사, 전사, 전단사]]와 [[inverse-function|역관계와 역함수]]의 것이며, 합성은 [[function-composition|함수의 합성]]의 것이다. $\mathbb{C}$의 거리와 열린 공 $B(a, r)$, $\mathbb{C}$의 부분집합에 주는 거리위상은 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산은 [[complex-field]]의 것이다.

**단위 원판.** $\mathbb{D} = B(0, 1) = \{z \in \mathbb{C} : |z| < 1\}$로 쓰고 **단위 원판**(unit disc)이라 한다. 원 $|z| = 1$의 점은 들지 않는다. 닫힌 공 $C(0, 1)$을 단위 원판이라 부르는 곳도 있으나, 이 항목과 이것을 인용하는 곳에서는 $\mathbb{D}$만을 뜻한다.

**쌍정칙 함수.** $G$, $H$가 $(\mathbb{C}, d)$의 열린집합이라 하자. 함수 $f : G \to H$가 **쌍정칙 함수**(biholomorphic function)인 것은 정확히 $f : G \to H$가 전단사이고, $f$를 $G$에서 $\mathbb{C}$로의 함수로 본 것이 정칙함수일 때이다. $G$에서 $H$로의 쌍정칙 함수가 있을 때 $G$와 $H$가 **쌍정칙이다**(biholomorphic)라 한다. 책에서는 쌍정칙 함수를 등각사상(conformal mapping)이라고도 부른다.

**쌍정칙 자기동형.** $G$에서 $G$로의 쌍정칙 함수를 $G$의 **쌍정칙 자기동형**(holomorphic automorphism)이라 하고, 그 전체의 집합을 $\operatorname{Bih}(G)$로 쓴다.

다음이 성립한다. 아래에서 $G$, $H$, $K$는 $(\mathbb{C}, d)$의 열린집합이다. 공집합이어도 되고 영역이 아니어도 된다.

1. (**역함수**) $f : G \to H$가 쌍정칙 함수이면 $f^{-1} : H \to G$도 쌍정칙 함수이다. $G$의 모든 $z$에서 $f'(z) \ne 0$이고 $(f^{-1})'(f(z)) = 1/f'(z)$이다.
2. (**합성과 군**) 항등함수 $i_G : G \to G$는 쌍정칙 함수이다. $f : G \to H$와 $g : H \to K$가 쌍정칙 함수이면 $g \circ f : G \to K$도 쌍정칙 함수이다. $\operatorname{Bih}(G)$는 합성으로 [[group|군]]이고, 항등원은 $i_G$, $f$의 역원은 역함수 $f^{-1}$이다. 이 군을 $G$의 **쌍정칙 자기동형군**이라 한다.
3. (**위상의 성질**) $f : G \to H$가 쌍정칙 함수이면 $f$는 [[homeomorphism|위상동형사상]]이다. 따라서 $G$가 [[zero-derivative-on-a-region|영역]]인 것은 정확히 $H$가 영역일 때이고, $G$가 [[simply-connected-space|단일연결 공간]]인 것은 정확히 $H$가 단일연결 공간일 때이다.
4. (**단사이면 상으로의 쌍정칙 함수**) $f : G \to \mathbb{C}$가 단사인 정칙함수이면 $f(G)$는 열린집합이고, $f$를 $G$에서 $f(G)$로의 함수로 본 것은 쌍정칙 함수이다.
5. (**함수를 옮기기**) $f : G \to H$가 쌍정칙 함수라 하자.
   - (i) 함수 $h : H \to \mathbb{C}$가 정칙함수인 것은 정확히 $h \circ f : G \to \mathbb{C}$가 정칙함수일 때이다. $h$에 $h \circ f$를 대응시키는 함수는 $H$ 위의 정칙함수 전체의 집합에서 $G$ 위의 정칙함수 전체의 집합으로의 전단사이다.
   - (ii) $h$, $F : H \to \mathbb{C}$에 대하여, $F$가 $H$ 위의 $h$의 [[primitive-and-path-integral|복소 원시함수]]인 것은 정확히 $F \circ f$가 $G$ 위의 $(h \circ f) f'$의 복소 원시함수일 때이다.
   - (iii) 다음 세 성질은 각각 $G$가 갖는 것과 $H$가 갖는 것이 같은 말이다. (가) 그 위의 모든 정칙함수가 복소 원시함수를 갖는다. (나) 그 위의 값이 $0$이 되지 않는 모든 정칙함수 $h$에 대하여 $\exp \circ L = h$인 정칙함수 $L$이 있다. (다) 그 위의 값이 $0$이 되지 않는 모든 정칙함수 $h$와 모든 자연수 $n$에 대하여 $u^n = h$인 정칙함수 $u$가 있다. (다)에서 "모든 자연수 $n$"을 "$n = 2$"로 바꾸어도 그렇다.
6. (**자기동형군을 옮기기**) $f : G \to H$가 쌍정칙 함수이면, $g \in \operatorname{Bih}(G)$에 $f \circ g \circ f^{-1}$를 대응시키는 함수 $\operatorname{Bih}(G) \to \operatorname{Bih}(H)$는 군의 [[group-isomorphism|동형사상]]이다. 또 $f_1$, $f_2 : G \to H$가 쌍정칙 함수이면 $f_2 = f_1 \circ g$인 $g \in \operatorname{Bih}(G)$와 $f_2 = k \circ f_1$인 $k \in \operatorname{Bih}(H)$가 각각 정확히 하나 있다.
:::

:::english
Holomorphic functions and derivatives are those of the entry on the complex derivative; bijections and inverse functions are those of the entries on injections, surjections and bijections and on inverse relations and inverse functions, and composition is that of the entry on composition of functions. The metric of $\mathbb{C}$, open balls $B(a, r)$ and the metric topology given to subsets of $\mathbb{C}$ are those of the entry on the metric of the complex plane, and open sets are those of the entry on open sets in metric spaces, taken in $(\mathbb{C}, d)$. Complex numbers and the operations of the field $\mathbb{C}$ are those of their entries.

**Unit disc.** We write $\mathbb{D} = B(0, 1) = \{z \in \mathbb{C} : |z| < 1\}$ and call it the **unit disc**. The points of the circle $|z| = 1$ do not belong to it. Some places call the closed ball $C(0, 1)$ the unit disc, but in this entry and wherever it is cited the name means only $\mathbb{D}$.

**Biholomorphic functions.** Let $G$ and $H$ be open sets of $(\mathbb{C}, d)$. A function $f : G \to H$ is a **biholomorphic function** exactly when $f : G \to H$ is a bijection and $f$, viewed as a function from $G$ to $\mathbb{C}$, is a holomorphic function. When there is a biholomorphic function from $G$ to $H$, we say that $G$ and $H$ are **biholomorphic**. Books also call a biholomorphic function a conformal mapping.

**Holomorphic automorphisms.** A biholomorphic function from $G$ to $G$ is called a **holomorphic automorphism** of $G$, and the set of all of them is written $\operatorname{Bih}(G)$.

The following hold. Below, $G$, $H$, $K$ are open sets of $(\mathbb{C}, d)$. They may be empty and need not be regions.

1. (**The inverse function**) If $f : G \to H$ is a biholomorphic function, then so is $f^{-1} : H \to G$. For every $z$ in $G$, $f'(z) \ne 0$ and $(f^{-1})'(f(z)) = 1/f'(z)$.
2. (**Composition and the group**) The identity function $i_G : G \to G$ is a biholomorphic function. If $f : G \to H$ and $g : H \to K$ are biholomorphic functions, then so is $g \circ f : G \to K$. $\operatorname{Bih}(G)$ is a group under composition, with identity $i_G$ and with the inverse function $f^{-1}$ as the inverse of $f$. This group is called the **holomorphic automorphism group** of $G$.
3. (**Topological properties**) If $f : G \to H$ is a biholomorphic function, then $f$ is a homeomorphism. Hence $G$ is a region exactly when $H$ is a region, and $G$ is a simply connected space exactly when $H$ is a simply connected space.
4. (**An injective function is biholomorphic onto its image**) If $f : G \to \mathbb{C}$ is an injective holomorphic function, then $f(G)$ is an open set, and $f$, viewed as a function from $G$ to $f(G)$, is a biholomorphic function.
5. (**Carrying functions over**) Let $f : G \to H$ be a biholomorphic function.
   - (i) A function $h : H \to \mathbb{C}$ is holomorphic exactly when $h \circ f : G \to \mathbb{C}$ is holomorphic. The function assigning $h \circ f$ to $h$ is a bijection from the set of all holomorphic functions on $H$ to the set of all holomorphic functions on $G$.
   - (ii) For $h, F : H \to \mathbb{C}$, $F$ is a complex primitive of $h$ on $H$ exactly when $F \circ f$ is a complex primitive of $(h \circ f) f'$ on $G$.
   - (iii) For each of the following three properties, $G$ has it exactly when $H$ has it. (가) Every holomorphic function on the set has a complex primitive. (나) For every holomorphic function $h$ on the set that does not take the value $0$ there is a holomorphic function $L$ with $\exp \circ L = h$. (다) For every holomorphic function $h$ on the set that does not take the value $0$ and every natural number $n$ there is a holomorphic function $u$ with $u^n = h$. The same holds if "every natural number $n$" in (다) is replaced by "$n = 2$".
6. (**Carrying automorphism groups over**) If $f : G \to H$ is a biholomorphic function, then the function $\operatorname{Bih}(G) \to \operatorname{Bih}(H)$ assigning $f \circ g \circ f^{-1}$ to $g \in \operatorname{Bih}(G)$ is an isomorphism of groups. Moreover, if $f_1, f_2 : G \to H$ are biholomorphic functions, there are exactly one $g \in \operatorname{Bih}(G)$ with $f_2 = f_1 \circ g$ and exactly one $k \in \operatorname{Bih}(H)$ with $f_2 = k \circ f_1$.
:::

## 직관

정칙함수만 따지는 눈으로 보면 쌍정칙인 두 열린집합은 같은 집합의 두 가지 그림입니다. $H$ 위의 정칙함수에 관한 물음은 $f$를 합성해 $G$ 위의 물음으로 바꿀 수 있고, 답을 $f^{-1}$로 되돌릴 수 있습니다. (5)가 그 사전입니다. 모양이 복잡한 열린집합을 원판이나 반평면으로 옮길 수 있으면 그만큼 셈이 쉬워집니다.

정의에 역함수가 정칙이라는 조건이 없는 것은 [[injective-holomorphic-function|단사인 정칙함수]]의 (2)가 그것을 거저 주기 때문입니다. 위상동형사상의 정의가 역함수의 연속을 따로 요구하는 것과 견주면 차이가 보입니다.

쌍정칙은 위상동형보다 강한 조건입니다. (3)에 의해 위상이 다르면 쌍정칙일 수 없지만, 위상동형이라고 쌍정칙인 것은 아닙니다. 아래 반례의 $\mathbb{C}$와 $\mathbb{D}$가 그렇습니다.

(6)은 $G$에서 $H$로 가는 쌍정칙 함수를 하나 알면 나머지는 자기동형군이 모두 알려 준다는 뜻입니다.

## 증명

:::idea
(1)과 (4)는 [[injective-holomorphic-function|단사인 정칙함수]]를 읽은 것이고, (2)는 연쇄법칙이다. (3)은 정칙함수가 연속이라는 것에서 나온다. (5)와 (6)은 $f$로 옮긴 다음 $f^{-1}$로 되돌리면 처음 것이 된다는 셈이다.
:::

:::hint
(5)의 (iii)의 (가)에서는 $G$ 위의 정칙함수 $k$를 $(h \circ f) f'$ 꼴로 쓴다. $f'$이 $0$이 아니므로 $h = (k/f') \circ f^{-1}$이다.
:::

:::proof
**(1)** $f : G \to H$가 쌍정칙 함수이면 $f$는 $G$ 위의 단사인 정칙함수이고 $f(G) = H$이다. [[injective-holomorphic-function|단사인 정칙함수]]의 (1)과 (2)의 (ii)에 의해 $f'$은 $0$이 되지 않고, $f^{-1} : H \to G$는 정칙함수이며 미분계수는 진술과 같다. [[bijective-iff-inverse-is-a-function|전단사일 조건]]에 의해 $f^{-1}$는 $H$에서 $G$로의 함수이고, $f^{-1}$의 역관계 $f$가 $G$에서 $H$로의 함수이므로 $f^{-1}$도 전단사이다.

**(2)** $i_G$는 전단사이고 [[complex-derivative|복소 미분]]의 (5)에 의해 정칙함수이다. $f$, $g$가 쌍정칙 함수이면 $g \circ f$는 [[composition-preserves-injectivity-and-surjectivity|합성은 단사와 전사를 보존한다]]의 (3)에 의해 전단사이고 [[complex-derivative-rules|복소 미분의 법칙]]의 (5)에 의해 정칙함수이다. 따라서 합성은 $\operatorname{Bih}(G)$ 위의 [[binary-operation|이항연산]]이다. $f$, $g$, $h \in \operatorname{Bih}(G)$와 $z \in G$에서 $(h \circ g) \circ f$와 $h \circ (g \circ f)$의 값은 모두 $h(g(f(z)))$이므로 결합법칙이 성립하고, $i_G \circ f = f = f \circ i_G$이며, (1)에 의해 $f^{-1} \in \operatorname{Bih}(G)$이고 $f^{-1} \circ f = i_G = f \circ f^{-1}$이다. $G = \emptyset$이면 $\operatorname{Bih}(G)$의 원소는 빈 함수 하나이고 그것이 $i_G$이다.

**(3)** 복소 미분의 (3)에 의해 정칙함수는 연속이므로 $f$와 (1)의 $f^{-1}$는 $\mathbb{C}$로의 함수로서 연속이고, [[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)에 의해 공역을 $H$, $G$로 줄여도 연속이다. 따라서 $f$는 위상동형사상이다. $G$가 영역이면 $G$는 [[connected-space|연결공간]]이고, [[continuous-image-of-connected|연결공간의 연속 상]]의 (1)에 의해 $H = f(G)$는 연결 부분집합이다. $H$는 열린집합이므로 영역이다. 거꾸로는 $f^{-1}$에 같은 말을 쓴다. 단일연결은 [[simply-connected-space|단일연결 공간]]의 (3)이다.

**(4)** 단사인 정칙함수의 (2)의 (i)에 의해 $f(G)$는 열린집합이다. $f : G \to f(G)$는 전단사이고 정칙함수이므로 쌍정칙 함수이다.

**(5)** (i) $h$가 정칙함수이면 복소 미분의 법칙의 (5)에 의해 $h \circ f$는 정칙함수이다. $h \circ f$가 정칙함수이면 $h = (h \circ f) \circ f^{-1}$이고 $f^{-1}$가 정칙함수이므로 $h$도 정칙함수이다. $h_1 \circ f = h_2 \circ f$이면 $f^{-1}$를 합성해 $h_1 = h_2$이고, $G$ 위의 정칙함수 $k$는 $H$ 위의 정칙함수 $k \circ f^{-1}$에 대응된다. 그러므로 진술의 대응은 전단사이다.

(ii) $F$가 $h$의 복소 원시함수이면 연쇄법칙에 의해 $F \circ f$는 정칙함수이고 $(F \circ f)'(z) = F'(f(z)) f'(z) = h(f(z)) f'(z)$이다. 거꾸로 $F \circ f$가 $(h \circ f) f'$의 복소 원시함수이면 (i)에 의해 $F$는 정칙함수이고, 연쇄법칙에 의해 모든 $z \in G$에서 $F'(f(z)) f'(z) = h(f(z)) f'(z)$이다. $f'(z) \ne 0$이고 $f(G) = H$이므로 $F' = h$이다.

(iii) $H$가 성질을 가질 때 $G$도 갖는다는 것을 보이면 된다. 그 말을 $f^{-1} : H \to G$에 쓰면 거꾸로가 나온다.

(가) $k$를 $G$ 위의 정칙함수라 하자. [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)에 의해 $f'$은 정칙함수이고 (1)에 의해 $0$이 되지 않으므로 복소 미분의 법칙의 (3)의 (iv)에 의해 $k/f'$은 정칙함수이다. (i)에 의해 $h = (k/f') \circ f^{-1}$는 $H$ 위의 정칙함수이고 $(h \circ f) f' = k$이다. $F$를 $h$의 복소 원시함수라 하면 (ii)에 의해 $F \circ f$는 $k$의 복소 원시함수이다.

(나), (다) $k$를 $G$ 위의 $0$이 되지 않는 정칙함수라 하면 $h = k \circ f^{-1}$는 $H$ 위의 $0$이 되지 않는 정칙함수이다. $\exp \circ L = h$이면 $\exp \circ (L \circ f) = h \circ f = k$이고, $u^n = h$이면 모든 $z \in G$에서 $u(f(z))^n = h(f(z)) = k(z)$, 곧 $(u \circ f)^n = k$이다. $L \circ f$와 $u \circ f$는 (i)에 의해 정칙함수이다. $n$을 하나로 정해도 같은 말이 된다.

**(6)** $c_f(g) = f \circ g \circ f^{-1}$로 쓰자($c_f$는 이 증명 안의 이름이다). (1)과 (2)에 의해 $c_f(g) \in \operatorname{Bih}(H)$이다. $g_1$, $g_2 \in \operatorname{Bih}(G)$이면
$$
\begin{aligned}
&c_f(g_1) \circ c_f(g_2) \\
&\quad = f \circ g_1 \circ f^{-1} \\
&\qquad \circ f \circ g_2 \circ f^{-1} \\
&\quad = c_f(g_1 \circ g_2)
\end{aligned}
$$
이므로 $c_f$는 [[group-homomorphism|군 준동형]]이다. $k \in \operatorname{Bih}(H)$에 $f^{-1} \circ k \circ f$를 대응시키는 함수를 $c_f$의 앞이나 뒤에 합성하면 항등함수이므로, [[homeomorphism|위상동형사상]]의 (5)의 첫 문장에 의해 $c_f$는 전단사이고, 따라서 동형사상이다.

$f_1$, $f_2 : G \to H$가 쌍정칙 함수이면 $f_2 = f_1 \circ g$인 것은 정확히 $g = f_1^{-1} \circ f_2$일 때이고, $f_2 = k \circ f_1$인 것은 정확히 $k = f_2 \circ f_1^{-1}$일 때이다. 두 함수는 (1)과 (2)에 의해 각각 $\operatorname{Bih}(G)$, $\operatorname{Bih}(H)$의 원소이다.
:::

## 예시와 반례

:::example[원판을 원판으로]
$a$가 복소수이고 $r$이 양의 실수이면 $f(z) = a + rz$인 $f : \mathbb{D} \to B(a, r)$는 쌍정칙 함수입니다. 정칙함수이고, $|f(z) - a| = r|z|$이므로 값이 $B(a, r)$에 들며, $w$에서의 값이 $(w - a)/r$인 함수가 역함수입니다. 그래서 모든 열린 공은 서로 쌍정칙입니다. (6)에 의해 $\operatorname{Bih}(B(a, r))$와 $\operatorname{Bih}(\mathbb{D})$는 동형인 군입니다.
:::

:::example[연결이 아닌 집합의 자기동형]
$G = B(0, 1) \cup B(3, 1)$로 둡시다. 두 열린 공은 서로소입니다. $z \in B(0, 1)$에서 $f(z) = z + 3$, $z \in B(3, 1)$에서 $f(z) = z - 3$으로 정한 $f : G \to G$는 [[complex-derivative|복소 미분]]의 (4)의 (ii)에 의해 정칙함수이고 $f \circ f = i_G$이므로 전단사입니다. 곧 $f \in \operatorname{Bih}(G)$이고 두 원판을 맞바꿉니다. 정의가 영역을 요구하지 않아서 식 하나로 쓰이지 않는 자기동형도 있습니다.
:::

:::counterexample[복소평면과 단위 원판]
$h(z) = z/(1 + |z|)$인 $h : \mathbb{C} \to \mathbb{D}$는 위상동형사상입니다. $|h(z)| = |z|/(1 + |z|) < 1$이고, $w$에서의 값이 $w/(1 - |w|)$인 함수 $\mathbb{D} \to \mathbb{C}$가 역함수이며, 둘 다 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3), (4)에 의해 연속입니다. 그러나 $\mathbb{C}$와 $\mathbb{D}$는 쌍정칙이 아닙니다. $f : \mathbb{C} \to \mathbb{D}$가 정칙함수이면 모든 $z$에서 $|f(z)| \le 1$이므로 [[liouville-theorem|리우빌 정리]]의 (1)에 의해 $f$는 상수함수이고, 전단사일 수 없습니다. (3)의 역은 거짓입니다.
:::

:::counterexample[켤레를 취하는 함수]
$z$에 [[complex-conjugate|켤레복소수]] $\overline{z}$를 대응시키는 함수 $\mathbb{C} \to \mathbb{C}$는 자기 자신이 역함수인 위상동형사상이지만, [[complex-differentiability-examples|복소 미분의 예]]의 (3)에 의해 정칙함수가 아니므로 쌍정칙 함수가 아닙니다. 집합 $\mathbb{C}$와 $\mathbb{C}$는 항등함수로 쌍정칙이지만 이 함수가 그 까닭은 아닙니다.
:::

:::counterexample[단사가 아닌 전사]
$\exp : \mathbb{C} \to \mathbb{C} - \{0\}$은 전사인 정칙함수이고 도함수가 $0$이 되지 않지만 단사가 아니므로 쌍정칙 함수가 아닙니다. $\mathbb{C}$와 $\mathbb{C} - \{0\}$은 어떤 함수로도 쌍정칙이 아닙니다. $\mathbb{C}$ 위에서는 모든 정칙함수가 복소 원시함수를 갖지만([[cauchy-theorem-for-star-shaped-sets|별 모양 집합의 원시함수와 코시 정리]]의 (5)) $\mathbb{C} - \{0\}$ 위의 $1/z$는 갖지 않으므로([[integrals-over-circles|원 경로 위의 적분]]의 (6)), 쌍정칙이라면 (5)의 (iii)과 어긋납니다.
:::

## 확인 질문

:::check[정칙인 전단사라고만 하고 역함수의 정칙을 요구하지 않아도 되는 까닭은?]
[[injective-holomorphic-function|단사인 정칙함수]]의 (1)에 의해 단사인 정칙함수의 도함수는 $0$이 되지 않고, 열린 사상 정리에 의해 역함수는 연속입니다. 그러면 역함수의 차분몫이 $1/f'$로 수렴합니다. 실함수에서는 $x^3$처럼 미분가능한 전단사의 역함수가 미분가능하지 않을 수 있으므로, 같은 뜻의 정의를 하려면 역함수의 미분가능을 따로 요구해야 합니다.
:::

:::check[두 쌍정칙 함수가 한 점에서 값이 같으면 같은 함수인가?]
아닙니다. $G = H = \mathbb{C}$에서 $z$와 $2z$는 둘 다 쌍정칙 함수이고 $0$에서 값이 같습니다. 미분계수까지 같아도 모자랄 수 있습니다. 위의 $B(0, 1) \cup B(3, 1)$에서 항등함수와, $B(0, 1)$에서는 $z$이고 $B(3, 1)$에서는 $6 - z$인 함수는 $0$에서 값과 미분계수가 같지만 다른 함수입니다. (6)에 의해 이런 물음은 $\operatorname{Bih}(G)$ 안에서 한 점을 고정하는 원소를 찾는 물음이 됩니다.
:::
