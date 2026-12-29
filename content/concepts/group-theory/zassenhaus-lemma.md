---
title: 자센하우스 보조정리
title_en: Zassenhaus Lemma
aliases: [나비 보조정리, 데데킨트 등식, 부분군의 모듈러 법칙, Zassenhaus' lemma, butterfly lemma, Dedekind's modular law, fourth isomorphism theorem]
kind: lemma
field: group-theory
msc: ["20E15", "20A05"]
level: undergrad
summary: "군 G의 두 부분군 A, B와 그 정규부분군 A′, B′이 있을 때, A′(A∩B)를 A′(A∩B′)로 나눈 몫군과 B′(A∩B)를 B′(A′∩B)로 나눈 몫군이 동형임을 보인다. 두 몫군은 모두 A∩B를 (A′∩B)(A∩B′)로 나눈 몫군과 동형이다."
requires: [group, internal-semidirect-product, subgroup, subgroup-examples, normal-subgroup, quotient-group, left-coset, product-of-subsets-of-a-group, group-homomorphism, homomorphism-kernel-and-image, first-isomorphism-theorem, group-isomorphism, second-isomorphism-theorem, number-groups, symmetric-group, alternating-group, lagrange-theorem, cycle-permutation, bezout-identity, least-common-multiple]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "13.4 Exercises, 연습문제 22 (p.167)"
    checked: original
    note: "출처 연습문제 22 의 (a), (b), (c)가 이 항목 (2)의 정규성 둘과 세 몫군의 동형이다. 출처는 부분군을 H, K, 그 정규부분군을 H*, K* 로 쓰고, 증명은 독자에게 맡긴다."
  - ref: kit-abstract-algebra
    loc: "Composition Series, Lemma [Zassenhaus], book/part1/composition-series.tex:197–208 (이름과 진술), 215–259 (증명)"
    checked: original
    note: "출처는 두 준동형 φ, ψ 를 정하고 제1 동형 정리를 쓴다. 이 항목의 증명도 같은 길이다. 출처는 φ 의 값을 'hc ↦ hA' 로 적었으나 잘 정의됨과 준동형을 확인하는 줄은 c 의 잉여류로 계산하고, 이 항목의 함수 f 도 둘째 인수의 잉여류를 값으로 한다. 출처는 이 보조정리를 제4 동형 정리라고도 부른다고 적는다."
  - ref: vendramin-blurbs
    loc: "The Schur–Zassenhaus theorem 의 The Frattini subgroup 절, Lemma [Dedekind] (lem:Dedekind), schur_zassenhaus.tex:129–143"
    checked: original
    note: "출처의 보조정리는 H ⊆ L 이면 HK ∩ L = H(K ∩ L) 이라는 것으로 (1)과 같고, 증명도 같은 계산이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이라 하자. 부분군은 [[subgroup|부분군]], 정규부분군은 [[normal-subgroup|정규부분군]], 몫군은 [[quotient-group|몫군]], 동형 $\cong$은 [[group-isomorphism|군의 동형]]의 것이고, $XY = \{xy : x \in X,\ y \in Y\}$는 [[product-of-subsets-of-a-group|부분집합의 곱]]의 것이다.

1. (데데킨트 등식) $A$, $B$, $C$가 $G$의 부분군이고 $A \subseteq C$이면
   $$A(B \cap C) = AB \cap C$$
   이다. 이 등식은 $AB$가 부분군이 아니어도 성립한다.
