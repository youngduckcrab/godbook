---
title: 갈라지는 짧은 완전열
title_en: Split Short Exact Sequence
aliases: [분할 완전열, 갈라지는 완전열, 짧은 완전열의 단면, split exact sequence, section of a surjection, splitting lemma for modules]
kind: theorem
field: ring-theory
msc: ["13C05", "18G35"]
level: undergrad
summary: "가군의 짧은 완전열에서 전사에 오른쪽 역이 있는 것, 단사에 왼쪽 역이 있는 것, 단사의 상이 직합의 한 조각인 것, 완전열 전체가 직합의 표준 완전열과 같은 꼴인 것은 서로 같다. 이때 갈라진다고 한다. 오른쪽 역끼리의 차이는 준동형 하나로 나타나고, 오른쪽 가군에 길이가 유한한 기저가 있으면 늘 갈라진다."
requires: [integers-modulo-n, submodule, module, module-homomorphism, module-homomorphism-examples, kernel-and-image-of-module-homomorphism, direct-sum-of-modules, internal-direct-sum-of-submodules, independence-and-basis-of-modules, cycles-form-a-direct-summand, exact-sequence-of-modules, five-lemma]
proof: full
sources:
  - ref: stacks-project-homology
    loc: "Abelian categories 절(Section 00ZX), Definition 010F, homology.tex:775–785; Lemma 010G, 787–806"
    checked: original
    note: "출처는 아벨 범주에서 진술한다. 출처의 정의는 가운데 대상이 두 방향의 사상 넷과 함께 양 끝의 직합이 되는 사상이 있다는 것이고, 이 항목은 단면이 있다는 것으로 정의한 뒤 (1)과 (2)의 (iii)에서 직합의 꼴을 얻는다. (2)의 (i)과 (ii)는 Lemma 010G 의 (1)과 (2)이고, 출처의 증명은 앞 보조정리의 바로 나오는 결과라는 한 문장이다. 이 항목은 원소로 증명한다."
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "5장 2절, Fact 2.6 바로 앞의 정의, p.250; Fact 2.6 의 3, p.251"
    checked: original
    note: "출처는 전사 φ 에 φ∘ψ 가 항등함수인 ψ 가 있을 때 φ 가 갈라진 전사라 하고 ψ 를 단면(section)이라 부르며, 전사가 갈라진 짧은 완전열을 갈라진다고 한다. 정의역이 Ker φ 와 ψ 의 상의 직합이라는 것도 같은 곳에 적혀 있다. Fact 2.6 의 3 은 오른쪽 가군이 사영 가군이면 짧은 완전열이 갈라진다는 것이고, (4)는 길이가 유한한 기저가 있는 가군에서만 말한다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "Theorem 3.2.5, Corollary 3.2.6, p. 40"
    checked: original
    note: "출처는 아벨군에서 진술한다. 첫 가군의 상이 직합인자인 것으로 갈라짐을 정의하고(Definition 3.2.4), 그것이 왼쪽 역이 있다는 것, 단면이 있다는 것과 같음을 원소를 두 부분으로 나누어 증명한다. (1)의 (iii), (ii), (i)이 그 셋이다. Corollary 3.2.6 은 오른쪽 가군이 자유 아벨군이면 갈라진다는 것이고, (4)는 길이가 유한한 기저가 있는 가군에서만 말한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이라 하자. $R$-가군은 그 항목의 것, 부분가군은 [[submodule|부분가군]]의 것, $R$-준동형, 동형사상, 항등함수 $i_M$, 합성은 [[module-homomorphism|가군 준동형]]의 것, $\operatorname{Ker}$와 $\operatorname{Ran}$은 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것이다. 직합 $\oplus$와 포함 $\iota_1$, $\iota_2$, 사영 $\operatorname{pr}_1$, $\operatorname{pr}_2$는 [[direct-sum-of-modules|가군의 유한 직합]]의 것, 내부 직합은 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 것, 짧은 완전열은 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것이다.

