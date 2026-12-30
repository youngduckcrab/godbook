---
title: 교차 준동형과 여부분군
title_en: Crossed Homomorphisms and Complements
aliases: [교차 준동형과 여부분군, 여부분군의 켤레류와 H¹, 갈라짐과 1-코사이클, crossed homomorphisms and complements, conjugacy classes of complements]
kind: theorem
field: group-theory
msc: ["20J06"]
level: undergrad
summary: 반직곱 A ⋊ H 에서 A 의 여부분군은 교차 준동형 H → A 와 하나씩 짝을 이루고, 두 여부분군이 켤레인 것은 1차 코호몰로지류가 같을 때이다. 따라서 여부분군의 켤레류는 1차 코호몰로지 군의 원소와 하나씩 짝을 이룬다.
requires: [group, g-module, semidirect-product, internal-semidirect-product, split-extension, crossed-homomorphism, cohomology-groups-of-a-group, normal-subgroup, group-order-annihilates-cohomology]
sources:
  - ref: vendramin-blurbs
    loc: "The Schur–Zassenhaus theorem 의 연습문제 (xca:complementos), schur_zassenhaus.tex:359–364"
    checked: original
    note: "출처의 연습문제는 Q 가 K 에 자기동형으로 작용할 때 K ⋊ Q 에서 K 의 여부분군 전체와 Z¹(Q, K) 사이에 전단사가 있음을 보이라는 것이다. (1)의 셋째 주장이다. 이 항목은 아벨군 A 에서 증명을 적고 켤레인 조건을 더한다."
  - ref: mathlib4-group-cohomology
    loc: "GroupTheory/GroupExtension/Defs.lean:315–320 (IsConj), 46–49 (머리말의 할 일 목록); GroupTheory/GroupExtension/Basic.lean:203–216 (setoid, ConjClasses)"
    checked: original
    note: "출처는 확대의 두 갈라짐이 N 의 원소로 켤레라는 관계와 그 동치류의 집합을 정의한다. (2)의 (ii)를 갈라짐으로 말한 것이다. Defs.lean 의 머리말은 N 이 아벨군일 때 반직곱의 확대의 갈라짐의 N-켤레류와 H¹ 사이에 전단사가 있다는 것을 앞으로 할 일(TODO)로 적는다. (3)이 이 진술에 해당한다."
  - ref: vendramin-blurbs
    loc: "The Schur–Zassenhaus theorem 의 정규부분군이 아벨군인 경우의 정리와 증명, schur_zassenhaus.tex:433–490"
    checked: original
    note: "출처는 유한군의 정규부분군 N 이 아벨군이고 위수가 지표와 서로소이면 N 의 여부분군이 모두 켤레임을 보인다. 여부분군의 켤레류의 수를 묻는 마지막 확인 질문과 같은 내용이다."
proof: full
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$H$가 [[group|군]]이고 $e$가 그 항등원이며 $A$가 [[g-module|H-가군]]이라 하자. $\alpha : H \to \operatorname{Aut}(A)$는 G-가군의 (1)의 (i)이 정하는 준동형, 곧 $\alpha(h)(a) = ha$인 것이고, $E = A \rtimes_\alpha H$는 [[semidirect-product|반직곱]]이다. $E$의 곱은
$$
(a, h)(b, k) = (a + hb,\ hk)
$$
이다. $A_0 = A \times \{e\}$는 $E$의 정규부분군이다. 여부분군은 [[internal-semidirect-product|여부분군과 내부 반직곱]]의 것이고, 군의 짧은 완전열과 갈라짐은 [[split-extension|갈라지는 확대]]의 것이다. 교차 준동형과 $d^0a$는 [[crossed-homomorphism|교차 준동형]]의 것이고, $Z^1(H, A)$, $H^1(H, A)$, $[f]$는 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것이다.

함수 $f : H \to A$에 대하여
$$
\begin{aligned}
s_f(h) &= (f(h), h), \\
H_f &= \{(f(h), h) : h \in H\}
\end{aligned}
$$
로 둔다. $s_f$는 함수 $H \to E$이고 $H_f$는 $E$의 부분집합이다. 다음이 성립한다.

