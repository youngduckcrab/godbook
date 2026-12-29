---
title: 반직곱
title_en: Semidirect Product
aliases: [외부 반직곱, 두 군의 반직곱, semidirect product, external semidirect product, semi-direct product]
kind: definition
field: group-theory
msc: ["20E22"]
level: undergrad
summary: 군 H 에서 군 N 의 자기동형군으로 가는 준동형 α 가 있으면, 순서쌍의 집합 N × H 에 H 의 성분이 N 의 성분을 α 로 옮긴 뒤 곱하는 연산을 주어 군을 만든다. 이 군이 반직곱이다. α 가 자명한 준동형일 때가 직곱이다. 반직곱에서 나가는 준동형은 N 과 H 에서 나가는 두 준동형 가운데 켤레의 조건에 맞는 짝으로 정해진다.
requires: [group, group-homomorphism, automorphism-group-of-a-group, cartesian-product, external-direct-product, homomorphism-kernel-and-image, normal-subgroup, subgroup, group-isomorphism, subgroup-generated-by-a-subset, group-action-examples, injective-surjective-bijective, number-groups, integers-modulo-n, inverse-function, function-composition]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Semidirect Products 절의 소절 External Semidirect Products (subsec-external-sdps), Definition 'External Semidirect Products' (def-sdp-external), Example 'Semidirect, Sans the Semi' (def-trivial-sdp), 이면체군의 예, Theorem 'Semidirect Products are Groups' (thm-sdp), source/main.ptx:9120–9378; 소절 Groups of Order pq (subsec-order-pq), Theorem 'Groups of Order 6' (thm-groups-of-order-6), 9551–9589"
    checked: original
    note: "출처는 H ⋊_ρ K 로 쓰고 정규인 쪽이 H 이다. 이 항목의 N, H, α 가 출처의 H, K, ρ 이다. 출처의 정리는 군이라는 것((1)), 두 성분이 각각 정규부분군과 부분군으로 들어 있다는 것((2)), 첫째 성분으로 나눈 몫군이 둘째 군과 동형이라는 것이다. (1)의 결합법칙의 계산은 출처와 같은 길이다. 직곱이 되는 경우는 출처의 예이고, 예시 '원소가 6개인 반직곱'은 출처가 드는 이면체군의 예에서 n = 3 인 경우이다. 9551–9589줄의 정리는 원소가 6개인 군이 C₆ 이나 D₆(원소가 6개인 이면체군)과 동형이라는 것이고, 같은 예시의 반직곱이 뒤의 군이다."
  - ref: mathlib4-group-theory
    loc: "GroupTheory/SemidirectProduct.lean:47–97 (정의와 군), 101–140 (inl, inr, inl_aut), 152–191 (rightHom, 핵, 자명한 경우), 198–230 (lift 와 그 유일성), 312–314 (원소의 개수)"
    checked: original
    note: "출처의 lift 는 모든 g 에서 켤레의 조건이 성립하는 두 준동형으로 반직곱에서 나가는 준동형을 만들고 lift_unique 가 그 유일성이다((7)의 (i))."
  - ref: judson-abstract-algebra
    loc: "12.4절 Exercises, 연습문제 15 (c) (p.156)"
    checked: original
    note: "출처의 (c)는 평면의 운동 전체의 군 E(2)가 O(2)와 평행이동 전체의 군의 반직곱임을 보이는 문제이다. 예시 '기울기가 0이 아닌 일차함수의 군'이 직선에서 같은 발상, 곧 평행이동과 원점을 고정하는 사상의 반직곱이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$N$과 $H$가 [[group|군]]이고 $e_N$, $e_H$가 각각 그 항등원이라 하자. $\operatorname{Aut}(N)$은 [[automorphism-group-of-a-group|군의 자기동형군]]의 것이고 그 항등원은 $i_N$이다. $\alpha : H \to \operatorname{Aut}(N)$이 [[group-homomorphism|준동형]]이라 하자. 곧 $h \in H$마다 $N$의 자기동형 $\alpha(h)$가 정해지고 모든 $h, h' \in H$에서 $\alpha(hh') = \alpha(h) \circ \alpha(h')$이다.