2. (자센하우스 보조정리) $A$와 $B$가 $G$의 부분군이고, $A'$이 군 $A$의 정규부분군, $B'$이 군 $B$의 정규부분군이라 하자.
   - (i) $(A' \cap B)(A \cap B')$은 군 $A \cap B$의 정규부분군이다.
   - (ii) $A'(A \cap B)$는 $G$의 부분군이고, $A'(A \cap B')$은 군 $A'(A \cap B)$의 정규부분군이다.
   - (iii) $B'(A \cap B)$는 $G$의 부분군이고, $B'(A' \cap B)$는 군 $B'(A \cap B)$의 정규부분군이다.
   - (iv) 세 몫군
     $$
     \begin{gathered}
     A'(A \cap B)\,/\,A'(A \cap B'), \\
     B'(A \cap B)\,/\,B'(A' \cap B), \\
     (A \cap B)\,/\,(A' \cap B)(A \cap B')
     \end{gathered}
     $$
     은 서로 동형이다.
:::

:::english
Let $G$ be a group with identity $e$. Subgroups, normal subgroups, quotient groups and isomorphism $\cong$ are as in the corresponding entries, and $XY = \{xy : x \in X,\ y \in Y\}$ is the product of subsets.

1. (Dedekind's identity) If $A$, $B$, $C$ are subgroups of $G$ and $A \subseteq C$, then $A(B \cap C) = AB \cap C$. This holds even when $AB$ is not a subgroup.
2. (Zassenhaus lemma) Let $A$ and $B$ be subgroups of $G$, let $A'$ be a normal subgroup of the group $A$, and let $B'$ be a normal subgroup of the group $B$.
   - (i) $(A' \cap B)(A \cap B')$ is a normal subgroup of the group $A \cap B$.
   - (ii) $A'(A \cap B)$ is a subgroup of $G$, and $A'(A \cap B')$ is a normal subgroup of the group $A'(A \cap B)$.
   - (iii) $B'(A \cap B)$ is a subgroup of $G$, and $B'(A' \cap B)$ is a normal subgroup of the group $B'(A \cap B)$.
   - (iv) The three quotient groups $A'(A \cap B)/A'(A \cap B')$, $B'(A \cap B)/B'(A' \cap B)$ and $(A \cap B)/(A' \cap B)(A \cap B')$ are isomorphic to one another.
:::

## 직관

$A/A'$과 $B/B'$은 $G$ 안의 서로 다른 두 자리에 놓인 층입니다. $B$를 $A/A'$ 층에 비추어 봅니다. $A'(A \cap B)$는 $A/A'$ 층에서 $B$의 원소로 닿을 수 있는 만큼이고, $A'(A \cap B')$은 $B'$의 원소만으로 닿는 만큼입니다. 둘의 차이는 $A/A'$ 층에서 $B$에는 보이지만 $B'$에는 보이지 않는 몫입니다. 거꾸로 $A$를 $B/B'$ 층에 비추어도 몫이 하나 나옵니다. 보조정리는 이 두 몫이 같은 군이라고 말합니다.

까닭은 두 몫이 모두 $A \cap B$에서 온다는 데 있습니다. $A'(A \cap B)$의 원소 $ad$에서 $A'$ 쪽 인수 $a$를 잊고 $d$만 봅니다. $ad$를 적는 방법은 여럿이지만, 두 방법에서 $d$는 $A' \cap B$의 원소만큼만 달라집니다. 그래서 $A' \cap B$까지 함께 나누면 $d$의 잉여류가 하나로 정해집니다. 나누는 부분군 $(A' \cap B)(A \cap B')$은 $A$와 $B$의 역할을 바꾸어도 그대로이므로, 반대쪽에서 출발해도 같은 몫군에 닿습니다.

$A'$이 $A$에서 정규라는 가정은 $A'(A \cap B)$가 부분군이 되는 것과, $d$만 보는 함수가 곱을 지키는 것에 쓰입니다. $B'$이 $B$에서 정규라는 가정은 반대쪽에서 같은 일을 합니다. 나누는 부분군 $(A' \cap B)(A \cap B')$이 $A \cap B$의 정규부분군이 되는 데에는 두 가정이 모두 쓰입니다.

## 증명

:::idea
$D = A \cap B$, $E = (A' \cap B)(A \cap B')$으로 두고, $ad$($a \in A'$, $d \in D$)를 $dE$로 보내는 함수 $A'D \to D/E$를 만든다. 이 함수가 잘 정의된 전사 준동형이고 핵이 $A'(A \cap B')$이면 [[first-isomorphism-theorem|제1 동형 정리]]가 한쪽 동형을 준다. $A$와 $B$를 바꾸면 다른 쪽이 나온다.
:::

:::hint
(1)에서 $x = ab \in C$이고 $a \in A \subseteq C$이면 $b$는 어디에 속합니까?
:::

:::hint
$ad = a_1 d_1$($a, a_1 \in A'$, $d, d_1 \in D$)이면 $d_1 d^{-1} = a_1^{-1} a$입니다. 왼쪽과 오른쪽이 각각 어느 부분군에 속하는지 보십시오.
:::

:::hint
$(ad)(a_1 d_1) = \bigl(a \cdot d a_1 d^{-1}\bigr)(d d_1)$입니다.
:::

:::proof
**(1)** [[internal-semidirect-product|여부분군과 내부 반직곱]]의 (7)이다.

**(2)** $D = A \cap B$로 두자. [[subgroup-examples|부분군의 예와 교집합]]의 (4)와 [[subgroup|부분군]]의 (6)에 의해 $D$는 $G$의 부분군이고 군 $A$와 군 $B$의 부분군이다.

*(i).* $A' \subseteq A$이므로 $A' \cap B = A' \cap D$이고, $B' \subseteq B$이므로 $A \cap B' = B' \cap D$이다. [[normal-subgroup|정규부분군]]의 (6)을 군 $A$의 정규부분군 $A'$과 부분군 $D$에, 군 $B$의 정규부분군 $B'$과 부분군 $D$에 쓰면 두 교집합은 모두 군 $D$의 정규부분군이다. 군 $D$에서 [[product-of-subsets-of-a-group|부분집합의 곱]]의 (6)을 쓰면
$$
\begin{aligned}
E &= (A' \cap B)(A \cap B') \\
&= (A \cap B')(A' \cap B)
\end{aligned}
$$
이고 $E$는 군 $D$의 정규부분군이다.

*(ii).* $A'$은 군 $A$의 정규부분군이고 $D$는 군 $A$의 부분군이므로, 군 $A$에서 부분집합의 곱의 (6)을 쓰면 $A'D$는 군 $A$의 부분군이고 따라서 $G$의 부분군이다.

함수 $f : A'D \to D/E$를 정한다. $x \in A'D$이면 $x = ad$인 $a \in A'$, $d \in D$가 있다. $x = a_1 d_1$($a_1 \in A'$, $d_1 \in D$)이기도 하면 $d_1 d^{-1} = a_1^{-1}a$이고, 이 원소는 $D$에도 $A'$에도 속하므로 $A' \cap D = A' \cap B \subseteq E$에 속한다. $E$는 $D$의 정규부분군이므로 $d_1 E = E d_1$, $dE = Ed$이고, $d_1 \in Ed$이므로 $d_1 E = dE$이다. 따라서 $f(ad) = dE$로 정할 수 있다.

*$f$는 준동형이다.* $x = ad$, $y = a_1 d_1$($a, a_1 \in A'$, $d, d_1 \in D$)이라 하자.
$$xy = a\,(d a_1 d^{-1})\,(d d_1)$$
이고, $d \in A$이며 $A'$은 군 $A$의 정규부분군이므로 $d a_1 d^{-1} \in A'$이다. 따라서 $a\,(d a_1 d^{-1}) \in A'$, $dd_1 \in D$이고 $f(xy) = (dd_1)E = (dE)(d_1 E) = f(x)f(y)$이다.

*$f$는 전사이다.* $d \in D$이면 $f(ed) = dE$이다.

*$f$의 핵.* $f(ad) = E$인 것은 정확히 $d \in E$일 때이다. 따라서 $\operatorname{Ker} f = A'E$이다. 여기서 $a \in A'$, $d \in E$이면 $ad \in A'D$이고 $f(ad) = E$이다. $A'(A' \cap B) = A'$이다. 왼쪽은 $A'A' = A'$에 포함되고, $e \in A' \cap B$이므로 $A'$을 포함한다. 그러므로 부분집합의 곱의 (1)에 의해
$$
\begin{aligned}
A'E &= A'(A' \cap B)(A \cap B') \\
&= A'(A \cap B')
\end{aligned}
$$
이다.

핵은 정규부분군이므로(정규부분군의 (4)) $A'(A \cap B')$은 군 $A'(A \cap B)$의 정규부분군이다. 또 제1 동형 정리의 (3)에 의해
$$A'(A \cap B)\,/\,A'(A \cap B') \cong D/E$$
이다.

*(iii)과 (iv).* $A$와 $B$, $A'$과 $B'$의 역할을 바꾸어 (ii)의 논법을 쓴다. $D = B \cap A$는 그대로이고, $E$의 자리에는 $(B' \cap A)(B \cap A')$이 오는데 (i)의 등식에 의해 이것도 $E$이다. 따라서 $B'(A \cap B)$는 $G$의 부분군이고, $B'(A' \cap B)$는 그 정규부분군이며
$$B'(A \cap B)\,/\,B'(A' \cap B) \cong D/E$$
이다. [[group-isomorphism|군의 동형]]의 (2)에 의해 세 몫군은 서로 동형이다.
:::

## 예시와 반례

:::example[정수의 덧셈군의 네 부분군]
$(\mathbb{Z}, +)$에서 $A = 2\mathbb{Z}$, $A' = 8\mathbb{Z}$, $B = 3\mathbb{Z}$, $B' = 12\mathbb{Z}$로 둡니다. 아벨군이므로 정규성은 저절로 성립하고, 곱 $XY$는 합 $X + Y$로 읽습니다. 자연수 $a$, $b$에 대하여 $a\mathbb{Z} + b\mathbb{Z}$는 [[bezout-identity|베주 항등식]]에 의해 $\gcd(a, b)$의 배수 전체이고, $a\mathbb{Z} \cap b\mathbb{Z}$는 $a$와 $b$의 공배수 전체, 곧 [[least-common-multiple|최소공배수]]의 배수 전체이므로
$$
\begin{aligned}
A \cap B &= 6\mathbb{Z}, \\
A \cap B' &= 12\mathbb{Z}, \\
A' \cap B &= 24\mathbb{Z}
\end{aligned}
$$
입니다. 세 몫군은
$$
\begin{aligned}
&(8\mathbb{Z} + 6\mathbb{Z})/(8\mathbb{Z} + 12\mathbb{Z}) \\
&\qquad = 2\mathbb{Z}/4\mathbb{Z}, \\
&(12\mathbb{Z} + 6\mathbb{Z})/(12\mathbb{Z} + 24\mathbb{Z}) \\
&\qquad = 6\mathbb{Z}/12\mathbb{Z}, \\
&6\mathbb{Z}/(24\mathbb{Z} + 12\mathbb{Z}) \\
&\qquad = 6\mathbb{Z}/12\mathbb{Z}
\end{aligned}
$$
입니다. 모두 원소가 $2$개인 군입니다. 첫째 몫군과 둘째 몫군은 서로 다른 집합이지만 동형입니다.
:::

:::counterexample[A가 C에 들어 있지 않으면 깨지는 데데킨트 등식]
$(\mathbb{Z}, +)$에서 $A = 2\mathbb{Z}$, $B = 3\mathbb{Z}$, $C = 5\mathbb{Z}$이면 $A \subseteq C$가 아닙니다. $A + (B \cap C) = 2\mathbb{Z} + 15\mathbb{Z} = \mathbb{Z}$인데 $(A + B) \cap C = \mathbb{Z} \cap 5\mathbb{Z} = 5\mathbb{Z}$이므로 두 집합은 다릅니다.
:::

:::counterexample[A′이 A의 정규부분군이 아니면 부분군이 아닐 수 있는 곱]
$G = A = S_3$, $A' = \{i, (1\ 2)\}$, $B = \{i, (1\ 3)\}$으로 둡니다. $i$는 항등치환입니다. $A'$은 $S_3$의 부분군이지만 정규부분군이 아닙니다. $A \cap B = B$이고
$$
\begin{aligned}
A'(A \cap B) = \{&i,\ (1\ 2),\ (1\ 3), \\
&(1\ 2)(1\ 3)\}
\end{aligned}
$$
입니다. $(1\ 2)(1\ 3)$은 $1$을 $3$으로, $3$을 $2$로, $2$를 $1$로 보내므로 $(1\ 3\ 2)$이고, 이 집합의 원소는 $4$개입니다. $4$는 $|S_3| = 6$을 나누지 않으므로 [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 이 집합은 부분군이 아닙니다. 그러면 몫군을 말할 수 없습니다.
:::

## 확인 질문

:::check[$G$의 부분군 $H$와 정규부분군 $N$에 대하여 $A = H$, $A' = \{e\}$, $B = G$, $B' = N$으로 두면 (2)는 무엇이 되는가?]
$A \cap B = H$, $A \cap B' = H \cap N$, $A' \cap B = \{e\}$입니다. 첫째 몫군은 $H/(H \cap N)$이고 둘째 몫군은 $NH/N$입니다. 부분집합의 곱의 (6)에 의해 $NH = HN$이므로 (iv)는 [[second-isomorphism-theorem|제2 동형 정리]]의 동형 $H/(H \cap N) \cong HN/N$입니다.
:::

:::check[$A' = A$이면 (iv)의 세 몫군은 어떤 군인가?]
원소가 하나인 군입니다. $A'(A \cap B) = A$이고 $A'(A \cap B') = A$이므로 첫째 몫군은 $A/A$입니다. 나머지 둘도 이것과 동형입니다. 직접 보아도 $(A' \cap B)(A \cap B') \supseteq A \cap B$이므로 셋째 몫군은 $(A \cap B)/(A \cap B)$입니다.
:::