$R$-가군의 짧은 완전열
$$
0 \to M' \xrightarrow{\ \varphi\ } M \xrightarrow{\ \psi\ } M'' \to 0
$$
이 주어졌다고 하자. $\psi \circ s = i_{M''}$인 $R$-준동형 $s : M'' \to M$을 이 짧은 완전열의 **단면**(section)이라 하고, 단면이 있으면 이 짧은 완전열이 **갈라진다**(split)고 한다. 다음이 성립한다.

1. (갈라짐의 네 가지 표현) 다음 넷은 서로 같다.
   - (i) 이 짧은 완전열은 갈라진다.
   - (ii) $r \circ \varphi = i_{M'}$인 $R$-준동형 $r : M \to M'$이 있다.
   - (iii) $M$이 $\operatorname{Ran} \varphi$와 $N$의 내부 직합인 $M$의 부분가군 $N$이 있다.
   - (iv) $\theta \circ \varphi = \iota_1$이고 $\operatorname{pr}_2 \circ \theta = \psi$인 $R$-준동형 $\theta : M \to M' \oplus M''$이 있다.

   (iv)와 같은 $\theta$는 늘 동형사상이다. 따라서 갈라지면 $M \cong M' \oplus M''$이다.
2. (단면과 왼쪽 역의 짝)
   - (i) $s$가 단면이면, 모든 $x \in M$에서
     $$
     x = \varphi(r(x)) + s(\psi(x))
     $$
     인 함수 $r : M \to M'$이 정확히 하나 있다. 이 $r$은 $R$-준동형이고 $r \circ \varphi = i_{M'}$이며 $r \circ s$는 영 준동형이다.
   - (ii) $r : M \to M'$이 $r \circ \varphi = i_{M'}$인 $R$-준동형이면, 모든 $x \in M$에서 (i)의 등식이 성립하는 함수 $s : M'' \to M$이 정확히 하나 있다. 이 $s$는 단면이고 $r \circ s$는 영 준동형이다.
   - (iii) $s$와 $r$이 (i)의 등식을 만족하는 단면과 $R$-준동형이면, $x$를 $(r(x), \psi(x))$로 보내는 $\theta : M \to M' \oplus M''$은 동형사상이고 $\theta^{-1}(a, c) = \varphi(a) + s(c)$이며 $\theta \circ \varphi = \iota_1$, $\theta \circ s = \iota_2$, $\operatorname{pr}_2 \circ \theta = \psi$이다. $M$은 $\operatorname{Ran} \varphi$와 $\operatorname{Ran} s$의 내부 직합이다. 또
     $$
     0 \to M'' \xrightarrow{\ s\ } M \xrightarrow{\ r\ } M' \to 0
     $$
     도 짧은 완전열이고 $\varphi$는 그 단면이다.
3. (단면의 차이) $s$가 단면이라 하자.
   - (i) $t : M'' \to M'$이 $R$-준동형이면, 모든 $c \in M''$에서 값이 $s(c) + \varphi(t(c))$인 함수 $M'' \to M$은 단면이다.
   - (ii) $s'$이 단면이면, 모든 $c \in M''$에서 $s'(c) = s(c) + \varphi(t(c))$인 함수 $t : M'' \to M'$이 정확히 하나 있고, $t$는 $R$-준동형이다.
4. (기저가 있는 가군) $M''$에 길이 $n \ge 0$인 [[independence-and-basis-of-modules|기저]]가 있으면 이 짧은 완전열은 갈라진다.
5. (갈라지지 않는 예) $R = \mathbb{Z}$라 하자. 다음 둘은 짧은 완전열이고 갈라지지 않는다.
   - (i) $\varphi(x) = 2x$, $\psi(x) = [x]_2$로 정한 $0 \to \mathbb{Z} \xrightarrow{\varphi} \mathbb{Z} \xrightarrow{\psi} \mathbb{Z}_2 \to 0$.
   - (ii) $\varphi([x]_2) = [2x]_4$, $\psi([x]_4) = [x]_2$로 정한 $0 \to \mathbb{Z}_2 \xrightarrow{\varphi} \mathbb{Z}_4 \xrightarrow{\psi} \mathbb{Z}_2 \to 0$.

   여기서 $[x]_n$은 [[integers-modulo-n|법 n의 정수]] $\mathbb{Z}_n$에서 $x$의 류이다.
