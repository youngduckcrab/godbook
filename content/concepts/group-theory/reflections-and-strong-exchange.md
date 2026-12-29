---
title: 콕세터 계의 반사와 강한 교환
title_en: Reflections of a Coxeter System and Strong Exchange
aliases: [콕세터 계의 반사, 강한 교환 조건, 강한 교환 성질, 생성원의 켤레, reflections of a Coxeter system, strong exchange condition, strong exchange property]
kind: theorem
field: group-theory
msc: ["20F55"]
level: undergrad
summary: "생성원의 켤레를 콕세터 계의 반사라 하면 반사는 양근과 하나씩 짝이 된다. 원소에 반사를 곱해 길이가 줄면, 그 결과는 원소의 어떤 낱말에서도 글자 하나를 지워 얻는다. 길이가 주는지는 근의 부호로 정해지고, 길이를 줄이는 반사의 수는 길이와 같다."
requires: [set, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, order-properties-of-reals, well-ordering-principle, group, group-homomorphism, bilinear-map-over-a-field, coxeter-matrix-and-coxeter-group, coxeter-system, geometric-form-of-a-coxeter-matrix, root-system-of-a-coxeter-group, length-and-positive-roots]
proof: full
sources:
  - ref: lusztig-hecke-algebras-unequal-parameters
    loc: "1 Coxeter groups, Proposition 1.5, p.12; Proposition 1.6, p.12–13"
    checked: original
    note: "반사의 집합 T 의 정의가 같다. 출처는 부호와 반사의 순서쌍의 집합 위에 군을 작용시켜, 가장 짧은 표현이 주는 반사들이 서로 다르고 표현을 고르는 것과 상관없다는 것을 보인다. 이 항목은 근을 이미 갖고 있으므로 그 작용 대신 양근이 음근으로 바뀌는 자리를 찾는다. (4)의 앞부분에서 두 글자가 지워진다는 계산은 출처의 1.6 (a) 의 증명과 같은 종류이다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.2 Root Systems, Lemma 2.2.1, p.16; 2.4절, Definition 2.4.1, p.22"
    checked: original
    note: "근의 반사가 생성원의 켤레라는 것이 Lemma 2.2.1 이고, 생성원의 켤레 전체를 T 로 쓰고 반사라 부르는 것이 Definition 2.4.1 이다."
  - ref: mathlib4-coxeter-groups
    loc: "CoxeterSystem.IsReflection, Mathlib/GroupTheory/Coxeter/Inversion.lean:66; CoxeterSystem.IsReflection.pow_two, Mathlib/GroupTheory/Coxeter/Inversion.lean:76; CoxeterSystem.IsReflection.odd_length, Mathlib/GroupTheory/Coxeter/Inversion.lean:90; CoxeterSystem.IsReflection.conj, Mathlib/GroupTheory/Coxeter/Inversion.lean:110; CoxeterSystem.wordProd_mul_getD_rightInvSeq, Mathlib/GroupTheory/Coxeter/Inversion.lean:349; CoxeterSystem.IsReduced.nodup_rightInvSeq, Mathlib/GroupTheory/Coxeter/Inversion.lean:416; CoxeterSystem.IsReduced.nodup_leftInvSeq, Mathlib/GroupTheory/Coxeter/Inversion.lean:445"
    checked: original
    note: "반사의 정의가 같다. 낱말이 주는 반사를 곱하면 글자 하나가 지워진다는 것과, 가장 짧은 낱말이 주는 반사들이 서로 다르다는 것을 증명한다. 확인 질문 '반사의 길이는 언제나 홀수인가?'의 답은 IsReflection.odd_length 이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 교환 조건과 마쓰모토 정리의 증명, 예의 낱말 계산을 다시 따지고 설명 글의 거짓 문장을 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 계와 부호 준동형 $\varepsilon$은 [[coxeter-system|콕세터 계]], $\Phi^+$, $\Phi^-$와 근의 반사 $s_\beta$는 [[root-system-of-a-coxeter-group|콕세터 군의 근]], 낱말과 그 곱, 길이 $\operatorname{len}$, 가장 짧은 낱말, 뒤집히는 양근의 집합 $\operatorname{Neg}(w)$는 [[length-and-positive-roots|길이와 뒤집히는 양근]]의 것이다. $(W; s_1, \dots, s_n)$은 콕세터 계이고