1. (갈라짐과 여부분군) $s_f : H \to E$가 준동형인 것은 정확히 $f$가 교차 준동형일 때이다. $f$를 $s_f$로 보내는 함수는 $Z^1(H, A)$에서 짧은 완전열 $1 \to A \to E \to H \to 1$의 갈라짐 전체의 집합으로의 전단사이고, $f$를 $H_f$로 보내는 함수는 $Z^1(H, A)$에서 $A_0$의 여부분군 전체의 집합으로의 전단사이다. $f = 0$에는 여부분군 $\{0\} \times H$가 대응한다.
2. (켤레) $f \in Z^1(H, A)$이고 $a \in A$이면
   $$
   (a, e)\,H_f\,(a, e)^{-1} = H_{f - d^0a}
   $$
   이다. $f, f' \in Z^1(H, A)$에 대하여 다음 셋은 서로 동치이다.
   - (i) $H^1(H, A)$에서 $[f] = [f']$이다.
   - (ii) $H_{f'} = xH_fx^{-1}$인 $x \in A_0$이 있다.
   - (iii) $H_{f'} = xH_fx^{-1}$인 $x \in E$가 있다.
3. (켤레류의 수) 두 여부분군 $K$, $K'$이 $E$에서 켤레라는 것을 $K' = xKx^{-1}$인 $x \in E$가 있다는 뜻으로 쓰고, 여부분군 $K$에 대하여 $\{xKx^{-1} : x \in E\}$를 $K$의 켤레류라 하자. $[f]$를 $H_f$의 켤레류로 보내는 함수는 $H^1(H, A)$에서 $A_0$의 여부분군의 켤레류 전체의 집합으로의 전단사이다. 특히 $A_0$의 여부분군이 모두 서로 켤레인 것은 정확히 $H^1(H, A) = \{0\}$일 때이다.
4. (군 안의 여부분군) $G$가 군이고 $N$이 $G$의 [[normal-subgroup|정규부분군]]이고 아벨군이며 $K$가 $G$에서 $N$의 여부분군이라 하자. $N$은 $k \in K$, $n \in N$에서의 값이 $knk^{-1}$인 작용으로 $K$-가군이다. $N$을 곱 표기로 쓰면, $f \in Z^1(K, N)$을 $\{f(k)k : k \in K\}$로 보내는 함수는 $Z^1(K, N)$에서 $N$의 여부분군 전체의 집합으로의 전단사이고, $f, f' \in Z^1(K, N)$에 대응하는 두 여부분군이 $G$에서 켤레인 것은 정확히 $[f] = [f']$일 때이다.
:::

:::english
Let $H$ be a group with identity $e$ and let $A$ be an $H$-module. Let $\alpha : H \to \operatorname{Aut}(A)$ be the homomorphism with $\alpha(h)(a) = ha$ given by (1)(i) of the entry on $G$-modules, and let $E = A \rtimes_\alpha H$ be the semidirect product. The product of $E$ is
$$
(a, h)(b, k) = (a + hb,\ hk).
$$
$A_0 = A \times \{e\}$ is a normal subgroup of $E$. Complements, short exact sequences of groups and splittings are those of their own entries, crossed homomorphisms and $d^0a$ are those of the entry on crossed homomorphisms, and $Z^1(H, A)$, $H^1(H, A)$, $[f]$ are those of the entry on cohomology groups.

For a function $f : H \to A$ put
$$
\begin{aligned}
s_f(h) &= (f(h), h), \\
H_f &= \{(f(h), h) : h \in H\}.
\end{aligned}
$$
$s_f$ is a function $H \to E$ and $H_f$ is a subset of $E$. The following hold.

1. (Splittings and complements) $s_f : H \to E$ is a homomorphism exactly when $f$ is a crossed homomorphism. Sending $f$ to $s_f$ is a bijection from $Z^1(H, A)$ to the set of splittings of the short exact sequence $1 \to A \to E \to H \to 1$, and sending $f$ to $H_f$ is a bijection from $Z^1(H, A)$ to the set of complements of $A_0$. The complement $\{0\} \times H$ corresponds to $f = 0$.
2. (Conjugation) If $f \in Z^1(H, A)$ and $a \in A$, then
   $$
   (a, e)\,H_f\,(a, e)^{-1} = H_{f - d^0a}.
   $$
   For $f, f' \in Z^1(H, A)$ the following three are equivalent.
   - (i) $[f] = [f']$ in $H^1(H, A)$.
   - (ii) There is $x \in A_0$ with $H_{f'} = xH_fx^{-1}$.
   - (iii) There is $x \in E$ with $H_{f'} = xH_fx^{-1}$.
3. (The number of conjugacy classes) Say that two complements $K$, $K'$ are conjugate in $E$ if $K' = xKx^{-1}$ for some $x \in E$, and call $\{xKx^{-1} : x \in E\}$ the conjugacy class of a complement $K$. Sending $[f]$ to the conjugacy class of $H_f$ is a bijection from $H^1(H, A)$ to the set of conjugacy classes of complements of $A_0$. In particular, all complements of $A_0$ are conjugate to one another exactly when $H^1(H, A) = \{0\}$.
4. (Complements inside a group) Let $G$ be a group, let $N$ be a normal subgroup of $G$ that is abelian, and let $K$ be a complement of $N$ in $G$. $N$ is a $K$-module by the action whose value at $k \in K$, $n \in N$ is $knk^{-1}$. Writing $N$ multiplicatively, sending $f \in Z^1(K, N)$ to $\{f(k)k : k \in K\}$ is a bijection from $Z^1(K, N)$ to the set of complements of $N$, and the complements corresponding to $f, f' \in Z^1(K, N)$ are conjugate in $G$ exactly when $[f] = [f']$.
:::

## 직관

반직곱 $A \rtimes H$ 안에는 $H$와 같은 군 $\{0\} \times H$가 들어 있습니다. $H$를 다른 방식으로 넣을 수도 있을까요? 각 $h$를 $(f(h), h)$로, 곧 $A$ 쪽으로 $f(h)$만큼 비켜 놓아 봅니다. 곱을 해 보면 $A$ 쪽의 성분이 $f(h) + h\,f(k)$이므로, 비켜 놓은 것이 부분군이 되려면 이것이 $f(hk)$여야 합니다. 이 조건이 교차 준동형의 등식입니다.

$\{0\} \times H$를 $A$의 원소 $a$로 켤레하면 비켜 놓은 것이 하나 나오는데, 그때의 $f$는 $a - ha$ 꼴입니다. 이것은 군 안에서 자리를 옮긴 것일 뿐이므로 새로운 방식이라고 하기 어렵습니다. 그래서 켤레를 같은 것으로 보고 센 "정말로 다른 방식"의 수가 $H^1(H, A)$의 원소의 개수입니다.

## 증명

:::idea
반직곱에서 $s_f(h)s_f(k)$와 $(a, e)(f(h), h)(a, e)^{-1}$을 직접 계산한다. $E$의 원소로 만든 켤레는 $A_0$의 원소로 만든 켤레로 바꿀 수 있다.
:::

:::hint
$x = (b, h) \in E$이면 $x = (b - f(h), e)(f(h), h)$이고 뒤의 원소는 $H_f$에 속한다.
:::

:::proof
**(1)** $h, k \in H$이면
$$
\begin{aligned}
s_f(h)s_f(k) &= (f(h), h)(f(k), k) \\
&= (f(h) + h\,f(k),\ hk)
\end{aligned}
$$
이므로 $s_f$가 준동형인 것은 정확히 $f$가 교차 준동형일 때이다. 갈라지는 확대의 (3)의 (i)에 의해 $\iota_1(a) = (a, e)$와 $p_2(a, h) = h$는 짧은 완전열 $1 \to A \to E \to H \to 1$을 준다. $s : H \to E$가 $p_2 \circ s = i_H$인 함수이면 $s(h)$의 둘째 성분은 $h$이므로 $s = s_f$인 함수 $f : H \to A$가 정확히 하나 있다. 따라서 갈라짐은 정확히 $f \in Z^1(H, A)$에 대한 $s_f$이고, 서로 다른 $f$에는 서로 다른 $s_f$가 대응한다. $H_f = s_f(H)$이므로 셋째 주장은 갈라지는 확대의 (2)에서 나온다. $H_0 = \{0\} \times H$이다.

**(2)** $(a, e)^{-1} = (-a, e)$이므로 $h \in H$에 대하여
$$
\begin{aligned}
&(a, e)(f(h), h)(-a, e) \\
&\quad = (a + f(h), h)(-a, e) \\
&\quad = (a + f(h) - ha,\ h)
\end{aligned}
$$
이고, 첫 성분은 $f(h) - (d^0a)(h)$이다. 이것이 등식이다.

(i)이면 $f - f' = d^0a$인 $a \in A$가 있으므로 등식에 의해 $x = (a, e)$에 대하여 (ii)가 성립한다. (ii)이면 (iii)이다. (iii)이라 하고 $x = (b, h)$, $a = b - f(h)$라 하자. $x = (a, e)(f(h), h)$이고 $(f(h), h) \in H_f$이며 $H_f$는 부분군이므로
$$
\begin{aligned}
H_{f'} &= xH_fx^{-1} \\
&= (a, e)H_f(a, e)^{-1} = H_{f - d^0a}
\end{aligned}
$$
이다. (1)에 의해 $f' = f - d^0a$이고, $[f'] = [f]$이다.

**(3)** (2)에 의해 $[f] = [f']$인 것은 정확히 $H_f$와 $H_{f'}$이 켤레일 때이다. $E$에서 켤레라는 것은 여부분군들 사이의 동치관계이므로, 이것은 정확히 두 켤레류가 같을 때이다. 따라서 함수가 잘 정해지고 단사이며, (1)에 의해 모든 여부분군이 $H_f$ 꼴이므로 전사이다. 여부분군 $H_0$이 있으므로, 여부분군이 모두 켤레인 것은 정확히 켤레류가 하나일 때, 곧 $H^1(H, A)$의 원소가 하나일 때이다.

**(4)** 여부분군과 내부 반직곱의 (1)의 (i)에 의해 $\alpha(k)(n) = knk^{-1}$은 준동형 $\alpha : K \to \operatorname{Aut}(N)$이고 $\theta(n, k) = nk$는 동형사상 $N \rtimes_\alpha K \to G$이다. G-가군의 (1)의 (ii)에 의해 $N$은 $K$-가군이고, 이 $\alpha$는 그 $K$-가군이 정하는 준동형이다. $\theta$는 $N \times \{e\}$를 $N$으로 보내므로 $N \times \{e\}$의 여부분군을 $N$의 여부분군으로 보내는 전단사를 주고, 켤레인 것을 켤레인 것으로 보내며 $\theta^{-1}$도 그렇다. $\theta(f(k), k) = f(k)k$이므로 (1)과 (2)를 $H = K$, $A = N$에 쓰면 된다.
:::

## 예시와 반례

:::example[비켜 놓은 여부분군]
$H = \{e, \sigma\}$가 원소가 둘인 군이고 $\mathbb{Z}_4$에 부호를 바꾸어 작용한다고 합시다. 교차 준동형은 $f(e) = [0]$이고 $f(\sigma) = [k]$인 네 함수입니다. 그래서 $E = \mathbb{Z}_4 \rtimes H$에서 $A_0$의 여부분군은 $\{([0], e), ([k], \sigma)\}$ 넷입니다. $d^0[a]$는 $\sigma$에서 값이 $[-2a]$이므로, $k$가 짝수인 둘이 서로 켤레이고 홀수인 둘이 서로 켤레입니다. 켤레류는 둘이고 $H^1(H, \mathbb{Z}_4)$의 원소도 둘입니다.
:::

:::example[직곱의 여부분군]
$H$와 $A$가 원소가 둘인 군이고 작용이 자명하면 $E = A \times H$는 원소가 넷인 아벨군입니다. 교차 준동형은 준동형 $H \to A$이고 둘입니다. 대응하는 여부분군은 $\{0\} \times H$와 대각선 $\{(0, e), (a, h)\}$($a \ne 0$, $h \ne e$)입니다. $E$가 아벨군이므로 두 부분군은 켤레가 아니고, $B^1(H, A) = \{0\}$인 것과 맞습니다.
:::

:::counterexample[교차 준동형이 아닌 함수의 그래프]
$H = \{e, \sigma\}$가 $\mathbb{Z}_3$에 자명하게 작용하고 $f(e) = [0]$, $f(\sigma) = [1]$이라 합시다. $H_f = \{([0], e), ([1], \sigma)\}$는 $A_0$의 왼쪽 잉여류마다 원소를 하나씩 갖지만, $([1], \sigma)^2 = ([2], e)$가 $H_f$에 속하지 않으므로 부분군이 아닙니다. $f(\sigma) + \sigma f(\sigma) = [2] \ne f(e)$이므로 $f$는 교차 준동형이 아닙니다.
:::

:::counterexample[동형이지만 켤레가 아닌 여부분군]
한 정규부분군의 여부분군은 모두 몫군과 동형이므로 서로 동형입니다. 그래도 켤레가 아닐 수 있습니다. 첫째 예의 $\{([0], e), ([0], \sigma)\}$와 $\{([0], e), ([1], \sigma)\}$가 그렇습니다. $[f] = [f']$은 두 여부분군이 동형이라는 것보다 강한 조건입니다.
:::

## 확인 질문

:::check[$H = \{e\}$이면 $A_0$의 여부분군은 몇 개인가?]
하나입니다. $f(e) = 0$이므로 교차 준동형은 $0$뿐이고, $H_0 = \{(0, e)\}$입니다. $E = A_0$이므로 여부분군이 $\{(0, e)\}$뿐이라는 것과 맞습니다.
:::

:::check[$H$와 $A$가 유한군이고 $\gcd(|H|, |A|) = 1$이면 $A_0$의 여부분군의 켤레류는 몇 개인가?]
하나입니다. [[group-order-annihilates-cohomology|유한군의 위수는 코호몰로지를 없앤다]]의 (3)의 (i)에 의해 $H^1(H, A) = \{0\}$이므로 (3)에 의해 여부분군이 모두 켤레입니다.
:::
