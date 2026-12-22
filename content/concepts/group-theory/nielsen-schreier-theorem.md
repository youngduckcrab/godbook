---
title: 닐센–슈라이어 정리
title_en: Nielsen–Schreier Theorem
aliases: [닐센-슈라이어 정리, 자유군의 부분군, Nielsen-Schreier theorem, subgroups of free groups]
kind: theorem
field: group-theory
msc: ["20E05", "20E07"]
level: undergrad
summary: 자유군의 부분군이 슈라이어 대표계를 가지면 그 부분군은 자유군이고, 대표계에서 자유 기저를 적어 낼 수 있다. 따라서 가산집합 위의 자유군의 부분군, 임의의 자유군의 유한생성 부분군과 지표가 유한한 부분군은 모두 자유군이다.
requires: [set, subset, set-operations, function, function-composition, inverse-function, injective-surjective-bijective, image-and-preimage, cartesian-product, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, countably-infinite-set, mathematical-induction, well-ordered-set, group, group-basic-properties, subgroup, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, symmetric-group, group-action, left-coset, lagrange-theorem, finite-product-in-a-group, subgroup-generated-by-a-subset, word-and-reduced-word, free-group, universal-property-of-free-groups, free-basis-of-a-group, rank-of-a-free-group, schreier-transversal, schreier-lemma]
proof: full
sources:
  - ref: ribes-steinberg-wreath-products
    loc: "3.2절 The Nielsen-Schreier Theorem, Theorem 3.2.1 과 그 증명, p. 7–8; Remark 3.2.2, p. 9; Lemma 3.1.1, p. 7"
    checked: original
    note: "Theorem 3.2.1 은 자유군의 모든 부분군이 자유군이라는 것과, 슈라이어 대표계 T 에서 만든 집합이 자유 기저라는 것이다. 출처는 대표계의 존재를 Lemma 3.1.1 의 초른 보조정리로 얻는다. 이 항목의 (1)은 대표계가 있다고 가정하고, (3)은 선택 없이 대표계를 얻는 경우만 진술한다. 증명의 길은 출처처럼 부분군에서 나가는 준동형을 직접 만드는 것이다. 출처는 환곱으로 가는 준동형을 쓰고, 이 항목은 같은 계산을 T × K 위의 작용으로 적었다. 왼쪽 잉여류와 뒷부분을 쓰는 것도 출처와 다르다. Remark 3.2.2 는 자유 기저와 자명하지 않은 쌍의 집합 사이의 전단사가 그 증명에서 나오지 않고 'straightforward combinatorial reasoning' 으로 얻어진다고 적는다. 이 항목은 K 를 자명하지 않은 쌍의 집합 위의 자유군으로 잡아 (1)에서 둘을 함께 얻는다."
  - ref: kapovich-myasnikov-stallings-foldings
    loc: "Lemma 6.1 과 그 증명, p. 12–13; Corollary 6.8 과 Historical Note 6.9, p. 15–16; Lemma 8.2, p. 20"
    checked: original
    note: "출처는 부분군마다 문자를 붙인 그래프를 만들고 생성나무 밖의 변마다 자유 기저의 원소를 하나씩 얻는다. 생성나무의 변이 이 항목의 자명한 쌍에 해당하고, (2)는 나무의 변의 개수가 꼭짓점의 개수보다 하나 적다는 Lemma 8.2 의 사실에 해당한다. Historical Note 6.9 는 유한생성 부분군에 대한 닐센의 증명이 1923년에 나왔다고 적어, 역사와 맥락에서 인용한 클레프만의 연도와 다르다."
  - ref: mathlib4-free-groups
    loc: "FreeGroup/NielsenSchreier.lean:12–34 (파일 설명), 238–282 (endIsFree), 326–329 (Subgroup.isFreeGroupOfIsFreeGroup)"
    checked: original
    note: "출처는 아무 자유군의 부분군에 대해 진술하고, 준군과 생성나무로 증명한다. endIsFree 의 증명에서 나무에 든 화살을 항등원으로 보내는 것이 이 항목의 증명에서 자명한 쌍의 값을 항등원으로 두는 것에 해당한다."
  - ref: kleppmann-nielsen-schreier-choice
    loc: "1절, p. 1"
    checked: original
    note: "역사와 맥락의 근거이다. 출처는 닐센의 1921년 결과와 슈라이어의 1927년 결과를 말하고, 'Since every proof of NS uses the Axiom of Choice, it is natural to ask whether it is equivalent to the Axiom of Choice.' 라 적는다."
  - ref: niemiro-nielsen-schreier-choice
    loc: "1.1절의 Theorem B, p. 5; 1.2절 Historical notes, p. 5"
    checked: original
    note: "역사와 맥락의 근거이다. Theorem B 는 'Over ZF, the Nielsen-Schreier theorem (that every subgroup of a free group is free) is equivalent to the axiom of choice.' 이다. 이 사이트는 그 증명을 확인하지 않았다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