$$
\begin{aligned}
T = \{ws_iw^{-1} :{} &w \in W, \\
&1 \le i \le n\}
\end{aligned}
$$
이다. $T$의 원소를 콕세터 계 $(W; s_1, \dots, s_n)$의 **반사**(reflection)라 한다. 낱말 $i_1 \cdots i_k$에서 $j$번째 글자를 **지운** 낱말은 $i_1 \cdots i_{j-1}\,i_{j+1} \cdots i_k$이고, 길이는 $k - 1$이다.

다음이 성립한다. $w \in W$이다.

1. (반사와 양근) $\beta \in \Phi^+$에서의 값이 $s_\beta$인 함수 $\Phi^+ \to T$는 전단사이다. $t \in T$이면 $wtw^{-1} \in T$이고, $t^2 = 1$, $\varepsilon(t) = -1$이며 $t \ne 1$이다.
2. (**길이의 비교**) $\beta \in \Phi^+$라 하자. $w\beta \in \Phi^-$이면 $\operatorname{len}(ws_\beta) < \operatorname{len}(w)$이고, $w\beta \in \Phi^+$이면 $\operatorname{len}(ws_\beta) > \operatorname{len}(w)$이다. $w^{-1}\beta \in \Phi^-$이면 $\operatorname{len}(s_\beta w) < \operatorname{len}(w)$이고, $w^{-1}\beta \in \Phi^+$이면 $\operatorname{len}(s_\beta w) > \operatorname{len}(w)$이다.
3. (**강한 교환**) $i_1 \cdots i_k$가 곱이 $w$인 낱말이고 $t \in T$라 하자. 낱말은 가장 짧지 않아도 된다. $\operatorname{len}(wt) < \operatorname{len}(w)$이면 $wt$는 이 낱말에서 글자 하나를 지운 낱말의 곱이다. $\operatorname{len}(tw) < \operatorname{len}(w)$이면 $tw$도 이 낱말에서 글자 하나를 지운 낱말의 곱이다.
4. (가장 짧은 낱말) (3)에서 $i_1 \cdots i_k$가 가장 짧은 낱말이면 지우는 자리는 하나로 정해진다. $\operatorname{len}(wt) < \operatorname{len}(w)$인 $t \in T$는 정확히 $\operatorname{len}(w)$개이고, $\operatorname{len}(tw) < \operatorname{len}(w)$인 $t \in T$도 그러하다.
:::

:::english
Coxeter systems and the sign homomorphism $\varepsilon$; $\Phi^+$, $\Phi^-$ and the reflections $s_\beta$ in roots; words and their products, the length $\operatorname{len}$, reduced words, and the set $\operatorname{Neg}(w)$ of inverted positive roots are as in their entries. $(W; s_1, \dots, s_n)$ is a Coxeter system and $T = \{ws_iw^{-1} : w \in W, 1 \le i \le n\}$. The elements of $T$ are called the **reflections** of the Coxeter system $(W; s_1, \dots, s_n)$. The word obtained from $i_1 \cdots i_k$ by **deleting** the $j$-th letter is $i_1 \cdots i_{j-1}\,i_{j+1} \cdots i_k$, of length $k - 1$.

The following hold, for $w \in W$.

(1) (Reflections and positive roots) The function $\Phi^+ \to T$ with value $s_\beta$ at $\beta$ is a bijection. If $t \in T$ then $wtw^{-1} \in T$, and $t^2 = 1$, $\varepsilon(t) = -1$ and $t \ne 1$.