:::

:::english
Let $R$ be a commutative ring with unity in the sense of the entry on modules. $R$-modules are those of that entry, submodules are those of the entry on submodules, $R$-homomorphisms, isomorphisms, the identity function $i_M$ and composition are those of the entry on module homomorphisms, and $\operatorname{Ker}$ and $\operatorname{Ran}$ are those of the entry on kernels and images. The direct sum $\oplus$, the inclusions $\iota_1$, $\iota_2$ and the projections $\operatorname{pr}_1$, $\operatorname{pr}_2$ are those of the entry on finite direct sums, internal direct sums are those of the entry on internal direct sums, and short exact sequences are those of the entry on exact sequences.

Let a short exact sequence of $R$-modules
$$
0 \to M' \xrightarrow{\ \varphi\ } M \xrightarrow{\ \psi\ } M'' \to 0
$$
be given. An $R$-homomorphism $s : M'' \to M$ with $\psi \circ s = i_{M''}$ is called a **section** of this short exact sequence, and the short exact sequence is said to **split** if it has a section. The following hold.

1. (Four descriptions of splitting) The following four are equivalent.
   - (i) This short exact sequence splits.
   - (ii) There is an $R$-homomorphism $r : M \to M'$ with $r \circ \varphi = i_{M'}$.
   - (iii) There is a submodule $N$ of $M$ such that $M$ is the internal direct sum of $\operatorname{Ran} \varphi$ and $N$.
   - (iv) There is an $R$-homomorphism $\theta : M \to M' \oplus M''$ with $\theta \circ \varphi = \iota_1$ and $\operatorname{pr}_2 \circ \theta = \psi$.

   Every $\theta$ as in (iv) is an isomorphism. Hence if the sequence splits, then $M \cong M' \oplus M''$.
2. (Pairing sections with left inverses)
   - (i) If $s$ is a section, there is exactly one function $r : M \to M'$ such that
     $$
     x = \varphi(r(x)) + s(\psi(x))
     $$
     for all $x \in M$. This $r$ is an $R$-homomorphism, $r \circ \varphi = i_{M'}$, and $r \circ s$ is the zero homomorphism.
   - (ii) If $r : M \to M'$ is an $R$-homomorphism with $r \circ \varphi = i_{M'}$, there is exactly one function $s : M'' \to M$ such that the equation of (i) holds for all $x \in M$. This $s$ is a section, and $r \circ s$ is the zero homomorphism.
   - (iii) If a section $s$ and an $R$-homomorphism $r$ satisfy the equation of (i), then the map $\theta : M \to M' \oplus M''$ sending $x$ to $(r(x), \psi(x))$ is an isomorphism, $\theta^{-1}(a, c) = \varphi(a) + s(c)$, and $\theta \circ \varphi = \iota_1$, $\theta \circ s = \iota_2$, $\operatorname{pr}_2 \circ \theta = \psi$. $M$ is the internal direct sum of $\operatorname{Ran} \varphi$ and $\operatorname{Ran} s$. Moreover
     $$
     0 \to M'' \xrightarrow{\ s\ } M \xrightarrow{\ r\ } M' \to 0
     $$
     is also a short exact sequence, and $\varphi$ is a section of it.