자유군 $F(S)$와 $\kappa_S$, $F(S)$의 원소로서의 $s \in S$는 [[free-group|자유군]]의 것이고, 자유 기저와 자유군인 군은 [[free-basis-of-a-group|자유 기저]], 랭크는 [[rank-of-a-free-group|자유군의 랭크]], 슈라이어 대표계와 $\operatorname{rep}_T(g)$는 [[schreier-transversal|슈라이어 대표계]]의 것이다. "정렬할 수 있다"는 [[well-ordered-set|정렬집합]], 가산집합은 [[countably-infinite-set|가산 무한 집합]]의 것이고, 지표는 [[lagrange-theorem|라그랑주 정리]]의 것이다.

$S$가 집합이고 $H$가 $F(S)$의 부분군이며 **$T$가 $H$의 슈라이어 대표계**라 하자. $S \times T$의 원소 $(s, t)$에 대하여
$$
\gamma(s, t) = \operatorname{rep}_T(st)^{-1} st
$$
로 정한다. $st$는 $F(S)$에서의 곱이다. $st \in T$인 쌍 $(s, t)$를 $T$의 **자명한 쌍**(trivial pair)이라 하고, 자명하지 않은 쌍 전체의 집합을 $\mathcal{B}_T$로 쓴다. $\gamma(s, t) = \varepsilon$인 것은 정확히 $(s, t)$가 자명한 쌍일 때이다.

1. (대표계가 주는 자유 기저) $\gamma$를 $\mathcal{B}_T$로 제한한 함수 $\mathcal{B}_T \to H$는 단사이고, 그 상 $\{\gamma(s, t) : (s, t) \in \mathcal{B}_T\}$는 $H$의 자유 기저이다. 따라서 $H$는 자유군이다. $H$의 랭크가 유한한 것은 정확히 $\mathcal{B}_T$가 유한집합일 때이고, 이때 랭크는 $|\mathcal{B}_T|$이다.
2. (자명한 쌍의 자리) $\varepsilon$이 아닌 $t \in T$를 $t = \langle (s, \delta) \rangle \frown t_1$로 쓰고, $\delta = 1$이면 $\beta(t) = (s, t_1)$, $\delta = -1$이면 $\beta(t) = (s, t)$로 정하자. 그러면 $\beta$는 $T - \{\varepsilon\}$에서 $T$의 자명한 쌍 전체의 집합으로의 전단사이다.

(1)과 [[schreier-transversal|슈라이어 대표계]]의 (3), (4)에서 다음이 나온다. 여기서는 대표계를 가정하지 않는다.

3. (자유군임을 아는 부분군) $G$가 자유군이고 $B$가 $G$의 자유 기저라 하자.
   - (i) $B$를 정렬할 수 있으면, 특히 $B$가 가산집합이면, $G$의 모든 부분군은 자유군이다.
   - (ii) $B$가 어떤 집합이든, 유한집합으로 생성되는 $G$의 부분군은 랭크가 유한한 자유군이다.
   - (iii) $B$가 어떤 집합이든, $G$의 지표가 유한한 부분군은 자유군이다.