(2) (**Comparing lengths**) Let $\beta \in \Phi^+$. If $w\beta \in \Phi^-$ then $\operatorname{len}(ws_\beta) < \operatorname{len}(w)$, and if $w\beta \in \Phi^+$ then $\operatorname{len}(ws_\beta) > \operatorname{len}(w)$. If $w^{-1}\beta \in \Phi^-$ then $\operatorname{len}(s_\beta w) < \operatorname{len}(w)$, and if $w^{-1}\beta \in \Phi^+$ then $\operatorname{len}(s_\beta w) > \operatorname{len}(w)$.

(3) (**Strong exchange**) Let $i_1 \cdots i_k$ be a word with product $w$, not necessarily reduced, and let $t \in T$. If $\operatorname{len}(wt) < \operatorname{len}(w)$, then $wt$ is the product of the word obtained from this word by deleting one letter. If $\operatorname{len}(tw) < \operatorname{len}(w)$, then $tw$ too is the product of the word obtained from this word by deleting one letter.

(4) (Reduced words) If $i_1 \cdots i_k$ in (3) is reduced, the place of the deleted letter is determined uniquely. There are exactly $\operatorname{len}(w)$ elements $t \in T$ with $\operatorname{len}(wt) < \operatorname{len}(w)$, and likewise for $\operatorname{len}(tw) < \operatorname{len}(w)$.
:::

## 직관

강을 따라 난 길을 걷는다고 합시다. 출발할 때 강의 왼쪽에 있었는데 도착하니 오른쪽이라면, 어느 걸음에선가 강을 건넜습니다. 길을 다 외우지 않아도 다리가 하나는 있었다는 것을 압니다.

양근 $\beta$에 낱말의 글자를 오른쪽 끝부터 하나씩 적용해 봅시다. 처음에는 양근이고 $w\beta$는 음근이라면, 어느 글자에선가 양근이 음근으로 넘어갑니다. 그런데 단순근의 반사가 음근으로 보내는 양근은 자기 단순근 하나뿐입니다. 그러므로 넘어가는 순간의 근은 그 글자의 단순근이고, 그 글자의 거울이 바로 $\beta$의 거울을 옮겨 놓은 것입니다. 같은 거울에 두 번 비춘 것은 비추지 않은 것과 같으므로, $w$에 $s_\beta$를 곱하면 그 글자가 사라집니다.

(3)은 두 가지 점에서 넉넉합니다. 곱하는 것이 생성원이 아니라 아무 반사여도 되고, 낱말이 가장 짧지 않아도 됩니다.

## 증명

:::idea
먼저 $w\beta$가 음근이면 $ws_\beta$가 글자 하나를 지운 곱이라는 것을 보입니다. 그러면 길이가 줄고, 이것을 $w$와 $ws_\beta$에 한 번씩 쓰면 (2)의 두 경우가 모두 나옵니다. (3)은 (2)를 거꾸로 읽은 것입니다.
:::

:::hint
$\gamma_j = s_{i_{j+1}} \cdots s_{i_k}\beta$로 두면 $\gamma_k = \beta$이고 $\gamma_0 = w\beta$입니다. 부호가 바뀌는 자리에서 $\gamma_j$는 무엇인가요?
:::

:::hint
$x\beta = \alpha_i$이면 $xs_\beta x^{-1} = s_i$입니다.
:::

:::hint
(2)의 둘째 경우에는 $w' = ws_\beta$를 보세요. $w'\beta = -w\beta$입니다.
:::

:::proof
$n = 0$이면 $T = \Phi^+ = \emptyset$이고 (4)의 개수는 $0 = \operatorname{len}(1)$이므로 모두 성립한다. $n \ge 1$이라 하자.

