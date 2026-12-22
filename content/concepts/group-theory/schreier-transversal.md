---
title: 슈라이어 대표계
title_en: Schreier Transversals
aliases: [왼쪽 대표계, 잉여류의 대표계, Schreier transversal, left transversal, coset representatives]
kind: definition
field: group-theory
msc: ["20E05"]
level: undergrad
summary: 부분군의 왼쪽 잉여류마다 원소를 하나씩 갖는 집합을 왼쪽 대표계라 하고, 자유군에서 뒷부분을 떼어 내도 그 안에 남는 왼쪽 대표계를 슈라이어 대표계라 한다. 글자를 정렬할 수 있거나 부분군의 지표가 유한하면 슈라이어 대표계가 있음을 증명한다.
requires: [set, subset, set-operations, cartesian-product, injective-surjective-bijective, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, subset-of-finite-set, image-of-finite-set, countably-infinite-set, well-ordering-principle, mathematical-induction, partial-order, well-ordered-set, well-orders-of-products-and-sums, finite-preimages-lemma, group, group-basic-properties, subgroup, left-coset, lagrange-theorem, string-of-symbols, word-and-reduced-word, free-group]
sources:
  - ref: ribes-steinberg-wreath-products
    loc: "3.1절 Schreier Transversals, p. 7; Lemma 3.1.1 과 그 증명, p. 7"
    checked: original
    note: "출처의 슈라이어 대표계는 오른쪽 잉여류의 대표계이고 앞부분에 닫혀 있다. 이 항목은 왼쪽 잉여류와 뒷부분을 쓰며, 두 정의는 역원을 취해 서로 옮겨진다((2)의 (iii)). 출처는 'The existence of Schreier transversals is a standard exercise in Zorn’s Lemma.' 라 적고 Lemma 3.1.1 에서 초른 보조정리로 존재를 증명한다. (4)의 증명은 그 논법에서 극대 원소를 원소의 개수가 가장 많은 것으로 바꾼 것이고, 그래서 지표가 유한한 부분군만 다룬다. (3)은 글자의 정렬 순서에서 대표계를 정하므로 초른 보조정리를 쓰지 않는다."
  - ref: kapovich-myasnikov-stallings-foldings
    loc: "Definition 6.5 와 Lemma 6.6, p. 14; Proposition 6.7, p. 15; Historical Note 6.9, p. 15–16"
    checked: original
    note: "출처는 밑점까지의 길이가 가장 짧은 경로로 된 생성나무로 자유 기저를 만든다. 그런 나무가 있다는 것이 Lemma 6.6 이고, 증명은 나무를 귀납으로 만든다. 낱말로 옮기면 잉여류마다 길이가 가장 짧은 대표를 뽑는 것이고, (3)의 대표계도 길이가 가장 짧은 대표로 되어 있다. Historical Note 6.9 는 닐센의 논법이 'a particular choice of well-ordering on F(X)' 를 쓴다고 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
왼쪽 잉여류 $gH$, 오른쪽 잉여류 $Hg$와 $G/H$는 [[left-coset|잉여류]]의 것이고, 지표 $[G : H]$는 [[lagrange-theorem|라그랑주 정리]]의 것이다. 글자, 낱말, 줄인 낱말, 뒷부분, $S^{\pm}$, $\operatorname{inv}$는 [[word-and-reduced-word|낱말과 줄인 낱말]]의 것이고, $\varepsilon$, $\operatorname{len}$, $\langle a \rangle$, $\frown$, 앞부분은 [[string-of-symbols|기호열]]의 것이며, $F(S)$는 [[free-group|자유군]]의 것이다. $S$는 집합이고 공집합이어도 된다.

**왼쪽 대표계.** $G$가 군이고 $H$가 $G$의 부분군이라 하자. $T \subseteq G$가 $H$의 **왼쪽 대표계**(left transversal)인 것은 정확히 $H$의 왼쪽 잉여류마다 $T$의 원소가 정확히 하나씩 있을 때이다. 이때 $g \in G$에 대하여 $T \cap gH$의 하나뿐인 원소를 $\operatorname{rep}_T(g)$로 쓰고 $g$의 **대표**라 한다.