$B$에 아무 조건도 두지 않고 모든 부분군을 말하는 진술은 이 항목에 싣지 않는다.
:::

:::english
$F(S)$, $\kappa_S$ and elements $s \in S$ regarded as elements of $F(S)$ are as in the entry on free groups. Free bases, free groups, rank, Schreier transversals and $\operatorname{rep}_T(g)$ are as in the corresponding entries.

Let $S$ be a set, let $H$ be a subgroup of $F(S)$, and let $T$ be a Schreier transversal of $H$. For $(s, t) \in S \times T$ put $\gamma(s, t) = \operatorname{rep}_T(st)^{-1} st$, where $st$ is the product in $F(S)$. A pair $(s, t)$ with $st \in T$ is called a trivial pair of $T$, and $\mathcal{B}_T$ denotes the set of nontrivial pairs. We have $\gamma(s, t) = \varepsilon$ if and only if $(s, t)$ is trivial.

(1) The restriction of $\gamma$ to $\mathcal{B}_T$ is injective, and its image is a free basis of $H$. Hence $H$ is a free group. It has finite rank if and only if $\mathcal{B}_T$ is finite, and then its rank is $|\mathcal{B}_T|$.

(2) For $\varepsilon \ne t \in T$ write $t = \langle (s, \delta) \rangle \frown t_1$, and put $\beta(t) = (s, t_1)$ if $\delta = 1$ and $\beta(t) = (s, t)$ if $\delta = -1$. Then $\beta$ is a bijection from $T - \{\varepsilon\}$ onto the set of trivial pairs of $T$.

The following is a consequence of (1) and of parts (3) and (4) of the entry on Schreier transversals. No transversal is assumed here.

(3) Let $G$ be a free group with free basis $B$. (i) If $B$ can be well-ordered, in particular if $B$ is countable, then every subgroup of $G$ is free. (ii) For an arbitrary $B$, every subgroup of $G$ generated by a finite set is a free group of finite rank. (iii) For an arbitrary $B$, every subgroup of finite index in $G$ is free.

The statement about all subgroups with no condition on $B$ is not part of this entry.
:::

## 직관

[[schreier-lemma|슈라이어 보조정리]]는 $H$의 생성원 $\gamma(s, t)$를 줍니다. 이 가운데 $st$가 이미 대표인 것은 항등원이어서 버려도 됩니다. 이 정리는 그것만 버리면 남은 생성원 사이에 등식이 하나도 없다고 말합니다.

$T$의 원소를 점으로, 쌍 $(s, t)$를 점 $t$에서 점 $\operatorname{rep}_T(st)$로 가는 화살로 그려 봅시다. 뒷부분에 닫혀 있다는 조건 때문에 자명한 쌍의 화살은 $\varepsilon$에서 모든 점으로 뻗는 나무를 이룹니다. $H$의 원소는 $\varepsilon$에서 출발해 $\varepsilon$으로 돌아오는 길이고, 그 길은 나무 밖의 화살을 어떤 차례와 방향으로 지나는지로 정해집니다. 나무 안에서는 돌아가는 길이 하나뿐이어서 따로 적을 필요가 없기 때문입니다. 나무 밖의 화살 하나하나가 자유 기저의 원소입니다.

이 그림을 증명으로 바꾸려면 "지나간 나무 밖 화살을 적는다"는 것을 함수로 만들어야 합니다. 점마다 군 $K$의 원소를 하나 더 달아 두고, 화살을 지날 때마다 그 화살의 이름을 곱해 기록합니다. $F(S)$에는 등식이 없으므로 글자마다 이런 움직임을 마음대로 정해도 $F(S)$ 전체의 작용이 됩니다. 여기가 자유군이라는 것이 쓰이는 곳입니다. 나무를 따라갈 때 기록이 비어 있다는 것에는 뒷부분에 닫혀 있다는 조건이 쓰입니다.