3. (Differences of sections) Let $s$ be a section.
   - (i) If $t : M'' \to M'$ is an $R$-homomorphism, the function $M'' \to M$ with value $s(c) + \varphi(t(c))$ at every $c \in M''$ is a section.
   - (ii) If $s'$ is a section, there is exactly one function $t : M'' \to M'$ with $s'(c) = s(c) + \varphi(t(c))$ for all $c \in M''$, and $t$ is an $R$-homomorphism.
4. (Modules with a basis) If $M''$ has a basis of length $n \ge 0$, this short exact sequence splits.
5. (Examples that do not split) Let $R = \mathbb{Z}$. The following two are short exact sequences and do not split.
   - (i) $0 \to \mathbb{Z} \xrightarrow{\varphi} \mathbb{Z} \xrightarrow{\psi} \mathbb{Z}_2 \to 0$ with $\varphi(x) = 2x$, $\psi(x) = [x]_2$.
   - (ii) $0 \to \mathbb{Z}_2 \xrightarrow{\varphi} \mathbb{Z}_4 \xrightarrow{\psi} \mathbb{Z}_2 \to 0$ with $\varphi([x]_2) = [2x]_4$, $\psi([x]_4) = [x]_2$.

   Here $[x]_n$ is the class of $x$ in the integers modulo $n$, $\mathbb{Z}_n$.
:::

## 직관

짧은 완전열은 $M$ 안에 $M'$이 들어 있고 그것으로 나눈 몫이 $M''$이라는 말입니다. 그렇다고 $M$이 $M'$과 $M''$을 나란히 놓은 것이 되지는 않습니다. $M''$은 $M$의 몫이지 $M$의 부분이 아니기 때문입니다. 단면 $s$는 $M''$의 원소마다 $M$에서 그 대표를 하나씩, 덧셈과 스칼라배를 지키며 고른 것입니다. 그런 $s$가 있으면 $M''$의 사본 $\operatorname{Ran} s$가 $M$ 안에 생기고, $M$은 두 부분의 직합으로 나뉩니다.

대표를 고르는 것 자체보다 연산을 지키며 고르는 것이 어렵습니다. (5)의 (i)에서 $[1]_2$의 대표로 홀수를 고를 수는 있습니다. 그런데 $[1]_2 + [1]_2 = [0]_2$이므로 그 홀수의 두 배가 $0$이어야 하고, 그런 홀수는 없습니다. $M''$의 원소 사이의 관계식이 $M$의 대표 사이에서도 성립해야 하는 것입니다. $M''$에 기저가 있으면 지켜야 할 관계식이 없어서 기저의 원소마다 대표를 정하면 됩니다. 그것이 (4)입니다.

단면은 하나로 정해지지 않을 수 있습니다. (3)에 의하면 단면 하나를 기준으로 삼을 때 나머지 단면은 $R$-준동형 $M'' \to M'$과 하나씩 짝지어집니다. $M'$ 방향으로 얼마나 기울여 $M''$을 넣느냐의 차이입니다.

군론 3 강의의 [[split-extension|갈라지는 확대]]도 같은 물음을 군에서 다룹니다. 덧셈으로 쓴 아벨군을 $\mathbb{Z}$-가군으로 보면 두 뜻이 같습니다. $\mathbb{Z}$-준동형이 곧 군 준동형이기 때문입니다. 군에서는 단면이 있으면 반직곱을 얻고 그것이 직곱이 아닐 수 있지만, 가군에서는 늘 직합을 얻습니다.

## 증명

:::idea
단면 $s$가 있으면 $x - s(\psi(x))$는 $\psi$가 없애므로 $\operatorname{Ran} \varphi$에 든다. 그 원소를 $\varphi$로 거슬러 올린 것이 $r(x)$이다. 거꾸로 $r$이 있으면 $x - \varphi(r(x))$가 $\psi(x)$에만 달려 있다.
:::

:::hint
(2)의 (ii)에서 $\psi(x) = \psi(x')$이면 $x - x' = \varphi(a)$인 $a$가 있다. $x - \varphi(r(x))$와 $x' - \varphi(r(x'))$을 견주어 보라.
:::