**(1)** $\beta \in \Phi^+$는 어떤 $w\alpha_i$이므로 콕세터 군의 근의 (5)에 의해 $s_\beta = ws_iw^{-1} \in T$이다. 거꾸로 $t = ws_iw^{-1}$이고 $\beta = w\alpha_i$이면 $t = s_\beta = s_{-\beta}$이고 $\beta$와 $-\beta$ 가운데 하나는 양근이므로 전사이다. $\beta$, $\gamma \in \Phi^+$이고 $s_\beta = s_\gamma$이면 $-\beta = s_\gamma\beta = \beta - 2B(\gamma, \beta)\gamma$이므로 $\beta = B(\gamma, \beta)\gamma$이다. 같은 항목의 (2)에 의해 $\beta = \gamma$이거나 $\beta = -\gamma$이고, 둘 다 양근이므로 $\beta = \gamma$이다. 따라서 단사이다. $T$가 켤레로 닫혀 있다는 것은 정의에서 분명하고, $t = us_iu^{-1}$이면 $t^2 = 1$, $\varepsilon(t) = \varepsilon(s_i) = -1$이다. $\varepsilon(1) = 1$이므로 $t \ne 1$이다.

**음근으로 갈 때 지우기.** $\beta \in \Phi^+$, $w\beta \in \Phi^-$이고 $i_1 \cdots i_k$가 곱이 $w$인 낱말이라 하자. $ws_\beta$가 이 낱말에서 글자 하나를 지운 낱말의 곱임을 보인다. $0 \le j \le k$에 대해 $\gamma_j = s_{i_{j+1}} \cdots s_{i_k}\beta$라 하면 $\gamma_k = \beta \in \Phi^+$, $\gamma_0 = w\beta \in \Phi^-$이고 $\gamma_{j-1} = s_{i_j}\gamma_j$이다. $\gamma_{j-1} \in \Phi^-$인 $j \in \{1, \dots, k\}$ 가운데 가장 큰 것을 $j$라 하자. $j = k$이거나 $\gamma_j \notin \Phi^-$이므로 어느 경우에나 $\gamma_j \in \Phi^+$이다. $s_{i_j}$는 양근 $\gamma_j$를 음근으로 보내므로 콕세터 군의 근의 (3)에 의해 $\gamma_j = \alpha_{i_j}$이다. $y = s_{i_1} \cdots s_{i_{j-1}}$, $x = s_{i_{j+1}} \cdots s_{i_k}$라 하면 $w = ys_{i_j}x$이고 $x\beta = \alpha_{i_j}$이다. 같은 항목의 (5)에 의해 $xs_\beta x^{-1} = s_{i_j}$, 곧 $s_\beta = x^{-1}s_{i_j}x$이므로
$$
\begin{aligned}
ws_\beta &= ys_{i_j}x \cdot x^{-1}s_{i_j}x \\
&= yx
\end{aligned}
$$
이다. 이것은 $j$번째 글자를 지운 낱말의 곱이다.

**(2)** $w\beta \in \Phi^-$이면 위의 사실을 $w$의 가장 짧은 낱말에 써서 $\operatorname{len}(ws_\beta) \le \operatorname{len}(w) - 1$이다. $w\beta \in \Phi^+$이면 $w' = ws_\beta$에 대해 $w'\beta = w(-\beta) = -w\beta \in \Phi^-$이므로 앞의 경우에 의해 $\operatorname{len}(w) = \operatorname{len}(w's_\beta) < \operatorname{len}(w') = \operatorname{len}(ws_\beta)$이다. 왼쪽에 대한 것은 이것을 $w^{-1}$에 쓰고 $\operatorname{len}(w^{-1}s_\beta) = \operatorname{len}((s_\beta w)^{-1}) = \operatorname{len}(s_\beta w)$를 쓴 것이다.

**(3)** (1)에 의해 $t = s_\beta$인 $\beta \in \Phi^+$가 있다. $\operatorname{len}(wt) < \operatorname{len}(w)$이면 (2)에 의해 $w\beta \notin \Phi^+$이므로 $w\beta \in \Phi^-$이고, 위의 사실이 바라는 것이다. $\operatorname{len}(tw) < \operatorname{len}(w)$이면 $t' = w^{-1}tw \in T$에 대해 $wt' = tw$이므로 앞의 것을 $t'$에 쓴다.