## 증명

:::idea
$K = F(\mathcal{B}_T)$로 두고, $F(S)$를 $T \times K$에 작용시켜 지나간 자명하지 않은 쌍을 $K$에 기록한다. 이 기록이 준동형 $H \to K$를 주고, $\gamma(s, t)$를 $\mathcal{B}_T$의 글자 $(s, t)$로 되돌린다.
:::

:::hint
$s \in S$가 $(t, k)$를 $(\operatorname{rep}_T(st), w(s, t)k)$로 옮기게 한다. $w(s, t)$는 자명한 쌍에서 항등원이다. 이것이 $T \times K$의 치환인지 먼저 확인한다.
:::

:::hint
$t \in T$를 $\varepsilon$에 작용시킬 때의 기록이 비어 있다는 것을 $t$의 길이에 대한 귀납법으로 보인다. 첫 글자가 $s$인 경우와 $s^{-1}$인 경우에 쓰이는 자명한 쌍이 다르다.
:::

:::proof
$\operatorname{rep}_T$를 $\operatorname{rep}$로 줄여 쓴다. "대표계의 ($n$)"은 [[schreier-transversal|슈라이어 대표계]], "보편 성질의 ($n$)"은 [[universal-property-of-free-groups|자유군의 보편 성질]], "자유 기저의 ($n$)"은 [[free-basis-of-a-group|자유 기저]]의 번호이다. 자유군의 (4)에 의해 $\kappa_S(S)$는 $F(S)$를 생성하므로 [[schreier-lemma|슈라이어 보조정리]]를 $F(S)$와 $\kappa_S(S)$에 쓸 수 있다. 그 (1)에 의해 $\gamma(s, t) \in H$이고 $\gamma(s, t)$ 전체는 $H$를 생성하며, (3)에 의해 $\gamma(s, t) = \varepsilon$인 것은 $(s, t)$가 자명한 쌍인 것과 같다.

**(1)** $K = F(\mathcal{B}_T)$라 하고 그 항등원을 $e_K$로 쓴다. 함수 $w : S \times T \to K$를, $(s, t)$가 자명한 쌍이면 $w(s, t) = e_K$, 아니면 $w(s, t) = \kappa_{\mathcal{B}_T}((s, t))$로 정한다.

*1단계. 작용.* $s \in S$에 대하여 함수 $\sigma_s, \tau_s : T \times K \to T \times K$를
$$
\begin{aligned}
\sigma_s(t, k) &= (\operatorname{rep}(st),\ w(s, t)k), \\
\tau_s(t, k) &= (t',\ w(s, t')^{-1}k), \\
&\quad t' = \operatorname{rep}(s^{-1}t)
\end{aligned}
$$
로 정한다. 대표계의 (1)의 (iii)과 (ii)에 의해 $t' = \operatorname{rep}(s^{-1}t)$이면 $\operatorname{rep}(st') = \operatorname{rep}(ss^{-1}t) = t$이므로 $\sigma_s(\tau_s(t, k)) = (t, k)$이다. 또 $r = \operatorname{rep}(st)$이면 $\operatorname{rep}(s^{-1}r) = \operatorname{rep}(s^{-1}st) = t$이므로 $\tau_s(\sigma_s(t, k)) = (t, w(s, t)^{-1}w(s, t)k) = (t, k)$이다. 따라서 $\sigma_s$는 $T \times K$의 치환이고 역함수는 $\tau_s$이다. $s$를 $\sigma_s$로 보내는 함수가 정하는 준동형 $F(S) \to S_{T \times K}$가 있고(보편 성질의 (1)), [[group-action|군의 작용]]의 (3)에 의해 $F(S)$는 $T \times K$에 작용한다. 그 값을 $g \cdot (t, k)$로 쓰면 $s \cdot (t, k) = \sigma_s(t, k)$, $s^{-1} \cdot (t, k) = \tau_s(t, k)$이다.