**슈라이어 대표계.** $H$가 $F(S)$의 부분군이라 하자. $T \subseteq F(S)$가 $H$의 **슈라이어 대표계**(Schreier transversal)인 것은 정확히 다음 두 조건이 모두 성립할 때이다.

- (가) $T$는 $H$의 왼쪽 대표계이다.
- (나) $t \in T$이고 $v$가 $t$의 뒷부분이면 $v \in T$이다.

줄인 낱말의 뒷부분은 줄인 낱말이므로 (나)의 $v$는 $F(S)$의 원소이다. (나)를 만족하는 $F(S)$의 부분집합을 **뒷부분에 닫혀 있다**(suffix-closed)고 한다.

다음이 성립한다.

1. (왼쪽 대표계) $G$가 군이고 $T$가 부분군 $H$의 왼쪽 대표계라 하자. $g, g' \in G$이다.
   - (i) $\operatorname{rep}_T(g)^{-1}g \in H$이다. $\operatorname{rep}_T(g) = \operatorname{rep}_T(g')$인 것은 정확히 $gH = g'H$일 때이다. 특히 $h \in H$이면 $\operatorname{rep}_T(gh) = \operatorname{rep}_T(g)$이다.
   - (ii) $\operatorname{rep}_T(g) = g$인 것은 정확히 $g \in T$일 때이다.
   - (iii) $\operatorname{rep}_T(g\operatorname{rep}_T(g')) = \operatorname{rep}_T(gg')$이다.
   - (iv) $t$를 $tH$로 보내는 함수 $T \to G/H$는 전단사이다. 따라서 $T$가 유한집합인 것은 정확히 $H$의 지표가 유한할 때이고, 이때 $|T| = [G : H]$이다.
   - (v) $\{t^{-1} : t \in T\}$는 $H$의 오른쪽 잉여류마다 원소를 정확히 하나씩 갖는다.
   - (vi) $H$의 지표가 유한하면 $H$의 왼쪽 대표계가 있다.
2. (뒷부분에 닫힌 집합) $T \subseteq F(S)$라 하자.
   - (i) $T$가 뒷부분에 닫혀 있는 것은 정확히, $\varepsilon$이 아닌 모든 $t \in T$에 대하여 $t = \langle a \rangle \frown t_1$($a$는 글자)로 쓸 때 $t_1 \in T$일 때이다.
   - (ii) $T$가 공집합이 아니고 뒷부분에 닫혀 있으면 $\varepsilon \in T$이다. 특히 슈라이어 대표계는 $\varepsilon$을 원소로 갖는다.
   - (iii) $T$가 $H$의 슈라이어 대표계이면 $\{t^{-1} : t \in T\}$는 $H$의 오른쪽 잉여류마다 원소를 정확히 하나씩 갖고, 그 원소의 앞부분을 모두 원소로 갖는다.
3. (글자를 정렬할 수 있을 때) 정렬 순서와 "정렬할 수 있다"는 [[well-ordered-set|정렬집합]]의 것이고, 가산집합은 [[countably-infinite-set|가산 무한 집합]]의 것이다. $\preceq$가 $S^{\pm}$ 위의 정렬 순서이고 $\prec$가 그 엄격한 부분이라 하자. $S$ 위의 낱말 $u$, $v$에 대하여 $u \prec_{\ell} v$라는 것을, $\operatorname{len}(u) < \operatorname{len}(v)$이거나, $\operatorname{len}(u) = \operatorname{len}(v)$이고 $u \ne v$이며 $u(i) \ne v(i)$인 가장 작은 $i$에서 $u(i) \prec v(i)$인 것으로 정한다.
   - (i) 낱말의 집합 $E$가 공집합이 아니면, $m$이 아닌 모든 $v \in E$에서 $m \prec_{\ell} v$인 $m \in E$가 정확히 하나 있다. 이 $m$을 $E$의 **가장 앞선 낱말**이라 한다.
   - (ii) $H$가 $F(S)$의 부분군이면, $H$의 왼쪽 잉여류마다 가장 앞선 낱말을 모은 집합은 $H$의 슈라이어 대표계이다.
   - (iii) $S$를 정렬할 수 있으면, 특히 $S$가 가산집합이면, $S^{\pm}$ 위의 정렬 순서가 있다. 따라서 이때 $F(S)$의 모든 부분군은 슈라이어 대표계를 갖는다.
4. (지표가 유한할 때) $S$가 어떤 집합이든, $F(S)$의 지표가 유한한 부분군은 슈라이어 대표계를 갖는다.
5. (두 극단) $F(S)$의 부분군 $F(S)$의 슈라이어 대표계는 $\{\varepsilon\}$ 하나뿐이고, 부분군 $\{\varepsilon\}$의 슈라이어 대표계는 $F(S)$ 하나뿐이다.
:::

:::english
Cosets, $G/H$ and the index are as in the entries on cosets and on Lagrange's theorem. Letters, words, reduced words, suffixes and $S^{\pm}$ are as in the entry on words and reduced words, and $F(S)$ is the free group on a set $S$, which may be empty.

Let $H$ be a subgroup of a group $G$. A subset $T \subseteq G$ is a left transversal of $H$ if every left coset of $H$ contains exactly one element of $T$. For $g \in G$ the unique element of $T \cap gH$ is denoted by $\operatorname{rep}_T(g)$ and called the representative of $g$.

Let $H$ be a subgroup of $F(S)$. A subset $T \subseteq F(S)$ is a Schreier transversal of $H$ if (a) $T$ is a left transversal of $H$ and (b) every suffix of every $t \in T$ lies in $T$. A subset of $F(S)$ satisfying (b) is called suffix-closed.

(1) Let $T$ be a left transversal of a subgroup $H$ of a group $G$, and let $g, g' \in G$. (i) $\operatorname{rep}_T(g)^{-1}g \in H$, and $\operatorname{rep}_T(g) = \operatorname{rep}_T(g')$ if and only if $gH = g'H$; in particular $\operatorname{rep}_T(gh) = \operatorname{rep}_T(g)$ for $h \in H$. (ii) $\operatorname{rep}_T(g) = g$ if and only if $g \in T$. (iii) $\operatorname{rep}_T(g\operatorname{rep}_T(g')) = \operatorname{rep}_T(gg')$. (iv) The map $T \to G/H$, $t$ to $tH$, is a bijection. Hence $T$ is finite if and only if $H$ has finite index, and then $|T| = [G : H]$. (v) The set $\{t^{-1} : t \in T\}$ contains exactly one element of each right coset of $H$. (vi) If $H$ has finite index, then $H$ has a left transversal.

(2) Let $T \subseteq F(S)$. (i) $T$ is suffix-closed if and only if $t_1 \in T$ whenever $\varepsilon \ne t \in T$ and $t = \langle a \rangle \frown t_1$ with a letter $a$. (ii) If $T$ is nonempty and suffix-closed, then $\varepsilon \in T$. In particular every Schreier transversal contains $\varepsilon$. (iii) If $T$ is a Schreier transversal of $H$, then $\{t^{-1} : t \in T\}$ contains exactly one element of each right coset of $H$ and contains all prefixes of its elements.

(3) Let $\preceq$ be a well-order on $S^{\pm}$ with strict part $\prec$. For words $u$, $v$ on $S$, write $u \prec_{\ell} v$ if $\operatorname{len}(u) < \operatorname{len}(v)$, or if $\operatorname{len}(u) = \operatorname{len}(v)$, $u \ne v$, and $u(i) \prec v(i)$ for the least $i$ with $u(i) \ne v(i)$. (i) Every nonempty set $E$ of words has exactly one element $m$ such that $m \prec_{\ell} v$ for all $v \in E$ other than $m$; it is called the first word of $E$. (ii) For a subgroup $H$ of $F(S)$, the set of the first words of the left cosets of $H$ is a Schreier transversal of $H$. (iii) If $S$ can be well-ordered, in particular if $S$ is countable, then $S^{\pm}$ has a well-order. Hence in this case every subgroup of $F(S)$ has a Schreier transversal.

(4) For an arbitrary set $S$, every subgroup of finite index in $F(S)$ has a Schreier transversal.

(5) The only Schreier transversal of the subgroup $F(S)$ of $F(S)$ is $\{\varepsilon\}$, and the only Schreier transversal of the subgroup $\{\varepsilon\}$ is $F(S)$.
:::

## 직관

왼쪽 잉여류 $gH$를 도시로, 글자 $a$를 왼쪽에 곱하는 것을 도시 사이의 길로 생각해 봅시다. $gH$에서 $a$번 길을 따라가면 $agH$에 닿습니다. 낱말 $t = a_n \cdots a_1$은 $H$에서 출발해 $a_1$, $a_2$, …의 차례로 길을 따라가 $tH$에 이르는 여행 안내이고, $t$의 뒷부분은 그 여행을 도중에서 멈춘 것입니다. 왼쪽에 곱하므로 먼저 지나는 길이 낱말의 오른쪽 끝에 적힙니다.

왼쪽 대표계를 정하는 것은 도시마다 가는 길을 하나씩 정해 두는 것입니다. 슈라이어 대표계는 여기에 한 가지를 더 요구합니다. 어떤 도시로 가는 정해진 길이 다른 도시를 지난다면, 그 도시까지의 부분도 그 도시로 가는 정해진 길이어야 합니다. 그러면 정해진 길들은 $H$에서 갈라져 나가는 나무 모양이 됩니다.

(3)은 가장 짧은 길을 고르고, 길이가 같으면 사전에서 앞에 오는 것을 고르는 방법입니다. 가장 좋은 길의 앞 구간도 가장 좋은 길이어서 (나)가 저절로 성립합니다. 여기서 "사전에서 앞에 온다"는 말을 하려면 글자의 순서가 필요합니다. (4)는 순서 없이, 나무를 가지가 더 붙지 않을 때까지 키웁니다. 도시가 유한 개이므로 언젠가 끝납니다.

## 성질의 증명

:::proof
**(1)** $G/H$는 $G$의 분할이고 $g \in gH$이다(잉여류의 (2), (4)). $r = \operatorname{rep}_T(g)$로 두면 $r \in gH$이므로 잉여류의 (3)에 의해 $rH = gH$이고 $r^{-1}g \in H$이다.

(i) $gH = g'H$이면 $T \cap gH = T \cap g'H$이므로 대표가 같다. 대표가 같으면 $gH = \operatorname{rep}_T(g)H = \operatorname{rep}_T(g')H = g'H$이다. $h \in H$이면 $gh \in gH$이므로 $ghH = gH$이다. (ii) $g \in T$이면 $g \in T \cap gH$이므로 $g = \operatorname{rep}_T(g)$이다. 거꾸로 $\operatorname{rep}_T(g) \in T$이다. (iii) $r' = \operatorname{rep}_T(g')$이라 하면 $r'^{-1}g' \in H$이고 $(gr')^{-1}(gg') = r'^{-1}g'$이므로 $gr'H = gg'H$이다. (i)에 의해 두 대표가 같다.

(iv) 왼쪽 잉여류 $C = gH$에 대하여 $tH = C$인 $t \in T$는 $T \cap C$의 원소와 같으므로 정확히 하나이다. 나머지는 지표의 정의이다. (v) $t \in T$와 $g \in G$에 대하여 $t^{-1} \in Hg$인 것은 $Ht^{-1} = Hg$인 것과 같고, 잉여류의 (7)에 의해 이것은 $tH = g^{-1}H$인 것과 같다. 그런 $t$는 정확히 하나이다. (vi) $G/H$가 유한집합이고 모든 $C \in G/H$에 $x \in C$인 $x \in G$가 있으므로, [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (2)에 의해 모든 $C$에서 $\xi(C) \in C$인 함수 $\xi : G/H \to G$가 있다. 서로 다른 왼쪽 잉여류는 서로소이므로 $\{\xi(C) : C \in G/H\}$는 왼쪽 잉여류마다 원소를 정확히 하나씩 갖는다.

**(2)** (i) 먼저 $t = \langle a \rangle \frown t_1$의 뒷부분은 $t$이거나 $t_1$의 뒷부분임을 보인다. $t = u \frown v$라 하자. $u = \varepsilon$이면 $v = t$이다. $u \ne \varepsilon$이면 $u = \langle b \rangle \frown u_1$로 쓸 수 있고, $t = \langle b \rangle \frown (u_1 \frown v)$이므로 기호열의 (4)의 (ii)에 의해 $b = a$, $t_1 = u_1 \frown v$이다. 곧 $v$는 $t_1$의 뒷부분이다.

$T$가 뒷부분에 닫혀 있으면 $t_1$은 $t$의 뒷부분이므로 $t_1 \in T$이다. 거꾸로 둘째 조건을 가정하고, $T$의 원소의 뒷부분이 $T$에 속한다는 것을 길이에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $\varepsilon$의 뒷부분은 $\varepsilon$뿐이다. 길이가 $n + 1$인 $t \in T$를 $\langle a \rangle \frown t_1$로 쓰면 $t_1 \in T$이고 길이가 $n$이다. $t$의 뒷부분은 $t$이거나 $t_1$의 뒷부분이므로 귀납 가정에 의해 $T$에 속한다. (ii) $\varepsilon$은 모든 낱말의 뒷부분이다. $F(S)/H$는 공집합이 아니므로 왼쪽 대표계도 공집합이 아니다.

(iii) 앞의 조건은 (1)의 (v)이다. 자유군의 (1)에 의해 $t^{-1} = \operatorname{inv}(t)$이다. $\operatorname{inv}(t) = u \frown v$이면 낱말과 줄인 낱말의 (1)의 (iv)에 의해 $t = \operatorname{inv}(v) \frown \operatorname{inv}(u)$이므로 $\operatorname{inv}(u) \in T$이고, 따라서 $u = \operatorname{inv}(u)^{-1}$은 $\{t^{-1} : t \in T\}$에 속한다.

**(3)** (i) 서로 다른 두 낱말 $u$, $v$는 길이가 다르거나, 길이가 같고 값이 다른 자리가 있다. $\preceq$가 전순서이므로 $u \prec_{\ell} v$와 $v \prec_{\ell} u$ 가운데 정확히 하나가 성립한다. 따라서 그런 $m$은 많아야 하나이고, $v \prec_{\ell} m$인 $v \in E$가 없는 $m \in E$가 있음을 보이면 된다.

또 글자 $a$와 낱말 $u$, $v$에 대하여
$$
\begin{aligned}
&u \prec_{\ell} v \text{이면} \\
&\quad \langle a \rangle \frown u \prec_{\ell} \langle a \rangle \frown v
\end{aligned}
\qquad (\ast)
$$
이고 거꾸로도 성립한다. 양쪽의 길이가 똑같이 $1$ 늘고, 길이가 같을 때 값이 다른 가장 작은 자리도 $1$ 늘 뿐이기 때문이다.

$E$에 속하는 낱말의 길이 가운데 가장 작은 것을 $n$이라 하면, 길이가 $n$보다 큰 $E$의 원소는 길이가 $n$인 원소보다 $\prec_{\ell}$로 앞서지 못한다. 그래서 $E$의 모든 낱말의 길이가 $n$이라고 해도 된다. $n$에 대한 귀납법을 쓴다. $n = 0$이면 $E = \{\varepsilon\}$이다. $n$에서 성립한다고 하고 $E$의 모든 낱말의 길이가 $n + 1$이라 하자. $a$를 $\{w(1) : w \in E\}$의 최소 원소라 하고 $E' = \{u : \langle a \rangle \frown u \in E\}$로 두자. $E'$은 공집합이 아니고 그 원소의 길이는 모두 $n$이므로, 귀납 가정에 의해 앞서는 원소가 없는 $m' \in E'$이 있다. $m = \langle a \rangle \frown m'$으로 두자. $v \in E$이고 $v \prec_{\ell} m$이라 하자. $v(1) \ne a$이면 $v(1) \prec a$인데 이것은 $a$가 최소라는 것에 어긋난다. $v(1) = a$이면 $v = \langle a \rangle \frown v'$이고 $v' \in E'$이며, $(\ast)$에 의해 $v' \prec_{\ell} m'$이 되어 $m'$에 관한 조건에 어긋난다. 따라서 그런 $v$는 없다.

(ii) $T$를 그 집합이라 하자. 왼쪽 잉여류마다 가장 앞선 낱말이 하나씩 있고 서로 다른 왼쪽 잉여류는 서로소이므로 (가)가 성립한다. (나)는 (2)의 (i)의 조건으로 확인한다. $t \in T$, $t = \langle a \rangle \frown t_1$이고, $u$를 $t_1H$의 가장 앞선 낱말이라 하자. $u \ne t_1$이라고 가정하면 $u \prec_{\ell} t_1$이다. 글자 $a$를 길이가 $1$인 $F(S)$의 원소 $\langle a \rangle$로 보고 $w = \langle a \rangle \cdot u$로 두자. $t = \langle a \rangle \cdot t_1$이고 $uH = t_1H$이므로 $wH = tH$이다. 자유군의 (5)의 (ii)에 의해
$$
\begin{aligned}
\operatorname{len}(w) &\le 1 + \operatorname{len}(u) \\
&\le 1 + \operatorname{len}(t_1) = \operatorname{len}(t)
\end{aligned}
$$
이다. $\operatorname{len}(w) < \operatorname{len}(t)$이면 $w \prec_{\ell} t$이다. $\operatorname{len}(w) = \operatorname{len}(t)$이면 두 부등호가 모두 등호이므로 $w = \langle a \rangle \frown u$이고, $(\ast)$에 의해 $w \prec_{\ell} \langle a \rangle \frown t_1 = t$이다. 어느 쪽이든 $t$가 $tH$의 가장 앞선 낱말이라는 것에 어긋난다. 따라서 $t_1 = u \in T$이다.

(iii) $S$ 위의 정렬 순서가 있다고 하자. $\{1, -1\}$은 유한집합이므로 정수의 순서는 그 위의 정렬 순서이고(정렬집합의 (7)의 (iii)), [[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (1)에 의해 $S^{\pm} = S \times \{1, -1\}$ 위의 사전식 순서는 정렬 순서이다. $S$가 가산집합이면 $S$에서 $\mathbb{N}$으로의 단사가 있으므로 정렬집합의 (7)의 (i)과 (5)의 (ii)에 의해 $S$를 정렬할 수 있다. 마지막 문장은 (ii)이다.

**(4)** $H$가 $F(S)$의 부분군이고 $m = [F(S) : H]$라 하자. $F(S)$의 유한 부분집합 가운데 뒷부분에 닫혀 있고 $H$의 왼쪽 잉여류마다 원소를 많아야 하나 갖는 것을 이 증명에서 "가지"라 부르자. 가지 $U$에서 $t$를 $tH$로 보내는 함수 $U \to F(S)/H$는 단사이므로 [[image-of-finite-set|유한집합의 상]]의 (2)와 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $|U| \le m$이다. $\{\varepsilon\}$은 가지이므로, [[well-ordering-principle|정렬 원리]]의 4에 의해 가지의 원소의 개수 가운데 최댓값이 있고, 그 값을 갖는 가지 $T$가 있다. $|T| \ge 1$이므로 (2)의 (ii)에 의해 $\varepsilon \in T$이다.

$T$와 만나지 않는 왼쪽 잉여류가 있다고 가정하자. 그런 왼쪽 잉여류에 속하는 낱말 가운데 길이가 가장 짧은 것을 하나 잡아 $w$라 하자. $\varepsilon \in T$이므로 $w \ne \varepsilon$이고 $w = \langle a \rangle \frown u$로 쓸 수 있다. $u$는 $w$보다 짧으므로 $uH$는 $T$와 만난다. $t \in T \cap uH$라 하면 $F(S)$에서
$$
wH = \langle a \rangle uH = \langle a \rangle tH
$$
이다. $t$가 글자 $\operatorname{inv}(a)$로 시작하는지에 따라 나눈다.

- $t = \langle \operatorname{inv}(a) \rangle \frown t_1$인 경우: $\langle a \rangle t = t_1$이고, $T$가 뒷부분에 닫혀 있으므로 $t_1 \in T$이다. 그러면 $t_1 \in T \cap wH$가 되어 $wH$가 $T$와 만나지 않는다는 것에 어긋난다.
- 그렇지 않은 경우: 낱말과 줄인 낱말의 (1)의 (iii)에 의해 $t' = \langle a \rangle \frown t$는 줄인 낱말이고 $\langle a \rangle t = t'$이다. $t' \in wH$이므로 $t' \notin T$이고, $T \cup \{t'\}$은 왼쪽 잉여류마다 원소를 많아야 하나 갖는다. $T$가 뒷부분에 닫혀 있고 $t \in T$이므로 (2)의 (i)에 의해 $T \cup \{t'\}$도 뒷부분에 닫혀 있다. 곧 $T \cup \{t'\}$은 원소가 $|T| + 1$개인 가지이고, 이것은 $|T|$가 최대라는 것에 어긋난다.

따라서 $T$는 모든 왼쪽 잉여류와 만나고, $H$의 슈라이어 대표계이다.

**(5)** 부분군이 $F(S)$이면 왼쪽 잉여류가 $F(S)$ 하나이므로 왼쪽 대표계의 원소는 하나이고, (2)의 (ii)에 의해 그것은 $\varepsilon$이다. $\{\varepsilon\}$은 두 조건을 만족한다. 부분군이 $\{\varepsilon\}$이면 왼쪽 잉여류는 원소가 하나인 집합 $\{g\}$들이므로 왼쪽 대표계는 $F(S)$뿐이고, $F(S)$는 뒷부분에 닫혀 있다.
:::

## 예시와 반례

:::example[글자가 하나일 때 $x^m$의 거듭제곱 전체]
$S = \{x\}$이고 $m$이 자연수라 합시다. $H = \{x^{mk} : k \in \mathbb{Z}\}$의 왼쪽 잉여류는 지수를 $m$으로 나눈 나머지로 정해지고 $m$개입니다. $\{\varepsilon, x, \dots, x^{m-1}\}$은 $H$의 슈라이어 대표계입니다. $x^k$의 뒷부분은 $\varepsilon, x, \dots, x^k$이기 때문입니다. $m = 3$이면 $\{\varepsilon, x, x^{-1}\}$과 $\{\varepsilon, x^{-1}, x^{-2}\}$도 슈라이어 대표계입니다. 그래서 슈라이어 대표계는 하나로 정해지지 않을 수 있습니다.
:::

:::example[두 글자의 지수의 합이 모두 짝수인 원소들]
$S = \{x, y\}$, $x \ne y$이고, $x$의 지수의 합과 $y$의 지수의 합이 모두 짝수인 $F(S)$의 원소 전체를 $H$라 합시다. $H$는 부분군이고, 왼쪽 잉여류는 두 합의 짝홀에 따라 정해지는 네 개입니다. $\{\varepsilon, x, y, xy\}$는 잉여류마다 원소를 하나씩 갖고, $xy$의 뒷부분 $\varepsilon$, $y$, $xy$를 모두 원소로 가지므로 슈라이어 대표계입니다. 글자의 순서를 $x$, $x^{-1}$, $y$, $y^{-1}$로 정했을 때 (3)의 (ii)가 주는 대표계가 이것입니다.
:::

:::example[글자가 비가산 개이고 지표가 $2$인 경우]
$S = \mathbb{R}$이고 $H$를 길이가 짝수인 $F(S)$의 원소 전체라 합시다. 자유군의 (5)의 (ii)에 의해 $gh$의 길이와 두 길이의 합은 짝홀이 같으므로 $H$는 부분군이고 지표가 $2$입니다. 실수 $s$를 아무것이나 하나 잡으면 $\{\varepsilon, s\}$는 $H$의 슈라이어 대표계입니다. 글자 전체의 정렬 순서는 쓰지 않았습니다.
:::

:::counterexample[(나)만 깨지는 집합 $\{\varepsilon, x^3\}$]
$S = \{x\}$이고 $H = \{x^{2k} : k \in \mathbb{Z}\}$이면 $\{\varepsilon, x^3\}$은 $H$의 왼쪽 대표계입니다. 그러나 $x^3$의 뒷부분 $x$를 원소로 갖지 않으므로 슈라이어 대표계가 아닙니다.
:::

:::counterexample[(가)만 깨지는 집합 $\{\varepsilon, x, x^2\}$]
같은 $H = \{x^{2k} : k \in \mathbb{Z}\}$에서 $\{\varepsilon, x, x^2\}$은 뒷부분에 닫혀 있지만 $\varepsilon$과 $x^2$이 같은 왼쪽 잉여류에 속합니다. 뒷부분에 닫힌 집합이 모두 대표계인 것은 아닙니다.
:::

## 확인 질문

:::check[(3)에서 길이를 견주지 않고 처음부터 사전처럼 견주면 무엇이 깨지는가?]
가장 앞선 낱말이 없을 수 있습니다. $S = \{x, y\}$이고 글자 $x$가 글자 $y$보다 앞선다고 합시다. $y$, $xy$, $x^2y$, $x^3y$, …를 사전처럼 견주면 $x^{k+1}y$가 $x^ky$보다 앞에 옵니다. $k + 1$번째 자리에서 처음 달라지는데 앞의 낱말에는 $x$가, 뒤의 낱말에는 $y$가 있기 때문입니다. 그래서 이 집합에는 맨 앞에 오는 낱말이 없습니다. 길이를 먼저 견주면 $y$가 가장 앞섭니다.
:::

:::check[오른쪽 잉여류를 쓰려면 정의에서 무엇을 바꾸어야 하는가?]
"뒷부분"을 "앞부분"으로 바꿉니다. (2)의 (iii)처럼 $T$의 원소를 모두 역원으로 바꾸면 오른쪽 잉여류마다 원소가 하나씩 있고 앞부분에 닫힌 집합이 됩니다. 잉여류의 개수는 왼쪽으로 세나 오른쪽으로 세나 같으므로, 지표가 유한한지와 그 값은 달라지지 않습니다.
:::

:::check[(4)의 증명에서 지표가 유한하다는 가정은 어디에 쓰이는가?]
가지의 원소의 개수가 $m$ 이하라는 것에 쓰입니다. 그 덕분에 원소가 가장 많은 가지가 있습니다. $S = \{x\}$이고 $H = \{\varepsilon\}$이면 $\{\varepsilon, x, \dots, x^k\}$가 모든 $k \ge 0$에서 가지이므로 원소가 가장 많은 가지가 없습니다. 이 경우의 슈라이어 대표계는 (5)에 의해 무한집합 $F(S)$입니다.
:::