**(4)** 서로 다른 자리 $j < l$을 지운 두 낱말의 곱이 같다고 하자. 앞의 $j - 1$개와 뒤의 $k - l$개의 글자가 같으므로 $s_{i_{j+1}} \cdots s_{i_l} = s_{i_j} \cdots s_{i_{l-1}}$이다. 양변의 왼쪽에 $s_{i_j}$를 곱하면 $s_{i_j} \cdots s_{i_l} = s_{i_{j+1}} \cdots s_{i_{l-1}}$이므로, $w$는 $j$번째와 $l$번째 글자를 모두 지운 길이 $k - 2$인 낱말의 곱이다. 이것은 $i_1 \cdots i_k$가 가장 짧은 낱말이라는 데 어긋난다. 따라서 자리는 하나이다. (1)과 (2)에 의해 $\operatorname{len}(wt) < \operatorname{len}(w)$인 $t$는 $\operatorname{Neg}(w)$의 원소와 하나씩 짝이 되므로 길이와 뒤집히는 양근의 (3)에 의해 $\operatorname{len}(w)$개이다. $\operatorname{len}(tw) < \operatorname{len}(w)$는 $\operatorname{len}(w^{-1}t) < \operatorname{len}(w^{-1})$과 같으므로 그런 $t$는 $\operatorname{len}(w^{-1}) = \operatorname{len}(w)$개이다.
:::

## 예시와 반례

:::example[지워지는 글자 찾기]
$n = 3$, $m(1, 2) = m(2, 3) = 3$, $m(1, 3) = 2$, $w = s_1 s_2 s_3$이고 $\beta = \alpha_2 + \alpha_3$이라 합시다. 오른쪽 끝 글자부터 적용하면 $s_3\beta = \alpha_2$, $s_2\alpha_2 = -\alpha_2$로 둘째 글자에서 부호가 바뀝니다. 그러므로 $ws_\beta = s_1 s_3$입니다. $\beta = s_3\alpha_2$에서 $s_\beta = s_3 s_2 s_3$이므로 직접 곱해도 $s_1 s_2 s_3 \cdot s_3 s_2 s_3 = s_1 s_3$입니다.
:::

:::example[길이가 셋 줄어드는 반사]
$m(1, 2) = 3$에서 $w = s_1 s_2 s_1$이고 $t = s_1 s_2 s_1$이라 합시다. $t$는 $s_2$의 켤레이므로 반사이고 $wt = 1$입니다. 낱말 $1\,2\,1$에서 가운데 글자를 지우면 $1\,1$이고 그 곱은 $1$입니다. 지운 낱말은 가장 짧은 낱말이 아니어도 됩니다. 글자는 하나만 지웠지만 길이는 $3$에서 $0$으로 줄었습니다.
:::

:::counterexample[반사가 아닌 원소를 곱할 때]
$m(1, 2) = 3$에서 $w = s_1 s_2 s_1$에 반사가 아닌 $u = s_1 s_2$를 곱하면 $wu = s_1 s_2 s_1 s_1 s_2 = s_1$입니다. 길이가 줄었지만, $1\,2\,1$에서 글자 하나를 지운 낱말의 곱은 $s_2 s_1$, $1$, $s_1 s_2$뿐이어서 $s_1$은 나오지 않습니다.
:::

## 확인 질문

:::check[반사의 길이는 언제나 홀수인가?]
그렇습니다. $\varepsilon(t) = -1$이고 $\varepsilon(t) = (-1)^{\operatorname{len}(t)}$이기 때문입니다. 거꾸로 길이가 홀수라고 반사인 것은 아닙니다. $m(1, 2) = m(1, 3) = m(2, 3) = 2$이면 $s_1 s_2 s_3$의 길이는 $3$이지만, 생성원들이 서로 교환해 켤레를 해도 그대로이므로 반사는 $s_1, s_2, s_3$뿐입니다.
:::

:::check[$i_1 \cdots i_k$가 가장 짧지 않으면 (4)처럼 자리가 하나로 정해지는가?]
아닐 수 있습니다. $w = s_1$을 낱말 $1\,1\,1$로 적고 $t = s_1$이라 하면 $wt = 1$입니다. 어느 글자를 지워도 $1\,1$이 되어 곱이 $1$이므로 자리가 셋입니다.
:::