*2단계. 기록.* 모든 $g \in F(S)$와 $t \in T$에 대하여, 모든 $k \in K$에서
$$
\begin{aligned}
&g \cdot (t, k) \\
&= (\operatorname{rep}(gt),\ W(g, t)k)
\end{aligned}
\qquad (\ast)
$$
인 $W(g, t) \in K$가 정확히 하나 있음을 보이자. $k = e_K$로 두면 $W(g, t)$는 많아야 하나이다. 있다는 것은 $g = \varepsilon$이면 $W(\varepsilon, t) = e_K$로, $g = s$나 $g = s^{-1}$이면
$$
\begin{aligned}
W(s, t) &= w(s, t), \\
W(s^{-1}, t) &= w(s, \operatorname{rep}(s^{-1}t))^{-1}
\end{aligned}
\quad (\dagger)
$$
로 성립한다. $g$와 $g'$에서 모든 $t$에 대해 성립하면
$$
\begin{aligned}
&(gg') \cdot (t, k) \\
&= g \cdot (\operatorname{rep}(g't),\ W(g', t)k) \\
&= (\operatorname{rep}(gg't), \\
&\qquad W(g, \operatorname{rep}(g't))W(g', t)k)
\end{aligned}
$$
이므로 $gg'$에서도 성립하고
$$
\begin{aligned}
&W(gg', t) \\
&= W(g, \operatorname{rep}(g't))\,W(g', t)
\end{aligned}
\qquad (\ddagger)
$$
이다. $F(S)$의 원소는 $S$의 원소와 그 역원의 유한 곱이므로 곱의 길이에 대한 [[mathematical-induction|수학적 귀납법]]으로 모든 $g$에서 $(\ast)$가 성립하고, 그래서 $(\ddagger)$도 모든 $g$, $g'$, $t$에서 성립한다.

*3단계. 준동형 $\varphi : H \to K$.* 대표계의 (2)의 (ii)에 의해 $\varepsilon \in T$이다. $h \in H$이면 $hH = H$이므로 $\operatorname{rep}(h) = \varepsilon$이다. $\varphi(h) = W(h, \varepsilon)$으로 정하면 $(\ddagger)$에 의해 $h, h' \in H$에서
$$
\begin{aligned}
\varphi(hh') &= W(h, \operatorname{rep}(h'))W(h', \varepsilon) \\
&= \varphi(h)\varphi(h')
\end{aligned}
$$
이므로 $\varphi$는 준동형이다.

*4단계. $t \in T$이면 $W(t, \varepsilon) = e_K$이다.* $t$의 길이에 대한 귀납법을 쓴다. $t = \varepsilon$이면 2단계에서 보았다. $t \ne \varepsilon$이면 $t = \langle (s, \delta) \rangle \frown t_1$로 쓴다. 대표계의 (2)의 (i)에 의해 $t_1 \in T$이고, $F(S)$에서 $t = s^{\delta}t_1$이다. $(\ddagger)$와 귀납 가정에 의해
$$
\begin{aligned}
W(t, \varepsilon) &= W(s^{\delta}, \operatorname{rep}(t_1))W(t_1, \varepsilon) \\
&= W(s^{\delta}, t_1)
\end{aligned}
$$
이다.

- $\delta = 1$이면 $st_1 = t \in T$이므로 $(s, t_1)$은 자명한 쌍이고 $W(s, t_1) = w(s, t_1) = e_K$이다.
- $\delta = -1$이면 $s^{-1}t_1 = t \in T$이므로 $\operatorname{rep}(s^{-1}t_1) = t$이고, $(\dagger)$에 의해 $W(s^{-1}, t_1) = w(s, t)^{-1}$이다. $st = t_1 \in T$이므로 $(s, t)$는 자명한 쌍이고 이 값은 $e_K$이다.

*5단계. $\varphi(\gamma(s, t)) = w(s, t)$이다.* $r = \operatorname{rep}(st)$, $h = \gamma(s, t)$로 두면 $st = rh$이다. $W(st, \varepsilon)$을 두 가지로 계산한다. $(\ddagger)$와 4단계에 의해
$$
\begin{aligned}
W(st, \varepsilon) &= W(s, t)W(t, \varepsilon) \\
&= w(s, t), \\
W(rh, \varepsilon) &= W(r, \operatorname{rep}(h))W(h, \varepsilon) \\
&= W(r, \varepsilon)\varphi(h) = \varphi(h)
\end{aligned}
$$
이므로 두 값이 같다.

*6단계. 결론.* $\gamma$를 $\mathcal{B}_T$로 제한한 함수를 $\gamma_0 : \mathcal{B}_T \to H$라 하자. 5단계에 의해 $\varphi \circ \gamma_0 = \kappa_{\mathcal{B}_T}$이므로 보편 성질의 (3)의 (i)과 (iii)에 의해 $\varphi \circ \widehat{\gamma_0} = \widehat{\kappa_{\mathcal{B}_T}}$은 $F(\mathcal{B}_T)$의 항등함수이다. 따라서 $\widehat{\gamma_0} : F(\mathcal{B}_T) \to H$는 단사이다. 자명한 쌍에서 $\gamma$의 값은 $\varepsilon$이고 $\varepsilon$은 모든 부분군에 속하므로, $\gamma_0(\mathcal{B}_T)$를 포함하는 부분군은 $\gamma(s, t)$를 모두 원소로 갖는다. 그래서 $\langle \gamma_0(\mathcal{B}_T) \rangle = H$이고, 보편 성질의 (2)의 (i)에 의해 $\widehat{\gamma_0}$은 전사이다. 곧 $\widehat{\gamma_0}$은 동형사상이고, 자유 기저의 (3)에 의해 $\gamma_0$은 단사이며 $\gamma_0(\mathcal{B}_T)$는 $H$의 자유 기저이다. $\gamma_0$은 $\mathcal{B}_T$에서 이 자유 기저로의 전단사이므로 랭크에 관한 문장은 [[rank-of-a-free-group|자유군의 랭크]]의 정의와 (1)이다.

**(2)** $t \in T$가 $\varepsilon$이 아니고 $t = \langle (s, \delta) \rangle \frown t_1$이면 $t_1 \in T$이다. $\delta = 1$이면 $st_1 = t \in T$이고 $\delta = -1$이면 $st = t_1 \in T$이므로, 어느 경우든 $\beta(t)$는 자명한 쌍이다.

(전사) $(s, u)$가 자명한 쌍이라 하고 $v = su \in T$로 두자. $u$가 글자 $(s, -1)$로 시작하면 $u \ne \varepsilon$이고 $\beta(u) = (s, u)$이다. $u$가 $(s, -1)$로 시작하지 않으면 $\langle (s, 1) \rangle \frown u$는 줄인 낱말이므로([[word-and-reduced-word|낱말과 줄인 낱말]]의 (1)의 (iii)) $v = \langle (s, 1) \rangle \frown u$이고 $\beta(v) = (s, u)$이다.

(단사) $\beta(t) = \beta(t') = (s, u)$라 하자. $t$는 $(s, 1)$로 시작하고 $t = \langle (s, 1) \rangle \frown u$이거나, $(s, -1)$로 시작하고 $t = u$이다. $t'$도 그렇다. 둘이 같은 경우이면 $t = t'$이다. 한쪽은 $\langle (s, 1) \rangle \frown u$이고 다른 쪽은 $(s, -1)$로 시작하는 $u$라면, $\langle (s, 1) \rangle \frown u$는 처음 두 글자가 서로 역글자여서 줄인 낱말이 아니다. $T$의 원소는 줄인 낱말이므로 이런 일은 없다.

**(3)** $\lambda_B : F(B) \to G$는 동형사상이다. $H$가 $G$의 부분군이면 $H_0 = \{g \in F(B) : \lambda_B(g) \in H\}$는 $F(B)$의 부분군이고, $\lambda_B$를 $H_0$으로 제한한 것은 동형사상 $H_0 \to H$이다. $a, b \in F(B)$에 대하여 $a^{-1}b \in H_0$인 것은 $\lambda_B(a)^{-1}\lambda_B(b) \in H$인 것과 같으므로, $aH_0$을 $\lambda_B(a)H$로 보내는 것은 $F(B)/H_0$에서 $G/H$로의 전단사이다. 자유군과 동형인 군은 자유군이므로(자유군의 랭크의 (3)의 (i)) $H_0$이 자유군임을 보이면 된다.

(i) 대표계의 (3)의 (iii)에 의해 $H_0$은 슈라이어 대표계를 가지므로 (1)에 의해 자유군이다. (iii) $H$의 지표가 유한하면 $H_0$의 지표도 유한하고, 대표계의 (4)와 (1)에 의해 $H_0$은 자유군이다.

(ii) $H$가 유한집합으로 생성되면 $H_0$도 그 유한집합의 역상 $E$로 생성되고 $E$는 유한집합이다. 자유군의 (7)에 의해 $E \subseteq F(B_0)$인 유한집합 $B_0 \subseteq B$가 있다. $F(B_0)$은 $F(B)$의 부분군이므로 $H_0 = \langle E \rangle \subseteq F(B_0)$이고, $H_0$은 $F(B_0)$의 부분군이다. $B_0$은 유한집합이므로 정렬할 수 있고, 대표계의 (3)의 (iii)과 (1)에 의해 $H_0$은 자유군이다. 유한집합으로 생성되는 자유군의 랭크는 유한하다(자유군의 랭크의 (4)의 (i)).
:::

## 예시와 반례

:::example[글자가 하나일 때]
$S = \{x\}$이고 $H = \{x^{mk} : k \in \mathbb{Z}\}$, $m \ge 1$이라 합시다. 슈라이어 대표계 $T = \{\varepsilon, x, \dots, x^{m-1}\}$에서 $(x, x^j)$는 $j < m - 1$이면 자명한 쌍입니다. 자명하지 않은 쌍은 $(x, x^{m-1})$ 하나이고 $\gamma(x, x^{m-1}) = x^m$입니다. 그래서 $\{x^m\}$은 $H$의 자유 기저입니다.
:::

:::example[두 글자의 지수의 합이 모두 짝수인 원소들]
$S = \{x, y\}$, $x \ne y$이고 $H$가 $x$의 지수의 합과 $y$의 지수의 합이 모두 짝수인 원소 전체라 합시다. $T = \{\varepsilon, x, y, xy\}$는 $H$의 슈라이어 대표계입니다. 여덟 쌍 가운데 $(x, \varepsilon)$, $(y, \varepsilon)$, $(x, y)$는 자명한 쌍이고, (2)의 $\beta$에서 차례로 $x$, $y$, $xy$에 대응합니다. 나머지 다섯 쌍에서
$$
\begin{aligned}
\gamma(x, x) &= x^2, \\
\gamma(y, y) &= y^2, \\
\gamma(x, xy) &= y^{-1}x^2y, \\
\gamma(y, xy) &= x^{-1}yxy, \\
\gamma(y, x) &= y^{-1}x^{-1}yx
\end{aligned}
$$
입니다. 예를 들어 $yx$의 두 합은 모두 홀수이므로 대표가 $xy$이고 $\gamma(y, x) = (xy)^{-1}yx$입니다. 이 다섯 원소가 $H$의 자유 기저이므로 $H$는 랭크가 $5$인 자유군입니다. 랭크가 $2$인 자유군 안에 랭크가 더 큰 자유군이 들어 있습니다.
:::

:::counterexample[뒷부분에 닫혀 있지 않은 대표계에서는 (1)이 깨진다]
$S = \{x\}$, $H = \{x^{2k} : k \in \mathbb{Z}\}$이고 $T = \{\varepsilon, x^3\}$이라 합시다. $T$는 왼쪽 대표계이지만 $x \notin T$이므로 슈라이어 대표계가 아닙니다. 같은 식으로 계산하면 $\gamma(x, \varepsilon) = x^{-3}x = x^{-2}$이고 $\gamma(x, x^3) = x^4$입니다. 두 원소는 슈라이어 보조정리에 따라 $H$를 생성하지만, $x^4(x^{-2})(x^{-2}) = \varepsilon$이므로 자유롭지 않습니다.
:::

:::counterexample[자유군이 아닌 군의 부분군]
$G = \{e, a\}$가 원소가 둘인 군이고 $H = G$이면 $H$는 자유군이 아닙니다. 항등원이 아닌 $a$의 위수가 유한하기 때문입니다. $\{a\}$는 $G$를 생성하고 $T = \{e\}$는 $H$의 왼쪽 대표계이며 $\gamma(a, e) = a$입니다. 슈라이어 보조정리는 여기서도 성립하지만 생성원 사이에 등식 $a^2 = e$가 남습니다.
:::

## 역사와 맥락

클레프만(Kleppmann)의 논문은 닐센이 1921년에 유한생성 자유군의 부분군이 자유군임을 보였고 슈라이어가 1927년에 이것을 아무 자유군으로 넓혔다고 적습니다. 널리 쓰이는 "자유군의 모든 부분군은 자유군이다"라는 꼴은 (3)의 (i)에서 $B$에 관한 조건을 뺀 것입니다. 클레프만은 그 꼴의 증명이 모두 선택 공리를 쓴다고 적고, 그 꼴이 선택 공리와 동치인지를 묻습니다. 니에미로(Niemiro)의 2026년 arXiv 논문은 집합론의 공리계 ZF 위에서 둘이 동치라는 것을 정리로 진술합니다.

## 확인 질문

:::check[$H = F(S)$이면 (1)은 무엇을 주는가?]
슈라이어 대표계는 $\{\varepsilon\}$이고 $s \in S$이면 $s \cdot \varepsilon = s \notin \{\varepsilon\}$이므로 자명한 쌍이 없습니다. $\operatorname{rep}_T(s) = \varepsilon$이므로 $\gamma(s, \varepsilon) = s$이고, 처음의 자유 기저 $\kappa_S(S)$를 다시 얻습니다.
:::

:::check[$H = \{\varepsilon\}$이거나 $S = \emptyset$이면 어떻게 되는가?]
$H = \{\varepsilon\}$이면 슈라이어 대표계는 $F(S)$ 전체이고 $st$는 늘 $F(S)$의 원소이므로 모든 쌍이 자명합니다. $\mathcal{B}_T = \emptyset$이고, 공집합은 자명군의 자유 기저이므로 (1)과 맞습니다. 이때 (2)는 $F(S) - \{\varepsilon\}$과 $S \times F(S)$ 사이의 전단사를 줍니다. $S = \emptyset$이면 $F(S) = \{\varepsilon\}$이고 $S \times T = \emptyset$이므로 역시 $\mathcal{B}_T = \emptyset$입니다.
:::

:::check[자유 기저의 모든 원소의 길이가 $1$이 아니어도 되는가? 대표계를 바꾸면 자유 기저도 바뀌는가?]
둘 다 그럴 수 있습니다. $S = \{x\}$, $H = \{x^{3k} : k \in \mathbb{Z}\}$에서 $T = \{\varepsilon, x, x^2\}$을 쓰면 자유 기저가 $\{x^3\}$이고 그 원소의 길이는 $3$입니다. $S = \{x, y\}$이고 $H$가 길이가 짝수인 원소 전체이면, $T = \{\varepsilon, x\}$는 자유 기저 $\{x^{-1}y, x^2, yx\}$를, $T = \{\varepsilon, y\}$는 자유 기저 $\{y^{-1}x, y^2, xy\}$를 줍니다. 두 집합은 다르지만 원소의 개수는 같습니다.
:::