[[cartesian-product|곱집합]] $N \times H$ 위의 연산을 모든 $n, n' \in N$과 $h, h' \in H$에서
$$
\begin{aligned}
&(n, h)(n', h') \\
&\qquad = (n\,\alpha(h)(n'),\ hh')
\end{aligned}
$$
으로 정한다. 아래 (1)에 의해 이 연산으로 집합 $N \times H$는 군이고, 이 군을 $\alpha$로 정한 $N$과 $H$의 **반직곱**(semidirect product)이라 하고 $N \rtimes_\alpha H$로 쓴다. 정규부분군이 되는 쪽을 왼쪽에 적는다. 직곱의 기호 $N \times H$를 군에 쓸 때는 언제나 [[external-direct-product|두 군의 직곱]]을 뜻한다. $N$이나 $H$가 [[number-groups|덧셈 표기]]로 쓰는 아벨군이면 그 성분의 곱은 합으로 읽는다.

함수 $\iota_1 : N \to N \rtimes_\alpha H$, $\iota_2 : H \to N \rtimes_\alpha H$, $p_2 : N \rtimes_\alpha H \to H$를 $\iota_1(n) = (n, e_H)$, $\iota_2(h) = (e_N, h)$, $p_2(n, h) = h$로 정한다. 다음이 성립한다.

1. (군) $N \rtimes_\alpha H$는 군이다. 항등원은 $(e_N, e_H)$이고 $(n, h)$의 역원은 $(\alpha(h^{-1})(n^{-1}),\ h^{-1})$이다.
2. (두 성분) $\iota_1$과 $\iota_2$는 단사인 준동형이고, 그 상은 각각 $N \times \{e_H\}$와 $\{e_N\} \times H$이다. $p_2$는 전사인 준동형이고 그 [[homomorphism-kernel-and-image|핵]]은 $N \times \{e_H\}$이다. 따라서 $N \times \{e_H\}$는 $N \rtimes_\alpha H$의 [[normal-subgroup|정규부분군]]이고 $\{e_N\} \times H$는 [[subgroup|부분군]]이다. 모든 $n \in N$, $h \in H$에서 $(n, h) = \iota_1(n)\iota_2(h)$이다.
3. (켤레) 모든 $n \in N$, $h \in H$에서
   $$\iota_2(h)\,\iota_1(n)\,\iota_2(h)^{-1} = \iota_1(\alpha(h)(n))$$
   이다. 곧 $\alpha(h)$는 $N \rtimes_\alpha H$ 안에서 $\iota_2(h)$로 만든 켤레가 된다.
4. (원소의 개수) $N$과 $H$가 유한군이면 $N \rtimes_\alpha H$는 유한군이고 $|N \rtimes_\alpha H| = |N| \cdot |H|$이다.
5. (직곱인 경우) 다음 세 조건은 서로 동치이다.
   - (i) $\alpha$는 자명한 준동형이다. 곧 모든 $h \in H$에서 $\alpha(h) = i_N$이다.
   - (ii) $N \rtimes_\alpha H$의 연산은 직곱 $N \times H$의 연산과 같다.
   - (iii) $\{e_N\} \times H$는 $N \rtimes_\alpha H$의 정규부분군이다.
6. (아벨군) $N \rtimes_\alpha H$가 아벨군인 것은 정확히 $N$과 $H$가 아벨군이고 $\alpha$가 자명한 준동형일 때이다.
7. (반직곱에서 나가는 준동형) $K$가 군이고 $f : N \to K$와 $g : H \to K$가 준동형이라 하자.
   - (i) $F \circ \iota_1 = f$이고 $F \circ \iota_2 = g$인 준동형 $F : N \rtimes_\alpha H \to K$가 있는 것은 정확히 모든 $n \in N$, $h \in H$에서
     $$
     \begin{aligned}
     &g(h)f(n)g(h)^{-1} \\
     &\qquad = f(\alpha(h)(n))
     \end{aligned}
     $$
     일 때이다. 그때 $F$는 하나뿐이고 $F(n, h) = f(n)g(h)$이다.
   - (ii) (i)의 $F$의 상은 $f(N)g(H) = \{f(n)g(h) : n \in N,\ h \in H\}$이다. $F$가 단사인 것은 정확히 $f$와 $g$가 단사이고 $f(N)$과 $g(H)$의 교집합의 원소가 $K$의 항등원뿐일 때이다.
   - (iii) $S$가 $N$을, $T$가 $H$를 [[subgroup-generated-by-a-subset|생성하면]], (i)의 등식은 $n \in S$, $h \in T$에서만 성립해도 모든 $n \in N$, $h \in H$에서 성립한다.
8. (한쪽이 자명한 군) $N = \{e_N\}$이면 $p_2$는 동형사상이고 $N \rtimes_\alpha H \cong H$이다. $H = \{e_H\}$이면 $\iota_1$은 동형사상이고 $N \rtimes_\alpha H \cong N$이다.
:::

:::english
Let $N$ and $H$ be groups with identities $e_N$ and $e_H$, and let $\alpha : H \to \operatorname{Aut}(N)$ be a homomorphism, so that $\alpha(hh') = \alpha(h) \circ \alpha(h')$ for all $h, h' \in H$.

Define an operation on the set $N \times H$ by $(n, h)(n', h') = (n\,\alpha(h)(n'), hh')$. By (1) below this makes the set $N \times H$ a group, called the **semidirect product** of $N$ and $H$ determined by $\alpha$ and written $N \rtimes_\alpha H$. The factor that becomes normal is written on the left. As a group, $N \times H$ always means the direct product.

Define $\iota_1(n) = (n, e_H)$, $\iota_2(h) = (e_N, h)$ and $p_2(n, h) = h$. The following hold.

1. (Group) $N \rtimes_\alpha H$ is a group with identity $(e_N, e_H)$, and the inverse of $(n, h)$ is $(\alpha(h^{-1})(n^{-1}), h^{-1})$.
2. (The two factors) $\iota_1$ and $\iota_2$ are injective homomorphisms with images $N \times \{e_H\}$ and $\{e_N\} \times H$. The map $p_2$ is a surjective homomorphism with kernel $N \times \{e_H\}$. Hence $N \times \{e_H\}$ is a normal subgroup and $\{e_N\} \times H$ is a subgroup. Moreover $(n, h) = \iota_1(n)\iota_2(h)$.
3. (Conjugation) $\iota_2(h)\iota_1(n)\iota_2(h)^{-1} = \iota_1(\alpha(h)(n))$ for all $n \in N$, $h \in H$.
4. (Order) If $N$ and $H$ are finite, then $N \rtimes_\alpha H$ is finite and $|N \rtimes_\alpha H| = |N| \cdot |H|$.
5. (When it is the direct product) The following are equivalent: (i) $\alpha$ is trivial; (ii) the operation of $N \rtimes_\alpha H$ is that of the direct product $N \times H$; (iii) $\{e_N\} \times H$ is a normal subgroup of $N \rtimes_\alpha H$.
6. (Abelian groups) $N \rtimes_\alpha H$ is abelian if and only if $N$ and $H$ are abelian and $\alpha$ is trivial.
7. (Homomorphisms out of a semidirect product) Let $K$ be a group and let $f : N \to K$ and $g : H \to K$ be homomorphisms.
   - (i) There is a homomorphism $F : N \rtimes_\alpha H \to K$ with $F \circ \iota_1 = f$ and $F \circ \iota_2 = g$ if and only if $g(h)f(n)g(h)^{-1} = f(\alpha(h)(n))$ for all $n \in N$, $h \in H$. It is then unique, and $F(n, h) = f(n)g(h)$.
   - (ii) The image of $F$ in (i) is $f(N)g(H)$. The map $F$ is injective if and only if $f$ and $g$ are injective and $f(N) \cap g(H)$ contains only the identity of $K$.
   - (iii) If $S$ generates $N$ and $T$ generates $H$, then the equality in (i) holds for all $n$ and $h$ as soon as it holds for $n \in S$ and $h \in T$.
8. (A trivial factor) If $N = \{e_N\}$, then $p_2$ is an isomorphism and $N \rtimes_\alpha H \cong H$. If $H = \{e_H\}$, then $\iota_1$ is an isomorphism and $N \rtimes_\alpha H \cong N$.
:::

## 직관

직곱 $N \times H$에서는 두 성분이 서로를 모른 채 따로 곱해집니다. 그래서 $N$의 원소와 $H$의 원소는 언제나 교환합니다. 반직곱은 이 조건 하나를 풀어 준 것입니다. $H$의 원소 $h$가 $N$의 원소 $n'$을 지나 오른쪽으로 갈 때 $n'$을 $\alpha(h)(n')$으로 바꾸어 놓는다고 정합니다. $n h n' h'$에서 $h$를 $n'$ 너머로 옮기면
$$
\begin{aligned}
n h n' h' &= n\,(h n' h^{-1})\,h h' \\
&= n\,\alpha(h)(n')\,h h'
\end{aligned}
$$
이고, 이것이 정의의 식입니다.

아무 규칙이나 정한다고 군이 되지는 않습니다. $\alpha(h)$가 $N$의 곱을 지키고 $\alpha(hh') = \alpha(h) \circ \alpha(h')$이라는 두 조건은 결합법칙을 계산할 때 한 번씩 쓰입니다. 앞의 것은 $\alpha(h)$를 곱 $n'\,\alpha(h')(n'')$에 적용할 때, 뒤의 것은 $\alpha(h)$와 $\alpha(h')$을 이어 적용한 것을 $\alpha(hh')$으로 바꿀 때입니다. $\alpha$가 $\operatorname{Aut}(N)$으로 가는 준동형이라는 가정이 이 둘을 한꺼번에 담습니다.

(7)은 반직곱을 쓰는 방법입니다. 어떤 군 $K$ 안에 $N$과 $H$의 사본이 있고 $H$ 쪽의 켤레가 $N$ 쪽을 $\alpha$대로 움직이면, 순서쌍을 곱으로 보내는 것이 저절로 준동형이 됩니다. $K$ 안의 부분군이 반직곱과 동형임을 보일 때마다 이 방법을 쓰게 됩니다.

## 증명

:::idea
(1)은 정의를 그대로 계산한다. (3)이 반직곱의 핵심이고, (5)와 (7)은 여기서 나온다. (7)에서는 $(n, h) = \iota_1(n)\iota_2(h)$이므로 $F$의 식이 하나로 정해지고, 그 식이 준동형인지는 켤레의 조건으로 확인한다.
:::

:::hint
$\alpha(h)$는 준동형이므로 $\alpha(h)\bigl(n'\,\alpha(h')(n'')\bigr) = \alpha(h)(n') \cdot \alpha(h)\bigl(\alpha(h')(n'')\bigr)$입니다.
:::

:::hint
(5)에서 $(n, e_H)(e_N, h)(n, e_H)^{-1}$의 첫째 성분을 계산해 보십시오.
:::

:::hint
(7)의 (iii)에서는 $h$를 고정하고 $n$을 움직인 뒤, 등식이 모든 $n$에서 성립하는 $h$ 전체가 부분군인지 보십시오.
:::

:::proof
$N$의 원소를 $n, n', n''$, $H$의 원소를 $h, h', h''$으로 쓴다.

**(1)** $\alpha(h)(n') \in N$이므로 정의의 식은 $N \times H$ 위의 연산이다.

*결합법칙.* $\alpha(h)$가 준동형이고 $\alpha(h) \circ \alpha(h') = \alpha(hh')$이므로
$$
\begin{aligned}
&(n, h)\bigl((n', h')(n'', h'')\bigr) \\
&= (n, h)(n'\,\alpha(h')(n''),\ h'h'') \\
&= (n\,\alpha(h)(n')\,\alpha(hh')(n''),\ hh'h'')
\end{aligned}
$$
이다. 또
$$
\begin{aligned}
&\bigl((n, h)(n', h')\bigr)(n'', h'') \\
&= (n\,\alpha(h)(n'),\ hh')(n'', h'') \\
&= (n\,\alpha(h)(n')\,\alpha(hh')(n''),\ hh'h'')
\end{aligned}
$$
이다. 두 값이 같다.

*항등원.* $\alpha(e_H) = i_N$이고 $\alpha(h)(e_N) = e_N$이므로 $(e_N, e_H)(n, h) = (n, h)$이고 $(n, h)(e_N, e_H) = (n, h)$이다.

*역원.* $m = \alpha(h^{-1})(n^{-1})$이라 하자. $\alpha(h)(m) = \alpha(hh^{-1})(n^{-1}) = n^{-1}$이므로
$$
\begin{aligned}
(n, h)(m, h^{-1}) &= (nn^{-1}, hh^{-1}) \\
&= (e_N, e_H)
\end{aligned}
$$
이다. 또 $\alpha(h^{-1})$은 준동형이므로 $m\,\alpha(h^{-1})(n) = \alpha(h^{-1})(n^{-1}n) = e_N$이고, $(m, h^{-1})(n, h) = (e_N, e_H)$이다.

**(2)** $\alpha(e_H) = i_N$이므로 $(n, e_H)(n', e_H) = (nn', e_H)$이고, $\alpha(h)(e_N) = e_N$이므로 $(e_N, h)(e_N, h') = (e_N, hh')$이다. 따라서 $\iota_1$과 $\iota_2$는 준동형이고, 정의에서 단사이며 상은 진술의 것이다. 두 순서쌍의 곱의 둘째 성분은 $hh'$이므로 $p_2$는 준동형이다. $p_2(e_N, h) = h$이므로 전사이고, 핵은 $h = e_H$인 순서쌍 전체이다. 핵은 정규부분군이고(정규부분군의 (4)) 준동형의 상은 부분군이다(준동형의 핵과 상의 (4)). 끝으로 $(n, e_H)(e_N, h) = (n\,\alpha(e_H)(e_N), h) = (n, h)$이다.

**(3)** (2)에 의해
$$
\begin{aligned}
\iota_2(h)\iota_1(n) &= (e_N, h)(n, e_H) \\
&= (\alpha(h)(n), h) \\
&= \iota_1(\alpha(h)(n))\,\iota_2(h)
\end{aligned}
$$
이다. 오른쪽에 $\iota_2(h)^{-1}$을 곱한다.

**(4)** $N \rtimes_\alpha H$는 집합으로서 $N \times H$이므로 두 군의 직곱의 (3)의 개수와 같다.

**(5)** (i)이면 $n\,\alpha(h)(n') = nn'$이므로 (ii)이다. (ii)이면 두 군의 직곱의 (4)의 (iii)에 의해 (iii)이다. (iii)이라 하자. $h \in H$, $n \in N$이면 $\iota_1(n)\iota_2(h)\iota_1(n)^{-1} \in \{e_N\} \times H$이다. 이 원소는
$$
\begin{aligned}
&(n, h)(n^{-1}, e_H) \\
&\qquad = (n\,\alpha(h)(n^{-1}),\ h)
\end{aligned}
$$
이므로 $n\,\alpha(h)(n^{-1}) = e_N$이다. $\alpha(h)(n^{-1}) = \alpha(h)(n)^{-1}$이므로 $\alpha(h)(n) = n$이다. $n$과 $h$는 임의이므로 (i)이다.

**(6)** $N$과 $H$가 아벨군이고 $\alpha$가 자명하면 (5)에 의해 연산이 직곱의 것과 같고, 두 군의 직곱의 (7)에 의해 아벨군이다. 거꾸로 $N \rtimes_\alpha H$가 아벨군이면 모든 부분군이 정규부분군이므로(정규부분군의 (3)) (5)에 의해 $\alpha$는 자명하고 연산은 직곱의 것과 같다. 두 군의 직곱의 (7)에 의해 $N$과 $H$는 아벨군이다.

**(7)** *(i).* $F$가 그런 준동형이면 (3)의 양쪽에 $F$를 적용하여 $g(h)f(n)g(h)^{-1} = f(\alpha(h)(n))$을 얻고, (2)에 의해 $F(n, h) = F(\iota_1(n))F(\iota_2(h)) = f(n)g(h)$이다. 따라서 $F$는 하나뿐이다.

거꾸로 등식이 모든 $n$, $h$에서 성립한다고 하고 $F(n, h) = f(n)g(h)$로 정한다. $g(h)f(n') = f(\alpha(h)(n'))g(h)$이므로
$$
\begin{aligned}
&F(n, h)F(n', h') \\
&= f(n)\,g(h)f(n')\,g(h') \\
&= f(n)\,f(\alpha(h)(n'))\,g(h)\,g(h') \\
&= f(n\,\alpha(h)(n'))\,g(hh') \\
&= F\bigl((n, h)(n', h')\bigr)
\end{aligned}
$$
이다. $f(e_N)$과 $g(e_H)$는 $K$의 항등원이므로 $F \circ \iota_1 = f$, $F \circ \iota_2 = g$이다.

*(ii).* 상은 $F$의 식에서 바로 나온다. $K$의 항등원을 $e_K$로 쓰자. $f$와 $g$가 단사이고 $f(N) \cap g(H) = \{e_K\}$라 하자. $F(n, h) = e_K$이면 $f(n) = g(h^{-1}) \in f(N) \cap g(H)$이므로 $f(n) = e_K = g(h^{-1})$이고, $n = e_N$, $h = e_H$이다. 준동형의 핵과 상의 (3)에 의해 $F$는 단사이다. 거꾸로 $F$가 단사이면 $f = F \circ \iota_1$과 $g = F \circ \iota_2$는 단사이다. $x = f(n) = g(h)$이면 $F(n, h^{-1}) = f(n)g(h)^{-1} = e_K$이므로 $n = e_N$이고 $x = e_K$이다.

*(iii).* $k \in K$에 대하여 $c_k : K \to K$를 $c_k(x) = kxk^{-1}$인 함수라 하자. [[group-action-examples|군의 작용의 예]]의 (4)에 의해 $c_k$는 동형사상이고 $c_k \circ c_l = c_{kl}$이며 $c_k$의 역함수는 $c_{k^{-1}}$이다. (i)의 등식은 모든 $h$에서 $c_{g(h)} \circ f = f \circ \alpha(h)$라는 것이다.

$h \in T$이면 $c_{g(h)} \circ f$와 $f \circ \alpha(h)$는 $S$에서 값이 같은 두 준동형 $N \to K$이므로, 부분집합으로 생성한 부분군의 (7)에 의해 같다. $H_0 = \{h \in H : c_{g(h)} \circ f = f \circ \alpha(h)\}$라 하자. 방금 보인 것은 $T \subseteq H_0$이다. $e_H \in H_0$이다. $h, h' \in H_0$이면
$$
\begin{aligned}
c_{g(hh')} \circ f &= c_{g(h)} \circ c_{g(h')} \circ f \\
&= c_{g(h)} \circ f \circ \alpha(h') \\
&= f \circ \alpha(h) \circ \alpha(h') \\
&= f \circ \alpha(hh')
\end{aligned}
$$
이므로 $hh' \in H_0$이다. $h \in H_0$이면 $c_{g(h)} \circ f = f \circ \alpha(h)$의 왼쪽에 $c_{g(h)}$의 역함수를, 오른쪽에 $\alpha(h)$의 역함수를 합성하여 $f \circ \alpha(h^{-1}) = c_{g(h^{-1})} \circ f$를 얻으므로 $h^{-1} \in H_0$이다. 따라서 $H_0$은 $H$의 부분군이고, $T \subseteq H_0$이므로 $H = \langle T \rangle \subseteq H_0$이다.

**(8)** $N = \{e_N\}$이면 $p_2$의 핵은 $\{(e_N, e_H)\}$이므로 $p_2$는 전단사인 준동형이다. $H = \{e_H\}$이면 $\iota_1$의 상은 $N \times \{e_H\} = N \times H$이므로 $\iota_1$은 전단사인 준동형이다.
:::

## 예시와 반례

:::example[원소가 6개인 반직곱]
$N = \mathbb{Z}_3$, $H = \mathbb{Z}_2$라 하고 $\alpha([0])$은 항등함수, $\alpha([1])$은 $x$를 $-x$로 보내는 함수로 둡니다. $-(-x) = x$이므로 $\alpha$는 준동형입니다. 이 반직곱에서
$$
\begin{aligned}
([0], [1])([1], [0]) &= (-[1], [1]) \\
&= ([2], [1]), \\
([1], [0])([0], [1]) &= ([1], [1])
\end{aligned}
$$
이므로 아벨군이 아닙니다. 원소는 $3 \cdot 2 = 6$개입니다. $\{[0]\} \times \mathbb{Z}_2$는 정규부분군이 아닙니다. $\alpha$가 자명하지 않으므로 (5)에서도 알 수 있습니다. 직곱 $\mathbb{Z}_3 \times \mathbb{Z}_2$는 원소가 $6$개인 아벨군이므로 이 군과 동형이 아닙니다.
:::

:::example[기울기가 0이 아닌 일차함수의 군]
$N = (\mathbb{R}, +)$, $H = (\mathbb{R} - \{0\}, \cdot)$이라 하고 $\alpha(a)(x) = ax$로 둡니다. $a \ne 0$이면 $\alpha(a)$는 $(\mathbb{R}, +)$의 자기동형이고 $\alpha(ab) = \alpha(a) \circ \alpha(b)$입니다. 반직곱의 곱은
$$(b, a)(b', a') = (b + ab',\ aa')$$
입니다. $(b, a)$를 각 $x$에 $ax + b$를 대응시키는 함수로 읽으면 이 식은 두 함수의 합성의 식입니다. $a(a'x + b') + b = aa'x + (ab' + b)$이기 때문입니다.
:::

:::counterexample[준동형이 아닌 α로 정한 연산]
$N = \mathbb{Z}_3$, $H = \mathbb{Z}_2$라 하고, $h$가 무엇이든 $\alpha(h)(x) = -x$로 두어 봅니다. $\alpha(h)$는 모두 $N$의 자기동형이지만 $\alpha([0])$이 항등함수가 아니므로 $\alpha$는 준동형이 아닙니다. 정의의 식은 $(x, h)(x', h') = (x - x', h + h')$이 됩니다. $u = ([0], [0])$, $v = ([1], [0])$이면 $(uu)v = uv = (-[1], [0])$이고 $u(uv) = u(-[1], [0]) = ([1], [0])$입니다. $[1] \ne -[1]$이므로 이 연산은 결합법칙을 만족하지 않습니다.
:::

## 확인 질문

:::check[$(n, h)^2$은 어떤 원소인가? 직곱에서와 어떻게 다른가?]
정의의 식에서 $(n, h)(n, h) = (n\,\alpha(h)(n),\ h^2)$입니다. 직곱에서는 $(n^2, h^2)$입니다. $\alpha(h)(n) = n^{-1}$이고 $h^2 = e_H$이면 $n$이 무엇이든 $(n, h)^2$은 항등원입니다. 위의 첫 예시에서 둘째 성분이 $[1]$인 세 원소의 위수가 모두 $2$인 까닭입니다.
:::

:::check[첫째 성분을 보는 함수 $p_1(n, h) = n$은 언제 준동형인가?]
$\alpha$가 자명한 준동형일 때뿐입니다. $p_1$이 준동형이면 $p_1\bigl((e_N, h)(n, e_H)\bigr) = \alpha(h)(n)$이 $p_1(e_N, h)\,p_1(n, e_H) = n$과 같아야 하므로 모든 $h$에서 $\alpha(h) = i_N$입니다. 거꾸로 $\alpha$가 자명하면 (5)에 의해 연산이 직곱의 것이고 $p_1$은 직곱의 사영입니다.
:::