:::hint
(5)의 두 예에서 $s([1]_2)$의 두 배는 무엇이어야 하는가?
:::

:::proof
가군의 완전열과 짧은 완전열의 (3)에 의해 $\varphi$는 단사, $\psi$는 전사이고 $\operatorname{Ran} \varphi = \operatorname{Ker} \psi$이다. 특히 $\psi \circ \varphi$는 영 준동형이다. (2), (3), (1), (4), (5)의 차례로 증명한다.

**2의 증명.** (i) $x \in M$이면 $\psi(x - s(\psi(x))) = \psi(x) - \psi(x) = 0$이므로 $x - s(\psi(x)) \in \operatorname{Ran} \varphi$이다. $\varphi$가 단사이므로 $x - s(\psi(x)) = \varphi(a)$인 $a \in M'$이 정확히 하나 있고, 등식을 만족하는 함수는 이 $a$를 $r(x)$로 하는 것 하나뿐이다. $x, y \in M$, $c \in R$이면
$$
\begin{aligned}
\varphi(r(cx + y)) &= cx + y - s(\psi(cx + y)) \\
&= c\,\varphi(r(x)) + \varphi(r(y)) \\
&= \varphi(c\,r(x) + r(y))
\end{aligned}
$$
이고 $\varphi$가 단사이므로 $r(cx + y) = c\,r(x) + r(y)$이다. 가군 준동형의 (2)에 의해 $r$은 $R$-준동형이다. $a \in M'$이면 등식에 $x = \varphi(a)$를 넣어 $\varphi(a) = \varphi(r(\varphi(a))) + s(0) = \varphi(r(\varphi(a)))$이므로 $r(\varphi(a)) = a$이다. $c \in M''$이면 $x = s(c)$를 넣어 $s(c) = \varphi(r(s(c))) + s(c)$이므로 $\varphi(r(s(c))) = 0$이고 $r(s(c)) = 0$이다.

(ii) $x, x' \in M$이고 $\psi(x) = \psi(x')$이면 $x - x' \in \operatorname{Ker} \psi$이므로 $x - x' = \varphi(a)$인 $a \in M'$이 있다. $r(x) - r(x') = r(\varphi(a)) = a$이므로
$$
\begin{aligned}
&\bigl(x - \varphi(r(x))\bigr) - \bigl(x' - \varphi(r(x'))\bigr) \\
&\qquad = \varphi(a) - \varphi(a) = 0
\end{aligned}
$$
이다. $\psi$가 전사이므로, 모든 $x \in M$에서 $s(\psi(x)) = x - \varphi(r(x))$인 함수 $s : M'' \to M$이 정확히 하나 있다. 이 등식은 (i)의 등식을 옮겨 쓴 것이다. $M''$의 두 원소를 $\psi(x)$, $\psi(y)$로 쓰고 $c \in R$라 하면, $c\,\psi(x) + \psi(y) = \psi(cx + y)$이고
$$
\begin{aligned}
s(\psi(cx + y)) &= cx + y - \varphi(r(cx + y)) \\
&= c\,s(\psi(x)) + s(\psi(y))
\end{aligned}
$$
이므로 $s$는 $R$-준동형이다. $\psi(s(\psi(x))) = \psi(x) - \psi(\varphi(r(x))) = \psi(x)$이고 $\psi$가 전사이므로 $\psi \circ s = i_{M''}$이다. $r(s(\psi(x))) = r(x) - r(\varphi(r(x))) = r(x) - r(x) = 0$이므로 $r \circ s$는 영 준동형이다.

(iii) (i)의 유일성에 의해 $r$은 $s$에서 (i)로 얻은 것이므로 $r \circ \varphi = i_{M'}$이고 $r \circ s$는 영 준동형이다. $\theta$는 가군의 유한 직합의 (5)의 (ii)에 의해 $R$-준동형이다. $\eta(a, c) = \varphi(a) + s(c)$로 정한 $\eta : M' \oplus M'' \to M$은 같은 항목의 (5)의 (i)에 의해 $R$-준동형이다. (i)의 등식이 $\eta \circ \theta = i_M$이고,
$$
\begin{aligned}
r(\varphi(a) + s(c)) &= a + 0 = a, \\
\psi(\varphi(a) + s(c)) &= 0 + c = c
\end{aligned}
$$
이므로 $\theta \circ \eta$도 항등함수이다. 가군 준동형의 (4)의 (ii)에 의해 $\theta$는 동형사상이고 $\theta^{-1} = \eta$이다. $\theta(\varphi(a)) = (a, 0) = \iota_1(a)$, $\theta(s(c)) = (0, c) = \iota_2(c)$, $\operatorname{pr}_2(\theta(x)) = \psi(x)$이다.

(i)의 등식에 의해 $\operatorname{Ran} \varphi + \operatorname{Ran} s = M$이다. $\varphi(a) = s(c)$이면 양변에 $\psi$를 써서 $0 = c$이므로 $\varphi(a) = s(0) = 0$이다. 따라서 $\operatorname{Ran} \varphi \cap \operatorname{Ran} s = \{0\}$이고, 부분가군의 내부 직합의 (3)에 의해 $M$은 두 부분가군의 내부 직합이다.

$\psi \circ s = i_{M''}$이므로 $s$는 단사이고, $r \circ \varphi = i_{M'}$이므로 $r$은 전사이다. $r \circ s$가 영 준동형이므로 $\operatorname{Ran} s \subseteq \operatorname{Ker} r$이고, $r(x) = 0$이면 (i)의 등식에서 $x = s(\psi(x)) \in \operatorname{Ran} s$이다. 따라서 마지막 열은 짧은 완전열이고, $r \circ \varphi = i_{M'}$은 $\varphi$가 그 단면이라는 뜻이다.

**3의 증명.** (i) 이 함수를 $s_1$이라 하자. $b \in R$, $c, d \in M''$이면 $s$와 $\varphi \circ t$가 $R$-준동형이므로 $s_1(bc + d) = b\,s_1(c) + s_1(d)$이고 $s_1$은 $R$-준동형이다. $\psi(s_1(c)) = c + \psi(\varphi(t(c))) = c$이므로 $s_1$은 단면이다.

(ii) $\psi(s'(c) - s(c)) = c - c = 0$이므로 $s'(c) - s(c) = \varphi(a)$인 $a \in M'$이 있고, $\varphi$가 단사이므로 하나뿐이다. 따라서 그런 함수 $t$가 정확히 하나 있다. $b \in R$, $c, d \in M''$이면
$$
\begin{aligned}
\varphi(t(bc + d)) &= s'(bc + d) - s(bc + d) \\
&= b\,\varphi(t(c)) + \varphi(t(d)) \\
&= \varphi(b\,t(c) + t(d))
\end{aligned}
$$
이고 $\varphi$가 단사이므로 $t$는 $R$-준동형이다.

**1의 증명.** (i)이면 단면 $s$에서 (2)의 (i)이 (ii)의 $r$을 주고, (2)의 (iii)이 (iii)의 $N = \operatorname{Ran} s$와 (iv)의 $\theta$를 준다. (ii)이면 (2)의 (ii)가 단면을 주므로 (i)이다. (iv)이면 $r = \operatorname{pr}_1 \circ \theta$가 $r \circ \varphi = \operatorname{pr}_1 \circ \iota_1 = i_{M'}$을 만족하므로 (ii)이다.

(iii)이면 (i)임을 보인다. 부분가군의 내부 직합의 (3)에 의해 $\operatorname{Ran} \varphi + N = M$이고 $\operatorname{Ran} \varphi \cap N = \{0\}$이다. 제한 $\psi|_N : N \to M''$은 $R$-준동형이다. $y \in N$이고 $\psi(y) = 0$이면 $y \in \operatorname{Ran} \varphi \cap N$이므로 $y = 0$이고, 가군 준동형의 핵과 상의 (3)에 의해 $\psi|_N$은 단사이다. $c \in M''$이면 $\psi(x) = c$인 $x \in M$이 있고 $x = \varphi(a) + y$인 $a \in M'$, $y \in N$이 있으므로 $\psi(y) = \psi(x) = c$이다. 따라서 $\psi|_N$은 동형사상이다. 그 역함수 $M'' \to N$과 포함 함수 $N \to M$의 합성을 $s$라 하면 $s$는 $R$-준동형이고 $\psi \circ s = i_{M''}$이다.

이제 $\theta$가 (iv)와 같다고 하자. 가군의 유한 직합의 (4)에 의해 $\iota_1$은 단사이고 $\operatorname{pr}_2$는 전사이며, $\operatorname{pr}_2(a, c) = 0$인 것은 정확히 $(a, c) = \iota_1(a)$일 때이므로 $0 \to M' \xrightarrow{\iota_1} M' \oplus M'' \xrightarrow{\operatorname{pr}_2} M'' \to 0$은 짧은 완전열이다. 주어진 짧은 완전열에서 이것으로 가는 세로 준동형을 $i_{M'}$, $\theta$, $i_{M''}$으로 두면 $\theta \circ \varphi = \iota_1 \circ i_{M'}$이고 $i_{M''} \circ \psi = \operatorname{pr}_2 \circ \theta$이므로, [[five-lemma|다섯 보조정리]]의 (4)의 (iii)에 의해 $\theta$는 동형사상이다.

**4의 증명.** $\psi : M \to M''$은 전사이고 $M''$에 길이 $n$인 기저가 있으므로, [[cycles-form-a-direct-summand|갈라짐 보조정리]]의 (1)의 (i)에 의해 $\psi \circ s = i_{M''}$인 $R$-준동형 $s$가 있다.

**5의 증명.** (i) $2x = 0$이면 $x = 0$이므로 $\varphi$는 단사이고, $\psi$는 전사이며, $[x]_2 = [0]_2$인 것은 정확히 $x$가 짝수일 때이다. $\varphi$와 $\psi$는 [[module-homomorphism-examples|가군 준동형의 예]]의 (1)과 (2)의 꼴이므로 $\mathbb{Z}$-준동형이다. $s : \mathbb{Z}_2 \to \mathbb{Z}$가 단면이고 $y = s([1]_2)$라 하면 $2y = s([2]_2) = s([0]_2) = 0$이므로 $y = 0$이다. 그러면 $\psi(y) = [0]_2 \ne [1]_2$이므로 모순이다.

(ii) 가군 준동형의 예의 (4)에 의해, $4$가 $2 \cdot 2$를 나누고 $2$가 $4 \cdot 1$을 나누므로 $\varphi$와 $\psi$는 정해지고 $\mathbb{Z}$-준동형이다. $\varphi([0]_2) = [0]_4 \ne [2]_4 = \varphi([1]_2)$이므로 $\varphi$는 단사이고, $\psi$는 전사이며, $\operatorname{Ker} \psi = \{[0]_4, [2]_4\} = \operatorname{Ran} \varphi$이다. $s : \mathbb{Z}_2 \to \mathbb{Z}_4$가 단면이고 $y = s([1]_2)$라 하면 $2y = s([0]_2) = [0]_4$이므로 $y$는 $[0]_4$이거나 $[2]_4$이다. 두 경우 모두 $\psi(y) = [0]_2 \ne [1]_2$이므로 모순이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_6$을 $\mathbb{Z}_2$와 $\mathbb{Z}_3$으로 나누는 짧은 완전열]
$\varphi([x]_2) = [3x]_6$, $\psi([x]_6) = [x]_3$으로 정한 $0 \to \mathbb{Z}_2 \xrightarrow{\varphi} \mathbb{Z}_6 \xrightarrow{\psi} \mathbb{Z}_3 \to 0$은 $\mathbb{Z}$-가군의 짧은 완전열입니다. $\operatorname{Ran} \varphi = \{[0]_6, [3]_6\} = \operatorname{Ker} \psi$입니다. $s([x]_3) = [4x]_6$은 $6$이 $3 \cdot 4$를 나누므로 정해지고, $\psi(s([x]_3)) = [4x]_3 = [x]_3$이므로 단면입니다.

(2)의 (i)의 $r$은 $x - 4x = -3x$에서 나옵니다. $[-3x]_6 = [3x]_6 = \varphi([x]_2)$이므로 $r([x]_6) = [x]_2$입니다. 따라서 $\theta([x]_6) = ([x]_2, [x]_3)$이 동형사상 $\mathbb{Z}_6 \to \mathbb{Z}_2 \oplus \mathbb{Z}_3$이고, 그 역함수는 $([a]_2, [c]_3)$을 $[3a + 4c]_6$으로 보냅니다. $\mathbb{Z}$-준동형 $t : \mathbb{Z}_3 \to \mathbb{Z}_2$는 $t([1]_3) = 3\,t([1]_3) = t([3]_3) = [0]_2$이므로 영 준동형뿐이고, (3)에 의해 단면은 $s$ 하나입니다.
:::

:::example[단면이 여럿인 짧은 완전열]
$0 \to \mathbb{Z} \xrightarrow{\iota_1} \mathbb{Z}^2 \xrightarrow{\operatorname{pr}_2} \mathbb{Z} \to 0$에서 $\iota_2(c) = (0, c)$는 단면입니다. $\mathbb{Z}$-준동형 $t : \mathbb{Z} \to \mathbb{Z}$는 정수 $m$을 곱하는 사상이므로([[module-homomorphism-examples|가군 준동형의 예]]의 (2)), (3)에 의해 단면은 정확히 정수 $m$마다 하나씩 있는 $s_m(c) = (mc, c)$입니다. $\operatorname{Ran} s_m$은 $m$이 다르면 다른 부분가군이므로, $\operatorname{Ran} \iota_1$과 함께 $\mathbb{Z}^2$을 내부 직합으로 나누는 부분가군도 하나로 정해지지 않습니다. $s_m$에 대응하는 $r$은 $r(x, y) = x - my$입니다.
:::

:::counterexample[$r \circ \varphi$가 단사이기만 한 $r$]
(5)의 (i)에서 $r : \mathbb{Z} \to \mathbb{Z}$를 항등함수로 두면 $r(\varphi(x)) = 2x$이므로 $r \circ \varphi$는 단사입니다. 그러나 이 짧은 완전열은 갈라지지 않습니다. (1)의 (ii)는 $r \circ \varphi$가 항등함수일 것을 요구합니다.
:::

## 확인 질문

:::check[$M'$이나 $M''$이 영가군이면 갈라지는가?]
둘 다 갈라집니다. $M''$이 영가군이면 $\{0\} \to M$인 영 준동형이 단면입니다. $M'$이 영가군이면 $\psi$는 $\operatorname{Ker} \psi = \operatorname{Ran} \varphi = \{0\}$인 전사이므로 동형사상이고, $\psi^{-1}$이 단면입니다. 뒤의 경우 $\psi \circ s = i_{M''}$이면 $s = \psi^{-1}$이므로 단면은 하나뿐입니다.
:::

:::check[$R$가 체이고 $M''$이 유한차원 벡터공간이면 갈라지는가?]
갈라집니다. $M''$에 길이가 유한한 기저가 있으므로 (4)를 쓸 수 있습니다. $\mathbb{Z}$-가군인 (5)의 두 예에서는 $\mathbb{Z}_2$에 $\mathbb{Z}$-가군의 기저가 없습니다. 기저가 있었다면 (4)에 의해 갈라졌을 것입니다.
:::
